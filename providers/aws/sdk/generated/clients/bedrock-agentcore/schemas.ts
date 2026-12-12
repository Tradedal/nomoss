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
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-cn|aws-us-gov):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:memory\\/)?[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^urn:ietf:params:oauth:request_uri:[a-zA-Z0-9-._~]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,256}$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:ab-test\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9][a-zA-Z0-9-_/]*(?::[a-zA-Z0-9-_/]+)*[a-zA-Z0-9-_/]*$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-[a-z0-9-]+):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:payment-manager\\/[a-z0-9]([a-z0-9-]{0,47}[a-z0-9])?-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9a-z][-]?){1,100}-[0-9a-z]{10}$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:capacity-provider\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+#[a-fA-F0-9]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^mem-[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9/*][a-zA-Z0-9-_/*]*(?::[a-zA-Z0-9-_/*]+)*[a-zA-Z0-9-_/*]*$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^payment-instrument-[0-9a-zA-Z-]{15}$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^payment-session-[0-9a-zA-Z-]{15}$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9a-zA-Z_-]{1,48}-[0-9A-Z]{10}$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|ThirdParty\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{1,40}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:recommendation\\/[0-9a-zA-Z_-]{1,48}-[0-9A-Z]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_-]{0,47}$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\w+:(\\/?\\/?)[^\\s]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9-_=]+.[A-Za-z0-9-_=]+.[A-Za-z0-9-_=]+$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:harness\\/[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\*|@?[^/]+(\\/[^/]+)?)$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/)?[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(C|T1)$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:online-evaluation-config\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:evaluator\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$|^arn:aws[a-zA-Z-]*:bedrock-agentcore:::evaluator\\/(Builtin|ThirdParty)\\.[a-zA-Z0-9._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|ThirdParty\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9_]{0,47})$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12}$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-\\.\\/]*$", "u"),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9-_]*$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!memoryStrategyId$|actorId$|sessionId$)[a-z][a-z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^[.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._#/:-]+$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\.)?[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?(\\.[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9._-]+\\/?$", "u"),
  ),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:s3files:[a-z0-9-]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[a-z0-9-]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-\\.]+$", "u")),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\/[a-zA-Z0-9/_\\-\\.~%?=&]+$", "u"),
  ),
);

const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u007E]+$", "u"),
  ),
);

const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/apikeycredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/", "u")),
);

const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/[^#@]+$", "u")),
);

const schemaPattern_69 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([^*?\\[\\]]|\\*)+$", "u")),
);

const schemaPattern_70 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_71 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:configuration-bundle\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_72 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_73 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.-]*[a-z0-9]$", "u")),
);

const schemaPattern_74 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?(\\.[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_75 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z-]+)?:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_76 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-\\.]+$", "u")),
);

const schemaPattern_77 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):browser(-custom)?\\/(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_78 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):code-interpreter(-custom)?\\/(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_79 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_80 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")),
);

const schemaPattern_81 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,255}$", "u")),
);

const schemaPattern_82 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_83 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([^:]*):([^:]*):([^:]*):([0-9]{12})?:(.+)$",
      "u",
    ),
  ),
);

export const ServiceException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export const UnauthorizedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type UnauthorizedException = {
  readonly message?: typeof Schema_String.Type;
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
    Schema_Struct({
      message: Schema_String,
      subscriptionUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      productName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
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
  Schema_Struct({
    abTestId: Schema_String.check(schemaPattern_8),
  }),
);

export type DeleteABTestRequest = {
  readonly abTestId: typeof Schema_String.Type;
};

export const DeleteBatchEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_8),
    }),
);

export type DeleteBatchEvaluationRequest = {
  readonly batchEvaluationId: typeof Schema_String.Type;
};

export const DeleteCapacityProviderSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capacityProviderId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_14,
      ),
      sessionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_11,
      ),
    }),
  );

export type DeleteCapacityProviderSessionRequest = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const DeleteEventInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    eventId: Schema_String.check(schemaPattern_16),
    actorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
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
  Schema_Struct({
    eventId: Schema_String.check(schemaPattern_16),
  }),
);

export type DeleteEventResponseContent = {
  readonly eventId: typeof Schema_String.Type;
};

export const DeleteMemoryRecordInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    memoryRecordId: Schema_String.check(
      Schema_isMinCodePoints(40),
      Schema_isMaxCodePoints(50),
      schemaPattern_17,
    ),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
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
    Schema_Struct({
      memoryRecordId: Schema_String.check(
        Schema_isMinCodePoints(40),
        Schema_isMaxCodePoints(50),
        schemaPattern_17,
      ),
    }),
  );

export type DeleteMemoryRecordResponseContent = {
  readonly memoryRecordId: typeof Schema_String.Type;
};

export const DeletePaymentInstrumentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(120)),
        ),
      ),
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_13,
      ),
      paymentInstrumentId: Schema_String.check(
        Schema_isMinCodePoints(34),
        Schema_isMaxCodePoints(34),
        schemaPattern_19,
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
    Schema_Struct({
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(120)),
        ),
      ),
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      paymentSessionId: Schema_String.check(
        Schema_isMinCodePoints(31),
        Schema_isMaxCodePoints(31),
        schemaPattern_20,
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
    Schema_Struct({
      recommendationId: Schema_String.check(schemaPattern_21),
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
  Schema_Struct({
    runtimeSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    agentRuntimeArn: Schema_String,
    qualifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetAgentCardRequest = {
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly qualifier?: typeof Schema_String.Type;
};

export const GetAgentCardResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runtimeSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    agentCard: Schema_Json.annotate({ expected: "JSON value" }),
    statusCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetAgentCardResponse = {
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly agentCard: typeof Schema_Json.Type;
  readonly statusCode?: typeof Schema_Number.Type;
};

export const GetBatchEvaluationRequest = DeleteBatchEvaluationRequest;

export type GetBatchEvaluationRequest = {
  readonly batchEvaluationId: typeof Schema_String.Type;
};

export const GetBrowserSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_24),
  }),
);

export type GetBrowserSessionRequest = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const GetCodeInterpreterSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
    }),
  );

export type GetCodeInterpreterSessionRequest = {
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const GetEventInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    actorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
    ),
    eventId: Schema_String.check(schemaPattern_16),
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
    Schema_Struct({
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(120)),
        ),
      ),
      agentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256)),
        ),
      ),
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      paymentConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(211),
            schemaPattern_13,
          ),
        ),
      ),
      paymentInstrumentId: Schema_String.check(
        Schema_isMinCodePoints(34),
        Schema_isMaxCodePoints(34),
        schemaPattern_19,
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

export const GetPaymentSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(120))),
    ),
    agentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(256))),
    ),
    paymentManagerArn: Schema_String.check(
      Schema_isMinCodePoints(66),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    paymentSessionId: Schema_String.check(
      Schema_isMinCodePoints(31),
      Schema_isMaxCodePoints(31),
      schemaPattern_20,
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
  Schema_Struct({
    workloadIdentityToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(131072),
    ),
    resourceCredentialProviderName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_27,
    ),
  }),
);

export type GetResourceApiKeyRequest = {
  readonly workloadIdentityToken: typeof Schema_String.Type;
  readonly resourceCredentialProviderName: typeof Schema_String.Type;
};

export const GetResourceApiKeyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      apiKey: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(65536),
      ),
    }),
  );

export type GetResourceApiKeyResponseContent = {
  readonly apiKey: typeof Schema_String.Type;
};

export const GetWorkloadAccessTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workloadName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_29,
      ),
    }),
);

export type GetWorkloadAccessTokenRequest = {
  readonly workloadName: typeof Schema_String.Type;
};

export const GetWorkloadAccessTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadAccessToken: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(131072),
      ),
    }),
  );

export type GetWorkloadAccessTokenResponseContent = {
  readonly workloadAccessToken: typeof Schema_String.Type;
};

export const GetWorkloadAccessTokenForJWTRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_29,
      ),
      userToken: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(131072),
        schemaPattern_30,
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
    Schema_Struct({
      workloadName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_29,
      ),
      userId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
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
  Schema_Struct({
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
  }),
);

export type IngestDataResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
};

export const InvokeAgentRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    accept: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    mcpSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    runtimeSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    mcpProtocolVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    mcpMethod: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    mcpName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    runtimeUserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    traceParent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    traceState: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    baggage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    agentRuntimeArn: Schema_String,
    qualifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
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
  Schema_Struct({
    runtimeSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    sessionEndpointUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    mcpSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    mcpProtocolVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    traceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    traceParent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    traceState: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    baggage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: Schema_String,
    response: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    statusCode: Schema_optionalKey(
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

export const ListABTestsRequest = /* @__PURE__ */ initializeSchema(() =>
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

export type ListABTestsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListActorsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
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

export const ListPaymentInstrumentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(120)),
        ),
      ),
      agentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256)),
        ),
      ),
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      paymentConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(211),
            schemaPattern_13,
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_34,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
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
  Schema_Struct({
    userId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(120))),
    ),
    agentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(256))),
    ),
    paymentManagerArn: Schema_String.check(
      Schema_isMinCodePoints(66),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_34,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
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
    Schema_Struct({
      traceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      traceParent: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      profileIdentifier: Schema_String.check(schemaPattern_14),
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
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
    Schema_Struct({
      profileIdentifier: Schema_String.check(schemaPattern_14),
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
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
    Schema_Struct({
      searchQuery: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      registryIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_36,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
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
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }),
);

export type SearchRegistryRecordsRequest = {
  readonly searchQuery: typeof Schema_String.Type;
  readonly registryIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filters?: typeof Schema_Json.Type;
};

export const StartCodeInterpreterSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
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
    Schema_Struct({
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
  Schema_Struct({
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    traceParent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_24),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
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
    Schema_Struct({
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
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
    Schema_Struct({
      traceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      traceParent: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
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
    Schema_Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StopCodeInterpreterSessionResponseContent = {
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const StopRuntimeSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runtimeSessionId: Schema_String.check(
      Schema_isMinCodePoints(33),
      Schema_isMaxCodePoints(256),
    ),
    agentRuntimeArn: Schema_String,
    qualifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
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
  Schema_Struct({
    runtimeSessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    statusCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type StopRuntimeSessionResponse = {
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly statusCode?: typeof Schema_Number.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "AccessDeniedException" }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "ResourceNotFoundException" }),
);

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }).annotate({ identifier: "ServiceQuotaExceededException" }),
);

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const MemoryRecordDeleteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryRecordId: Schema_String.check(
      Schema_isMinCodePoints(40),
      Schema_isMaxCodePoints(50),
      schemaPattern_17,
    ),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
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
  Schema_Union(
    [
      Schema_Struct({
        userToken: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(131072),
          schemaPattern_30,
        ),
      }).annotate({ title: "userToken" }),
      Schema_Struct({
        userId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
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

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "InternalServerException" }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "ThrottlingException" }),
);

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const GatewayFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetPaths: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_40,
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
        schemaPattern_40,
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

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "ConflictException" }),
);

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const Branch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rootEventId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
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

export const BatchEvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchEvaluationStatus" }),
);

export type BatchEvaluationStatus = typeof Schema_String.Type;

export const CapacityProviderSessionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CapacityProviderSessionStatus" }),
);

export type CapacityProviderSessionStatus = typeof Schema_String.Type;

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
  Schema_Union(
    [
      Schema_Struct({
        sessionSpans: Schema_Array(
          Schema_Json.annotate({ expected: "JSON value" }),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1), Schema_isMaxLength(20000)),
      }).annotate({ title: "sessionSpans" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationInput" }),
);

export type EvaluationInput = {
  readonly sessionSpans: ReadonlyArray<typeof Schema_Json.Type>;
};

export const EvaluationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        spanIds: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(16),
            Schema_isMaxCodePoints(16),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({ title: "spanIds" }),
      Schema_Struct({
        traceIds: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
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
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "RuntimeClientError" }),
);

export type RuntimeClientError = {
  readonly message?: typeof Schema_String.Type;
};

export const Evaluator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    evaluatorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(111),
      schemaPattern_22,
    ),
  }).annotate({ identifier: "Evaluator" }),
);

