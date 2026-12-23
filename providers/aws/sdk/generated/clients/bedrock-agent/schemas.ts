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
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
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
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^DRAFT$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,256}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]{1,12})?:(bedrock|sagemaker):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-zA-Z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/(service-role\\/)?.+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10})|([0-9a-zA-Z]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(TSTALIASID|[0-9a-zA-Z]{10})$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10}\\/alias\\/(TSTALIASID|[0-9a-zA-Z]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{1,5}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:prompt\\/[0-9a-zA-Z]{10}(?::[0-9]{1,5})?)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(DRAFT|[0-9]{0,4}[1-9][0-9]{0,4})$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-9a-zA-Z]{10})|(arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:prompt\\/[0-9a-zA-Z]{10})(?::[0-9]{1,5})?$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{10}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:retrieval-instruction\\/[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-9][0-9]{0,8}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9._:\\[\\]-]{1,255}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\*\\.)?([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.)*[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9 _-]*[a-zA-Z0-9])?$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}]*$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9](?:[a-z0-9-]{30}[a-z0-9])$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10}\\/alias\\/[0-9a-zA-Z]{10})|(TSTALIASID|[0-9a-zA-Z]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:knowledge-base\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(DRAFT|[1-9][0-9]{0,8})$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(^arn:aws:bedrock:[a-zA-Z0-9-]+:\\/d{12}:(agent|agent-alias|knowledge-base|flow|prompt)\\/[A-Z0-9]{10}(?:\\/[A-Z0-9]{10})?$|^arn:aws:bedrock:[a-zA-Z0-9-]+:\\/d{12}:flow\\/([A-Z0-9]{10})\\/alias\\/([A-Z0-9]{10})$|^arn:aws:bedrock:[a-zA-Z0-9-]+:\\/d{12}:prompt\\/([A-Z0-9]{10})?(?::\\/d+)?$|^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:bedrock:[a-zA-Z0-9-]+:[0-9]{12}:retrieval-instruction\\/[a-z0-9]{10}$)",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent-alias\\/[0-9a-zA-Z]{10}\\/[0-9a-zA-Z]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(([0-9]{1,8})|(DRAFT))$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent\\/[0-9a-zA-Z]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((([0-9a-zA-Z][_-]?){1,63})|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:provisioned-model\\/[a-z0-9]{12}))$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,5}){0,3}:identitystore::[0-9]{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:iam::[0-9]{12}:(saml|oidc)-provider\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:knowledge-base\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\.\\-!\\*_'\\(\\)a-zA-Z0-9][\\.\\-!\\*_'\\(\\)\\/a-zA-Z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):s3:::[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]([_]?[0-9a-zA-Z]){1,50}$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]([_]?[0-9a-zA-Z]){1,100}$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kendra:[a-z0-9-]{1,20}:([0-9]{12}|):index\\/([a-zA-Z0-9][a-zA-Z0-9-]{35}|[a-zA-Z0-9][a-zA-Z0-9-]{35}-[a-zA-Z0-9][a-zA-Z0-9-]{35})$",
      "u",
    ),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:aoss:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:collection\\/[a-z0-9-]{3,32}$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov|-iso):es:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:domain\\/[a-z][a-z0-9-]{3,28}$",
      "u",
    ),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?![\\-_+.])[a-z0-9][a-z0-9\\-_\\.]*$", "u"),
  ),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):secretsmanager:[a-z0-9-]{1,20}:([0-9]{12}|):secret:[a-zA-Z0-9!/_+=.@-]{1,512}$",
      "u",
    ),
  ),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):rds:[a-zA-Z0-9-]*:[0-9]{12}:cluster:[a-zA-Z0-9-]{1,63}$",
      "u",
    ),
  ),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\.\\-]+$", "u")),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:arn:aws(?:-us-gov|-cn|-iso|-iso-[a-z])*:.+:.*:\\d+:.+\\/.+$|[a-zA-Z0-9*]+[a-zA-Z0-9._-]*)$",
      "u",
    ),
  ),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):neptune-graph:[a-zA-Z0-9-]*:[0-9]{12}:graph\\/g-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/.{1,128}$", "u")),
);

const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[A-Za-z0-9][^\\s]*$", "u")),
);

const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]{1,12})?:(bedrock):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-zA-Z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
      "u",
    ),
  ),
);

const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.{1,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_69 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^$|^[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_70 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:lex:([a-z]{2,}-){2,}\\d:\\d{12}:bot-alias\\/[0-9a-zA-Z]+\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_71 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:lambda:([a-z]{2,}-){2,}\\d:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_72 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent-alias\\/[0-9a-zA-Z]{10}\\/[0-9a-zA-Z]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_73 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https?:\\/\\/[A-Za-z0-9][^\\s]*$", "u")),
);

const schemaPattern_74 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*\\.*$", "u")),
);

const schemaPattern_75 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws(-[a-z]+)*):redshift-serverless:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:workgroup\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_76 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[a-z]{1,20}\\/.{1,20}", "u")),
);

const schemaPattern_77 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^(arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:prompt\\/[0-9a-zA-Z]{10}(?::[0-9]{1,5})?)$",
      "u",
    ),
  ),
);

const schemaPattern_78 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^(arn:aws(-cn|-us-gov|-eusc|-iso(-[b-f])?)?:(bedrock|sagemaker):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-zA-Z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
      "u",
    ),
  ),
);

const schemaPattern_79 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^$|^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_80 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*\\..*\\..*$", "u")),
);

const schemaPattern_81 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_82 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/(.*))?$",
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

export const CreateFlowVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowIdentifier: Schema_String.check(schemaPattern_11),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateFlowVersionRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateRetrievalInstructionVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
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
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type CreateRetrievalInstructionVersionRequest = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateRetrievalInstructionVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
      ),
      retrievalInstructionArn: Schema_String.check(schemaPattern_19),
      version: Schema_String.check(schemaPattern_20),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
    }),
  );

export type CreateRetrievalInstructionVersionResponseContent = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly retrievalInstructionArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const DeleteAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    skipResourceInUseCheck: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteAgentRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly skipResourceInUseCheck?: typeof Schema_Boolean.Type;
};

export const DeleteAgentActionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_2,
      ),
      actionGroupId: Schema_String.check(schemaPattern),
      skipResourceInUseCheck: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type DeleteAgentActionGroupRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly actionGroupId: typeof Schema_String.Type;
  readonly skipResourceInUseCheck?: typeof Schema_Boolean.Type;
};

export const DeleteAgentAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentAliasId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_28,
    ),
  }),
);

export type DeleteAgentAliasRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentAliasId: typeof Schema_String.Type;
};

export const DeleteAgentVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentVersion: Schema_String.check(schemaPattern_14),
    skipResourceInUseCheck: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteAgentVersionRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly skipResourceInUseCheck?: typeof Schema_Boolean.Type;
};

export const DeleteDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    dataSourceId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteDataSourceRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
};

export const DeleteFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowIdentifier: Schema_String.check(schemaPattern_11),
    skipResourceInUseCheck: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteFlowRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly skipResourceInUseCheck?: typeof Schema_Boolean.Type;
};

export const DeleteFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
  }),
);

export type DeleteFlowResponseContent = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteFlowAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowIdentifier: Schema_String.check(schemaPattern_11),
    aliasIdentifier: Schema_String.check(schemaPattern_29),
  }),
);

export type DeleteFlowAliasRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly aliasIdentifier: typeof Schema_String.Type;
};

export const DeleteFlowAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowId: Schema_String.check(schemaPattern),
      id: Schema_String.check(schemaPattern_12),
    }),
);

export type DeleteFlowAliasResponseContent = {
  readonly flowId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const DeleteFlowVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowIdentifier: Schema_String.check(schemaPattern_11),
    flowVersion: Schema_String.check(schemaPattern_14),
    skipResourceInUseCheck: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteFlowVersionRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowVersion: typeof Schema_String.Type;
  readonly skipResourceInUseCheck?: typeof Schema_Boolean.Type;
};

export const DeleteFlowVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern),
      version: Schema_String.check(schemaPattern_14),
    }),
  );

export type DeleteFlowVersionResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
};

export const DeleteKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteKnowledgeBaseRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const DeletePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promptIdentifier: Schema_String.check(schemaPattern_17),
    promptVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
    ),
  }),
);

export type DeletePromptRequest = {
  readonly promptIdentifier: typeof Schema_String.Type;
  readonly promptVersion?: typeof Schema_String.Type;
};

export const DeletePromptResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern),
      version: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
    }),
);

export type DeletePromptResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_30,
      ),
      expectedRevisionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
);

export type DeleteResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly expectedRevisionId?: typeof Schema_String.Type;
};

export const DeleteResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_30,
      ),
      revisionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type DeleteResourcePolicyResponseContent = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly revisionId?: typeof Schema_String.Type;
};

export const DeleteRetrievalInstructionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
      ),
      retrievalInstructionVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type DeleteRetrievalInstructionRequest = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly retrievalInstructionVersion?: typeof Schema_String.Type;
};

export const DeleteRetrievalInstructionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
      ),
      retrievalInstructionArn: Schema_String.check(schemaPattern_19),
      version: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type DeleteRetrievalInstructionResponseContent = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly retrievalInstructionArn: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const DeleteVpcConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      vpcConfigurationId: Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(32),
        schemaPattern_27,
      ),
    }),
);

export type DeleteVpcConfigurationRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly vpcConfigurationId: typeof Schema_String.Type;
};

export const DisassociateAgentCollaboratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_2,
      ),
      collaboratorId: Schema_String.check(schemaPattern),
    }),
  );

export type DisassociateAgentCollaboratorRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly collaboratorId: typeof Schema_String.Type;
};

export const DisassociateAgentKnowledgeBaseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_2,
      ),
      knowledgeBaseId: Schema_String.check(schemaPattern),
    }),
  );

export type DisassociateAgentKnowledgeBaseRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const GetAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
  }),
);

export type GetAgentRequest = {
  readonly agentId: typeof Schema_String.Type;
};

export const GetAgentActionGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_16,
    ),
    actionGroupId: Schema_String.check(schemaPattern),
  }),
);

export type GetAgentActionGroupRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly actionGroupId: typeof Schema_String.Type;
};

export const GetAgentAliasRequest = DeleteAgentAliasRequest;

export type GetAgentAliasRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentAliasId: typeof Schema_String.Type;
};

export const GetAgentCollaboratorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_16,
      ),
      collaboratorId: Schema_String.check(schemaPattern),
    }),
);

export type GetAgentCollaboratorRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly collaboratorId: typeof Schema_String.Type;
};

export const GetAgentKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_16,
      ),
      knowledgeBaseId: Schema_String.check(schemaPattern),
    }),
);

export type GetAgentKnowledgeBaseRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const GetAgentVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentVersion: Schema_String.check(schemaPattern_14),
  }),
);

export type GetAgentVersionRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
};

export const GetDataSourceRequest = DeleteDataSourceRequest;

export type GetDataSourceRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
};

export const GetFlowAliasRequest = DeleteFlowAliasRequest;

export type GetFlowAliasRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly aliasIdentifier: typeof Schema_String.Type;
};

export const GetIngestionJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    dataSourceId: Schema_String.check(schemaPattern),
    ingestionJobId: Schema_String.check(schemaPattern),
  }),
);

export type GetIngestionJobRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly ingestionJobId: typeof Schema_String.Type;
};

export const GetKnowledgeBaseRequest = DeleteKnowledgeBaseRequest;

export type GetKnowledgeBaseRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
};

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_30,
    ),
  }),
);

export type GetResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_30,
      ),
      policy: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(20480),
        schemaPattern_31,
      ),
      revisionId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    }),
  );

export type GetResourcePolicyResponseContent = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly policy: typeof Schema_String.Type;
  readonly revisionId: typeof Schema_String.Type;
};

export const GetRetrievalInstructionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
      ),
      retrievalInstructionVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(9),
            schemaPattern_32,
          ),
        ),
      ),
    }),
);

export type GetRetrievalInstructionRequest = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly retrievalInstructionVersion?: typeof Schema_String.Type;
};

export const GetVpcConfigurationRequest = DeleteVpcConfigurationRequest;

export type GetVpcConfigurationRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly vpcConfigurationId: typeof Schema_String.Type;
};

export const ListAgentActionGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_16,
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
            schemaPattern_33,
          ),
        ),
      ),
    }),
);

export type ListAgentActionGroupsRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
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
          schemaPattern_33,
        ),
      ),
    ),
  }),
);

export type ListAgentAliasesRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentCollaboratorsRequest = ListAgentActionGroupsRequest;

export type ListAgentCollaboratorsRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentKnowledgeBasesRequest = ListAgentActionGroupsRequest;

export type ListAgentKnowledgeBasesRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentVersionsRequest = ListAgentAliasesRequest;

export type ListAgentVersionsRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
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
          schemaPattern_33,
        ),
      ),
    ),
  }),
);

export type ListAgentsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDataSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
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
          schemaPattern_33,
        ),
      ),
    ),
  }),
);

export type ListDataSourcesRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFlowAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowIdentifier: Schema_String.check(schemaPattern_11),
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
          schemaPattern_33,
        ),
      ),
    ),
  }),
);

export type ListFlowAliasesRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFlowVersionsRequest = ListFlowAliasesRequest;

export type ListFlowVersionsRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFlowsRequest = ListAgentsRequest;

export type ListFlowsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListKnowledgeBaseDocumentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      dataSourceId: Schema_String.check(schemaPattern),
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
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListKnowledgeBaseDocumentsRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListKnowledgeBasesRequest = ListAgentsRequest;

export type ListKnowledgeBasesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPromptsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promptIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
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
          schemaPattern_33,
        ),
      ),
    ),
  }),
);

export type ListPromptsRequest = {
  readonly promptIdentifier?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRetrievalInstructionVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListRetrievalInstructionVersionsRequest = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_34,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const PrepareAgentRequest = GetAgentRequest;

export type PrepareAgentRequest = {
  readonly agentId: typeof Schema_String.Type;
};

export const PrepareFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowIdentifier: Schema_String.check(schemaPattern_11),
  }),
);

export type PrepareFlowRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_30,
    ),
    policy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20480),
      schemaPattern_31,
    ),
    expectedRevisionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }),
);

export type PutResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly policy: typeof Schema_String.Type;
  readonly expectedRevisionId?: typeof Schema_String.Type;
};

export const PutResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_30,
      ),
      revisionId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    }),
  );

export type PutResourcePolicyResponseContent = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly revisionId: typeof Schema_String.Type;
};

export const StartIngestionJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    dataSourceId: Schema_String.check(schemaPattern),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
  }),
);

export type StartIngestionJobRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const StopIngestionJobRequest = GetIngestionJobRequest;

export type StopIngestionJobRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly ingestionJobId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_34,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_35,
      ),
    ).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const AgentDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aliasArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_36),
      ),
    ),
  }).annotate({ identifier: "AgentDescriptor" }),
);

export type AgentDescriptor = {
  readonly aliasArn?: typeof Schema_String.Type;
};

export const RelayConversationHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelayConversationHistory" }),
);

export type RelayConversationHistory = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_5),
    message: Schema_String.check(schemaPattern_5),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const KnowledgeBaseState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseState" }),
);

export type KnowledgeBaseState = typeof Schema_String.Type;

export const OrchestrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrchestrationType" }),
);

export type OrchestrationType = typeof Schema_String.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_35,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_35,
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

export const GuardrailConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardrailIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_38),
      ),
    ),
    guardrailVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_39)),
    ),
  }).annotate({ identifier: "GuardrailConfiguration" }),
);

export type GuardrailConfiguration = {
  readonly guardrailIdentifier?: typeof Schema_String.Type;
  readonly guardrailVersion?: typeof Schema_String.Type;
};

export const AgentCollaboration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentCollaboration" }),
);

export type AgentCollaboration = typeof Schema_String.Type;

export const ActionGroupSignature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionGroupSignature" }),
);

export type ActionGroupSignature = typeof Schema_String.Type;

export const ActionGroupSignatureParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMaxCodePoints(100))).check(
    isPropertyNames(Schema_String.check(isMaxCodePoints(100))).annotate({
      identifier: "ActionGroupSignatureParams",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ActionGroupSignatureParams = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ActionGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionGroupState" }),
);

export type ActionGroupState = typeof Schema_String.Type;

export const AgentAliasRoutingConfigurationListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_16,
          ),
        ),
      ),
      provisionedThroughput: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_41,
          ),
        ),
      ),
    }).annotate({ identifier: "AgentAliasRoutingConfigurationListItem" }),
  );

export type AgentAliasRoutingConfigurationListItem = {
  readonly agentVersion?: typeof Schema_String.Type;
  readonly provisionedThroughput?: typeof Schema_String.Type;
};

export const DataDeletionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataDeletionPolicy" }),
);

export type DataDeletionPolicy = typeof Schema_String.Type;

export const ServerSideEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "ServerSideEncryptionConfiguration" }),
  );

export type ServerSideEncryptionConfiguration = {
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const FlowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowStatus" }),
);

export type FlowStatus = typeof Schema_String.Type;

export const FlowAliasRoutingConfigurationListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "FlowAliasRoutingConfigurationListItem" }),
  );

export type FlowAliasRoutingConfigurationListItem = {
  readonly flowVersion?: typeof Schema_String.Type;
};

export const UserContextModeForRetrieval = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "UserContextModeForRetrieval" }),
);

export type UserContextModeForRetrieval = typeof Schema_String.Type;

export const TrustedIdentitySource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        identityStoreArn: Schema_String.check(
          isMinCodePoints(62),
          isMaxCodePoints(256),
          schemaPattern_42,
        ),
      }).annotate({ title: "identityStoreArn" }),
      Struct({
        identityProviderArn: Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(512),
          schemaPattern_43,
        ),
      }).annotate({ title: "identityProviderArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TrustedIdentitySource" }),
);

export type TrustedIdentitySource =
  | {
      readonly identityStoreArn: typeof Schema_String.Type;
    }
  | {
      readonly identityProviderArn: typeof Schema_String.Type;
    };

export const RetrievalInstructionContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      retrievalGuidance: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      persona: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      answerFormat: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      answerPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
    }).annotate({
      identifier: "RetrievalInstructionContent",
      format: "password",
    }),
);

export type RetrievalInstructionContent = {
  readonly retrievalGuidance?: typeof Schema_String.Type;
  readonly persona?: typeof Schema_String.Type;
  readonly answerFormat?: typeof Schema_String.Type;
  readonly answerPolicy?: typeof Schema_String.Type;
};

export const RetrievalInstructionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetrievalInstructionStatus" }),
);

export type RetrievalInstructionStatus = typeof Schema_String.Type;

export const RetrievalInstructionLastTransitionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RetrievalInstructionLastTransitionStatus",
    }),
  );

export type RetrievalInstructionLastTransitionStatus =
  typeof Schema_String.Type;

export const VpcProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcProtocol" }),
);

export type VpcProtocol = typeof Schema_String.Type;

export const VpcResolutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcResolutionMode" }),
);

export type VpcResolutionMode = typeof Schema_String.Type;

export const VpcConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcConfigurationStatus" }),
);

export type VpcConfigurationStatus = typeof Schema_String.Type;

export const AgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentStatus" }),
);

export type AgentStatus = typeof Schema_String.Type;

export const AgentAliasStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentAliasStatus" }),
);

export type AgentAliasStatus = typeof Schema_String.Type;

export const DataSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceStatus" }),
);

export type DataSourceStatus = typeof Schema_String.Type;

export const KnowledgeBaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseStatus" }),
);

export type KnowledgeBaseStatus = typeof Schema_String.Type;

export const IncludedData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncludedData" }),
);

export type IncludedData = typeof Schema_String.Type;

export const PromptSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    id: Schema_String.check(schemaPattern),
    arn: Schema_String.check(schemaPattern_15),
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_16,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PromptSummary" }),
);

export type PromptSummary = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const RetrievalInstructionVersionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      version: Schema_String.check(schemaPattern_20),
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "RetrievalInstructionVersionSummary" }),
  );

export type RetrievalInstructionVersionSummary = {
  readonly version: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
};

export const AliasInvocationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AliasInvocationState" }),
);

export type AliasInvocationState = typeof Schema_String.Type;

export const OrchestrationExecutor = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        lambda: Schema_String.check(isMaxCodePoints(2048), schemaPattern_37),
      }).annotate({ title: "lambda" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OrchestrationExecutor" }),
);

export type OrchestrationExecutor = {
  readonly lambda: typeof Schema_String.Type;
};

export const MemoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemoryType" }),
);

export type MemoryType = typeof Schema_String.Type;

export const SessionSummaryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxRecentSessions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "SessionSummaryConfiguration" }),
);

export type SessionSummaryConfiguration = {
  readonly maxRecentSessions?: typeof Schema_Number.Type;
};

export const CustomControlMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomControlMethod" }),
);

export type CustomControlMethod = typeof Schema_String.Type;

export const S3Identifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3BucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_47,
        ),
      ),
    ),
    s3ObjectKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_48,
        ),
      ),
    ),
  }).annotate({ identifier: "S3Identifier" }),
);

export type S3Identifier = {
  readonly s3BucketName?: typeof Schema_String.Type;
  readonly s3ObjectKey?: typeof Schema_String.Type;
};

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType = typeof Schema_String.Type;

export const S3DataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_49,
    ),
    inclusionPrefixes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(300),
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    bucketOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_50,
        ),
      ),
    ),
  }).annotate({ identifier: "S3DataSourceConfiguration" }),
);

export type S3DataSourceConfiguration = {
  readonly bucketArn: typeof Schema_String.Type;
  readonly inclusionPrefixes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly bucketOwnerAccountId?: typeof Schema_String.Type;
};

export const ConcurrencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConcurrencyType" }),
);

export type ConcurrencyType = typeof Schema_String.Type;

export const KnowledgeBaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseType" }),
);

export type KnowledgeBaseType = typeof Schema_String.Type;

export const KendraKnowledgeBaseConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      kendraIndexArn: Schema_String.check(schemaPattern_53),
    }).annotate({ identifier: "KendraKnowledgeBaseConfiguration" }),
  );

export type KendraKnowledgeBaseConfiguration = {
  readonly kendraIndexArn: typeof Schema_String.Type;
};

export const KnowledgeBaseStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseStorageType" }),
);

export type KnowledgeBaseStorageType = typeof Schema_String.Type;

export const S3VectorsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketArn: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    indexArn: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    indexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
        ),
      ),
    ),
  }).annotate({ identifier: "S3VectorsConfiguration" }),
);

export type S3VectorsConfiguration = {
  readonly vectorBucketArn?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
};

export const PromptTemplateType: Codec<PromptTemplateType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PromptTemplateType" }),
  );

