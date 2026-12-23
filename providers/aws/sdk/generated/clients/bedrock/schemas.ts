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
  makeFilterGroup,
  Never,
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
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_-]+|arn:aws(-[^:]+)?:bedrock:[0-9a-z-]{1,20}:[0-9]{12}:project\\/[a-zA-Z0-9_-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[0-9a-z-]{1,20}:[0-9]{12}:project\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:advanced-prompt-optimization-job\\/)?[a-z0-9]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:evaluation-job\\/[a-z0-9]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:automated-reasoning-policy\\/[a-z0-9]{12}(:([1-9][0-9]{0,11}))?$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-?[a-f0-9]{4}-?4[a-f0-9]{3}-?[89ab][a-f0-9]{3}-?[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9.+-]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]([-a-zA-Z0-9]{0,254}[a-zA-Z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:advanced-prompt-optimization-job\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(^[a-zA-Z0-9][a-zA-Z0-9\\-]*$)|(^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:custom-model\\/(imported)\\/[a-z0-9]{12}$)|(^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:([0-9]{12}|)((:(fine-tuning-job|model-customization-job|custom-model)\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}(\\/[a-z0-9]{12})$)|(:guardrail\\/[a-z0-9]+$)|(:automated-reasoning-policy\\/[a-zA-Z0-9]+(:[a-zA-Z0-9]+)?$)|(:(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+$)|(:project\\/(proj_[a-z2-7]{20}|default)$)|(:(provisioned-model|model-invocation-job|model-evaluation-job|evaluation-job|model-import-job|imported-model|async-invoke|provisioned-model-v2|provisioned-model-reservation|prompt-router|custom-model-deployment)\\/[a-z0-9]{12}$)))",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-_ ]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:((key\\/[a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+)))|([a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+)$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([1-9][0-9]{0,11})$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z]{128}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Z]{12}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,63}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/((imported)|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}))(([:][a-z0-9-]{1,63}){0,2})?\\/[a-z0-9]{12})|(:foundation-model\\/[a-z0-9-]{1,63}[.]{1}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}))$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:[a-z0-9-]{1,20}:[0-9]{12}:custom-model\\/(imported|[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2})\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:custom-model-deployment\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9](-*[a-z0-9]){0,62}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:evaluation-job\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}(\\/[a-z0-9]{12}|)$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-_]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^DRAFT$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-9][0-9]{0,7}$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-zA-Z][ _-]?)+$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-zA-Z:.][ _-]?)+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{0,20}):(|[0-9]{12}):(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "arn:aws:sagemaker:.*:hub-content\\/SageMakerPublicHub\\/Model\\/.*",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:model-copy-job\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9\\+\\-\\.])*$", "u"),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2})\\/[a-z0-9]{12})|(:foundation-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2})))|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2})|(([0-9a-zA-Z][_-]?)+)$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:model-customization-job\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-zA-Z][_-]?)+$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:model-import-job\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]{1,63}(-*[a-zA-Z0-9\\+\\-\\.]){0,63}$",
      "u",
    ),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]{1,256}(-*[a-zA-Z0-9]){0,256}$", "u"),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-:]{1,63}\\/[a-z0-9]{12}$)|(:foundation-model\\/([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2})|(([0-9a-zA-Z][_-]?)+)$)|([0-9]{12}:(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+$)))|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2})|(([0-9a-zA-Z][_-]?)+)$",
      "u",
    ),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:model-invocation-job\\/[a-z0-9]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:default-prompt-router\\/[a-zA-Z0-9-:.]+$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/((imported)|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}))(([:][a-z0-9-]{1,63}){0,2})?\\/[a-z0-9]{12})|(:foundation-model\\/([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2})))|(([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}))|(([0-9a-zA-Z][_-]?)+)$",
      "u",
    ),
  ),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:provisioned-model\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:[a-z0-9-]{1,20}:[0-9]{12}:custom-model-deployment\\/[a-z0-9]{12})|^([0-9a-zA-Z][_-]?){1,63}$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:imported-model\\/[a-z0-9]{12})|(([0-9a-zA-Z][_-]?)+)$",
      "u",
    ),
  ),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{0,20}):(|[0-9]{12}):(inference-profile|application-inference-profile)\\/)?[a-zA-Z0-9-:.]+$",
      "u",
    ),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((([0-9a-zA-Z][_-]?)+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:provisioned-model\\/[a-z0-9]{12}))$",
      "u",
    ),
  ),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{12}$", "u")),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-fA-F\\-]+$", "u")),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/[a-z0-9-]{1,63}[.]{1}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2})|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2})$",
      "u",
    ),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(([1-9][0-9]{0,7})|(DRAFT))$", "u")),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:imported-model\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-:.]+$", "u")),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:model-customization-job\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}\\/[a-z0-9]{12})|([a-zA-Z0-9](-*[a-zA-Z0-9\\+\\-\\.])*)$",
      "u",
    ),
  ),
);

const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/[a-z0-9-]{1,63}[.]{1}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}$",
      "u",
    ),
  ),
);

const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:model-import-job\\/[a-z0-9]{12})|([a-zA-Z0-9](-*[a-zA-Z0-9\\+\\-\\.])*)$",
      "u",
    ),
  ),
);

const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:model-invocation-job\\/)?[a-z0-9]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_69 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\t\\n\\r -\u00FF]+$", "u")),
);

const schemaPattern_70 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]+-[a-z0-9-]+|arn:aws(-[^:]+)?:bedrock::aws:trusted-access-program\\/[a-z0-9]+-[a-z0-9-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_71 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+-[a-z0-9-]+$", "u")),
);

const schemaPattern_72 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\s]+$", "u")),
);

const schemaPattern_73 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_74 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9- ]{1,63}$", "u")),
);

const schemaPattern_75 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_76 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][-.a-z0-9]{1,61}[a-z0-9](?:\\/[-!_*'().a-z0-9A-Z]+(?:\\/[-!_*'().a-z0-9A-Z]+)*)?\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_77 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][-.a-z0-9]{1,61}[a-z0-9](?:\\/[-!_*'().a-z0-9A-Z]+(?:\\/[-!_*'().a-z0-9A-Z]+)*)?\\/$",
      "u",
    ),
  ),
);

const schemaPattern_78 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}(\\/[a-z0-9]{12}|))|(arn:aws(|-us-gov|-cn|-iso|-iso-b|-iso-f):bedrock:[a-z0-9-]{1,20}:[0-9]{12}:application-inference-profile\\/[a-zA-Z0-9-:.]+)|(arn:aws(|-us-gov|-cn|-iso|-iso-b|-iso-f):bedrock:[a-z0-9-]{1,20}:([0-9]{12})?:inference-profile\\/[a-zA-Z0-9-:.]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63})))$",
      "u",
    ),
  ),
);

const schemaPattern_79 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z0-9-]+[.]{1}guardrail[.]{1}v[0-9:]+|arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail-profile\\/[a-z0-9-]+[.]{1}guardrail[.]{1}v[0-9:]+$",
      "u",
    ),
  ),
);

const schemaPattern_80 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{0,20}):(|[0-9]{12}):(inference-profile|foundation-model)\\/[a-zA-Z0-9-:.]+$",
      "u",
    ),
  ),
);

const schemaPattern_81 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-0-9a-zA-Z]+$", "u")),
);

const schemaPattern_82 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/[a-z0-9-]{1,63}[.]{1}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2})|(^arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{0,20}):(|[0-9]{12}):(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+)$",
      "u",
    ),
  ),
);

const schemaPattern_83 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\p{L}[\\p{L}\\p{M}0-9_]*( [\\p{L}\\p{M}0-9_]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_84 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z][0-9A-Z]{11}$", "u")),
);

const schemaPattern_85 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:s3:::[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_86 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9-]+[.]{1}guardrail[.]{1}v[0-9:]+$", "u"),
  ),
);

const schemaPattern_87 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail-profile\\/[a-z0-9-]+[.]{1}guardrail[.]{1}v[0-9:]+$",
      "u",
    ),
  ),
);

const schemaPattern_88 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^v\\d+.\\d+$", "u")),
);

const schemaPattern_89 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63})$", "u"),
  ),
);

const schemaPattern_90 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:((:foundation-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63}))|([0-9]{12}:provisioned-model\\/[a-z0-9]{12})|([0-9]{12}:imported-model\\/[a-z0-9]{12})|([0-9]{12}:application-inference-profile\\/[a-z0-9]{12})|([0-9]{12}:inference-profile\\/(([a-z-]{2,8}.)[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63})))|([0-9]{12}:(default-prompt-router|prompt-router)\\/[a-zA-Z0-9-:.]+)))|(([a-z]{2,4}[.]{1})([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63})))|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63}))|arn:aws(-[^:]+)?:sagemaker:[a-z0-9-]{1,20}:[0-9]{12}:endpoint\\/[a-z0-9-]{1,63}$",
      "u",
    ),
  ),
);

const schemaPattern_91 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_92 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:((:foundation-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63}))|([0-9]{12}:inference-profile\\/(([a-z-]{2,8}.)[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63})))))$|(^[a-z0-9-]+[.][a-z0-9-]+([.][a-z0-9-]+)*(:[a-z0-9-]+)?$)|^[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}(\\/[a-z0-9]{12}|)$",
      "u",
    ),
  ),
);

const schemaPattern_93 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-package\\/[\\S]{1,2048}$",
      "u",
    ),
  ),
);

const schemaPattern_94 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-_ !?.]+$", "u")),
);

const schemaPattern_95 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(ALL|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}(\\/[a-z0-9]{12}){0,1})$",
      "u",
    ),
  ),
);

const schemaPattern_96 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}(\\/[a-z0-9]{12}){0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_97 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_98 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u")),
);

const schemaPattern_99 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:sagemaker:[a-z0-9-]{1,20}:[0-9]{12}:flow-definition\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_100 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S\\s]+$", "u")),
);

const schemaPattern_101 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9._-]){0,255}$", "u")),
);

const schemaPattern_102 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:((:foundation-model\\/([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2})|(([0-9a-zA-Z][_-]?)+)$)|([0-9]{12}:inference-profile\\/[a-zA-Z0-9-:.]+$)))|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2})$",
      "u",
    ),
  ),
);

const schemaPattern_103 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_104 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+$@-]{0,256}$", "u")),
);

const schemaPattern_105 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+$@-]{1,256}$", "u")),
);

const schemaPattern_106 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_107 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:(bedrock|sagemaker):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-zA-Z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
      "u",
    ),
  ),
);

const schemaPattern_108 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.{1,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_109 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[a-z]{1,20}\\/.{1,20}", "u")),
);

const schemaPattern_110 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/(.*))?$",
      "u",
    ),
  ),
);

export const ArchiveProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type ArchiveProjectRequest = {
  readonly projectIdentifier: typeof Schema_String.Type;
};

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

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const BatchDeleteAdvancedPromptOptimizationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobIdentifiers: Schema_Array(
        Schema_String.check(isMaxCodePoints(1011), schemaPattern_6),
      ).check(isMinLength(1), isMaxLength(25)),
    }),
  );

export type BatchDeleteAdvancedPromptOptimizationJobRequest = {
  readonly jobIdentifiers: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchDeleteEvaluationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobIdentifiers: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1011),
          schemaPattern_7,
        ),
      ).check(isMinLength(1), isMaxLength(25)),
    }),
);

export type BatchDeleteEvaluationJobRequest = {
  readonly jobIdentifiers: ReadonlyArray<typeof Schema_String.Type>;
};

export const CancelAutomatedReasoningPolicyBuildWorkflowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
    }),
  );

export type CancelAutomatedReasoningPolicyBuildWorkflowRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
};

export const CreateAdvancedPromptOptimizationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_13),
    }),
  );

export type CreateAdvancedPromptOptimizationJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    resourceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_14,
        ),
      ),
    ),
  }),
);

export type TooManyTagsException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceName?: typeof Schema_String.Type;
};

export const CreateAutomatedReasoningPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      version: Schema_String.check(isMaxCodePoints(12), schemaPattern_18),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
      definitionHash: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(128),
            isMaxCodePoints(128),
            schemaPattern_19,
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateAutomatedReasoningPolicyResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly definitionHash?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const CreateAutomatedReasoningPolicyTestCaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      testCaseId: Schema_String.check(isMaxCodePoints(12), schemaPattern_20),
    }),
  );

export type CreateAutomatedReasoningPolicyTestCaseResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly testCaseId: typeof Schema_String.Type;
};

export const CreateAutomatedReasoningPolicyVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      version: Schema_String.check(isMaxCodePoints(12), schemaPattern_18),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
      definitionHash: Schema_String.check(
        isMinCodePoints(128),
        isMaxCodePoints(128),
        schemaPattern_19,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateAutomatedReasoningPolicyVersionResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly definitionHash: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
};

export const CreateCustomModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_23,
      ),
    }),
  );

export type CreateCustomModelResponseContent = {
  readonly modelArn: typeof Schema_String.Type;
};

export const CreateCustomModelDeploymentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      customModelDeploymentArn: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_26,
      ),
    }),
  );

export type CreateCustomModelDeploymentResponseContent = {
  readonly customModelDeploymentArn: typeof Schema_String.Type;
};

export const CreateEvaluationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_29),
    }),
  );

export type CreateEvaluationJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
};

export const CreateFoundationModelAgreementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      offerToken: Schema_String,
      modelId: Schema_String.check(isMaxCodePoints(140), schemaPattern_30),
    }),
  );

export type CreateFoundationModelAgreementRequest = {
  readonly offerToken: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const CreateFoundationModelAgreementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelId: Schema_String.check(isMaxCodePoints(140), schemaPattern_30),
    }),
  );

export type CreateFoundationModelAgreementResponseContent = {
  readonly modelId: typeof Schema_String.Type;
};

export const CreateGuardrailResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      guardrailId: Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
      guardrailArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_33,
      ),
      version: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_34,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreateGuardrailResponseContent = {
  readonly guardrailId: typeof Schema_String.Type;
  readonly guardrailArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
};

export const CreateGuardrailVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      guardrailIdentifier: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_35,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type CreateGuardrailVersionRequest = {
  readonly guardrailIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
};

export const CreateGuardrailVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      guardrailId: Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
      version: Schema_String.check(schemaPattern_36),
    }),
  );

export type CreateGuardrailVersionResponseContent = {
  readonly guardrailId: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
};

export const CreateModelCopyJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_41),
    }),
  );

export type CreateModelCopyJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
};

export const CreateModelCustomizationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_44),
    }),
  );

export type CreateModelCustomizationJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
};

export const CreateModelImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_46),
    }),
  );

export type CreateModelImportJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
};

export const CreateModelInvocationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_50),
    }),
  );

export type CreateModelInvocationJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
};

export const CreatePromptRouterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      promptRouterArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_51,
          ),
        ),
      ),
    }),
  );

export type CreatePromptRouterResponseContent = {
  readonly promptRouterArn?: typeof Schema_String.Type;
};

export const CreateProvisionedModelThroughputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      provisionedModelArn: Schema_String.check(schemaPattern_53),
    }),
  );

export type CreateProvisionedModelThroughputResponseContent = {
  readonly provisionedModelArn: typeof Schema_String.Type;
};

export const DeleteAutomatedReasoningPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      force: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type DeleteAutomatedReasoningPolicyRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly force?: typeof Schema_Boolean.Type;
};

export const ResourceInUseException = AccessDeniedException;

export type ResourceInUseException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeleteAutomatedReasoningPolicyBuildWorkflowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type DeleteAutomatedReasoningPolicyBuildWorkflowRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const DeleteAutomatedReasoningPolicyTestCaseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      testCaseId: Schema_String.check(isMaxCodePoints(12), schemaPattern_20),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type DeleteAutomatedReasoningPolicyTestCaseRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly testCaseId: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const DeleteCustomModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_52,
    ),
  }),
);

export type DeleteCustomModelRequest = {
  readonly modelIdentifier: typeof Schema_String.Type;
};

export const DeleteCustomModelDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      customModelDeploymentIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(93),
        schemaPattern_54,
      ),
    }),
  );

export type DeleteCustomModelDeploymentRequest = {
  readonly customModelDeploymentIdentifier: typeof Schema_String.Type;
};

export const DeleteEnforcedGuardrailConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configId: Schema_String.check(schemaPattern_32),
    }),
  );

export type DeleteEnforcedGuardrailConfigurationRequest = {
  readonly configId: typeof Schema_String.Type;
};

export const DeleteFoundationModelAgreementRequest =
  CreateFoundationModelAgreementResponseContent;

export type DeleteFoundationModelAgreementRequest = {
  readonly modelId: typeof Schema_String.Type;
};

export const DeleteGuardrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardrailIdentifier: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_35,
    ),
    guardrailVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_36)),
    ),
  }),
);

export type DeleteGuardrailRequest = {
  readonly guardrailIdentifier: typeof Schema_String.Type;
  readonly guardrailVersion?: typeof Schema_String.Type;
};

export const DeleteImportedModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_55,
    ),
  }),
);

export type DeleteImportedModelRequest = {
  readonly modelIdentifier: typeof Schema_String.Type;
};

export const DeleteInferenceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      inferenceProfileIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_56,
      ),
    }),
);

export type DeleteInferenceProfileRequest = {
  readonly inferenceProfileIdentifier: typeof Schema_String.Type;
};

export const DeleteMarketplaceModelEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpointArn: Schema_String.check(isMaxCodePoints(2048)),
    }),
  );

export type DeleteMarketplaceModelEndpointRequest = {
  readonly endpointArn: typeof Schema_String.Type;
};

export const DeleteModelInvocationLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DeleteModelInvocationLoggingConfigurationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const DeletePromptRouterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promptRouterArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_51,
    ),
  }),
);

export type DeletePromptRouterRequest = {
  readonly promptRouterArn: typeof Schema_String.Type;
};

export const DeleteProvisionedModelThroughputRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      provisionedModelId: Schema_String.check(schemaPattern_57),
    }),
  );

export type DeleteProvisionedModelThroughputRequest = {
  readonly provisionedModelId: typeof Schema_String.Type;
};

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    }),
);

export type DeleteResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const DeregisterMarketplaceModelEndpointRequest =
  DeleteMarketplaceModelEndpointRequest;

export type DeregisterMarketplaceModelEndpointRequest = {
  readonly endpointArn: typeof Schema_String.Type;
};

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException = {
  readonly message?: typeof Schema_String.Type;
};

export const ExportAutomatedReasoningPolicyVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    }),
  );

export type ExportAutomatedReasoningPolicyVersionRequest = {
  readonly policyArn: typeof Schema_String.Type;
};

export const GetAccountDataRetentionRequest =
  DeleteModelInvocationLoggingConfigurationRequest;

export type GetAccountDataRetentionRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetAdvancedPromptOptimizationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobIdentifier: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_6,
      ),
    }),
  );

export type GetAdvancedPromptOptimizationJobRequest = {
  readonly jobIdentifier: typeof Schema_String.Type;
};

export const GetAutomatedReasoningPolicyRequest =
  ExportAutomatedReasoningPolicyVersionRequest;

export type GetAutomatedReasoningPolicyRequest = {
  readonly policyArn: typeof Schema_String.Type;
};

export const GetAutomatedReasoningPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      version: Schema_String.check(isMaxCodePoints(12), schemaPattern_18),
      policyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_58,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
      definitionHash: Schema_String.check(
        isMinCodePoints(128),
        isMaxCodePoints(128),
        schemaPattern_19,
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetAutomatedReasoningPolicyResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly policyId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly definitionHash: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetAutomatedReasoningPolicyAnnotationsRequest =
  CancelAutomatedReasoningPolicyBuildWorkflowRequest;

export type GetAutomatedReasoningPolicyAnnotationsRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
};

export const GetAutomatedReasoningPolicyBuildWorkflowRequest =
  CancelAutomatedReasoningPolicyBuildWorkflowRequest;

export type GetAutomatedReasoningPolicyBuildWorkflowRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
};

export const GetAutomatedReasoningPolicyNextScenarioRequest =
  CancelAutomatedReasoningPolicyBuildWorkflowRequest;

export type GetAutomatedReasoningPolicyNextScenarioRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
};

export const GetAutomatedReasoningPolicyTestCaseRequest =
  CreateAutomatedReasoningPolicyTestCaseResponseContent;

export type GetAutomatedReasoningPolicyTestCaseRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly testCaseId: typeof Schema_String.Type;
};

export const GetAutomatedReasoningPolicyTestResultRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      testCaseId: Schema_String.check(isMaxCodePoints(12), schemaPattern_20),
    }),
  );

export type GetAutomatedReasoningPolicyTestResultRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly testCaseId: typeof Schema_String.Type;
};

export const GetCustomModelRequest = DeleteCustomModelRequest;

export type GetCustomModelRequest = {
  readonly modelIdentifier: typeof Schema_String.Type;
};

export const GetCustomModelDeploymentRequest =
  DeleteCustomModelDeploymentRequest;

export type GetCustomModelDeploymentRequest = {
  readonly customModelDeploymentIdentifier: typeof Schema_String.Type;
};

export const GetEvaluationJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobIdentifier: Schema_String.annotate({ format: "password" }).check(
      isMaxCodePoints(1011),
      schemaPattern_7,
    ),
  }),
);

export type GetEvaluationJobRequest = {
  readonly jobIdentifier: typeof Schema_String.Type;
};

export const GetFoundationModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_60,
    ),
    projectIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetFoundationModelRequest = {
  readonly modelIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier?: typeof Schema_String.Type;
};

export const GetFoundationModelAvailabilityRequest =
  CreateFoundationModelAgreementResponseContent;

export type GetFoundationModelAvailabilityRequest = {
  readonly modelId: typeof Schema_String.Type;
};

export const GetGuardrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardrailIdentifier: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_35,
    ),
    guardrailVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
  }),
);

export type GetGuardrailRequest = {
  readonly guardrailIdentifier: typeof Schema_String.Type;
  readonly guardrailVersion?: typeof Schema_String.Type;
};

export const GetImportedModelRequest = DeleteImportedModelRequest;

export type GetImportedModelRequest = {
  readonly modelIdentifier: typeof Schema_String.Type;
};

export const GetInferenceProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inferenceProfileIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_56,
    ),
    projectIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetInferenceProfileRequest = {
  readonly inferenceProfileIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier?: typeof Schema_String.Type;
};

export const GetMarketplaceModelEndpointRequest =
  DeleteMarketplaceModelEndpointRequest;

export type GetMarketplaceModelEndpointRequest = {
  readonly endpointArn: typeof Schema_String.Type;
};

export const GetModelCopyJobRequest = CreateModelCopyJobResponseContent;

export type GetModelCopyJobRequest = {
  readonly jobArn: typeof Schema_String.Type;
};

export const GetModelCustomizationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobIdentifier: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_65,
      ),
    }),
);

export type GetModelCustomizationJobRequest = {
  readonly jobIdentifier: typeof Schema_String.Type;
};

export const GetModelImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobIdentifier: Schema_String.check(isMaxCodePoints(1011), schemaPattern_67),
  }),
);

export type GetModelImportJobRequest = {
  readonly jobIdentifier: typeof Schema_String.Type;
};

export const GetModelInvocationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobIdentifier: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_68,
      ),
    }),
);

export type GetModelInvocationJobRequest = {
  readonly jobIdentifier: typeof Schema_String.Type;
};

export const GetModelInvocationLoggingConfigurationRequest =
  DeleteModelInvocationLoggingConfigurationRequest;

export type GetModelInvocationLoggingConfigurationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetProjectRequest = ArchiveProjectRequest;

export type GetProjectRequest = {
  readonly projectIdentifier: typeof Schema_String.Type;
};

export const GetPromptRouterRequest = DeletePromptRouterRequest;

export type GetPromptRouterRequest = {
  readonly promptRouterArn: typeof Schema_String.Type;
};

export const GetProvisionedModelThroughputRequest =
  DeleteProvisionedModelThroughputRequest;

export type GetProvisionedModelThroughputRequest = {
  readonly provisionedModelId: typeof Schema_String.Type;
};

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourcePolicy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(20480),
            schemaPattern_69,
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent = {
  readonly resourcePolicy?: typeof Schema_String.Type;
};

export const GetTrustedAccessProgramRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      programIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(115),
        schemaPattern_70,
      ),
      projectIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type GetTrustedAccessProgramRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier?: typeof Schema_String.Type;
};

export const GetTrustedAccessProgramAccountEnrollmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      programIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(115),
        schemaPattern_70,
      ),
    }),
  );

export type GetTrustedAccessProgramAccountEnrollmentRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
};

export const GetTrustedAccessProgramOrganizationEnrollmentRequest =
  GetTrustedAccessProgramAccountEnrollmentRequest;

export type GetTrustedAccessProgramOrganizationEnrollmentRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
};

export const GetTrustedAccessProgramProjectEnrollmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      programIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(115),
        schemaPattern_70,
      ),
      projectIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type GetTrustedAccessProgramProjectEnrollmentRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
};

export const GetUseCaseForModelAccessRequest =
  DeleteModelInvocationLoggingConfigurationRequest;

export type GetUseCaseForModelAccessRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetUseCaseForModelAccessResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      formData: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(16384),
      ),
    }),
  );

export type GetUseCaseForModelAccessResponseContent = {
  readonly formData: typeof Schema_String.Type;
};

export const ListAutomatedReasoningPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 25 }).check(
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
    }),
  );

export type ListAutomatedReasoningPoliciesRequest = {
  readonly policyArn?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAutomatedReasoningPolicyBuildWorkflowsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 25 }).check(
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
    }),
  );

export type ListAutomatedReasoningPolicyBuildWorkflowsRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAutomatedReasoningPolicyTestCasesRequest =
  ListAutomatedReasoningPolicyBuildWorkflowsRequest;

export type ListAutomatedReasoningPolicyTestCasesRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAutomatedReasoningPolicyTestResultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 25 }).check(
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
    }),
  );

export type ListAutomatedReasoningPolicyTestResultsRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListEnforcedGuardrailsConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListEnforcedGuardrailsConfigurationRequest = {
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGuardrailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardrailIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_35),
      ),
    ),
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
          schemaPattern_73,
        ),
      ),
    ),
  }),
);

export type ListGuardrailsRequest = {
  readonly guardrailIdentifier?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMarketplaceModelEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
            schemaPattern_73,
          ),
        ),
      ),
      modelSourceEquals: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2048), schemaPattern_40),
        ),
      ),
    }),
  );

export type ListMarketplaceModelEndpointsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly modelSourceEquals?: typeof Schema_String.Type;
};

export const ListPromptRoutersRequest = /* @__PURE__ */ initializeSchema(() =>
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
          schemaPattern_73,
        ),
      ),
    ),
    type: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<PromptRouterType> => PromptRouterType).annotate({
          default: "default",
        }),
      ),
    ),
  }),
);

export type ListPromptRoutersRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly type?: PromptRouterType;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceARN: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_14,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
};

export const ListTrustedAccessProgramsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      projectIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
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
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListTrustedAccessProgramsRequest = {
  readonly projectIdentifier?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PutEnforcedGuardrailConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type PutEnforcedGuardrailConfigurationResponseContent = {
  readonly configId?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    resourcePolicy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20480),
      schemaPattern_69,
    ),
  }),
);

export type PutResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly resourcePolicy: typeof Schema_String.Type;
};

export const PutResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type PutResourcePolicyResponseContent = {
  readonly resourceArn?: typeof Schema_String.Type;
};

export const PutUseCaseForModelAccessRequest =
  GetUseCaseForModelAccessResponseContent;

export type PutUseCaseForModelAccessRequest = {
  readonly formData: typeof Schema_String.Type;
};

export const RegisterMarketplaceModelEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpointIdentifier: Schema_String.check(isMaxCodePoints(2048)),
      modelSourceIdentifier: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_40,
      ),
    }),
  );

export type RegisterMarketplaceModelEndpointRequest = {
  readonly endpointIdentifier: typeof Schema_String.Type;
  readonly modelSourceIdentifier: typeof Schema_String.Type;
};

export const StartAutomatedReasoningPolicyBuildWorkflowResponseContent =
  CancelAutomatedReasoningPolicyBuildWorkflowRequest;

export type StartAutomatedReasoningPolicyBuildWorkflowResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
};

export const StartAutomatedReasoningPolicyTestWorkflowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      testCaseIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMaxCodePoints(12), schemaPattern_20),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type StartAutomatedReasoningPolicyTestWorkflowRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly testCaseIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly clientRequestToken?: typeof Schema_String.Type;
};

export const StartAutomatedReasoningPolicyTestWorkflowResponseContent =
  ExportAutomatedReasoningPolicyVersionRequest;

export type StartAutomatedReasoningPolicyTestWorkflowResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
};

export const StartTrustedAccessProgramAccountApplicationRequest =
  GetTrustedAccessProgramAccountEnrollmentRequest;

export type StartTrustedAccessProgramAccountApplicationRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
};

export const StartTrustedAccessProgramOrganizationApplicationRequest =
  GetTrustedAccessProgramAccountEnrollmentRequest;

export type StartTrustedAccessProgramOrganizationApplicationRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
};

export const StartTrustedAccessProgramProjectApplicationRequest =
  GetTrustedAccessProgramProjectEnrollmentRequest;

export type StartTrustedAccessProgramProjectApplicationRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
};

export const StopAdvancedPromptOptimizationJobRequest =
  GetAdvancedPromptOptimizationJobRequest;

export type StopAdvancedPromptOptimizationJobRequest = {
  readonly jobIdentifier: typeof Schema_String.Type;
};

export const StopEvaluationJobRequest = GetEvaluationJobRequest;

export type StopEvaluationJobRequest = {
  readonly jobIdentifier: typeof Schema_String.Type;
};

export const StopModelCustomizationJobRequest = GetModelCustomizationJobRequest;

export type StopModelCustomizationJobRequest = {
  readonly jobIdentifier: typeof Schema_String.Type;
};

export const StopModelInvocationJobRequest = GetModelInvocationJobRequest;

export type StopModelInvocationJobRequest = {
  readonly jobIdentifier: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceARN: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_14,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_75,
      ),
    ).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateAutomatedReasoningPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      definitionHash: Schema_String.check(
        isMinCodePoints(128),
        isMaxCodePoints(128),
        schemaPattern_19,
      ),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateAutomatedReasoningPolicyResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly definitionHash: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateAutomatedReasoningPolicyAnnotationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      annotationSetHash: Schema_String.check(
        isMinCodePoints(128),
        isMaxCodePoints(128),
        schemaPattern_19,
      ),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateAutomatedReasoningPolicyAnnotationsResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly annotationSetHash: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateAutomatedReasoningPolicyTestCaseResponseContent =
  CreateAutomatedReasoningPolicyTestCaseResponseContent;