export type Evaluator = {
  readonly evaluatorId: typeof Schema_String.Type;
};

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    insightId: Schema_String.check(schemaPattern_43),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = {
  readonly insightId: typeof Schema_String.Type;
};

export const ViewPort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    width: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(320).annotate({
        expected: "a value greater than or equal to 320",
      }),
      Schema_isLessThanOrEqualTo(3840).annotate({
        expected: "a value less than or equal to 3840",
      }),
    ),
    height: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(240).annotate({
        expected: "a value greater than or equal to 240",
      }),
      Schema_isLessThanOrEqualTo(2160).annotate({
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
    Schema_Struct({
      profileIdentifier: Schema_String.check(schemaPattern_14),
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
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_44,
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
    Schema_Struct({
      command: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(65536),
      ),
      timeout: Schema_optionalKey(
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

export const ActorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "ActorSummary" }),
);

export type ActorSummary = {
  readonly actorId: typeof Schema_String.Type;
};

export const PaymentSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    paymentSessionId: Schema_String.check(
      Schema_isMinCodePoints(31),
      Schema_isMaxCodePoints(31),
      schemaPattern_20,
    ),
    paymentManagerArn: Schema_String.check(
      Schema_isMinCodePoints(66),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    userId: Schema_String.check(Schema_isMaxCodePoints(120)),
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
  Schema_Struct({
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    actorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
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
  Schema_Struct({
    jobId: Schema_String,
  }).annotate({ identifier: "ExtractionJob" }),
);

export type ExtractionJob = {
  readonly jobId: typeof Schema_String.Type;
};

export const HarnessContentBlockStopEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contentBlockIndex: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "HarnessContentBlockStopEvent" }),
);

export type HarnessContentBlockStopEvent = {
  readonly contentBlockIndex: typeof Schema_Number.Type;
};

export const MemoryContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16000),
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

export const PerVariantOnlineEvaluationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2),
        schemaPattern_38,
      ),
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_39),
    }).annotate({ identifier: "PerVariantOnlineEvaluationConfig" }),
  );

export type PerVariantOnlineEvaluationConfig = {
  readonly name: typeof Schema_String.Type;
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
};

export const MemoryJsonData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_Json.annotate({
      expected: "JSON value",
      format: "password",
    }),
  }).annotate({ identifier: "MemoryJsonData", format: "password" }),
);

export type MemoryJsonData = {
  readonly content: typeof Schema_Json.Type;
};

export const MetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        stringValue: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_40,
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
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_51,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_52,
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

export const EvaluationContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100000),
        ),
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
    Schema_Struct({
      toolNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ).check(Schema_isMaxLength(1000)),
        ),
      ),
    }).annotate({ identifier: "EvaluationExpectedTrajectory" }),
);

export type EvaluationExpectedTrajectory = {
  readonly toolNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TokenUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    outputTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalTokens: Schema_optionalKey(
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
  Schema_Struct({
    logGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(schemaPattern_54),
      ),
    ),
    logStreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(schemaPattern_55),
      ),
    ),
    metricsNamespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_56,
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
  readonly logStreamName?: typeof Schema_String.Type;
  readonly metricsNamespace?: typeof Schema_String.Type;
  readonly resultDestination?: ResultDestination;
};

export const InsightType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightType" }),
);

export type InsightType = typeof Schema_String.Type;

export const BrowserEnterprisePolicyType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BrowserEnterprisePolicyType" }),
);

export type BrowserEnterprisePolicyType = typeof Schema_String.Type;

export const LiveViewStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
  }).annotate({ identifier: "LiveViewStream" }),
);

export type LiveViewStream = {
  readonly streamEndpoint?: typeof Schema_String.Type;
};

export const ProxyBypass = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainPatterns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(253),
            schemaPattern_57,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "ProxyBypass" }),
);

export type ProxyBypass = {
  readonly domainPatterns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const S3FilesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPointArn: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_58,
    ),
    mountPath: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(200),
      schemaPattern_59,
    ),
    fileSystemArn: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_60,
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
      schemaPattern_61,
    ),
    mountPath: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(200),
      schemaPattern_59,
    ),
    fileSystemArn: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_62,
    ),
  }).annotate({ identifier: "EfsConfiguration" }),
);

export type EfsConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
  readonly fileSystemArn: typeof Schema_String.Type;
};

export const CryptoWalletNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CryptoWalletNetwork" }),
);

export type CryptoWalletNetwork = typeof Schema_String.Type;

export const StripePrivyTokenRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestHost: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_63,
          ),
        ),
      ),
      requestPath: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_64,
      ),
      requestBody: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(16384),
        schemaPattern_65,
      ),
      includeAuthorizationSignature: Schema_optionalKey(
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

export const CoinbaseCdpTokenResponseOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bearerToken: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
      ),
      walletAuthToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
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
    Schema_Struct({
      authorizationSignature: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
      requestExpiry: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      appId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_27,
      ),
      basicAuthToken: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
      ),
    }).annotate({ identifier: "StripePrivyTokenResponseOutput" }),
);

export type StripePrivyTokenResponseOutput = {
  readonly authorizationSignature?: typeof Schema_String.Type;
  readonly requestExpiry?: typeof Schema_Number.Type;
  readonly appId: typeof Schema_String.Type;
  readonly basicAuthToken: typeof Schema_String.Type;
};

export const MouseMoveArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    x: Schema_Number.check(Schema_isFinite()),
    y: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "MouseMoveArguments" }),
);

export type MouseMoveArguments = {
  readonly x: typeof Schema_Number.Type;
  readonly y: typeof Schema_Number.Type;
};

export const MouseScrollArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    x: Schema_Number.check(Schema_isFinite()),
    y: Schema_Number.check(Schema_isFinite()),
    deltaX: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1000).annotate({
            expected: "a value greater than or equal to -1000",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    deltaY: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-1000).annotate({
            expected: "a value greater than or equal to -1000",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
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
  Schema_Struct({
    text: Schema_String.check(Schema_isMaxCodePoints(10000)),
  }).annotate({ identifier: "KeyTypeArguments" }),
);

export type KeyTypeArguments = {
  readonly text: typeof Schema_String.Type;
};

export const KeyPressArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String,
    presses: Schema_optionalKey(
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
  }).annotate({ identifier: "KeyPressArguments" }),
);

export type KeyPressArguments = {
  readonly key: typeof Schema_String.Type;
  readonly presses?: typeof Schema_Number.Type;
};

export const KeyShortcutArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keys: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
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
  Schema_Struct({
    path: Schema_String.check(Schema_isMaxCodePoints(100000000)),
    text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100000000)),
      ),
    ),
    blob: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100000000)),
      ),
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
  Schema_Struct({
    modelId: Schema_String,
    apiKeyArn: Schema_String.check(schemaPattern_66),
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
      optionalRestJsonMember(Schema_String.check(schemaPattern_66)),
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
      schemaPattern_67,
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
              schemaPattern_69,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "HarnessSkillAwsSkillsSource" }),
);

export type HarnessSkillAwsSkillsSource = {
  readonly paths?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BranchFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    includeParentBranches: Schema_optionalKey(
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
  Schema_Union(
    [
      Schema_Struct({
        metadataKey: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_40,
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
  Schema_Struct({
    version: Schema_String,
    payload: Schema_Json.annotate({
      expected: "JSON value",
      format: "password",
    }),
    permit2AllowanceLimit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(78),
          schemaPattern_70,
        ),
      ),
    ),
  }).annotate({ identifier: "CryptoX402PaymentInput" }),
);

export type CryptoX402PaymentInput = {
  readonly version: typeof Schema_String.Type;
  readonly payload: typeof Schema_Json.Type;
  readonly permit2AllowanceLimit?: typeof Schema_String.Type;
};

export const MppPaymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_70,
    ),
    wwwAuthenticateHeaders: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(16384)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    buyerPaysGasFees: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "MppPaymentInput" }),
);

export type MppPaymentInput = {
  readonly version: typeof Schema_String.Type;
  readonly wwwAuthenticateHeaders: ReadonlyArray<typeof Schema_String.Type>;
  readonly buyerPaysGasFees?: typeof Schema_Boolean.Type;
};

export const CryptoX402PaymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String,
    payload: Schema_Json.annotate({
      expected: "JSON value",
      format: "password",
    }),
  }).annotate({ identifier: "CryptoX402PaymentOutput" }),
);

export type CryptoX402PaymentOutput = {
  readonly version: typeof Schema_String.Type;
  readonly payload: typeof Schema_Json.Type;
};

export const MppPaymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_70,
    ),
    selectedPaymentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    paymentCredential: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32768),
    ),
  }).annotate({ identifier: "MppPaymentOutput" }),
);

export type MppPaymentOutput = {
  readonly version: typeof Schema_String.Type;
  readonly selectedPaymentId: typeof Schema_String.Type;
  readonly paymentCredential: typeof Schema_String.Type;
};

export const DescriptorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DescriptorType" }),
);

export type DescriptorType = typeof Schema_String.Type;

export const RegistryRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryRecordStatus" }),
);

export type RegistryRecordStatus = typeof Schema_String.Type;

export const ContentStartEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ContentStartEvent" }),
);

export type ContentStartEvent = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const ContentDeltaEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stdout: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stderr: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    inputTokens: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    outputTokens: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    totalTokens: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    cacheReadInputTokens: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    cacheWriteInputTokens: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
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
  Schema_Struct({
    latencyMs: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "HarnessStreamMetrics" }),
);

export type HarnessStreamMetrics = {
  readonly latencyMs: typeof Schema_Number.Type;
};

export const MemoryRecordMetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        stringValue: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_40,
        ),
      }).annotate({ title: "stringValue" }),
      Schema_Struct({
        stringListValue: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_40,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      }).annotate({ title: "stringListValue" }),
      Schema_Struct({
        numberValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "numberValue" }),
      Schema_Struct({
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
  Schema_Struct({
    bundleArn: Schema_String.check(schemaPattern_71),
    bundleVersion: Schema_String.check(schemaPattern_72),
  }).annotate({ identifier: "ConfigurationBundleRef" }),
);

export type ConfigurationBundleRef = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleVersion: typeof Schema_String.Type;
};

export const TargetRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }).annotate({ identifier: "TargetRef" }),
);

export type TargetRef = {
  readonly name: typeof Schema_String.Type;
};

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100000),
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
  Schema_Struct({
    sessionId: Schema_String,
    traceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    spanId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SpanContext" }),
);

export type SpanContext = {
  readonly sessionId: typeof Schema_String.Type;
  readonly traceId?: typeof Schema_String.Type;
  readonly spanId?: typeof Schema_String.Type;
};

export const ControlStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export const SessionFilterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SessionFilterConfig" }),
);