export type PromptTemplateType = typeof Schema_String.Type;

export const PromptMetadataEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_35,
    ),
    value: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(1024),
      schemaPattern_35,
    ),
  }).annotate({ identifier: "PromptMetadataEntry", format: "password" }),
);

export type PromptMetadataEntry = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const ContentDataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentDataSourceType" }),
);

export type ContentDataSourceType = typeof Schema_String.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_64,
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = {
  readonly uri: typeof Schema_String.Type;
};

export const CustomDocumentIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "CustomDocumentIdentifier" }),
);

export type CustomDocumentIdentifier = {
  readonly id: typeof Schema_String.Type;
};

export const DocumentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentStatus" }),
);

export type DocumentStatus = typeof Schema_String.Type;

export const FlowValidationSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowValidationSeverity" }),
);

export type FlowValidationSeverity = typeof Schema_String.Type;

export const FlowValidationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowValidationType" }),
);

export type FlowValidationType = typeof Schema_String.Type;

export const IngestionJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionJobStatus" }),
);

export type IngestionJobStatus = typeof Schema_String.Type;

export const IngestionJobStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    numberOfDocumentsScanned: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    numberOfMetadataDocumentsScanned: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    numberOfNewDocumentsIndexed: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    numberOfModifiedDocumentsIndexed: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    numberOfMetadataDocumentsModified: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    numberOfDocumentsDeleted: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    numberOfDocumentsFailed: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    numberOfDocumentsSkipped: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "IngestionJobStatistics" }),
);

export type IngestionJobStatistics = {
  readonly numberOfDocumentsScanned?: typeof Schema_Number.Type;
  readonly numberOfMetadataDocumentsScanned?: typeof Schema_Number.Type;
  readonly numberOfNewDocumentsIndexed?: typeof Schema_Number.Type;
  readonly numberOfModifiedDocumentsIndexed?: typeof Schema_Number.Type;
  readonly numberOfMetadataDocumentsModified?: typeof Schema_Number.Type;
  readonly numberOfDocumentsDeleted?: typeof Schema_Number.Type;
  readonly numberOfDocumentsFailed?: typeof Schema_Number.Type;
  readonly numberOfDocumentsSkipped?: typeof Schema_Number.Type;
};

export const RetrievalInstructionFieldName = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RetrievalInstructionFieldName" }),
);

export type RetrievalInstructionFieldName = typeof Schema_String.Type;

export const RetrievalInstructionFailureReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RetrievalInstructionFailureReasonCode",
    }),
  );

export type RetrievalInstructionFailureReasonCode = typeof Schema_String.Type;

export const IngestionJobFilterAttribute = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "IngestionJobFilterAttribute" }),
);

export type IngestionJobFilterAttribute = typeof Schema_String.Type;

export const IngestionJobFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionJobFilterOperator" }),
);

export type IngestionJobFilterOperator = typeof Schema_String.Type;

export const IngestionJobSortByAttribute = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "IngestionJobSortByAttribute" }),
);

export type IngestionJobSortByAttribute = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof Schema_String.Type;

export const FieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FieldType" }),
);

export type FieldType = typeof Schema_String.Type;

export const SearchableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchableStatus" }),
);

export type SearchableStatus = typeof Schema_String.Type;

export const PromptType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PromptType" }),
);

export type PromptType = typeof Schema_String.Type;

export const CreationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CreationMode" }),
);

export type CreationMode = typeof Schema_String.Type;

export const PromptState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PromptState" }),
);

export type PromptState = typeof Schema_String.Type;

export const InferenceConfiguration = /* @__PURE__ */ initializeSchema(() =>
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
    maximumLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    stopSequences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(4)),
      ),
    ),
  }).annotate({ identifier: "InferenceConfiguration" }),
);

export type InferenceConfiguration = {
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly topK?: typeof Schema_Number.Type;
  readonly maximumLength?: typeof Schema_Number.Type;
  readonly stopSequences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RequireConfirmation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequireConfirmation" }),
);

export type RequireConfirmation = typeof Schema_String.Type;

export const ChunkingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChunkingStrategy" }),
);

export type ChunkingStrategy = typeof Schema_String.Type;

export const FixedSizeChunkingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxTokens: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(8192).annotate({
          expected: "a value less than or equal to 8192",
        }),
      ),
      overlapPercentage: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
    }).annotate({ identifier: "FixedSizeChunkingConfiguration" }),
);

export type FixedSizeChunkingConfiguration = {
  readonly maxTokens: typeof Schema_Number.Type;
  readonly overlapPercentage: typeof Schema_Number.Type;
};

export const SemanticChunkingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxTokens: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(8192).annotate({
          expected: "a value less than or equal to 8192",
        }),
      ),
      bufferSize: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      breakpointPercentileThreshold: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
    }).annotate({ identifier: "SemanticChunkingConfiguration" }),
);

export type SemanticChunkingConfiguration = {
  readonly maxTokens: typeof Schema_Number.Type;
  readonly bufferSize: typeof Schema_Number.Type;
  readonly breakpointPercentileThreshold: typeof Schema_Number.Type;
};

export const ParsingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParsingStrategy" }),
);

export type ParsingStrategy = typeof Schema_String.Type;

export const ContextEnrichmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContextEnrichmentType" }),
);

export type ContextEnrichmentType = typeof Schema_String.Type;

export const FlowNodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowNodeType" }),
);

export type FlowNodeType = typeof Schema_String.Type;

export const FlowConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowConnectionType" }),
);

export type FlowConnectionType = typeof Schema_String.Type;

export const EmbeddingModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmbeddingModelType" }),
);

export type EmbeddingModelType = typeof Schema_String.Type;

export const QueryEngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryEngineType" }),
);

export type QueryEngineType = typeof Schema_String.Type;

export const OpenSearchServerlessFieldMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vectorField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      textField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      metadataField: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_45,
      ),
    }).annotate({ identifier: "OpenSearchServerlessFieldMapping" }),
  );

export type OpenSearchServerlessFieldMapping = {
  readonly vectorField: typeof Schema_String.Type;
  readonly textField: typeof Schema_String.Type;
  readonly metadataField: typeof Schema_String.Type;
};

export const OpenSearchManagedClusterFieldMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vectorField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      textField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      metadataField: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_45,
      ),
    }).annotate({ identifier: "OpenSearchManagedClusterFieldMapping" }),
  );

export type OpenSearchManagedClusterFieldMapping = {
  readonly vectorField: typeof Schema_String.Type;
  readonly textField: typeof Schema_String.Type;
  readonly metadataField: typeof Schema_String.Type;
};

export const PineconeFieldMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    textField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
    metadataField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
  }).annotate({ identifier: "PineconeFieldMapping" }),
);

export type PineconeFieldMapping = {
  readonly textField: typeof Schema_String.Type;
  readonly metadataField: typeof Schema_String.Type;
};

export const RedisEnterpriseCloudFieldMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vectorField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      textField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      metadataField: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_45,
      ),
    }).annotate({ identifier: "RedisEnterpriseCloudFieldMapping" }),
  );

export type RedisEnterpriseCloudFieldMapping = {
  readonly vectorField: typeof Schema_String.Type;
  readonly textField: typeof Schema_String.Type;
  readonly metadataField: typeof Schema_String.Type;
};

export const RdsFieldMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    primaryKeyField: Schema_String.check(isMaxCodePoints(63), schemaPattern_60),
    vectorField: Schema_String.check(isMaxCodePoints(63), schemaPattern_60),
    textField: Schema_String.check(isMaxCodePoints(63), schemaPattern_60),
    metadataField: Schema_String.check(isMaxCodePoints(63), schemaPattern_60),
    customMetadataField: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(63), schemaPattern_60),
      ),
    ),
  }).annotate({ identifier: "RdsFieldMapping" }),
);

export type RdsFieldMapping = {
  readonly primaryKeyField: typeof Schema_String.Type;
  readonly vectorField: typeof Schema_String.Type;
  readonly textField: typeof Schema_String.Type;
  readonly metadataField: typeof Schema_String.Type;
  readonly customMetadataField?: typeof Schema_String.Type;
};

export const MongoDbAtlasFieldMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
    textField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
    metadataField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
  }).annotate({ identifier: "MongoDbAtlasFieldMapping" }),
);

export type MongoDbAtlasFieldMapping = {
  readonly vectorField: typeof Schema_String.Type;
  readonly textField: typeof Schema_String.Type;
  readonly metadataField: typeof Schema_String.Type;
};

export const NeptuneAnalyticsFieldMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      textField: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      metadataField: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_45,
      ),
    }).annotate({ identifier: "NeptuneAnalyticsFieldMapping" }),
);

export type NeptuneAnalyticsFieldMapping = {
  readonly textField: typeof Schema_String.Type;
  readonly metadataField: typeof Schema_String.Type;
};

export const PromptModelInferenceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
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
          ),
        ),
      ),
      stopSequences: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(4)),
        ),
      ),
    }).annotate({ identifier: "PromptModelInferenceConfiguration" }),
  );

export type PromptModelInferenceConfiguration = {
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly stopSequences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PromptAgentResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentIdentifier: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_36,
    ),
  }).annotate({ identifier: "PromptAgentResource", format: "password" }),
);

export type PromptAgentResource = {
  readonly agentIdentifier: typeof Schema_String.Type;
};

export const CyclicConnectionFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
    }).annotate({ identifier: "CyclicConnectionFlowValidationDetails" }),
  );

export type CyclicConnectionFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
};

export const DuplicateConnectionsFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      source: Schema_String.check(schemaPattern_51),
      target: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "DuplicateConnectionsFlowValidationDetails" }),
  );

export type DuplicateConnectionsFlowValidationDetails = {
  readonly source: typeof Schema_String.Type;
  readonly target: typeof Schema_String.Type;
};

export const DuplicateConditionExpressionFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      expression: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
    }).annotate({
      identifier: "DuplicateConditionExpressionFlowValidationDetails",
    }),
  );

export type DuplicateConditionExpressionFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly expression: typeof Schema_String.Type;
};

export const UnreachableNodeFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "UnreachableNodeFlowValidationDetails" }),
  );

export type UnreachableNodeFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
};

export const UnknownConnectionSourceFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
    }).annotate({ identifier: "UnknownConnectionSourceFlowValidationDetails" }),
  );

export type UnknownConnectionSourceFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
};

export const UnknownConnectionSourceOutputFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
    }).annotate({
      identifier: "UnknownConnectionSourceOutputFlowValidationDetails",
    }),
  );

export type UnknownConnectionSourceOutputFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
};

export const UnknownConnectionTargetFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
    }).annotate({ identifier: "UnknownConnectionTargetFlowValidationDetails" }),
  );

export type UnknownConnectionTargetFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
};

export const UnknownConnectionTargetInputFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
    }).annotate({
      identifier: "UnknownConnectionTargetInputFlowValidationDetails",
    }),
  );

export type UnknownConnectionTargetInputFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
};

export const UnknownConnectionConditionFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
    }).annotate({
      identifier: "UnknownConnectionConditionFlowValidationDetails",
    }),
  );

export type UnknownConnectionConditionFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
};

export const MalformedConditionExpressionFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      condition: Schema_String.check(schemaPattern_51),
      cause: Schema_String.check(isMaxCodePoints(2048)),
    }).annotate({
      identifier: "MalformedConditionExpressionFlowValidationDetails",
    }),
  );

export type MalformedConditionExpressionFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly condition: typeof Schema_String.Type;
  readonly cause: typeof Schema_String.Type;
};

export const MalformedNodeInputExpressionFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      input: Schema_String.check(schemaPattern_51),
      cause: Schema_String.check(isMaxCodePoints(2048)),
    }).annotate({
      identifier: "MalformedNodeInputExpressionFlowValidationDetails",
    }),
  );

export type MalformedNodeInputExpressionFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly input: typeof Schema_String.Type;
  readonly cause: typeof Schema_String.Type;
};

export const IncompatibleConnectionDataTypeFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
    }).annotate({
      identifier: "IncompatibleConnectionDataTypeFlowValidationDetails",
    }),
  );

export type IncompatibleConnectionDataTypeFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
};

export const MissingConnectionConfigurationFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
    }).annotate({
      identifier: "MissingConnectionConfigurationFlowValidationDetails",
    }),
  );

export type MissingConnectionConfigurationFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
};

export const MissingDefaultConditionFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "MissingDefaultConditionFlowValidationDetails" }),
  );

export type MissingDefaultConditionFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
};

export const MissingEndingNodesFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "MissingEndingNodesFlowValidationDetails" }),
  );

export type MissingEndingNodesFlowValidationDetails = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const MissingNodeConfigurationFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
    }).annotate({
      identifier: "MissingNodeConfigurationFlowValidationDetails",
    }),
  );

export type MissingNodeConfigurationFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
};

export const MissingNodeInputFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      input: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "MissingNodeInputFlowValidationDetails" }),
  );

export type MissingNodeInputFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly input: typeof Schema_String.Type;
};

export const MissingNodeOutputFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      output: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "MissingNodeOutputFlowValidationDetails" }),
  );

export type MissingNodeOutputFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly output: typeof Schema_String.Type;
};

export const MissingStartingNodesFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "MissingStartingNodesFlowValidationDetails" }),
  );

export type MissingStartingNodesFlowValidationDetails = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const MultipleNodeInputConnectionsFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      input: Schema_String.check(schemaPattern_51),
    }).annotate({
      identifier: "MultipleNodeInputConnectionsFlowValidationDetails",
    }),
  );

export type MultipleNodeInputConnectionsFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly input: typeof Schema_String.Type;
};

export const UnfulfilledNodeInputFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      input: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "UnfulfilledNodeInputFlowValidationDetails" }),
  );

export type UnfulfilledNodeInputFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly input: typeof Schema_String.Type;
};

export const UnsatisfiedConnectionConditionsFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
    }).annotate({
      identifier: "UnsatisfiedConnectionConditionsFlowValidationDetails",
    }),
  );

export type UnsatisfiedConnectionConditionsFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
};

export const UnspecifiedFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "UnspecifiedFlowValidationDetails" }),
  );

export type UnspecifiedFlowValidationDetails = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const UnknownNodeInputFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      input: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "UnknownNodeInputFlowValidationDetails" }),
  );

export type UnknownNodeInputFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly input: typeof Schema_String.Type;
};

export const UnknownNodeOutputFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      output: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "UnknownNodeOutputFlowValidationDetails" }),
  );

export type UnknownNodeOutputFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly output: typeof Schema_String.Type;
};

export const MissingLoopInputNodeFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loopNode: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "MissingLoopInputNodeFlowValidationDetails" }),
  );

export type MissingLoopInputNodeFlowValidationDetails = {
  readonly loopNode: typeof Schema_String.Type;
};

export const MissingLoopControllerNodeFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loopNode: Schema_String.check(schemaPattern_51),
    }).annotate({
      identifier: "MissingLoopControllerNodeFlowValidationDetails",
    }),
  );

export type MissingLoopControllerNodeFlowValidationDetails = {
  readonly loopNode: typeof Schema_String.Type;
};

export const MultipleLoopInputNodesFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loopNode: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "MultipleLoopInputNodesFlowValidationDetails" }),
  );

export type MultipleLoopInputNodesFlowValidationDetails = {
  readonly loopNode: typeof Schema_String.Type;
};

export const MultipleLoopControllerNodesFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      loopNode: Schema_String.check(schemaPattern_51),
    }).annotate({
      identifier: "MultipleLoopControllerNodesFlowValidationDetails",
    }),
  );

export type MultipleLoopControllerNodesFlowValidationDetails = {
  readonly loopNode: typeof Schema_String.Type;
};

export const InvalidLoopBoundaryFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connection: Schema_String.check(schemaPattern_52),
      source: Schema_String.check(schemaPattern_51),
      target: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "InvalidLoopBoundaryFlowValidationDetails" }),
  );

export type InvalidLoopBoundaryFlowValidationDetails = {
  readonly connection: typeof Schema_String.Type;
  readonly source: typeof Schema_String.Type;
  readonly target: typeof Schema_String.Type;
};

export const MetadataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetadataSourceType" }),
);

export type MetadataSourceType = typeof Schema_String.Type;

export const CustomS3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_68,
    ),
    bucketOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_50,
        ),
      ),
    ),
  }).annotate({ identifier: "CustomS3Location" }),
);

export type CustomS3Location = {
  readonly uri: typeof Schema_String.Type;
  readonly bucketOwnerAccountId?: typeof Schema_String.Type;
};

export const EnabledOrDisabledState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnabledOrDisabledState" }),
);

export type EnabledOrDisabledState = typeof Schema_String.Type;

export const DailySchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DailySchedule" }),
);

export type DailySchedule = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const WebCrawlerLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rateLimit: optionalKey(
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
    maxPages: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WebCrawlerLimits" }),
);

export type WebCrawlerLimits = {
  readonly rateLimit?: typeof Schema_Number.Type;
  readonly maxPages?: typeof Schema_Number.Type;
};

export const WebScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WebScopeType" }),
);

export type WebScopeType = typeof Schema_String.Type;

export const ConfluenceHostType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfluenceHostType" }),
);

export type ConfluenceHostType = typeof Schema_String.Type;

export const ConfluenceAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfluenceAuthType" }),
);

export type ConfluenceAuthType = typeof Schema_String.Type;

export const SalesforceAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SalesforceAuthType" }),
);

export type SalesforceAuthType = typeof Schema_String.Type;

export const SharePointHostType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SharePointHostType" }),
);

export type SharePointHostType = typeof Schema_String.Type;

export const SharePointAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SharePointAuthType" }),
);

export type SharePointAuthType = typeof Schema_String.Type;

export const HierarchicalChunkingLevelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxTokens: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(8192).annotate({
          expected: "a value less than or equal to 8192",
        }),
      ),
    }).annotate({ identifier: "HierarchicalChunkingLevelConfiguration" }),
  );

export type HierarchicalChunkingLevelConfiguration = {
  readonly maxTokens: typeof Schema_Number.Type;
};

export const StepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StepType" }),
);

export type StepType = typeof Schema_String.Type;

export const ParsingPrompt = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parsingPromptText: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10000),
    ),
  }).annotate({ identifier: "ParsingPrompt" }),
);

export type ParsingPrompt = {
  readonly parsingPromptText: typeof Schema_String.Type;
};

export const ParsingModality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParsingModality" }),
);

export type ParsingModality = typeof Schema_String.Type;

export const InputFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "InputFlowNodeConfiguration" }),
);

export type InputFlowNodeConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const OutputFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "OutputFlowNodeConfiguration" }),
);

export type OutputFlowNodeConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const LexFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    botAliasArn: Schema_String.annotate({ default: "" }).check(
      isMaxCodePoints(78),
      schemaPattern_70,
    ),
    localeId: Schema_String.annotate({ default: "" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(10),
    ),
  }).annotate({ identifier: "LexFlowNodeConfiguration" }),
);

export type LexFlowNodeConfiguration = {
  readonly botAliasArn: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const LambdaFunctionFlowNodeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lambdaArn: Schema_String.annotate({ default: "" }).check(
        isMaxCodePoints(2048),
        schemaPattern_71,
      ),
    }).annotate({ identifier: "LambdaFunctionFlowNodeConfiguration" }),
  );

export type LambdaFunctionFlowNodeConfiguration = {
  readonly lambdaArn: typeof Schema_String.Type;
};

export const AgentFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentAliasArn: Schema_String.annotate({ default: "" }).check(
      isMaxCodePoints(2048),
      schemaPattern_72,
    ),
  }).annotate({ identifier: "AgentFlowNodeConfiguration" }),
);

export type AgentFlowNodeConfiguration = {
  readonly agentAliasArn: typeof Schema_String.Type;
};

export const IteratorFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "IteratorFlowNodeConfiguration" }),
);

export type IteratorFlowNodeConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const CollectorFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "CollectorFlowNodeConfiguration" }),
);

export type CollectorFlowNodeConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InlineCodeFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      code: Schema_String.annotate({ format: "password", default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(5000000),
      ),
      language: suspend(
        (): Codec<SupportedLanguages> => SupportedLanguages,
      ).annotate({ default: "Python_3" }),
    }).annotate({ identifier: "InlineCodeFlowNodeConfiguration" }),
);

export type InlineCodeFlowNodeConfiguration = {
  readonly code: typeof Schema_String.Type;
  readonly language: SupportedLanguages;
};

export const LoopFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    definition: suspend((): Codec<FlowDefinition> => FlowDefinition),
  }).annotate({ identifier: "LoopFlowNodeConfiguration" }),
);

export type LoopFlowNodeConfiguration = {
  readonly definition: FlowDefinition;
};

export const LoopInputFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "LoopInputFlowNodeConfiguration" }),
);

export type LoopInputFlowNodeConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const FlowNodeIODataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowNodeIODataType" }),
);

export type FlowNodeIODataType = typeof Schema_String.Type;

export const FlowNodeInputCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowNodeInputCategory" }),
);

export type FlowNodeInputCategory = typeof Schema_String.Type;

export const FlowDataConnectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceOutput: Schema_String.check(schemaPattern_51),
      targetInput: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "FlowDataConnectionConfiguration" }),
);

export type FlowDataConnectionConfiguration = {
  readonly sourceOutput: typeof Schema_String.Type;
  readonly targetInput: typeof Schema_String.Type;
};

export const FlowConditionalConnectionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      condition: Schema_String.check(schemaPattern_51),
    }).annotate({ identifier: "FlowConditionalConnectionConfiguration" }),
  );

export type FlowConditionalConnectionConfiguration = {
  readonly condition: typeof Schema_String.Type;
};

export const PromptInputVariable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "PromptInputVariable" }),
);

export type PromptInputVariable = {
  readonly name?: typeof Schema_String.Type;
};

export const IncompatibleLoopNodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncompatibleLoopNodeType" }),
);

export type IncompatibleLoopNodeType = typeof Schema_String.Type;

export const AccessControlPrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessControlPrincipalType" }),
);

export type AccessControlPrincipalType = typeof Schema_String.Type;

export const AccessControlAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessControlAccess" }),
);

export type AccessControlAccess = typeof Schema_String.Type;

export const CustomSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomSourceType" }),
);

export type CustomSourceType = typeof Schema_String.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Schema_String.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof Schema_String.Type;

export const SeedUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_73)),
    ),
  }).annotate({ identifier: "SeedUrl" }),
);

export type SeedUrl = {
  readonly url?: typeof Schema_String.Type;
};

export const CrawlFilterConfigurationType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CrawlFilterConfigurationType" }),
);

export type CrawlFilterConfigurationType = typeof Schema_String.Type;

export const TransformationLambdaConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lambdaArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_37),
    }).annotate({ identifier: "TransformationLambdaConfiguration" }),
  );