export type UpdateAutomatedReasoningPolicyTestCaseResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly testCaseId: typeof Schema_String.Type;
};

export const UpdateCustomModelDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_24,
      ),
      customModelDeploymentIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(93),
        schemaPattern_54,
      ),
    }),
  );

export type UpdateCustomModelDeploymentRequest = {
  readonly modelArn: typeof Schema_String.Type;
  readonly customModelDeploymentIdentifier: typeof Schema_String.Type;
};

export const UpdateCustomModelDeploymentResponseContent =
  CreateCustomModelDeploymentResponseContent;

export type UpdateCustomModelDeploymentResponseContent = {
  readonly customModelDeploymentArn: typeof Schema_String.Type;
};

export const UpdateGuardrailResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      guardrailId: Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
      guardrailArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_33,
      ),
      version: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_34,
      ),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type UpdateGuardrailResponseContent = {
  readonly guardrailId: typeof Schema_String.Type;
  readonly guardrailArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateProvisionedModelThroughputRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      provisionedModelId: Schema_String.check(schemaPattern_57),
      desiredProvisionedModelName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_45,
          ),
        ),
      ),
      desiredModelId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_52,
          ),
        ),
      ),
    }),
  );

export type UpdateProvisionedModelThroughputRequest = {
  readonly provisionedModelId: typeof Schema_String.Type;
  readonly desiredProvisionedModelName?: typeof Schema_String.Type;
  readonly desiredModelId?: typeof Schema_String.Type;
};

export const ProjectStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProjectStatus" }),
);

export type ProjectStatus = typeof Schema_String.Type;

export const BatchDeleteAdvancedPromptOptimizationJobError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobIdentifier: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_6,
      ),
      code: Schema_String,
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "BatchDeleteAdvancedPromptOptimizationJobError",
    }),
  );

export type BatchDeleteAdvancedPromptOptimizationJobError = {
  readonly jobIdentifier: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const BatchDeleteEvaluationJobError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobIdentifier: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1011),
        schemaPattern_7,
      ),
      code: Schema_String,
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchDeleteEvaluationJobError" }),
);

export type BatchDeleteEvaluationJobError = {
  readonly jobIdentifier: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const AdvancedPromptOptimizationInputConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      s3Uri: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_76,
      ),
    }).annotate({ identifier: "AdvancedPromptOptimizationInputConfig" }),
  );

export type AdvancedPromptOptimizationInputConfig = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const AdvancedPromptOptimizationOutputConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      s3Uri: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_77,
      ),
    }).annotate({ identifier: "AdvancedPromptOptimizationOutputConfig" }),
  );

export type AdvancedPromptOptimizationOutputConfig = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_75,
    ),
    value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_75,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const AutomatedReasoningCheckResult = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AutomatedReasoningCheckResult" }),
);

export type AutomatedReasoningCheckResult = typeof Schema_String.Type;

export const ApplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationType" }),
);

export type ApplicationType = typeof Schema_String.Type;

export const EvaluationOutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_76,
    ),
  }).annotate({ identifier: "EvaluationOutputDataConfig" }),
);

export type EvaluationOutputDataConfig = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const GuardrailAutomatedReasoningPolicyConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policies: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ).check(isMinLength(1), isMaxLength(2)),
      confidenceThreshold: optionalKey(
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
    }).annotate({ identifier: "GuardrailAutomatedReasoningPolicyConfig" }),
  );

export type GuardrailAutomatedReasoningPolicyConfig = {
  readonly policies: ReadonlyArray<typeof Schema_String.Type>;
  readonly confidenceThreshold?: typeof Schema_Number.Type;
};

export const GuardrailCrossRegionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardrailProfileIdentifier: Schema_String.check(
      isMinCodePoints(15),
      isMaxCodePoints(2048),
      schemaPattern_79,
    ),
  }).annotate({ identifier: "GuardrailCrossRegionConfig" }),
);

export type GuardrailCrossRegionConfig = {
  readonly guardrailProfileIdentifier: typeof Schema_String.Type;
};

export const InferenceProfileModelSource = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          copyFrom: Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_80,
          ),
        }).annotate({ title: "copyFrom" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "InferenceProfileModelSource" }),
);

export type InferenceProfileModelSource = {
  readonly copyFrom: typeof Schema_String.Type;
};

export const InferenceProfileStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InferenceProfileStatus" }),
);

export type InferenceProfileStatus = typeof Schema_String.Type;

export const CustomizationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomizationType" }),
);

export type CustomizationType = typeof Schema_String.Type;

export const OutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_76,
    ),
  }).annotate({ identifier: "OutputDataConfig" }),
);

export type OutputDataConfig = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const ModelCustomizationHyperParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ModelCustomizationHyperParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ModelCustomizationHyperParameters = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetIds: Schema_Array(
      Schema_String.check(isMaxCodePoints(32), schemaPattern_81),
    ).check(isMinLength(1), isMaxLength(16)),
    securityGroupIds: Schema_Array(
      Schema_String.check(isMaxCodePoints(32), schemaPattern_81),
    ).check(isMinLength(1), isMaxLength(5)),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = {
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const ModelInvocationType: Codec<ModelInvocationType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ModelInvocationType" }),
  );

export type ModelInvocationType = typeof Schema_String.Type;

export const PromptRouterTargetModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_82,
    ),
  }).annotate({ identifier: "PromptRouterTargetModel" }),
);

export type PromptRouterTargetModel = {
  readonly modelArn: typeof Schema_String.Type;
};

export const RoutingCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    responseQualityDifference: Schema_Number.annotate({
      format: "double",
    }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "RoutingCriteria" }),
);

export type RoutingCriteria = {
  readonly responseQualityDifference: typeof Schema_Number.Type;
};

export const CommitmentDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommitmentDuration" }),
);

export type CommitmentDuration = typeof Schema_String.Type;

export const DataRetentionStorageModelProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DataRetentionStorageModelProvider" }),
  );

export type DataRetentionStorageModelProvider = typeof Schema_String.Type;

export const AutomatedReasoningPolicyDefinitionRule =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_84,
      ),
      expression: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      alternateExpression: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDefinitionRule" }),
  );

export type AutomatedReasoningPolicyDefinitionRule = {
  readonly id: typeof Schema_String.Type;
  readonly expression: typeof Schema_String.Type;
  readonly alternateExpression?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDefinitionVariable =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      type: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      description: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDefinitionVariable" }),
  );

export type AutomatedReasoningPolicyDefinitionVariable = {
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
};

export const DataRetentionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataRetentionMode" }),
);

export type DataRetentionMode = typeof Schema_String.Type;

export const DataRetentionStorageScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataRetentionStorageScope" }),
);

export type DataRetentionStorageScope = typeof Schema_String.Type;

export const DataRetentionStorageDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DataRetentionStorageDestination" }),
);

export type DataRetentionStorageDestination = typeof Schema_String.Type;

export const DataRetentionStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      kmsKeyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      s3BucketArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_85,
      ),
      s3BucketOwner: Schema_String.check(schemaPattern_64),
    }).annotate({ identifier: "DataRetentionStorageConfiguration" }),
  );

export type DataRetentionStorageConfiguration = {
  readonly kmsKeyArn: typeof Schema_String.Type;
  readonly s3BucketArn: typeof Schema_String.Type;
  readonly s3BucketOwner: typeof Schema_String.Type;
};

export const DataRetentionStorageResourceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataRetentionStorageResourceStatus",
    }),
  );

export type DataRetentionStorageResourceStatus = typeof Schema_String.Type;

export const AdvancedPromptOptimizationJobStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AdvancedPromptOptimizationJobStatus",
    }),
  );

export type AdvancedPromptOptimizationJobStatus = typeof Schema_String.Type;

export const AutomatedReasoningPolicyBuildWorkflowStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedReasoningPolicyBuildWorkflowStatus",
    }),
  );

export type AutomatedReasoningPolicyBuildWorkflowStatus =
  typeof Schema_String.Type;

export const AutomatedReasoningPolicyBuildWorkflowType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedReasoningPolicyBuildWorkflowType",
    }),
  );

export type AutomatedReasoningPolicyBuildWorkflowType =
  typeof Schema_String.Type;

export const AutomatedReasoningPolicyBuildDocumentContentType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedReasoningPolicyBuildDocumentContentType",
    }),
  );

export type AutomatedReasoningPolicyBuildDocumentContentType =
  typeof Schema_String.Type;

export const AutomatedReasoningPolicyBuildResultAssetType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedReasoningPolicyBuildResultAssetType",
    }),
  );

export type AutomatedReasoningPolicyBuildResultAssetType =
  typeof Schema_String.Type;

export const TrainingMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trainingLoss: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TrainingMetrics" }),
);

export type TrainingMetrics = {
  readonly trainingLoss?: typeof Schema_Number.Type;
};

export const ValidatorMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    validationLoss: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ValidatorMetric" }),
);

export type ValidatorMetric = {
  readonly validationLoss?: typeof Schema_Number.Type;
};

export const ModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelStatus" }),
);

export type ModelStatus = typeof Schema_String.Type;

export const CustomModelDeploymentStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CustomModelDeploymentStatus" }),
);

export type CustomModelDeploymentStatus = typeof Schema_String.Type;

export const EvaluationJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationJobStatus" }),
);

export type EvaluationJobStatus = typeof Schema_String.Type;

export const EvaluationJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationJobType" }),
);

export type EvaluationJobType = typeof Schema_String.Type;

export const AuthorizationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthorizationStatus" }),
);

export type AuthorizationStatus = typeof Schema_String.Type;

export const EntitlementAvailability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntitlementAvailability" }),
);

export type EntitlementAvailability = typeof Schema_String.Type;

export const RegionAvailability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegionAvailability" }),
);

export type RegionAvailability = typeof Schema_String.Type;

export const GuardrailStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailStatus" }),
);

export type GuardrailStatus = typeof Schema_String.Type;

export const GuardrailAutomatedReasoningPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policies: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ).check(isMinLength(1), isMaxLength(2)),
      confidenceThreshold: optionalKey(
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
    }).annotate({ identifier: "GuardrailAutomatedReasoningPolicy" }),
  );

export type GuardrailAutomatedReasoningPolicy = {
  readonly policies: ReadonlyArray<typeof Schema_String.Type>;
  readonly confidenceThreshold?: typeof Schema_Number.Type;
};

export const GuardrailCrossRegionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      guardrailProfileId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(15),
            isMaxCodePoints(30),
            schemaPattern_86,
          ),
        ),
      ),
      guardrailProfileArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_87,
          ),
        ),
      ),
    }).annotate({ identifier: "GuardrailCrossRegionDetails" }),
);

export type GuardrailCrossRegionDetails = {
  readonly guardrailProfileId?: typeof Schema_String.Type;
  readonly guardrailProfileArn?: typeof Schema_String.Type;
};

export const CustomModelUnits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    customModelUnitsPerModelCopy: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    customModelUnitsVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_88)),
    ),
  }).annotate({ identifier: "CustomModelUnits" }),
);

export type CustomModelUnits = {
  readonly customModelUnitsPerModelCopy?: typeof Schema_Number.Type;
  readonly customModelUnitsVersion?: typeof Schema_String.Type;
};

export const InferenceProfileModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_66)),
    ),
  }).annotate({ identifier: "InferenceProfileModel" }),
);

export type InferenceProfileModel = {
  readonly modelArn?: typeof Schema_String.Type;
};

export const InferenceProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InferenceProfileType" }),
);

export type InferenceProfileType = typeof Schema_String.Type;

export const ModelCopyJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelCopyJobStatus" }),
);

export type ModelCopyJobStatus = typeof Schema_String.Type;

export const ModelCustomizationJobStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ModelCustomizationJobStatus" }),
);

export type ModelCustomizationJobStatus = typeof Schema_String.Type;

export const ModelImportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelImportJobStatus" }),
);

export type ModelImportJobStatus = typeof Schema_String.Type;

export const ModelInvocationJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelInvocationJobStatus" }),
);

export type ModelInvocationJobStatus = typeof Schema_String.Type;

export const PromptRouterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PromptRouterStatus" }),
);

export type PromptRouterStatus = typeof Schema_String.Type;

export const PromptRouterType: Codec<PromptRouterType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PromptRouterType" }),
  );

export type PromptRouterType = typeof Schema_String.Type;

export const ProvisionedModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProvisionedModelStatus" }),
);

export type ProvisionedModelStatus = typeof Schema_String.Type;

export const TrustedAccessProgramStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrustedAccessProgramStatus" }),
);

export type TrustedAccessProgramStatus = typeof Schema_String.Type;

export const TrustedAccessProgramScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrustedAccessProgramScope" }),
);

export type TrustedAccessProgramScope = typeof Schema_String.Type;

export const TrustedAccessResolutionContext = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: Schema_String.check(schemaPattern_64),
      projectArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "TrustedAccessResolutionContext" }),
);

export type TrustedAccessResolutionContext = {
  readonly accountId: typeof Schema_String.Type;
  readonly projectArn?: typeof Schema_String.Type;
};

export const TrustedAccessProgramOptIn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrustedAccessProgramOptIn" }),
);

export type TrustedAccessProgramOptIn = typeof Schema_String.Type;

export const SortJobsBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortJobsBy" }),
);

export type SortJobsBy = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof Schema_String.Type;

export const AutomatedReasoningPolicySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
      version: Schema_String.check(isMaxCodePoints(12), schemaPattern_18),
      policyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_58,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "AutomatedReasoningPolicySummary" }),
);

export type AutomatedReasoningPolicySummary = {
  readonly policyArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly policyId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const SortModelsBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortModelsBy" }),
);

export type SortModelsBy = typeof Schema_String.Type;

export const OfferType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OfferType" }),
);

export type OfferType = typeof Schema_String.Type;

export const ModelCustomization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelCustomization" }),
);

export type ModelCustomization = typeof Schema_String.Type;

export const ModelModality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelModality" }),
);

export type ModelModality = typeof Schema_String.Type;

export const InferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InferenceType" }),
);

export type InferenceType = typeof Schema_String.Type;

export const ImportedModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_62,
    ),
    modelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_45,
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    instructSupported: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    modelArchitecture: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ImportedModelSummary" }),
);

export type ImportedModelSummary = {
  readonly modelArn: typeof Schema_String.Type;
  readonly modelName: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly instructSupported?: typeof Schema_Boolean.Type;
  readonly modelArchitecture?: typeof Schema_String.Type;
};

export const FineTuningJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FineTuningJobStatus" }),
);

export type FineTuningJobStatus = typeof Schema_String.Type;

export const SortByProvisionedModels = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortByProvisionedModels" }),
);

export type SortByProvisionedModels = typeof Schema_String.Type;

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

export const AdditionalModelRequestFields = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ).annotate({
        identifier: "AdditionalModelRequestFields",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AdditionalModelRequestFields = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const S3DataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_76,
    ),
  }).annotate({ identifier: "S3DataSource" }),
);

export type S3DataSource = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const ModelPackageArnDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelPackageArn: Schema_String.check(schemaPattern_93),
  }).annotate({ identifier: "ModelPackageArnDataSource" }),
);

export type ModelPackageArnDataSource = {
  readonly modelPackageArn: typeof Schema_String.Type;
};

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Schema_String.Type;

export const Validator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_76,
    ),
  }).annotate({ identifier: "Validator" }),
);

export type Validator = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const ModelInvocationJobS3OutputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      s3Uri: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_76,
      ),
      s3EncryptionKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
      s3BucketOwner: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_64)),
      ),
    }).annotate({ identifier: "ModelInvocationJobS3OutputDataConfig" }),
  );

export type ModelInvocationJobS3OutputDataConfig = {
  readonly s3Uri: typeof Schema_String.Type;
  readonly s3EncryptionKeyId?: typeof Schema_String.Type;
  readonly s3BucketOwner?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDefinitionTypeValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      value: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDefinitionTypeValue" }),
  );

export type AutomatedReasoningPolicyDefinitionTypeValue = {
  readonly value: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDeleteTypeAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDeleteTypeAnnotation" }),
  );

export type AutomatedReasoningPolicyDeleteTypeAnnotation = {
  readonly name: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyAddVariableAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      type: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      description: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
        schemaPattern_16,
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyAddVariableAnnotation",
    }),
  );

export type AutomatedReasoningPolicyAddVariableAnnotation = {
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyUpdateVariableAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      newName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_83,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyUpdateVariableAnnotation",
    }),
  );

export type AutomatedReasoningPolicyUpdateVariableAnnotation = {
  readonly name: typeof Schema_String.Type;
  readonly newName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDeleteVariableAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyDeleteVariableAnnotation",
    }),
  );

export type AutomatedReasoningPolicyDeleteVariableAnnotation = {
  readonly name: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyAddRuleAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      expression: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyAddRuleAnnotation" }),
  );

export type AutomatedReasoningPolicyAddRuleAnnotation = {
  readonly expression: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyUpdateRuleAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_84,
      ),
      expression: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyUpdateRuleAnnotation" }),
  );

export type AutomatedReasoningPolicyUpdateRuleAnnotation = {
  readonly ruleId: typeof Schema_String.Type;
  readonly expression: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDeleteRuleAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_84,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDeleteRuleAnnotation" }),
  );

export type AutomatedReasoningPolicyDeleteRuleAnnotation = {
  readonly ruleId: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      naturalLanguage: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
        schemaPattern_16,
      ),
    }).annotate({
      identifier:
        "AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation",
    }),
  );

export type AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation = {
  readonly naturalLanguage: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_84,
            ),
          ).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      feedback: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
        schemaPattern_16,
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation",
    }),
  );

export type AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation = {
  readonly ruleIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly feedback: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_84,
            ),
          ).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      scenarioExpression: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
      ),
      feedback: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({
      identifier:
        "AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation",
    }),
  );

export type AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation = {
  readonly ruleIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly scenarioExpression: typeof Schema_String.Type;
  readonly feedback?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyIngestContentAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      content: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(4096),
        schemaPattern_16,
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyIngestContentAnnotation",
    }),
  );

export type AutomatedReasoningPolicyIngestContentAnnotation = {
  readonly content: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyTestRunStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedReasoningPolicyTestRunStatus",
    }),
  );

export type AutomatedReasoningPolicyTestRunStatus = typeof Schema_String.Type;

export const AutomatedReasoningPolicyTestRunResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedReasoningPolicyTestRunResult",
    }),
  );

export type AutomatedReasoningPolicyTestRunResult = typeof Schema_String.Type;

export const CustomModelDeploymentUpdateStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CustomModelDeploymentUpdateStatus" }),
  );

export type CustomModelDeploymentUpdateStatus = typeof Schema_String.Type;

export const AgreementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgreementStatus" }),
);

export type AgreementStatus = typeof Schema_String.Type;

export const S3Config = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    keyPrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
    ),
  }).annotate({ identifier: "S3Config" }),
);

export type S3Config = {
  readonly bucketName: typeof Schema_String.Type;
  readonly keyPrefix?: typeof Schema_String.Type;
};

export const InputTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputTags" }),
);

export type InputTags = typeof Schema_String.Type;

export const ConfigurationOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationOwner" }),
);

export type ConfigurationOwner = typeof Schema_String.Type;

export const ModelEnforcement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includedModels: Schema_Array(Schema_String.check(schemaPattern_95)).check(
      isMinLength(1),
    ),
    excludedModels: Schema_Array(Schema_String.check(schemaPattern_96)).check(
      isMinLength(0),
    ),
  }).annotate({ identifier: "ModelEnforcement" }),
);

export type ModelEnforcement = {
  readonly includedModels: ReadonlyArray<typeof Schema_String.Type>;
  readonly excludedModels: ReadonlyArray<typeof Schema_String.Type>;
};

export const EvaluationTaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_97.annotate({ identifier: "EvaluationTaskType" }),
  ),
);

export type EvaluationTaskType = typeof Schema_String.Type;

export const TrustedAccessProgramProviderHandoff =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      enrollmentUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_72,
          ),
        ),
      ),
      applicationToken: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
      ),
      applicationTokenExpiresAt: Schema_String.annotate({
        format: "date-time",
      }),
    }).annotate({ identifier: "TrustedAccessProgramProviderHandoff" }),
  );

export type TrustedAccessProgramProviderHandoff = {
  readonly enrollmentUrl?: typeof Schema_String.Type;
  readonly applicationToken: typeof Schema_String.Type;
  readonly applicationTokenExpiresAt: typeof Schema_String.Type;
};

export const HumanWorkflowConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowDefinitionArn: Schema_String.check(
      isMaxCodePoints(1024),
      schemaPattern_99,
    ),
    instructions: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(5000),
          schemaPattern_100,
        ),
      ),
    ),
  }).annotate({ identifier: "HumanWorkflowConfig" }),
);

export type HumanWorkflowConfig = {
  readonly flowDefinitionArn: typeof Schema_String.Type;
  readonly instructions?: typeof Schema_String.Type;
};

export const HumanEvaluationCustomMetric = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_98,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_28,
          ),
        ),
      ),
      ratingMethod: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_31,
      ),
    }).annotate({ identifier: "HumanEvaluationCustomMetric" }),
);

export type HumanEvaluationCustomMetric = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly ratingMethod: typeof Schema_String.Type;
};

export const EvaluationPrecomputedInferenceSource =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inferenceSourceIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_101,
      ),
    }).annotate({ identifier: "EvaluationPrecomputedInferenceSource" }),
  );

export type EvaluationPrecomputedInferenceSource = {
  readonly inferenceSourceIdentifier: typeof Schema_String.Type;
};

export const GuardrailTopicType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailTopicType" }),
);

export type GuardrailTopicType = typeof Schema_String.Type;

export const GuardrailTopicAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GuardrailTopicAction",
    format: "password",
  }),
);

export type GuardrailTopicAction = typeof Schema_String.Type;

export const GuardrailTopicsTierName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GuardrailTopicsTierName",
    format: "password",
  }),
);

export type GuardrailTopicsTierName = typeof Schema_String.Type;

export const GuardrailContentFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailContentFilterType" }),
);

export type GuardrailContentFilterType = typeof Schema_String.Type;

export const GuardrailFilterStrength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailFilterStrength" }),
);

export type GuardrailFilterStrength = typeof Schema_String.Type;

export const GuardrailModality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GuardrailModality",
    format: "password",
  }),
);

export type GuardrailModality = typeof Schema_String.Type;

export const GuardrailContentFilterAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "GuardrailContentFilterAction",
      format: "password",
    }),
);

export type GuardrailContentFilterAction = typeof Schema_String.Type;

export const GuardrailContentFiltersTierName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({
      identifier: "GuardrailContentFiltersTierName",
      format: "password",
    }),
);

export type GuardrailContentFiltersTierName = typeof Schema_String.Type;

export const GuardrailWordAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({
    identifier: "GuardrailWordAction",
    format: "password",
  }),
);

export type GuardrailWordAction = typeof Schema_String.Type;

export const GuardrailManagedWordsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailManagedWordsType" }),
);

export type GuardrailManagedWordsType = typeof Schema_String.Type;

export const GuardrailPiiEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailPiiEntityType" }),
);

export type GuardrailPiiEntityType = typeof Schema_String.Type;

export const GuardrailSensitiveInformationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailSensitiveInformationAction",
    }),
  );

export type GuardrailSensitiveInformationAction = typeof Schema_String.Type;

export const GuardrailContextualGroundingFilterType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailContextualGroundingFilterType",
    }),
  );

export type GuardrailContextualGroundingFilterType = typeof Schema_String.Type;

export const GuardrailContextualGroundingAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailContextualGroundingAction",
      format: "password",
    }),
  );

export type GuardrailContextualGroundingAction = typeof Schema_String.Type;

export const GuardrailContextualGroundingTierName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailContextualGroundingTierName",
      format: "password",
    }),
  );

export type GuardrailContextualGroundingTierName = typeof Schema_String.Type;

export const InvocationLogSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3Uri: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_76,
        ),
      }).annotate({ title: "s3Uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InvocationLogSource" }),
);

export type InvocationLogSource = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const TeacherModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    teacherModelIdentifier: Schema_String.check(schemaPattern_102),
    maxResponseLengthForInference: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TeacherModelConfig" }),
);

export type TeacherModelConfig = {
  readonly teacherModelIdentifier: typeof Schema_String.Type;
  readonly maxResponseLengthForInference?: typeof Schema_Number.Type;
};

export const S3InputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3InputFormat" }),
);

export type S3InputFormat = typeof Schema_String.Type;

export const AutomatedReasoningPolicyDefinitionTypeValuePair =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      typeName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      valueName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyDefinitionTypeValuePair",
    }),
  );

export type AutomatedReasoningPolicyDefinitionTypeValuePair = {
  readonly typeName: typeof Schema_String.Type;
  readonly valueName: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDisjointRuleSet =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      variables: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_83,
        ),
      ).check(isMinLength(0), isMaxLength(600)),
      rules: Schema_Array(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_84,
        ),
      ).check(isMinLength(0), isMaxLength(500)),
    }).annotate({ identifier: "AutomatedReasoningPolicyDisjointRuleSet" }),
  );

export type AutomatedReasoningPolicyDisjointRuleSet = {
  readonly variables: ReadonlyArray<typeof Schema_String.Type>;
  readonly rules: ReadonlyArray<typeof Schema_String.Type>;
};

export const AutomatedReasoningCheckTooComplexFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AutomatedReasoningCheckTooComplexFinding" }),
  );

export type AutomatedReasoningCheckTooComplexFinding = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const AutomatedReasoningCheckNoTranslationsFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AutomatedReasoningCheckNoTranslationsFinding" }),
  );

export type AutomatedReasoningCheckNoTranslationsFinding = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const FoundationModelLifecycleStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "FoundationModelLifecycleStatus" }),
);

export type FoundationModelLifecycleStatus = typeof Schema_String.Type;

export const JobStatusDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatusDetails" }),
);

export type JobStatusDetails = typeof Schema_String.Type;

export const SelectiveGuardingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelectiveGuardingMode" }),
);

export type SelectiveGuardingMode = typeof Schema_String.Type;

export const EvaluationModelConfigSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bedrockModelIdentifiers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_90,
            ),
          ).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      precomputedInferenceSourceIdentifiers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern_101,
            ),
          ).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
    }).annotate({ identifier: "EvaluationModelConfigSummary" }),
);

export type EvaluationModelConfigSummary = {
  readonly bedrockModelIdentifiers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly precomputedInferenceSourceIdentifiers?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const EvaluationRagConfigSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bedrockKnowledgeBaseIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMaxCodePoints(10), schemaPattern_91),
        ).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    precomputedRagSourceIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_101,
          ),
        ).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "EvaluationRagConfigSummary" }),
);

export type EvaluationRagConfigSummary = {
  readonly bedrockKnowledgeBaseIdentifiers?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly precomputedRagSourceIdentifiers?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const LegalTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LegalTerm" }),
);

export type LegalTerm = {
  readonly url?: typeof Schema_String.Type;
};

export const SupportTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    refundPolicyDescription: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SupportTerm" }),
);

export type SupportTerm = {
  readonly refundPolicyDescription?: typeof Schema_String.Type;
};

export const ValidityTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementDuration: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ValidityTerm" }),
);

export type ValidityTerm = {
  readonly agreementDuration?: typeof Schema_String.Type;
};

export const BedrockEvaluatorModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_92,
    ),
  }).annotate({ identifier: "BedrockEvaluatorModel" }),
);

export type BedrockEvaluatorModel = {
  readonly modelIdentifier: typeof Schema_String.Type;
};

export const EvaluationPrecomputedRetrieveSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ragSourceIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_101,
      ),
    }).annotate({ identifier: "EvaluationPrecomputedRetrieveSourceConfig" }),
  );

export type EvaluationPrecomputedRetrieveSourceConfig = {
  readonly ragSourceIdentifier: typeof Schema_String.Type;
};

export const EvaluationPrecomputedRetrieveAndGenerateSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ragSourceIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_101,
      ),
    }).annotate({
      identifier: "EvaluationPrecomputedRetrieveAndGenerateSourceConfig",
    }),
  );

export type EvaluationPrecomputedRetrieveAndGenerateSourceConfig = {
  readonly ragSourceIdentifier: typeof Schema_String.Type;
};

export const RequestMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_104,
    ),
  )
    .annotate({ format: "password" })
    .check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(1).annotate({ expected: "a value with at most 1 entry" }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_105,
        ),
      ).annotate({
        identifier: "RequestMetadataMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RequestMetadataMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const LambdaGraderConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lambdaArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_106,
    ),
  }).annotate({ identifier: "LambdaGraderConfig" }),
);

export type LambdaGraderConfig = {
  readonly lambdaArn: typeof Schema_String.Type;
};

export const ReasoningEffort = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReasoningEffort" }),
);

export type ReasoningEffort = typeof Schema_String.Type;

export const AutomatedReasoningPolicyAddTypeValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      value: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyAddTypeValue" }),
  );

export type AutomatedReasoningPolicyAddTypeValue = {
  readonly value: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyUpdateTypeValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      value: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      newValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_83,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyUpdateTypeValue" }),
  );

export type AutomatedReasoningPolicyUpdateTypeValue = {
  readonly value: typeof Schema_String.Type;
  readonly newValue?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDeleteTypeValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      value: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDeleteTypeValue" }),
  );

export type AutomatedReasoningPolicyDeleteTypeValue = {
  readonly value: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyAnnotationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedReasoningPolicyAnnotationStatus",
    }),
  );

export type AutomatedReasoningPolicyAnnotationStatus =
  typeof Schema_String.Type;

export const AutomatedReasoningCheckRule = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_84,
          ),
        ),
      ),
      policyVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckRule" }),
);

export type AutomatedReasoningCheckRule = {
  readonly id?: typeof Schema_String.Type;
  readonly policyVersionArn?: typeof Schema_String.Type;
};

export const DimensionalPriceRate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimension: optionalKey(optionalRestJsonMember(Schema_String)),
    price: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    unit: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DimensionalPriceRate" }),
);

export type DimensionalPriceRate = {
  readonly dimension?: typeof Schema_String.Type;
  readonly price?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
};

export const EvaluationDatasetLocation = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3Uri: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_76,
        ),
      }).annotate({ title: "s3Uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationDatasetLocation" }),
);

export type EvaluationDatasetLocation = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const CustomMetricBedrockEvaluatorModel =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_92,
      ),
    }).annotate({ identifier: "CustomMetricBedrockEvaluatorModel" }),
  );

export type CustomMetricBedrockEvaluatorModel = {
  readonly modelIdentifier: typeof Schema_String.Type;
};

export const PerformanceConfigLatency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PerformanceConfigLatency" }),
);

export type PerformanceConfigLatency = typeof Schema_String.Type;