export type SessionFilterConfig = {
  readonly startTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
};

export const ResultDestination: Schema_Codec<ResultDestination> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ResultDestination" }),
  );

export type ResultDestination = typeof Schema_String.Type;

export const EvaluatorStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    averageScore: Schema_optionalKey(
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
  Schema_Struct({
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
    Schema_Struct({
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

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_73,
    ),
    prefix: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    versionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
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

export const AutomationStreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutomationStreamStatus" }),
);

export type AutomationStreamStatus = typeof Schema_String.Type;

export const SecretsManagerLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretArn: Schema_String.check(schemaPattern_75),
  }).annotate({ identifier: "SecretsManagerLocation" }),
);

export type SecretsManagerLocation = {
  readonly secretArn: typeof Schema_String.Type;
};

export const RecommendationResultConfigurationBundle =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_71),
      versionId: Schema_String,
    }).annotate({ identifier: "RecommendationResultConfigurationBundle" }),
  );

export type RecommendationResultConfigurationBundle = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
};

export const ToolDescriptionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toolName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_76,
    ),
    recommendedToolDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20000),
        ),
      ),
    ),
    explanation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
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
    Schema_Struct({
      browserArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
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
        optionalRestJsonMember(Schema_String.check(schemaPattern_78)),
      ),
    }).annotate({ identifier: "HarnessAgentCoreCodeInterpreterConfig" }),
  );

export type HarnessAgentCoreCodeInterpreterConfig = {
  readonly codeInterpreterArn?: typeof Schema_String.Type;
};

export const HarnessSkillGitAuth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    credentialArn: Schema_String.check(schemaPattern_66),
    username: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessSkillGitAuth" }),
);

export type HarnessSkillGitAuth = {
  readonly credentialArn: typeof Schema_String.Type;
  readonly username?: typeof Schema_String.Type;
};

export const LeftExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        metadataKey: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_40,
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
  Schema_Struct({
    eventId: Schema_String,
    messageIndex: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "MessageMetadata" }),
);

export type MessageMetadata = {
  readonly eventId: typeof Schema_String.Type;
  readonly messageIndex: typeof Schema_Number.Type;
};

export const CustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inlineContent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(409600),
        ),
      ),
    ),
  }).annotate({ identifier: "CustomDescriptor" }),
);

export type CustomDescriptor = {
  readonly inlineContent?: typeof Schema_String.Type;
};

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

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
  Schema_Struct({
    input: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
    ),
  }).annotate({ identifier: "HarnessToolUseBlockDelta" }),
);

export type HarnessToolUseBlockDelta = {
  readonly input: typeof Schema_String.Type;
};

export const HarnessToolResultBlockDelta = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          text: Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
          ),
        }).annotate({ title: "text" }),
        Schema_Struct({
          json: Schema_Json.annotate({
            expected: "JSON value",
            format: "password",
          }),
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
      readonly json: typeof Schema_Json.Type;
    };

export const HarnessReasoningContentBlockDelta =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          text: Schema_String,
        }).annotate({ title: "text" }),
        Schema_Struct({
          redactedContent: Schema_String.check(
            Schema_isMaxCodePoints(100000000),
          ),
        }).annotate({ title: "redactedContent" }),
        Schema_Struct({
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
    Schema_Struct({
      metadata: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
      ),
    }).annotate({ identifier: "HarnessToolResultMetadataBlockDelta" }),
  );

export type HarnessToolResultMetadataBlockDelta = {
  readonly metadata: typeof Schema_String.Type;
};

export const LinkedAccountEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    emailAddress: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(254),
      schemaPattern_79,
    ),
  }).annotate({ identifier: "LinkedAccountEmail", format: "password" }),
);

export type LinkedAccountEmail = {
  readonly emailAddress: typeof Schema_String.Type;
};

export const LinkedAccountSms = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    phoneNumber: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(16),
      schemaPattern_80,
    ),
  }).annotate({ identifier: "LinkedAccountSms", format: "password" }),
);

export type LinkedAccountSms = {
  readonly phoneNumber: typeof Schema_String.Type;
};

export const LinkedAccountDeveloperJwt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kid: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_81,
    ),
    sub: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "LinkedAccountDeveloperJwt" }),
);

export type LinkedAccountDeveloperJwt = {
  readonly kid: typeof Schema_String.Type;
  readonly sub: typeof Schema_String.Type;
};

export const ConfidenceInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lower: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    upper: Schema_optionalKey(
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
  Schema_Struct({
    sessionId: Schema_String,
    traceIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(32),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
  }).annotate({ identifier: "SessionTraceIds" }),
);

export type SessionTraceIds = {
  readonly sessionId: typeof Schema_String.Type;
  readonly traceIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const FindingTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingTargetType" }),
);

export type FindingTargetType = typeof Schema_String.Type;

export const SystemPromptConfigurationBundle = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_71),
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
  Schema_Struct({
    batchEvaluationArn: Schema_String,
  }).annotate({ identifier: "BatchEvaluationTraceConfig" }),
);

export type BatchEvaluationTraceConfig = {
  readonly batchEvaluationArn: typeof Schema_String.Type;
};

export const OnlineEvaluationTraceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_39),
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
    Schema_Struct({
      evaluatorArn: Schema_String.check(schemaPattern_41),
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
    Schema_Union(
      [
        Schema_Struct({
          text: Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
          ),
        }).annotate({ title: "text" }),
        Schema_Struct({
          json: Schema_Json.annotate({
            expected: "JSON value",
            format: "password",
          }),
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
      readonly json: typeof Schema_Json.Type;
    };

export const HarnessToolUseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessToolUseStatus" }),
);

export type HarnessToolUseStatus = typeof Schema_String.Type;

export const HarnessReasoningTextBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String,
    signature: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessReasoningTextBlock", format: "password" }),
);

export type HarnessReasoningTextBlock = {
  readonly text: typeof Schema_String.Type;
  readonly signature?: typeof Schema_String.Type;
};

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
          Schema_isMaxCodePoints(409600),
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
          Schema_isMaxCodePoints(409600),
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
          Schema_isMaxCodePoints(409600),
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
          Schema_isMaxCodePoints(409600),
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
          Schema_isMaxCodePoints(409600),
        ),
      ),
    ),
  }).annotate({ identifier: "SkillDefinition" }),
);

export type SkillDefinition = {
  readonly schemaVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const ResourceContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceContentType" }),
);

export type ResourceContentType = typeof Schema_String.Type;

export const OAuth2Authentication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sub: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    emailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(254),
          schemaPattern_79,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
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
  Schema_Struct({
    secretArn: Schema_String.check(schemaPattern_75),
  }).annotate({ identifier: "BasicAuth" }),
);

export type BasicAuth = {
  readonly secretArn: typeof Schema_String.Type;
};

export const ConfigurationBundleToolEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      toolName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_76,
      ),
      toolDescriptionJsonPath: Schema_String,
    }).annotate({ identifier: "ConfigurationBundleToolEntry" }),
);

export type ConfigurationBundleToolEntry = {
  readonly toolName: typeof Schema_String.Type;
  readonly toolDescriptionJsonPath: typeof Schema_String.Type;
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

export const ToolDescriptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20000),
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

export const GroundTruthTurnInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        prompt: Schema_String.check(Schema_isMaxCodePoints(4000)),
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
  Schema_Union(
    [
      Schema_Struct({
        stringValue: Schema_String.check(Schema_isMaxCodePoints(1024)),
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

export const InsightsFailureCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightsFailureCategory" }),
);

export type InsightsFailureCategory = typeof Schema_String.Type;

export const BatchDeleteMemoryRecordsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
      records: Schema_Array(MemoryRecordDeleteInput).check(
        Schema_isMaxLength(100),
      ),
    }),
);

export type BatchDeleteMemoryRecordsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly records: ReadonlyArray<MemoryRecordDeleteInput>;
};

export const CompleteResourceTokenAuthRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userIdentifier: UserIdentifier,
      sessionUri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
    }),
  );

export type CompleteResourceTokenAuthRequest = {
  readonly userIdentifier: UserIdentifier;
  readonly sessionUri: typeof Schema_String.Type;
};

export const DeleteABTestResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      abTestId: Schema_String.check(schemaPattern_8),
      abTestArn: Schema_String.check(schemaPattern_9),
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
    Schema_Struct({
      abTestId: Schema_String.check(schemaPattern_8),
      abTestArn: Schema_String.check(schemaPattern_9),
      name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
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
    Schema_Struct({
      abTestId: Schema_String.check(schemaPattern_8),
      abTestArn: Schema_String.check(schemaPattern_9),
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
  Schema_Struct({
    abTestId: Schema_String.check(schemaPattern_8),
    abTestArn: Schema_String.check(schemaPattern_9),
    name: Schema_String.check(schemaPattern_4),
    status: ABTestStatus,
    executionStatus: ABTestExecutionStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    gatewayArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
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
    Schema_Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_8),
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
    Schema_Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_8),
      batchEvaluationArn: Schema_String,
      status: BatchEvaluationStatus,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(200)),
        ),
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
    Schema_Struct({
      capacityProviderArn: Schema_String.check(schemaPattern_15),
      sessionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_11,
      ),
      status: CapacityProviderSessionStatus,
    }),
  );

export type DeleteCapacityProviderSessionResponseContent = {
  readonly capacityProviderArn: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly status: CapacityProviderSessionStatus;
};

export const DeletePaymentInstrumentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: PaymentInstrumentStatus,
    }),
  );

export type DeletePaymentInstrumentResponseContent = {
  readonly status: PaymentInstrumentStatus;
};

export const PaymentInstrumentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    paymentInstrumentId: Schema_String.check(
      Schema_isMinCodePoints(34),
      Schema_isMaxCodePoints(34),
      schemaPattern_19,
    ),
    paymentManagerArn: Schema_String.check(
      Schema_isMinCodePoints(66),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    paymentConnectorId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(211),
      schemaPattern_13,
    ),
    userId: Schema_String.check(Schema_isMaxCodePoints(120)),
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
    Schema_Struct({
      status: PaymentSessionStatus,
    }),
  );

export type DeletePaymentSessionResponseContent = {
  readonly status: PaymentSessionStatus;
};

export const DeleteRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationId: Schema_String.check(schemaPattern_21),
      status: RecommendationStatus,
    }),
  );

export type DeleteRecommendationResponseContent = {
  readonly recommendationId: typeof Schema_String.Type;
  readonly status: RecommendationStatus;
};

export const ListRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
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
          schemaPattern_34,
        ),
      ),
    ),
    statusFilter: Schema_optionalKey(
      optionalRestJsonMember(RecommendationStatus),
    ),
  }),
);

export type ListRecommendationsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly statusFilter?: RecommendationStatus;
};

export const ListBrowserSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserIdentifier: Schema_String,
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
          schemaPattern_34,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(BrowserSessionStatus)),
  }),
);

export type ListBrowserSessionsRequest = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: BrowserSessionStatus;
};