export type TransformationLambdaConfiguration = {
  readonly lambdaArn: typeof Schema_String.Type;
};

export const EnrichmentStrategyMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnrichmentStrategyMethod" }),
);

export type EnrichmentStrategyMethod = typeof Schema_String.Type;

export const KnowledgeBasePromptTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      textPromptTemplate: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(100000),
          ),
        ),
      ),
    }).annotate({ identifier: "KnowledgeBasePromptTemplate" }),
);

export type KnowledgeBasePromptTemplate = {
  readonly textPromptTemplate?: typeof Schema_String.Type;
};

export const FlowCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_51),
    expression: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
      ),
    ),
  }).annotate({ identifier: "FlowCondition" }),
);

export type FlowCondition = {
  readonly name: typeof Schema_String.Type;
  readonly expression?: typeof Schema_String.Type;
};

export const SupportedLanguages: Codec<SupportedLanguages> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SupportedLanguages" }),
  );

export type SupportedLanguages = typeof Schema_String.Type;

export const EmbeddingDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmbeddingDataType" }),
);

export type EmbeddingDataType = typeof Schema_String.Type;

export const SupplementalDataStorageLocationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SupplementalDataStorageLocationType",
    }),
  );

export type SupplementalDataStorageLocationType = typeof Schema_String.Type;

export const RedshiftQueryEngineStorageType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RedshiftQueryEngineStorageType" }),
);

export type RedshiftQueryEngineStorageType = typeof Schema_String.Type;

export const RedshiftQueryEngineAwsDataCatalogStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableNames: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(200),
          schemaPattern_74,
        ),
      ).check(isMinLength(1), isMaxLength(1000)),
    }).annotate({
      identifier: "RedshiftQueryEngineAwsDataCatalogStorageConfiguration",
    }),
  );

export type RedshiftQueryEngineAwsDataCatalogStorageConfiguration = {
  readonly tableNames: ReadonlyArray<typeof Schema_String.Type>;
};

export const RedshiftQueryEngineRedshiftStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      databaseName: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    }).annotate({
      identifier: "RedshiftQueryEngineRedshiftStorageConfiguration",
    }),
  );

export type RedshiftQueryEngineRedshiftStorageConfiguration = {
  readonly databaseName: typeof Schema_String.Type;
};

export const RedshiftQueryEngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RedshiftQueryEngineType" }),
);

export type RedshiftQueryEngineType = typeof Schema_String.Type;

export const CachePointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CachePointType" }),
);

export type CachePointType = typeof Schema_String.Type;

export const ConversationRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConversationRole" }),
);

export type ConversationRole = typeof Schema_String.Type;

export const MetadataValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetadataValueType" }),
);

export type MetadataValueType = typeof Schema_String.Type;

export const InlineContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InlineContentType" }),
);

export type InlineContentType = typeof Schema_String.Type;

export const ByteContentDoc = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mimeType: Schema_String.check(schemaPattern_76),
    data: Schema_String.check(isMinLength(1), isMaxCodePoints(5242880)),
  }).annotate({ identifier: "ByteContentDoc" }),
);

export type ByteContentDoc = {
  readonly mimeType: typeof Schema_String.Type;
  readonly data: typeof Schema_String.Type;
};

export const TextContentDoc = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(5242880),
    ),
  }).annotate({ identifier: "TextContentDoc" }),
);

export type TextContentDoc = {
  readonly data: typeof Schema_String.Type;
};

export const LastDayOfMonth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "LastDayOfMonth" }),
);

export type LastDayOfMonth = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const PatternObjectFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    objectType: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(50),
    ),
    inclusionFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        )
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(25)),
      ),
    ),
    exclusionFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        )
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "PatternObjectFilter" }),
);

export type PatternObjectFilter = {
  readonly objectType: typeof Schema_String.Type;
  readonly inclusionFilters?: ReadonlyArray<typeof Schema_String.Type>;
  readonly exclusionFilters?: ReadonlyArray<typeof Schema_String.Type>;
};

export const VectorSearchRerankingConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "VectorSearchRerankingConfigurationType",
    }),
  );

export type VectorSearchRerankingConfigurationType = typeof Schema_String.Type;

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

export const PerformanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    latency: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<PerformanceConfigLatency> => PerformanceConfigLatency,
        ).annotate({ default: "standard" }),
      ),
    ),
  }).annotate({ identifier: "PerformanceConfiguration" }),
);

export type PerformanceConfiguration = {
  readonly latency?: PerformanceConfigLatency;
};

export const PromptFlowNodeResourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      promptArn: Schema_String.annotate({ default: "" }).check(
        schemaPattern_77,
      ),
    }).annotate({ identifier: "PromptFlowNodeResourceConfiguration" }),
  );

export type PromptFlowNodeResourceConfiguration = {
  readonly promptArn: typeof Schema_String.Type;
};

export const StorageFlowNodeS3Configuration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bucketName: Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(63),
        schemaPattern_79,
      ),
    }).annotate({ identifier: "StorageFlowNodeS3Configuration" }),
);

export type StorageFlowNodeS3Configuration = {
  readonly bucketName: typeof Schema_String.Type;
};

export const RetrievalFlowNodeS3Configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bucketName: Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(63),
        schemaPattern_79,
      ),
    }).annotate({ identifier: "RetrievalFlowNodeS3Configuration" }),
  );

export type RetrievalFlowNodeS3Configuration = {
  readonly bucketName: typeof Schema_String.Type;
};

export const AudioSegmentationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fixedLengthDuration: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    }).annotate({ identifier: "AudioSegmentationConfiguration" }),
);

export type AudioSegmentationConfiguration = {
  readonly fixedLengthDuration: typeof Schema_Number.Type;
};

export const VideoSegmentationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fixedLengthDuration: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    }).annotate({ identifier: "VideoSegmentationConfiguration" }),
);

export type VideoSegmentationConfiguration = {
  readonly fixedLengthDuration: typeof Schema_Number.Type;
};

export const CuratedQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    naturalLanguage: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    sql: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }).annotate({ identifier: "CuratedQuery" }),
);

export type CuratedQuery = {
  readonly naturalLanguage: typeof Schema_String.Type;
  readonly sql: typeof Schema_String.Type;
};

export const AutoToolChoice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AutoToolChoice" }),
);

export type AutoToolChoice = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const AnyToolChoice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AnyToolChoice" }),
);

export type AnyToolChoice = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const SpecificToolChoice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_81,
    ),
  }).annotate({ identifier: "SpecificToolChoice" }),
);

export type SpecificToolChoice = {
  readonly name: typeof Schema_String.Type;
};

export const PerformanceConfigLatency: Codec<PerformanceConfigLatency> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PerformanceConfigLatency" }),
  );

export type PerformanceConfigLatency = typeof Schema_String.Type;

export const RedshiftServerlessAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RedshiftServerlessAuthType" }),
);

export type RedshiftServerlessAuthType = typeof Schema_String.Type;

export const RedshiftProvisionedAuthType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RedshiftProvisionedAuthType" }),
);

export type RedshiftProvisionedAuthType = typeof Schema_String.Type;

export const IncludeExclude = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncludeExclude" }),
);

export type IncludeExclude = typeof Schema_String.Type;

export const ToolInputSchema = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        json: Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "json" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolInputSchema" }),
);

export type ToolInputSchema = {
  readonly json: typeof Json.Type;
};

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

export const AssociateAgentCollaboratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_2,
      ),
      agentDescriptor: AgentDescriptor,
      collaboratorName: Schema_String.check(schemaPattern_3),
      collaborationInstruction: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(4000)),
      relayConversationHistory: optionalKey(
        optionalRestJsonMember(RelayConversationHistory),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type AssociateAgentCollaboratorRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly agentDescriptor: AgentDescriptor;
  readonly collaboratorName: typeof Schema_String.Type;
  readonly collaborationInstruction: typeof Schema_String.Type;
  readonly relayConversationHistory?: RelayConversationHistory;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateAgentCollaboratorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_2,
      ),
      collaboratorId: Schema_String.check(schemaPattern),
      agentDescriptor: AgentDescriptor,
      collaboratorName: Schema_String.check(schemaPattern_3),
      collaborationInstruction: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(4000)),
      relayConversationHistory: optionalKey(
        optionalRestJsonMember(RelayConversationHistory),
      ),
    }),
);

export type UpdateAgentCollaboratorRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly collaboratorId: typeof Schema_String.Type;
  readonly agentDescriptor: AgentDescriptor;
  readonly collaboratorName: typeof Schema_String.Type;
  readonly collaborationInstruction: typeof Schema_String.Type;
  readonly relayConversationHistory?: RelayConversationHistory;
};

export const AgentCollaborator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_16,
    ),
    agentDescriptor: AgentDescriptor,
    collaboratorId: Schema_String.check(schemaPattern),
    collaborationInstruction: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(4000)),
    collaboratorName: Schema_String.check(schemaPattern_3),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    relayConversationHistory: optionalKey(
      optionalRestJsonMember(RelayConversationHistory),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "AgentCollaborator" }),
);

export type AgentCollaborator = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly agentDescriptor: AgentDescriptor;
  readonly collaboratorId: typeof Schema_String.Type;
  readonly collaborationInstruction: typeof Schema_String.Type;
  readonly collaboratorName: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly relayConversationHistory?: RelayConversationHistory;
  readonly clientToken?: typeof Schema_String.Type;
};

export const AgentCollaboratorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_16,
    ),
    collaboratorId: Schema_String.check(schemaPattern),
    agentDescriptor: AgentDescriptor,
    collaborationInstruction: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(4000)),
    relayConversationHistory: RelayConversationHistory,
    collaboratorName: Schema_String.check(schemaPattern_3),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AgentCollaboratorSummary" }),
);

export type AgentCollaboratorSummary = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly collaboratorId: typeof Schema_String.Type;
  readonly agentDescriptor: AgentDescriptor;
  readonly collaborationInstruction: typeof Schema_String.Type;
  readonly relayConversationHistory: RelayConversationHistory;
  readonly collaboratorName: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const AssociateAgentKnowledgeBaseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_2,
      ),
      knowledgeBaseId: Schema_String.check(schemaPattern),
      description: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      knowledgeBaseState: optionalKey(
        optionalRestJsonMember(KnowledgeBaseState),
      ),
    }),
  );

export type AssociateAgentKnowledgeBaseRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly knowledgeBaseState?: KnowledgeBaseState;
};

export const UpdateAgentKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_2,
      ),
      knowledgeBaseId: Schema_String.check(schemaPattern),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      knowledgeBaseState: optionalKey(
        optionalRestJsonMember(KnowledgeBaseState),
      ),
    }),
);

export type UpdateAgentKnowledgeBaseRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly knowledgeBaseState?: KnowledgeBaseState;
};

export const AgentKnowledgeBase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_16,
    ),
    knowledgeBaseId: Schema_String.check(schemaPattern),
    description: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    knowledgeBaseState: KnowledgeBaseState,
  }).annotate({ identifier: "AgentKnowledgeBase" }),
);

export type AgentKnowledgeBase = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly knowledgeBaseState: KnowledgeBaseState;
};

export const AgentKnowledgeBaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    knowledgeBaseState: KnowledgeBaseState,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AgentKnowledgeBaseSummary" }),
);

export type AgentKnowledgeBaseSummary = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly knowledgeBaseState: KnowledgeBaseState;
  readonly updatedAt: typeof Schema_String.Type;
};

export const CreatePromptVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promptIdentifier: Schema_String.check(schemaPattern_17),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreatePromptVersionRequest = {
  readonly promptIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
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
      schemaPattern_34,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagsMap;
};

export const ActionGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionGroupId: Schema_String.check(schemaPattern),
    actionGroupName: Schema_String.check(schemaPattern_3),
    actionGroupState: ActionGroupState,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ActionGroupSummary" }),
);

export type ActionGroupSummary = {
  readonly actionGroupId: typeof Schema_String.Type;
  readonly actionGroupName: typeof Schema_String.Type;
  readonly actionGroupState: ActionGroupState;
  readonly description?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const CreateAgentAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentAliasName: Schema_String.check(schemaPattern_3),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    routingConfiguration: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AgentAliasRoutingConfigurationListItem).check(
          isMaxLength(1),
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateAgentAliasRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentAliasName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration?: ReadonlyArray<AgentAliasRoutingConfigurationListItem>;
  readonly tags?: TagsMap;
};

export const AgentAliasHistoryEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    routingConfiguration: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AgentAliasRoutingConfigurationListItem).check(
          isMaxLength(1),
        ),
      ),
    ),
    endDate: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startDate: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AgentAliasHistoryEvent" }),
);

export type AgentAliasHistoryEvent = {
  readonly routingConfiguration?: ReadonlyArray<AgentAliasRoutingConfigurationListItem>;
  readonly endDate?: typeof Schema_String.Type;
  readonly startDate?: typeof Schema_String.Type;
};

export const PrepareFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    status: FlowStatus,
  }),
);

export type PrepareFlowResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly status: FlowStatus;
};

export const FlowVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    arn: Schema_String.check(schemaPattern_10),
    status: FlowStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    version: Schema_String.check(schemaPattern_14),
  }).annotate({ identifier: "FlowVersionSummary" }),
);

export type FlowVersionSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: FlowStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
};

export const FlowSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    id: Schema_String.check(schemaPattern),
    arn: Schema_String.check(schemaPattern_10),
    status: FlowStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    version: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(5),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "FlowSummary" }),
);

export type FlowSummary = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: FlowStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
};

export const CreateRetrievalInstructionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_3,
      ),
      instruction: RetrievalInstructionContent,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
      customerEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateRetrievalInstructionRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly instruction: RetrievalInstructionContent;
  readonly description?: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const UpdateRetrievalInstructionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
      ),
      instruction: RetrievalInstructionContent,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
    }),
  );

export type UpdateRetrievalInstructionRequest = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly instruction: RetrievalInstructionContent;
  readonly description?: typeof Schema_String.Type;
};

export const ListRetrievalInstructionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(RetrievalInstructionStatus)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListRetrievalInstructionsRequest = {
  readonly status?: RetrievalInstructionStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateRetrievalInstructionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
      ),
      retrievalInstructionArn: Schema_String.check(schemaPattern_19),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_3,
      ),
      status: RetrievalInstructionStatus,
      lastTransitionStatus: RetrievalInstructionLastTransitionStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateRetrievalInstructionResponseContent = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly retrievalInstructionArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: RetrievalInstructionStatus;
  readonly lastTransitionStatus: RetrievalInstructionLastTransitionStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateRetrievalInstructionResponseContent =
  CreateRetrievalInstructionResponseContent;

export type UpdateRetrievalInstructionResponseContent = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly retrievalInstructionArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: RetrievalInstructionStatus;
  readonly lastTransitionStatus: RetrievalInstructionLastTransitionStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const RetrievalInstructionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
      ),
      retrievalInstructionArn: Schema_String.check(schemaPattern_19),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_3,
      ),
      status: RetrievalInstructionStatus,
      lastTransitionStatus: RetrievalInstructionLastTransitionStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
    }).annotate({ identifier: "RetrievalInstructionSummary" }),
);

export type RetrievalInstructionSummary = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly retrievalInstructionArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: RetrievalInstructionStatus;
  readonly lastTransitionStatus: RetrievalInstructionLastTransitionStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const CreateVpcConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      vpcId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_21,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_22,
        ),
      ).check(isMinLength(1), isMaxLength(6)),
      resourceTarget: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      protocol: VpcProtocol,
      resolutionMode: VpcResolutionMode,
      hostHeader: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_23,
          ),
        ),
      ),
      tlsServerName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_24,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_25,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_26,
          ),
        ),
      ),
    }),
);

export type CreateVpcConfigurationRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly resourceTarget: typeof Schema_String.Type;
  readonly port: typeof Schema_Number.Type;
  readonly protocol: VpcProtocol;
  readonly resolutionMode: VpcResolutionMode;
  readonly hostHeader?: typeof Schema_String.Type;
  readonly tlsServerName?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const CreateVpcConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcConfigurationId: Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(32),
        schemaPattern_27,
      ),
      status: VpcConfigurationStatus,
    }),
  );

export type CreateVpcConfigurationResponseContent = {
  readonly vpcConfigurationId: typeof Schema_String.Type;
  readonly status: VpcConfigurationStatus;
};

export const DeleteVpcConfigurationResponseContent =
  CreateVpcConfigurationResponseContent;

export type DeleteVpcConfigurationResponseContent = {
  readonly vpcConfigurationId: typeof Schema_String.Type;
  readonly status: VpcConfigurationStatus;
};

export const ListVpcConfigurationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      statusFilter: optionalKey(optionalRestJsonMember(VpcConfigurationStatus)),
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
            schemaPattern_33,
          ),
        ),
      ),
    }),
);

export type ListVpcConfigurationsRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly statusFilter?: VpcConfigurationStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcConfigurationId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_27,
    ),
    status: VpcConfigurationStatus,
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    vpcId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_21,
    ),
    subnetIds: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_22,
      ),
    ).check(isMinLength(1), isMaxLength(6)),
    resourceTarget: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    protocol: VpcProtocol,
    resolutionMode: VpcResolutionMode,
    hostHeader: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_23,
        ),
      ),
    ),
    tlsServerName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern_24,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_25,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_26,
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = {
  readonly vpcConfigurationId: typeof Schema_String.Type;
  readonly status: VpcConfigurationStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly resourceTarget: typeof Schema_String.Type;
  readonly port: typeof Schema_Number.Type;
  readonly protocol: VpcProtocol;
  readonly resolutionMode: VpcResolutionMode;
  readonly hostHeader?: typeof Schema_String.Type;
  readonly tlsServerName?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const VpcConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcConfigurationId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_27,
    ),
    status: VpcConfigurationStatus,
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    vpcId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_21,
    ),
    resourceTarget: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    protocol: VpcProtocol,
    resolutionMode: VpcResolutionMode,
    hostHeader: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_23,
        ),
      ),
    ),
    tlsServerName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern_24,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_25,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_26,
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "VpcConfigurationSummary" }),
);

export type VpcConfigurationSummary = {
  readonly vpcConfigurationId: typeof Schema_String.Type;
  readonly status: VpcConfigurationStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly vpcId: typeof Schema_String.Type;
  readonly resourceTarget: typeof Schema_String.Type;
  readonly port: typeof Schema_Number.Type;
  readonly protocol: VpcProtocol;
  readonly resolutionMode: VpcResolutionMode;
  readonly hostHeader?: typeof Schema_String.Type;
  readonly tlsServerName?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
};

export const DeleteAgentResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentStatus: AgentStatus,
  }),
);

export type DeleteAgentResponseContent = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentStatus: AgentStatus;
};

export const DeleteAgentVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(schemaPattern_14),
      agentStatus: AgentStatus,
    }),
  );

export type DeleteAgentVersionResponseContent = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly agentStatus: AgentStatus;
};

export const PrepareAgentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentStatus: AgentStatus,
      agentVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_16,
      ),
      preparedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type PrepareAgentResponseContent = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentStatus: AgentStatus;
  readonly agentVersion: typeof Schema_String.Type;
  readonly preparedAt: typeof Schema_String.Type;
};

export const AgentVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentName: Schema_String.check(schemaPattern_3),
    agentStatus: AgentStatus,
    agentVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_16,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    guardrailConfiguration: optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
  }).annotate({ identifier: "AgentVersionSummary" }),
);

export type AgentVersionSummary = {
  readonly agentName: typeof Schema_String.Type;
  readonly agentStatus: AgentStatus;
  readonly agentVersion: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly guardrailConfiguration?: GuardrailConfiguration;
};

export const AgentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentName: Schema_String.check(schemaPattern_3),
    agentStatus: AgentStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    latestAgentVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_16,
        ),
      ),
    ),
    guardrailConfiguration: optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
  }).annotate({ identifier: "AgentSummary" }),
);

export type AgentSummary = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentName: typeof Schema_String.Type;
  readonly agentStatus: AgentStatus;
  readonly description?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly latestAgentVersion?: typeof Schema_String.Type;
  readonly guardrailConfiguration?: GuardrailConfiguration;
};

export const DeleteAgentAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentAliasId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_28,
      ),
      agentAliasStatus: AgentAliasStatus,
    }),
);

export type DeleteAgentAliasResponseContent = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentAliasId: typeof Schema_String.Type;
  readonly agentAliasStatus: AgentAliasStatus;
};

export const DeleteDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      dataSourceId: Schema_String.check(schemaPattern),
      status: DataSourceStatus,
    }),
);

export type DeleteDataSourceResponseContent = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly status: DataSourceStatus;
};

export const DataSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    dataSourceId: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    status: DataSourceStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "DataSourceSummary" }),
);

export type DataSourceSummary = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: DataSourceStatus;
  readonly description?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeleteKnowledgeBaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      status: KnowledgeBaseStatus,
    }),
  );

export type DeleteKnowledgeBaseResponseContent = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly status: KnowledgeBaseStatus;
};

export const KnowledgeBaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    status: KnowledgeBaseStatus,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "KnowledgeBaseSummary" }),
);

export type KnowledgeBaseSummary = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: KnowledgeBaseStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowIdentifier: Schema_String.check(schemaPattern_11),
    includedData: optionalKey(optionalRestJsonMember(IncludedData)),
  }),
);

export type GetFlowRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly includedData?: IncludedData;
};

export const GetFlowVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowIdentifier: Schema_String.check(schemaPattern_11),
    flowVersion: Schema_String.check(schemaPattern_14),
    includedData: optionalKey(optionalRestJsonMember(IncludedData)),
  }),
);

export type GetFlowVersionRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowVersion: typeof Schema_String.Type;
  readonly includedData?: IncludedData;
};

export const GetPromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promptIdentifier: Schema_String.check(schemaPattern_17),
    promptVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_16,
        ),
      ),
    ),
    includedData: optionalKey(optionalRestJsonMember(IncludedData)),
  }),
);

export type GetPromptRequest = {
  readonly promptIdentifier: typeof Schema_String.Type;
  readonly promptVersion?: typeof Schema_String.Type;
  readonly includedData?: IncludedData;
};

export const ListPromptsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promptSummaries: Schema_Array(PromptSummary).check(isMaxLength(10)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_33,
        ),
      ),
    ),
  }),
);

export type ListPromptsResponseContent = {
  readonly promptSummaries: ReadonlyArray<PromptSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRetrievalInstructionVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionVersionSummaries: Schema_Array(
        RetrievalInstructionVersionSummary,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListRetrievalInstructionVersionsResponseContent = {
  readonly retrievalInstructionVersionSummaries: ReadonlyArray<RetrievalInstructionVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateAgentAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentAliasId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_28,
    ),
    agentAliasName: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    routingConfiguration: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AgentAliasRoutingConfigurationListItem).check(
          isMaxLength(1),
        ),
      ),
    ),
    aliasInvocationState: optionalKey(
      optionalRestJsonMember(AliasInvocationState),
    ),
  }),
);