export const RetrieveAndGenerateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetrieveAndGenerateType" }),
);

export type RetrieveAndGenerateType = typeof Schema_String.Type;

export const AutomatedReasoningPolicyStatementReference =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      documentId: Schema_String.check(isMaxCodePoints(8), schemaPattern_103),
      statementId: Schema_String.check(isMaxCodePoints(8), schemaPattern_103),
    }).annotate({ identifier: "AutomatedReasoningPolicyStatementReference" }),
  );

export type AutomatedReasoningPolicyStatementReference = {
  readonly documentId: typeof Schema_String.Type;
  readonly statementId: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyStatementLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lines: Schema_Array(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "AutomatedReasoningPolicyStatementLocation" }),
  );

export type AutomatedReasoningPolicyStatementLocation = {
  readonly lines: ReadonlyArray<typeof Schema_Number.Type>;
};

export const AutomatedReasoningLogicStatement =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logic: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1000),
      ),
      naturalLanguage: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1000),
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningLogicStatement" }),
  );

export type AutomatedReasoningLogicStatement = {
  readonly logic: typeof Schema_String.Type;
  readonly naturalLanguage?: typeof Schema_String.Type;
};

export const AutomatedReasoningCheckInputTextReference =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      text: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1000),
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckInputTextReference" }),
  );

export type AutomatedReasoningCheckInputTextReference = {
  readonly text?: typeof Schema_String.Type;
};

export const AutomatedReasoningCheckLogicWarningType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedReasoningCheckLogicWarningType",
    }),
  );

export type AutomatedReasoningCheckLogicWarningType = typeof Schema_String.Type;

export const AutomatedReasoningPolicyPlanning =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AutomatedReasoningPolicyPlanning" }),
  );

export type AutomatedReasoningPolicyPlanning = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const AutomatedReasoningPolicyBuildMessageType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedReasoningPolicyBuildMessageType",
    }),
  );

export type AutomatedReasoningPolicyBuildMessageType =
  typeof Schema_String.Type;

export const AutomatedReasoningPolicyAnnotatedLine =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lineNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      lineText: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyAnnotatedLine" }),
  );

export type AutomatedReasoningPolicyAnnotatedLine = {
  readonly lineNumber?: typeof Schema_Number.Type;
  readonly lineText?: typeof Schema_String.Type;
};

export const RatingScaleItemValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        stringValue: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      }).annotate({ title: "stringValue" }),
      Struct({
        floatValue: Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "floatValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RatingScaleItemValue" }),
);

export type RatingScaleItemValue =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly floatValue: typeof Schema_Number.Type;
    };

export const SearchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchType" }),
);

export type SearchType = typeof Schema_String.Type;

export const PromptTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    textPromptTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(100000),
        ),
      ),
    ),
  }).annotate({ identifier: "PromptTemplate" }),
);

export type PromptTemplate = {
  readonly textPromptTemplate?: typeof Schema_String.Type;
};

export const GuardrailConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardrailId: Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
    guardrailVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_61,
    ),
  }).annotate({ identifier: "GuardrailConfiguration" }),
);

export type GuardrailConfiguration = {
  readonly guardrailId: typeof Schema_String.Type;
  readonly guardrailVersion: typeof Schema_String.Type;
};

export const ExternalSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExternalSourceType" }),
);

export type ExternalSourceType = typeof Schema_String.Type;

export const S3ObjectDoc = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_108,
    ),
  }).annotate({ identifier: "S3ObjectDoc" }),
);

export type S3ObjectDoc = {
  readonly uri: typeof Schema_String.Type;
};

export const ByteContentDoc = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
    contentType: Schema_String.check(schemaPattern_109),
    data: Schema_String.check(isMinLength(1), isMaxCodePoints(10485760)),
  }).annotate({ identifier: "ByteContentDoc" }),
);

export type ByteContentDoc = {
  readonly identifier: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly data: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDeleteTypeMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDeleteTypeMutation" }),
  );

export type AutomatedReasoningPolicyDeleteTypeMutation = {
  readonly name: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDeleteVariableMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyDeleteVariableMutation",
    }),
  );

export type AutomatedReasoningPolicyDeleteVariableMutation = {
  readonly name: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDeleteRuleMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_84,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDeleteRuleMutation" }),
  );

export type AutomatedReasoningPolicyDeleteRuleMutation = {
  readonly id: typeof Schema_String.Type;
};

export const FilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    value: Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "FilterAttribute" }),
);

export type FilterAttribute = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Json.Type;
};

export const VectorSearchRerankingConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "VectorSearchRerankingConfigurationType",
    }),
  );

export type VectorSearchRerankingConfigurationType = typeof Schema_String.Type;

export const TextInferenceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    maxTokens: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    stopSequences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ).check(isMinLength(0), isMaxLength(4)),
      ),
    ),
  }).annotate({ identifier: "TextInferenceConfig" }),
);

export type TextInferenceConfig = {
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly stopSequences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const QueryTransformationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryTransformationType" }),
);

export type QueryTransformationType = typeof Schema_String.Type;

export const AttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttributeType" }),
);

export type AttributeType = typeof Schema_String.Type;

export const RerankingMetadataSelectionMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RerankingMetadataSelectionMode" }),
);

export type RerankingMetadataSelectionMode = typeof Schema_String.Type;

export const FieldForReranking = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fieldName: Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
  }).annotate({ identifier: "FieldForReranking" }),
);

export type FieldForReranking = {
  readonly fieldName: typeof Schema_String.Type;
};

export const ListProjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_73,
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
    statusFilter: optionalKey(optionalRestJsonMember(ProjectStatus)),
  }),
);

export type ListProjectsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly statusFilter?: ProjectStatus;
};

export const CreateAutomatedReasoningPolicyVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      lastUpdatedDefinitionHash: Schema_String.check(
        isMinCodePoints(128),
        isMaxCodePoints(128),
        schemaPattern_19,
      ),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }),
  );

export type CreateAutomatedReasoningPolicyVersionRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly lastUpdatedDefinitionHash: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateCustomModelDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelDeploymentName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_21,
      ),
      modelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_24,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_25,
          ),
        ),
      ),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type CreateCustomModelDeploymentRequest = {
  readonly modelDeploymentName: typeof Schema_String.Type;
  readonly modelArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly clientRequestToken?: typeof Schema_String.Type;
};

export const CreateModelCopyJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceModelArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_23,
    ),
    targetModelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_21,
    ),
    modelKmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
    targetModelTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    clientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type CreateModelCopyJobRequest = {
  readonly sourceModelArn: typeof Schema_String.Type;
  readonly targetModelName: typeof Schema_String.Type;
  readonly modelKmsKeyId?: typeof Schema_String.Type;
  readonly targetModelTags?: ReadonlyArray<Tag>;
  readonly clientRequestToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceARN: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_14,
    ),
    tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tags: ReadonlyArray<Tag>;
};

export const CreateAutomatedReasoningPolicyTestCaseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      guardContent: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(2048),
      ),
      queryContent: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
          ),
        ),
      ),
      expectedAggregatedFindingsResult: AutomatedReasoningCheckResult,
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      confidenceThreshold: optionalKey(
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
    }),
  );

export type CreateAutomatedReasoningPolicyTestCaseRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly guardContent: typeof Schema_String.Type;
  readonly queryContent?: typeof Schema_String.Type;
  readonly expectedAggregatedFindingsResult: AutomatedReasoningCheckResult;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly confidenceThreshold?: typeof Schema_Number.Type;
};

export const UpdateAutomatedReasoningPolicyTestCaseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      testCaseId: Schema_String.check(isMaxCodePoints(12), schemaPattern_20),
      guardContent: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(2048),
      ),
      queryContent: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
          ),
        ),
      ),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      expectedAggregatedFindingsResult: AutomatedReasoningCheckResult,
      confidenceThreshold: optionalKey(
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
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type UpdateAutomatedReasoningPolicyTestCaseRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly testCaseId: typeof Schema_String.Type;
  readonly guardContent: typeof Schema_String.Type;
  readonly queryContent?: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly expectedAggregatedFindingsResult: AutomatedReasoningCheckResult;
  readonly confidenceThreshold?: typeof Schema_Number.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyScenario =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      expression: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
      ),
      alternateExpression: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
      ),
      expectedResult: AutomatedReasoningCheckResult,
      ruleIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_84,
        ),
      ).check(isMinLength(0), isMaxLength(100)),
    }).annotate({ identifier: "AutomatedReasoningPolicyScenario" }),
  );

export type AutomatedReasoningPolicyScenario = {
  readonly expression: typeof Schema_String.Type;
  readonly alternateExpression: typeof Schema_String.Type;
  readonly expectedResult: AutomatedReasoningCheckResult;
  readonly ruleIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const AutomatedReasoningPolicyTestCase =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testCaseId: Schema_String.check(isMaxCodePoints(12), schemaPattern_20),
      guardContent: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(2048),
      ),
      queryContent: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
          ),
        ),
      ),
      expectedAggregatedFindingsResult: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckResult),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      confidenceThreshold: optionalKey(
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
    }).annotate({ identifier: "AutomatedReasoningPolicyTestCase" }),
  );

export type AutomatedReasoningPolicyTestCase = {
  readonly testCaseId: typeof Schema_String.Type;
  readonly guardContent: typeof Schema_String.Type;
  readonly queryContent?: typeof Schema_String.Type;
  readonly expectedAggregatedFindingsResult?: AutomatedReasoningCheckResult;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly confidenceThreshold?: typeof Schema_Number.Type;
};

export const AutomatedReasoningPolicyGeneratedTestCase =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      queryContent: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
      ),
      guardContent: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(2048),
      ),
      expectedAggregatedFindingsResult: AutomatedReasoningCheckResult,
    }).annotate({ identifier: "AutomatedReasoningPolicyGeneratedTestCase" }),
  );

export type AutomatedReasoningPolicyGeneratedTestCase = {
  readonly queryContent: typeof Schema_String.Type;
  readonly guardContent: typeof Schema_String.Type;
  readonly expectedAggregatedFindingsResult: AutomatedReasoningCheckResult;
};

export const CreateInferenceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      inferenceProfileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_37,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_38,
          ),
        ),
      ),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      modelSource: InferenceProfileModelSource,
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }),
);

export type CreateInferenceProfileRequest = {
  readonly inferenceProfileName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly modelSource: InferenceProfileModelSource;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateInferenceProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inferenceProfileArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_39,
      ),
      status: optionalKey(optionalRestJsonMember(InferenceProfileStatus)),
    }),
  );

export type CreateInferenceProfileResponseContent = {
  readonly inferenceProfileArn: typeof Schema_String.Type;
  readonly status?: InferenceProfileStatus;
};

export const SageMakerEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    initialInstanceCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    instanceType: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    executionRole: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
    kmsEncryptionKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
    vpc: optionalKey(optionalRestJsonMember(VpcConfig)),
  }).annotate({ identifier: "SageMakerEndpoint" }),
);

export type SageMakerEndpoint = {
  readonly initialInstanceCount: typeof Schema_Number.Type;
  readonly instanceType: typeof Schema_String.Type;
  readonly executionRole: typeof Schema_String.Type;
  readonly kmsEncryptionKey?: typeof Schema_String.Type;
  readonly vpc?: VpcConfig;
};

export const CreatePromptRouterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
    promptRouterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_37,
    ),
    models: Schema_Array(PromptRouterTargetModel),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
          schemaPattern_38,
        ),
      ),
    ),
    routingCriteria: RoutingCriteria,
    fallbackModel: PromptRouterTargetModel,
    tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
  }),
);

export type CreatePromptRouterRequest = {
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly promptRouterName: typeof Schema_String.Type;
  readonly models: ReadonlyArray<PromptRouterTargetModel>;
  readonly description?: typeof Schema_String.Type;
  readonly routingCriteria: RoutingCriteria;
  readonly fallbackModel: PromptRouterTargetModel;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateProvisionedModelThroughputRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      modelUnits: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      provisionedModelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_45,
      ),
      modelId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_52,
      ),
      commitmentDuration: optionalKey(
        optionalRestJsonMember(CommitmentDuration),
      ),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }),
  );

export type CreateProvisionedModelThroughputRequest = {
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly modelUnits: typeof Schema_Number.Type;
  readonly provisionedModelName: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly commitmentDuration?: CommitmentDuration;
  readonly tags?: ReadonlyArray<Tag>;
};

export const DeleteAccountDataRetentionStorageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelProvider: DataRetentionStorageModelProvider,
    }),
  );

export type DeleteAccountDataRetentionStorageRequest = {
  readonly modelProvider: DataRetentionStorageModelProvider;
};

export const DeleteOrganizationDataRetentionStorageRequest =
  DeleteAccountDataRetentionStorageRequest;

export type DeleteOrganizationDataRetentionStorageRequest = {
  readonly modelProvider: DataRetentionStorageModelProvider;
};

export const DeleteProjectDataRetentionStorageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      projectIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      modelProvider: DataRetentionStorageModelProvider,
    }),
  );

export type DeleteProjectDataRetentionStorageRequest = {
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly modelProvider: DataRetentionStorageModelProvider;
};

export const GetAccountDataRetentionStorageRequest =
  DeleteAccountDataRetentionStorageRequest;

export type GetAccountDataRetentionStorageRequest = {
  readonly modelProvider: DataRetentionStorageModelProvider;
};

export const GetOrganizationDataRetentionStorageRequest =
  DeleteAccountDataRetentionStorageRequest;

export type GetOrganizationDataRetentionStorageRequest = {
  readonly modelProvider: DataRetentionStorageModelProvider;
};

export const GetProjectDataRetentionStorageRequest =
  DeleteProjectDataRetentionStorageRequest;

export type GetProjectDataRetentionStorageRequest = {
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly modelProvider: DataRetentionStorageModelProvider;
};

export const AutomatedReasoningPolicyAddRuleMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rule: AutomatedReasoningPolicyDefinitionRule,
    }).annotate({ identifier: "AutomatedReasoningPolicyAddRuleMutation" }),
  );

export type AutomatedReasoningPolicyAddRuleMutation = {
  readonly rule: AutomatedReasoningPolicyDefinitionRule;
};

export const AutomatedReasoningPolicyUpdateRuleMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rule: AutomatedReasoningPolicyDefinitionRule,
    }).annotate({ identifier: "AutomatedReasoningPolicyUpdateRuleMutation" }),
  );

export type AutomatedReasoningPolicyUpdateRuleMutation = {
  readonly rule: AutomatedReasoningPolicyDefinitionRule;
};

export const AutomatedReasoningPolicyAddVariableMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      variable: AutomatedReasoningPolicyDefinitionVariable,
    }).annotate({ identifier: "AutomatedReasoningPolicyAddVariableMutation" }),
  );

export type AutomatedReasoningPolicyAddVariableMutation = {
  readonly variable: AutomatedReasoningPolicyDefinitionVariable;
};

export const AutomatedReasoningPolicyUpdateVariableMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      variable: AutomatedReasoningPolicyDefinitionVariable,
    }).annotate({
      identifier: "AutomatedReasoningPolicyUpdateVariableMutation",
    }),
  );

export type AutomatedReasoningPolicyUpdateVariableMutation = {
  readonly variable: AutomatedReasoningPolicyDefinitionVariable;
};

export const GetAccountDataRetentionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mode: DataRetentionMode,
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetAccountDataRetentionResponseContent = {
  readonly mode: DataRetentionMode;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const PutAccountDataRetentionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      mode: DataRetentionMode,
    }),
);

export type PutAccountDataRetentionRequest = {
  readonly mode: DataRetentionMode;
};

export const PutAccountDataRetentionResponseContent =
  GetAccountDataRetentionResponseContent;

export type PutAccountDataRetentionResponseContent = {
  readonly mode: DataRetentionMode;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const ProjectDataRetention = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: DataRetentionMode,
  }).annotate({ identifier: "ProjectDataRetention" }),
);

export type ProjectDataRetention = {
  readonly mode: DataRetentionMode;
};

export const PutAccountDataRetentionStorageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelProvider: DataRetentionStorageModelProvider,
      storageDestination: DataRetentionStorageDestination,
      storageConfiguration: optionalKey(
        optionalRestJsonMember(DataRetentionStorageConfiguration),
      ),
    }),
  );

export type PutAccountDataRetentionStorageRequest = {
  readonly modelProvider: DataRetentionStorageModelProvider;
  readonly storageDestination: DataRetentionStorageDestination;
  readonly storageConfiguration?: DataRetentionStorageConfiguration;
};

export const PutOrganizationDataRetentionStorageRequest =
  PutAccountDataRetentionStorageRequest;

export type PutOrganizationDataRetentionStorageRequest = {
  readonly modelProvider: DataRetentionStorageModelProvider;
  readonly storageDestination: DataRetentionStorageDestination;
  readonly storageConfiguration?: DataRetentionStorageConfiguration;
};

export const PutProjectDataRetentionStorageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      projectIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      modelProvider: DataRetentionStorageModelProvider,
      storageDestination: DataRetentionStorageDestination,
      storageConfiguration: optionalKey(
        optionalRestJsonMember(DataRetentionStorageConfiguration),
      ),
    }),
  );

export type PutProjectDataRetentionStorageRequest = {
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly modelProvider: DataRetentionStorageModelProvider;
  readonly storageDestination: DataRetentionStorageDestination;
  readonly storageConfiguration?: DataRetentionStorageConfiguration;
};

export const GetAccountDataRetentionStorageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scope: DataRetentionStorageScope,
      modelProvider: DataRetentionStorageModelProvider,
      storageDestination: DataRetentionStorageDestination,
      storageConfiguration: optionalKey(
        optionalRestJsonMember(DataRetentionStorageConfiguration),
      ),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      kmsKeyStatus: optionalKey(
        optionalRestJsonMember(DataRetentionStorageResourceStatus),
      ),
      s3BucketStatus: optionalKey(
        optionalRestJsonMember(DataRetentionStorageResourceStatus),
      ),
    }),
  );

export type GetAccountDataRetentionStorageResponseContent = {
  readonly scope: DataRetentionStorageScope;
  readonly modelProvider: DataRetentionStorageModelProvider;
  readonly storageDestination: DataRetentionStorageDestination;
  readonly storageConfiguration?: DataRetentionStorageConfiguration;
  readonly updatedAt: typeof Schema_String.Type;
  readonly kmsKeyStatus?: DataRetentionStorageResourceStatus;
  readonly s3BucketStatus?: DataRetentionStorageResourceStatus;
};

export const GetOrganizationDataRetentionStorageResponseContent =
  GetAccountDataRetentionStorageResponseContent;

export type GetOrganizationDataRetentionStorageResponseContent = {
  readonly scope: DataRetentionStorageScope;
  readonly modelProvider: DataRetentionStorageModelProvider;
  readonly storageDestination: DataRetentionStorageDestination;
  readonly storageConfiguration?: DataRetentionStorageConfiguration;
  readonly updatedAt: typeof Schema_String.Type;
  readonly kmsKeyStatus?: DataRetentionStorageResourceStatus;
  readonly s3BucketStatus?: DataRetentionStorageResourceStatus;
};

export const GetProjectDataRetentionStorageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scope: DataRetentionStorageScope,
      modelProvider: DataRetentionStorageModelProvider,
      storageDestination: DataRetentionStorageDestination,
      storageConfiguration: optionalKey(
        optionalRestJsonMember(DataRetentionStorageConfiguration),
      ),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      kmsKeyStatus: optionalKey(
        optionalRestJsonMember(DataRetentionStorageResourceStatus),
      ),
      s3BucketStatus: optionalKey(
        optionalRestJsonMember(DataRetentionStorageResourceStatus),
      ),
      projectArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    }),
  );

export type GetProjectDataRetentionStorageResponseContent = {
  readonly scope: DataRetentionStorageScope;
  readonly modelProvider: DataRetentionStorageModelProvider;
  readonly storageDestination: DataRetentionStorageDestination;
  readonly storageConfiguration?: DataRetentionStorageConfiguration;
  readonly updatedAt: typeof Schema_String.Type;
  readonly kmsKeyStatus?: DataRetentionStorageResourceStatus;
  readonly s3BucketStatus?: DataRetentionStorageResourceStatus;
  readonly projectArn: typeof Schema_String.Type;
};

export const PutAccountDataRetentionStorageResponseContent =
  GetAccountDataRetentionStorageResponseContent;

export type PutAccountDataRetentionStorageResponseContent = {
  readonly scope: DataRetentionStorageScope;
  readonly modelProvider: DataRetentionStorageModelProvider;
  readonly storageDestination: DataRetentionStorageDestination;
  readonly storageConfiguration?: DataRetentionStorageConfiguration;
  readonly updatedAt: typeof Schema_String.Type;
  readonly kmsKeyStatus?: DataRetentionStorageResourceStatus;
  readonly s3BucketStatus?: DataRetentionStorageResourceStatus;
};

export const PutOrganizationDataRetentionStorageResponseContent =
  GetAccountDataRetentionStorageResponseContent;

export type PutOrganizationDataRetentionStorageResponseContent = {
  readonly scope: DataRetentionStorageScope;
  readonly modelProvider: DataRetentionStorageModelProvider;
  readonly storageDestination: DataRetentionStorageDestination;
  readonly storageConfiguration?: DataRetentionStorageConfiguration;
  readonly updatedAt: typeof Schema_String.Type;
  readonly kmsKeyStatus?: DataRetentionStorageResourceStatus;
  readonly s3BucketStatus?: DataRetentionStorageResourceStatus;
};

export const PutProjectDataRetentionStorageResponseContent =
  GetProjectDataRetentionStorageResponseContent;

export type PutProjectDataRetentionStorageResponseContent = {
  readonly scope: DataRetentionStorageScope;
  readonly modelProvider: DataRetentionStorageModelProvider;
  readonly storageDestination: DataRetentionStorageDestination;
  readonly storageConfiguration?: DataRetentionStorageConfiguration;
  readonly updatedAt: typeof Schema_String.Type;
  readonly kmsKeyStatus?: DataRetentionStorageResourceStatus;
  readonly s3BucketStatus?: DataRetentionStorageResourceStatus;
  readonly projectArn: typeof Schema_String.Type;
};

export const BatchDeleteAdvancedPromptOptimizationJobItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobIdentifier: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_6,
      ),
      jobStatus: AdvancedPromptOptimizationJobStatus,
    }).annotate({ identifier: "BatchDeleteAdvancedPromptOptimizationJobItem" }),
  );

export type BatchDeleteAdvancedPromptOptimizationJobItem = {
  readonly jobIdentifier: typeof Schema_String.Type;
  readonly jobStatus: AdvancedPromptOptimizationJobStatus;
};

export const AdvancedPromptOptimizationJobSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_13),
      jobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_10,
      ),
      jobStatus: AdvancedPromptOptimizationJobStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "AdvancedPromptOptimizationJobSummary" }),
  );

export type AdvancedPromptOptimizationJobSummary = {
  readonly jobArn: typeof Schema_String.Type;
  readonly jobName: typeof Schema_String.Type;
  readonly jobStatus: AdvancedPromptOptimizationJobStatus;
  readonly creationTime: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyBuildWorkflowSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      status: AutomatedReasoningPolicyBuildWorkflowStatus,
      buildWorkflowType: AutomatedReasoningPolicyBuildWorkflowType,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "AutomatedReasoningPolicyBuildWorkflowSummary" }),
  );

export type AutomatedReasoningPolicyBuildWorkflowSummary = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly status: AutomatedReasoningPolicyBuildWorkflowStatus;
  readonly buildWorkflowType: AutomatedReasoningPolicyBuildWorkflowType;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetAutomatedReasoningPolicyBuildWorkflowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      status: AutomatedReasoningPolicyBuildWorkflowStatus,
      buildWorkflowType: AutomatedReasoningPolicyBuildWorkflowType,
      documentName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(256),
          ),
        ),
      ),
      documentContentType: optionalKey(
        optionalRestJsonMember(
          AutomatedReasoningPolicyBuildDocumentContentType,
        ),
      ),
      documentDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(4000),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetAutomatedReasoningPolicyBuildWorkflowResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly status: AutomatedReasoningPolicyBuildWorkflowStatus;
  readonly buildWorkflowType: AutomatedReasoningPolicyBuildWorkflowType;
  readonly documentName?: typeof Schema_String.Type;
  readonly documentContentType?: AutomatedReasoningPolicyBuildDocumentContentType;
  readonly documentDescription?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicySourceDocument =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      document: Schema_String.check(isMinLength(1), isMaxCodePoints(5000000)),
      documentContentType: AutomatedReasoningPolicyBuildDocumentContentType,
      documentName: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(256),
      ),
      documentDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(4000),
          ),
        ),
      ),
      documentHash: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(64),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicySourceDocument" }),
  );

export type AutomatedReasoningPolicySourceDocument = {
  readonly document: typeof Schema_String.Type;
  readonly documentContentType: AutomatedReasoningPolicyBuildDocumentContentType;
  readonly documentName: typeof Schema_String.Type;
  readonly documentDescription?: typeof Schema_String.Type;
  readonly documentHash: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyBuildWorkflowDocument =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      document: Schema_String.check(isMinLength(1), isMaxCodePoints(5000000)),
      documentContentType: AutomatedReasoningPolicyBuildDocumentContentType,
      documentName: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(256),
      ),
      documentDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(4000),
          ),
        ),
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyBuildWorkflowDocument",
    }),
  );

export type AutomatedReasoningPolicyBuildWorkflowDocument = {
  readonly document: typeof Schema_String.Type;
  readonly documentContentType: AutomatedReasoningPolicyBuildDocumentContentType;
  readonly documentName: typeof Schema_String.Type;
  readonly documentDescription?: typeof Schema_String.Type;
};

export const GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      assetType: AutomatedReasoningPolicyBuildResultAssetType,
      assetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(36), schemaPattern_59),
        ),
      ),
    }),
  );

export type GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly assetType: AutomatedReasoningPolicyBuildResultAssetType;
  readonly assetId?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyBuildResultAssetManifestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assetType: AutomatedReasoningPolicyBuildResultAssetType,
      assetName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(256),
          ),
        ),
      ),
      assetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(36), schemaPattern_59),
        ),
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyBuildResultAssetManifestEntry",
    }),
  );

export type AutomatedReasoningPolicyBuildResultAssetManifestEntry = {
  readonly assetType: AutomatedReasoningPolicyBuildResultAssetType;
  readonly assetName?: typeof Schema_String.Type;
  readonly assetId?: typeof Schema_String.Type;
};

export const CustomModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_24,
    ),
    modelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_21,
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    baseModelArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_23,
    ),
    baseModelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_89,
    ),
    customizationType: optionalKey(optionalRestJsonMember(CustomizationType)),
    ownerAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_64)),
    ),
    modelStatus: optionalKey(optionalRestJsonMember(ModelStatus)),
  }).annotate({ identifier: "CustomModelSummary" }),
);

export type CustomModelSummary = {
  readonly modelArn: typeof Schema_String.Type;
  readonly modelName: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly baseModelArn: typeof Schema_String.Type;
  readonly baseModelName: typeof Schema_String.Type;
  readonly customizationType?: CustomizationType;
  readonly ownerAccountId?: typeof Schema_String.Type;
  readonly modelStatus?: ModelStatus;
};

export const CustomModelDeploymentSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      customModelDeploymentArn: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_26,
      ),
      customModelDeploymentName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_21,
      ),
      modelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_23,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: CustomModelDeploymentStatus,
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      failureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
    }).annotate({ identifier: "CustomModelDeploymentSummary" }),
);

export type CustomModelDeploymentSummary = {
  readonly customModelDeploymentArn: typeof Schema_String.Type;
  readonly customModelDeploymentName: typeof Schema_String.Type;
  readonly modelArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: CustomModelDeploymentStatus;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const BatchDeleteEvaluationJobItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobIdentifier: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1011),
        schemaPattern_7,
      ),
      jobStatus: EvaluationJobStatus,
    }).annotate({ identifier: "BatchDeleteEvaluationJobItem" }),
);

export type BatchDeleteEvaluationJobItem = {
  readonly jobIdentifier: typeof Schema_String.Type;
  readonly jobStatus: EvaluationJobStatus;
};

export const GuardrailSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
    arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_33),
    status: GuardrailStatus,
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_31,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    version: Schema_String.check(schemaPattern_61),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    crossRegionDetails: optionalKey(
      optionalRestJsonMember(GuardrailCrossRegionDetails),
    ),
  }).annotate({ identifier: "GuardrailSummary" }),
);

export type GuardrailSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: GuardrailStatus;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly crossRegionDetails?: GuardrailCrossRegionDetails;
};

export const GetInferenceProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inferenceProfileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_37,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_38,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      inferenceProfileArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_39,
      ),
      models: Schema_Array(InferenceProfileModel).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      inferenceProfileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_63,
      ),
      status: InferenceProfileStatus,
      type: InferenceProfileType,
    }),
  );

export type GetInferenceProfileResponseContent = {
  readonly inferenceProfileName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly inferenceProfileArn: typeof Schema_String.Type;
  readonly models: ReadonlyArray<InferenceProfileModel>;
  readonly inferenceProfileId: typeof Schema_String.Type;
  readonly status: InferenceProfileStatus;
  readonly type: InferenceProfileType;
};

export const ListInferenceProfilesRequest = /* @__PURE__ */ initializeSchema(
  () =>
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
            schemaPattern_73,
          ),
        ),
      ),
      typeEquals: optionalKey(optionalRestJsonMember(InferenceProfileType)),
      projectIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListInferenceProfilesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly typeEquals?: InferenceProfileType;
  readonly projectIdentifier?: typeof Schema_String.Type;
};

export const InferenceProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inferenceProfileName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_37,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
          schemaPattern_38,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    inferenceProfileArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_39,
    ),
    models: Schema_Array(InferenceProfileModel).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    inferenceProfileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_63,
    ),
    status: InferenceProfileStatus,
    type: InferenceProfileType,
  }).annotate({ identifier: "InferenceProfileSummary" }),
);

export type InferenceProfileSummary = {
  readonly inferenceProfileName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly inferenceProfileArn: typeof Schema_String.Type;
  readonly models: ReadonlyArray<InferenceProfileModel>;
  readonly inferenceProfileId: typeof Schema_String.Type;
  readonly status: InferenceProfileStatus;
  readonly type: InferenceProfileType;
};

export const GetModelCopyJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_41),
      status: ModelCopyJobStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      targetModelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_24,
      ),
      targetModelName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_21,
          ),
        ),
      ),
      sourceAccountId: Schema_String.check(schemaPattern_64),
      sourceModelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_23,
      ),
      targetModelKmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      targetModelTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      failureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      sourceModelName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_21,
          ),
        ),
      ),
    }),
);