export const BrowserSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_24),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    status: BrowserSessionStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_optionalKey(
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
    Schema_Struct({
      codeInterpreterIdentifier: Schema_String,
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
            schemaPattern_34,
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(CodeInterpreterSessionStatus),
      ),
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
    Schema_Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      status: CodeInterpreterSessionStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_optionalKey(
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

export const GetPaymentInstrumentBalanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(120)),
        ),
      ),
      agentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256)),
        ),
      ),
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_13,
      ),
      paymentInstrumentId: Schema_String.check(
        Schema_isMinCodePoints(34),
        Schema_isMaxCodePoints(34),
        schemaPattern_19,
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
  Schema_Struct({
    recommendationId: Schema_String.check(schemaPattern_21),
    recommendationArn: Schema_String.check(schemaPattern_25),
    name: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_26),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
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
    Schema_Struct({
      workloadIdentityToken: Schema_String.annotate({
        format: "password",
      }).check(Schema_isMinLength(1), Schema_isMaxCodePoints(131072)),
      resourceCredentialProviderName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_27,
      ),
      scopes: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
      oauth2Flow: Oauth2FlowType,
      sessionUri: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      resourceOauth2ReturnUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_28,
          ),
        ),
      ),
      forceAuthentication: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      customParameters: Schema_optionalKey(
        optionalRestJsonMember(CustomRequestParametersType),
      ),
      customState: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      resources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
      ),
      audiences: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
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
    Schema_Struct({
      authorizationUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
          ),
        ),
      ),
      accessToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(131072),
          ),
        ),
      ),
      sessionUri: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      sessionStatus: Schema_optionalKey(optionalRestJsonMember(SessionStatus)),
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
    Schema_Struct({
      contentType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      accept: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      runtimeSessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      traceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      traceParent: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      traceState: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      baggage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
      agentRuntimeArn: Schema_String,
      qualifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      accountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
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

export const ListActorsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actorSummaries: Schema_Array(ActorSummary),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListActorsResponseContent = {
  readonly actorSummaries: ReadonlyArray<ActorSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentSessions: Schema_Array(PaymentSessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_34,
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
    Schema_Struct({
      sessionSummaries: Schema_Array(SessionSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSessionsResponseContent = {
  readonly sessionSummaries: ReadonlyArray<SessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartMemoryExtractionJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
      extractionJob: ExtractionJob,
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartMemoryExtractionJobInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly extractionJob: ExtractionJob;
  readonly clientToken?: typeof Schema_String.Type;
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

export const MemoryRecordOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryRecordId: Schema_String.check(
      Schema_isMinCodePoints(40),
      Schema_isMaxCodePoints(50),
      schemaPattern_17,
    ),
    status: MemoryRecordStatus,
    requestIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(80),
          schemaPattern_37,
        ),
      ),
    ),
    errorCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MemoryRecordOutput" }),
);

export type MemoryRecordOutput = {
  readonly memoryRecordId: typeof Schema_String.Type;
  readonly status: MemoryRecordStatus;
  readonly requestIdentifier?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_Number.Type;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }).annotate({ identifier: "ValidationException" }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const ABTestEvaluationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        onlineEvaluationConfigArn: Schema_String.check(schemaPattern_39),
      }).annotate({ title: "onlineEvaluationConfigArn" }),
      Schema_Struct({
        perVariantOnlineEvaluationConfig: Schema_Array(
          PerVariantOnlineEvaluationConfig,
        ).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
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
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(15).annotate({
      expected: "a value with at most 15 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_40,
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
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Struct({
    namespaceVariables: Schema_optionalKey(
      optionalRestJsonMember(NamespaceVariablesMap),
    ),
  }).annotate({ identifier: "ExtractionConfig" }),
);

export type ExtractionConfig = {
  readonly namespaceVariables?: NamespaceVariablesMap;
};

export const OutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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

export const TokenBalance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export const PaymentTokenResponseOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        coinbaseCdpTokenResponse: CoinbaseCdpTokenResponseOutput,
      }).annotate({ title: "coinbaseCdpTokenResponse" }),
      Schema_Struct({
        stripePrivyTokenResponse: StripePrivyTokenResponseOutput,
      }).annotate({ title: "stripePrivyTokenResponse" }),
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
    };

export const ToolArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100000000)),
      ),
    ),
    language: Schema_optionalKey(optionalRestJsonMember(ProgrammingLanguage)),
    clearContext: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    command: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100000000)),
      ),
    ),
    path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100000000)),
      ),
    ),
    paths: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(100000000))),
      ),
    ),
    content: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InputContentBlock)),
    ),
    directoryPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100000000)),
      ),
    ),
    taskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100000000)),
      ),
    ),
    runtime: Schema_optionalKey(optionalRestJsonMember(LanguageRuntime)),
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
  Schema_Struct({
    role: HarnessConversationRole,
  }).annotate({ identifier: "HarnessMessageStartEvent" }),
);

export type HarnessMessageStartEvent = {
  readonly role: HarnessConversationRole;
};

export const ExtractionJobFilterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    strategyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    actorId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(ExtractionJobStatus)),
  }).annotate({ identifier: "ExtractionJobFilterInput" }),
);

export type ExtractionJobFilterInput = {
  readonly strategyId?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly actorId?: typeof Schema_String.Type;
  readonly status?: ExtractionJobStatus;
};

export const SessionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventFilter: Schema_optionalKey(
      optionalRestJsonMember(EventFilterCondition),
    ),
  }).annotate({ identifier: "SessionFilter" }),
);

export type SessionFilter = {
  readonly eventFilter?: EventFilterCondition;
};

export const PaymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cryptoX402: CryptoX402PaymentInput,
      }).annotate({ title: "cryptoX402" }),
      Schema_Struct({
        mpp: MppPaymentInput,
      }).annotate({ title: "mpp" }),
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
    };

export const PaymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cryptoX402: CryptoX402PaymentOutput,
      }).annotate({ title: "cryptoX402" }),
      Schema_Struct({
        mpp: MppPaymentOutput,
      }).annotate({ title: "mpp" }),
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
    };

export const HarnessHookEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hookEventId: Schema_String.check(schemaPattern_50),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_37,
    ),
    type: HarnessHookEventType,
    decision: Schema_optionalKey(optionalRestJsonMember(HarnessHookDecision)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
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
  Schema_Struct({
    stopReason: HarnessStopReason,
  }).annotate({ identifier: "HarnessMessageStopEvent" }),
);

export type HarnessMessageStopEvent = {
  readonly stopReason: HarnessStopReason;
};

export const HarnessMetadataEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_40,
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
    Schema_Union(
      [
        Schema_Struct({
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
  Schema_Struct({
    configurationBundle: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationBundleRef),
    ),
    target: Schema_optionalKey(optionalRestJsonMember(TargetRef)),
  }).annotate({ identifier: "VariantConfiguration" }),
);

export type VariantConfiguration = {
  readonly configurationBundle?: ConfigurationBundleRef;
  readonly target?: TargetRef;
};

export const Conversational = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Content,
    role: Role,
  }).annotate({ identifier: "Conversational" }),
);

export type Conversational = {
  readonly content: Content;
  readonly role: Role;
};

export const Amount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String,
    currency: Currency,
  }).annotate({ identifier: "Amount" }),
);

export type Amount = {
  readonly value: typeof Schema_String.Type;
  readonly currency: Currency;
};

export const Context = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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

export const OnlineEvaluationConfigSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_39),
      timeRange: Schema_optionalKey(
        optionalRestJsonMember(SessionFilterConfig),
      ),
    }).annotate({ identifier: "OnlineEvaluationConfigSource" }),
);

export type OnlineEvaluationConfigSource = {
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
  readonly timeRange?: SessionFilterConfig;
};

export const EvaluatorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    evaluatorId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    evaluationDimensionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    statistics: Schema_optionalKey(optionalRestJsonMember(EvaluatorStatistics)),
    totalEvaluated: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalFailed: Schema_optionalKey(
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
  Schema_Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    description: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    affectedSessions: Schema_Array(UserIntentAffectedSession).check(
      Schema_isMinLength(0),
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
  Schema_Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    description: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    affectedSessions: Schema_Array(ExecutionSummaryAffectedSession).check(
      Schema_isMinLength(0),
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

export const AutomationStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamEndpoint: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(512),
    ),
    streamStatus: AutomationStreamStatus,
  }).annotate({ identifier: "AutomationStream" }),
);

export type AutomationStream = {
  readonly streamEndpoint: typeof Schema_String.Type;
  readonly streamStatus: AutomationStreamStatus;
};

export const AutomationStreamUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamStatus: Schema_optionalKey(
      optionalRestJsonMember(AutomationStreamStatus),
    ),
  }).annotate({ identifier: "AutomationStreamUpdate" }),
);

export type AutomationStreamUpdate = {
  readonly streamStatus?: AutomationStreamStatus;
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

export const SystemPromptRecommendationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendedSystemPrompt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20000),
          ),
        ),
      ),
      configurationBundle: Schema_optionalKey(
        optionalRestJsonMember(RecommendationResultConfigurationBundle),
      ),
      explanation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      errorCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048)),
        ),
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
    Schema_Struct({
      tools: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ToolDescriptionOutput)),
      ),
      configurationBundle: Schema_optionalKey(
        optionalRestJsonMember(RecommendationResultConfigurationBundle),
      ),
      errorCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048)),
        ),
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
    Schema_Struct({
      requestMethod: PaymentHttpMethodType,
      requestHost: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_63,
          ),
        ),
      ),
      requestPath: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_64,
      ),
      includeWalletAuthToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      requestBody: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16384),
            schemaPattern_65,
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

export const MouseClickArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    x: Schema_Number.check(Schema_isFinite()),
    y: Schema_Number.check(Schema_isFinite()),
    button: Schema_optionalKey(optionalRestJsonMember(MouseButton)),
    clickCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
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
  Schema_Struct({
    endX: Schema_Number.check(Schema_isFinite()),
    endY: Schema_Number.check(Schema_isFinite()),
    startX: Schema_Number.check(Schema_isFinite()),
    startY: Schema_Number.check(Schema_isFinite()),
    button: Schema_optionalKey(optionalRestJsonMember(MouseButton)),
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
  Schema_Struct({
    format: Schema_optionalKey(optionalRestJsonMember(ScreenshotFormat)),
  }).annotate({ identifier: "ScreenshotArguments" }),
);

export type ScreenshotArguments = {
  readonly format?: ScreenshotFormat;
};

export const MouseClickResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: BrowserActionStatus,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MouseClickResult" }),
);

export type MouseClickResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const MouseMoveResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: BrowserActionStatus,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MouseMoveResult" }),
);

export type MouseMoveResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const MouseDragResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: BrowserActionStatus,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MouseDragResult" }),
);

export type MouseDragResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const MouseScrollResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: BrowserActionStatus,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MouseScrollResult" }),
);

export type MouseScrollResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const KeyTypeResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: BrowserActionStatus,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KeyTypeResult" }),
);

export type KeyTypeResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const KeyPressResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: BrowserActionStatus,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KeyPressResult" }),
);

export type KeyPressResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const KeyShortcutResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: BrowserActionStatus,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KeyShortcutResult" }),
);

export type KeyShortcutResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const ScreenshotResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: BrowserActionStatus,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScreenshotResult" }),
);

export type ScreenshotResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
  readonly data?: typeof Schema_String.Type;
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
    apiKeyArn: Schema_String.check(schemaPattern_66),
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
      schemaPattern_68,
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

export const ExtractionJobMessages = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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