export type UpdateAgentAliasRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentAliasId: typeof Schema_String.Type;
  readonly agentAliasName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration?: ReadonlyArray<AgentAliasRoutingConfigurationListItem>;
  readonly aliasInvocationState?: AliasInvocationState;
};

export const AgentAliasSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentAliasId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_28,
    ),
    agentAliasName: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    routingConfiguration: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AgentAliasRoutingConfigurationListItem).check(
          isMaxLength(1),
        ),
      ),
    ),
    agentAliasStatus: AgentAliasStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    aliasInvocationState: optionalKey(
      optionalRestJsonMember(AliasInvocationState),
    ),
  }).annotate({ identifier: "AgentAliasSummary" }),
);

export type AgentAliasSummary = {
  readonly agentAliasId: typeof Schema_String.Type;
  readonly agentAliasName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration?: ReadonlyArray<AgentAliasRoutingConfigurationListItem>;
  readonly agentAliasStatus: AgentAliasStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly aliasInvocationState?: AliasInvocationState;
};

export const CustomOrchestration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executor: optionalKey(optionalRestJsonMember(OrchestrationExecutor)),
  }).annotate({ identifier: "CustomOrchestration" }),
);

export type CustomOrchestration = {
  readonly executor?: OrchestrationExecutor;
};

export const MemoryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabledMemoryTypes: Schema_Array(MemoryType).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    storageDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 30 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(365).annotate({
            expected: "a value less than or equal to 365",
          }),
        ),
      ),
    ),
    sessionSummaryConfiguration: optionalKey(
      optionalRestJsonMember(SessionSummaryConfiguration),
    ),
  }).annotate({ identifier: "MemoryConfiguration" }),
);

export type MemoryConfiguration = {
  readonly enabledMemoryTypes: ReadonlyArray<MemoryType>;
  readonly storageDays?: typeof Schema_Number.Type;
  readonly sessionSummaryConfiguration?: SessionSummaryConfiguration;
};

export const ActionGroupExecutor = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        lambda: Schema_String.check(isMaxCodePoints(2048), schemaPattern_37),
      }).annotate({ title: "lambda" }),
      Struct({
        customControl: CustomControlMethod,
      }).annotate({ title: "customControl" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ActionGroupExecutor" }),
);

export type ActionGroupExecutor =
  | {
      readonly lambda: typeof Schema_String.Type;
    }
  | {
      readonly customControl: CustomControlMethod;
    };

export const APISchema = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3: S3Identifier,
      }).annotate({ title: "s3" }),
      Struct({
        payload: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "payload" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "APISchema" }),
);

export type APISchema =
  | {
      readonly s3: S3Identifier;
    }
  | {
      readonly payload: typeof Schema_String.Type;
    };

export const FlowAliasConcurrencyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: ConcurrencyType,
      maxConcurrency: optionalKey(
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
    }).annotate({ identifier: "FlowAliasConcurrencyConfiguration" }),
  );

export type FlowAliasConcurrencyConfiguration = {
  readonly type: ConcurrencyType;
  readonly maxConcurrency?: typeof Schema_Number.Type;
};

export const IntermediateStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Location: S3Location,
  }).annotate({ identifier: "IntermediateStorage" }),
);

export type IntermediateStorage = {
  readonly s3Location: S3Location;
};

export const S3Content = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Location: S3Location,
  }).annotate({ identifier: "S3Content" }),
);

export type S3Content = {
  readonly s3Location: S3Location;
};

export const DocumentIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSourceType: ContentDataSourceType,
    s3: optionalKey(optionalRestJsonMember(S3Location)),
    custom: optionalKey(optionalRestJsonMember(CustomDocumentIdentifier)),
  }).annotate({ identifier: "DocumentIdentifier" }),
);

export type DocumentIdentifier = {
  readonly dataSourceType: ContentDataSourceType;
  readonly s3?: S3Location;
  readonly custom?: CustomDocumentIdentifier;
};

export const IngestionJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    dataSourceId: Schema_String.check(schemaPattern),
    ingestionJobId: Schema_String.check(schemaPattern),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    status: IngestionJobStatus,
    statistics: optionalKey(optionalRestJsonMember(IngestionJobStatistics)),
    failureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
          isMaxLength(2048),
        ),
      ),
    ),
    startedAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    textReadyAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "IngestionJob" }),
);

export type IngestionJob = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly ingestionJobId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: IngestionJobStatus;
  readonly statistics?: IngestionJobStatistics;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly startedAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly textReadyAt?: typeof Schema_String.Type;
};

export const IngestionJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    dataSourceId: Schema_String.check(schemaPattern),
    ingestionJobId: Schema_String.check(schemaPattern),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    status: IngestionJobStatus,
    startedAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    textReadyAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statistics: optionalKey(optionalRestJsonMember(IngestionJobStatistics)),
  }).annotate({ identifier: "IngestionJobSummary" }),
);

export type IngestionJobSummary = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly ingestionJobId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: IngestionJobStatus;
  readonly startedAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly textReadyAt?: typeof Schema_String.Type;
  readonly statistics?: IngestionJobStatistics;
};

export const RetrievalInstructionFailureReason =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fieldName: optionalKey(
        optionalRestJsonMember(RetrievalInstructionFieldName),
      ),
      code: RetrievalInstructionFailureReasonCode,
      message: Schema_String,
    }).annotate({ identifier: "RetrievalInstructionFailureReason" }),
  );

export type RetrievalInstructionFailureReason = {
  readonly fieldName?: RetrievalInstructionFieldName;
  readonly code: RetrievalInstructionFailureReasonCode;
  readonly message: typeof Schema_String.Type;
};

export const IngestionJobFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: IngestionJobFilterAttribute,
    operator: IngestionJobFilterOperator,
    values: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(100),
        schemaPattern_45,
      ),
    ).check(isMinLength(0), isMaxLength(10)),
  }).annotate({ identifier: "IngestionJobFilter" }),
);

export type IngestionJobFilter = {
  readonly attribute: IngestionJobFilterAttribute;
  readonly operator: IngestionJobFilterOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const IngestionJobSortBy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: IngestionJobSortByAttribute,
    order: SortOrder,
  }).annotate({ identifier: "IngestionJobSortBy" }),
);

export type IngestionJobSortBy = {
  readonly attribute: IngestionJobSortByAttribute;
  readonly order: SortOrder;
};

export const MetadataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(200),
      schemaPattern_46,
    ),
    type: FieldType,
    searchability: SearchableStatus,
  }).annotate({ identifier: "MetadataConfiguration" }),
);

export type MetadataConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly type: FieldType;
  readonly searchability: SearchableStatus;
};

export const PromptConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promptType: optionalKey(optionalRestJsonMember(PromptType)),
    promptCreationMode: optionalKey(optionalRestJsonMember(CreationMode)),
    promptState: optionalKey(optionalRestJsonMember(PromptState)),
    basePromptTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(100000),
        ),
      ),
    ),
    inferenceConfiguration: optionalKey(
      optionalRestJsonMember(InferenceConfiguration),
    ),
    parserMode: optionalKey(optionalRestJsonMember(CreationMode)),
    foundationModel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    additionalModelRequestFields: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "PromptConfiguration" }),
);

export type PromptConfiguration = {
  readonly promptType?: PromptType;
  readonly promptCreationMode?: CreationMode;
  readonly promptState?: PromptState;
  readonly basePromptTemplate?: typeof Schema_String.Type;
  readonly inferenceConfiguration?: InferenceConfiguration;
  readonly parserMode?: CreationMode;
  readonly foundationModel?: typeof Schema_String.Type;
  readonly additionalModelRequestFields?: typeof Json.Type;
};

export const OpenSearchServerlessConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      collectionArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_54,
      ),
      vectorIndexName: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_45,
      ),
      fieldMapping: OpenSearchServerlessFieldMapping,
    }).annotate({ identifier: "OpenSearchServerlessConfiguration" }),
  );

export type OpenSearchServerlessConfiguration = {
  readonly collectionArn: typeof Schema_String.Type;
  readonly vectorIndexName: typeof Schema_String.Type;
  readonly fieldMapping: OpenSearchServerlessFieldMapping;
};

export const OpenSearchManagedClusterConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainEndpoint: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_55,
      ),
      domainArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_56),
      vectorIndexName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_57,
      ),
      fieldMapping: OpenSearchManagedClusterFieldMapping,
    }).annotate({ identifier: "OpenSearchManagedClusterConfiguration" }),
  );

export type OpenSearchManagedClusterConfiguration = {
  readonly domainEndpoint: typeof Schema_String.Type;
  readonly domainArn: typeof Schema_String.Type;
  readonly vectorIndexName: typeof Schema_String.Type;
  readonly fieldMapping: OpenSearchManagedClusterFieldMapping;
};

export const PineconeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionString: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_45,
    ),
    credentialsSecretArn: Schema_String.check(schemaPattern_58),
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      ),
    ),
    fieldMapping: PineconeFieldMapping,
  }).annotate({ identifier: "PineconeConfiguration" }),
);

export type PineconeConfiguration = {
  readonly connectionString: typeof Schema_String.Type;
  readonly credentialsSecretArn: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
  readonly fieldMapping: PineconeFieldMapping;
};

export const RedisEnterpriseCloudConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpoint: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      vectorIndexName: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_45,
      ),
      credentialsSecretArn: Schema_String.check(schemaPattern_58),
      fieldMapping: RedisEnterpriseCloudFieldMapping,
    }).annotate({ identifier: "RedisEnterpriseCloudConfiguration" }),
  );

export type RedisEnterpriseCloudConfiguration = {
  readonly endpoint: typeof Schema_String.Type;
  readonly vectorIndexName: typeof Schema_String.Type;
  readonly credentialsSecretArn: typeof Schema_String.Type;
  readonly fieldMapping: RedisEnterpriseCloudFieldMapping;
};

export const RdsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_59),
    credentialsSecretArn: Schema_String.check(schemaPattern_58),
    databaseName: Schema_String.check(isMaxCodePoints(63), schemaPattern_60),
    tableName: Schema_String.check(isMaxCodePoints(63), schemaPattern_61),
    fieldMapping: RdsFieldMapping,
  }).annotate({ identifier: "RdsConfiguration" }),
);

export type RdsConfiguration = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly credentialsSecretArn: typeof Schema_String.Type;
  readonly databaseName: typeof Schema_String.Type;
  readonly tableName: typeof Schema_String.Type;
  readonly fieldMapping: RdsFieldMapping;
};

export const MongoDbAtlasConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpoint: Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
    databaseName: Schema_String.check(isMaxCodePoints(63), schemaPattern_45),
    collectionName: Schema_String.check(isMaxCodePoints(63), schemaPattern_45),
    vectorIndexName: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_45,
    ),
    credentialsSecretArn: Schema_String.check(schemaPattern_58),
    fieldMapping: MongoDbAtlasFieldMapping,
    endpointServiceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_62,
        ),
      ),
    ),
    textIndexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_45),
      ),
    ),
  }).annotate({ identifier: "MongoDbAtlasConfiguration" }),
);

export type MongoDbAtlasConfiguration = {
  readonly endpoint: typeof Schema_String.Type;
  readonly databaseName: typeof Schema_String.Type;
  readonly collectionName: typeof Schema_String.Type;
  readonly vectorIndexName: typeof Schema_String.Type;
  readonly credentialsSecretArn: typeof Schema_String.Type;
  readonly fieldMapping: MongoDbAtlasFieldMapping;
  readonly endpointServiceName?: typeof Schema_String.Type;
  readonly textIndexName?: typeof Schema_String.Type;
};

export const NeptuneAnalyticsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      graphArn: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_63,
      ),
      fieldMapping: NeptuneAnalyticsFieldMapping,
    }).annotate({ identifier: "NeptuneAnalyticsConfiguration" }),
);

export type NeptuneAnalyticsConfiguration = {
  readonly graphArn: typeof Schema_String.Type;
  readonly fieldMapping: NeptuneAnalyticsFieldMapping;
};

export const PromptInferenceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          text: PromptModelInferenceConfiguration,
        }).annotate({ title: "text" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PromptInferenceConfiguration" }),
);

export type PromptInferenceConfiguration = {
  readonly text: PromptModelInferenceConfiguration;
};

export const PromptGenAiResource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agent: PromptAgentResource,
      }).annotate({ title: "agent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PromptGenAiResource", format: "password" }),
);

export type PromptGenAiResource = {
  readonly agent: PromptAgentResource;
};

export const DeletionProtectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deletionProtectionStatus: EnabledOrDisabledState,
      deletionProtectionThreshold: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 15 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DeletionProtectionConfiguration" }),
);

export type DeletionProtectionConfiguration = {
  readonly deletionProtectionStatus: EnabledOrDisabledState;
  readonly deletionProtectionThreshold?: typeof Schema_Number.Type;
};

export const ImageExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      imageExtractionStatus: EnabledOrDisabledState,
    }).annotate({ identifier: "ImageExtractionConfiguration" }),
);

export type ImageExtractionConfiguration = {
  readonly imageExtractionStatus: EnabledOrDisabledState;
};

export const AudioExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      audioExtractionStatus: EnabledOrDisabledState,
    }).annotate({ identifier: "AudioExtractionConfiguration" }),
);

export type AudioExtractionConfiguration = {
  readonly audioExtractionStatus: EnabledOrDisabledState;
};

export const VideoExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      videoExtractionStatus: EnabledOrDisabledState,
    }).annotate({ identifier: "VideoExtractionConfiguration" }),
);

export type VideoExtractionConfiguration = {
  readonly videoExtractionStatus: EnabledOrDisabledState;
};

export const WebCrawlerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    crawlerLimits: optionalKey(optionalRestJsonMember(WebCrawlerLimits)),
    inclusionFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        )
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(25)),
      ),
    ),
    exclusionFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        )
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(25)),
      ),
    ),
    scope: optionalKey(optionalRestJsonMember(WebScopeType)),
    userAgent: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(15),
          isMaxCodePoints(40),
        ),
      ),
    ),
    userAgentHeader: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(61),
          isMaxCodePoints(86),
        ),
      ),
    ),
  }).annotate({ identifier: "WebCrawlerConfiguration" }),
);

export type WebCrawlerConfiguration = {
  readonly crawlerLimits?: WebCrawlerLimits;
  readonly inclusionFilters?: ReadonlyArray<typeof Schema_String.Type>;
  readonly exclusionFilters?: ReadonlyArray<typeof Schema_String.Type>;
  readonly scope?: WebScopeType;
  readonly userAgent?: typeof Schema_String.Type;
  readonly userAgentHeader?: typeof Schema_String.Type;
};

export const ConfluenceSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      hostUrl: Schema_String.check(schemaPattern_65),
      hostType: ConfluenceHostType,
      authType: ConfluenceAuthType,
      credentialsSecretArn: Schema_String.check(schemaPattern_58),
    }).annotate({ identifier: "ConfluenceSourceConfiguration" }),
);

export type ConfluenceSourceConfiguration = {
  readonly hostUrl: typeof Schema_String.Type;
  readonly hostType: ConfluenceHostType;
  readonly authType: ConfluenceAuthType;
  readonly credentialsSecretArn: typeof Schema_String.Type;
};

export const SalesforceSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      hostUrl: Schema_String.check(schemaPattern_65),
      authType: SalesforceAuthType,
      credentialsSecretArn: Schema_String.check(schemaPattern_58),
    }).annotate({ identifier: "SalesforceSourceConfiguration" }),
);

export type SalesforceSourceConfiguration = {
  readonly hostUrl: typeof Schema_String.Type;
  readonly authType: SalesforceAuthType;
  readonly credentialsSecretArn: typeof Schema_String.Type;
};

export const SharePointSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tenantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_66,
          ),
        ),
      ),
      domain: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      siteUrls: Schema_Array(Schema_String.check(schemaPattern_65)).check(
        isMinLength(1),
        isMaxLength(100),
      ),
      hostType: SharePointHostType,
      authType: SharePointAuthType,
      credentialsSecretArn: Schema_String.check(schemaPattern_58),
    }).annotate({ identifier: "SharePointSourceConfiguration" }),
);

export type SharePointSourceConfiguration = {
  readonly tenantId?: typeof Schema_String.Type;
  readonly domain: typeof Schema_String.Type;
  readonly siteUrls: ReadonlyArray<typeof Schema_String.Type>;
  readonly hostType: SharePointHostType;
  readonly authType: SharePointAuthType;
  readonly credentialsSecretArn: typeof Schema_String.Type;
};

export const HierarchicalChunkingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      levelConfigurations: Schema_Array(
        HierarchicalChunkingLevelConfiguration,
      ).check(isMinLength(2), isMaxLength(2)),
      overlapTokens: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "HierarchicalChunkingConfiguration" }),
  );

export type HierarchicalChunkingConfiguration = {
  readonly levelConfigurations: ReadonlyArray<HierarchicalChunkingLevelConfiguration>;
  readonly overlapTokens: typeof Schema_Number.Type;
};

export const BedrockFoundationModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_67,
      ),
      parsingPrompt: optionalKey(optionalRestJsonMember(ParsingPrompt)),
      parsingModality: optionalKey(optionalRestJsonMember(ParsingModality)),
    }).annotate({ identifier: "BedrockFoundationModelConfiguration" }),
  );

export type BedrockFoundationModelConfiguration = {
  readonly modelArn: typeof Schema_String.Type;
  readonly parsingPrompt?: ParsingPrompt;
  readonly parsingModality?: ParsingModality;
};

export const BedrockDataAutomationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      parsingModality: optionalKey(optionalRestJsonMember(ParsingModality)),
    }).annotate({ identifier: "BedrockDataAutomationConfiguration" }),
  );

export type BedrockDataAutomationConfiguration = {
  readonly parsingModality?: ParsingModality;
};

export const FlowNodeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_51),
    type: FlowNodeIODataType,
  }).annotate({ identifier: "FlowNodeOutput" }),
);

export type FlowNodeOutput = {
  readonly name: typeof Schema_String.Type;
  readonly type: FlowNodeIODataType;
};

export const MismatchedNodeInputTypeFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      input: Schema_String.check(schemaPattern_51),
      expectedType: FlowNodeIODataType,
    }).annotate({ identifier: "MismatchedNodeInputTypeFlowValidationDetails" }),
  );

export type MismatchedNodeInputTypeFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly input: typeof Schema_String.Type;
  readonly expectedType: FlowNodeIODataType;
};

export const MismatchedNodeOutputTypeFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      output: Schema_String.check(schemaPattern_51),
      expectedType: FlowNodeIODataType,
    }).annotate({
      identifier: "MismatchedNodeOutputTypeFlowValidationDetails",
    }),
  );

export type MismatchedNodeOutputTypeFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly output: typeof Schema_String.Type;
  readonly expectedType: FlowNodeIODataType;
};

export const FlowNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_51),
    type: FlowNodeIODataType,
    expression: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
    ),
    category: optionalKey(optionalRestJsonMember(FlowNodeInputCategory)),
  }).annotate({ identifier: "FlowNodeInput" }),
);

export type FlowNodeInput = {
  readonly name: typeof Schema_String.Type;
  readonly type: FlowNodeIODataType;
  readonly expression: typeof Schema_String.Type;
  readonly category?: FlowNodeInputCategory;
};

export const FlowConnectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          data: FlowDataConnectionConfiguration,
        }).annotate({ title: "data" }),
        Struct({
          conditional: FlowConditionalConnectionConfiguration,
        }).annotate({ title: "conditional" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "FlowConnectionConfiguration" }),
);

export type FlowConnectionConfiguration =
  | {
      readonly data: FlowDataConnectionConfiguration;
    }
  | {
      readonly conditional: FlowConditionalConnectionConfiguration;
    };

export const LoopIncompatibleNodeTypeFlowValidationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      node: Schema_String.check(schemaPattern_51),
      incompatibleNodeType: IncompatibleLoopNodeType,
      incompatibleNodeName: Schema_String.check(schemaPattern_51),
    }).annotate({
      identifier: "LoopIncompatibleNodeTypeFlowValidationDetails",
    }),
  );

export type LoopIncompatibleNodeTypeFlowValidationDetails = {
  readonly node: typeof Schema_String.Type;
  readonly incompatibleNodeType: IncompatibleLoopNodeType;
  readonly incompatibleNodeName: typeof Schema_String.Type;
};

export const DocumentAccessControlEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    type: AccessControlPrincipalType,
    access: AccessControlAccess,
  }).annotate({ identifier: "DocumentAccessControlEntry", format: "password" }),
);

export type DocumentAccessControlEntry = {
  readonly name: typeof Schema_String.Type;
  readonly type: AccessControlPrincipalType;
  readonly access: AccessControlAccess;
};

export const ParameterDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    type: Type,
    required: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ParameterDetail" }),
);

export type ParameterDetail = {
  readonly description?: typeof Schema_String.Type;
  readonly type: Type;
  readonly required?: typeof Schema_Boolean.Type;
};

export const WeeklySchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dayOfWeek: DayOfWeek,
  }).annotate({ identifier: "WeeklySchedule" }),
);

export type WeeklySchedule = {
  readonly dayOfWeek: DayOfWeek;
};

export const UrlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    seedUrls: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SeedUrl).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "UrlConfiguration" }),
);

export type UrlConfiguration = {
  readonly seedUrls?: ReadonlyArray<SeedUrl>;
};

export const TransformationFunction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    transformationLambdaConfiguration: TransformationLambdaConfiguration,
  }).annotate({ identifier: "TransformationFunction" }),
);

export type TransformationFunction = {
  readonly transformationLambdaConfiguration: TransformationLambdaConfiguration;
};

export const EnrichmentStrategyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      method: EnrichmentStrategyMethod,
    }).annotate({ identifier: "EnrichmentStrategyConfiguration" }),
);

export type EnrichmentStrategyConfiguration = {
  readonly method: EnrichmentStrategyMethod;
};

export const ConditionFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      conditions: Schema_Array(FlowCondition).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }).annotate({ identifier: "ConditionFlowNodeConfiguration" }),
);

export type ConditionFlowNodeConfiguration = {
  readonly conditions: ReadonlyArray<FlowCondition>;
};

export const LoopControllerFlowNodeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      continueCondition: FlowCondition,
      maxIterations: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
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
    }).annotate({ identifier: "LoopControllerFlowNodeConfiguration" }),
  );

export type LoopControllerFlowNodeConfiguration = {
  readonly continueCondition: FlowCondition;
  readonly maxIterations?: typeof Schema_Number.Type;
};