export type GetModelCopyJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
  readonly status: ModelCopyJobStatus;
  readonly creationTime: typeof Schema_String.Type;
  readonly targetModelArn: typeof Schema_String.Type;
  readonly targetModelName?: typeof Schema_String.Type;
  readonly sourceAccountId: typeof Schema_String.Type;
  readonly sourceModelArn: typeof Schema_String.Type;
  readonly targetModelKmsKeyArn?: typeof Schema_String.Type;
  readonly targetModelTags?: ReadonlyArray<Tag>;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly sourceModelName?: typeof Schema_String.Type;
};

export const ModelCopyJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_41),
    status: ModelCopyJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    targetModelArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_24,
    ),
    targetModelName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_21,
        ),
      ),
    ),
    sourceAccountId: Schema_String.check(schemaPattern_64),
    sourceModelArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_23,
    ),
    targetModelKmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    targetModelTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    failureMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
    sourceModelName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_21,
        ),
      ),
    ),
  }).annotate({ identifier: "ModelCopyJobSummary" }),
);

export type ModelCopyJobSummary = {
  readonly jobArn: typeof Schema_String.Type;
  readonly status: ModelCopyJobStatus;
  readonly creationTime: typeof Schema_String.Type;
  readonly targetModelArn: typeof Schema_String.Type;
  readonly targetModelName?: typeof Schema_String.Type;
  readonly sourceAccountId: typeof Schema_String.Type;
  readonly sourceModelArn: typeof Schema_String.Type;
  readonly targetModelKmsKeyArn?: typeof Schema_String.Type;
  readonly targetModelTags?: ReadonlyArray<Tag>;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly sourceModelName?: typeof Schema_String.Type;
};

export const ModelImportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_46),
    jobName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_42,
    ),
    status: ModelImportJobStatus,
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    endTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    importedModelArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_62,
        ),
      ),
    ),
    importedModelName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_45,
        ),
      ),
    ),
  }).annotate({ identifier: "ModelImportJobSummary" }),
);

export type ModelImportJobSummary = {
  readonly jobArn: typeof Schema_String.Type;
  readonly jobName: typeof Schema_String.Type;
  readonly status: ModelImportJobStatus;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly importedModelArn?: typeof Schema_String.Type;
  readonly importedModelName?: typeof Schema_String.Type;
};

export const GetPromptRouterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      promptRouterName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_37,
      ),
      routingCriteria: RoutingCriteria,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_38,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      promptRouterArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_51,
      ),
      models: Schema_Array(PromptRouterTargetModel),
      fallbackModel: PromptRouterTargetModel,
      status: PromptRouterStatus,
      type: PromptRouterType,
    }),
);

export type GetPromptRouterResponseContent = {
  readonly promptRouterName: typeof Schema_String.Type;
  readonly routingCriteria: RoutingCriteria;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly promptRouterArn: typeof Schema_String.Type;
  readonly models: ReadonlyArray<PromptRouterTargetModel>;
  readonly fallbackModel: PromptRouterTargetModel;
  readonly status: PromptRouterStatus;
  readonly type: PromptRouterType;
};

export const PromptRouterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promptRouterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_37,
    ),
    routingCriteria: RoutingCriteria,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
          schemaPattern_38,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    promptRouterArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_51,
    ),
    models: Schema_Array(PromptRouterTargetModel),
    fallbackModel: PromptRouterTargetModel,
    status: PromptRouterStatus,
    type: PromptRouterType,
  }).annotate({ identifier: "PromptRouterSummary" }),
);

export type PromptRouterSummary = {
  readonly promptRouterName: typeof Schema_String.Type;
  readonly routingCriteria: RoutingCriteria;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly promptRouterArn: typeof Schema_String.Type;
  readonly models: ReadonlyArray<PromptRouterTargetModel>;
  readonly fallbackModel: PromptRouterTargetModel;
  readonly status: PromptRouterStatus;
  readonly type: PromptRouterType;
};

export const GetProvisionedModelThroughputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelUnits: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      desiredModelUnits: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      provisionedModelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_45,
      ),
      provisionedModelArn: Schema_String.check(schemaPattern_53),
      modelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_23,
      ),
      desiredModelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_23,
      ),
      foundationModelArn: Schema_String.check(schemaPattern_66),
      status: ProvisionedModelStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedTime: Schema_String.annotate({ format: "date-time" }),
      failureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      commitmentDuration: optionalKey(
        optionalRestJsonMember(CommitmentDuration),
      ),
      commitmentExpirationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetProvisionedModelThroughputResponseContent = {
  readonly modelUnits: typeof Schema_Number.Type;
  readonly desiredModelUnits: typeof Schema_Number.Type;
  readonly provisionedModelName: typeof Schema_String.Type;
  readonly provisionedModelArn: typeof Schema_String.Type;
  readonly modelArn: typeof Schema_String.Type;
  readonly desiredModelArn: typeof Schema_String.Type;
  readonly foundationModelArn: typeof Schema_String.Type;
  readonly status: ProvisionedModelStatus;
  readonly creationTime: typeof Schema_String.Type;
  readonly lastModifiedTime: typeof Schema_String.Type;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly commitmentDuration?: CommitmentDuration;
  readonly commitmentExpirationTime?: typeof Schema_String.Type;
};

export const ProvisionedModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    provisionedModelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_45,
    ),
    provisionedModelArn: Schema_String.check(schemaPattern_53),
    modelArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_23,
    ),
    desiredModelArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_23,
    ),
    foundationModelArn: Schema_String.check(schemaPattern_66),
    modelUnits: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    desiredModelUnits: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    status: ProvisionedModelStatus,
    commitmentDuration: optionalKey(optionalRestJsonMember(CommitmentDuration)),
    commitmentExpirationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ProvisionedModelSummary" }),
);

export type ProvisionedModelSummary = {
  readonly provisionedModelName: typeof Schema_String.Type;
  readonly provisionedModelArn: typeof Schema_String.Type;
  readonly modelArn: typeof Schema_String.Type;
  readonly desiredModelArn: typeof Schema_String.Type;
  readonly foundationModelArn: typeof Schema_String.Type;
  readonly modelUnits: typeof Schema_Number.Type;
  readonly desiredModelUnits: typeof Schema_Number.Type;
  readonly status: ProvisionedModelStatus;
  readonly commitmentDuration?: CommitmentDuration;
  readonly commitmentExpirationTime?: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly lastModifiedTime: typeof Schema_String.Type;
};

export const GetTrustedAccessProgramResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      programId: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(64),
        schemaPattern_71,
      ),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      description: Schema_String,
      providerName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(20),
        schemaPattern_25,
      ),
      detailsUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(4096),
        schemaPattern_72,
      ),
      enrollmentUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_72,
          ),
        ),
      ),
      status: TrustedAccessProgramStatus,
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      source: TrustedAccessProgramScope,
      eligibilityScope: optionalKey(
        optionalRestJsonMember(TrustedAccessProgramScope),
      ),
      resolvedFor: TrustedAccessResolutionContext,
      optIn: TrustedAccessProgramOptIn,
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetTrustedAccessProgramResponseContent = {
  readonly programId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly providerName: typeof Schema_String.Type;
  readonly detailsUrl: typeof Schema_String.Type;
  readonly enrollmentUrl?: typeof Schema_String.Type;
  readonly status: TrustedAccessProgramStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly source: TrustedAccessProgramScope;
  readonly eligibilityScope?: TrustedAccessProgramScope;
  readonly resolvedFor: TrustedAccessResolutionContext;
  readonly optIn: TrustedAccessProgramOptIn;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetTrustedAccessProgramAccountEnrollmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optIn: TrustedAccessProgramOptIn,
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetTrustedAccessProgramAccountEnrollmentResponseContent = {
  readonly optIn: TrustedAccessProgramOptIn;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetTrustedAccessProgramOrganizationEnrollmentResponseContent =
  GetTrustedAccessProgramAccountEnrollmentResponseContent;

export type GetTrustedAccessProgramOrganizationEnrollmentResponseContent = {
  readonly optIn: TrustedAccessProgramOptIn;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetTrustedAccessProgramProjectEnrollmentResponseContent =
  GetTrustedAccessProgramAccountEnrollmentResponseContent;

export type GetTrustedAccessProgramProjectEnrollmentResponseContent = {
  readonly optIn: TrustedAccessProgramOptIn;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const PutTrustedAccessProgramAccountEnrollmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      programIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(115),
        schemaPattern_70,
      ),
      optIn: TrustedAccessProgramOptIn,
    }),
  );

export type PutTrustedAccessProgramAccountEnrollmentRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
  readonly optIn: TrustedAccessProgramOptIn;
};

export const PutTrustedAccessProgramAccountEnrollmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optIn: TrustedAccessProgramOptIn,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type PutTrustedAccessProgramAccountEnrollmentResponseContent = {
  readonly optIn: TrustedAccessProgramOptIn;
  readonly updatedAt: typeof Schema_String.Type;
};

export const PutTrustedAccessProgramOrganizationEnrollmentRequest =
  PutTrustedAccessProgramAccountEnrollmentRequest;

export type PutTrustedAccessProgramOrganizationEnrollmentRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
  readonly optIn: TrustedAccessProgramOptIn;
};

export const PutTrustedAccessProgramOrganizationEnrollmentResponseContent =
  PutTrustedAccessProgramAccountEnrollmentResponseContent;

export type PutTrustedAccessProgramOrganizationEnrollmentResponseContent = {
  readonly optIn: TrustedAccessProgramOptIn;
  readonly updatedAt: typeof Schema_String.Type;
};

export const PutTrustedAccessProgramProjectEnrollmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      programIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(115),
        schemaPattern_70,
      ),
      projectIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      optIn: TrustedAccessProgramOptIn,
    }),
  );

export type PutTrustedAccessProgramProjectEnrollmentRequest = {
  readonly programIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly optIn: TrustedAccessProgramOptIn;
};

export const PutTrustedAccessProgramProjectEnrollmentResponseContent =
  PutTrustedAccessProgramAccountEnrollmentResponseContent;

export type PutTrustedAccessProgramProjectEnrollmentResponseContent = {
  readonly optIn: TrustedAccessProgramOptIn;
  readonly updatedAt: typeof Schema_String.Type;
};

export const TrustedAccessProgramSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      programId: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(64),
        schemaPattern_71,
      ),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      description: Schema_String,
      providerName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(20),
        schemaPattern_25,
      ),
      detailsUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(4096),
        schemaPattern_72,
      ),
      enrollmentUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_72,
          ),
        ),
      ),
      status: TrustedAccessProgramStatus,
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      source: TrustedAccessProgramScope,
      eligibilityScope: optionalKey(
        optionalRestJsonMember(TrustedAccessProgramScope),
      ),
      resolvedFor: TrustedAccessResolutionContext,
      optIn: TrustedAccessProgramOptIn,
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "TrustedAccessProgramSummary" }),
);

export type TrustedAccessProgramSummary = {
  readonly programId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly providerName: typeof Schema_String.Type;
  readonly detailsUrl: typeof Schema_String.Type;
  readonly enrollmentUrl?: typeof Schema_String.Type;
  readonly status: TrustedAccessProgramStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly source: TrustedAccessProgramScope;
  readonly eligibilityScope?: TrustedAccessProgramScope;
  readonly resolvedFor: TrustedAccessResolutionContext;
  readonly optIn: TrustedAccessProgramOptIn;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const ListAdvancedPromptOptimizationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
            schemaPattern_73,
          ),
        ),
      ),
      sortBy: optionalKey(optionalRestJsonMember(SortJobsBy)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    }),
  );

export type ListAdvancedPromptOptimizationJobsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortJobsBy;
  readonly sortOrder?: SortOrder;
};

export const ListEvaluationJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creationTimeAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    creationTimeBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusEquals: optionalKey(optionalRestJsonMember(EvaluationJobStatus)),
    applicationTypeEquals: optionalKey(optionalRestJsonMember(ApplicationType)),
    nameContains: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_27,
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
          schemaPattern_73,
        ),
      ),
    ),
    sortBy: optionalKey(optionalRestJsonMember(SortJobsBy)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }),
);

export type ListEvaluationJobsRequest = {
  readonly creationTimeAfter?: typeof Schema_String.Type;
  readonly creationTimeBefore?: typeof Schema_String.Type;
  readonly statusEquals?: EvaluationJobStatus;
  readonly applicationTypeEquals?: ApplicationType;
  readonly nameContains?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortJobsBy;
  readonly sortOrder?: SortOrder;
};

export const ListModelCopyJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creationTimeAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    creationTimeBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusEquals: optionalKey(optionalRestJsonMember(ModelCopyJobStatus)),
    sourceAccountEquals: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_64)),
    ),
    sourceModelArnEquals: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_23,
        ),
      ),
    ),
    targetModelNameContains: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_21,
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
          schemaPattern_73,
        ),
      ),
    ),
    sortBy: optionalKey(optionalRestJsonMember(SortJobsBy)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }),
);

export type ListModelCopyJobsRequest = {
  readonly creationTimeAfter?: typeof Schema_String.Type;
  readonly creationTimeBefore?: typeof Schema_String.Type;
  readonly statusEquals?: ModelCopyJobStatus;
  readonly sourceAccountEquals?: typeof Schema_String.Type;
  readonly sourceModelArnEquals?: typeof Schema_String.Type;
  readonly targetModelNameContains?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortJobsBy;
  readonly sortOrder?: SortOrder;
};

export const ListModelImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creationTimeAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    creationTimeBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusEquals: optionalKey(optionalRestJsonMember(ModelImportJobStatus)),
    nameContains: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_42,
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
          schemaPattern_73,
        ),
      ),
    ),
    sortBy: optionalKey(optionalRestJsonMember(SortJobsBy)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }),
);

export type ListModelImportJobsRequest = {
  readonly creationTimeAfter?: typeof Schema_String.Type;
  readonly creationTimeBefore?: typeof Schema_String.Type;
  readonly statusEquals?: ModelImportJobStatus;
  readonly nameContains?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortJobsBy;
  readonly sortOrder?: SortOrder;
};

export const ListModelInvocationJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      submitTimeAfter: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      submitTimeBefore: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      statusEquals: optionalKey(
        optionalRestJsonMember(ModelInvocationJobStatus),
      ),
      nameContains: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_47,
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
            schemaPattern_73,
          ),
        ),
      ),
      sortBy: optionalKey(optionalRestJsonMember(SortJobsBy)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    }),
);

export type ListModelInvocationJobsRequest = {
  readonly submitTimeAfter?: typeof Schema_String.Type;
  readonly submitTimeBefore?: typeof Schema_String.Type;
  readonly statusEquals?: ModelInvocationJobStatus;
  readonly nameContains?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortJobsBy;
  readonly sortOrder?: SortOrder;
};

export const ListAutomatedReasoningPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      automatedReasoningPolicySummaries: Schema_Array(
        AutomatedReasoningPolicySummary,
      ).check(isMinLength(0), isMaxLength(1000)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListAutomatedReasoningPoliciesResponseContent = {
  readonly automatedReasoningPolicySummaries: ReadonlyArray<AutomatedReasoningPolicySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCustomModelDeploymentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      createdBefore: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdAfter: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      nameContains: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_21,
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
            schemaPattern_73,
          ),
        ),
      ),
      sortBy: optionalKey(optionalRestJsonMember(SortModelsBy)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      statusEquals: optionalKey(
        optionalRestJsonMember(CustomModelDeploymentStatus),
      ),
      modelArnEquals: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_24,
          ),
        ),
      ),
    }),
  );

export type ListCustomModelDeploymentsRequest = {
  readonly createdBefore?: typeof Schema_String.Type;
  readonly createdAfter?: typeof Schema_String.Type;
  readonly nameContains?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortModelsBy;
  readonly sortOrder?: SortOrder;
  readonly statusEquals?: CustomModelDeploymentStatus;
  readonly modelArnEquals?: typeof Schema_String.Type;
};

export const ListCustomModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creationTimeBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    creationTimeAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    nameContains: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_21,
        ),
      ),
    ),
    baseModelArnEquals: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_23,
        ),
      ),
    ),
    foundationModelArnEquals: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_66)),
    ),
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
          schemaPattern_73,
        ),
      ),
    ),
    sortBy: optionalKey(optionalRestJsonMember(SortModelsBy)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    isOwned: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    modelStatus: optionalKey(optionalRestJsonMember(ModelStatus)),
  }),
);

export type ListCustomModelsRequest = {
  readonly creationTimeBefore?: typeof Schema_String.Type;
  readonly creationTimeAfter?: typeof Schema_String.Type;
  readonly nameContains?: typeof Schema_String.Type;
  readonly baseModelArnEquals?: typeof Schema_String.Type;
  readonly foundationModelArnEquals?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortModelsBy;
  readonly sortOrder?: SortOrder;
  readonly isOwned?: typeof Schema_Boolean.Type;
  readonly modelStatus?: ModelStatus;
};

export const ListImportedModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creationTimeBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    creationTimeAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    nameContains: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_45,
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
          schemaPattern_73,
        ),
      ),
    ),
    sortBy: optionalKey(optionalRestJsonMember(SortModelsBy)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }),
);

export type ListImportedModelsRequest = {
  readonly creationTimeBefore?: typeof Schema_String.Type;
  readonly creationTimeAfter?: typeof Schema_String.Type;
  readonly nameContains?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortModelsBy;
  readonly sortOrder?: SortOrder;
};

export const ListFoundationModelAgreementOffersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelId: Schema_String.check(isMaxCodePoints(140), schemaPattern_30),
      offerType: optionalKey(optionalRestJsonMember(OfferType)),
    }),
  );

export type ListFoundationModelAgreementOffersRequest = {
  readonly modelId: typeof Schema_String.Type;
  readonly offerType?: OfferType;
};

export const ListFoundationModelsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      byProvider: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_74)),
      ),
      byCustomizationType: optionalKey(
        optionalRestJsonMember(ModelCustomization),
      ),
      byOutputModality: optionalKey(optionalRestJsonMember(ModelModality)),
      byInferenceType: optionalKey(optionalRestJsonMember(InferenceType)),
      projectIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListFoundationModelsRequest = {
  readonly byProvider?: typeof Schema_String.Type;
  readonly byCustomizationType?: ModelCustomization;
  readonly byOutputModality?: ModelModality;
  readonly byInferenceType?: InferenceType;
  readonly projectIdentifier?: typeof Schema_String.Type;
};

export const ListImportedModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      modelSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ImportedModelSummary)),
      ),
    }),
  );

export type ListImportedModelsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly modelSummaries?: ReadonlyArray<ImportedModelSummary>;
};

export const ListModelCustomizationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      creationTimeAfter: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      creationTimeBefore: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      statusEquals: optionalKey(optionalRestJsonMember(FineTuningJobStatus)),
      nameContains: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_42,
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
            schemaPattern_73,
          ),
        ),
      ),
      sortBy: optionalKey(optionalRestJsonMember(SortJobsBy)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    }),
  );

export type ListModelCustomizationJobsRequest = {
  readonly creationTimeAfter?: typeof Schema_String.Type;
  readonly creationTimeBefore?: typeof Schema_String.Type;
  readonly statusEquals?: FineTuningJobStatus;
  readonly nameContains?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortJobsBy;
  readonly sortOrder?: SortOrder;
};

export const ListProvisionedModelThroughputsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      creationTimeAfter: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      creationTimeBefore: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      statusEquals: optionalKey(optionalRestJsonMember(ProvisionedModelStatus)),
      modelArnEquals: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_23,
          ),
        ),
      ),
      nameContains: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_45,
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
            schemaPattern_73,
          ),
        ),
      ),
      sortBy: optionalKey(optionalRestJsonMember(SortByProvisionedModels)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    }),
  );

export type ListProvisionedModelThroughputsRequest = {
  readonly creationTimeAfter?: typeof Schema_String.Type;
  readonly creationTimeBefore?: typeof Schema_String.Type;
  readonly statusEquals?: ProvisionedModelStatus;
  readonly modelArnEquals?: typeof Schema_String.Type;
  readonly nameContains?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortByProvisionedModels;
  readonly sortOrder?: SortOrder;
};

export const ModelConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelId: Schema_String.check(isMaxCodePoints(2048), schemaPattern_78),
    inferenceConfig: optionalKey(
      optionalRestJsonMember(InferenceConfiguration),
    ),
    additionalModelRequestFields: optionalKey(
      optionalRestJsonMember(AdditionalModelRequestFields),
    ),
  }).annotate({ identifier: "ModelConfiguration" }),
);

export type ModelConfiguration = {
  readonly modelId: typeof Schema_String.Type;
  readonly inferenceConfig?: InferenceConfiguration;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
};

export const VectorSearchBedrockRerankingModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_110,
      ),
      additionalModelRequestFields: optionalKey(
        optionalRestJsonMember(AdditionalModelRequestFields),
      ),
    }).annotate({
      identifier: "VectorSearchBedrockRerankingModelConfiguration",
    }),
  );

export type VectorSearchBedrockRerankingModelConfiguration = {
  readonly modelArn: typeof Schema_String.Type;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
};

export const ModelDataSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3DataSource: S3DataSource,
      }).annotate({ title: "s3DataSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ModelDataSource" }),
);

export type ModelDataSource = {
  readonly s3DataSource: S3DataSource;
};

export const CustomModelDataSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        modelPackageArnDataSource: ModelPackageArnDataSource,
      }).annotate({ title: "modelPackageArnDataSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CustomModelDataSource" }),
);

export type CustomModelDataSource = {
  readonly modelPackageArnDataSource: ModelPackageArnDataSource;
};

export const MarketplaceModelEndpointSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpointArn: Schema_String.check(isMaxCodePoints(2048)),
      modelSourceIdentifier: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_40,
      ),
      status: optionalKey(optionalRestJsonMember(Status)),
      statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "MarketplaceModelEndpointSummary" }),
);

export type MarketplaceModelEndpointSummary = {
  readonly endpointArn: typeof Schema_String.Type;
  readonly modelSourceIdentifier: typeof Schema_String.Type;
  readonly status?: Status;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const ValidationDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    validators: Schema_Array(Validator).check(isMaxLength(10)),
  }).annotate({ identifier: "ValidationDataConfig" }),
);

export type ValidationDataConfig = {
  readonly validators: ReadonlyArray<Validator>;
};

export const ModelInvocationJobOutputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          s3OutputDataConfig: ModelInvocationJobS3OutputDataConfig,
        }).annotate({ title: "s3OutputDataConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ModelInvocationJobOutputDataConfig" }),
  );

export type ModelInvocationJobOutputDataConfig = {
  readonly s3OutputDataConfig: ModelInvocationJobS3OutputDataConfig;
};

export const AutomatedReasoningPolicyDefinitionType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
      values: Schema_Array(AutomatedReasoningPolicyDefinitionTypeValue).check(
        isMinLength(1),
        isMaxLength(150),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDefinitionType" }),
  );

export type AutomatedReasoningPolicyDefinitionType = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly values: ReadonlyArray<AutomatedReasoningPolicyDefinitionTypeValue>;
};

export const AutomatedReasoningPolicyAddTypeAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      description: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
        schemaPattern_16,
      ),
      values: Schema_Array(AutomatedReasoningPolicyDefinitionTypeValue).check(
        isMinLength(1),
        isMaxLength(150),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyAddTypeAnnotation" }),
  );

export type AutomatedReasoningPolicyAddTypeAnnotation = {
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly values: ReadonlyArray<AutomatedReasoningPolicyDefinitionTypeValue>;
};

export const CustomModelDeploymentUpdateDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_23,
      ),
      updateStatus: CustomModelDeploymentUpdateStatus,
    }).annotate({ identifier: "CustomModelDeploymentUpdateDetails" }),
  );

export type CustomModelDeploymentUpdateDetails = {
  readonly modelArn: typeof Schema_String.Type;
  readonly updateStatus: CustomModelDeploymentUpdateStatus;
};

export const AgreementAvailability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: AgreementStatus,
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AgreementAvailability" }),
);

export type AgreementAvailability = {
  readonly status: AgreementStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const CloudWatchConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
    largeDataDeliveryS3Config: optionalKey(optionalRestJsonMember(S3Config)),
  }).annotate({ identifier: "CloudWatchConfig" }),
);

export type CloudWatchConfig = {
  readonly logGroupName: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly largeDataDeliveryS3Config?: S3Config;
};

export const TrustedAccessProgramApplicationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          providerHandoff: TrustedAccessProgramProviderHandoff,
        }).annotate({ title: "providerHandoff" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TrustedAccessProgramApplicationResult" }),
  );

export type TrustedAccessProgramApplicationResult = {
  readonly providerHandoff: TrustedAccessProgramProviderHandoff;
};

export const GuardrailTopicConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_94,
    ),
    definition: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    examples: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(100),
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    type: GuardrailTopicType,
    inputAction: optionalKey(optionalRestJsonMember(GuardrailTopicAction)),
    outputAction: optionalKey(optionalRestJsonMember(GuardrailTopicAction)),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailTopicConfig" }),
);

export type GuardrailTopicConfig = {
  readonly name: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly examples?: ReadonlyArray<typeof Schema_String.Type>;
  readonly type: GuardrailTopicType;
  readonly inputAction?: GuardrailTopicAction;
  readonly outputAction?: GuardrailTopicAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailTopic = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_94,
    ),
    definition: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    examples: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(100),
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(GuardrailTopicType)),
    inputAction: optionalKey(optionalRestJsonMember(GuardrailTopicAction)),
    outputAction: optionalKey(optionalRestJsonMember(GuardrailTopicAction)),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailTopic" }),
);

export type GuardrailTopic = {
  readonly name: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly examples?: ReadonlyArray<typeof Schema_String.Type>;
  readonly type?: GuardrailTopicType;
  readonly inputAction?: GuardrailTopicAction;
  readonly outputAction?: GuardrailTopicAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailTopicsTierConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tierName: GuardrailTopicsTierName,
  }).annotate({ identifier: "GuardrailTopicsTierConfig" }),
);

export type GuardrailTopicsTierConfig = {
  readonly tierName: GuardrailTopicsTierName;
};

export const GuardrailTopicsTier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tierName: GuardrailTopicsTierName,
  }).annotate({ identifier: "GuardrailTopicsTier" }),
);

export type GuardrailTopicsTier = {
  readonly tierName: GuardrailTopicsTierName;
};

export const GuardrailContentFilterConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: GuardrailContentFilterType,
      inputStrength: GuardrailFilterStrength,
      outputStrength: GuardrailFilterStrength,
      inputModalities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailModality).check(isMinLength(1), isMaxLength(2)),
        ),
      ),
      outputModalities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailModality).check(isMinLength(1), isMaxLength(2)),
        ),
      ),
      inputAction: optionalKey(
        optionalRestJsonMember(GuardrailContentFilterAction),
      ),
      outputAction: optionalKey(
        optionalRestJsonMember(GuardrailContentFilterAction),
      ),
      inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "GuardrailContentFilterConfig" }),
);

export type GuardrailContentFilterConfig = {
  readonly type: GuardrailContentFilterType;
  readonly inputStrength: GuardrailFilterStrength;
  readonly outputStrength: GuardrailFilterStrength;
  readonly inputModalities?: ReadonlyArray<GuardrailModality>;
  readonly outputModalities?: ReadonlyArray<GuardrailModality>;
  readonly inputAction?: GuardrailContentFilterAction;
  readonly outputAction?: GuardrailContentFilterAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailContentFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: GuardrailContentFilterType,
    inputStrength: GuardrailFilterStrength,
    outputStrength: GuardrailFilterStrength,
    inputModalities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GuardrailModality).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
    outputModalities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GuardrailModality).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
    inputAction: optionalKey(
      optionalRestJsonMember(GuardrailContentFilterAction),
    ),
    outputAction: optionalKey(
      optionalRestJsonMember(GuardrailContentFilterAction),
    ),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailContentFilter" }),
);

export type GuardrailContentFilter = {
  readonly type: GuardrailContentFilterType;
  readonly inputStrength: GuardrailFilterStrength;
  readonly outputStrength: GuardrailFilterStrength;
  readonly inputModalities?: ReadonlyArray<GuardrailModality>;
  readonly outputModalities?: ReadonlyArray<GuardrailModality>;
  readonly inputAction?: GuardrailContentFilterAction;
  readonly outputAction?: GuardrailContentFilterAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailContentFiltersTierConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tierName: GuardrailContentFiltersTierName,
    }).annotate({ identifier: "GuardrailContentFiltersTierConfig" }),
  );

export type GuardrailContentFiltersTierConfig = {
  readonly tierName: GuardrailContentFiltersTierName;
};

export const GuardrailContentFiltersTier = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tierName: GuardrailContentFiltersTierName,
    }).annotate({ identifier: "GuardrailContentFiltersTier" }),
);

export type GuardrailContentFiltersTier = {
  readonly tierName: GuardrailContentFiltersTierName;
};

export const GuardrailWordConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    inputAction: optionalKey(optionalRestJsonMember(GuardrailWordAction)),
    outputAction: optionalKey(optionalRestJsonMember(GuardrailWordAction)),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailWordConfig" }),
);

export type GuardrailWordConfig = {
  readonly text: typeof Schema_String.Type;
  readonly inputAction?: GuardrailWordAction;
  readonly outputAction?: GuardrailWordAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailWord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    inputAction: optionalKey(optionalRestJsonMember(GuardrailWordAction)),
    outputAction: optionalKey(optionalRestJsonMember(GuardrailWordAction)),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailWord" }),
);

export type GuardrailWord = {
  readonly text: typeof Schema_String.Type;
  readonly inputAction?: GuardrailWordAction;
  readonly outputAction?: GuardrailWordAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailManagedWordsConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: GuardrailManagedWordsType,
      inputAction: optionalKey(optionalRestJsonMember(GuardrailWordAction)),
      outputAction: optionalKey(optionalRestJsonMember(GuardrailWordAction)),
      inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "GuardrailManagedWordsConfig" }),
);

export type GuardrailManagedWordsConfig = {
  readonly type: GuardrailManagedWordsType;
  readonly inputAction?: GuardrailWordAction;
  readonly outputAction?: GuardrailWordAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailManagedWords = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: GuardrailManagedWordsType,
    inputAction: optionalKey(optionalRestJsonMember(GuardrailWordAction)),
    outputAction: optionalKey(optionalRestJsonMember(GuardrailWordAction)),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailManagedWords" }),
);

export type GuardrailManagedWords = {
  readonly type: GuardrailManagedWordsType;
  readonly inputAction?: GuardrailWordAction;
  readonly outputAction?: GuardrailWordAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailPiiEntityConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: GuardrailPiiEntityType,
    action: GuardrailSensitiveInformationAction,
    inputAction: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationAction),
    ),
    outputAction: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationAction),
    ),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailPiiEntityConfig" }),
);