export const ContentStopEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      taskId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      taskStatus: Schema_optionalKey(optionalRestJsonMember(TaskStatus)),
      stdout: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      stderr: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      exitCode: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      executionTime: Schema_optionalKey(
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
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
        ),
      }).annotate({ title: "text" }),
      Schema_Struct({
        toolUse: HarnessToolUseBlockDelta,
      }).annotate({ title: "toolUse" }),
      Schema_Struct({
        toolResult: Schema_Array(HarnessToolResultBlockDelta),
      }).annotate({ title: "toolResult" }),
      Schema_Struct({
        reasoningContent: HarnessReasoningContentBlockDelta,
      }).annotate({ title: "reasoningContent" }),
      Schema_Struct({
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
  Schema_Struct({
    variantName: Schema_String,
    sampleSize: Schema_Number.check(Schema_isFinite()),
    mean: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    absoluteChange: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    percentChange: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    pValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    confidenceInterval: Schema_optionalKey(
      optionalRestJsonMember(ConfidenceInterval),
    ),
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
  Schema_Struct({
    sessionIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMaxLength(500)),
      ),
    ),
    timeRange: Schema_optionalKey(optionalRestJsonMember(SessionFilterConfig)),
    sessionTraceIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SessionTraceIds).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
    ),
  }).annotate({ identifier: "CloudWatchFilterConfig" }),
);

export type CloudWatchFilterConfig = {
  readonly sessionIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly timeRange?: SessionFilterConfig;
  readonly sessionTraceIds?: ReadonlyArray<SessionTraceIds>;
};

export const SessionFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
      ),
    ),
    targetType: Schema_optionalKey(optionalRestJsonMember(FindingTargetType)),
    description: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
    category: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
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
  }).annotate({ identifier: "SessionFinding" }),
);

export type SessionFinding = {
  readonly targetId?: typeof Schema_String.Type;
  readonly targetType?: FindingTargetType;
  readonly description: typeof Schema_String.Type;
  readonly category?: typeof Schema_String.Type;
  readonly confidence?: typeof Schema_Number.Type;
};

export const SystemPromptConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20000),
        ),
      }).annotate({ title: "text" }),
      Schema_Struct({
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
    Schema_Struct({
      evaluators: Schema_Array(RecommendationEvaluatorReference).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }).annotate({ identifier: "RecommendationEvaluationConfig" }),
);

export type RecommendationEvaluationConfig = {
  readonly evaluators: ReadonlyArray<RecommendationEvaluatorReference>;
};

export const HarnessToolUseBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_37,
    ),
    toolUseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_37,
    ),
    input: Schema_Json.annotate({ expected: "JSON value", format: "password" }),
    type: Schema_optionalKey(optionalRestJsonMember(HarnessToolUseType)),
    serverName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessToolUseBlock" }),
);

export type HarnessToolUseBlock = {
  readonly name: typeof Schema_String.Type;
  readonly toolUseId: typeof Schema_String.Type;
  readonly input: typeof Schema_Json.Type;
  readonly type?: HarnessToolUseType;
  readonly serverName?: typeof Schema_String.Type;
};

export const HarnessToolUseBlockStart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toolUseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_37,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_37,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(HarnessToolUseType)),
    serverName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessToolUseBlockStart" }),
);

export type HarnessToolUseBlockStart = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type?: HarnessToolUseType;
  readonly serverName?: typeof Schema_String.Type;
};

export const HarnessToolResultBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toolUseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_37,
    ),
    content: Schema_Array(HarnessToolResultContentBlock),
    status: Schema_optionalKey(optionalRestJsonMember(HarnessToolUseStatus)),
    type: Schema_optionalKey(optionalRestJsonMember(HarnessToolUseType)),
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
    Schema_Struct({
      toolUseId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_37,
      ),
      status: Schema_optionalKey(optionalRestJsonMember(HarnessToolUseStatus)),
    }).annotate({ identifier: "HarnessToolResultBlockStart" }),
);

export type HarnessToolResultBlockStart = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly status?: HarnessToolUseStatus;
};

export const HarnessReasoningContentBlock = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          reasoningText: HarnessReasoningTextBlock,
        }).annotate({ title: "reasoningText" }),
        Schema_Struct({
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

export const McpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    server: ServerDefinition,
    tools: ToolsDefinition,
  }).annotate({ identifier: "McpDescriptor" }),
);

export type McpDescriptor = {
  readonly server: ServerDefinition;
  readonly tools: ToolsDefinition;
};

export const A2aDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentCard: AgentCardDefinition,
  }).annotate({ identifier: "A2aDescriptor" }),
);

export type A2aDescriptor = {
  readonly agentCard: AgentCardDefinition;
};

export const AgentSkillsDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    skillMd: SkillMdDefinition,
    skillDefinition: Schema_optionalKey(
      optionalRestJsonMember(SkillDefinition),
    ),
  }).annotate({ identifier: "AgentSkillsDescriptor" }),
);

export type AgentSkillsDescriptor = {
  readonly skillMd: SkillMdDefinition;
  readonly skillDefinition?: SkillDefinition;
};

export const ResourceContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ResourceContentType,
    uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mimeType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    blob: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Union(
    [
      Schema_Struct({
        google: OAuth2Authentication,
      }).annotate({ title: "google" }),
      Schema_Struct({
        apple: OAuth2Authentication,
      }).annotate({ title: "apple" }),
      Schema_Struct({
        x: OAuth2Authentication,
      }).annotate({ title: "x" }),
      Schema_Struct({
        telegram: OAuth2Authentication,
      }).annotate({ title: "telegram" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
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

export const ToolDescriptionConfigurationBundle =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_71),
      versionId: Schema_String,
      tools: Schema_Array(ConfigurationBundleToolEntry),
    }).annotate({ identifier: "ToolDescriptionConfigurationBundle" }),
  );

export type ToolDescriptionConfigurationBundle = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
  readonly tools: ReadonlyArray<ConfigurationBundleToolEntry>;
};

export const ToolDescriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toolName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_76,
    ),
    toolDescription: ToolDescriptionConfig,
  }).annotate({ identifier: "ToolDescriptionInput" }),
);

export type ToolDescriptionInput = {
  readonly toolName: typeof Schema_String.Type;
  readonly toolDescription: ToolDescriptionConfig;
};

export const OAuthCredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    providerArn: Schema_String.check(schemaPattern_83),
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
          schemaPattern_28,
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

export const GroundTruthTurn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    input: Schema_optionalKey(optionalRestJsonMember(GroundTruthTurnInput)),
    expectedResponse: Schema_optionalKey(
      optionalRestJsonMember(EvaluationContent),
    ),
  }).annotate({ identifier: "GroundTruthTurn" }),
);

export type GroundTruthTurn = {
  readonly input?: GroundTruthTurnInput;
  readonly expectedResponse?: EvaluationContent;
};

export const CloudWatchLogsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_82,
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
  Schema_Struct({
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
  Schema_Struct({
    abTests: Schema_Array(ABTestSummary),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListABTestsResponseContent = {
  readonly abTests: ReadonlyArray<ABTestSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentInstrumentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentInstruments: Schema_Array(PaymentInstrumentSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPaymentInstrumentsResponseContent = {
  readonly paymentInstruments: ReadonlyArray<PaymentInstrumentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBrowserSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(BrowserSessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_34,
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
    Schema_Struct({
      items: Schema_Array(CodeInterpreterSessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_34,
          ),
        ),
      ),
    }),
  );

export type ListCodeInterpreterSessionsResponseContent = {
  readonly items: ReadonlyArray<CodeInterpreterSessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationSummaries: Schema_Array(RecommendationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_34,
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
    Schema_Struct({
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

export const EventMetadataFilterExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      left: LeftExpression,
      operator: OperatorType,
      right: Schema_optionalKey(optionalRestJsonMember(RightExpression)),
    }).annotate({ identifier: "EventMetadataFilterExpression" }),
);

export type EventMetadataFilterExpression = {
  readonly left: LeftExpression;
  readonly operator: OperatorType;
  readonly right?: RightExpression;
};

export const StartBatchEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_8),
      batchEvaluationArn: Schema_String,
      batchEvaluationName: Schema_String.check(schemaPattern_4),
      evaluators: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Evaluator)),
      ),
      insights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      status: BatchEvaluationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      outputConfig: Schema_optionalKey(optionalRestJsonMember(OutputConfig)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_23,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(200)),
        ),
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
    Schema_Struct({
      paymentInstrumentId: Schema_String.check(
        Schema_isMinCodePoints(34),
        Schema_isMaxCodePoints(34),
        schemaPattern_19,
      ),
      tokenBalance: TokenBalance,
    }),
  );

export type GetPaymentInstrumentBalanceResponseContent = {
  readonly paymentInstrumentId: typeof Schema_String.Type;
  readonly tokenBalance: TokenBalance;
};

export const GetResourcePaymentTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentTokenResponse: PaymentTokenResponseOutput,
    }),
  );

export type GetResourcePaymentTokenResponseContent = {
  readonly paymentTokenResponse: PaymentTokenResponseOutput;
};

export const InvokeCodeInterpreterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      traceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      traceParent: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      name: ToolName,
      arguments: Schema_optionalKey(optionalRestJsonMember(ToolArguments)),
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

export const ListMemoryExtractionJobsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 20 }).check(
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
      filter: Schema_optionalKey(
        optionalRestJsonMember(ExtractionJobFilterInput),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMemoryExtractionJobsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filter?: ExtractionJobFilterInput;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    actorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
    ),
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
    filter: Schema_optionalKey(optionalRestJsonMember(SessionFilter)),
  }),
);

export type ListSessionsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly actorId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filter?: SessionFilter;
};

export const ProcessPaymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(120))),
    ),
    agentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(256))),
    ),
    paymentManagerArn: Schema_String.check(
      Schema_isMinCodePoints(66),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    paymentSessionId: Schema_String.check(
      Schema_isMinCodePoints(31),
      Schema_isMaxCodePoints(31),
      schemaPattern_20,
    ),
    paymentInstrumentId: Schema_String.check(
      Schema_isMinCodePoints(34),
      Schema_isMaxCodePoints(34),
      schemaPattern_19,
    ),
    paymentType: PaymentType,
    paymentInput: PaymentInput,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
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

export const ProcessPaymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      processPaymentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_35,
      ),
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      paymentSessionId: Schema_String.check(
        Schema_isMinCodePoints(31),
        Schema_isMaxCodePoints(31),
        schemaPattern_20,
      ),
      paymentInstrumentId: Schema_String.check(
        Schema_isMinCodePoints(34),
        Schema_isMaxCodePoints(34),
        schemaPattern_19,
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
  Schema_Struct({
    requestIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern_37,
    ),
    namespaces: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_18,
      ),
    ).check(Schema_isMaxLength(1)),
    content: MemoryContent,
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    memoryStrategyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(MemoryRecordMetadataMap),
    ),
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
  Schema_Struct({
    memoryRecordId: Schema_String.check(
      Schema_isMinCodePoints(40),
      Schema_isMaxCodePoints(50),
      schemaPattern_17,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    content: Schema_optionalKey(optionalRestJsonMember(MemoryContent)),
    namespaces: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ).check(Schema_isMaxLength(1)),
      ),
    ),
    sourceNamespaces: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ).check(Schema_isMaxLength(1)),
      ),
    ),
    memoryStrategyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(MemoryRecordMetadataMap),
    ),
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
  Schema_Struct({
    memoryRecordId: Schema_String.check(
      Schema_isMinCodePoints(40),
      Schema_isMaxCodePoints(50),
      schemaPattern_17,
    ),
    content: MemoryContent,
    memoryStrategyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    namespaces: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_18,
      ),
    ).check(Schema_isMaxLength(1)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(MemoryRecordMetadataMap),
    ),
    expiresAt: Schema_optionalKey(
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
  Schema_Struct({
    memoryRecordId: Schema_String.check(
      Schema_isMinCodePoints(40),
      Schema_isMaxCodePoints(50),
      schemaPattern_17,
    ),
    content: MemoryContent,
    memoryStrategyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    namespaces: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_18,
      ),
    ).check(Schema_isMaxLength(1)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    score: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(MemoryRecordMetadataMap),
    ),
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
    Schema_Struct({
      left: MemoryRecordLeftExpression,
      operator: MemoryRecordOperatorType,
      right: Schema_optionalKey(
        optionalRestJsonMember(MemoryRecordRightExpression),
      ),
    }).annotate({ identifier: "MemoryMetadataFilterExpression" }),
);