export const SupplementalDataStorageLocation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: SupplementalDataStorageLocationType,
      s3Location: optionalKey(optionalRestJsonMember(S3Location)),
    }).annotate({ identifier: "SupplementalDataStorageLocation" }),
);

export type SupplementalDataStorageLocation = {
  readonly type: SupplementalDataStorageLocationType;
  readonly s3Location?: S3Location;
};

export const RedshiftQueryEngineStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: RedshiftQueryEngineStorageType,
      awsDataCatalogConfiguration: optionalKey(
        optionalRestJsonMember(
          RedshiftQueryEngineAwsDataCatalogStorageConfiguration,
        ),
      ),
      redshiftConfiguration: optionalKey(
        optionalRestJsonMember(RedshiftQueryEngineRedshiftStorageConfiguration),
      ),
    }).annotate({ identifier: "RedshiftQueryEngineStorageConfiguration" }),
  );

export type RedshiftQueryEngineStorageConfiguration = {
  readonly type: RedshiftQueryEngineStorageType;
  readonly awsDataCatalogConfiguration?: RedshiftQueryEngineAwsDataCatalogStorageConfiguration;
  readonly redshiftConfiguration?: RedshiftQueryEngineRedshiftStorageConfiguration;
};

export const CachePointBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: CachePointType,
  }).annotate({ identifier: "CachePointBlock" }),
);

export type CachePointBlock = {
  readonly type: CachePointType;
};

export const MetadataAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: MetadataValueType,
    numberValue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    booleanValue: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    stringValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2048),
        ),
      ),
    ),
    stringListValue: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "MetadataAttributeValue" }),
);

export type MetadataAttributeValue = {
  readonly type: MetadataValueType;
  readonly numberValue?: typeof Schema_Number.Type;
  readonly booleanValue?: typeof Schema_Boolean.Type;
  readonly stringValue?: typeof Schema_String.Type;
  readonly stringListValue?: ReadonlyArray<typeof Schema_String.Type>;
};

export const InlineContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: InlineContentType,
    byteContent: optionalKey(optionalRestJsonMember(ByteContentDoc)),
    textContent: optionalKey(optionalRestJsonMember(TextContentDoc)),
  }).annotate({ identifier: "InlineContent" }),
);

export type InlineContent = {
  readonly type: InlineContentType;
  readonly byteContent?: ByteContentDoc;
  readonly textContent?: TextContentDoc;
};

export const DayOfMonth = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        dayNumber: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(28).annotate({
            expected: "a value less than or equal to 28",
          }),
        ),
      }).annotate({ title: "dayNumber" }),
      Struct({
        lastDayOfMonth: LastDayOfMonth,
      }).annotate({ title: "lastDayOfMonth" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DayOfMonth" }),
);

export type DayOfMonth =
  | {
      readonly dayNumber: typeof Schema_Number.Type;
    }
  | {
      readonly lastDayOfMonth: LastDayOfMonth;
    };

export const PatternObjectFilterConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: Schema_Array(PatternObjectFilter)
        .annotate({ format: "password" })
        .check(isMinLength(1), isMaxLength(25)),
    }).annotate({ identifier: "PatternObjectFilterConfiguration" }),
  );

export type PatternObjectFilterConfiguration = {
  readonly filters: ReadonlyArray<PatternObjectFilter>;
};

export const VectorSearchBedrockRerankingModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_82,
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

export const StorageFlowNodeServiceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          s3: StorageFlowNodeS3Configuration,
        }).annotate({ title: "s3" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "StorageFlowNodeServiceConfiguration" }),
  );

export type StorageFlowNodeServiceConfiguration = {
  readonly s3: StorageFlowNodeS3Configuration;
};

export const RetrievalFlowNodeServiceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          s3: RetrievalFlowNodeS3Configuration,
        }).annotate({ title: "s3" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RetrievalFlowNodeServiceConfiguration" }),
  );

export type RetrievalFlowNodeServiceConfiguration = {
  readonly s3: RetrievalFlowNodeS3Configuration;
};

export const AudioConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    segmentationConfiguration: AudioSegmentationConfiguration,
  }).annotate({ identifier: "AudioConfiguration" }),
);

export type AudioConfiguration = {
  readonly segmentationConfiguration: AudioSegmentationConfiguration;
};

export const VideoConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    segmentationConfiguration: VideoSegmentationConfiguration,
  }).annotate({ identifier: "VideoConfiguration" }),
);

export type VideoConfiguration = {
  readonly segmentationConfiguration: VideoSegmentationConfiguration;
};

export const ToolChoice = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        auto: AutoToolChoice,
      }).annotate({ title: "auto" }),
      Struct({
        any: AnyToolChoice,
      }).annotate({ title: "any" }),
      Struct({
        tool: SpecificToolChoice,
      }).annotate({ title: "tool" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolChoice", format: "password" }),
);

export type ToolChoice =
  | {
      readonly auto: AutoToolChoice;
    }
  | {
      readonly any: AnyToolChoice;
    }
  | {
      readonly tool: SpecificToolChoice;
    };

export const RedshiftServerlessAuthConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: RedshiftServerlessAuthType,
      usernamePasswordSecretArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_58)),
      ),
    }).annotate({ identifier: "RedshiftServerlessAuthConfiguration" }),
  );

export type RedshiftServerlessAuthConfiguration = {
  readonly type: RedshiftServerlessAuthType;
  readonly usernamePasswordSecretArn?: typeof Schema_String.Type;
};

export const RedshiftProvisionedAuthConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: RedshiftProvisionedAuthType,
      databaseUser: optionalKey(optionalRestJsonMember(Schema_String)),
      usernamePasswordSecretArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_58)),
      ),
    }).annotate({ identifier: "RedshiftProvisionedAuthConfiguration" }),
  );

export type RedshiftProvisionedAuthConfiguration = {
  readonly type: RedshiftProvisionedAuthType;
  readonly databaseUser?: typeof Schema_String.Type;
  readonly usernamePasswordSecretArn?: typeof Schema_String.Type;
};

export const QueryGenerationColumn = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    inclusion: optionalKey(optionalRestJsonMember(IncludeExclude)),
  }).annotate({ identifier: "QueryGenerationColumn" }),
);

export type QueryGenerationColumn = {
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly inclusion?: IncludeExclude;
};

export const ToolSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_81,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    inputSchema: ToolInputSchema,
    strict: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ToolSpecification" }),
);

export type ToolSpecification = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly inputSchema: ToolInputSchema;
  readonly strict?: typeof Schema_Boolean.Type;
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

export const AssociateAgentCollaboratorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentCollaborator: AgentCollaborator,
    }),
  );

export type AssociateAgentCollaboratorResponseContent = {
  readonly agentCollaborator: AgentCollaborator;
};

export const GetAgentCollaboratorResponseContent =
  AssociateAgentCollaboratorResponseContent;

export type GetAgentCollaboratorResponseContent = {
  readonly agentCollaborator: AgentCollaborator;
};

export const UpdateAgentCollaboratorResponseContent =
  AssociateAgentCollaboratorResponseContent;

export type UpdateAgentCollaboratorResponseContent = {
  readonly agentCollaborator: AgentCollaborator;
};

export const ListAgentCollaboratorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentCollaboratorSummaries: Schema_Array(AgentCollaboratorSummary).check(
        isMaxLength(10),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListAgentCollaboratorsResponseContent = {
  readonly agentCollaboratorSummaries: ReadonlyArray<AgentCollaboratorSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AssociateAgentKnowledgeBaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentKnowledgeBase: AgentKnowledgeBase,
    }),
  );

export type AssociateAgentKnowledgeBaseResponseContent = {
  readonly agentKnowledgeBase: AgentKnowledgeBase;
};

export const GetAgentKnowledgeBaseResponseContent =
  AssociateAgentKnowledgeBaseResponseContent;

export type GetAgentKnowledgeBaseResponseContent = {
  readonly agentKnowledgeBase: AgentKnowledgeBase;
};

export const UpdateAgentKnowledgeBaseResponseContent =
  AssociateAgentKnowledgeBaseResponseContent;

export type UpdateAgentKnowledgeBaseResponseContent = {
  readonly agentKnowledgeBase: AgentKnowledgeBase;
};

export const ListAgentKnowledgeBasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentKnowledgeBaseSummaries: Schema_Array(
        AgentKnowledgeBaseSummary,
      ).check(isMaxLength(10)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListAgentKnowledgeBasesResponseContent = {
  readonly agentKnowledgeBaseSummaries: ReadonlyArray<AgentKnowledgeBaseSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentActionGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      actionGroupSummaries: Schema_Array(ActionGroupSummary).check(
        isMaxLength(10),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListAgentActionGroupsResponseContent = {
  readonly actionGroupSummaries: ReadonlyArray<ActionGroupSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AgentAlias = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentAliasId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_28,
    ),
    agentAliasName: Schema_String.check(schemaPattern_3),
    agentAliasArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_36),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    routingConfiguration: Schema_Array(
      AgentAliasRoutingConfigurationListItem,
    ).check(isMaxLength(1)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    agentAliasHistoryEvents: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AgentAliasHistoryEvent).check(isMaxLength(10)),
      ),
    ),
    agentAliasStatus: AgentAliasStatus,
    failureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
          isMaxLength(2048),
        ),
      ),
    ),
    aliasInvocationState: optionalKey(
      optionalRestJsonMember(AliasInvocationState),
    ),
  }).annotate({ identifier: "AgentAlias" }),
);

export type AgentAlias = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentAliasId: typeof Schema_String.Type;
  readonly agentAliasName: typeof Schema_String.Type;
  readonly agentAliasArn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration: ReadonlyArray<AgentAliasRoutingConfigurationListItem>;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly agentAliasHistoryEvents?: ReadonlyArray<AgentAliasHistoryEvent>;
  readonly agentAliasStatus: AgentAliasStatus;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly aliasInvocationState?: AliasInvocationState;
};

export const ListFlowVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowVersionSummaries: Schema_Array(FlowVersionSummary).check(
        isMaxLength(10),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
);

export type ListFlowVersionsResponseContent = {
  readonly flowVersionSummaries: ReadonlyArray<FlowVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFlowsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowSummaries: Schema_Array(FlowSummary).check(isMaxLength(10)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_33,
        ),
      ),
    ),
  }),
);

export type ListFlowsResponseContent = {
  readonly flowSummaries: ReadonlyArray<FlowSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRetrievalInstructionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionSummaries: Schema_Array(RetrievalInstructionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListRetrievalInstructionsResponseContent = {
  readonly retrievalInstructionSummaries: ReadonlyArray<RetrievalInstructionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetVpcConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcConfiguration: VpcConfiguration,
    }),
  );

export type GetVpcConfigurationResponseContent = {
  readonly vpcConfiguration: VpcConfiguration;
};

export const ListVpcConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(VpcConfigurationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListVpcConfigurationsResponseContent = {
  readonly items: ReadonlyArray<VpcConfigurationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentVersionSummaries: Schema_Array(AgentVersionSummary).check(
        isMaxLength(10),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListAgentVersionsResponseContent = {
  readonly agentVersionSummaries: ReadonlyArray<AgentVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSummaries: Schema_Array(AgentSummary).check(isMaxLength(10)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_33,
        ),
      ),
    ),
  }),
);

export type ListAgentsResponseContent = {
  readonly agentSummaries: ReadonlyArray<AgentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDataSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dataSourceSummaries: Schema_Array(DataSourceSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
);

export type ListDataSourcesResponseContent = {
  readonly dataSourceSummaries: ReadonlyArray<DataSourceSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListKnowledgeBasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseSummaries: Schema_Array(KnowledgeBaseSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListKnowledgeBasesResponseContent = {
  readonly knowledgeBaseSummaries: ReadonlyArray<KnowledgeBaseSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentAliasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentAliasSummaries: Schema_Array(AgentAliasSummary).check(
        isMaxLength(10),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
);

export type ListAgentAliasesResponseContent = {
  readonly agentAliasSummaries: ReadonlyArray<AgentAliasSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateFlowAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    routingConfiguration: Schema_Array(
      FlowAliasRoutingConfigurationListItem,
    ).check(isMinLength(1), isMaxLength(1)),
    concurrencyConfiguration: optionalKey(
      optionalRestJsonMember(FlowAliasConcurrencyConfiguration),
    ),
    flowIdentifier: Schema_String.check(schemaPattern_11),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateFlowAliasRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration: ReadonlyArray<FlowAliasRoutingConfigurationListItem>;
  readonly concurrencyConfiguration?: FlowAliasConcurrencyConfiguration;
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const CreateFlowAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(schemaPattern_3),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      routingConfiguration: Schema_Array(
        FlowAliasRoutingConfigurationListItem,
      ).check(isMinLength(1), isMaxLength(1)),
      concurrencyConfiguration: optionalKey(
        optionalRestJsonMember(FlowAliasConcurrencyConfiguration),
      ),
      flowId: Schema_String.check(schemaPattern),
      id: Schema_String.check(schemaPattern_12),
      arn: Schema_String.check(schemaPattern_13),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreateFlowAliasResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration: ReadonlyArray<FlowAliasRoutingConfigurationListItem>;
  readonly concurrencyConfiguration?: FlowAliasConcurrencyConfiguration;
  readonly flowId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetFlowAliasResponseContent = CreateFlowAliasResponseContent;

export type GetFlowAliasResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration: ReadonlyArray<FlowAliasRoutingConfigurationListItem>;
  readonly concurrencyConfiguration?: FlowAliasConcurrencyConfiguration;
  readonly flowId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateFlowAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    routingConfiguration: Schema_Array(
      FlowAliasRoutingConfigurationListItem,
    ).check(isMinLength(1), isMaxLength(1)),
    concurrencyConfiguration: optionalKey(
      optionalRestJsonMember(FlowAliasConcurrencyConfiguration),
    ),
    flowIdentifier: Schema_String.check(schemaPattern_11),
    aliasIdentifier: Schema_String.check(schemaPattern_29),
  }),
);

export type UpdateFlowAliasRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration: ReadonlyArray<FlowAliasRoutingConfigurationListItem>;
  readonly concurrencyConfiguration?: FlowAliasConcurrencyConfiguration;
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly aliasIdentifier: typeof Schema_String.Type;
};

export const UpdateFlowAliasResponseContent = CreateFlowAliasResponseContent;

export type UpdateFlowAliasResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration: ReadonlyArray<FlowAliasRoutingConfigurationListItem>;
  readonly concurrencyConfiguration?: FlowAliasConcurrencyConfiguration;
  readonly flowId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const FlowAliasSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    routingConfiguration: Schema_Array(
      FlowAliasRoutingConfigurationListItem,
    ).check(isMinLength(1), isMaxLength(1)),
    concurrencyConfiguration: optionalKey(
      optionalRestJsonMember(FlowAliasConcurrencyConfiguration),
    ),
    flowId: Schema_String.check(schemaPattern),
    id: Schema_String.check(schemaPattern_12),
    arn: Schema_String.check(schemaPattern_13),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "FlowAliasSummary" }),
);

export type FlowAliasSummary = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly routingConfiguration: ReadonlyArray<FlowAliasRoutingConfigurationListItem>;
  readonly concurrencyConfiguration?: FlowAliasConcurrencyConfiguration;
  readonly flowId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeleteKnowledgeBaseDocumentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      dataSourceId: Schema_String.check(schemaPattern),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      documentIdentifiers: Schema_Array(DocumentIdentifier).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type DeleteKnowledgeBaseDocumentsRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly documentIdentifiers: ReadonlyArray<DocumentIdentifier>;
};

export const GetKnowledgeBaseDocumentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      dataSourceId: Schema_String.check(schemaPattern),
      documentIdentifiers: Schema_Array(DocumentIdentifier).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type GetKnowledgeBaseDocumentsRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly documentIdentifiers: ReadonlyArray<DocumentIdentifier>;
};

export const KnowledgeBaseDocumentDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      dataSourceId: Schema_String.check(schemaPattern),
      status: DocumentStatus,
      identifier: DocumentIdentifier,
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "KnowledgeBaseDocumentDetail" }),
);

export type KnowledgeBaseDocumentDetail = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly status: DocumentStatus;
  readonly identifier: DocumentIdentifier;
  readonly statusReason?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetIngestionJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ingestionJob: IngestionJob,
    }),
);

export type GetIngestionJobResponseContent = {
  readonly ingestionJob: IngestionJob;
};

export const StartIngestionJobResponseContent = GetIngestionJobResponseContent;

export type StartIngestionJobResponseContent = {
  readonly ingestionJob: IngestionJob;
};

export const StopIngestionJobResponseContent = GetIngestionJobResponseContent;

export type StopIngestionJobResponseContent = {
  readonly ingestionJob: IngestionJob;
};

export const ListIngestionJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ingestionJobSummaries: Schema_Array(IngestionJobSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
  );

export type ListIngestionJobsResponseContent = {
  readonly ingestionJobSummaries: ReadonlyArray<IngestionJobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetRetrievalInstructionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      retrievalInstructionId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_18,
      ),
      retrievalInstructionArn: Schema_String.check(schemaPattern_19),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_3,
      ),
      status: RetrievalInstructionStatus,
      lastTransitionStatus: RetrievalInstructionLastTransitionStatus,
      instruction: optionalKey(
        optionalRestJsonMember(RetrievalInstructionContent),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
      customerEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      lastTransitionStatusReasons: optionalKey(
        optionalRestJsonMember(Schema_Array(RetrievalInstructionFailureReason)),
      ),
      version: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(9),
            schemaPattern_32,
          ),
        ),
      ),
      latestVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type GetRetrievalInstructionResponseContent = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly retrievalInstructionArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: RetrievalInstructionStatus;
  readonly lastTransitionStatus: RetrievalInstructionLastTransitionStatus;
  readonly instruction?: RetrievalInstructionContent;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly lastTransitionStatusReasons?: ReadonlyArray<RetrievalInstructionFailureReason>;
  readonly version?: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
};

export const ListIngestionJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    dataSourceId: Schema_String.check(schemaPattern),
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IngestionJobFilter).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    sortBy: optionalKey(optionalRestJsonMember(IngestionJobSortBy)),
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
          schemaPattern_33,
        ),
      ),
    ),
  }),
);

export type ListIngestionJobsRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<IngestionJobFilter>;
  readonly sortBy?: IngestionJobSortBy;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PromptOverrideConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      promptConfigurations: Schema_Array(PromptConfiguration).check(
        isMaxLength(10),
      ),
      overrideLambda: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2048), schemaPattern_37),
        ),
      ),
    }).annotate({
      identifier: "PromptOverrideConfiguration",
      format: "password",
    }),
);

export type PromptOverrideConfiguration = {
  readonly promptConfigurations: ReadonlyArray<PromptConfiguration>;
  readonly overrideLambda?: typeof Schema_String.Type;
};

export const StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: KnowledgeBaseStorageType,
    opensearchServerlessConfiguration: optionalKey(
      optionalRestJsonMember(OpenSearchServerlessConfiguration),
    ),
    opensearchManagedClusterConfiguration: optionalKey(
      optionalRestJsonMember(OpenSearchManagedClusterConfiguration),
    ),
    pineconeConfiguration: optionalKey(
      optionalRestJsonMember(PineconeConfiguration),
    ),
    redisEnterpriseCloudConfiguration: optionalKey(
      optionalRestJsonMember(RedisEnterpriseCloudConfiguration),
    ),
    rdsConfiguration: optionalKey(optionalRestJsonMember(RdsConfiguration)),
    mongoDbAtlasConfiguration: optionalKey(
      optionalRestJsonMember(MongoDbAtlasConfiguration),
    ),
    neptuneAnalyticsConfiguration: optionalKey(
      optionalRestJsonMember(NeptuneAnalyticsConfiguration),
    ),
    s3VectorsConfiguration: optionalKey(
      optionalRestJsonMember(S3VectorsConfiguration),
    ),
  }).annotate({ identifier: "StorageConfiguration" }),
);

export type StorageConfiguration = {
  readonly type: KnowledgeBaseStorageType;
  readonly opensearchServerlessConfiguration?: OpenSearchServerlessConfiguration;
  readonly opensearchManagedClusterConfiguration?: OpenSearchManagedClusterConfiguration;
  readonly pineconeConfiguration?: PineconeConfiguration;
  readonly redisEnterpriseCloudConfiguration?: RedisEnterpriseCloudConfiguration;
  readonly rdsConfiguration?: RdsConfiguration;
  readonly mongoDbAtlasConfiguration?: MongoDbAtlasConfiguration;
  readonly neptuneAnalyticsConfiguration?: NeptuneAnalyticsConfiguration;
  readonly s3VectorsConfiguration?: S3VectorsConfiguration;
};

export const KnowledgeBaseOrchestrationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      promptTemplate: optionalKey(
        optionalRestJsonMember(KnowledgeBasePromptTemplate),
      ),
      inferenceConfig: optionalKey(
        optionalRestJsonMember(PromptInferenceConfiguration),
      ),
      additionalModelRequestFields: optionalKey(
        optionalRestJsonMember(AdditionalModelRequestFields),
      ),
      performanceConfig: optionalKey(
        optionalRestJsonMember(PerformanceConfiguration),
      ),
    }).annotate({ identifier: "KnowledgeBaseOrchestrationConfiguration" }),
  );

export type KnowledgeBaseOrchestrationConfiguration = {
  readonly promptTemplate?: KnowledgeBasePromptTemplate;
  readonly inferenceConfig?: PromptInferenceConfiguration;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
  readonly performanceConfig?: PerformanceConfiguration;
};

export const MediaExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      imageExtractionConfiguration: optionalKey(
        optionalRestJsonMember(ImageExtractionConfiguration),
      ),
      audioExtractionConfiguration: optionalKey(
        optionalRestJsonMember(AudioExtractionConfiguration),
      ),
      videoExtractionConfiguration: optionalKey(
        optionalRestJsonMember(VideoExtractionConfiguration),
      ),
    }).annotate({ identifier: "MediaExtractionConfiguration" }),
);

export type MediaExtractionConfiguration = {
  readonly imageExtractionConfiguration?: ImageExtractionConfiguration;
  readonly audioExtractionConfiguration?: AudioExtractionConfiguration;
  readonly videoExtractionConfiguration?: VideoExtractionConfiguration;
};

export const ChunkingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    chunkingStrategy: ChunkingStrategy,
    fixedSizeChunkingConfiguration: optionalKey(
      optionalRestJsonMember(FixedSizeChunkingConfiguration),
    ),
    hierarchicalChunkingConfiguration: optionalKey(
      optionalRestJsonMember(HierarchicalChunkingConfiguration),
    ),
    semanticChunkingConfiguration: optionalKey(
      optionalRestJsonMember(SemanticChunkingConfiguration),
    ),
  }).annotate({ identifier: "ChunkingConfiguration" }),
);