export type GuardrailPiiEntityConfig = {
  readonly type: GuardrailPiiEntityType;
  readonly action: GuardrailSensitiveInformationAction;
  readonly inputAction?: GuardrailSensitiveInformationAction;
  readonly outputAction?: GuardrailSensitiveInformationAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailRegexConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    pattern: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    action: GuardrailSensitiveInformationAction,
    inputAction: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationAction),
    ),
    outputAction: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationAction),
    ),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailRegexConfig" }),
);

export type GuardrailRegexConfig = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly pattern: typeof Schema_String.Type;
  readonly action: GuardrailSensitiveInformationAction;
  readonly inputAction?: GuardrailSensitiveInformationAction;
  readonly outputAction?: GuardrailSensitiveInformationAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailPiiEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: GuardrailPiiEntityType,
    action: GuardrailSensitiveInformationAction,
    inputAction: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationAction),
    ),
    outputAction: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationAction),
    ),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailPiiEntity" }),
);

export type GuardrailPiiEntity = {
  readonly type: GuardrailPiiEntityType;
  readonly action: GuardrailSensitiveInformationAction;
  readonly inputAction?: GuardrailSensitiveInformationAction;
  readonly outputAction?: GuardrailSensitiveInformationAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailRegex = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    pattern: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    action: GuardrailSensitiveInformationAction,
    inputAction: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationAction),
    ),
    outputAction: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationAction),
    ),
    inputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    outputEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailRegex" }),
);

export type GuardrailRegex = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly pattern: typeof Schema_String.Type;
  readonly action: GuardrailSensitiveInformationAction;
  readonly inputAction?: GuardrailSensitiveInformationAction;
  readonly outputAction?: GuardrailSensitiveInformationAction;
  readonly inputEnabled?: typeof Schema_Boolean.Type;
  readonly outputEnabled?: typeof Schema_Boolean.Type;
};

export const GuardrailContextualGroundingFilterConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: GuardrailContextualGroundingFilterType,
      threshold: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      action: optionalKey(
        optionalRestJsonMember(GuardrailContextualGroundingAction),
      ),
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "GuardrailContextualGroundingFilterConfig" }),
  );

export type GuardrailContextualGroundingFilterConfig = {
  readonly type: GuardrailContextualGroundingFilterType;
  readonly threshold: typeof Schema_Number.Type;
  readonly action?: GuardrailContextualGroundingAction;
  readonly enabled?: typeof Schema_Boolean.Type;
};

export const GuardrailContextualGroundingFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: GuardrailContextualGroundingFilterType,
      threshold: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      action: optionalKey(
        optionalRestJsonMember(GuardrailContextualGroundingAction),
      ),
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "GuardrailContextualGroundingFilter" }),
  );

export type GuardrailContextualGroundingFilter = {
  readonly type: GuardrailContextualGroundingFilterType;
  readonly threshold: typeof Schema_Number.Type;
  readonly action?: GuardrailContextualGroundingAction;
  readonly enabled?: typeof Schema_Boolean.Type;
};

export const GuardrailContextualGroundingTierConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tierName: GuardrailContextualGroundingTierName,
    }).annotate({ identifier: "GuardrailContextualGroundingTierConfig" }),
  );

export type GuardrailContextualGroundingTierConfig = {
  readonly tierName: GuardrailContextualGroundingTierName;
};

export const GuardrailContextualGroundingTier =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tierName: GuardrailContextualGroundingTierName,
    }).annotate({ identifier: "GuardrailContextualGroundingTier" }),
  );

export type GuardrailContextualGroundingTier = {
  readonly tierName: GuardrailContextualGroundingTierName;
};

export const DistillationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    teacherModelConfig: TeacherModelConfig,
  }).annotate({ identifier: "DistillationConfig" }),
);

export type DistillationConfig = {
  readonly teacherModelConfig: TeacherModelConfig;
};

export const ModelInvocationJobS3InputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      s3InputFormat: optionalKey(optionalRestJsonMember(S3InputFormat)),
      s3Uri: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_76,
      ),
      s3BucketOwner: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_64)),
      ),
    }).annotate({ identifier: "ModelInvocationJobS3InputDataConfig" }),
  );

export type ModelInvocationJobS3InputDataConfig = {
  readonly s3InputFormat?: S3InputFormat;
  readonly s3Uri: typeof Schema_String.Type;
  readonly s3BucketOwner?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDefinitionQualityReport =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      typeCount: Schema_Number.check(Schema_isFinite()),
      variableCount: Schema_Number.check(Schema_isFinite()),
      ruleCount: Schema_Number.check(Schema_isFinite()),
      unusedTypes: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_83,
        ),
      ).check(isMinLength(0), isMaxLength(150)),
      unusedTypeValues: Schema_Array(
        AutomatedReasoningPolicyDefinitionTypeValuePair,
      ).check(isMinLength(1), isMaxLength(22500)),
      unusedVariables: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_83,
        ),
      ).check(isMinLength(0), isMaxLength(600)),
      conflictingRules: Schema_Array(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_84,
        ),
      ).check(isMinLength(0), isMaxLength(500)),
      disjointRuleSets: Schema_Array(AutomatedReasoningPolicyDisjointRuleSet),
    }).annotate({
      identifier: "AutomatedReasoningPolicyDefinitionQualityReport",
    }),
  );

export type AutomatedReasoningPolicyDefinitionQualityReport = {
  readonly typeCount: typeof Schema_Number.Type;
  readonly variableCount: typeof Schema_Number.Type;
  readonly ruleCount: typeof Schema_Number.Type;
  readonly unusedTypes: ReadonlyArray<typeof Schema_String.Type>;
  readonly unusedTypeValues: ReadonlyArray<AutomatedReasoningPolicyDefinitionTypeValuePair>;
  readonly unusedVariables: ReadonlyArray<typeof Schema_String.Type>;
  readonly conflictingRules: ReadonlyArray<typeof Schema_String.Type>;
  readonly disjointRuleSets: ReadonlyArray<AutomatedReasoningPolicyDisjointRuleSet>;
};

export const FoundationModelLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: FoundationModelLifecycleStatus,
    startOfLifeTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endOfLifeTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    legacyTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    publicExtendedAccessTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "FoundationModelLifecycle" }),
);

export type FoundationModelLifecycle = {
  readonly status: FoundationModelLifecycleStatus;
  readonly startOfLifeTime?: typeof Schema_String.Type;
  readonly endOfLifeTime?: typeof Schema_String.Type;
  readonly legacyTime?: typeof Schema_String.Type;
  readonly publicExtendedAccessTime?: typeof Schema_String.Type;
};

export const ValidationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(JobStatusDetails)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ValidationDetails" }),
);

export type ValidationDetails = {
  readonly status?: JobStatusDetails;
  readonly creationTime?: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
};

export const DataProcessingDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(JobStatusDetails)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "DataProcessingDetails" }),
);

export type DataProcessingDetails = {
  readonly status?: JobStatusDetails;
  readonly creationTime?: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
};

export const TrainingDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(JobStatusDetails)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "TrainingDetails" }),
);

export type TrainingDetails = {
  readonly status?: JobStatusDetails;
  readonly creationTime?: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
};

export const SelectiveContentGuarding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    system: optionalKey(optionalRestJsonMember(SelectiveGuardingMode)),
    messages: optionalKey(optionalRestJsonMember(SelectiveGuardingMode)),
  }).annotate({ identifier: "SelectiveContentGuarding" }),
);

export type SelectiveContentGuarding = {
  readonly system?: SelectiveGuardingMode;
  readonly messages?: SelectiveGuardingMode;
};

export const EvaluationInferenceConfigSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelConfigSummary: optionalKey(
        optionalRestJsonMember(EvaluationModelConfigSummary),
      ),
      ragConfigSummary: optionalKey(
        optionalRestJsonMember(EvaluationRagConfigSummary),
      ),
    }).annotate({ identifier: "EvaluationInferenceConfigSummary" }),
  );

export type EvaluationInferenceConfigSummary = {
  readonly modelConfigSummary?: EvaluationModelConfigSummary;
  readonly ragConfigSummary?: EvaluationRagConfigSummary;
};

export const EvaluatorModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        bedrockEvaluatorModels: Schema_Array(BedrockEvaluatorModel).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      }).annotate({ title: "bedrockEvaluatorModels" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluatorModelConfig" }),
);

export type EvaluatorModelConfig = {
  readonly bedrockEvaluatorModels: ReadonlyArray<BedrockEvaluatorModel>;
};

export const EvaluationPrecomputedRagSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          retrieveSourceConfig: EvaluationPrecomputedRetrieveSourceConfig,
        }).annotate({ title: "retrieveSourceConfig" }),
        Struct({
          retrieveAndGenerateSourceConfig:
            EvaluationPrecomputedRetrieveAndGenerateSourceConfig,
        }).annotate({ title: "retrieveAndGenerateSourceConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "EvaluationPrecomputedRagSourceConfig" }),
  );

export type EvaluationPrecomputedRagSourceConfig =
  | {
      readonly retrieveSourceConfig: EvaluationPrecomputedRetrieveSourceConfig;
    }
  | {
      readonly retrieveAndGenerateSourceConfig: EvaluationPrecomputedRetrieveAndGenerateSourceConfig;
    };

export const RequestMetadataBaseFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    equals: optionalKey(optionalRestJsonMember(RequestMetadataMap)),
    notEquals: optionalKey(optionalRestJsonMember(RequestMetadataMap)),
  }).annotate({ identifier: "RequestMetadataBaseFilters" }),
);

export type RequestMetadataBaseFilters = {
  readonly equals?: RequestMetadataMap;
  readonly notEquals?: RequestMetadataMap;
};

export const GraderConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        lambdaGrader: LambdaGraderConfig,
      }).annotate({ title: "lambdaGrader" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GraderConfig" }),
);

export type GraderConfig = {
  readonly lambdaGrader: LambdaGraderConfig;
};

export const RFTHyperParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    epochCount: optionalKey(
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
    batchSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(16).annotate({
            expected: "a value greater than or equal to 16",
          }),
          isLessThanOrEqualTo(512).annotate({
            expected: "a value less than or equal to 512",
          }),
        ),
      ),
    ),
    learningRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1e-7).annotate({
            expected: "a value greater than or equal to 1e-7",
          }),
          isLessThanOrEqualTo(0.001).annotate({
            expected: "a value less than or equal to 0.001",
          }),
        ),
      ),
    ),
    maxPromptLength: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    trainingSamplePerPrompt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(16).annotate({
            expected: "a value less than or equal to 16",
          }),
        ),
      ),
    ),
    inferenceMaxTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reasoningEffort: optionalKey(optionalRestJsonMember(ReasoningEffort)),
    evalInterval: optionalKey(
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
  }).annotate({ identifier: "RFTHyperParameters" }),
);

export type RFTHyperParameters = {
  readonly epochCount?: typeof Schema_Number.Type;
  readonly batchSize?: typeof Schema_Number.Type;
  readonly learningRate?: typeof Schema_Number.Type;
  readonly maxPromptLength?: typeof Schema_Number.Type;
  readonly trainingSamplePerPrompt?: typeof Schema_Number.Type;
  readonly inferenceMaxTokens?: typeof Schema_Number.Type;
  readonly reasoningEffort?: ReasoningEffort;
  readonly evalInterval?: typeof Schema_Number.Type;
};

export const AutomatedReasoningPolicyTypeValueAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          addTypeValue: AutomatedReasoningPolicyAddTypeValue,
        }).annotate({ title: "addTypeValue" }),
        Struct({
          updateTypeValue: AutomatedReasoningPolicyUpdateTypeValue,
        }).annotate({ title: "updateTypeValue" }),
        Struct({
          deleteTypeValue: AutomatedReasoningPolicyDeleteTypeValue,
        }).annotate({ title: "deleteTypeValue" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedReasoningPolicyTypeValueAnnotation" }),
  );

export type AutomatedReasoningPolicyTypeValueAnnotation =
  | {
      readonly addTypeValue: AutomatedReasoningPolicyAddTypeValue;
    }
  | {
      readonly updateTypeValue: AutomatedReasoningPolicyUpdateTypeValue;
    }
  | {
      readonly deleteTypeValue: AutomatedReasoningPolicyDeleteTypeValue;
    };

export const PricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rateCard: Schema_Array(DimensionalPriceRate),
  }).annotate({ identifier: "PricingTerm" }),
);

export type PricingTerm = {
  readonly rateCard: ReadonlyArray<DimensionalPriceRate>;
};

export const EvaluationDataset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_98,
    ),
    datasetLocation: optionalKey(
      optionalRestJsonMember(EvaluationDatasetLocation),
    ),
  }).annotate({ identifier: "EvaluationDataset" }),
);

export type EvaluationDataset = {
  readonly name: typeof Schema_String.Type;
  readonly datasetLocation?: EvaluationDatasetLocation;
};

export const CustomMetricEvaluatorModelConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bedrockEvaluatorModels: Schema_Array(
        CustomMetricBedrockEvaluatorModel,
      ).check(isMinLength(1), isMaxLength(1)),
    }).annotate({ identifier: "CustomMetricEvaluatorModelConfig" }),
  );

export type CustomMetricEvaluatorModelConfig = {
  readonly bedrockEvaluatorModels: ReadonlyArray<CustomMetricBedrockEvaluatorModel>;
};

export const PerformanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    latency: optionalKey(optionalRestJsonMember(PerformanceConfigLatency)),
  }).annotate({ identifier: "PerformanceConfiguration" }),
);

export type PerformanceConfiguration = {
  readonly latency?: PerformanceConfigLatency;
};

export const AutomatedReasoningPolicyRuleReport =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rule: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_84,
      ),
      groundingStatements: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningPolicyStatementReference),
        ),
      ),
      groundingJustifications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
      accuracyScore: optionalKey(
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
      accuracyJustification: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyRuleReport" }),
  );

export type AutomatedReasoningPolicyRuleReport = {
  readonly rule: typeof Schema_String.Type;
  readonly groundingStatements?: ReadonlyArray<AutomatedReasoningPolicyStatementReference>;
  readonly groundingJustifications?: ReadonlyArray<typeof Schema_String.Type>;
  readonly accuracyScore?: typeof Schema_Number.Type;
  readonly accuracyJustification?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyVariableReport =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyVariable: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      groundingStatements: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningPolicyStatementReference),
        ),
      ),
      groundingJustifications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
      accuracyScore: optionalKey(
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
      accuracyJustification: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyVariableReport" }),
  );

export type AutomatedReasoningPolicyVariableReport = {
  readonly policyVariable: typeof Schema_String.Type;
  readonly groundingStatements?: ReadonlyArray<AutomatedReasoningPolicyStatementReference>;
  readonly groundingJustifications?: ReadonlyArray<typeof Schema_String.Type>;
  readonly accuracyScore?: typeof Schema_Number.Type;
  readonly accuracyJustification?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyAtomicStatement =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(isMaxCodePoints(8), schemaPattern_103),
      text: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
      ),
      location: AutomatedReasoningPolicyStatementLocation,
    }).annotate({ identifier: "AutomatedReasoningPolicyAtomicStatement" }),
  );

export type AutomatedReasoningPolicyAtomicStatement = {
  readonly id: typeof Schema_String.Type;
  readonly text: typeof Schema_String.Type;
  readonly location: AutomatedReasoningPolicyStatementLocation;
};

export const AutomatedReasoningCheckScenario = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      statements: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomatedReasoningLogicStatement)),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckScenario" }),
);

export type AutomatedReasoningCheckScenario = {
  readonly statements?: ReadonlyArray<AutomatedReasoningLogicStatement>;
};

export const AutomatedReasoningCheckTranslation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      premises: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomatedReasoningLogicStatement)),
      ),
      claims: Schema_Array(AutomatedReasoningLogicStatement),
      untranslatedPremises: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningCheckInputTextReference),
        ),
      ),
      untranslatedClaims: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningCheckInputTextReference),
        ),
      ),
      confidence: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckTranslation" }),
  );

export type AutomatedReasoningCheckTranslation = {
  readonly premises?: ReadonlyArray<AutomatedReasoningLogicStatement>;
  readonly claims: ReadonlyArray<AutomatedReasoningLogicStatement>;
  readonly untranslatedPremises?: ReadonlyArray<AutomatedReasoningCheckInputTextReference>;
  readonly untranslatedClaims?: ReadonlyArray<AutomatedReasoningCheckInputTextReference>;
  readonly confidence: typeof Schema_Number.Type;
};

export const AutomatedReasoningCheckLogicWarning =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckLogicWarningType),
      ),
      premises: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomatedReasoningLogicStatement)),
      ),
      claims: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomatedReasoningLogicStatement)),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckLogicWarning" }),
  );

export type AutomatedReasoningCheckLogicWarning = {
  readonly type?: AutomatedReasoningCheckLogicWarningType;
  readonly premises?: ReadonlyArray<AutomatedReasoningLogicStatement>;
  readonly claims?: ReadonlyArray<AutomatedReasoningLogicStatement>;
};

export const AutomatedReasoningPolicyBuildStepMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: Schema_String,
      messageType: AutomatedReasoningPolicyBuildMessageType,
    }).annotate({ identifier: "AutomatedReasoningPolicyBuildStepMessage" }),
  );

export type AutomatedReasoningPolicyBuildStepMessage = {
  readonly message: typeof Schema_String.Type;
  readonly messageType: AutomatedReasoningPolicyBuildMessageType;
};

export const AutomatedReasoningPolicyAnnotatedContent =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          line: AutomatedReasoningPolicyAnnotatedLine,
        }).annotate({ title: "line" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedReasoningPolicyAnnotatedContent" }),
  );

export type AutomatedReasoningPolicyAnnotatedContent = {
  readonly line: AutomatedReasoningPolicyAnnotatedLine;
};

export const RatingScaleItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    definition: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    value: RatingScaleItemValue,
  }).annotate({ identifier: "RatingScaleItem" }),
);

export type RatingScaleItem = {
  readonly definition: typeof Schema_String.Type;
  readonly value: RatingScaleItemValue;
};

export const ExternalSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceType: ExternalSourceType,
    s3Location: optionalKey(optionalRestJsonMember(S3ObjectDoc)),
    byteContent: optionalKey(optionalRestJsonMember(ByteContentDoc)),
  }).annotate({ identifier: "ExternalSource" }),
);

export type ExternalSource = {
  readonly sourceType: ExternalSourceType;
  readonly s3Location?: S3ObjectDoc;
  readonly byteContent?: ByteContentDoc;
};

export const RetrievalFilter: Codec<RetrievalFilter> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          equals: FilterAttribute,
        }).annotate({ title: "equals" }),
        Struct({
          notEquals: FilterAttribute,
        }).annotate({ title: "notEquals" }),
        Struct({
          greaterThan: FilterAttribute,
        }).annotate({ title: "greaterThan" }),
        Struct({
          greaterThanOrEquals: FilterAttribute,
        }).annotate({ title: "greaterThanOrEquals" }),
        Struct({
          lessThan: FilterAttribute,
        }).annotate({ title: "lessThan" }),
        Struct({
          lessThanOrEquals: FilterAttribute,
        }).annotate({ title: "lessThanOrEquals" }),
        Struct({
          in: FilterAttribute,
        }).annotate({ title: "in" }),
        Struct({
          notIn: FilterAttribute,
        }).annotate({ title: "notIn" }),
        Struct({
          startsWith: FilterAttribute,
        }).annotate({ title: "startsWith" }),
        Struct({
          listContains: FilterAttribute,
        }).annotate({ title: "listContains" }),
        Struct({
          stringContains: FilterAttribute,
        }).annotate({ title: "stringContains" }),
        Struct({
          andAll: Schema_Array(
            suspend((): Codec<RetrievalFilter> => RetrievalFilter),
          ).check(isMinLength(2)),
        }).annotate({ title: "andAll" }),
        Struct({
          orAll: Schema_Array(
            suspend((): Codec<RetrievalFilter> => RetrievalFilter),
          ).check(isMinLength(2)),
        }).annotate({ title: "orAll" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RetrievalFilter", format: "password" }),
  );

export type RetrievalFilter =
  | {
      readonly equals: FilterAttribute;
    }
  | {
      readonly notEquals: FilterAttribute;
    }
  | {
      readonly greaterThan: FilterAttribute;
    }
  | {
      readonly greaterThanOrEquals: FilterAttribute;
    }
  | {
      readonly lessThan: FilterAttribute;
    }
  | {
      readonly lessThanOrEquals: FilterAttribute;
    }
  | {
      readonly in: FilterAttribute;
    }
  | {
      readonly notIn: FilterAttribute;
    }
  | {
      readonly startsWith: FilterAttribute;
    }
  | {
      readonly listContains: FilterAttribute;
    }
  | {
      readonly stringContains: FilterAttribute;
    }
  | {
      readonly andAll: ReadonlyArray<RetrievalFilter>;
    }
  | {
      readonly orAll: ReadonlyArray<RetrievalFilter>;
    };

export const KbInferenceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    textInferenceConfig: optionalKey(
      optionalRestJsonMember(TextInferenceConfig),
    ),
  }).annotate({ identifier: "KbInferenceConfig" }),
);

export type KbInferenceConfig = {
  readonly textInferenceConfig?: TextInferenceConfig;
};

export const QueryTransformationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: QueryTransformationType,
    }).annotate({ identifier: "QueryTransformationConfiguration" }),
  );

export type QueryTransformationConfiguration = {
  readonly type: QueryTransformationType;
};

export const MetadataAttributeSchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_16,
    ),
    type: AttributeType,
    description: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "MetadataAttributeSchema", format: "password" }),
);

export type MetadataAttributeSchema = {
  readonly key: typeof Schema_String.Type;
  readonly type: AttributeType;
  readonly description: typeof Schema_String.Type;
};

export const RerankingMetadataSelectiveModeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          fieldsToInclude: Schema_Array(FieldForReranking)
            .annotate({ format: "password" })
            .check(isMinLength(1), isMaxLength(100)),
        }).annotate({ title: "fieldsToInclude" }),
        Struct({
          fieldsToExclude: Schema_Array(FieldForReranking)
            .annotate({ format: "password" })
            .check(isMinLength(1), isMaxLength(100)),
        }).annotate({ title: "fieldsToExclude" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RerankingMetadataSelectiveModeConfiguration" }),
  );

export type RerankingMetadataSelectiveModeConfiguration =
  | {
      readonly fieldsToInclude: ReadonlyArray<FieldForReranking>;
    }
  | {
      readonly fieldsToExclude: ReadonlyArray<FieldForReranking>;
    };

export const GetAutomatedReasoningPolicyNextScenarioResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      scenario: optionalKey(
        optionalRestJsonMember(AutomatedReasoningPolicyScenario),
      ),
    }),
  );

export type GetAutomatedReasoningPolicyNextScenarioResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly scenario?: AutomatedReasoningPolicyScenario;
};

export const AutomatedReasoningPolicyScenarios =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyScenarios: Schema_Array(AutomatedReasoningPolicyScenario),
    }).annotate({ identifier: "AutomatedReasoningPolicyScenarios" }),
  );

export type AutomatedReasoningPolicyScenarios = {
  readonly policyScenarios: ReadonlyArray<AutomatedReasoningPolicyScenario>;
};

export const GetAutomatedReasoningPolicyTestCaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      testCase: AutomatedReasoningPolicyTestCase,
    }),
  );

export type GetAutomatedReasoningPolicyTestCaseResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly testCase: AutomatedReasoningPolicyTestCase;
};

export const ListAutomatedReasoningPolicyTestCasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testCases: Schema_Array(AutomatedReasoningPolicyTestCase).check(
        isMinLength(0),
        isMaxLength(1000),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListAutomatedReasoningPolicyTestCasesResponseContent = {
  readonly testCases: ReadonlyArray<AutomatedReasoningPolicyTestCase>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyGeneratedTestCases =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      generatedTestCases: Schema_Array(
        AutomatedReasoningPolicyGeneratedTestCase,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyGeneratedTestCases" }),
  );

export type AutomatedReasoningPolicyGeneratedTestCases = {
  readonly generatedTestCases: ReadonlyArray<AutomatedReasoningPolicyGeneratedTestCase>;
};

export const EndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        sageMaker: SageMakerEndpoint,
      }).annotate({ title: "sageMaker" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EndpointConfig" }),
);

export type EndpointConfig = {
  readonly sageMaker: SageMakerEndpoint;
};

export const ArchiveProjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_4,
      ),
      status: ProjectStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      archivedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      dataRetention: ProjectDataRetention,
    }),
);

export type ArchiveProjectResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: ProjectStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly archivedAt?: typeof Schema_String.Type;
  readonly dataRetention: ProjectDataRetention;
};

export const CreateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_4,
    ),
    tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    dataRetention: optionalKey(optionalRestJsonMember(ProjectDataRetention)),
  }),
);

export type CreateProjectRequest = {
  readonly name: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly dataRetention?: ProjectDataRetention;
};

export const CreateProjectResponseContent = ArchiveProjectResponseContent;

export type CreateProjectResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: ProjectStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly archivedAt?: typeof Schema_String.Type;
  readonly dataRetention: ProjectDataRetention;
};

export const GetProjectResponseContent = ArchiveProjectResponseContent;

export type GetProjectResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: ProjectStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly archivedAt?: typeof Schema_String.Type;
  readonly dataRetention: ProjectDataRetention;
};

export const UpdateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_4,
        ),
      ),
    ),
    dataRetention: optionalKey(optionalRestJsonMember(ProjectDataRetention)),
  }),
);

export type UpdateProjectRequest = {
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly dataRetention?: ProjectDataRetention;
};

export const UpdateProjectResponseContent = ArchiveProjectResponseContent;

export type UpdateProjectResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: ProjectStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly archivedAt?: typeof Schema_String.Type;
  readonly dataRetention: ProjectDataRetention;
};

export const ProjectSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_4,
    ),
    status: ProjectStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    archivedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    dataRetention: ProjectDataRetention,
  }).annotate({ identifier: "ProjectSummary" }),
);

export type ProjectSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: ProjectStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly archivedAt?: typeof Schema_String.Type;
  readonly dataRetention: ProjectDataRetention;
};

export const BatchDeleteAdvancedPromptOptimizationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      errors: Schema_Array(BatchDeleteAdvancedPromptOptimizationJobError).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      advancedPromptOptimizationJobs: Schema_Array(
        BatchDeleteAdvancedPromptOptimizationJobItem,
      ).check(isMinLength(0), isMaxLength(25)),
    }),
  );

export type BatchDeleteAdvancedPromptOptimizationJobResponseContent = {
  readonly errors: ReadonlyArray<BatchDeleteAdvancedPromptOptimizationJobError>;
  readonly advancedPromptOptimizationJobs: ReadonlyArray<BatchDeleteAdvancedPromptOptimizationJobItem>;
};

export const ListAdvancedPromptOptimizationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobSummaries: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AdvancedPromptOptimizationJobSummary),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListAdvancedPromptOptimizationJobsResponseContent = {
  readonly jobSummaries?: ReadonlyArray<AdvancedPromptOptimizationJobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAutomatedReasoningPolicyBuildWorkflowsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      automatedReasoningPolicyBuildWorkflowSummaries: Schema_Array(
        AutomatedReasoningPolicyBuildWorkflowSummary,
      ).check(isMinLength(0), isMaxLength(1000)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListAutomatedReasoningPolicyBuildWorkflowsResponseContent = {
  readonly automatedReasoningPolicyBuildWorkflowSummaries: ReadonlyArray<AutomatedReasoningPolicyBuildWorkflowSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyGenerateFidelityReportContent =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          documents: Schema_Array(
            AutomatedReasoningPolicyBuildWorkflowDocument,
          ).check(isMinLength(0), isMaxLength(5)),
        }).annotate({ title: "documents" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "AutomatedReasoningPolicyGenerateFidelityReportContent",
    }),
  );

export type AutomatedReasoningPolicyGenerateFidelityReportContent = {
  readonly documents: ReadonlyArray<AutomatedReasoningPolicyBuildWorkflowDocument>;
};

export const AutomatedReasoningPolicyIterativeRefinementContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      documents: Schema_Array(
        AutomatedReasoningPolicyBuildWorkflowDocument,
      ).check(isMinLength(1), isMaxLength(5)),
      feedback: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(4000),
          ),
        ),
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyIterativeRefinementContent",
    }),
  );

export type AutomatedReasoningPolicyIterativeRefinementContent = {
  readonly documents: ReadonlyArray<AutomatedReasoningPolicyBuildWorkflowDocument>;
  readonly feedback?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyBuildResultAssetManifest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entries: Schema_Array(
        AutomatedReasoningPolicyBuildResultAssetManifestEntry,
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyBuildResultAssetManifest",
    }),
  );

export type AutomatedReasoningPolicyBuildResultAssetManifest = {
  readonly entries: ReadonlyArray<AutomatedReasoningPolicyBuildResultAssetManifestEntry>;
};

export const ListCustomModelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      modelSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(CustomModelSummary)),
      ),
    }),
);

export type ListCustomModelsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly modelSummaries?: ReadonlyArray<CustomModelSummary>;
};

export const ListCustomModelDeploymentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      modelDeploymentSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(CustomModelDeploymentSummary)),
      ),
    }),
  );

export type ListCustomModelDeploymentsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly modelDeploymentSummaries?: ReadonlyArray<CustomModelDeploymentSummary>;
};

export const BatchDeleteEvaluationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      errors: Schema_Array(BatchDeleteEvaluationJobError).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      evaluationJobs: Schema_Array(BatchDeleteEvaluationJobItem),
    }),
  );

export type BatchDeleteEvaluationJobResponseContent = {
  readonly errors: ReadonlyArray<BatchDeleteEvaluationJobError>;
  readonly evaluationJobs: ReadonlyArray<BatchDeleteEvaluationJobItem>;
};

export const ListGuardrailsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      guardrails: Schema_Array(GuardrailSummary).check(isMaxLength(1000)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
);

export type ListGuardrailsResponseContent = {
  readonly guardrails: ReadonlyArray<GuardrailSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListInferenceProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inferenceProfileSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(InferenceProfileSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListInferenceProfilesResponseContent = {
  readonly inferenceProfileSummaries?: ReadonlyArray<InferenceProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListModelCopyJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      modelCopyJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ModelCopyJobSummary)),
      ),
    }),
  );

export type ListModelCopyJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly modelCopyJobSummaries?: ReadonlyArray<ModelCopyJobSummary>;
};

export const ListModelImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      modelImportJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ModelImportJobSummary)),
      ),
    }),
  );

export type ListModelImportJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly modelImportJobSummaries?: ReadonlyArray<ModelImportJobSummary>;
};