export type MemoryMetadataFilterExpression = {
  readonly left: MemoryRecordLeftExpression;
  readonly operator: MemoryRecordOperatorType;
  readonly right?: MemoryRecordRightExpression;
};

export const Variant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2),
      schemaPattern_38,
    ),
    weight: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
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
  Schema_Union(
    [
      Schema_Struct({
        conversational: Conversational,
      }).annotate({ title: "conversational" }),
      Schema_Struct({
        blob: Schema_Json.annotate({
          expected: "JSON value",
          format: "password",
        }),
      }).annotate({ title: "blob" }),
      Schema_Struct({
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
      readonly blob: typeof Schema_Json.Type;
    }
  | {
      readonly json: MemoryJsonData;
    };

export const IngestPayloadType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        conversational: Conversational,
      }).annotate({ title: "conversational" }),
      Schema_Struct({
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
  Schema_Struct({
    maxSpendAmount: Amount,
  }).annotate({ identifier: "SessionLimits" }),
);

export type SessionLimits = {
  readonly maxSpendAmount: Amount;
};

export const AvailableLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availableSpendAmount: Schema_optionalKey(optionalRestJsonMember(Amount)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AvailableLimits" }),
);

export type AvailableLimits = {
  readonly availableSpendAmount?: Amount;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const EvaluationReferenceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    context: Context,
    expectedResponse: Schema_optionalKey(
      optionalRestJsonMember(EvaluationContent),
    ),
    assertions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EvaluationContent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    expectedTrajectory: Schema_optionalKey(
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
  Schema_Struct({
    evaluatorArn: Schema_String.check(schemaPattern_41),
    evaluatorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(111),
      schemaPattern_22,
    ),
    evaluatorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_42,
    ),
    evaluationDimensionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    explanation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    context: Context,
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tokenUsage: Schema_optionalKey(optionalRestJsonMember(TokenUsage)),
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
    errorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ignoredReferenceInputFields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ).check(Schema_isMaxLength(100)),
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

export const EvaluationJobResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numberOfSessionsCompleted: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfSessionsInProgress: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfSessionsFailed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalNumberOfSessions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfSessionsIgnored: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    evaluatorSummaries: Schema_optionalKey(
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
    Schema_Struct({
      userIntents: Schema_Array(UserIntentCluster).check(Schema_isMinLength(0)),
    }).annotate({ identifier: "UserIntentClusteringResultContent" }),
  );

export type UserIntentClusteringResultContent = {
  readonly userIntents: ReadonlyArray<UserIntentCluster>;
};

export const ExecutionSummaryClusteringResultContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionSummaries: Schema_Array(ExecutionSummaryCluster).check(
        Schema_isMinLength(0),
      ),
    }).annotate({ identifier: "ExecutionSummaryClusteringResultContent" }),
  );

export type ExecutionSummaryClusteringResultContent = {
  readonly executionSummaries: ReadonlyArray<ExecutionSummaryCluster>;
};

export const BrowserExtension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    location: ResourceLocation,
  }).annotate({ identifier: "BrowserExtension" }),
);

export type BrowserExtension = {
  readonly location: ResourceLocation;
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

export const BrowserSessionStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    automationStream: AutomationStream,
    liveViewStream: Schema_optionalKey(optionalRestJsonMember(LiveViewStream)),
  }).annotate({ identifier: "BrowserSessionStream" }),
);

export type BrowserSessionStream = {
  readonly automationStream: AutomationStream;
  readonly liveViewStream?: LiveViewStream;
};

export const StreamUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Struct({
    location: CertificateLocation,
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = {
  readonly location: CertificateLocation;
};

export const RecommendationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        systemPromptRecommendationResult: SystemPromptRecommendationResult,
      }).annotate({ title: "systemPromptRecommendationResult" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        coinbaseCdpTokenRequest: CoinbaseCdpTokenRequestInput,
      }).annotate({ title: "coinbaseCdpTokenRequest" }),
      Schema_Struct({
        stripePrivyTokenRequest: StripePrivyTokenRequestInput,
      }).annotate({ title: "stripePrivyTokenRequest" }),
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
    };

export const BrowserAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        mouseClick: MouseClickArguments,
      }).annotate({ title: "mouseClick" }),
      Schema_Struct({
        mouseMove: MouseMoveArguments,
      }).annotate({ title: "mouseMove" }),
      Schema_Struct({
        mouseDrag: MouseDragArguments,
      }).annotate({ title: "mouseDrag" }),
      Schema_Struct({
        mouseScroll: MouseScrollArguments,
      }).annotate({ title: "mouseScroll" }),
      Schema_Struct({
        keyType: KeyTypeArguments,
      }).annotate({ title: "keyType" }),
      Schema_Struct({
        keyPress: KeyPressArguments,
      }).annotate({ title: "keyPress" }),
      Schema_Struct({
        keyShortcut: KeyShortcutArguments,
      }).annotate({ title: "keyShortcut" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        mouseClick: MouseClickResult,
      }).annotate({ title: "mouseClick" }),
      Schema_Struct({
        mouseMove: MouseMoveResult,
      }).annotate({ title: "mouseMove" }),
      Schema_Struct({
        mouseDrag: MouseDragResult,
      }).annotate({ title: "mouseDrag" }),
      Schema_Struct({
        mouseScroll: MouseScrollResult,
      }).annotate({ title: "mouseScroll" }),
      Schema_Struct({
        keyType: KeyTypeResult,
      }).annotate({ title: "keyType" }),
      Schema_Struct({
        keyPress: KeyPressResult,
      }).annotate({ title: "keyPress" }),
      Schema_Struct({
        keyShortcut: KeyShortcutResult,
      }).annotate({ title: "keyShortcut" }),
      Schema_Struct({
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

export const ExtractionJobMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobID: Schema_String,
    messages: ExtractionJobMessages,
    status: Schema_optionalKey(optionalRestJsonMember(ExtractionJobStatus)),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    strategyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    actorId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ResponseChunk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentStart: Schema_optionalKey(optionalRestJsonMember(ContentStartEvent)),
    contentDelta: Schema_optionalKey(optionalRestJsonMember(ContentDeltaEvent)),
    contentStop: Schema_optionalKey(optionalRestJsonMember(ContentStopEvent)),
  }).annotate({ identifier: "ResponseChunk" }),
);

export type ResponseChunk = {
  readonly contentStart?: ContentStartEvent;
  readonly contentDelta?: ContentDeltaEvent;
  readonly contentStop?: ContentStopEvent;
};

export const HarnessContentBlockDeltaEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contentBlockIndex: Schema_Number.check(Schema_isFinite()),
      delta: HarnessContentBlockDelta,
    }).annotate({ identifier: "HarnessContentBlockDeltaEvent" }),
);

export type HarnessContentBlockDeltaEvent = {
  readonly contentBlockIndex: typeof Schema_Number.Type;
  readonly delta: HarnessContentBlockDelta;
};

export const EvaluatorMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    serviceNames: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    logGroupNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_53))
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
            schemaPattern_53,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    filterConfig: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchFilterConfig),
    ),
  }).annotate({ identifier: "CloudWatchLogsSource" }),
);

export type CloudWatchLogsSource = {
  readonly serviceNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly logGroupNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly logGroupNamePrefixes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly filterConfig?: CloudWatchFilterConfig;
};

export const SampleSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    lastSeenAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    findings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SessionFinding).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "SampleSession" }),
);

export type SampleSession = {
  readonly sessionId: typeof Schema_String.Type;
  readonly lastSeenAt?: typeof Schema_String.Type;
  readonly findings?: ReadonlyArray<SessionFinding>;
};

export const HarnessContentBlockStart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        toolUse: HarnessToolUseBlockStart,
      }).annotate({ title: "toolUse" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
        ),
      }).annotate({ title: "text" }),
      Schema_Struct({
        toolUse: HarnessToolUseBlock,
      }).annotate({ title: "toolUse" }),
      Schema_Struct({
        toolResult: HarnessToolResultBlock,
      }).annotate({ title: "toolResult" }),
      Schema_Struct({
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

export const ContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ContentBlockType,
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mimeType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    size: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    resource: Schema_optionalKey(optionalRestJsonMember(ResourceContent)),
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
  Schema_Union(
    [
      Schema_Struct({
        email: LinkedAccountEmail,
      }).annotate({ title: "email" }),
      Schema_Struct({
        sms: LinkedAccountSms,
      }).annotate({ title: "sms" }),
      Schema_Struct({
        developerJwt: LinkedAccountDeveloperJwt,
      }).annotate({ title: "developerJwt" }),
      Schema_Struct({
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
  Schema_Struct({
    server: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(253),
      schemaPattern_74,
    ),
    port: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    domainPatterns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(253),
            schemaPattern_57,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    credentials: Schema_optionalKey(optionalRestJsonMember(ProxyCredentials)),
  }).annotate({ identifier: "ExternalProxy" }),
);

export type ExternalProxy = {
  readonly server: typeof Schema_String.Type;
  readonly port: typeof Schema_Number.Type;
  readonly domainPatterns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly credentials?: ProxyCredentials;
};

export const ToolDescriptionTextInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tools: Schema_Array(ToolDescriptionInput),
  }).annotate({ identifier: "ToolDescriptionTextInput" }),
);

export type ToolDescriptionTextInput = {
  readonly tools: ReadonlyArray<ToolDescriptionInput>;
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

export const InlineGroundTruth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assertions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EvaluationContent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    expectedTrajectory: Schema_optionalKey(
      optionalRestJsonMember(EvaluationExpectedTrajectory),
    ),
    turns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GroundTruthTurn).check(Schema_isMinLength(1)),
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
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CloudWatchLogsFilter)),
    ),
  }).annotate({ identifier: "CloudWatchLogsRule" }),
);

export type CloudWatchLogsRule = {
  readonly filters?: ReadonlyArray<CloudWatchLogsFilter>;
};