export type ChunkingConfiguration = {
  readonly chunkingStrategy: ChunkingStrategy;
  readonly fixedSizeChunkingConfiguration?: FixedSizeChunkingConfiguration;
  readonly hierarchicalChunkingConfiguration?: HierarchicalChunkingConfiguration;
  readonly semanticChunkingConfiguration?: SemanticChunkingConfiguration;
};

export const ParsingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parsingStrategy: ParsingStrategy,
    bedrockFoundationModelConfiguration: optionalKey(
      optionalRestJsonMember(BedrockFoundationModelConfiguration),
    ),
    bedrockDataAutomationConfiguration: optionalKey(
      optionalRestJsonMember(BedrockDataAutomationConfiguration),
    ),
  }).annotate({ identifier: "ParsingConfiguration" }),
);

export type ParsingConfiguration = {
  readonly parsingStrategy: ParsingStrategy;
  readonly bedrockFoundationModelConfiguration?: BedrockFoundationModelConfiguration;
  readonly bedrockDataAutomationConfiguration?: BedrockDataAutomationConfiguration;
};

export const FlowConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: FlowConnectionType,
    name: Schema_String.check(schemaPattern_52),
    source: Schema_String.check(schemaPattern_51),
    target: Schema_String.check(schemaPattern_51),
    configuration: optionalKey(
      optionalRestJsonMember(FlowConnectionConfiguration),
    ),
  }).annotate({ identifier: "FlowConnection" }),
);

export type FlowConnection = {
  readonly type: FlowConnectionType;
  readonly name: typeof Schema_String.Type;
  readonly source: typeof Schema_String.Type;
  readonly target: typeof Schema_String.Type;
  readonly configuration?: FlowConnectionConfiguration;
};

export const FlowValidationDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cyclicConnection: CyclicConnectionFlowValidationDetails,
      }).annotate({ title: "cyclicConnection" }),
      Struct({
        duplicateConnections: DuplicateConnectionsFlowValidationDetails,
      }).annotate({ title: "duplicateConnections" }),
      Struct({
        duplicateConditionExpression:
          DuplicateConditionExpressionFlowValidationDetails,
      }).annotate({ title: "duplicateConditionExpression" }),
      Struct({
        unreachableNode: UnreachableNodeFlowValidationDetails,
      }).annotate({ title: "unreachableNode" }),
      Struct({
        unknownConnectionSource: UnknownConnectionSourceFlowValidationDetails,
      }).annotate({ title: "unknownConnectionSource" }),
      Struct({
        unknownConnectionSourceOutput:
          UnknownConnectionSourceOutputFlowValidationDetails,
      }).annotate({ title: "unknownConnectionSourceOutput" }),
      Struct({
        unknownConnectionTarget: UnknownConnectionTargetFlowValidationDetails,
      }).annotate({ title: "unknownConnectionTarget" }),
      Struct({
        unknownConnectionTargetInput:
          UnknownConnectionTargetInputFlowValidationDetails,
      }).annotate({ title: "unknownConnectionTargetInput" }),
      Struct({
        unknownConnectionCondition:
          UnknownConnectionConditionFlowValidationDetails,
      }).annotate({ title: "unknownConnectionCondition" }),
      Struct({
        malformedConditionExpression:
          MalformedConditionExpressionFlowValidationDetails,
      }).annotate({ title: "malformedConditionExpression" }),
      Struct({
        malformedNodeInputExpression:
          MalformedNodeInputExpressionFlowValidationDetails,
      }).annotate({ title: "malformedNodeInputExpression" }),
      Struct({
        mismatchedNodeInputType: MismatchedNodeInputTypeFlowValidationDetails,
      }).annotate({ title: "mismatchedNodeInputType" }),
      Struct({
        mismatchedNodeOutputType: MismatchedNodeOutputTypeFlowValidationDetails,
      }).annotate({ title: "mismatchedNodeOutputType" }),
      Struct({
        incompatibleConnectionDataType:
          IncompatibleConnectionDataTypeFlowValidationDetails,
      }).annotate({ title: "incompatibleConnectionDataType" }),
      Struct({
        missingConnectionConfiguration:
          MissingConnectionConfigurationFlowValidationDetails,
      }).annotate({ title: "missingConnectionConfiguration" }),
      Struct({
        missingDefaultCondition: MissingDefaultConditionFlowValidationDetails,
      }).annotate({ title: "missingDefaultCondition" }),
      Struct({
        missingEndingNodes: MissingEndingNodesFlowValidationDetails,
      }).annotate({ title: "missingEndingNodes" }),
      Struct({
        missingNodeConfiguration: MissingNodeConfigurationFlowValidationDetails,
      }).annotate({ title: "missingNodeConfiguration" }),
      Struct({
        missingNodeInput: MissingNodeInputFlowValidationDetails,
      }).annotate({ title: "missingNodeInput" }),
      Struct({
        missingNodeOutput: MissingNodeOutputFlowValidationDetails,
      }).annotate({ title: "missingNodeOutput" }),
      Struct({
        missingStartingNodes: MissingStartingNodesFlowValidationDetails,
      }).annotate({ title: "missingStartingNodes" }),
      Struct({
        multipleNodeInputConnections:
          MultipleNodeInputConnectionsFlowValidationDetails,
      }).annotate({ title: "multipleNodeInputConnections" }),
      Struct({
        unfulfilledNodeInput: UnfulfilledNodeInputFlowValidationDetails,
      }).annotate({ title: "unfulfilledNodeInput" }),
      Struct({
        unsatisfiedConnectionConditions:
          UnsatisfiedConnectionConditionsFlowValidationDetails,
      }).annotate({ title: "unsatisfiedConnectionConditions" }),
      Struct({
        unspecified: UnspecifiedFlowValidationDetails,
      }).annotate({ title: "unspecified" }),
      Struct({
        unknownNodeInput: UnknownNodeInputFlowValidationDetails,
      }).annotate({ title: "unknownNodeInput" }),
      Struct({
        unknownNodeOutput: UnknownNodeOutputFlowValidationDetails,
      }).annotate({ title: "unknownNodeOutput" }),
      Struct({
        missingLoopInputNode: MissingLoopInputNodeFlowValidationDetails,
      }).annotate({ title: "missingLoopInputNode" }),
      Struct({
        missingLoopControllerNode:
          MissingLoopControllerNodeFlowValidationDetails,
      }).annotate({ title: "missingLoopControllerNode" }),
      Struct({
        multipleLoopInputNodes: MultipleLoopInputNodesFlowValidationDetails,
      }).annotate({ title: "multipleLoopInputNodes" }),
      Struct({
        multipleLoopControllerNodes:
          MultipleLoopControllerNodesFlowValidationDetails,
      }).annotate({ title: "multipleLoopControllerNodes" }),
      Struct({
        loopIncompatibleNodeType: LoopIncompatibleNodeTypeFlowValidationDetails,
      }).annotate({ title: "loopIncompatibleNodeType" }),
      Struct({
        invalidLoopBoundary: InvalidLoopBoundaryFlowValidationDetails,
      }).annotate({ title: "invalidLoopBoundary" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowValidationDetails" }),
);

export type FlowValidationDetails =
  | {
      readonly cyclicConnection: CyclicConnectionFlowValidationDetails;
    }
  | {
      readonly duplicateConnections: DuplicateConnectionsFlowValidationDetails;
    }
  | {
      readonly duplicateConditionExpression: DuplicateConditionExpressionFlowValidationDetails;
    }
  | {
      readonly unreachableNode: UnreachableNodeFlowValidationDetails;
    }
  | {
      readonly unknownConnectionSource: UnknownConnectionSourceFlowValidationDetails;
    }
  | {
      readonly unknownConnectionSourceOutput: UnknownConnectionSourceOutputFlowValidationDetails;
    }
  | {
      readonly unknownConnectionTarget: UnknownConnectionTargetFlowValidationDetails;
    }
  | {
      readonly unknownConnectionTargetInput: UnknownConnectionTargetInputFlowValidationDetails;
    }
  | {
      readonly unknownConnectionCondition: UnknownConnectionConditionFlowValidationDetails;
    }
  | {
      readonly malformedConditionExpression: MalformedConditionExpressionFlowValidationDetails;
    }
  | {
      readonly malformedNodeInputExpression: MalformedNodeInputExpressionFlowValidationDetails;
    }
  | {
      readonly mismatchedNodeInputType: MismatchedNodeInputTypeFlowValidationDetails;
    }
  | {
      readonly mismatchedNodeOutputType: MismatchedNodeOutputTypeFlowValidationDetails;
    }
  | {
      readonly incompatibleConnectionDataType: IncompatibleConnectionDataTypeFlowValidationDetails;
    }
  | {
      readonly missingConnectionConfiguration: MissingConnectionConfigurationFlowValidationDetails;
    }
  | {
      readonly missingDefaultCondition: MissingDefaultConditionFlowValidationDetails;
    }
  | {
      readonly missingEndingNodes: MissingEndingNodesFlowValidationDetails;
    }
  | {
      readonly missingNodeConfiguration: MissingNodeConfigurationFlowValidationDetails;
    }
  | {
      readonly missingNodeInput: MissingNodeInputFlowValidationDetails;
    }
  | {
      readonly missingNodeOutput: MissingNodeOutputFlowValidationDetails;
    }
  | {
      readonly missingStartingNodes: MissingStartingNodesFlowValidationDetails;
    }
  | {
      readonly multipleNodeInputConnections: MultipleNodeInputConnectionsFlowValidationDetails;
    }
  | {
      readonly unfulfilledNodeInput: UnfulfilledNodeInputFlowValidationDetails;
    }
  | {
      readonly unsatisfiedConnectionConditions: UnsatisfiedConnectionConditionsFlowValidationDetails;
    }
  | {
      readonly unspecified: UnspecifiedFlowValidationDetails;
    }
  | {
      readonly unknownNodeInput: UnknownNodeInputFlowValidationDetails;
    }
  | {
      readonly unknownNodeOutput: UnknownNodeOutputFlowValidationDetails;
    }
  | {
      readonly missingLoopInputNode: MissingLoopInputNodeFlowValidationDetails;
    }
  | {
      readonly missingLoopControllerNode: MissingLoopControllerNodeFlowValidationDetails;
    }
  | {
      readonly multipleLoopInputNodes: MultipleLoopInputNodesFlowValidationDetails;
    }
  | {
      readonly multipleLoopControllerNodes: MultipleLoopControllerNodesFlowValidationDetails;
    }
  | {
      readonly loopIncompatibleNodeType: LoopIncompatibleNodeTypeFlowValidationDetails;
    }
  | {
      readonly invalidLoopBoundary: InvalidLoopBoundaryFlowValidationDetails;
    };

export const ParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ParameterDetail).check(
    isPropertyNames(Schema_String.check(schemaPattern_3)).annotate({
      identifier: "ParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParameterMap = Readonly<
  Record<typeof Schema_String.Type, ParameterDetail>
>;

export const WebSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    urlConfiguration: UrlConfiguration,
  }).annotate({ identifier: "WebSourceConfiguration" }),
);

export type WebSourceConfiguration = {
  readonly urlConfiguration: UrlConfiguration;
};

export const Transformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    transformationFunction: TransformationFunction,
    stepToApply: StepType,
  }).annotate({ identifier: "Transformation" }),
);

export type Transformation = {
  readonly transformationFunction: TransformationFunction;
  readonly stepToApply: StepType;
};

export const BedrockFoundationModelContextEnrichmentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      enrichmentStrategyConfiguration: EnrichmentStrategyConfiguration,
      modelArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_67,
      ),
    }).annotate({
      identifier: "BedrockFoundationModelContextEnrichmentConfiguration",
    }),
  );

export type BedrockFoundationModelContextEnrichmentConfiguration = {
  readonly enrichmentStrategyConfiguration: EnrichmentStrategyConfiguration;
  readonly modelArn: typeof Schema_String.Type;
};

export const SupplementalDataStorageConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storageLocations: Schema_Array(SupplementalDataStorageLocation).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }).annotate({ identifier: "SupplementalDataStorageConfiguration" }),
  );

export type SupplementalDataStorageConfiguration = {
  readonly storageLocations: ReadonlyArray<SupplementalDataStorageLocation>;
};

export const TextPromptTemplateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      text: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
      ),
      cachePoint: optionalKey(optionalRestJsonMember(CachePointBlock)),
      inputVariables: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PromptInputVariable)
            .annotate({ format: "password" })
            .check(isMaxLength(20)),
        ),
      ),
    }).annotate({
      identifier: "TextPromptTemplateConfiguration",
      format: "password",
    }),
);

export type TextPromptTemplateConfiguration = {
  readonly text: typeof Schema_String.Type;
  readonly cachePoint?: CachePointBlock;
  readonly inputVariables?: ReadonlyArray<PromptInputVariable>;
};

export const SystemContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String.check(isMinLength(1)),
      }).annotate({ title: "text" }),
      Struct({
        cachePoint: CachePointBlock,
      }).annotate({ title: "cachePoint" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SystemContentBlock", format: "password" }),
);

export type SystemContentBlock =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly cachePoint: CachePointBlock;
    };

export const ContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
      Struct({
        cachePoint: CachePointBlock,
      }).annotate({ title: "cachePoint" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentBlock", format: "password" }),
);

export type ContentBlock =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly cachePoint: CachePointBlock;
    };

export const MetadataAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    value: MetadataAttributeValue,
  }).annotate({ identifier: "MetadataAttribute" }),
);

export type MetadataAttribute = {
  readonly key: typeof Schema_String.Type;
  readonly value: MetadataAttributeValue;
};

export const CustomContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    customDocumentIdentifier: CustomDocumentIdentifier,
    sourceType: CustomSourceType,
    s3Location: optionalKey(optionalRestJsonMember(CustomS3Location)),
    inlineContent: optionalKey(optionalRestJsonMember(InlineContent)),
  }).annotate({ identifier: "CustomContent" }),
);

export type CustomContent = {
  readonly customDocumentIdentifier: CustomDocumentIdentifier;
  readonly sourceType: CustomSourceType;
  readonly s3Location?: CustomS3Location;
  readonly inlineContent?: InlineContent;
};

export const MonthlySchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dayOfMonth: DayOfMonth,
  }).annotate({ identifier: "MonthlySchedule" }),
);

export type MonthlySchedule = {
  readonly dayOfMonth: DayOfMonth;
};

export const CrawlFilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: CrawlFilterConfigurationType,
    patternObjectFilter: optionalKey(
      optionalRestJsonMember(PatternObjectFilterConfiguration),
    ),
  }).annotate({ identifier: "CrawlFilterConfiguration" }),
);

export type CrawlFilterConfiguration = {
  readonly type: CrawlFilterConfigurationType;
  readonly patternObjectFilter?: PatternObjectFilterConfiguration;
};

export const StorageFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceConfiguration: StorageFlowNodeServiceConfiguration,
    }).annotate({ identifier: "StorageFlowNodeConfiguration" }),
);

export type StorageFlowNodeConfiguration = {
  readonly serviceConfiguration: StorageFlowNodeServiceConfiguration;
};

export const RetrievalFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceConfiguration: RetrievalFlowNodeServiceConfiguration,
    }).annotate({ identifier: "RetrievalFlowNodeConfiguration" }),
);

export type RetrievalFlowNodeConfiguration = {
  readonly serviceConfiguration: RetrievalFlowNodeServiceConfiguration;
};

export const BedrockEmbeddingModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dimensions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      embeddingDataType: optionalKey(optionalRestJsonMember(EmbeddingDataType)),
      audio: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AudioConfiguration).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
      video: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VideoConfiguration).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
      modelConfiguration: optionalKey(
        optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
      ),
    }).annotate({ identifier: "BedrockEmbeddingModelConfiguration" }),
  );

export type BedrockEmbeddingModelConfiguration = {
  readonly dimensions?: typeof Schema_Number.Type;
  readonly embeddingDataType?: EmbeddingDataType;
  readonly audio?: ReadonlyArray<AudioConfiguration>;
  readonly video?: ReadonlyArray<VideoConfiguration>;
  readonly modelConfiguration?: typeof Json.Type;
};

export const RedshiftServerlessConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workgroupArn: Schema_String.check(schemaPattern_75),
      authConfiguration: RedshiftServerlessAuthConfiguration,
    }).annotate({ identifier: "RedshiftServerlessConfiguration" }),
);

export type RedshiftServerlessConfiguration = {
  readonly workgroupArn: typeof Schema_String.Type;
  readonly authConfiguration: RedshiftServerlessAuthConfiguration;
};

export const RedshiftProvisionedConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
      ),
      authConfiguration: RedshiftProvisionedAuthConfiguration,
    }).annotate({ identifier: "RedshiftProvisionedConfiguration" }),
  );

export type RedshiftProvisionedConfiguration = {
  readonly clusterIdentifier: typeof Schema_String.Type;
  readonly authConfiguration: RedshiftProvisionedAuthConfiguration;
};

export const QueryGenerationTable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_80),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    inclusion: optionalKey(optionalRestJsonMember(IncludeExclude)),
    columns: optionalKey(
      optionalRestJsonMember(Schema_Array(QueryGenerationColumn)),
    ),
  }).annotate({ identifier: "QueryGenerationTable" }),
);

export type QueryGenerationTable = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly inclusion?: IncludeExclude;
  readonly columns?: ReadonlyArray<QueryGenerationColumn>;
};

export const Tool = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        toolSpec: ToolSpecification,
      }).annotate({ title: "toolSpec" }),
      Struct({
        cachePoint: CachePointBlock,
      }).annotate({ title: "cachePoint" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Tool" }),
);

export type Tool =
  | {
      readonly toolSpec: ToolSpecification;
    }
  | {
      readonly cachePoint: CachePointBlock;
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

export const CreateAgentAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentAlias: AgentAlias,
    }),
);

export type CreateAgentAliasResponseContent = {
  readonly agentAlias: AgentAlias;
};

export const GetAgentAliasResponseContent = CreateAgentAliasResponseContent;

export type GetAgentAliasResponseContent = {
  readonly agentAlias: AgentAlias;
};

export const UpdateAgentAliasResponseContent = CreateAgentAliasResponseContent;

export type UpdateAgentAliasResponseContent = {
  readonly agentAlias: AgentAlias;
};

export const ListFlowAliasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowAliasSummaries: Schema_Array(FlowAliasSummary).check(isMaxLength(10)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_33,
          ),
        ),
      ),
    }),
);

export type ListFlowAliasesResponseContent = {
  readonly flowAliasSummaries: ReadonlyArray<FlowAliasSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DeleteKnowledgeBaseDocumentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      documentDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(KnowledgeBaseDocumentDetail)),
      ),
    }),
  );

export type DeleteKnowledgeBaseDocumentsResponseContent = {
  readonly documentDetails?: ReadonlyArray<KnowledgeBaseDocumentDetail>;
};

export const GetKnowledgeBaseDocumentsResponseContent =
  DeleteKnowledgeBaseDocumentsResponseContent;

export type GetKnowledgeBaseDocumentsResponseContent = {
  readonly documentDetails?: ReadonlyArray<KnowledgeBaseDocumentDetail>;
};

export const IngestKnowledgeBaseDocumentsResponseContent =
  DeleteKnowledgeBaseDocumentsResponseContent;

export type IngestKnowledgeBaseDocumentsResponseContent = {
  readonly documentDetails?: ReadonlyArray<KnowledgeBaseDocumentDetail>;
};

export const ListKnowledgeBaseDocumentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      documentDetails: Schema_Array(KnowledgeBaseDocumentDetail),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListKnowledgeBaseDocumentsResponseContent = {
  readonly documentDetails: ReadonlyArray<KnowledgeBaseDocumentDetail>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentName: Schema_String.check(schemaPattern_3),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    instruction: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(40),
          isMaxCodePoints(4000),
        ),
      ),
    ),
    foundationModel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    orchestrationType: optionalKey(optionalRestJsonMember(OrchestrationType)),
    customOrchestration: optionalKey(
      optionalRestJsonMember(CustomOrchestration),
    ),
    idleSessionTTLInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(5400).annotate({
            expected: "a value less than or equal to 5400",
          }),
        ),
      ),
    ),
    agentResourceRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_7),
      ),
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    promptOverrideConfiguration: optionalKey(
      optionalRestJsonMember(PromptOverrideConfiguration),
    ),
    guardrailConfiguration: optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
    memoryConfiguration: optionalKey(
      optionalRestJsonMember(MemoryConfiguration),
    ),
    agentCollaboration: optionalKey(optionalRestJsonMember(AgentCollaboration)),
  }),
);

export type CreateAgentRequest = {
  readonly agentName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly instruction?: typeof Schema_String.Type;
  readonly foundationModel?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly orchestrationType?: OrchestrationType;
  readonly customOrchestration?: CustomOrchestration;
  readonly idleSessionTTLInSeconds?: typeof Schema_Number.Type;
  readonly agentResourceRoleArn?: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly promptOverrideConfiguration?: PromptOverrideConfiguration;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly memoryConfiguration?: MemoryConfiguration;
  readonly agentCollaboration?: AgentCollaboration;
};

export const UpdateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentName: Schema_String.check(schemaPattern_3),
    instruction: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(40),
          isMaxCodePoints(4000),
        ),
      ),
    ),
    foundationModel: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    orchestrationType: optionalKey(optionalRestJsonMember(OrchestrationType)),
    customOrchestration: optionalKey(
      optionalRestJsonMember(CustomOrchestration),
    ),
    idleSessionTTLInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(5400).annotate({
            expected: "a value less than or equal to 5400",
          }),
        ),
      ),
    ),
    agentResourceRoleArn: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    promptOverrideConfiguration: optionalKey(
      optionalRestJsonMember(PromptOverrideConfiguration),
    ),
    guardrailConfiguration: optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
    memoryConfiguration: optionalKey(
      optionalRestJsonMember(MemoryConfiguration),
    ),
    agentCollaboration: optionalKey(optionalRestJsonMember(AgentCollaboration)),
  }),
);

export type UpdateAgentRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentName: typeof Schema_String.Type;
  readonly instruction?: typeof Schema_String.Type;
  readonly foundationModel: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly orchestrationType?: OrchestrationType;
  readonly customOrchestration?: CustomOrchestration;
  readonly idleSessionTTLInSeconds?: typeof Schema_Number.Type;
  readonly agentResourceRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly promptOverrideConfiguration?: PromptOverrideConfiguration;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly memoryConfiguration?: MemoryConfiguration;
  readonly agentCollaboration?: AgentCollaboration;
};