export const ListPromptRoutersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      promptRouterSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(PromptRouterSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListPromptRoutersResponseContent = {
  readonly promptRouterSummaries?: ReadonlyArray<PromptRouterSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListProvisionedModelThroughputsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      provisionedModelSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ProvisionedModelSummary)),
      ),
    }),
  );

export type ListProvisionedModelThroughputsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly provisionedModelSummaries?: ReadonlyArray<ProvisionedModelSummary>;
};

export const ListTrustedAccessProgramsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      programSummaries: Schema_Array(TrustedAccessProgramSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListTrustedAccessProgramsResponseContent = {
  readonly programSummaries: ReadonlyArray<TrustedAccessProgramSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateAdvancedPromptOptimizationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_10,
      ),
      jobDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      inputConfig: AdvancedPromptOptimizationInputConfig,
      outputConfig: AdvancedPromptOptimizationOutputConfig,
      encryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      modelConfigurations: Schema_Array(ModelConfiguration).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }),
  );

export type CreateAdvancedPromptOptimizationJobRequest = {
  readonly jobName: typeof Schema_String.Type;
  readonly jobDescription?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly inputConfig: AdvancedPromptOptimizationInputConfig;
  readonly outputConfig: AdvancedPromptOptimizationOutputConfig;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly modelConfigurations: ReadonlyArray<ModelConfiguration>;
};

export const GetAdvancedPromptOptimizationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_13),
      jobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_10,
      ),
      jobDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      jobStatus: AdvancedPromptOptimizationJobStatus,
      inputConfig: AdvancedPromptOptimizationInputConfig,
      outputConfig: AdvancedPromptOptimizationOutputConfig,
      encryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      failureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      modelConfigurations: Schema_Array(ModelConfiguration).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }),
  );

export type GetAdvancedPromptOptimizationJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
  readonly jobName: typeof Schema_String.Type;
  readonly jobDescription?: typeof Schema_String.Type;
  readonly jobStatus: AdvancedPromptOptimizationJobStatus;
  readonly inputConfig: AdvancedPromptOptimizationInputConfig;
  readonly outputConfig: AdvancedPromptOptimizationOutputConfig;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly modelConfigurations: ReadonlyArray<ModelConfiguration>;
};

export const CreateModelImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_42,
      ),
      importedModelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_45,
      ),
      roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
      modelDataSource: ModelDataSource,
      jobTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      importedModelTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
      importedModelKmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
    }),
);

export type CreateModelImportJobRequest = {
  readonly jobName: typeof Schema_String.Type;
  readonly importedModelName: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly modelDataSource: ModelDataSource;
  readonly jobTags?: ReadonlyArray<Tag>;
  readonly importedModelTags?: ReadonlyArray<Tag>;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly vpcConfig?: VpcConfig;
  readonly importedModelKmsKeyId?: typeof Schema_String.Type;
};

export const GetImportedModelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      modelArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_62,
          ),
        ),
      ),
      modelName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_45,
          ),
        ),
      ),
      jobName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_42,
          ),
        ),
      ),
      jobArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1011), schemaPattern_46),
        ),
      ),
      modelDataSource: optionalKey(optionalRestJsonMember(ModelDataSource)),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      modelArchitecture: optionalKey(optionalRestJsonMember(Schema_String)),
      modelKmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      instructSupported: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      customModelUnits: optionalKey(optionalRestJsonMember(CustomModelUnits)),
    }),
);

export type GetImportedModelResponseContent = {
  readonly modelArn?: typeof Schema_String.Type;
  readonly modelName?: typeof Schema_String.Type;
  readonly jobName?: typeof Schema_String.Type;
  readonly jobArn?: typeof Schema_String.Type;
  readonly modelDataSource?: ModelDataSource;
  readonly creationTime?: typeof Schema_String.Type;
  readonly modelArchitecture?: typeof Schema_String.Type;
  readonly modelKmsKeyArn?: typeof Schema_String.Type;
  readonly instructSupported?: typeof Schema_Boolean.Type;
  readonly customModelUnits?: CustomModelUnits;
};

export const GetModelImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1011), schemaPattern_46),
        ),
      ),
      jobName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_42,
          ),
        ),
      ),
      importedModelName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_45,
          ),
        ),
      ),
      importedModelArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_62,
          ),
        ),
      ),
      roleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
        ),
      ),
      modelDataSource: optionalKey(optionalRestJsonMember(ModelDataSource)),
      status: optionalKey(optionalRestJsonMember(ModelImportJobStatus)),
      failureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastModifiedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
      importedModelKmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
    }),
  );

export type GetModelImportJobResponseContent = {
  readonly jobArn?: typeof Schema_String.Type;
  readonly jobName?: typeof Schema_String.Type;
  readonly importedModelName?: typeof Schema_String.Type;
  readonly importedModelArn?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly modelDataSource?: ModelDataSource;
  readonly status?: ModelImportJobStatus;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly creationTime?: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly vpcConfig?: VpcConfig;
  readonly importedModelKmsKeyArn?: typeof Schema_String.Type;
};

export const CreateCustomModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_21,
    ),
    modelSourceConfig: optionalKey(optionalRestJsonMember(ModelDataSource)),
    customModelDataSource: optionalKey(
      optionalRestJsonMember(CustomModelDataSource),
    ),
    modelKmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    roleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
      ),
    ),
    modelTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    clientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type CreateCustomModelRequest = {
  readonly modelName: typeof Schema_String.Type;
  readonly modelSourceConfig?: ModelDataSource;
  readonly customModelDataSource?: CustomModelDataSource;
  readonly modelKmsKeyArn?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly modelTags?: ReadonlyArray<Tag>;
  readonly clientRequestToken?: typeof Schema_String.Type;
};

export const ListMarketplaceModelEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      marketplaceModelEndpoints: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MarketplaceModelEndpointSummary).check(
            isMaxLength(1000),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListMarketplaceModelEndpointsResponseContent = {
  readonly marketplaceModelEndpoints?: ReadonlyArray<MarketplaceModelEndpointSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyDefinition1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      version: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ default: "1" })),
      ),
      types: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningPolicyDefinitionType).check(
            isMinLength(0),
            isMaxLength(150),
          ),
        ),
      ),
      rules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningPolicyDefinitionRule).check(
            isMinLength(0),
            isMaxLength(1500),
          ),
        ),
      ),
      variables: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningPolicyDefinitionVariable).check(
            isMinLength(0),
            isMaxLength(600),
          ),
        ),
      ),
    }),
  );

export type AutomatedReasoningPolicyDefinition1 = {
  readonly version?: typeof Schema_String.Type;
  readonly types?: ReadonlyArray<AutomatedReasoningPolicyDefinitionType>;
  readonly rules?: ReadonlyArray<AutomatedReasoningPolicyDefinitionRule>;
  readonly variables?: ReadonlyArray<AutomatedReasoningPolicyDefinitionVariable>;
};

export const AutomatedReasoningPolicyDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      version: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ default: "1" })),
      ),
      types: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningPolicyDefinitionType).check(
            isMinLength(0),
            isMaxLength(150),
          ),
        ),
      ),
      rules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningPolicyDefinitionRule).check(
            isMinLength(0),
            isMaxLength(1500),
          ),
        ),
      ),
      variables: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningPolicyDefinitionVariable).check(
            isMinLength(0),
            isMaxLength(600),
          ),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyDefinition" }),
  );

export type AutomatedReasoningPolicyDefinition = {
  readonly version?: typeof Schema_String.Type;
  readonly types?: ReadonlyArray<AutomatedReasoningPolicyDefinitionType>;
  readonly rules?: ReadonlyArray<AutomatedReasoningPolicyDefinitionRule>;
  readonly variables?: ReadonlyArray<AutomatedReasoningPolicyDefinitionVariable>;
};

export const AutomatedReasoningPolicyDefinitionElement =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          policyDefinitionVariable: AutomatedReasoningPolicyDefinitionVariable,
        }).annotate({ title: "policyDefinitionVariable" }),
        Struct({
          policyDefinitionType: AutomatedReasoningPolicyDefinitionType,
        }).annotate({ title: "policyDefinitionType" }),
        Struct({
          policyDefinitionRule: AutomatedReasoningPolicyDefinitionRule,
        }).annotate({ title: "policyDefinitionRule" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedReasoningPolicyDefinitionElement" }),
  );

export type AutomatedReasoningPolicyDefinitionElement =
  | {
      readonly policyDefinitionVariable: AutomatedReasoningPolicyDefinitionVariable;
    }
  | {
      readonly policyDefinitionType: AutomatedReasoningPolicyDefinitionType;
    }
  | {
      readonly policyDefinitionRule: AutomatedReasoningPolicyDefinitionRule;
    };

export const AutomatedReasoningPolicyAddTypeMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: AutomatedReasoningPolicyDefinitionType,
    }).annotate({ identifier: "AutomatedReasoningPolicyAddTypeMutation" }),
  );

export type AutomatedReasoningPolicyAddTypeMutation = {
  readonly type: AutomatedReasoningPolicyDefinitionType;
};

export const AutomatedReasoningPolicyUpdateTypeMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: AutomatedReasoningPolicyDefinitionType,
    }).annotate({ identifier: "AutomatedReasoningPolicyUpdateTypeMutation" }),
  );

export type AutomatedReasoningPolicyUpdateTypeMutation = {
  readonly type: AutomatedReasoningPolicyDefinitionType;
};

export const GetCustomModelDeploymentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      customModelDeploymentArn: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_26,
      ),
      modelDeploymentName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_21,
      ),
      modelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_24,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: CustomModelDeploymentStatus,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_25,
          ),
        ),
      ),
      updateDetails: optionalKey(
        optionalRestJsonMember(CustomModelDeploymentUpdateDetails),
      ),
      failureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetCustomModelDeploymentResponseContent = {
  readonly customModelDeploymentArn: typeof Schema_String.Type;
  readonly modelDeploymentName: typeof Schema_String.Type;
  readonly modelArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: CustomModelDeploymentStatus;
  readonly description?: typeof Schema_String.Type;
  readonly updateDetails?: CustomModelDeploymentUpdateDetails;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const GetFoundationModelAvailabilityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelId: Schema_String.check(isMaxCodePoints(140), schemaPattern_30),
      agreementAvailability: AgreementAvailability,
      authorizationStatus: AuthorizationStatus,
      entitlementAvailability: EntitlementAvailability,
      regionAvailability: RegionAvailability,
    }),
  );

export type GetFoundationModelAvailabilityResponseContent = {
  readonly modelId: typeof Schema_String.Type;
  readonly agreementAvailability: AgreementAvailability;
  readonly authorizationStatus: AuthorizationStatus;
  readonly entitlementAvailability: EntitlementAvailability;
  readonly regionAvailability: RegionAvailability;
};

export const LoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudWatchConfig: optionalKey(optionalRestJsonMember(CloudWatchConfig)),
    s3Config: optionalKey(optionalRestJsonMember(S3Config)),
    textDataDeliveryEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    imageDataDeliveryEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    embeddingDataDeliveryEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    videoDataDeliveryEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    audioDataDeliveryEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "LoggingConfig" }),
);

export type LoggingConfig = {
  readonly cloudWatchConfig?: CloudWatchConfig;
  readonly s3Config?: S3Config;
  readonly textDataDeliveryEnabled?: typeof Schema_Boolean.Type;
  readonly imageDataDeliveryEnabled?: typeof Schema_Boolean.Type;
  readonly embeddingDataDeliveryEnabled?: typeof Schema_Boolean.Type;
  readonly videoDataDeliveryEnabled?: typeof Schema_Boolean.Type;
  readonly audioDataDeliveryEnabled?: typeof Schema_Boolean.Type;
};

export const StartTrustedAccessProgramAccountApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      result: TrustedAccessProgramApplicationResult,
    }),
  );

export type StartTrustedAccessProgramAccountApplicationResponseContent = {
  readonly result: TrustedAccessProgramApplicationResult;
};

export const StartTrustedAccessProgramOrganizationApplicationResponseContent =
  StartTrustedAccessProgramAccountApplicationResponseContent;

export type StartTrustedAccessProgramOrganizationApplicationResponseContent = {
  readonly result: TrustedAccessProgramApplicationResult;
};

export const StartTrustedAccessProgramProjectApplicationResponseContent =
  StartTrustedAccessProgramAccountApplicationResponseContent;

export type StartTrustedAccessProgramProjectApplicationResponseContent = {
  readonly result: TrustedAccessProgramApplicationResult;
};

export const GuardrailTopicPolicyConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topicsConfig: Schema_Array(GuardrailTopicConfig).check(
      isMinLength(1),
      isMaxLength(30),
    ),
    tierConfig: optionalKey(optionalRestJsonMember(GuardrailTopicsTierConfig)),
  }).annotate({ identifier: "GuardrailTopicPolicyConfig" }),
);

export type GuardrailTopicPolicyConfig = {
  readonly topicsConfig: ReadonlyArray<GuardrailTopicConfig>;
  readonly tierConfig?: GuardrailTopicsTierConfig;
};

export const GuardrailTopicPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topics: Schema_Array(GuardrailTopic).check(isMinLength(1), isMaxLength(30)),
    tier: optionalKey(optionalRestJsonMember(GuardrailTopicsTier)),
  }).annotate({ identifier: "GuardrailTopicPolicy" }),
);

export type GuardrailTopicPolicy = {
  readonly topics: ReadonlyArray<GuardrailTopic>;
  readonly tier?: GuardrailTopicsTier;
};

export const GuardrailContentPolicyConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filtersConfig: Schema_Array(GuardrailContentFilterConfig).check(
        isMinLength(1),
        isMaxLength(6),
      ),
      tierConfig: optionalKey(
        optionalRestJsonMember(GuardrailContentFiltersTierConfig),
      ),
    }).annotate({ identifier: "GuardrailContentPolicyConfig" }),
);

export type GuardrailContentPolicyConfig = {
  readonly filtersConfig: ReadonlyArray<GuardrailContentFilterConfig>;
  readonly tierConfig?: GuardrailContentFiltersTierConfig;
};

export const GuardrailContentPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GuardrailContentFilter).check(
          isMinLength(1),
          isMaxLength(6),
        ),
      ),
    ),
    tier: optionalKey(optionalRestJsonMember(GuardrailContentFiltersTier)),
  }).annotate({ identifier: "GuardrailContentPolicy" }),
);

export type GuardrailContentPolicy = {
  readonly filters?: ReadonlyArray<GuardrailContentFilter>;
  readonly tier?: GuardrailContentFiltersTier;
};

export const GuardrailWordPolicyConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    wordsConfig: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GuardrailWordConfig).check(
          isMinLength(1),
          isMaxLength(10000),
        ),
      ),
    ),
    managedWordListsConfig: optionalKey(
      optionalRestJsonMember(Schema_Array(GuardrailManagedWordsConfig)),
    ),
  }).annotate({ identifier: "GuardrailWordPolicyConfig" }),
);

export type GuardrailWordPolicyConfig = {
  readonly wordsConfig?: ReadonlyArray<GuardrailWordConfig>;
  readonly managedWordListsConfig?: ReadonlyArray<GuardrailManagedWordsConfig>;
};

export const GuardrailWordPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    words: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GuardrailWord).check(isMinLength(1), isMaxLength(10000)),
      ),
    ),
    managedWordLists: optionalKey(
      optionalRestJsonMember(Schema_Array(GuardrailManagedWords)),
    ),
  }).annotate({ identifier: "GuardrailWordPolicy" }),
);

export type GuardrailWordPolicy = {
  readonly words?: ReadonlyArray<GuardrailWord>;
  readonly managedWordLists?: ReadonlyArray<GuardrailManagedWords>;
};

export const GuardrailSensitiveInformationPolicyConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      piiEntitiesConfig: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailPiiEntityConfig).check(
            isMinLength(1),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      regexesConfig: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailRegexConfig).check(
            isMinLength(1),
            isMaxLength(30),
          ),
        ),
      ),
    }).annotate({ identifier: "GuardrailSensitiveInformationPolicyConfig" }),
  );

export type GuardrailSensitiveInformationPolicyConfig = {
  readonly piiEntitiesConfig?: ReadonlyArray<GuardrailPiiEntityConfig>;
  readonly regexesConfig?: ReadonlyArray<GuardrailRegexConfig>;
};

export const GuardrailSensitiveInformationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      piiEntities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailPiiEntity).check(
            isMinLength(1),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      regexes: optionalKey(
        optionalRestJsonMember(Schema_Array(GuardrailRegex)),
      ),
    }).annotate({ identifier: "GuardrailSensitiveInformationPolicy" }),
  );

export type GuardrailSensitiveInformationPolicy = {
  readonly piiEntities?: ReadonlyArray<GuardrailPiiEntity>;
  readonly regexes?: ReadonlyArray<GuardrailRegex>;
};

export const GuardrailContextualGroundingPolicyConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filtersConfig: Schema_Array(
        GuardrailContextualGroundingFilterConfig,
      ).check(isMinLength(1)),
      tierConfig: optionalKey(
        optionalRestJsonMember(GuardrailContextualGroundingTierConfig),
      ),
    }).annotate({ identifier: "GuardrailContextualGroundingPolicyConfig" }),
  );

export type GuardrailContextualGroundingPolicyConfig = {
  readonly filtersConfig: ReadonlyArray<GuardrailContextualGroundingFilterConfig>;
  readonly tierConfig?: GuardrailContextualGroundingTierConfig;
};

export const GuardrailContextualGroundingPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: Schema_Array(GuardrailContextualGroundingFilter).check(
        isMinLength(1),
      ),
      tier: optionalKey(
        optionalRestJsonMember(GuardrailContextualGroundingTier),
      ),
    }).annotate({ identifier: "GuardrailContextualGroundingPolicy" }),
  );

export type GuardrailContextualGroundingPolicy = {
  readonly filters: ReadonlyArray<GuardrailContextualGroundingFilter>;
  readonly tier?: GuardrailContextualGroundingTier;
};

export const ModelInvocationJobInputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          s3InputDataConfig: ModelInvocationJobS3InputDataConfig,
        }).annotate({ title: "s3InputDataConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ModelInvocationJobInputDataConfig" }),
  );

export type ModelInvocationJobInputDataConfig = {
  readonly s3InputDataConfig: ModelInvocationJobS3InputDataConfig;
};

export const FoundationModelDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelArn: Schema_String.check(schemaPattern_66),
    modelId: Schema_String.check(isMaxCodePoints(140), schemaPattern_30),
    modelName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(20),
          schemaPattern_25,
        ),
      ),
    ),
    providerName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(20),
          schemaPattern_25,
        ),
      ),
    ),
    inputModalities: optionalKey(
      optionalRestJsonMember(Schema_Array(ModelModality)),
    ),
    outputModalities: optionalKey(
      optionalRestJsonMember(Schema_Array(ModelModality)),
    ),
    responseStreamingSupported: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    customizationsSupported: optionalKey(
      optionalRestJsonMember(Schema_Array(ModelCustomization)),
    ),
    inferenceTypesSupported: optionalKey(
      optionalRestJsonMember(Schema_Array(InferenceType)),
    ),
    modelLifecycle: optionalKey(
      optionalRestJsonMember(FoundationModelLifecycle),
    ),
  }).annotate({ identifier: "FoundationModelDetails" }),
);

export type FoundationModelDetails = {
  readonly modelArn: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly modelName?: typeof Schema_String.Type;
  readonly providerName?: typeof Schema_String.Type;
  readonly inputModalities?: ReadonlyArray<ModelModality>;
  readonly outputModalities?: ReadonlyArray<ModelModality>;
  readonly responseStreamingSupported?: typeof Schema_Boolean.Type;
  readonly customizationsSupported?: ReadonlyArray<ModelCustomization>;
  readonly inferenceTypesSupported?: ReadonlyArray<InferenceType>;
  readonly modelLifecycle?: FoundationModelLifecycle;
};

export const FoundationModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelArn: Schema_String.check(schemaPattern_66),
    modelId: Schema_String.check(isMaxCodePoints(140), schemaPattern_30),
    modelName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(20),
          schemaPattern_25,
        ),
      ),
    ),
    providerName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(20),
          schemaPattern_25,
        ),
      ),
    ),
    inputModalities: optionalKey(
      optionalRestJsonMember(Schema_Array(ModelModality)),
    ),
    outputModalities: optionalKey(
      optionalRestJsonMember(Schema_Array(ModelModality)),
    ),
    responseStreamingSupported: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    customizationsSupported: optionalKey(
      optionalRestJsonMember(Schema_Array(ModelCustomization)),
    ),
    inferenceTypesSupported: optionalKey(
      optionalRestJsonMember(Schema_Array(InferenceType)),
    ),
    modelLifecycle: optionalKey(
      optionalRestJsonMember(FoundationModelLifecycle),
    ),
  }).annotate({ identifier: "FoundationModelSummary" }),
);

export type FoundationModelSummary = {
  readonly modelArn: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly modelName?: typeof Schema_String.Type;
  readonly providerName?: typeof Schema_String.Type;
  readonly inputModalities?: ReadonlyArray<ModelModality>;
  readonly outputModalities?: ReadonlyArray<ModelModality>;
  readonly responseStreamingSupported?: typeof Schema_Boolean.Type;
  readonly customizationsSupported?: ReadonlyArray<ModelCustomization>;
  readonly inferenceTypesSupported?: ReadonlyArray<InferenceType>;
  readonly modelLifecycle?: FoundationModelLifecycle;
};

export const StatusDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    validationDetails: optionalKey(optionalRestJsonMember(ValidationDetails)),
    dataProcessingDetails: optionalKey(
      optionalRestJsonMember(DataProcessingDetails),
    ),
    trainingDetails: optionalKey(optionalRestJsonMember(TrainingDetails)),
  }).annotate({ identifier: "StatusDetails" }),
);

export type StatusDetails = {
  readonly validationDetails?: ValidationDetails;
  readonly dataProcessingDetails?: DataProcessingDetails;
  readonly trainingDetails?: TrainingDetails;
};

export const AccountEnforcedGuardrailOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
      ),
      guardrailArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2048), schemaPattern_33),
        ),
      ),
      guardrailId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
        ),
      ),
      inputTags: optionalKey(optionalRestJsonMember(InputTags)),
      selectiveContentGuarding: optionalKey(
        optionalRestJsonMember(SelectiveContentGuarding),
      ),
      guardrailVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_36)),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      owner: optionalKey(optionalRestJsonMember(ConfigurationOwner)),
      modelEnforcement: optionalKey(optionalRestJsonMember(ModelEnforcement)),
    }).annotate({ identifier: "AccountEnforcedGuardrailOutputConfiguration" }),
  );

export type AccountEnforcedGuardrailOutputConfiguration = {
  readonly configId?: typeof Schema_String.Type;
  readonly guardrailArn?: typeof Schema_String.Type;
  readonly guardrailId?: typeof Schema_String.Type;
  readonly inputTags?: InputTags;
  readonly selectiveContentGuarding?: SelectiveContentGuarding;
  readonly guardrailVersion?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly owner?: ConfigurationOwner;
  readonly modelEnforcement?: ModelEnforcement;
};

export const AccountEnforcedGuardrailInferenceInputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      guardrailIdentifier: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_35,
      ),
      guardrailVersion: Schema_String.check(schemaPattern_36),
      selectiveContentGuarding: optionalKey(
        optionalRestJsonMember(SelectiveContentGuarding),
      ),
      modelEnforcement: optionalKey(optionalRestJsonMember(ModelEnforcement)),
    }).annotate({
      identifier: "AccountEnforcedGuardrailInferenceInputConfiguration",
    }),
  );

export type AccountEnforcedGuardrailInferenceInputConfiguration = {
  readonly guardrailIdentifier: typeof Schema_String.Type;
  readonly guardrailVersion: typeof Schema_String.Type;
  readonly selectiveContentGuarding?: SelectiveContentGuarding;
  readonly modelEnforcement?: ModelEnforcement;
};

export const EvaluationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_29),
    jobName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_27,
    ),
    status: EvaluationJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    jobType: EvaluationJobType,
    evaluationTaskTypes: Schema_Array(EvaluationTaskType).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    modelIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_90,
          ),
        )
          .annotate({ default: [] })
          .check(isMinLength(0), isMaxLength(2)),
      ),
    ),
    ragIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMaxCodePoints(10), schemaPattern_91),
        ).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    evaluatorModelIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_92,
          ),
        ).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    customMetricsEvaluatorModelIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_92,
          ),
        ).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    inferenceConfigSummary: optionalKey(
      optionalRestJsonMember(EvaluationInferenceConfigSummary),
    ),
    applicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
  }).annotate({ identifier: "EvaluationSummary" }),
);

export type EvaluationSummary = {
  readonly jobArn: typeof Schema_String.Type;
  readonly jobName: typeof Schema_String.Type;
  readonly status: EvaluationJobStatus;
  readonly creationTime: typeof Schema_String.Type;
  readonly jobType: EvaluationJobType;
  readonly evaluationTaskTypes: ReadonlyArray<EvaluationTaskType>;
  readonly modelIdentifiers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ragIdentifiers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly evaluatorModelIdentifiers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly customMetricsEvaluatorModelIdentifiers?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly inferenceConfigSummary?: EvaluationInferenceConfigSummary;
  readonly applicationType?: ApplicationType;
};

export const RequestMetadataFilters = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        equals: RequestMetadataMap,
      }).annotate({ title: "equals" }),
      Struct({
        notEquals: RequestMetadataMap,
      }).annotate({ title: "notEquals" }),
      Struct({
        andAll: Schema_Array(RequestMetadataBaseFilters).check(
          isMinLength(1),
          isMaxLength(16),
        ),
      }).annotate({ title: "andAll" }),
      Struct({
        orAll: Schema_Array(RequestMetadataBaseFilters).check(
          isMinLength(1),
          isMaxLength(16),
        ),
      }).annotate({ title: "orAll" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RequestMetadataFilters" }),
);

export type RequestMetadataFilters =
  | {
      readonly equals: RequestMetadataMap;
    }
  | {
      readonly notEquals: RequestMetadataMap;
    }
  | {
      readonly andAll: ReadonlyArray<RequestMetadataBaseFilters>;
    }
  | {
      readonly orAll: ReadonlyArray<RequestMetadataBaseFilters>;
    };

export const RFTConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    graderConfig: optionalKey(optionalRestJsonMember(GraderConfig)),
    hyperParameters: optionalKey(optionalRestJsonMember(RFTHyperParameters)),
  }).annotate({ identifier: "RFTConfig" }),
);

export type RFTConfig = {
  readonly graderConfig?: GraderConfig;
  readonly hyperParameters?: RFTHyperParameters;
};

export const AutomatedReasoningPolicyUpdateTypeAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_83,
      ),
      newName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_83,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
      values: Schema_Array(AutomatedReasoningPolicyTypeValueAnnotation).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyUpdateTypeAnnotation" }),
  );

export type AutomatedReasoningPolicyUpdateTypeAnnotation = {
  readonly name: typeof Schema_String.Type;
  readonly newName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly values: ReadonlyArray<AutomatedReasoningPolicyTypeValueAnnotation>;
};

export const TermDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usageBasedPricingTerm: PricingTerm,
    legalTerm: LegalTerm,
    supportTerm: SupportTerm,
    validityTerm: optionalKey(optionalRestJsonMember(ValidityTerm)),
  }).annotate({ identifier: "TermDetails" }),
);

export type TermDetails = {
  readonly usageBasedPricingTerm: PricingTerm;
  readonly legalTerm: LegalTerm;
  readonly supportTerm: SupportTerm;
  readonly validityTerm?: ValidityTerm;
};

export const EvaluationDatasetMetricConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      taskType: EvaluationTaskType,
      dataset: EvaluationDataset,
      metricNames: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_98,
        ),
      ).check(isMinLength(1), isMaxLength(25)),
    }).annotate({ identifier: "EvaluationDatasetMetricConfig" }),
);

export type EvaluationDatasetMetricConfig = {
  readonly taskType: EvaluationTaskType;
  readonly dataset: EvaluationDataset;
  readonly metricNames: ReadonlyArray<typeof Schema_String.Type>;
};

export const EvaluationBedrockModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_90,
    ),
    inferenceParams: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password", default: "{}" }).check(
          isMinLength(1),
          isMaxCodePoints(1023),
        ),
      ),
    ),
    performanceConfig: optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
  }).annotate({ identifier: "EvaluationBedrockModel" }),
);

export type EvaluationBedrockModel = {
  readonly modelIdentifier: typeof Schema_String.Type;
  readonly inferenceParams?: typeof Schema_String.Type;
  readonly performanceConfig?: PerformanceConfiguration;
};

export const AutomatedReasoningPolicyRuleReportMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, AutomatedReasoningPolicyRuleReport).check(
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_84,
        ),
      ).annotate({
        identifier: "AutomatedReasoningPolicyRuleReportMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AutomatedReasoningPolicyRuleReportMap = Readonly<
  Record<typeof Schema_String.Type, AutomatedReasoningPolicyRuleReport>
>;

export const AutomatedReasoningPolicyVariableReportMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, AutomatedReasoningPolicyVariableReport).check(
      isPropertyNames(
        Schema_String.check(
          makeFilterGroup([
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_83,
          ]).annotate({ format: "password" }),
        ),
      ).annotate({
        identifier: "AutomatedReasoningPolicyVariableReportMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AutomatedReasoningPolicyVariableReportMap = Readonly<
  Record<typeof Schema_String.Type, AutomatedReasoningPolicyVariableReport>
>;

export const AutomatedReasoningCheckTranslationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      translations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningCheckTranslation),
        ),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckTranslationOption" }),
  );

export type AutomatedReasoningCheckTranslationOption = {
  readonly translations?: ReadonlyArray<AutomatedReasoningCheckTranslation>;
};

export const AutomatedReasoningCheckValidFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      translation: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckTranslation),
      ),
      claimsTrueScenario: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckScenario),
      ),
      supportingRules: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomatedReasoningCheckRule)),
      ),
      logicWarning: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckLogicWarning),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckValidFinding" }),
  );

export type AutomatedReasoningCheckValidFinding = {
  readonly translation?: AutomatedReasoningCheckTranslation;
  readonly claimsTrueScenario?: AutomatedReasoningCheckScenario;
  readonly supportingRules?: ReadonlyArray<AutomatedReasoningCheckRule>;
  readonly logicWarning?: AutomatedReasoningCheckLogicWarning;
};

export const AutomatedReasoningCheckInvalidFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      translation: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckTranslation),
      ),
      contradictingRules: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomatedReasoningCheckRule)),
      ),
      logicWarning: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckLogicWarning),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckInvalidFinding" }),
  );

export type AutomatedReasoningCheckInvalidFinding = {
  readonly translation?: AutomatedReasoningCheckTranslation;
  readonly contradictingRules?: ReadonlyArray<AutomatedReasoningCheckRule>;
  readonly logicWarning?: AutomatedReasoningCheckLogicWarning;
};

export const AutomatedReasoningCheckSatisfiableFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      translation: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckTranslation),
      ),
      claimsTrueScenario: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckScenario),
      ),
      claimsFalseScenario: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckScenario),
      ),
      logicWarning: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckLogicWarning),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckSatisfiableFinding" }),
  );

export type AutomatedReasoningCheckSatisfiableFinding = {
  readonly translation?: AutomatedReasoningCheckTranslation;
  readonly claimsTrueScenario?: AutomatedReasoningCheckScenario;
  readonly claimsFalseScenario?: AutomatedReasoningCheckScenario;
  readonly logicWarning?: AutomatedReasoningCheckLogicWarning;
};

export const AutomatedReasoningCheckImpossibleFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      translation: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckTranslation),
      ),
      contradictingRules: optionalKey(
        optionalRestJsonMember(Schema_Array(AutomatedReasoningCheckRule)),
      ),
      logicWarning: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckLogicWarning),
      ),
    }).annotate({ identifier: "AutomatedReasoningCheckImpossibleFinding" }),
  );

export type AutomatedReasoningCheckImpossibleFinding = {
  readonly translation?: AutomatedReasoningCheckTranslation;
  readonly contradictingRules?: ReadonlyArray<AutomatedReasoningCheckRule>;
  readonly logicWarning?: AutomatedReasoningCheckLogicWarning;
};

export const AutomatedReasoningPolicyAnnotatedChunk =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pageNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      content: Schema_Array(AutomatedReasoningPolicyAnnotatedContent),
    }).annotate({ identifier: "AutomatedReasoningPolicyAnnotatedChunk" }),
  );

export type AutomatedReasoningPolicyAnnotatedChunk = {
  readonly pageNumber?: typeof Schema_Number.Type;
  readonly content: ReadonlyArray<AutomatedReasoningPolicyAnnotatedContent>;
};

export const CustomMetricDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_98,
    ),
    instructions: Schema_String.check(isMinLength(1), isMaxCodePoints(5000)),
    ratingScale: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RatingScaleItem).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "CustomMetricDefinition", format: "password" }),
);

export type CustomMetricDefinition = {
  readonly name: typeof Schema_String.Type;
  readonly instructions: typeof Schema_String.Type;
  readonly ratingScale?: ReadonlyArray<RatingScaleItem>;
};

export const GenerationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promptTemplate: optionalKey(optionalRestJsonMember(PromptTemplate)),
    guardrailConfiguration: optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
    kbInferenceConfig: optionalKey(optionalRestJsonMember(KbInferenceConfig)),
    additionalModelRequestFields: optionalKey(
      optionalRestJsonMember(AdditionalModelRequestFields),
    ),
  }).annotate({ identifier: "GenerationConfiguration" }),
);

export type GenerationConfiguration = {
  readonly promptTemplate?: PromptTemplate;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly kbInferenceConfig?: KbInferenceConfig;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
};

export const ExternalSourcesGenerationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      promptTemplate: optionalKey(optionalRestJsonMember(PromptTemplate)),
      guardrailConfiguration: optionalKey(
        optionalRestJsonMember(GuardrailConfiguration),
      ),
      kbInferenceConfig: optionalKey(optionalRestJsonMember(KbInferenceConfig)),
      additionalModelRequestFields: optionalKey(
        optionalRestJsonMember(AdditionalModelRequestFields),
      ),
    }).annotate({ identifier: "ExternalSourcesGenerationConfiguration" }),
  );

export type ExternalSourcesGenerationConfiguration = {
  readonly promptTemplate?: PromptTemplate;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly kbInferenceConfig?: KbInferenceConfig;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
};

export const OrchestrationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryTransformationConfiguration: QueryTransformationConfiguration,
  }).annotate({ identifier: "OrchestrationConfiguration" }),
);

export type OrchestrationConfiguration = {
  readonly queryTransformationConfiguration: QueryTransformationConfiguration;
};

export const ImplicitFilterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      metadataAttributes: Schema_Array(MetadataAttributeSchema).check(
        isMinLength(1),
        isMaxLength(25),
      ),
      modelArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_107,
      ),
    }).annotate({ identifier: "ImplicitFilterConfiguration" }),
);

export type ImplicitFilterConfiguration = {
  readonly metadataAttributes: ReadonlyArray<MetadataAttributeSchema>;
  readonly modelArn: typeof Schema_String.Type;
};

export const MetadataConfigurationForReranking =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      selectionMode: RerankingMetadataSelectionMode,
      selectiveModeConfiguration: optionalKey(
        optionalRestJsonMember(RerankingMetadataSelectiveModeConfiguration),
      ),
    }).annotate({ identifier: "MetadataConfigurationForReranking" }),
  );

export type MetadataConfigurationForReranking = {
  readonly selectionMode: RerankingMetadataSelectionMode;
  readonly selectiveModeConfiguration?: RerankingMetadataSelectiveModeConfiguration;
};

export const CreateMarketplaceModelEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelSourceIdentifier: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_40,
      ),
      endpointConfig: EndpointConfig,
      acceptEula: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      endpointName: Schema_String.check(isMinLength(1), isMaxCodePoints(30)),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }),
  );

export type CreateMarketplaceModelEndpointRequest = {
  readonly modelSourceIdentifier: typeof Schema_String.Type;
  readonly endpointConfig: EndpointConfig;
  readonly acceptEula?: typeof Schema_Boolean.Type;
  readonly endpointName: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const UpdateMarketplaceModelEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpointArn: Schema_String.check(isMaxCodePoints(2048)),
      endpointConfig: EndpointConfig,
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type UpdateMarketplaceModelEndpointRequest = {
  readonly endpointArn: typeof Schema_String.Type;
  readonly endpointConfig: EndpointConfig;
  readonly clientRequestToken?: typeof Schema_String.Type;
};

export const MarketplaceModelEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpointArn: Schema_String.check(isMaxCodePoints(2048)),
    modelSourceIdentifier: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_40,
    ),
    status: optionalKey(optionalRestJsonMember(Status)),
    statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    endpointConfig: EndpointConfig,
    endpointStatus: Schema_String,
    endpointStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MarketplaceModelEndpoint" }),
);

export type MarketplaceModelEndpoint = {
  readonly endpointArn: typeof Schema_String.Type;
  readonly modelSourceIdentifier: typeof Schema_String.Type;
  readonly status?: Status;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly endpointConfig: EndpointConfig;
  readonly endpointStatus: typeof Schema_String.Type;
  readonly endpointStatusMessage?: typeof Schema_String.Type;
};

export const ListProjectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectSummaries: Schema_Array(ProjectSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
);

export type ListProjectsResponseContent = {
  readonly projectSummaries: ReadonlyArray<ProjectSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateAutomatedReasoningPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      policyDefinition: optionalKey(
        optionalRestJsonMember(AutomatedReasoningPolicyDefinition),
      ),
      kmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }),
  );

export type CreateAutomatedReasoningPolicyRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly policyDefinition?: AutomatedReasoningPolicyDefinition;
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const UpdateAutomatedReasoningPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      policyDefinition: AutomatedReasoningPolicyDefinition,
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_15,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type UpdateAutomatedReasoningPolicyRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly policyDefinition: AutomatedReasoningPolicyDefinition;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyMutation =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          addType: AutomatedReasoningPolicyAddTypeMutation,
        }).annotate({ title: "addType" }),
        Struct({
          updateType: AutomatedReasoningPolicyUpdateTypeMutation,
        }).annotate({ title: "updateType" }),
        Struct({
          deleteType: AutomatedReasoningPolicyDeleteTypeMutation,
        }).annotate({ title: "deleteType" }),
        Struct({
          addVariable: AutomatedReasoningPolicyAddVariableMutation,
        }).annotate({ title: "addVariable" }),
        Struct({
          updateVariable: AutomatedReasoningPolicyUpdateVariableMutation,
        }).annotate({ title: "updateVariable" }),
        Struct({
          deleteVariable: AutomatedReasoningPolicyDeleteVariableMutation,
        }).annotate({ title: "deleteVariable" }),
        Struct({
          addRule: AutomatedReasoningPolicyAddRuleMutation,
        }).annotate({ title: "addRule" }),
        Struct({
          updateRule: AutomatedReasoningPolicyUpdateRuleMutation,
        }).annotate({ title: "updateRule" }),
        Struct({
          deleteRule: AutomatedReasoningPolicyDeleteRuleMutation,
        }).annotate({ title: "deleteRule" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedReasoningPolicyMutation" }),
  );

export type AutomatedReasoningPolicyMutation =
  | {
      readonly addType: AutomatedReasoningPolicyAddTypeMutation;
    }
  | {
      readonly updateType: AutomatedReasoningPolicyUpdateTypeMutation;
    }
  | {
      readonly deleteType: AutomatedReasoningPolicyDeleteTypeMutation;
    }
  | {
      readonly addVariable: AutomatedReasoningPolicyAddVariableMutation;
    }
  | {
      readonly updateVariable: AutomatedReasoningPolicyUpdateVariableMutation;
    }
  | {
      readonly deleteVariable: AutomatedReasoningPolicyDeleteVariableMutation;
    }
  | {
      readonly addRule: AutomatedReasoningPolicyAddRuleMutation;
    }
  | {
      readonly updateRule: AutomatedReasoningPolicyUpdateRuleMutation;
    }
  | {
      readonly deleteRule: AutomatedReasoningPolicyDeleteRuleMutation;
    };

export const GetModelInvocationLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loggingConfig: optionalKey(optionalRestJsonMember(LoggingConfig)),
    }),
  );

export type GetModelInvocationLoggingConfigurationResponseContent = {
  readonly loggingConfig?: LoggingConfig;
};

export const PutModelInvocationLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loggingConfig: LoggingConfig,
    }),
  );

export type PutModelInvocationLoggingConfigurationRequest = {
  readonly loggingConfig: LoggingConfig;
};

export const CreateGuardrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_31,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    topicPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailTopicPolicyConfig),
    ),
    contentPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailContentPolicyConfig),
    ),
    wordPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailWordPolicyConfig),
    ),
    sensitiveInformationPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationPolicyConfig),
    ),
    contextualGroundingPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailContextualGroundingPolicyConfig),
    ),
    automatedReasoningPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailAutomatedReasoningPolicyConfig),
    ),
    crossRegionConfig: optionalKey(
      optionalRestJsonMember(GuardrailCrossRegionConfig),
    ),
    blockedInputMessaging: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500),
    ),
    blockedOutputsMessaging: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(500)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
    tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    clientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type CreateGuardrailRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly topicPolicyConfig?: GuardrailTopicPolicyConfig;
  readonly contentPolicyConfig?: GuardrailContentPolicyConfig;
  readonly wordPolicyConfig?: GuardrailWordPolicyConfig;
  readonly sensitiveInformationPolicyConfig?: GuardrailSensitiveInformationPolicyConfig;
  readonly contextualGroundingPolicyConfig?: GuardrailContextualGroundingPolicyConfig;
  readonly automatedReasoningPolicyConfig?: GuardrailAutomatedReasoningPolicyConfig;
  readonly crossRegionConfig?: GuardrailCrossRegionConfig;
  readonly blockedInputMessaging: typeof Schema_String.Type;
  readonly blockedOutputsMessaging: typeof Schema_String.Type;
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly clientRequestToken?: typeof Schema_String.Type;
};

export const UpdateGuardrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardrailIdentifier: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_35,
    ),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_31,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    topicPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailTopicPolicyConfig),
    ),
    contentPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailContentPolicyConfig),
    ),
    wordPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailWordPolicyConfig),
    ),
    sensitiveInformationPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationPolicyConfig),
    ),
    contextualGroundingPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailContextualGroundingPolicyConfig),
    ),
    automatedReasoningPolicyConfig: optionalKey(
      optionalRestJsonMember(GuardrailAutomatedReasoningPolicyConfig),
    ),
    crossRegionConfig: optionalKey(
      optionalRestJsonMember(GuardrailCrossRegionConfig),
    ),
    blockedInputMessaging: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500),
    ),
    blockedOutputsMessaging: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(500)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
  }),
);

export type UpdateGuardrailRequest = {
  readonly guardrailIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly topicPolicyConfig?: GuardrailTopicPolicyConfig;
  readonly contentPolicyConfig?: GuardrailContentPolicyConfig;
  readonly wordPolicyConfig?: GuardrailWordPolicyConfig;
  readonly sensitiveInformationPolicyConfig?: GuardrailSensitiveInformationPolicyConfig;
  readonly contextualGroundingPolicyConfig?: GuardrailContextualGroundingPolicyConfig;
  readonly automatedReasoningPolicyConfig?: GuardrailAutomatedReasoningPolicyConfig;
  readonly crossRegionConfig?: GuardrailCrossRegionConfig;
  readonly blockedInputMessaging: typeof Schema_String.Type;
  readonly blockedOutputsMessaging: typeof Schema_String.Type;
  readonly kmsKeyId?: typeof Schema_String.Type;
};

export const GetGuardrailResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_31,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
      guardrailId: Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
      guardrailArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_33,
      ),
      version: Schema_String.check(schemaPattern_61),
      status: GuardrailStatus,
      topicPolicy: optionalKey(optionalRestJsonMember(GuardrailTopicPolicy)),
      contentPolicy: optionalKey(
        optionalRestJsonMember(GuardrailContentPolicy),
      ),
      wordPolicy: optionalKey(optionalRestJsonMember(GuardrailWordPolicy)),
      sensitiveInformationPolicy: optionalKey(
        optionalRestJsonMember(GuardrailSensitiveInformationPolicy),
      ),
      contextualGroundingPolicy: optionalKey(
        optionalRestJsonMember(GuardrailContextualGroundingPolicy),
      ),
      automatedReasoningPolicy: optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningPolicy),
      ),
      crossRegionDetails: optionalKey(
        optionalRestJsonMember(GuardrailCrossRegionDetails),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      statusReasons: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(200),
            ),
          ).check(isMaxLength(100)),
        ),
      ),
      failureRecommendations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(200),
            ),
          ).check(isMaxLength(100)),
        ),
      ),
      blockedInputMessaging: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(500)),
      blockedOutputsMessaging: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(500)),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
    }),
);

export type GetGuardrailResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly guardrailId: typeof Schema_String.Type;
  readonly guardrailArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly status: GuardrailStatus;
  readonly topicPolicy?: GuardrailTopicPolicy;
  readonly contentPolicy?: GuardrailContentPolicy;
  readonly wordPolicy?: GuardrailWordPolicy;
  readonly sensitiveInformationPolicy?: GuardrailSensitiveInformationPolicy;
  readonly contextualGroundingPolicy?: GuardrailContextualGroundingPolicy;
  readonly automatedReasoningPolicy?: GuardrailAutomatedReasoningPolicy;
  readonly crossRegionDetails?: GuardrailCrossRegionDetails;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly failureRecommendations?: ReadonlyArray<typeof Schema_String.Type>;
  readonly blockedInputMessaging: typeof Schema_String.Type;
  readonly blockedOutputsMessaging: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const CreateModelInvocationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_47,
      ),
      roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_48,
          ),
        ),
      ),
      modelId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_49,
      ),
      inputDataConfig: ModelInvocationJobInputDataConfig,
      outputDataConfig: ModelInvocationJobOutputDataConfig,
      vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
      timeoutDurationInHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(24).annotate({
              expected: "a value greater than or equal to 24",
            }),
            isLessThanOrEqualTo(168).annotate({
              expected: "a value less than or equal to 168",
            }),
          ),
        ),
      ),
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      modelInvocationType: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<ModelInvocationType> => ModelInvocationType,
          ).annotate({ default: "InvokeModel" }),
        ),
      ),
    }),
);

export type CreateModelInvocationJobRequest = {
  readonly jobName: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly inputDataConfig: ModelInvocationJobInputDataConfig;
  readonly outputDataConfig: ModelInvocationJobOutputDataConfig;
  readonly vpcConfig?: VpcConfig;
  readonly timeoutDurationInHours?: typeof Schema_Number.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly modelInvocationType?: ModelInvocationType;
};

export const GetModelInvocationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_50),
      jobName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_47,
          ),
        ),
      ),
      modelId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_49,
      ),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_48,
          ),
        ),
      ),
      roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
      status: optionalKey(optionalRestJsonMember(ModelInvocationJobStatus)),
      message: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      submitTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      inputDataConfig: ModelInvocationJobInputDataConfig,
      outputDataConfig: ModelInvocationJobOutputDataConfig,
      vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
      timeoutDurationInHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(24).annotate({
              expected: "a value greater than or equal to 24",
            }),
            isLessThanOrEqualTo(168).annotate({
              expected: "a value less than or equal to 168",
            }),
          ),
        ),
      ),
      jobExpirationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      modelInvocationType: optionalKey(
        optionalRestJsonMember(ModelInvocationType),
      ),
      totalRecordCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      processedRecordCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      successRecordCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      errorRecordCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }),
  );

export type GetModelInvocationJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
  readonly jobName?: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly status?: ModelInvocationJobStatus;
  readonly message?: typeof Schema_String.Type;
  readonly submitTime: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly inputDataConfig: ModelInvocationJobInputDataConfig;
  readonly outputDataConfig: ModelInvocationJobOutputDataConfig;
  readonly vpcConfig?: VpcConfig;
  readonly timeoutDurationInHours?: typeof Schema_Number.Type;
  readonly jobExpirationTime?: typeof Schema_String.Type;
  readonly modelInvocationType?: ModelInvocationType;
  readonly totalRecordCount?: typeof Schema_Number.Type;
  readonly processedRecordCount?: typeof Schema_Number.Type;
  readonly successRecordCount?: typeof Schema_Number.Type;
  readonly errorRecordCount?: typeof Schema_Number.Type;
};

export const ModelInvocationJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_50),
    jobName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_47,
    ),
    modelId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_49,
    ),
    clientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_48,
        ),
      ),
    ),
    roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
    status: optionalKey(optionalRestJsonMember(ModelInvocationJobStatus)),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    submitTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    inputDataConfig: ModelInvocationJobInputDataConfig,
    outputDataConfig: ModelInvocationJobOutputDataConfig,
    vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
    timeoutDurationInHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(24).annotate({
            expected: "a value greater than or equal to 24",
          }),
          isLessThanOrEqualTo(168).annotate({
            expected: "a value less than or equal to 168",
          }),
        ),
      ),
    ),
    jobExpirationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    modelInvocationType: optionalKey(
      optionalRestJsonMember(ModelInvocationType),
    ),
    totalRecordCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    processedRecordCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    successRecordCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    errorRecordCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ModelInvocationJobSummary" }),
);

export type ModelInvocationJobSummary = {
  readonly jobArn: typeof Schema_String.Type;
  readonly jobName: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly status?: ModelInvocationJobStatus;
  readonly message?: typeof Schema_String.Type;
  readonly submitTime: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly inputDataConfig: ModelInvocationJobInputDataConfig;
  readonly outputDataConfig: ModelInvocationJobOutputDataConfig;
  readonly vpcConfig?: VpcConfig;
  readonly timeoutDurationInHours?: typeof Schema_Number.Type;
  readonly jobExpirationTime?: typeof Schema_String.Type;
  readonly modelInvocationType?: ModelInvocationType;
  readonly totalRecordCount?: typeof Schema_Number.Type;
  readonly processedRecordCount?: typeof Schema_Number.Type;
  readonly successRecordCount?: typeof Schema_Number.Type;
  readonly errorRecordCount?: typeof Schema_Number.Type;
};

export const GetFoundationModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelDetails: optionalKey(optionalRestJsonMember(FoundationModelDetails)),
    }),
  );

export type GetFoundationModelResponseContent = {
  readonly modelDetails?: FoundationModelDetails;
};

export const ListFoundationModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(FoundationModelSummary)),
      ),
    }),
  );

export type ListFoundationModelsResponseContent = {
  readonly modelSummaries?: ReadonlyArray<FoundationModelSummary>;
};

export const ModelCustomizationJobSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_44),
      baseModelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_23,
      ),
      jobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_42,
      ),
      status: ModelCustomizationJobStatus,
      statusDetails: optionalKey(optionalRestJsonMember(StatusDetails)),
      lastModifiedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      endTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      customModelArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_24,
          ),
        ),
      ),
      customModelName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_21,
          ),
        ),
      ),
      customizationType: optionalKey(optionalRestJsonMember(CustomizationType)),
    }).annotate({ identifier: "ModelCustomizationJobSummary" }),
);

export type ModelCustomizationJobSummary = {
  readonly jobArn: typeof Schema_String.Type;
  readonly baseModelArn: typeof Schema_String.Type;
  readonly jobName: typeof Schema_String.Type;
  readonly status: ModelCustomizationJobStatus;
  readonly statusDetails?: StatusDetails;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly customModelArn?: typeof Schema_String.Type;
  readonly customModelName?: typeof Schema_String.Type;
  readonly customizationType?: CustomizationType;
};

export const ListEnforcedGuardrailsConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      guardrailsConfig: Schema_Array(
        AccountEnforcedGuardrailOutputConfiguration,
      ).check(isMinLength(0), isMaxLength(1)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListEnforcedGuardrailsConfigurationResponseContent = {
  readonly guardrailsConfig: ReadonlyArray<AccountEnforcedGuardrailOutputConfiguration>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PutEnforcedGuardrailConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
      ),
      guardrailInferenceConfig:
        AccountEnforcedGuardrailInferenceInputConfiguration,
    }),
  );

export type PutEnforcedGuardrailConfigurationRequest = {
  readonly configId?: typeof Schema_String.Type;
  readonly guardrailInferenceConfig: AccountEnforcedGuardrailInferenceInputConfiguration;
};

export const ListEvaluationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      jobSummaries: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EvaluationSummary).check(isMinLength(1), isMaxLength(5)),
        ),
      ),
    }),
  );

export type ListEvaluationJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly jobSummaries?: ReadonlyArray<EvaluationSummary>;
};

export const InvocationLogsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usePromptResponse: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    invocationLogSource: InvocationLogSource,
    requestMetadataFilters: optionalKey(
      optionalRestJsonMember(RequestMetadataFilters),
    ),
  }).annotate({ identifier: "InvocationLogsConfig" }),
);

export type InvocationLogsConfig = {
  readonly usePromptResponse?: typeof Schema_Boolean.Type;
  readonly invocationLogSource: InvocationLogSource;
  readonly requestMetadataFilters?: RequestMetadataFilters;
};

export const CustomizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        distillationConfig: DistillationConfig,
      }).annotate({ title: "distillationConfig" }),
      Struct({
        rftConfig: RFTConfig,
      }).annotate({ title: "rftConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CustomizationConfig" }),
);

export type CustomizationConfig =
  | {
      readonly distillationConfig: DistillationConfig;
    }
  | {
      readonly rftConfig: RFTConfig;
    };

export const AutomatedReasoningPolicyAnnotation =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          addType: AutomatedReasoningPolicyAddTypeAnnotation,
        }).annotate({ title: "addType" }),
        Struct({
          updateType: AutomatedReasoningPolicyUpdateTypeAnnotation,
        }).annotate({ title: "updateType" }),
        Struct({
          deleteType: AutomatedReasoningPolicyDeleteTypeAnnotation,
        }).annotate({ title: "deleteType" }),
        Struct({
          addVariable: AutomatedReasoningPolicyAddVariableAnnotation,
        }).annotate({ title: "addVariable" }),
        Struct({
          updateVariable: AutomatedReasoningPolicyUpdateVariableAnnotation,
        }).annotate({ title: "updateVariable" }),
        Struct({
          deleteVariable: AutomatedReasoningPolicyDeleteVariableAnnotation,
        }).annotate({ title: "deleteVariable" }),
        Struct({
          addRule: AutomatedReasoningPolicyAddRuleAnnotation,
        }).annotate({ title: "addRule" }),
        Struct({
          updateRule: AutomatedReasoningPolicyUpdateRuleAnnotation,
        }).annotate({ title: "updateRule" }),
        Struct({
          deleteRule: AutomatedReasoningPolicyDeleteRuleAnnotation,
        }).annotate({ title: "deleteRule" }),
        Struct({
          addRuleFromNaturalLanguage:
            AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation,
        }).annotate({ title: "addRuleFromNaturalLanguage" }),
        Struct({
          updateFromRulesFeedback:
            AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation,
        }).annotate({ title: "updateFromRulesFeedback" }),
        Struct({
          updateFromScenarioFeedback:
            AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation,
        }).annotate({ title: "updateFromScenarioFeedback" }),
        Struct({
          ingestContent: AutomatedReasoningPolicyIngestContentAnnotation,
        }).annotate({ title: "ingestContent" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedReasoningPolicyAnnotation" }),
  );

export type AutomatedReasoningPolicyAnnotation =
  | {
      readonly addType: AutomatedReasoningPolicyAddTypeAnnotation;
    }
  | {
      readonly updateType: AutomatedReasoningPolicyUpdateTypeAnnotation;
    }
  | {
      readonly deleteType: AutomatedReasoningPolicyDeleteTypeAnnotation;
    }
  | {
      readonly addVariable: AutomatedReasoningPolicyAddVariableAnnotation;
    }
  | {
      readonly updateVariable: AutomatedReasoningPolicyUpdateVariableAnnotation;
    }
  | {
      readonly deleteVariable: AutomatedReasoningPolicyDeleteVariableAnnotation;
    }
  | {
      readonly addRule: AutomatedReasoningPolicyAddRuleAnnotation;
    }
  | {
      readonly updateRule: AutomatedReasoningPolicyUpdateRuleAnnotation;
    }
  | {
      readonly deleteRule: AutomatedReasoningPolicyDeleteRuleAnnotation;
    }
  | {
      readonly addRuleFromNaturalLanguage: AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation;
    }
  | {
      readonly updateFromRulesFeedback: AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation;
    }
  | {
      readonly updateFromScenarioFeedback: AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation;
    }
  | {
      readonly ingestContent: AutomatedReasoningPolicyIngestContentAnnotation;
    };

export const Offer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    offerId: optionalKey(optionalRestJsonMember(Schema_String)),
    offerToken: Schema_String,
    termDetails: TermDetails,
  }).annotate({ identifier: "Offer" }),
);

export type Offer = {
  readonly offerId?: typeof Schema_String.Type;
  readonly offerToken: typeof Schema_String.Type;
  readonly termDetails: TermDetails;
};

export const HumanEvaluationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    humanWorkflowConfig: optionalKey(
      optionalRestJsonMember(HumanWorkflowConfig),
    ),
    customMetrics: optionalKey(
      optionalRestJsonMember(
        Schema_Array(HumanEvaluationCustomMetric).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    datasetMetricConfigs: Schema_Array(EvaluationDatasetMetricConfig).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "HumanEvaluationConfig" }),
);

export type HumanEvaluationConfig = {
  readonly humanWorkflowConfig?: HumanWorkflowConfig;
  readonly customMetrics?: ReadonlyArray<HumanEvaluationCustomMetric>;
  readonly datasetMetricConfigs: ReadonlyArray<EvaluationDatasetMetricConfig>;
};

export const EvaluationModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        bedrockModel: EvaluationBedrockModel,
      }).annotate({ title: "bedrockModel" }),
      Struct({
        precomputedInferenceSource: EvaluationPrecomputedInferenceSource,
      }).annotate({ title: "precomputedInferenceSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationModelConfig" }),
);

export type EvaluationModelConfig =
  | {
      readonly bedrockModel: EvaluationBedrockModel;
    }
  | {
      readonly precomputedInferenceSource: EvaluationPrecomputedInferenceSource;
    };

export const AutomatedReasoningCheckTranslationAmbiguousFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      options: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningCheckTranslationOption).check(
            isMaxLength(2),
          ),
        ),
      ),
      differenceScenarios: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningCheckScenario).check(isMaxLength(2)),
        ),
      ),
    }).annotate({
      identifier: "AutomatedReasoningCheckTranslationAmbiguousFinding",
    }),
  );

export type AutomatedReasoningCheckTranslationAmbiguousFinding = {
  readonly options?: ReadonlyArray<AutomatedReasoningCheckTranslationOption>;
  readonly differenceScenarios?: ReadonlyArray<AutomatedReasoningCheckScenario>;
};

export const AutomatedReasoningPolicyReportSourceDocument =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      documentName: Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(256),
      ),
      documentHash: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(64),
      ),
      documentId: Schema_String.check(isMaxCodePoints(8), schemaPattern_103),
      atomicStatements: Schema_Array(AutomatedReasoningPolicyAtomicStatement),
      documentContent: Schema_Array(AutomatedReasoningPolicyAnnotatedChunk),
    }).annotate({ identifier: "AutomatedReasoningPolicyReportSourceDocument" }),
  );

export type AutomatedReasoningPolicyReportSourceDocument = {
  readonly documentName: typeof Schema_String.Type;
  readonly documentHash: typeof Schema_String.Type;
  readonly documentId: typeof Schema_String.Type;
  readonly atomicStatements: ReadonlyArray<AutomatedReasoningPolicyAtomicStatement>;
  readonly documentContent: ReadonlyArray<AutomatedReasoningPolicyAnnotatedChunk>;
};

export const AutomatedEvaluationCustomMetricSource =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          customMetricDefinition: CustomMetricDefinition,
        }).annotate({ title: "customMetricDefinition" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedEvaluationCustomMetricSource" }),
  );

export type AutomatedEvaluationCustomMetricSource = {
  readonly customMetricDefinition: CustomMetricDefinition;
};

export const ExternalSourcesRetrieveAndGenerateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_107,
      ),
      sources: Schema_Array(ExternalSource).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      generationConfiguration: optionalKey(
        optionalRestJsonMember(ExternalSourcesGenerationConfiguration),
      ),
    }).annotate({
      identifier: "ExternalSourcesRetrieveAndGenerateConfiguration",
    }),
  );

export type ExternalSourcesRetrieveAndGenerateConfiguration = {
  readonly modelArn: typeof Schema_String.Type;
  readonly sources: ReadonlyArray<ExternalSource>;
  readonly generationConfiguration?: ExternalSourcesGenerationConfiguration;
};

export const VectorSearchBedrockRerankingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelConfiguration: VectorSearchBedrockRerankingModelConfiguration,
      numberOfRerankedResults: optionalKey(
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
      metadataConfiguration: optionalKey(
        optionalRestJsonMember(MetadataConfigurationForReranking),
      ),
    }).annotate({ identifier: "VectorSearchBedrockRerankingConfiguration" }),
  );

export type VectorSearchBedrockRerankingConfiguration = {
  readonly modelConfiguration: VectorSearchBedrockRerankingModelConfiguration;
  readonly numberOfRerankedResults?: typeof Schema_Number.Type;
  readonly metadataConfiguration?: MetadataConfigurationForReranking;
};