export const FailureSpanDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export const FilterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    branch: Schema_optionalKey(optionalRestJsonMember(BranchFilter)),
    eventMetadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventMetadataFilterExpression).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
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
    Schema_Struct({
      memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
      records: Schema_Array(MemoryRecordCreateInput).check(
        Schema_isMaxLength(100),
      ),
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      recordExpirySpecification: Schema_optionalKey(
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
    Schema_Struct({
      memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
      records: Schema_Array(MemoryRecordUpdateInput).check(
        Schema_isMaxLength(100),
      ),
      recordExpirySpecification: Schema_optionalKey(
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
    Schema_Struct({
      memoryRecord: MemoryRecord,
    }),
);

export type GetMemoryRecordResponseContent = {
  readonly memoryRecord: MemoryRecord;
};

export const ListMemoryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      memoryRecordSummaries: Schema_Array(MemoryRecordSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    namespacePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    memoryStrategyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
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
    metadataFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MemoryMetadataFilterExpression).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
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
  Schema_Struct({
    searchQuery: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10000),
    ),
    memoryStrategyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    topK: Schema_optionalKey(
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
    metadataFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MemoryMetadataFilterExpression).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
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
  Schema_Struct({
    name: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    gatewayArn: Schema_String.check(schemaPattern_5),
    variants: Schema_Array(Variant).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(2),
    ),
    gatewayFilter: Schema_optionalKey(optionalRestJsonMember(GatewayFilter)),
    evaluationConfig: ABTestEvaluationConfig,
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    enableOnCreate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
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
  Schema_Struct({
    abTestId: Schema_String.check(schemaPattern_8),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    variants: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Variant).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    gatewayFilter: Schema_optionalKey(optionalRestJsonMember(GatewayFilter)),
    evaluationConfig: Schema_optionalKey(
      optionalRestJsonMember(ABTestEvaluationConfig),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    executionStatus: Schema_optionalKey(
      optionalRestJsonMember(ABTestExecutionStatus),
    ),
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
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    actorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    eventTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    payload: Schema_Array(PayloadType).check(Schema_isMaxLength(100)),
    branch: Schema_optionalKey(optionalRestJsonMember(Branch)),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    metadata: Schema_optionalKey(optionalRestJsonMember(MetadataMap)),
    extractionMode: Schema_optionalKey(optionalRestJsonMember(ExtractionMode)),
    extractionConfig: Schema_optionalKey(
      optionalRestJsonMember(ExtractionConfig),
    ),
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
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    actorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
    ),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    eventId: Schema_String.check(schemaPattern_16),
    eventTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    payload: Schema_Array(PayloadType).check(Schema_isMaxLength(100)),
    branch: Schema_optionalKey(optionalRestJsonMember(Branch)),
    metadata: Schema_optionalKey(optionalRestJsonMember(MetadataMap)),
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
  Schema_Struct({
    payload: Schema_Array(IngestPayloadType).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "InlineMemoryContent" }),
);

export type InlineMemoryContent = {
  readonly payload: ReadonlyArray<IngestPayloadType>;
};

export const CreatePaymentSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(120)),
        ),
      ),
      agentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256)),
        ),
      ),
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      limits: Schema_optionalKey(optionalRestJsonMember(SessionLimits)),
      expiryTimeInMinutes: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(15).annotate({
          expected: "a value greater than or equal to 15",
        }),
        Schema_isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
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
  Schema_Struct({
    paymentSessionId: Schema_String.check(
      Schema_isMinCodePoints(31),
      Schema_isMaxCodePoints(31),
      schemaPattern_20,
    ),
    paymentManagerArn: Schema_String.check(
      Schema_isMinCodePoints(66),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    limits: Schema_optionalKey(optionalRestJsonMember(SessionLimits)),
    userId: Schema_String.check(Schema_isMaxCodePoints(120)),
    expiryTimeInMinutes: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    availableLimits: Schema_optionalKey(
      optionalRestJsonMember(AvailableLimits),
    ),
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
  Schema_Struct({
    evaluatorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(111),
      schemaPattern_22,
    ),
    evaluationInput: EvaluationInput,
    evaluationTarget: Schema_optionalKey(
      optionalRestJsonMember(EvaluationTarget),
    ),
    evaluationReferenceInputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EvaluationReferenceInput)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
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
  Schema_Struct({
    evaluationResults: Schema_Array(EvaluationResultContent),
  }),
);

export type EvaluateResponseContent = {
  readonly evaluationResults: ReadonlyArray<EvaluationResultContent>;
};

export const BatchEvaluationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    batchEvaluationId: Schema_String.check(schemaPattern_8),
    batchEvaluationArn: Schema_String,
    batchEvaluationName: Schema_String.check(schemaPattern_4),
    status: BatchEvaluationStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
    evaluators: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Evaluator)),
    ),
    insights: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Insight).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    evaluationResults: Schema_optionalKey(
      optionalRestJsonMember(EvaluationJobResults),
    ),
    errorDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(1000))).check(
          Schema_isMaxLength(1),
        ),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_23,
        ),
      ),
    ),
    updatedAt: Schema_optionalKey(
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
    Schema_Struct({
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      streams: Schema_optionalKey(optionalRestJsonMember(BrowserSessionStream)),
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
    Schema_Struct({
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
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
  Schema_Struct({
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_24),
    streamUpdate: StreamUpdate,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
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
    Schema_Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      sessionTimeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(28800).annotate({
              expected: "a value less than or equal to 28800",
            }),
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(CodeInterpreterSessionStatus),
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
    Schema_Struct({
      traceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      traceParent: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      codeInterpreterIdentifier: Schema_String,
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      sessionTimeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 900 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(28800).annotate({
              expected: "a value less than or equal to 28800",
            }),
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
            schemaPattern_7,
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
    Schema_Struct({
      workloadIdentityToken: Schema_String.annotate({
        format: "password",
      }).check(Schema_isMinLength(1), Schema_isMaxCodePoints(131072)),
      resourceCredentialProviderName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_27,
      ),
      paymentTokenRequest: PaymentTokenRequestInput,
    }),
);

export type GetResourcePaymentTokenRequest = {
  readonly workloadIdentityToken: typeof Schema_String.Type;
  readonly resourceCredentialProviderName: typeof Schema_String.Type;
  readonly paymentTokenRequest: PaymentTokenRequestInput;
};

export const InvokeBrowserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_24),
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
    Schema_Struct({
      result: BrowserActionResult,
    }),
);

export type InvokeBrowserResponseContent = {
  readonly result: BrowserActionResult;
};

export const ListMemoryExtractionJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobs: Schema_Array(ExtractionJobMetadata),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMemoryExtractionJobsResponseContent = {
  readonly jobs: ReadonlyArray<ExtractionJobMetadata>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const InvokeAgentRuntimeCommandStreamOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          chunk: ResponseChunk,
        }).annotate({ title: "chunk" }),
        Schema_Struct({
          accessDeniedException: AccessDeniedException,
        }).annotate({ title: "accessDeniedException" }),
        Schema_Struct({
          internalServerException: InternalServerException,
        }).annotate({ title: "internalServerException" }),
        Schema_Struct({
          resourceNotFoundException: ResourceNotFoundException,
        }).annotate({ title: "resourceNotFoundException" }),
        Schema_Struct({
          serviceQuotaExceededException: ServiceQuotaExceededException,
        }).annotate({ title: "serviceQuotaExceededException" }),
        Schema_Struct({
          throttlingException: ThrottlingException,
        }).annotate({ title: "throttlingException" }),
        Schema_Struct({
          validationException: ValidationException,
        }).annotate({ title: "validationException" }),
        Schema_Struct({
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
  Schema_Struct({
    analysisTimestamp: Schema_optionalKey(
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
  Schema_Union(
    [
      Schema_Struct({
        cloudWatchLogs: CloudWatchLogsSource,
      }).annotate({ title: "cloudWatchLogs" }),
      Schema_Struct({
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

export const InsightRootCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    explanation: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4000),
    ),
    affectedSessionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    suggestedFix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4000),
        ),
      ),
    ),
    sampleSessions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SampleSession).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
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

export const HarnessContentBlockStartEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contentBlockIndex: Schema_Number.check(Schema_isFinite()),
      start: HarnessContentBlockStart,
    }).annotate({ identifier: "HarnessContentBlockStartEvent" }),
);

export type HarnessContentBlockStartEvent = {
  readonly contentBlockIndex: typeof Schema_Number.Type;
  readonly start: HarnessContentBlockStart;
};

export const HarnessMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    role: HarnessConversationRole,
    content: Schema_Array(HarnessContentBlock),
  }).annotate({ identifier: "HarnessMessage" }),
);

export type HarnessMessage = {
  readonly role: HarnessConversationRole;
  readonly content: ReadonlyArray<HarnessContentBlock>;
};