export const Agent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentName: Schema_String.check(schemaPattern_3),
    agentArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_40),
    agentVersion: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(5),
      schemaPattern_2,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    instruction: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(40),
          isMaxCodePoints(4000),
        ),
      ),
    ),
    agentStatus: AgentStatus,
    foundationModel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    orchestrationType: optionalKey(optionalRestJsonMember(OrchestrationType)),
    customOrchestration: optionalKey(
      optionalRestJsonMember(CustomOrchestration),
    ),
    idleSessionTTLInSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      isLessThanOrEqualTo(5400).annotate({
        expected: "a value less than or equal to 5400",
      }),
    ),
    agentResourceRoleArn: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    preparedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    failureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
          isMaxLength(2048),
        ),
      ),
    ),
    recommendedActions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
          isMaxLength(2048),
        ),
      ),
    ),
    promptOverrideConfiguration: optionalKey(
      optionalRestJsonMember(PromptOverrideConfiguration),
    ),
    guardrailConfiguration: optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
    memoryConfiguration: optionalKey(
      optionalRestJsonMember(MemoryConfiguration),
    ),
    agentCollaboration: optionalKey(optionalRestJsonMember(AgentCollaboration)),
  }).annotate({ identifier: "Agent" }),
);

export type Agent = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentName: typeof Schema_String.Type;
  readonly agentArn: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly instruction?: typeof Schema_String.Type;
  readonly agentStatus: AgentStatus;
  readonly foundationModel?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly orchestrationType?: OrchestrationType;
  readonly customOrchestration?: CustomOrchestration;
  readonly idleSessionTTLInSeconds: typeof Schema_Number.Type;
  readonly agentResourceRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly preparedAt?: typeof Schema_String.Type;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly recommendedActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly promptOverrideConfiguration?: PromptOverrideConfiguration;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly memoryConfiguration?: MemoryConfiguration;
  readonly agentCollaboration?: AgentCollaboration;
};

export const AgentVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentName: Schema_String.check(schemaPattern_3),
    agentArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_40),
    version: Schema_String.check(schemaPattern_14),
    instruction: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(40),
          isMaxCodePoints(4000),
        ),
      ),
    ),
    agentStatus: AgentStatus,
    foundationModel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    idleSessionTTLInSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      isLessThanOrEqualTo(5400).annotate({
        expected: "a value less than or equal to 5400",
      }),
    ),
    agentResourceRoleArn: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    failureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
          isMaxLength(2048),
        ),
      ),
    ),
    recommendedActions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
          isMaxLength(2048),
        ),
      ),
    ),
    promptOverrideConfiguration: optionalKey(
      optionalRestJsonMember(PromptOverrideConfiguration),
    ),
    guardrailConfiguration: optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
    memoryConfiguration: optionalKey(
      optionalRestJsonMember(MemoryConfiguration),
    ),
    agentCollaboration: optionalKey(optionalRestJsonMember(AgentCollaboration)),
  }).annotate({ identifier: "AgentVersion" }),
);

export type AgentVersion = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentName: typeof Schema_String.Type;
  readonly agentArn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly instruction?: typeof Schema_String.Type;
  readonly agentStatus: AgentStatus;
  readonly foundationModel?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly idleSessionTTLInSeconds: typeof Schema_Number.Type;
  readonly agentResourceRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly recommendedActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly promptOverrideConfiguration?: PromptOverrideConfiguration;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly memoryConfiguration?: MemoryConfiguration;
  readonly agentCollaboration?: AgentCollaboration;
};

export const FlowValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String.check(schemaPattern_5),
    severity: FlowValidationSeverity,
    details: optionalKey(optionalRestJsonMember(FlowValidationDetails)),
    type: optionalKey(optionalRestJsonMember(FlowValidationType)),
  }).annotate({ identifier: "FlowValidation" }),
);

export type FlowValidation = {
  readonly message: typeof Schema_String.Type;
  readonly severity: FlowValidationSeverity;
  readonly details?: FlowValidationDetails;
  readonly type?: FlowValidationType;
};

export const Function1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1200)),
      ),
    ),
    parameters: optionalKey(optionalRestJsonMember(ParameterMap)),
    requireConfirmation: optionalKey(
      optionalRestJsonMember(RequireConfirmation),
    ),
  }).annotate({ identifier: "Function" }),
);

export type Function1 = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parameters?: ParameterMap;
  readonly requireConfirmation?: RequireConfirmation;
};

export const WebDataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceConfiguration: WebSourceConfiguration,
    crawlerConfiguration: optionalKey(
      optionalRestJsonMember(WebCrawlerConfiguration),
    ),
  }).annotate({ identifier: "WebDataSourceConfiguration" }),
);

export type WebDataSourceConfiguration = {
  readonly sourceConfiguration: WebSourceConfiguration;
  readonly crawlerConfiguration?: WebCrawlerConfiguration;
};

export const CustomTransformationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      intermediateStorage: IntermediateStorage,
      transformations: Schema_Array(Transformation).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }).annotate({ identifier: "CustomTransformationConfiguration" }),
  );

export type CustomTransformationConfiguration = {
  readonly intermediateStorage: IntermediateStorage;
  readonly transformations: ReadonlyArray<Transformation>;
};

export const ContextEnrichmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: ContextEnrichmentType,
      bedrockFoundationModelConfiguration: optionalKey(
        optionalRestJsonMember(
          BedrockFoundationModelContextEnrichmentConfiguration,
        ),
      ),
    }).annotate({ identifier: "ContextEnrichmentConfiguration" }),
);

export type ContextEnrichmentConfiguration = {
  readonly type: ContextEnrichmentType;
  readonly bedrockFoundationModelConfiguration?: BedrockFoundationModelContextEnrichmentConfiguration;
};

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    role: ConversationRole,
    content: Schema_Array(ContentBlock),
  }).annotate({ identifier: "Message" }),
);

export type Message = {
  readonly role: ConversationRole;
  readonly content: ReadonlyArray<ContentBlock>;
};

export const DocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: MetadataSourceType,
    inlineAttributes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetadataAttribute).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    s3Location: optionalKey(optionalRestJsonMember(CustomS3Location)),
    accessControlList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DocumentAccessControlEntry).check(isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "DocumentMetadata" }),
);

export type DocumentMetadata = {
  readonly type: MetadataSourceType;
  readonly inlineAttributes?: ReadonlyArray<MetadataAttribute>;
  readonly s3Location?: CustomS3Location;
  readonly accessControlList?: ReadonlyArray<DocumentAccessControlEntry>;
};

export const DocumentContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSourceType: ContentDataSourceType,
    custom: optionalKey(optionalRestJsonMember(CustomContent)),
    s3: optionalKey(optionalRestJsonMember(S3Content)),
  }).annotate({ identifier: "DocumentContent" }),
);

export type DocumentContent = {
  readonly dataSourceType: ContentDataSourceType;
  readonly custom?: CustomContent;
  readonly s3?: S3Content;
};

export const SyncSchedule = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        daily: DailySchedule,
      }).annotate({ title: "daily" }),
      Struct({
        weekly: WeeklySchedule,
      }).annotate({ title: "weekly" }),
      Struct({
        monthly: MonthlySchedule,
      }).annotate({ title: "monthly" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SyncSchedule" }),
);

export type SyncSchedule =
  | {
      readonly daily: DailySchedule;
    }
  | {
      readonly weekly: WeeklySchedule;
    }
  | {
      readonly monthly: MonthlySchedule;
    };

export const ConfluenceCrawlerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filterConfiguration: optionalKey(
        optionalRestJsonMember(CrawlFilterConfiguration),
      ),
    }).annotate({ identifier: "ConfluenceCrawlerConfiguration" }),
);

export type ConfluenceCrawlerConfiguration = {
  readonly filterConfiguration?: CrawlFilterConfiguration;
};

export const SalesforceCrawlerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filterConfiguration: optionalKey(
        optionalRestJsonMember(CrawlFilterConfiguration),
      ),
    }).annotate({ identifier: "SalesforceCrawlerConfiguration" }),
);

export type SalesforceCrawlerConfiguration = {
  readonly filterConfiguration?: CrawlFilterConfiguration;
};

export const SharePointCrawlerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filterConfiguration: optionalKey(
        optionalRestJsonMember(CrawlFilterConfiguration),
      ),
    }).annotate({ identifier: "SharePointCrawlerConfiguration" }),
);

export type SharePointCrawlerConfiguration = {
  readonly filterConfiguration?: CrawlFilterConfiguration;
};

export const EmbeddingModelConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bedrockEmbeddingModelConfiguration: optionalKey(
        optionalRestJsonMember(BedrockEmbeddingModelConfiguration),
      ),
    }).annotate({ identifier: "EmbeddingModelConfiguration" }),
);

export type EmbeddingModelConfiguration = {
  readonly bedrockEmbeddingModelConfiguration?: BedrockEmbeddingModelConfiguration;
};

export const RedshiftQueryEngineConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: RedshiftQueryEngineType,
      serverlessConfiguration: optionalKey(
        optionalRestJsonMember(RedshiftServerlessConfiguration),
      ),
      provisionedConfiguration: optionalKey(
        optionalRestJsonMember(RedshiftProvisionedConfiguration),
      ),
    }).annotate({ identifier: "RedshiftQueryEngineConfiguration" }),
  );

export type RedshiftQueryEngineConfiguration = {
  readonly type: RedshiftQueryEngineType;
  readonly serverlessConfiguration?: RedshiftServerlessConfiguration;
  readonly provisionedConfiguration?: RedshiftProvisionedConfiguration;
};

export const QueryGenerationContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tables: optionalKey(
      optionalRestJsonMember(
        Schema_Array(QueryGenerationTable).check(isMaxLength(50)),
      ),
    ),
    curatedQueries: optionalKey(
      optionalRestJsonMember(Schema_Array(CuratedQuery).check(isMaxLength(10))),
    ),
  }).annotate({ identifier: "QueryGenerationContext", format: "password" }),
);

export type QueryGenerationContext = {
  readonly tables?: ReadonlyArray<QueryGenerationTable>;
  readonly curatedQueries?: ReadonlyArray<CuratedQuery>;
};

export const ToolConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tools: Schema_Array(Tool)
      .annotate({ format: "password" })
      .check(isMinLength(1)),
    toolChoice: optionalKey(optionalRestJsonMember(ToolChoice)),
  }).annotate({ identifier: "ToolConfiguration" }),
);

export type ToolConfiguration = {
  readonly tools: ReadonlyArray<Tool>;
  readonly toolChoice?: ToolChoice;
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

export const CreateAgentResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agent: Agent,
  }),
);

export type CreateAgentResponseContent = {
  readonly agent: Agent;
};

export const GetAgentResponseContent = CreateAgentResponseContent;

export type GetAgentResponseContent = {
  readonly agent: Agent;
};

export const UpdateAgentResponseContent = CreateAgentResponseContent;

export type UpdateAgentResponseContent = {
  readonly agent: Agent;
};

export const GetAgentVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentVersion: AgentVersion,
    }),
);

export type GetAgentVersionResponseContent = {
  readonly agentVersion: AgentVersion;
};

export const ValidateFlowDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      validations: Schema_Array(FlowValidation).check(isMaxLength(100)),
    }),
  );

export type ValidateFlowDefinitionResponseContent = {
  readonly validations: ReadonlyArray<FlowValidation>;
};

export const FunctionSchema = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        functions: Schema_Array(Function1),
      }).annotate({ title: "functions" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FunctionSchema" }),
);

export type FunctionSchema = {
  readonly functions: ReadonlyArray<Function1>;
};

export const VectorIngestionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      chunkingConfiguration: optionalKey(
        optionalRestJsonMember(ChunkingConfiguration),
      ),
      customTransformationConfiguration: optionalKey(
        optionalRestJsonMember(CustomTransformationConfiguration),
      ),
      parsingConfiguration: optionalKey(
        optionalRestJsonMember(ParsingConfiguration),
      ),
      contextEnrichmentConfiguration: optionalKey(
        optionalRestJsonMember(ContextEnrichmentConfiguration),
      ),
    }).annotate({ identifier: "VectorIngestionConfiguration" }),
);

export type VectorIngestionConfiguration = {
  readonly chunkingConfiguration?: ChunkingConfiguration;
  readonly customTransformationConfiguration?: CustomTransformationConfiguration;
  readonly parsingConfiguration?: ParsingConfiguration;
  readonly contextEnrichmentConfiguration?: ContextEnrichmentConfiguration;
};

export const KnowledgeBaseDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metadata: optionalKey(optionalRestJsonMember(DocumentMetadata)),
    content: DocumentContent,
  }).annotate({ identifier: "KnowledgeBaseDocument" }),
);

export type KnowledgeBaseDocument = {
  readonly metadata?: DocumentMetadata;
  readonly content: DocumentContent;
};

export const ManagedKnowledgeBaseConnectorConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deletionProtectionConfiguration: optionalKey(
        optionalRestJsonMember(DeletionProtectionConfiguration),
      ),
      mediaExtractionConfiguration: optionalKey(
        optionalRestJsonMember(MediaExtractionConfiguration),
      ),
      connectorParameters: optionalKey(
        optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
      ),
      syncSchedule: optionalKey(optionalRestJsonMember(SyncSchedule)),
    }).annotate({ identifier: "ManagedKnowledgeBaseConnectorConfiguration" }),
  );

export type ManagedKnowledgeBaseConnectorConfiguration = {
  readonly deletionProtectionConfiguration?: DeletionProtectionConfiguration;
  readonly mediaExtractionConfiguration?: MediaExtractionConfiguration;
  readonly connectorParameters?: typeof Json.Type;
  readonly syncSchedule?: SyncSchedule;
};

export const ConfluenceDataSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceConfiguration: ConfluenceSourceConfiguration,
      crawlerConfiguration: optionalKey(
        optionalRestJsonMember(ConfluenceCrawlerConfiguration),
      ),
    }).annotate({ identifier: "ConfluenceDataSourceConfiguration" }),
  );

export type ConfluenceDataSourceConfiguration = {
  readonly sourceConfiguration: ConfluenceSourceConfiguration;
  readonly crawlerConfiguration?: ConfluenceCrawlerConfiguration;
};

export const SalesforceDataSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceConfiguration: SalesforceSourceConfiguration,
      crawlerConfiguration: optionalKey(
        optionalRestJsonMember(SalesforceCrawlerConfiguration),
      ),
    }).annotate({ identifier: "SalesforceDataSourceConfiguration" }),
  );

export type SalesforceDataSourceConfiguration = {
  readonly sourceConfiguration: SalesforceSourceConfiguration;
  readonly crawlerConfiguration?: SalesforceCrawlerConfiguration;
};

export const SharePointDataSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceConfiguration: SharePointSourceConfiguration,
      crawlerConfiguration: optionalKey(
        optionalRestJsonMember(SharePointCrawlerConfiguration),
      ),
    }).annotate({ identifier: "SharePointDataSourceConfiguration" }),
  );

export type SharePointDataSourceConfiguration = {
  readonly sourceConfiguration: SharePointSourceConfiguration;
  readonly crawlerConfiguration?: SharePointCrawlerConfiguration;
};

export const VectorKnowledgeBaseConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      embeddingModelArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      embeddingModelConfiguration: optionalKey(
        optionalRestJsonMember(EmbeddingModelConfiguration),
      ),
      supplementalDataStorageConfiguration: optionalKey(
        optionalRestJsonMember(SupplementalDataStorageConfiguration),
      ),
    }).annotate({ identifier: "VectorKnowledgeBaseConfiguration" }),
  );

export type VectorKnowledgeBaseConfiguration = {
  readonly embeddingModelArn: typeof Schema_String.Type;
  readonly embeddingModelConfiguration?: EmbeddingModelConfiguration;
  readonly supplementalDataStorageConfiguration?: SupplementalDataStorageConfiguration;
};

export const ManagedKnowledgeBaseConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      embeddingModelType: optionalKey(
        optionalRestJsonMember(EmbeddingModelType),
      ),
      embeddingModelArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
      embeddingModelConfiguration: optionalKey(
        optionalRestJsonMember(EmbeddingModelConfiguration),
      ),
      serverSideEncryptionConfiguration: optionalKey(
        optionalRestJsonMember(ServerSideEncryptionConfiguration),
      ),
      supplementalDataStorageConfiguration: optionalKey(
        optionalRestJsonMember(SupplementalDataStorageConfiguration),
      ),
    }).annotate({ identifier: "ManagedKnowledgeBaseConfiguration" }),
  );

export type ManagedKnowledgeBaseConfiguration = {
  readonly embeddingModelType?: EmbeddingModelType;
  readonly embeddingModelArn?: typeof Schema_String.Type;
  readonly embeddingModelConfiguration?: EmbeddingModelConfiguration;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly supplementalDataStorageConfiguration?: SupplementalDataStorageConfiguration;
};

export const QueryGenerationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      executionTimeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
      generationContext: optionalKey(
        optionalRestJsonMember(QueryGenerationContext),
      ),
    }).annotate({ identifier: "QueryGenerationConfiguration" }),
);

export type QueryGenerationConfiguration = {
  readonly executionTimeoutSeconds?: typeof Schema_Number.Type;
  readonly generationContext?: QueryGenerationContext;
};

export const ChatPromptTemplateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      messages: Schema_Array(Message),
      system: optionalKey(
        optionalRestJsonMember(Schema_Array(SystemContentBlock)),
      ),
      inputVariables: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PromptInputVariable)
            .annotate({ format: "password" })
            .check(isMaxLength(20)),
        ),
      ),
      toolConfiguration: optionalKey(optionalRestJsonMember(ToolConfiguration)),
    }).annotate({
      identifier: "ChatPromptTemplateConfiguration",
      format: "password",
    }),
);

export type ChatPromptTemplateConfiguration = {
  readonly messages: ReadonlyArray<Message>;
  readonly system?: ReadonlyArray<SystemContentBlock>;
  readonly inputVariables?: ReadonlyArray<PromptInputVariable>;
  readonly toolConfiguration?: ToolConfiguration;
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

export const CreateAgentActionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_2,
      ),
      actionGroupName: Schema_String.check(schemaPattern_3),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      parentActionGroupSignature: optionalKey(
        optionalRestJsonMember(ActionGroupSignature),
      ),
      parentActionGroupSignatureParams: optionalKey(
        optionalRestJsonMember(ActionGroupSignatureParams),
      ),
      actionGroupExecutor: optionalKey(
        optionalRestJsonMember(ActionGroupExecutor),
      ),
      apiSchema: optionalKey(optionalRestJsonMember(APISchema)),
      actionGroupState: optionalKey(optionalRestJsonMember(ActionGroupState)),
      functionSchema: optionalKey(optionalRestJsonMember(FunctionSchema)),
    }),
);

export type CreateAgentActionGroupRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly actionGroupName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentActionGroupSignature?: ActionGroupSignature;
  readonly parentActionGroupSignatureParams?: ActionGroupSignatureParams;
  readonly actionGroupExecutor?: ActionGroupExecutor;
  readonly apiSchema?: APISchema;
  readonly actionGroupState?: ActionGroupState;
  readonly functionSchema?: FunctionSchema;
};

export const UpdateAgentActionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentId: Schema_String.check(schemaPattern),
      agentVersion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_2,
      ),
      actionGroupId: Schema_String.check(schemaPattern),
      actionGroupName: Schema_String.check(schemaPattern_3),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      parentActionGroupSignature: optionalKey(
        optionalRestJsonMember(ActionGroupSignature),
      ),
      parentActionGroupSignatureParams: optionalKey(
        optionalRestJsonMember(ActionGroupSignatureParams),
      ),
      actionGroupExecutor: optionalKey(
        optionalRestJsonMember(ActionGroupExecutor),
      ),
      actionGroupState: optionalKey(optionalRestJsonMember(ActionGroupState)),
      apiSchema: optionalKey(optionalRestJsonMember(APISchema)),
      functionSchema: optionalKey(optionalRestJsonMember(FunctionSchema)),
    }),
);

export type UpdateAgentActionGroupRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly actionGroupId: typeof Schema_String.Type;
  readonly actionGroupName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentActionGroupSignature?: ActionGroupSignature;
  readonly parentActionGroupSignatureParams?: ActionGroupSignatureParams;
  readonly actionGroupExecutor?: ActionGroupExecutor;
  readonly actionGroupState?: ActionGroupState;
  readonly apiSchema?: APISchema;
  readonly functionSchema?: FunctionSchema;
};

export const AgentActionGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentId: Schema_String.check(schemaPattern),
    agentVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_16,
    ),
    actionGroupId: Schema_String.check(schemaPattern),
    actionGroupName: Schema_String.check(schemaPattern_3),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    parentActionSignature: optionalKey(
      optionalRestJsonMember(ActionGroupSignature),
    ),
    parentActionGroupSignatureParams: optionalKey(
      optionalRestJsonMember(ActionGroupSignatureParams),
    ),
    actionGroupExecutor: optionalKey(
      optionalRestJsonMember(ActionGroupExecutor),
    ),
    apiSchema: optionalKey(optionalRestJsonMember(APISchema)),
    functionSchema: optionalKey(optionalRestJsonMember(FunctionSchema)),
    actionGroupState: ActionGroupState,
  }).annotate({ identifier: "AgentActionGroup" }),
);

export type AgentActionGroup = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentVersion: typeof Schema_String.Type;
  readonly actionGroupId: typeof Schema_String.Type;
  readonly actionGroupName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly parentActionSignature?: ActionGroupSignature;
  readonly parentActionGroupSignatureParams?: ActionGroupSignatureParams;
  readonly actionGroupExecutor?: ActionGroupExecutor;
  readonly apiSchema?: APISchema;
  readonly functionSchema?: FunctionSchema;
  readonly actionGroupState: ActionGroupState;
};

export const IngestKnowledgeBaseDocumentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.check(schemaPattern),
      dataSourceId: Schema_String.check(schemaPattern),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      documents: Schema_Array(KnowledgeBaseDocument).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type IngestKnowledgeBaseDocumentsRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly documents: ReadonlyArray<KnowledgeBaseDocument>;
};

export const DataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: DataSourceType,
    managedKnowledgeBaseConnectorConfiguration: optionalKey(
      optionalRestJsonMember(ManagedKnowledgeBaseConnectorConfiguration),
    ),
    s3Configuration: optionalKey(
      optionalRestJsonMember(S3DataSourceConfiguration),
    ),
    webConfiguration: optionalKey(
      optionalRestJsonMember(WebDataSourceConfiguration),
    ),
    confluenceConfiguration: optionalKey(
      optionalRestJsonMember(ConfluenceDataSourceConfiguration),
    ),
    salesforceConfiguration: optionalKey(
      optionalRestJsonMember(SalesforceDataSourceConfiguration),
    ),
    sharePointConfiguration: optionalKey(
      optionalRestJsonMember(SharePointDataSourceConfiguration),
    ),
  }).annotate({ identifier: "DataSourceConfiguration" }),
);