export const CreateMarketplaceModelEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      marketplaceModelEndpoint: MarketplaceModelEndpoint,
    }),
  );

export type CreateMarketplaceModelEndpointResponseContent = {
  readonly marketplaceModelEndpoint: MarketplaceModelEndpoint;
};

export const GetMarketplaceModelEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      marketplaceModelEndpoint: optionalKey(
        optionalRestJsonMember(MarketplaceModelEndpoint),
      ),
    }),
  );

export type GetMarketplaceModelEndpointResponseContent = {
  readonly marketplaceModelEndpoint?: MarketplaceModelEndpoint;
};

export const RegisterMarketplaceModelEndpointResponseContent =
  CreateMarketplaceModelEndpointResponseContent;

export type RegisterMarketplaceModelEndpointResponseContent = {
  readonly marketplaceModelEndpoint: MarketplaceModelEndpoint;
};

export const UpdateMarketplaceModelEndpointResponseContent =
  CreateMarketplaceModelEndpointResponseContent;

export type UpdateMarketplaceModelEndpointResponseContent = {
  readonly marketplaceModelEndpoint: MarketplaceModelEndpoint;
};

export const AutomatedReasoningPolicyBuildStepContext =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          planning: AutomatedReasoningPolicyPlanning,
        }).annotate({ title: "planning" }),
        Struct({
          mutation: AutomatedReasoningPolicyMutation,
        }).annotate({ title: "mutation" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedReasoningPolicyBuildStepContext" }),
  );

export type AutomatedReasoningPolicyBuildStepContext =
  | {
      readonly planning: AutomatedReasoningPolicyPlanning;
    }
  | {
      readonly mutation: AutomatedReasoningPolicyMutation;
    };

export const ListModelInvocationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      invocationJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ModelInvocationJobSummary)),
      ),
    }),
  );

export type ListModelInvocationJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly invocationJobSummaries?: ReadonlyArray<ModelInvocationJobSummary>;
};

export const ListModelCustomizationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
      modelCustomizationJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ModelCustomizationJobSummary)),
      ),
    }),
  );

export type ListModelCustomizationJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly modelCustomizationJobSummaries?: ReadonlyArray<ModelCustomizationJobSummary>;
};

export const TrainingDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_76,
        ),
      ),
    ),
    invocationLogsConfig: optionalKey(
      optionalRestJsonMember(InvocationLogsConfig),
    ),
  }).annotate({ identifier: "TrainingDataConfig" }),
);

export type TrainingDataConfig = {
  readonly s3Uri?: typeof Schema_String.Type;
  readonly invocationLogsConfig?: InvocationLogsConfig;
};

export const GetAutomatedReasoningPolicyAnnotationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      annotations: Schema_Array(AutomatedReasoningPolicyAnnotation).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      annotationSetHash: Schema_String.check(
        isMinCodePoints(128),
        isMaxCodePoints(128),
        schemaPattern_19,
      ),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetAutomatedReasoningPolicyAnnotationsResponseContent = {
  readonly policyArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly annotations: ReadonlyArray<AutomatedReasoningPolicyAnnotation>;
  readonly annotationSetHash: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateAutomatedReasoningPolicyAnnotationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      annotations: Schema_Array(AutomatedReasoningPolicyAnnotation).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      lastUpdatedAnnotationSetHash: Schema_String.check(
        isMinCodePoints(128),
        isMaxCodePoints(128),
        schemaPattern_19,
      ),
    }),
  );

export type UpdateAutomatedReasoningPolicyAnnotationsRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowId: typeof Schema_String.Type;
  readonly annotations: ReadonlyArray<AutomatedReasoningPolicyAnnotation>;
  readonly lastUpdatedAnnotationSetHash: typeof Schema_String.Type;
};

export const AutomatedReasoningPolicyBuildWorkflowRepairContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      annotations: Schema_Array(AutomatedReasoningPolicyAnnotation).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    }).annotate({
      identifier: "AutomatedReasoningPolicyBuildWorkflowRepairContent",
    }),
  );

export type AutomatedReasoningPolicyBuildWorkflowRepairContent = {
  readonly annotations: ReadonlyArray<AutomatedReasoningPolicyAnnotation>;
};

export const ListFoundationModelAgreementOffersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelId: Schema_String.check(isMaxCodePoints(140), schemaPattern_30),
      offers: Schema_Array(Offer),
    }),
  );

export type ListFoundationModelAgreementOffersResponseContent = {
  readonly modelId: typeof Schema_String.Type;
  readonly offers: ReadonlyArray<Offer>;
};

export const AutomatedReasoningCheckFinding = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          valid: AutomatedReasoningCheckValidFinding,
        }).annotate({ title: "valid" }),
        Struct({
          invalid: AutomatedReasoningCheckInvalidFinding,
        }).annotate({ title: "invalid" }),
        Struct({
          satisfiable: AutomatedReasoningCheckSatisfiableFinding,
        }).annotate({ title: "satisfiable" }),
        Struct({
          impossible: AutomatedReasoningCheckImpossibleFinding,
        }).annotate({ title: "impossible" }),
        Struct({
          translationAmbiguous:
            AutomatedReasoningCheckTranslationAmbiguousFinding,
        }).annotate({ title: "translationAmbiguous" }),
        Struct({
          tooComplex: AutomatedReasoningCheckTooComplexFinding,
        }).annotate({ title: "tooComplex" }),
        Struct({
          noTranslations: AutomatedReasoningCheckNoTranslationsFinding,
        }).annotate({ title: "noTranslations" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedReasoningCheckFinding" }),
);

export type AutomatedReasoningCheckFinding =
  | {
      readonly valid: AutomatedReasoningCheckValidFinding;
    }
  | {
      readonly invalid: AutomatedReasoningCheckInvalidFinding;
    }
  | {
      readonly satisfiable: AutomatedReasoningCheckSatisfiableFinding;
    }
  | {
      readonly impossible: AutomatedReasoningCheckImpossibleFinding;
    }
  | {
      readonly translationAmbiguous: AutomatedReasoningCheckTranslationAmbiguousFinding;
    }
  | {
      readonly tooComplex: AutomatedReasoningCheckTooComplexFinding;
    }
  | {
      readonly noTranslations: AutomatedReasoningCheckNoTranslationsFinding;
    };

export const AutomatedReasoningPolicyFidelityReport =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      coverageScore: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      accuracyScore: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      ruleReports: AutomatedReasoningPolicyRuleReportMap,
      variableReports: AutomatedReasoningPolicyVariableReportMap,
      documentSources: Schema_Array(
        AutomatedReasoningPolicyReportSourceDocument,
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyFidelityReport" }),
  );

export type AutomatedReasoningPolicyFidelityReport = {
  readonly coverageScore: typeof Schema_Number.Type;
  readonly accuracyScore: typeof Schema_Number.Type;
  readonly ruleReports: AutomatedReasoningPolicyRuleReportMap;
  readonly variableReports: AutomatedReasoningPolicyVariableReportMap;
  readonly documentSources: ReadonlyArray<AutomatedReasoningPolicyReportSourceDocument>;
};

export const AutomatedEvaluationCustomMetricConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      customMetrics: Schema_Array(AutomatedEvaluationCustomMetricSource).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      evaluatorModelConfig: CustomMetricEvaluatorModelConfig,
    }).annotate({ identifier: "AutomatedEvaluationCustomMetricConfig" }),
  );

export type AutomatedEvaluationCustomMetricConfig = {
  readonly customMetrics: ReadonlyArray<AutomatedEvaluationCustomMetricSource>;
  readonly evaluatorModelConfig: CustomMetricEvaluatorModelConfig;
};

export const VectorSearchRerankingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: VectorSearchRerankingConfigurationType,
      bedrockRerankingConfiguration: optionalKey(
        optionalRestJsonMember(VectorSearchBedrockRerankingConfiguration),
      ),
    }).annotate({ identifier: "VectorSearchRerankingConfiguration" }),
  );

export type VectorSearchRerankingConfiguration = {
  readonly type: VectorSearchRerankingConfigurationType;
  readonly bedrockRerankingConfiguration?: VectorSearchBedrockRerankingConfiguration;
};

export const AutomatedReasoningPolicyBuildStep =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      context: AutomatedReasoningPolicyBuildStepContext,
      priorElement: optionalKey(
        optionalRestJsonMember(AutomatedReasoningPolicyDefinitionElement),
      ),
      messages: Schema_Array(AutomatedReasoningPolicyBuildStepMessage),
    }).annotate({ identifier: "AutomatedReasoningPolicyBuildStep" }),
  );

export type AutomatedReasoningPolicyBuildStep = {
  readonly context: AutomatedReasoningPolicyBuildStepContext;
  readonly priorElement?: AutomatedReasoningPolicyDefinitionElement;
  readonly messages: ReadonlyArray<AutomatedReasoningPolicyBuildStepMessage>;
};

export const CreateModelCustomizationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_42,
      ),
      customModelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_21,
      ),
      roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      baseModelIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_43,
      ),
      customizationType: optionalKey(optionalRestJsonMember(CustomizationType)),
      customModelKmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
      jobTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      customModelTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      trainingDataConfig: TrainingDataConfig,
      validationDataConfig: optionalKey(
        optionalRestJsonMember(ValidationDataConfig),
      ),
      outputDataConfig: OutputDataConfig,
      hyperParameters: optionalKey(
        optionalRestJsonMember(ModelCustomizationHyperParameters),
      ),
      vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
      customizationConfig: optionalKey(
        optionalRestJsonMember(CustomizationConfig),
      ),
    }),
  );

export type CreateModelCustomizationJobRequest = {
  readonly jobName: typeof Schema_String.Type;
  readonly customModelName: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly baseModelIdentifier: typeof Schema_String.Type;
  readonly customizationType?: CustomizationType;
  readonly customModelKmsKeyId?: typeof Schema_String.Type;
  readonly jobTags?: ReadonlyArray<Tag>;
  readonly customModelTags?: ReadonlyArray<Tag>;
  readonly trainingDataConfig: TrainingDataConfig;
  readonly validationDataConfig?: ValidationDataConfig;
  readonly outputDataConfig: OutputDataConfig;
  readonly hyperParameters?: ModelCustomizationHyperParameters;
  readonly vpcConfig?: VpcConfig;
  readonly customizationConfig?: CustomizationConfig;
};

export const GetCustomModelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      modelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_23,
      ),
      modelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_21,
      ),
      jobName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_42,
          ),
        ),
      ),
      jobArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(1011), schemaPattern_44),
        ),
      ),
      baseModelArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_23,
          ),
        ),
      ),
      customizationType: optionalKey(optionalRestJsonMember(CustomizationType)),
      modelKmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      hyperParameters: optionalKey(
        optionalRestJsonMember(ModelCustomizationHyperParameters),
      ),
      trainingDataConfig: optionalKey(
        optionalRestJsonMember(TrainingDataConfig),
      ),
      validationDataConfig: optionalKey(
        optionalRestJsonMember(ValidationDataConfig),
      ),
      outputDataConfig: optionalKey(optionalRestJsonMember(OutputDataConfig)),
      trainingMetrics: optionalKey(optionalRestJsonMember(TrainingMetrics)),
      validationMetrics: optionalKey(
        optionalRestJsonMember(Schema_Array(ValidatorMetric)),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      customizationConfig: optionalKey(
        optionalRestJsonMember(CustomizationConfig),
      ),
      modelStatus: optionalKey(optionalRestJsonMember(ModelStatus)),
      failureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
    }),
);

export type GetCustomModelResponseContent = {
  readonly modelArn: typeof Schema_String.Type;
  readonly modelName: typeof Schema_String.Type;
  readonly jobName?: typeof Schema_String.Type;
  readonly jobArn?: typeof Schema_String.Type;
  readonly baseModelArn?: typeof Schema_String.Type;
  readonly customizationType?: CustomizationType;
  readonly modelKmsKeyArn?: typeof Schema_String.Type;
  readonly hyperParameters?: ModelCustomizationHyperParameters;
  readonly trainingDataConfig?: TrainingDataConfig;
  readonly validationDataConfig?: ValidationDataConfig;
  readonly outputDataConfig?: OutputDataConfig;
  readonly trainingMetrics?: TrainingMetrics;
  readonly validationMetrics?: ReadonlyArray<ValidatorMetric>;
  readonly creationTime: typeof Schema_String.Type;
  readonly customizationConfig?: CustomizationConfig;
  readonly modelStatus?: ModelStatus;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const GetModelCustomizationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_44),
      jobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_42,
      ),
      outputModelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_21,
      ),
      outputModelArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_24,
          ),
        ),
      ),
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
      status: optionalKey(optionalRestJsonMember(ModelCustomizationJobStatus)),
      statusDetails: optionalKey(optionalRestJsonMember(StatusDetails)),
      failureMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      baseModelArn: Schema_String.check(schemaPattern_66),
      hyperParameters: optionalKey(
        optionalRestJsonMember(ModelCustomizationHyperParameters),
      ),
      trainingDataConfig: TrainingDataConfig,
      validationDataConfig: ValidationDataConfig,
      outputDataConfig: OutputDataConfig,
      customizationType: optionalKey(optionalRestJsonMember(CustomizationType)),
      outputModelKmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      trainingMetrics: optionalKey(optionalRestJsonMember(TrainingMetrics)),
      validationMetrics: optionalKey(
        optionalRestJsonMember(Schema_Array(ValidatorMetric)),
      ),
      vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
      customizationConfig: optionalKey(
        optionalRestJsonMember(CustomizationConfig),
      ),
    }),
  );

export type GetModelCustomizationJobResponseContent = {
  readonly jobArn: typeof Schema_String.Type;
  readonly jobName: typeof Schema_String.Type;
  readonly outputModelName: typeof Schema_String.Type;
  readonly outputModelArn?: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly status?: ModelCustomizationJobStatus;
  readonly statusDetails?: StatusDetails;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly baseModelArn: typeof Schema_String.Type;
  readonly hyperParameters?: ModelCustomizationHyperParameters;
  readonly trainingDataConfig: TrainingDataConfig;
  readonly validationDataConfig: ValidationDataConfig;
  readonly outputDataConfig: OutputDataConfig;
  readonly customizationType?: CustomizationType;
  readonly outputModelKmsKeyArn?: typeof Schema_String.Type;
  readonly trainingMetrics?: TrainingMetrics;
  readonly validationMetrics?: ReadonlyArray<ValidatorMetric>;
  readonly vpcConfig?: VpcConfig;
  readonly customizationConfig?: CustomizationConfig;
};

export const AutomatedReasoningPolicyWorkflowTypeContent =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          documents: Schema_Array(
            AutomatedReasoningPolicyBuildWorkflowDocument,
          ).check(isMinLength(1), isMaxLength(1)),
        }).annotate({ title: "documents" }),
        Struct({
          policyRepairAssets:
            AutomatedReasoningPolicyBuildWorkflowRepairContent,
        }).annotate({ title: "policyRepairAssets" }),
        Struct({
          generateFidelityReportContent:
            AutomatedReasoningPolicyGenerateFidelityReportContent,
        }).annotate({ title: "generateFidelityReportContent" }),
        Struct({
          iterativeRefinementContent:
            AutomatedReasoningPolicyIterativeRefinementContent,
        }).annotate({ title: "iterativeRefinementContent" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedReasoningPolicyWorkflowTypeContent" }),
  );

export type AutomatedReasoningPolicyWorkflowTypeContent =
  | {
      readonly documents: ReadonlyArray<AutomatedReasoningPolicyBuildWorkflowDocument>;
    }
  | {
      readonly policyRepairAssets: AutomatedReasoningPolicyBuildWorkflowRepairContent;
    }
  | {
      readonly generateFidelityReportContent: AutomatedReasoningPolicyGenerateFidelityReportContent;
    }
  | {
      readonly iterativeRefinementContent: AutomatedReasoningPolicyIterativeRefinementContent;
    };

export const AutomatedReasoningPolicyTestResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testCase: AutomatedReasoningPolicyTestCase,
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      testRunStatus: AutomatedReasoningPolicyTestRunStatus,
      testFindings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedReasoningCheckFinding).check(
            isMinLength(0),
            isMaxLength(20),
          ),
        ),
      ),
      testRunResult: optionalKey(
        optionalRestJsonMember(AutomatedReasoningPolicyTestRunResult),
      ),
      aggregatedTestFindingsResult: optionalKey(
        optionalRestJsonMember(AutomatedReasoningCheckResult),
      ),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "AutomatedReasoningPolicyTestResult" }),
  );

export type AutomatedReasoningPolicyTestResult = {
  readonly testCase: AutomatedReasoningPolicyTestCase;
  readonly policyArn: typeof Schema_String.Type;
  readonly testRunStatus: AutomatedReasoningPolicyTestRunStatus;
  readonly testFindings?: ReadonlyArray<AutomatedReasoningCheckFinding>;
  readonly testRunResult?: AutomatedReasoningPolicyTestRunResult;
  readonly aggregatedTestFindingsResult?: AutomatedReasoningCheckResult;
  readonly updatedAt: typeof Schema_String.Type;
};

export const AutomatedEvaluationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasetMetricConfigs: Schema_Array(EvaluationDatasetMetricConfig).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    evaluatorModelConfig: optionalKey(
      optionalRestJsonMember(EvaluatorModelConfig),
    ),
    customMetricConfig: optionalKey(
      optionalRestJsonMember(AutomatedEvaluationCustomMetricConfig),
    ),
  }).annotate({ identifier: "AutomatedEvaluationConfig" }),
);

export type AutomatedEvaluationConfig = {
  readonly datasetMetricConfigs: ReadonlyArray<EvaluationDatasetMetricConfig>;
  readonly evaluatorModelConfig?: EvaluatorModelConfig;
  readonly customMetricConfig?: AutomatedEvaluationCustomMetricConfig;
};

export const KnowledgeBaseVectorSearchConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      numberOfResults: optionalKey(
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
      overrideSearchType: optionalKey(optionalRestJsonMember(SearchType)),
      filter: optionalKey(optionalRestJsonMember(RetrievalFilter)),
      implicitFilterConfiguration: optionalKey(
        optionalRestJsonMember(ImplicitFilterConfiguration),
      ),
      rerankingConfiguration: optionalKey(
        optionalRestJsonMember(VectorSearchRerankingConfiguration),
      ),
    }).annotate({ identifier: "KnowledgeBaseVectorSearchConfiguration" }),
  );

export type KnowledgeBaseVectorSearchConfiguration = {
  readonly numberOfResults?: typeof Schema_Number.Type;
  readonly overrideSearchType?: SearchType;
  readonly filter?: RetrievalFilter;
  readonly implicitFilterConfiguration?: ImplicitFilterConfiguration;
  readonly rerankingConfiguration?: VectorSearchRerankingConfiguration;
};

export const AutomatedReasoningPolicyBuildLogEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      annotation: AutomatedReasoningPolicyAnnotation,
      status: AutomatedReasoningPolicyAnnotationStatus,
      buildSteps: Schema_Array(AutomatedReasoningPolicyBuildStep),
    }).annotate({ identifier: "AutomatedReasoningPolicyBuildLogEntry" }),
  );

export type AutomatedReasoningPolicyBuildLogEntry = {
  readonly annotation: AutomatedReasoningPolicyAnnotation;
  readonly status: AutomatedReasoningPolicyAnnotationStatus;
  readonly buildSteps: ReadonlyArray<AutomatedReasoningPolicyBuildStep>;
};

export const AutomatedReasoningPolicyBuildWorkflowSource =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyDefinition: optionalKey(
        optionalRestJsonMember(AutomatedReasoningPolicyDefinition),
      ),
      workflowContent: optionalKey(
        optionalRestJsonMember(AutomatedReasoningPolicyWorkflowTypeContent),
      ),
    }).annotate({ identifier: "AutomatedReasoningPolicyBuildWorkflowSource" }),
  );

export type AutomatedReasoningPolicyBuildWorkflowSource = {
  readonly policyDefinition?: AutomatedReasoningPolicyDefinition;
  readonly workflowContent?: AutomatedReasoningPolicyWorkflowTypeContent;
};

export const GetAutomatedReasoningPolicyTestResultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testResult: AutomatedReasoningPolicyTestResult,
    }),
  );

export type GetAutomatedReasoningPolicyTestResultResponseContent = {
  readonly testResult: AutomatedReasoningPolicyTestResult;
};

export const ListAutomatedReasoningPolicyTestResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testResults: Schema_Array(AutomatedReasoningPolicyTestResult).check(
        isMinLength(0),
        isMaxLength(5000),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_73,
          ),
        ),
      ),
    }),
  );

export type ListAutomatedReasoningPolicyTestResultsResponseContent = {
  readonly testResults: ReadonlyArray<AutomatedReasoningPolicyTestResult>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const EvaluationConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        automated: AutomatedEvaluationConfig,
      }).annotate({ title: "automated" }),
      Struct({
        human: HumanEvaluationConfig,
      }).annotate({ title: "human" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationConfig" }),
);

export type EvaluationConfig =
  | {
      readonly automated: AutomatedEvaluationConfig;
    }
  | {
      readonly human: HumanEvaluationConfig;
    };

export const KnowledgeBaseRetrievalConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vectorSearchConfiguration: KnowledgeBaseVectorSearchConfiguration,
    }).annotate({ identifier: "KnowledgeBaseRetrievalConfiguration" }),
  );

export type KnowledgeBaseRetrievalConfiguration = {
  readonly vectorSearchConfiguration: KnowledgeBaseVectorSearchConfiguration;
};

export const AutomatedReasoningPolicyBuildLog =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entries: Schema_Array(AutomatedReasoningPolicyBuildLogEntry),
    }).annotate({ identifier: "AutomatedReasoningPolicyBuildLog" }),
  );

export type AutomatedReasoningPolicyBuildLog = {
  readonly entries: ReadonlyArray<AutomatedReasoningPolicyBuildLogEntry>;
};

export const StartAutomatedReasoningPolicyBuildWorkflowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowType: AutomatedReasoningPolicyBuildWorkflowType,
      clientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      sourceContent: AutomatedReasoningPolicyBuildWorkflowSource,
    }),
  );

export type StartAutomatedReasoningPolicyBuildWorkflowRequest = {
  readonly policyArn: typeof Schema_String.Type;
  readonly buildWorkflowType: AutomatedReasoningPolicyBuildWorkflowType;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly sourceContent: AutomatedReasoningPolicyBuildWorkflowSource;
};

export const RetrieveConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(isMaxCodePoints(10), schemaPattern_91),
    knowledgeBaseRetrievalConfiguration: KnowledgeBaseRetrievalConfiguration,
  }).annotate({ identifier: "RetrieveConfig" }),
);

export type RetrieveConfig = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly knowledgeBaseRetrievalConfiguration: KnowledgeBaseRetrievalConfiguration;
};

export const KnowledgeBaseRetrieveAndGenerateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(
        isMaxCodePoints(10),
        schemaPattern_91,
      ),
      modelArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_107,
      ),
      retrievalConfiguration: optionalKey(
        optionalRestJsonMember(KnowledgeBaseRetrievalConfiguration),
      ),
      generationConfiguration: optionalKey(
        optionalRestJsonMember(GenerationConfiguration),
      ),
      orchestrationConfiguration: optionalKey(
        optionalRestJsonMember(OrchestrationConfiguration),
      ),
    }).annotate({
      identifier: "KnowledgeBaseRetrieveAndGenerateConfiguration",
    }),
  );

export type KnowledgeBaseRetrieveAndGenerateConfiguration = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly modelArn: typeof Schema_String.Type;
  readonly retrievalConfiguration?: KnowledgeBaseRetrievalConfiguration;
  readonly generationConfiguration?: GenerationConfiguration;
  readonly orchestrationConfiguration?: OrchestrationConfiguration;
};

export const AutomatedReasoningPolicyBuildResultAssets =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          policyDefinition: AutomatedReasoningPolicyDefinition,
        }).annotate({ title: "policyDefinition" }),
        Struct({
          qualityReport: AutomatedReasoningPolicyDefinitionQualityReport,
        }).annotate({ title: "qualityReport" }),
        Struct({
          buildLog: AutomatedReasoningPolicyBuildLog,
        }).annotate({ title: "buildLog" }),
        Struct({
          generatedTestCases: AutomatedReasoningPolicyGeneratedTestCases,
        }).annotate({ title: "generatedTestCases" }),
        Struct({
          policyScenarios: AutomatedReasoningPolicyScenarios,
        }).annotate({ title: "policyScenarios" }),
        Struct({
          assetManifest: AutomatedReasoningPolicyBuildResultAssetManifest,
        }).annotate({ title: "assetManifest" }),
        Struct({
          document: AutomatedReasoningPolicySourceDocument,
        }).annotate({ title: "document" }),
        Struct({
          fidelityReport: AutomatedReasoningPolicyFidelityReport,
        }).annotate({ title: "fidelityReport" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AutomatedReasoningPolicyBuildResultAssets" }),
  );

export type AutomatedReasoningPolicyBuildResultAssets =
  | {
      readonly policyDefinition: AutomatedReasoningPolicyDefinition;
    }
  | {
      readonly qualityReport: AutomatedReasoningPolicyDefinitionQualityReport;
    }
  | {
      readonly buildLog: AutomatedReasoningPolicyBuildLog;
    }
  | {
      readonly generatedTestCases: AutomatedReasoningPolicyGeneratedTestCases;
    }
  | {
      readonly policyScenarios: AutomatedReasoningPolicyScenarios;
    }
  | {
      readonly assetManifest: AutomatedReasoningPolicyBuildResultAssetManifest;
    }
  | {
      readonly document: AutomatedReasoningPolicySourceDocument;
    }
  | {
      readonly fidelityReport: AutomatedReasoningPolicyFidelityReport;
    };

export const RetrieveAndGenerateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: RetrieveAndGenerateType,
      knowledgeBaseConfiguration: optionalKey(
        optionalRestJsonMember(KnowledgeBaseRetrieveAndGenerateConfiguration),
      ),
      externalSourcesConfiguration: optionalKey(
        optionalRestJsonMember(ExternalSourcesRetrieveAndGenerateConfiguration),
      ),
    }).annotate({ identifier: "RetrieveAndGenerateConfiguration" }),
  );

export type RetrieveAndGenerateConfiguration = {
  readonly type: RetrieveAndGenerateType;
  readonly knowledgeBaseConfiguration?: KnowledgeBaseRetrieveAndGenerateConfiguration;
  readonly externalSourcesConfiguration?: ExternalSourcesRetrieveAndGenerateConfiguration;
};

export const GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      buildWorkflowId: Schema_String.check(
        isMaxCodePoints(36),
        schemaPattern_9,
      ),
      buildWorkflowAssets: optionalKey(
        optionalRestJsonMember(AutomatedReasoningPolicyBuildResultAssets),
      ),
    }),
  );

export type GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseContent =
  {
    readonly policyArn: typeof Schema_String.Type;
    readonly buildWorkflowId: typeof Schema_String.Type;
    readonly buildWorkflowAssets?: AutomatedReasoningPolicyBuildResultAssets;
  };

export const KnowledgeBaseConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        retrieveConfig: RetrieveConfig,
      }).annotate({ title: "retrieveConfig" }),
      Struct({
        retrieveAndGenerateConfig: RetrieveAndGenerateConfiguration,
      }).annotate({ title: "retrieveAndGenerateConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "KnowledgeBaseConfig" }),
);

export type KnowledgeBaseConfig =
  | {
      readonly retrieveConfig: RetrieveConfig;
    }
  | {
      readonly retrieveAndGenerateConfig: RetrieveAndGenerateConfiguration;
    };

export const RAGConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        knowledgeBaseConfig: KnowledgeBaseConfig,
      }).annotate({ title: "knowledgeBaseConfig" }),
      Struct({
        precomputedRagSourceConfig: EvaluationPrecomputedRagSourceConfig,
      }).annotate({ title: "precomputedRagSourceConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RAGConfig" }),
);

export type RAGConfig =
  | {
      readonly knowledgeBaseConfig: KnowledgeBaseConfig;
    }
  | {
      readonly precomputedRagSourceConfig: EvaluationPrecomputedRagSourceConfig;
    };

export const EvaluationInferenceConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        models: Schema_Array(EvaluationModelConfig).check(
          isMinLength(1),
          isMaxLength(2),
        ),
      }).annotate({ title: "models" }),
      Struct({
        ragConfigs: Schema_Array(RAGConfig).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      }).annotate({ title: "ragConfigs" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationInferenceConfig" }),
);

export type EvaluationInferenceConfig =
  | {
      readonly models: ReadonlyArray<EvaluationModelConfig>;
    }
  | {
      readonly ragConfigs: ReadonlyArray<RAGConfig>;
    };

export const CreateEvaluationJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_27,
    ),
    jobDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
          schemaPattern_28,
        ),
      ),
    ),
    clientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
    roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
    customerEncryptionKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
    jobTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    applicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
    evaluationConfig: EvaluationConfig,
    inferenceConfig: EvaluationInferenceConfig,
    outputDataConfig: EvaluationOutputDataConfig,
  }),
);

export type CreateEvaluationJobRequest = {
  readonly jobName: typeof Schema_String.Type;
  readonly jobDescription?: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyId?: typeof Schema_String.Type;
  readonly jobTags?: ReadonlyArray<Tag>;
  readonly applicationType?: ApplicationType;
  readonly evaluationConfig: EvaluationConfig;
  readonly inferenceConfig: EvaluationInferenceConfig;
  readonly outputDataConfig: EvaluationOutputDataConfig;
};

export const GetEvaluationJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_27,
      ),
      status: EvaluationJobStatus,
      jobArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_29),
      jobDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_28,
          ),
        ),
      ),
      roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_22),
      customerEncryptionKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
      jobType: EvaluationJobType,
      applicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
      evaluationConfig: EvaluationConfig,
      inferenceConfig: EvaluationInferenceConfig,
      outputDataConfig: EvaluationOutputDataConfig,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      failureMessages: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
            isMaxLength(20),
          ),
        ),
      ),
    }),
);

export type GetEvaluationJobResponseContent = {
  readonly jobName: typeof Schema_String.Type;
  readonly status: EvaluationJobStatus;
  readonly jobArn: typeof Schema_String.Type;
  readonly jobDescription?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyId?: typeof Schema_String.Type;
  readonly jobType: EvaluationJobType;
  readonly applicationType?: ApplicationType;
  readonly evaluationConfig: EvaluationConfig;
  readonly inferenceConfig: EvaluationInferenceConfig;
  readonly outputDataConfig: EvaluationOutputDataConfig;
  readonly creationTime: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly failureMessages?: ReadonlyArray<typeof Schema_String.Type>;
};