export const RegistryRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_45,
    ),
    recordArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_46,
    ),
    recordId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_47,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_48,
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
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_49,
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
  Schema_Struct({
    content: Schema_Array(ContentBlock),
    structuredContent: Schema_optionalKey(
      optionalRestJsonMember(ToolResultStructuredContent),
    ),
    isError: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CodeInterpreterResult" }),
);

export type CodeInterpreterResult = {
  readonly content: ReadonlyArray<ContentBlock>;
  readonly structuredContent?: ToolResultStructuredContent;
  readonly isError?: typeof Schema_Boolean.Type;
};

export const EmbeddedCryptoWallet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    network: CryptoWalletNetwork,
    linkedAccounts: Schema_Array(LinkedAccount).check(Schema_isMaxLength(1)),
    walletAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    redirectUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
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
  Schema_Union(
    [
      Schema_Struct({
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

export const ToolDescriptionSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        toolDescriptionText: ToolDescriptionTextInput,
      }).annotate({ title: "toolDescriptionText" }),
      Schema_Struct({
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
    Schema_Struct({
      gatewayArn: Schema_String.check(schemaPattern_5),
      outboundAuth: Schema_optionalKey(
        optionalRestJsonMember(HarnessGatewayOutboundAuth),
      ),
    }).annotate({ identifier: "HarnessAgentCoreGatewayConfig" }),
);

export type HarnessAgentCoreGatewayConfig = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly outboundAuth?: HarnessGatewayOutboundAuth;
};

export const GroundTruthSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Struct({
    logGroupArns: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    serviceNames: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_82,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
    rule: Schema_optionalKey(optionalRestJsonMember(CloudWatchLogsRule)),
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
  Schema_Struct({
    sessionId: Schema_String,
    explanation: Schema_String,
    fixType: Schema_String,
    recommendation: Schema_String,
    failureSpans: Schema_Array(FailureSpanDetail).check(Schema_isMinLength(0)),
  }).annotate({ identifier: "AffectedSession" }),
);

export type AffectedSession = {
  readonly sessionId: typeof Schema_String.Type;
  readonly explanation: typeof Schema_String.Type;
  readonly fixType: typeof Schema_String.Type;
  readonly recommendation: typeof Schema_String.Type;
  readonly failureSpans: ReadonlyArray<FailureSpanDetail>;
};

export const ListEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    actorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
    ),
    includePayloads: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    filter: Schema_optionalKey(optionalRestJsonMember(FilterInput)),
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
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    namespacePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    searchCriteria: SearchCriteria,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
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
  Schema_Struct({
    events: Schema_Array(Event),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListEventsResponseContent = {
  readonly events: ReadonlyArray<Event>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ContentSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
    Schema_Struct({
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

export const ListBatchEvaluationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      batchEvaluations: Schema_Array(BatchEvaluationSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBatchEvaluationsResponseContent = {
  readonly batchEvaluations: ReadonlyArray<BatchEvaluationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const InvokeAgentRuntimeCommandResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      runtimeSessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_11,
          ),
        ),
      ),
      traceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      traceParent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      traceState: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      baggage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      contentType: Schema_String,
      statusCode: Schema_optionalKey(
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
  Schema_Struct({
    abTestId: Schema_String.check(schemaPattern_8),
    abTestArn: Schema_String.check(schemaPattern_9),
    name: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    status: ABTestStatus,
    executionStatus: ABTestExecutionStatus,
    gatewayArn: Schema_String.check(schemaPattern_5),
    variants: Schema_Array(Variant).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(2),
    ),
    gatewayFilter: Schema_optionalKey(optionalRestJsonMember(GatewayFilter)),
    evaluationConfig: ABTestEvaluationConfig,
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    currentRunId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(1000))).check(
          Schema_isMaxLength(1),
        ),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    stoppedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxDurationExpiresAt: Schema_optionalKey(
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
    results: Schema_optionalKey(optionalRestJsonMember(ABTestResults)),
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

export const InsightResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: InsightType,
    name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    description: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4000),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    affectedSessionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sampleSessions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SampleSession).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    rootCauses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InsightRootCause).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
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

export const InvokeHarnessStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        messageStart: HarnessMessageStartEvent,
      }).annotate({ title: "messageStart" }),
      Schema_Struct({
        contentBlockStart: HarnessContentBlockStartEvent,
      }).annotate({ title: "contentBlockStart" }),
      Schema_Struct({
        contentBlockDelta: HarnessContentBlockDeltaEvent,
      }).annotate({ title: "contentBlockDelta" }),
      Schema_Struct({
        contentBlockStop: HarnessContentBlockStopEvent,
      }).annotate({ title: "contentBlockStop" }),
      Schema_Struct({
        messageStop: HarnessMessageStopEvent,
      }).annotate({ title: "messageStop" }),
      Schema_Struct({
        metadata: HarnessMetadataEvent,
      }).annotate({ title: "metadata" }),
      Schema_Struct({
        internalServerException: InternalServerException,
      }).annotate({ title: "internalServerException" }),
      Schema_Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
      Schema_Struct({
        runtimeClientError: RuntimeClientError,
      }).annotate({ title: "runtimeClientError" }),
      Schema_Struct({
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
    Schema_Struct({
      registryRecords: Schema_Array(RegistryRecordSummary),
    }),
  );

export type SearchRegistryRecordsResponseContent = {
  readonly registryRecords: ReadonlyArray<RegistryRecordSummary>;
};

export const CodeInterpreterStreamOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          result: CodeInterpreterResult,
        }).annotate({ title: "result" }),
        Schema_Struct({
          accessDeniedException: AccessDeniedException,
        }).annotate({ title: "accessDeniedException" }),
        Schema_Struct({
          conflictException: ConflictException,
        }).annotate({ title: "conflictException" }),
        Schema_Struct({
          internalServerException: InternalServerException,
        }).annotate({ title: "internalServerException" }),
        Schema_Struct({
          resourceNotFoundException: ResourceNotFoundException,
        }).annotate({ title: "resourceNotFoundException" }),
        Schema_Struct({
          serviceQuotaExceededException: ServiceQuotaExceededException,
        }).annotate({ title: "serviceQuotaExceededException" }),
        Schema_Struct({
          throttlingException: ThrottlingException,
        }).annotate({ title: "throttlingException" }),
        Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Struct({
    proxies: Schema_Array(Proxy1).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    bypass: Schema_optionalKey(optionalRestJsonMember(ProxyBypass)),
  }).annotate({ identifier: "ProxyConfiguration" }),
);

export type ProxyConfiguration = {
  readonly proxies: ReadonlyArray<Proxy1>;
  readonly bypass?: ProxyBypass;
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

export const SessionMetadataShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String,
    testScenarioId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    groundTruth: Schema_optionalKey(optionalRestJsonMember(GroundTruthSource)),
    metadata: Schema_optionalKey(optionalRestJsonMember(StringMap)),
  }).annotate({ identifier: "SessionMetadataShape" }),
);

export type SessionMetadataShape = {
  readonly sessionId: typeof Schema_String.Type;
  readonly testScenarioId?: typeof Schema_String.Type;
  readonly groundTruth?: GroundTruthSource;
  readonly metadata?: StringMap;
};

export const AgentTracesConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sessionSpans: Schema_Array(
          Schema_Json.annotate({ expected: "JSON value" }),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1), Schema_isMaxLength(20000)),
      }).annotate({ title: "sessionSpans" }),
      Schema_Struct({
        cloudwatchLogs: CloudWatchLogsTraceConfig,
      }).annotate({ title: "cloudwatchLogs" }),
      Schema_Struct({
        batchEvaluation: BatchEvaluationTraceConfig,
      }).annotate({ title: "batchEvaluation" }),
      Schema_Struct({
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
      readonly sessionSpans: ReadonlyArray<typeof Schema_Json.Type>;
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
  Schema_Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    rootCause: Schema_String,
    recommendation: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    affectedSessions: Schema_Array(AffectedSession).check(
      Schema_isMinLength(0),
    ),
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

export const IngestDataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern),
    source: ContentSource,
    contentTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    actorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    extractionConfig: Schema_optionalKey(
      optionalRestJsonMember(ExtractionConfig),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(MetadataMap)),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    stream: InvokeHarnessStreamOutput,
  }),
);

export type InvokeHarnessResponse = {
  readonly stream: InvokeHarnessStreamOutput;
};

export const InvokeCodeInterpreterResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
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
    Schema_Struct({
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(120)),
        ),
      ),
      agentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256)),
        ),
      ),
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_13,
      ),
      paymentInstrumentType: PaymentInstrumentType,
      paymentInstrumentDetails: PaymentInstrumentDetails,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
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
  Schema_Struct({
    paymentInstrumentId: Schema_String.check(
      Schema_isMinCodePoints(34),
      Schema_isMaxCodePoints(34),
      schemaPattern_19,
    ),
    paymentManagerArn: Schema_String.check(
      Schema_isMinCodePoints(66),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    paymentConnectorId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(211),
      schemaPattern_13,
    ),
    userId: Schema_String.check(Schema_isMaxCodePoints(120)),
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
    Schema_Struct({
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_24),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      viewPort: Schema_optionalKey(optionalRestJsonMember(ViewPort)),
      extensions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BrowserExtension).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      enterprisePolicies: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BrowserEnterprisePolicy).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      profileConfiguration: Schema_optionalKey(
        optionalRestJsonMember(BrowserProfileConfiguration),
      ),
      sessionTimeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(28800).annotate({
              expected: "a value less than or equal to 28800",
            }),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(BrowserSessionStatus)),
      streams: Schema_optionalKey(optionalRestJsonMember(BrowserSessionStream)),
      proxyConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ProxyConfiguration),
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
      sessionReplayArtifact: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      lastUpdatedAt: Schema_optionalKey(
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
  Schema_Struct({
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    traceParent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    browserIdentifier: Schema_String,
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    sessionTimeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 3600 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(28800).annotate({
            expected: "a value less than or equal to 28800",
          }),
        ),
      ),
    ),
    viewPort: Schema_optionalKey(optionalRestJsonMember(ViewPort)),
    extensions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BrowserExtension).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    profileConfiguration: Schema_optionalKey(
      optionalRestJsonMember(BrowserProfileConfiguration),
    ),
    proxyConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProxyConfiguration),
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
          schemaPattern_7,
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

export const HarnessTool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: HarnessToolType,
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_37,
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

export const EvaluationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sessionMetadata: Schema_Array(SessionMetadataShape).check(
          Schema_isMaxLength(500),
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
    Schema_Struct({
      systemPrompt: SystemPromptConfig,
      agentTraces: AgentTracesConfig,
      evaluationConfig: Schema_optionalKey(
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
    Schema_Struct({
      toolDescription: ToolDescriptionSource,
      agentTraces: AgentTracesConfig,
    }).annotate({ identifier: "ToolDescriptionRecommendationConfig" }),
  );

export type ToolDescriptionRecommendationConfig = {
  readonly toolDescription: ToolDescriptionSource;
  readonly agentTraces: AgentTracesConfig;
};

export const FailureSubCategoryCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    description: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    rootCauses: Schema_Array(RootCauseCluster).check(Schema_isMinLength(0)),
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
    Schema_Struct({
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

export const InvokeHarnessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessArn: Schema_String.check(schemaPattern_32),
    qualifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    runtimeSessionId: Schema_String.check(
      Schema_isMinCodePoints(33),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    runtimeUserId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    traceParent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    traceState: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    baggage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    messages: Schema_Array(HarnessMessage),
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
            schemaPattern_33,
          ),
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
    actorId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      batchEvaluationName: Schema_String.check(schemaPattern_4),
      evaluators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Evaluator).check(Schema_isMaxLength(10)),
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
      dataSourceConfig: DataSourceConfig,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      evaluationMetadata: Schema_optionalKey(
        optionalRestJsonMember(EvaluationMetadata),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_23,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(200)),
        ),
      ),
      outputConfig: Schema_optionalKey(optionalRestJsonMember(OutputConfig)),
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
};

export const RecommendationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        systemPromptRecommendationConfig: SystemPromptRecommendationConfig,
      }).annotate({ title: "systemPromptRecommendationConfig" }),
      Schema_Struct({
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
  Schema_Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    description: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    subCategories: Schema_Array(FailureSubCategoryCluster).check(
      Schema_isMinLength(0),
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
    Schema_Struct({
      recommendationId: Schema_String.check(schemaPattern_21),
      recommendationArn: Schema_String.check(schemaPattern_25),
      name: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_26),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      type: RecommendationType,
      recommendationConfig: RecommendationConfig,
      status: RecommendationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      recommendationResult: Schema_optionalKey(
        optionalRestJsonMember(RecommendationResult),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_23,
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
  Schema_Struct({
    name: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_26),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    type: RecommendationType,
    recommendationConfig: RecommendationConfig,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_23,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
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
    Schema_Struct({
      recommendationId: Schema_String.check(schemaPattern_21),
      recommendationArn: Schema_String.check(schemaPattern_25),
      name: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_26),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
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
    Schema_Struct({
      failures: Schema_Array(FailureCategoryCluster).check(
        Schema_isMinLength(0),
      ),
    }).annotate({ identifier: "FailureAnalysisResultContent" }),
);

export type FailureAnalysisResultContent = {
  readonly failures: ReadonlyArray<FailureCategoryCluster>;
};

export const GetBatchEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_8),
      batchEvaluationArn: Schema_String,
      batchEvaluationName: Schema_String.check(schemaPattern_4),
      status: BatchEvaluationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      evaluators: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Evaluator)),
      ),
      insights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      dataSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(DataSourceConfig),
      ),
      outputConfig: Schema_optionalKey(optionalRestJsonMember(OutputConfig)),
      evaluationResults: Schema_optionalKey(
        optionalRestJsonMember(EvaluationJobResults),
      ),
      insightResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InsightResult).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      failureAnalysisResult: Schema_optionalKey(
        optionalRestJsonMember(FailureAnalysisResultContent),
      ),
      userIntentResult: Schema_optionalKey(
        optionalRestJsonMember(UserIntentClusteringResultContent),
      ),
      executionSummaryResult: Schema_optionalKey(
        optionalRestJsonMember(ExecutionSummaryClusteringResultContent),
      ),
      errorDetails: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMaxCodePoints(1000))).check(
            Schema_isMaxLength(1),
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(200)),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_23,
          ),
        ),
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
};