export type DataSourceConfiguration = {
  readonly type: DataSourceType;
  readonly managedKnowledgeBaseConnectorConfiguration?: ManagedKnowledgeBaseConnectorConfiguration;
  readonly s3Configuration?: S3DataSourceConfiguration;
  readonly webConfiguration?: WebDataSourceConfiguration;
  readonly confluenceConfiguration?: ConfluenceDataSourceConfiguration;
  readonly salesforceConfiguration?: SalesforceDataSourceConfiguration;
  readonly sharePointConfiguration?: SharePointDataSourceConfiguration;
};

export const RedshiftConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    storageConfigurations: Schema_Array(
      RedshiftQueryEngineStorageConfiguration,
    ).check(isMinLength(1), isMaxLength(1)),
    queryEngineConfiguration: RedshiftQueryEngineConfiguration,
    queryGenerationConfiguration: optionalKey(
      optionalRestJsonMember(QueryGenerationConfiguration),
    ),
  }).annotate({ identifier: "RedshiftConfiguration" }),
);

export type RedshiftConfiguration = {
  readonly storageConfigurations: ReadonlyArray<RedshiftQueryEngineStorageConfiguration>;
  readonly queryEngineConfiguration: RedshiftQueryEngineConfiguration;
  readonly queryGenerationConfiguration?: QueryGenerationConfiguration;
};

export const PromptTemplateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          text: TextPromptTemplateConfiguration,
        }).annotate({ title: "text" }),
        Struct({
          chat: ChatPromptTemplateConfiguration,
        }).annotate({ title: "chat" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PromptTemplateConfiguration" }),
);

export type PromptTemplateConfiguration =
  | {
      readonly text: TextPromptTemplateConfiguration;
    }
  | {
      readonly chat: ChatPromptTemplateConfiguration;
    };

export const KnowledgeBaseFlowNodeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBaseId: Schema_String.annotate({ default: "" }).check(
        isMaxCodePoints(10),
        schemaPattern_69,
      ),
      modelId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
      guardrailConfiguration: optionalKey(
        optionalRestJsonMember(GuardrailConfiguration),
      ),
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
      promptTemplate: optionalKey(
        optionalRestJsonMember(KnowledgeBasePromptTemplate),
      ),
      inferenceConfiguration: optionalKey(
        optionalRestJsonMember(PromptInferenceConfiguration),
      ),
      rerankingConfiguration: optionalKey(
        optionalRestJsonMember(VectorSearchRerankingConfiguration),
      ),
      orchestrationConfiguration: optionalKey(
        optionalRestJsonMember(KnowledgeBaseOrchestrationConfiguration),
      ),
    }).annotate({ identifier: "KnowledgeBaseFlowNodeConfiguration" }),
  );

export type KnowledgeBaseFlowNodeConfiguration = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly modelId?: typeof Schema_String.Type;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly numberOfResults?: typeof Schema_Number.Type;
  readonly promptTemplate?: KnowledgeBasePromptTemplate;
  readonly inferenceConfiguration?: PromptInferenceConfiguration;
  readonly rerankingConfiguration?: VectorSearchRerankingConfiguration;
  readonly orchestrationConfiguration?: KnowledgeBaseOrchestrationConfiguration;
};

export const CreateAgentActionGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentActionGroup: AgentActionGroup,
    }),
  );

export type CreateAgentActionGroupResponseContent = {
  readonly agentActionGroup: AgentActionGroup;
};

export const GetAgentActionGroupResponseContent =
  CreateAgentActionGroupResponseContent;

export type GetAgentActionGroupResponseContent = {
  readonly agentActionGroup: AgentActionGroup;
};

export const UpdateAgentActionGroupResponseContent =
  CreateAgentActionGroupResponseContent;

export type UpdateAgentActionGroupResponseContent = {
  readonly agentActionGroup: AgentActionGroup;
};

export const CreateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    dataSourceConfiguration: DataSourceConfiguration,
    dataDeletionPolicy: optionalKey(optionalRestJsonMember(DataDeletionPolicy)),
    serverSideEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    vectorIngestionConfiguration: optionalKey(
      optionalRestJsonMember(VectorIngestionConfiguration),
    ),
  }),
);

export type CreateDataSourceRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dataSourceConfiguration: DataSourceConfiguration;
  readonly dataDeletionPolicy?: DataDeletionPolicy;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly vectorIngestionConfiguration?: VectorIngestionConfiguration;
};

export const UpdateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    dataSourceId: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    dataSourceConfiguration: DataSourceConfiguration,
    dataDeletionPolicy: optionalKey(optionalRestJsonMember(DataDeletionPolicy)),
    serverSideEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    vectorIngestionConfiguration: optionalKey(
      optionalRestJsonMember(VectorIngestionConfiguration),
    ),
  }),
);

export type UpdateDataSourceRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dataSourceConfiguration: DataSourceConfiguration;
  readonly dataDeletionPolicy?: DataDeletionPolicy;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly vectorIngestionConfiguration?: VectorIngestionConfiguration;
};

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    dataSourceId: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    status: DataSourceStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    dataSourceConfiguration: DataSourceConfiguration,
    serverSideEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    vectorIngestionConfiguration: optionalKey(
      optionalRestJsonMember(VectorIngestionConfiguration),
    ),
    dataDeletionPolicy: optionalKey(optionalRestJsonMember(DataDeletionPolicy)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    failureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
          isMaxLength(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: DataSourceStatus;
  readonly description?: typeof Schema_String.Type;
  readonly dataSourceConfiguration: DataSourceConfiguration;
  readonly serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly vectorIngestionConfiguration?: VectorIngestionConfiguration;
  readonly dataDeletionPolicy?: DataDeletionPolicy;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SqlKnowledgeBaseConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: QueryEngineType,
      redshiftConfiguration: optionalKey(
        optionalRestJsonMember(RedshiftConfiguration),
      ),
    }).annotate({ identifier: "SqlKnowledgeBaseConfiguration" }),
);

export type SqlKnowledgeBaseConfiguration = {
  readonly type: QueryEngineType;
  readonly redshiftConfiguration?: RedshiftConfiguration;
};

export const PromptVariant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    templateType: PromptTemplateType,
    templateConfiguration: PromptTemplateConfiguration,
    modelId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    inferenceConfiguration: optionalKey(
      optionalRestJsonMember(PromptInferenceConfiguration),
    ),
    metadata: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PromptMetadataEntry)
          .annotate({ format: "password" })
          .check(isMaxLength(50)),
      ),
    ),
    additionalModelRequestFields: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    genAiResource: optionalKey(optionalRestJsonMember(PromptGenAiResource)),
  }).annotate({ identifier: "PromptVariant", format: "password" }),
);

export type PromptVariant = {
  readonly name: typeof Schema_String.Type;
  readonly templateType: PromptTemplateType;
  readonly templateConfiguration: PromptTemplateConfiguration;
  readonly modelId?: typeof Schema_String.Type;
  readonly inferenceConfiguration?: PromptInferenceConfiguration;
  readonly metadata?: ReadonlyArray<PromptMetadataEntry>;
  readonly additionalModelRequestFields?: typeof Json.Type;
  readonly genAiResource?: PromptGenAiResource;
};

export const PromptFlowNodeInlineConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      templateType: suspend(
        (): Codec<PromptTemplateType> => PromptTemplateType,
      ).annotate({ default: "TEXT" }),
      templateConfiguration: PromptTemplateConfiguration,
      modelId: Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
        schemaPattern_78,
      ),
      inferenceConfiguration: optionalKey(
        optionalRestJsonMember(PromptInferenceConfiguration),
      ),
      additionalModelRequestFields: optionalKey(
        optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
      ),
    }).annotate({ identifier: "PromptFlowNodeInlineConfiguration" }),
  );

export type PromptFlowNodeInlineConfiguration = {
  readonly templateType: PromptTemplateType;
  readonly templateConfiguration: PromptTemplateConfiguration;
  readonly modelId: typeof Schema_String.Type;
  readonly inferenceConfiguration?: PromptInferenceConfiguration;
  readonly additionalModelRequestFields?: typeof Json.Type;
};

export const CreateDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dataSource: DataSource,
    }),
);

export type CreateDataSourceResponseContent = {
  readonly dataSource: DataSource;
};

export const GetDataSourceResponseContent = CreateDataSourceResponseContent;

export type GetDataSourceResponseContent = {
  readonly dataSource: DataSource;
};

export const UpdateDataSourceResponseContent = CreateDataSourceResponseContent;

export type UpdateDataSourceResponseContent = {
  readonly dataSource: DataSource;
};

export const KnowledgeBaseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: KnowledgeBaseType,
    vectorKnowledgeBaseConfiguration: optionalKey(
      optionalRestJsonMember(VectorKnowledgeBaseConfiguration),
    ),
    managedKnowledgeBaseConfiguration: optionalKey(
      optionalRestJsonMember(ManagedKnowledgeBaseConfiguration),
    ),
    kendraKnowledgeBaseConfiguration: optionalKey(
      optionalRestJsonMember(KendraKnowledgeBaseConfiguration),
    ),
    sqlKnowledgeBaseConfiguration: optionalKey(
      optionalRestJsonMember(SqlKnowledgeBaseConfiguration),
    ),
  }).annotate({ identifier: "KnowledgeBaseConfiguration" }),
);

export type KnowledgeBaseConfiguration = {
  readonly type: KnowledgeBaseType;
  readonly vectorKnowledgeBaseConfiguration?: VectorKnowledgeBaseConfiguration;
  readonly managedKnowledgeBaseConfiguration?: ManagedKnowledgeBaseConfiguration;
  readonly kendraKnowledgeBaseConfiguration?: KendraKnowledgeBaseConfiguration;
  readonly sqlKnowledgeBaseConfiguration?: SqlKnowledgeBaseConfiguration;
};

export const CreatePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    defaultVariant: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    variants: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PromptVariant)
          .annotate({ format: "password" })
          .check(isMaxLength(1)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreatePromptRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly defaultVariant?: typeof Schema_String.Type;
  readonly variants?: ReadonlyArray<PromptVariant>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const CreatePromptResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(schemaPattern_3),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      customerEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      defaultVariant: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      variants: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PromptVariant)
            .annotate({ format: "password" })
            .check(isMaxLength(1)),
        ),
      ),
      id: Schema_String.check(schemaPattern),
      arn: Schema_String.check(schemaPattern_15),
      version: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_16,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreatePromptResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly defaultVariant?: typeof Schema_String.Type;
  readonly variants?: ReadonlyArray<PromptVariant>;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const CreatePromptVersionResponseContent = CreatePromptResponseContent;

export type CreatePromptVersionResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly defaultVariant?: typeof Schema_String.Type;
  readonly variants?: ReadonlyArray<PromptVariant>;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetPromptResponseContent = CreatePromptResponseContent;

export type GetPromptResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly defaultVariant?: typeof Schema_String.Type;
  readonly variants?: ReadonlyArray<PromptVariant>;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdatePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    defaultVariant: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    variants: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PromptVariant)
          .annotate({ format: "password" })
          .check(isMaxLength(1)),
      ),
    ),
    promptIdentifier: Schema_String.check(schemaPattern_17),
  }),
);

export type UpdatePromptRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly defaultVariant?: typeof Schema_String.Type;
  readonly variants?: ReadonlyArray<PromptVariant>;
  readonly promptIdentifier: typeof Schema_String.Type;
};

export const UpdatePromptResponseContent = CreatePromptResponseContent;

export type UpdatePromptResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly defaultVariant?: typeof Schema_String.Type;
  readonly variants?: ReadonlyArray<PromptVariant>;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const PromptFlowNodeSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          resource: PromptFlowNodeResourceConfiguration,
        }).annotate({ title: "resource" }),
        Struct({
          inline: PromptFlowNodeInlineConfiguration,
        }).annotate({ title: "inline" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PromptFlowNodeSourceConfiguration" }),
  );

export type PromptFlowNodeSourceConfiguration =
  | {
      readonly resource: PromptFlowNodeResourceConfiguration;
    }
  | {
      readonly inline: PromptFlowNodeInlineConfiguration;
    };

export const CreateKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_7),
    knowledgeBaseConfiguration: KnowledgeBaseConfiguration,
    storageConfiguration: optionalKey(
      optionalRestJsonMember(StorageConfiguration),
    ),
    userContextModeForRetrieval: optionalKey(
      optionalRestJsonMember(UserContextModeForRetrieval),
    ),
    trustedIdentitySources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TrustedIdentitySource).check(isMaxLength(5)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateKnowledgeBaseRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly knowledgeBaseConfiguration: KnowledgeBaseConfiguration;
  readonly storageConfiguration?: StorageConfiguration;
  readonly userContextModeForRetrieval?: UserContextModeForRetrieval;
  readonly trustedIdentitySources?: ReadonlyArray<TrustedIdentitySource>;
  readonly tags?: TagsMap;
};

export const UpdateKnowledgeBaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_7),
    knowledgeBaseConfiguration: KnowledgeBaseConfiguration,
    storageConfiguration: optionalKey(
      optionalRestJsonMember(StorageConfiguration),
    ),
    metadataConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetadataConfiguration).check(isMaxLength(30)),
      ),
    ),
    userContextModeForRetrieval: optionalKey(
      optionalRestJsonMember(UserContextModeForRetrieval),
    ),
    trustedIdentitySources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TrustedIdentitySource).check(isMaxLength(5)),
      ),
    ),
  }),
);

export type UpdateKnowledgeBaseRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly knowledgeBaseConfiguration: KnowledgeBaseConfiguration;
  readonly storageConfiguration?: StorageConfiguration;
  readonly metadataConfigurations?: ReadonlyArray<MetadataConfiguration>;
  readonly userContextModeForRetrieval?: UserContextModeForRetrieval;
  readonly trustedIdentitySources?: ReadonlyArray<TrustedIdentitySource>;
};

export const KnowledgeBase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseId: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_3),
    knowledgeBaseArn: Schema_String.check(
      isMaxCodePoints(128),
      schemaPattern_44,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    roleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_7),
    knowledgeBaseConfiguration: KnowledgeBaseConfiguration,
    storageConfiguration: optionalKey(
      optionalRestJsonMember(StorageConfiguration),
    ),
    status: KnowledgeBaseStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    failureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
          isMaxLength(2048),
        ),
      ),
    ),
    metadataConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetadataConfiguration).check(isMaxLength(30)),
      ),
    ),
    userContextModeForRetrieval: optionalKey(
      optionalRestJsonMember(UserContextModeForRetrieval),
    ),
    trustedIdentitySources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TrustedIdentitySource).check(isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "KnowledgeBase" }),
);

export type KnowledgeBase = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly knowledgeBaseArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly knowledgeBaseConfiguration: KnowledgeBaseConfiguration;
  readonly storageConfiguration?: StorageConfiguration;
  readonly status: KnowledgeBaseStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly metadataConfigurations?: ReadonlyArray<MetadataConfiguration>;
  readonly userContextModeForRetrieval?: UserContextModeForRetrieval;
  readonly trustedIdentitySources?: ReadonlyArray<TrustedIdentitySource>;
};

export const PromptFlowNodeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceConfiguration: PromptFlowNodeSourceConfiguration,
      guardrailConfiguration: optionalKey(
        optionalRestJsonMember(GuardrailConfiguration),
      ),
    }).annotate({ identifier: "PromptFlowNodeConfiguration" }),
);

export type PromptFlowNodeConfiguration = {
  readonly sourceConfiguration: PromptFlowNodeSourceConfiguration;
  readonly guardrailConfiguration?: GuardrailConfiguration;
};

export const CreateKnowledgeBaseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      knowledgeBase: KnowledgeBase,
    }),
  );

export type CreateKnowledgeBaseResponseContent = {
  readonly knowledgeBase: KnowledgeBase;
};

export const GetKnowledgeBaseResponseContent =
  CreateKnowledgeBaseResponseContent;

export type GetKnowledgeBaseResponseContent = {
  readonly knowledgeBase: KnowledgeBase;
};

export const UpdateKnowledgeBaseResponseContent =
  CreateKnowledgeBaseResponseContent;

export type UpdateKnowledgeBaseResponseContent = {
  readonly knowledgeBase: KnowledgeBase;
};

export const FlowNodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        input: InputFlowNodeConfiguration,
      }).annotate({ title: "input" }),
      Struct({
        output: OutputFlowNodeConfiguration,
      }).annotate({ title: "output" }),
      Struct({
        knowledgeBase: KnowledgeBaseFlowNodeConfiguration,
      }).annotate({ title: "knowledgeBase" }),
      Struct({
        condition: ConditionFlowNodeConfiguration,
      }).annotate({ title: "condition" }),
      Struct({
        lex: LexFlowNodeConfiguration,
      }).annotate({ title: "lex" }),
      Struct({
        prompt: PromptFlowNodeConfiguration,
      }).annotate({ title: "prompt" }),
      Struct({
        lambdaFunction: LambdaFunctionFlowNodeConfiguration,
      }).annotate({ title: "lambdaFunction" }),
      Struct({
        storage: StorageFlowNodeConfiguration,
      }).annotate({ title: "storage" }),
      Struct({
        agent: AgentFlowNodeConfiguration,
      }).annotate({ title: "agent" }),
      Struct({
        retrieval: RetrievalFlowNodeConfiguration,
      }).annotate({ title: "retrieval" }),
      Struct({
        iterator: IteratorFlowNodeConfiguration,
      }).annotate({ title: "iterator" }),
      Struct({
        collector: CollectorFlowNodeConfiguration,
      }).annotate({ title: "collector" }),
      Struct({
        inlineCode: InlineCodeFlowNodeConfiguration,
      }).annotate({ title: "inlineCode" }),
      Struct({
        loop: LoopFlowNodeConfiguration,
      }).annotate({ title: "loop" }),
      Struct({
        loopInput: LoopInputFlowNodeConfiguration,
      }).annotate({ title: "loopInput" }),
      Struct({
        loopController: LoopControllerFlowNodeConfiguration,
      }).annotate({ title: "loopController" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowNodeConfiguration" }),
);

export type FlowNodeConfiguration =
  | {
      readonly input: InputFlowNodeConfiguration;
    }
  | {
      readonly output: OutputFlowNodeConfiguration;
    }
  | {
      readonly knowledgeBase: KnowledgeBaseFlowNodeConfiguration;
    }
  | {
      readonly condition: ConditionFlowNodeConfiguration;
    }
  | {
      readonly lex: LexFlowNodeConfiguration;
    }
  | {
      readonly prompt: PromptFlowNodeConfiguration;
    }
  | {
      readonly lambdaFunction: LambdaFunctionFlowNodeConfiguration;
    }
  | {
      readonly storage: StorageFlowNodeConfiguration;
    }
  | {
      readonly agent: AgentFlowNodeConfiguration;
    }
  | {
      readonly retrieval: RetrievalFlowNodeConfiguration;
    }
  | {
      readonly iterator: IteratorFlowNodeConfiguration;
    }
  | {
      readonly collector: CollectorFlowNodeConfiguration;
    }
  | {
      readonly inlineCode: InlineCodeFlowNodeConfiguration;
    }
  | {
      readonly loop: LoopFlowNodeConfiguration;
    }
  | {
      readonly loopInput: LoopInputFlowNodeConfiguration;
    }
  | {
      readonly loopController: LoopControllerFlowNodeConfiguration;
    };

export const FlowNode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_51),
    type: FlowNodeType,
    configuration: optionalKey(optionalRestJsonMember(FlowNodeConfiguration)),
    inputs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FlowNodeInput).check(isMaxLength(20)),
      ),
    ),
    outputs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FlowNodeOutput).check(isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "FlowNode" }),
);

export type FlowNode = {
  readonly name: typeof Schema_String.Type;
  readonly type: FlowNodeType;
  readonly configuration?: FlowNodeConfiguration;
  readonly inputs?: ReadonlyArray<FlowNodeInput>;
  readonly outputs?: ReadonlyArray<FlowNodeOutput>;
};

export const FlowDefinition: Codec<FlowDefinition> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nodes: optionalKey(
        optionalRestJsonMember(Schema_Array(FlowNode).check(isMaxLength(40))),
      ),
      connections: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FlowConnection).check(isMaxLength(20)),
        ),
      ),
    }).annotate({ identifier: "FlowDefinition", format: "password" }),
  );

export type FlowDefinition = {
  readonly nodes?: ReadonlyArray<FlowNode>;
  readonly connections?: ReadonlyArray<FlowConnection>;
};

export const CreateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    executionRoleArn: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    definition: optionalKey(optionalRestJsonMember(FlowDefinition)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateFlowRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly definition?: FlowDefinition;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const CreateFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    executionRoleArn: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    id: Schema_String.check(schemaPattern),
    arn: Schema_String.check(schemaPattern_10),
    status: FlowStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    version: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(5),
      schemaPattern_2,
    ),
    definition: optionalKey(optionalRestJsonMember(FlowDefinition)),
  }),
);

export type CreateFlowResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: FlowStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly definition?: FlowDefinition;
};

export const CreateFlowVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(schemaPattern_3),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      executionRoleArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      customerEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      id: Schema_String.check(schemaPattern),
      arn: Schema_String.check(schemaPattern_10),
      status: FlowStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      version: Schema_String.check(schemaPattern_14),
      definition: optionalKey(optionalRestJsonMember(FlowDefinition)),
    }),
  );

export type CreateFlowVersionResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: FlowStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly definition?: FlowDefinition;
};

export const GetFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    executionRoleArn: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    id: Schema_String.check(schemaPattern),
    arn: Schema_String.check(schemaPattern_10),
    status: FlowStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    version: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(5),
      schemaPattern_2,
    ),
    definition: optionalKey(optionalRestJsonMember(FlowDefinition)),
    validations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FlowValidation).check(isMaxLength(100)),
      ),
    ),
  }),
);

export type GetFlowResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: FlowStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly definition?: FlowDefinition;
  readonly validations?: ReadonlyArray<FlowValidation>;
};

export const GetFlowVersionResponseContent = CreateFlowVersionResponseContent;

export type GetFlowVersionResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: FlowStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly definition?: FlowDefinition;
};

export const UpdateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    executionRoleArn: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    customerEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    definition: optionalKey(optionalRestJsonMember(FlowDefinition)),
    flowIdentifier: Schema_String.check(schemaPattern_11),
  }),
);

export type UpdateFlowRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly definition?: FlowDefinition;
  readonly flowIdentifier: typeof Schema_String.Type;
};

export const UpdateFlowResponseContent = CreateFlowResponseContent;

export type UpdateFlowResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: FlowStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly definition?: FlowDefinition;
};

export const ValidateFlowDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      definition: FlowDefinition,
    }),
);

export type ValidateFlowDefinitionRequest = {
  readonly definition: FlowDefinition;
};
