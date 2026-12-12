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
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(DRAFT|[0-9]+)$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^DRAFT$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]{12}:role\\/.*$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^lex:[a-zA-Z*]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^((AMAZON\\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._:-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/[a-z0-9-]{1,63}[.]{1}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9a-zA-Z_])+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\bAmazonLexTestAlias\\b|[0-9a-zA-Z][_-]?)+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\\/[a-zA-Z0-9][a-zA-Z0-9_-]*$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_.]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iam::[0-9]{12}:(root|(user|role)\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-\\s\\(\\)]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w\\-]+:kms:[\\w\\-]+:[\\d]{12}:(?:key\\/[\\w\\-]+|alias\\/[a-zA-Z0-9:\\/_\\-]{1,256})$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\.\\-!\\*_'\\(\\)a-zA-Z0-9][\\.\\-!\\*_'\\(\\)\\/a-zA-Z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_()\\s-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._:-]$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9a-zA-Z][_-]?)+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z-]*:secretsmanager:[a-z0-9-]{1,20}:[0-9]{12}:secret:[A-Za-z0-9/_+=.@-]{1,512}-[A-Za-z0-9]{6}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(http|https):\\/\\/+[^\\s]+[\\w]$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?![_-])[a-z0-9][a-z0-9_\\-]{0,254}$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,40}:[0-9]{12}:knowledge-base\\/[A-Za-z0-9]{10}$|^[A-Za-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(([1-9][0-9]{0,7})|(DRAFT))$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\/]?[a-zA-Z0-9!_.*'()-]+(\\/[a-zA-Z0-9!_.*'()-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w\\-]+:logs:[\\w\\-]+:[\\d]{12}:log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(?::\\*)?$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w\\-]+:s3:::[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9a-zA-Z][_.-]?)+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z]_?)+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-D0-9#*]{1}$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^s3:\\/\\/([a-z0-9\\\\.-]+)\\/(.+)$", "u"),
  ),
);

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = {
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = InternalServerException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const BuildBotLocaleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
  }),
);

export type BuildBotLocaleRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const ConflictException = InternalServerException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const PreconditionFailedException = InternalServerException;

export type PreconditionFailedException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateBotReplicaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    replicaRegion: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(25),
    ),
  }),
);

export type CreateBotReplicaRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly replicaRegion: typeof Schema_String.Type;
};

export const CreateResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
      ),
      policy: Schema_String.check(Schema_isMinCodePoints(2)),
    }),
);

export type CreateResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly policy: typeof Schema_String.Type;
};

export const CreateResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
          ),
        ),
      ),
      revisionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type CreateResourcePolicyResponseContent = {
  readonly resourceArn?: typeof Schema_String.Type;
  readonly revisionId?: typeof Schema_String.Type;
};

export const CreateResourcePolicyStatementResponseContent =
  CreateResourcePolicyResponseContent;

export type CreateResourcePolicyStatementResponseContent = {
  readonly resourceArn?: typeof Schema_String.Type;
  readonly revisionId?: typeof Schema_String.Type;
};

export const CreateUploadUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type CreateUploadUrlRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const CreateUploadUrlResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      importId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      uploadUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type CreateUploadUrlResponseContent = {
  readonly importId?: typeof Schema_String.Type;
  readonly uploadUrl?: typeof Schema_String.Type;
};

export const DeleteBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    skipResourceInUseCheck: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteBotRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly skipResourceInUseCheck?: typeof Schema_Boolean.Type;
};

export const DeleteBotAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAliasId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern_7,
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    skipResourceInUseCheck: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteBotAliasRequest = {
  readonly botAliasId: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly skipResourceInUseCheck?: typeof Schema_Boolean.Type;
};

export const DeleteBotAnalyzerRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botAnalyzerRequestId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_10,
      ),
    }),
  );

export type DeleteBotAnalyzerRecommendationRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAnalyzerRequestId: typeof Schema_String.Type;
};

export const DeleteBotLocaleRequest = BuildBotLocaleRequest;

export type DeleteBotLocaleRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const DeleteBotReplicaRequest = CreateBotReplicaRequest;

export type DeleteBotReplicaRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly replicaRegion: typeof Schema_String.Type;
};

export const DeleteBotVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_6,
    ),
    skipResourceInUseCheck: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteBotVersionRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly skipResourceInUseCheck?: typeof Schema_Boolean.Type;
};

export const DeleteCustomVocabularyRequest = BuildBotLocaleRequest;

export type DeleteCustomVocabularyRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const DeleteExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }),
);

export type DeleteExportRequest = {
  readonly exportId: typeof Schema_String.Type;
};

export const DeleteImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }),
);

export type DeleteImportRequest = {
  readonly importId: typeof Schema_String.Type;
};

export const DeleteIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
  }),
);

export type DeleteIntentRequest = {
  readonly intentId: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
      ),
      expectedRevisionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type DeleteResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly expectedRevisionId?: typeof Schema_String.Type;
};

export const DeleteResourcePolicyResponseContent =
  CreateResourcePolicyResponseContent;

export type DeleteResourcePolicyResponseContent = {
  readonly resourceArn?: typeof Schema_String.Type;
  readonly revisionId?: typeof Schema_String.Type;
};

export const DeleteResourcePolicyStatementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
      ),
      statementId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      expectedRevisionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DeleteResourcePolicyStatementRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly statementId: typeof Schema_String.Type;
  readonly expectedRevisionId?: typeof Schema_String.Type;
};

export const DeleteResourcePolicyStatementResponseContent =
  CreateResourcePolicyResponseContent;

export type DeleteResourcePolicyStatementResponseContent = {
  readonly resourceArn?: typeof Schema_String.Type;
  readonly revisionId?: typeof Schema_String.Type;
};

export const DeleteSlotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
    intentId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }),
);

export type DeleteSlotRequest = {
  readonly slotId: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly intentId: typeof Schema_String.Type;
};

export const DeleteSlotTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotTypeId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
    skipResourceInUseCheck: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteSlotTypeRequest = {
  readonly slotTypeId: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly skipResourceInUseCheck?: typeof Schema_Boolean.Type;
};

export const DeleteTestSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testSetId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }),
);

export type DeleteTestSetRequest = {
  readonly testSetId: typeof Schema_String.Type;
};

export const DeleteUtterancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type DeleteUtterancesRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
};

export const DescribeBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }),
);

export type DescribeBotRequest = {
  readonly botId: typeof Schema_String.Type;
};

export const DescribeBotAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAliasId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern_7,
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }),
);

export type DescribeBotAliasRequest = {
  readonly botAliasId: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
};

export const DescribeBotAnalyzerRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botAnalyzerRequestId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_10,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    }),
  );

export type DescribeBotAnalyzerRecommendationRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAnalyzerRequestId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const DescribeBotLocaleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
    localeId: Schema_String,
  }),
);

export type DescribeBotLocaleRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const DescribeBotRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(5),
        schemaPattern_3,
      ),
      localeId: Schema_String,
      botRecommendationId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
    }),
  );

export type DescribeBotRecommendationRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly botRecommendationId: typeof Schema_String.Type;
};

export const DescribeBotReplicaRequest = CreateBotReplicaRequest;

export type DescribeBotReplicaRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly replicaRegion: typeof Schema_String.Type;
};

export const DescribeBotResourceGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
      generationId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
    }),
  );

export type DescribeBotResourceGenerationRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly generationId: typeof Schema_String.Type;
};

export const DescribeBotVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_6,
    ),
  }),
);

export type DescribeBotVersionRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
};

export const DescribeCustomVocabularyMetadataRequest = DescribeBotLocaleRequest;

export type DescribeCustomVocabularyMetadataRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const DescribeExportRequest = DeleteExportRequest;

export type DescribeExportRequest = {
  readonly exportId: typeof Schema_String.Type;
};

export const DescribeImportRequest = DeleteImportRequest;

export type DescribeImportRequest = {
  readonly importId: typeof Schema_String.Type;
};

export const DescribeIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
    localeId: Schema_String,
  }),
);

export type DescribeIntentRequest = {
  readonly intentId: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const DescribeResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
      ),
    }),
);

export type DescribeResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const DescribeResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
          ),
        ),
      ),
      policy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinCodePoints(2))),
      ),
      revisionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DescribeResourcePolicyResponseContent = {
  readonly resourceArn?: typeof Schema_String.Type;
  readonly policy?: typeof Schema_String.Type;
  readonly revisionId?: typeof Schema_String.Type;
};

export const DescribeSlotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
    localeId: Schema_String,
    intentId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }),
);

export type DescribeSlotRequest = {
  readonly slotId: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly intentId: typeof Schema_String.Type;
};

export const DescribeSlotTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotTypeId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
    localeId: Schema_String,
  }),
);

export type DescribeSlotTypeRequest = {
  readonly slotTypeId: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const DescribeTestExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      testExecutionId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
    }),
);

export type DescribeTestExecutionRequest = {
  readonly testExecutionId: typeof Schema_String.Type;
};

export const DescribeTestSetRequest = DeleteTestSetRequest;

export type DescribeTestSetRequest = {
  readonly testSetId: typeof Schema_String.Type;
};

export const DescribeTestSetDiscrepancyReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testSetDiscrepancyReportId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
    }),
  );

export type DescribeTestSetDiscrepancyReportRequest = {
  readonly testSetDiscrepancyReportId: typeof Schema_String.Type;
};

export const DescribeTestSetGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testSetGenerationId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
    }),
  );

export type DescribeTestSetGenerationRequest = {
  readonly testSetGenerationId: typeof Schema_String.Type;
};

export const GenerateBotElementRequest = DescribeIntentRequest;

export type GenerateBotElementRequest = {
  readonly intentId: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const GetTestExecutionArtifactsUrlRequest = DescribeTestExecutionRequest;

export type GetTestExecutionArtifactsUrlRequest = {
  readonly testExecutionId: typeof Schema_String.Type;
};

export const GetTestExecutionArtifactsUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testExecutionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      downloadArtifactsUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type GetTestExecutionArtifactsUrlResponseContent = {
  readonly testExecutionId?: typeof Schema_String.Type;
  readonly downloadArtifactsUrl?: typeof Schema_String.Type;
};

export const ListBotAliasReplicasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      replicaRegion: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(25),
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBotAliasReplicasRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly replicaRegion: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBotAliasesRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotAnalyzerHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    }),
);

export type ListBotAnalyzerHistoryRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBotRecommendationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(5),
        schemaPattern_3,
      ),
      localeId: Schema_String,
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBotRecommendationsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotReplicasRequest = DescribeBotRequest;

export type ListBotReplicasRequest = {
  readonly botId: typeof Schema_String.Type;
};

export const ListCustomVocabularyItemsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomVocabularyItemsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRecommendedIntentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(5),
        schemaPattern_3,
      ),
      localeId: Schema_String,
      botRecommendationId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    }),
);

export type ListRecommendedIntentsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly botRecommendationId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
};

export const ListTestSetRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testSetId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTestSetRecordsRequest = {
  readonly testSetId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartBotResourceGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      generationInputPrompt: Schema_String.check(
        Schema_isMinCodePoints(100),
        Schema_isMaxCodePoints(2000),
      ),
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
    }),
  );

export type StartBotResourceGenerationRequest = {
  readonly generationInputPrompt: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const StopBotAnalyzerRequest = DeleteBotAnalyzerRecommendationRequest;

export type StopBotAnalyzerRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAnalyzerRequestId: typeof Schema_String.Type;
};

export const StopBotRecommendationRequest = DescribeBotRecommendationRequest;

export type StopBotRecommendationRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly botRecommendationId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    filePassword: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type UpdateExportRequest = {
  readonly exportId: typeof Schema_String.Type;
  readonly filePassword?: typeof Schema_String.Type;
};

export const UpdateResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
      ),
      policy: Schema_String.check(Schema_isMinCodePoints(2)),
      expectedRevisionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type UpdateResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly policy: typeof Schema_String.Type;
  readonly expectedRevisionId?: typeof Schema_String.Type;
};

export const UpdateResourcePolicyResponseContent =
  CreateResourcePolicyResponseContent;

export type UpdateResourcePolicyResponseContent = {
  readonly resourceArn?: typeof Schema_String.Type;
  readonly revisionId?: typeof Schema_String.Type;
};

export const UpdateTestSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testSetId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    testSetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type UpdateTestSetRequest = {
  readonly testSetId: typeof Schema_String.Type;
  readonly testSetName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const NewCustomVocabularyItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    phrase: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    weight: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(3).annotate({
            expected: "a value less than or equal to 3",
          }),
        ),
      ),
    ),
    displayAs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "NewCustomVocabularyItem" }),
);

export type NewCustomVocabularyItem = {
  readonly phrase: typeof Schema_String.Type;
  readonly weight?: typeof Schema_Number.Type;
  readonly displayAs?: typeof Schema_String.Type;
};

export const CustomVocabularyItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    phrase: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    weight: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(3).annotate({
            expected: "a value less than or equal to 3",
          }),
        ),
      ),
    ),
    displayAs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "CustomVocabularyItem" }),
);

export type CustomVocabularyItem = {
  readonly itemId: typeof Schema_String.Type;
  readonly phrase: typeof Schema_String.Type;
  readonly weight?: typeof Schema_Number.Type;
  readonly displayAs?: typeof Schema_String.Type;
};

export const CustomVocabularyEntryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
  }).annotate({ identifier: "CustomVocabularyEntryId" }),
);

export type CustomVocabularyEntryId = {
  readonly itemId: typeof Schema_String.Type;
};

export const BotLocaleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotLocaleStatus" }),
);

export type BotLocaleStatus = typeof Schema_String.Type;

export const DataPrivacy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    childDirected: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DataPrivacy" }),
);

export type DataPrivacy = {
  readonly childDirected: typeof Schema_Boolean.Type;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const BotType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotType" }),
);

export type BotType = typeof Schema_String.Type;

export const BotMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botMemberId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botMemberName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    botMemberAliasId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern_7,
    ),
    botMemberAliasName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    botMemberVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "BotMember" }),
);

export type BotMember = {
  readonly botMemberId: typeof Schema_String.Type;
  readonly botMemberName: typeof Schema_String.Type;
  readonly botMemberAliasId: typeof Schema_String.Type;
  readonly botMemberAliasName: typeof Schema_String.Type;
  readonly botMemberVersion: typeof Schema_String.Type;
};

export const ErrorLogSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
  }).annotate({ identifier: "ErrorLogSettings" }),
);

export type ErrorLogSettings = {
  readonly enabled: typeof Schema_Boolean.Type;
};

export const BotStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotStatus" }),
);

export type BotStatus = typeof Schema_String.Type;

export const SentimentAnalysisSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectSentiment: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SentimentAnalysisSettings" }),
);

export type SentimentAnalysisSettings = {
  readonly detectSentiment: typeof Schema_Boolean.Type;
};

export const BotAliasStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotAliasStatus" }),
);

export type BotAliasStatus = typeof Schema_String.Type;

export const SpeechDetectionSensitivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpeechDetectionSensitivity" }),
);

export type SpeechDetectionSensitivity = typeof Schema_String.Type;

export const SpeakerDiarizationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SpeakerDiarizationSettings" }),
);

export type SpeakerDiarizationSettings = {
  readonly enabled: typeof Schema_Boolean.Type;
};

export const BotReplicaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotReplicaStatus" }),
);

export type BotReplicaStatus = typeof Schema_String.Type;

export const ImportExportFileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportExportFileFormat" }),
);

export type ImportExportFileFormat = typeof Schema_String.Type;

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = typeof Schema_String.Type;

export const SampleUtterance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    utterance: Schema_String,
  }).annotate({ identifier: "SampleUtterance" }),
);

export type SampleUtterance = {
  readonly utterance: typeof Schema_String.Type;
};

export const DialogCodeHookSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DialogCodeHookSettings" }),
);

export type DialogCodeHookSettings = {
  readonly enabled: typeof Schema_Boolean.Type;
};

export const InputContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "InputContext" }),
);

export type InputContext = {
  readonly name: typeof Schema_String.Type;
};

export const OutputContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    timeToLiveInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    turnsToLive: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(20).annotate({
        expected: "a value less than or equal to 20",
      }),
    ),
  }).annotate({ identifier: "OutputContext" }),
);

export type OutputContext = {
  readonly name: typeof Schema_String.Type;
  readonly timeToLiveInSeconds: typeof Schema_Number.Type;
  readonly turnsToLive: typeof Schema_Number.Type;
};

export const KendraConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kendraIndex: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
    queryFilterStringEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    queryFilterString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5000),
        ),
      ),
    ),
  }).annotate({ identifier: "KendraConfiguration" }),
);

export type KendraConfiguration = {
  readonly kendraIndex: typeof Schema_String.Type;
  readonly queryFilterStringEnabled?: typeof Schema_Boolean.Type;
  readonly queryFilterString?: typeof Schema_String.Type;
};

export const Effect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Effect" }),
);

export type Effect = typeof Schema_String.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    service: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(15),
          Schema_isMaxCodePoints(1024),
          schemaPattern_16,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(30),
          Schema_isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "Principal" }),
);

export type Principal = {
  readonly service?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
};

export const MultipleValuesSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowMultipleValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "MultipleValuesSetting" }),
);

export type MultipleValuesSetting = {
  readonly allowMultipleValues?: typeof Schema_Boolean.Type;
};

export const CustomVocabularyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomVocabularyStatus" }),
);

export type CustomVocabularyStatus = typeof Schema_String.Type;

export const ImportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportStatus" }),
);

export type ImportStatus = typeof Schema_String.Type;

export const BotAliasHistoryEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    startDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BotAliasHistoryEvent" }),
);

export type BotAliasHistoryEvent = {
  readonly botVersion?: typeof Schema_String.Type;
  readonly startDate?: typeof Schema_Number.Type;
  readonly endDate?: typeof Schema_Number.Type;
};

export const ParentBotNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "ParentBotNetwork" }),
);

export type ParentBotNetwork = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
};

export const BotAnalyzerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotAnalyzerStatus" }),
);

export type BotAnalyzerStatus = typeof Schema_String.Type;

export const BotLocaleHistoryEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    event: Schema_String,
    eventDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "BotLocaleHistoryEvent" }),
);

export type BotLocaleHistoryEvent = {
  readonly event: typeof Schema_String.Type;
  readonly eventDate: typeof Schema_Number.Type;
};

export const BotRecommendationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotRecommendationStatus" }),
);

export type BotRecommendationStatus = typeof Schema_String.Type;

export const EncryptionSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    botLocaleExportPassword: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    associatedTranscriptsPassword: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "EncryptionSetting" }),
);

export type EncryptionSetting = {
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly botLocaleExportPassword?: typeof Schema_String.Type;
  readonly associatedTranscriptsPassword?: typeof Schema_String.Type;
};

export const GenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GenerationStatus" }),
);

export type GenerationStatus = typeof Schema_String.Type;

export const MergeStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MergeStrategy" }),
);

export type MergeStrategy = typeof Schema_String.Type;

export const SlotPriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    slotId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }).annotate({ identifier: "SlotPriority" }),
);

export type SlotPriority = {
  readonly priority: typeof Schema_Number.Type;
  readonly slotId: typeof Schema_String.Type;
};

export const TestExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestExecutionStatus" }),
);

export type TestExecutionStatus = typeof Schema_String.Type;

export const TestExecutionApiMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestExecutionApiMode" }),
);

export type TestExecutionApiMode = typeof Schema_String.Type;

export const TestExecutionModality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestExecutionModality" }),
);

export type TestExecutionModality = typeof Schema_String.Type;

export const TestSetModality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestSetModality" }),
);

export type TestSetModality = typeof Schema_String.Type;

export const TestSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestSetStatus" }),
);

export type TestSetStatus = typeof Schema_String.Type;

export const TestSetStorageLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3BucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_20,
    ),
    s3Path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_21,
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "TestSetStorageLocation" }),
);

export type TestSetStorageLocation = {
  readonly s3BucketName: typeof Schema_String.Type;
  readonly s3Path: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const TestSetDiscrepancyReportStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "TestSetDiscrepancyReportStatus" }),
);

export type TestSetDiscrepancyReportStatus = typeof Schema_String.Type;

export const TestSetGenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestSetGenerationStatus" }),
);

export type TestSetGenerationStatus = typeof Schema_String.Type;

export const AggregatedUtterancesSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      utterance: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      hitCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      missedCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      utteranceFirstRecordedInAggregationDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      utteranceLastRecordedInAggregationDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      containsDataFromDeletedResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AggregatedUtterancesSummary" }),
);

export type AggregatedUtterancesSummary = {
  readonly utterance?: typeof Schema_String.Type;
  readonly hitCount?: typeof Schema_Number.Type;
  readonly missedCount?: typeof Schema_Number.Type;
  readonly utteranceFirstRecordedInAggregationDuration?: typeof Schema_Number.Type;
  readonly utteranceLastRecordedInAggregationDuration?: typeof Schema_Number.Type;
  readonly containsDataFromDeletedResources?: typeof Schema_Boolean.Type;
};

export const BuiltInIntentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentSignature: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }).annotate({ identifier: "BuiltInIntentSummary" }),
);

export type BuiltInIntentSummary = {
  readonly intentSignature?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const BuiltInSlotTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotTypeSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }).annotate({ identifier: "BuiltInSlotTypeSummary" }),
);

export type BuiltInSlotTypeSummary = {
  readonly slotTypeSignature?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const RecommendedIntentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    intentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    sampleUtterancesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RecommendedIntentSummary" }),
);

export type RecommendedIntentSummary = {
  readonly intentId?: typeof Schema_String.Type;
  readonly intentName?: typeof Schema_String.Type;
  readonly sampleUtterancesCount?: typeof Schema_Number.Type;
};

export const SearchOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchOrder" }),
);

export type SearchOrder = typeof Schema_String.Type;

export const AssociatedTranscript = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transcript: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6000000),
          schemaPattern_25,
        ),
      ),
    ),
  }).annotate({ identifier: "AssociatedTranscript" }),
);

export type AssociatedTranscript = {
  readonly transcript?: typeof Schema_String.Type;
};

export const AnalysisScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisScope" }),
);

export type AnalysisScope = typeof Schema_String.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof Schema_String.Type;

export const VoiceEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoiceEngine" }),
);

export type VoiceEngine = typeof Schema_String.Type;

export const SpeechFoundationModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelArn: Schema_String.check(schemaPattern_12),
    voiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SpeechFoundationModel" }),
);

export type SpeechFoundationModel = {
  readonly modelArn: typeof Schema_String.Type;
  readonly voiceId?: typeof Schema_String.Type;
};

export const AudioFillerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "AudioFillerType" }),
  ),
);

export type AudioFillerType = typeof Schema_String.Type;

export const SpeechModelPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpeechModelPreference" }),
);

export type SpeechModelPreference = typeof Schema_String.Type;

export const BotVersionLocaleDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceBotVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "BotVersionLocaleDetails" }),
);

export type BotVersionLocaleDetails = {
  readonly sourceBotVersion: typeof Schema_String.Type;
};

export const BotExportSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "BotExportSpecification" }),
);

export type BotExportSpecification = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
};

export const BotLocaleExportSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
    }).annotate({ identifier: "BotLocaleExportSpecification" }),
);

export type BotLocaleExportSpecification = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const CustomVocabularyExportSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
    }).annotate({ identifier: "CustomVocabularyExportSpecification" }),
  );

export type CustomVocabularyExportSpecification = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const TestSetExportSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testSetId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }).annotate({ identifier: "TestSetExportSpecification" }),
);

export type TestSetExportSpecification = {
  readonly testSetId: typeof Schema_String.Type;
};

export const ElicitationCodeHookInvocationSetting =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enableCodeHookInvocation: Schema_Boolean,
      invocationLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "ElicitationCodeHookInvocationSetting" }),
  );

export type ElicitationCodeHookInvocationSetting = {
  readonly enableCodeHookInvocation: typeof Schema_Boolean.Type;
  readonly invocationLabel?: typeof Schema_String.Type;
};

export const QInConnectAssistantConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assistantArn: Schema_String.check(schemaPattern_26),
    }).annotate({ identifier: "QInConnectAssistantConfiguration" }),
  );

export type QInConnectAssistantConfiguration = {
  readonly assistantArn: typeof Schema_String.Type;
};

export const ConditionKeyValueMap = /* @__PURE__ */ initializeSchema(() =>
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
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ).annotate({
      identifier: "ConditionKeyValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConditionKeyValueMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SlotConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotConstraint" }),
);

export type SlotConstraint = typeof Schema_String.Type;

export const ObfuscationSettingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ObfuscationSettingType" }),
);

export type ObfuscationSettingType = typeof Schema_String.Type;

export const SampleValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
    ),
  }).annotate({ identifier: "SampleValue" }),
);

export type SampleValue = {
  readonly value: typeof Schema_String.Type;
};

export const SlotValueResolutionStrategy = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SlotValueResolutionStrategy" }),
);

export type SlotValueResolutionStrategy = typeof Schema_String.Type;

export const SlotValueRegexFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pattern: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
  }).annotate({ identifier: "SlotValueRegexFilter" }),
);

export type SlotValueRegexFilter = {
  readonly pattern: typeof Schema_String.Type;
};

export const SubSlotTypeComposition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    slotTypeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(25),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "SubSlotTypeComposition" }),
);

export type SubSlotTypeComposition = {
  readonly name: typeof Schema_String.Type;
  readonly slotTypeId: typeof Schema_String.Type;
};

export const TestSetDiscrepancyReportBotAliasTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botAliasId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_7,
      ),
      localeId: Schema_String,
    }).annotate({ identifier: "TestSetDiscrepancyReportBotAliasTarget" }),
  );

export type TestSetDiscrepancyReportBotAliasTarget = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const IssueLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botLocale: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    intentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    slotId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "IssueLocation" }),
);

export type IssueLocation = {
  readonly botLocale?: typeof Schema_String.Type;
  readonly intentId?: typeof Schema_String.Type;
  readonly slotId?: typeof Schema_String.Type;
};

export const Priority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Priority" }),
);

export type Priority = typeof Schema_String.Type;

export const CustomVocabularyImportSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(5),
        schemaPattern_3,
      ),
      localeId: Schema_String,
    }).annotate({ identifier: "CustomVocabularyImportSpecification" }),
  );

export type CustomVocabularyImportSpecification = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const BotAliasTestExecutionTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botAliasId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_7,
      ),
      localeId: Schema_String,
    }).annotate({ identifier: "BotAliasTestExecutionTarget" }),
);

export type BotAliasTestExecutionTarget = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
};

export const TestSetIntentDiscrepancyItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      intentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      errorMessage: Schema_String,
    }).annotate({ identifier: "TestSetIntentDiscrepancyItem" }),
);

export type TestSetIntentDiscrepancyItem = {
  readonly intentName: typeof Schema_String.Type;
  readonly errorMessage: typeof Schema_String.Type;
};

export const TestSetSlotDiscrepancyItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    slotName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    errorMessage: Schema_String,
  }).annotate({ identifier: "TestSetSlotDiscrepancyItem" }),
);

export type TestSetSlotDiscrepancyItem = {
  readonly intentName: typeof Schema_String.Type;
  readonly slotName: typeof Schema_String.Type;
  readonly errorMessage: typeof Schema_String.Type;
};

export const AggregatedUtterancesSortAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AggregatedUtterancesSortAttribute" }),
  );

export type AggregatedUtterancesSortAttribute = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof Schema_String.Type;

export const AggregatedUtterancesFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AggregatedUtterancesFilterName" }),
);

export type AggregatedUtterancesFilterName = typeof Schema_String.Type;

export const AggregatedUtterancesFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AggregatedUtterancesFilterOperator",
    }),
  );

export type AggregatedUtterancesFilterOperator = typeof Schema_String.Type;

export const BotAliasReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotAliasReplicationStatus" }),
);

export type BotAliasReplicationStatus = typeof Schema_String.Type;

export const BotLocaleSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotLocaleSortAttribute" }),
);

export type BotLocaleSortAttribute = typeof Schema_String.Type;

export const BotLocaleFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotLocaleFilterName" }),
);

export type BotLocaleFilterName = typeof Schema_String.Type;

export const BotLocaleFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotLocaleFilterOperator" }),
);

export type BotLocaleFilterOperator = typeof Schema_String.Type;

export const GenerationSortByAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GenerationSortByAttribute" }),
);

export type GenerationSortByAttribute = typeof Schema_String.Type;

export const BotVersionReplicaSortAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "BotVersionReplicaSortAttribute" }),
);

export type BotVersionReplicaSortAttribute = typeof Schema_String.Type;

export const BotVersionReplicationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BotVersionReplicationStatus" }),
);

export type BotVersionReplicationStatus = typeof Schema_String.Type;

export const BotVersionSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotVersionSortAttribute" }),
);

export type BotVersionSortAttribute = typeof Schema_String.Type;

export const BotSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotSortAttribute" }),
);

export type BotSortAttribute = typeof Schema_String.Type;

export const BotFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotFilterName" }),
);

export type BotFilterName = typeof Schema_String.Type;

export const BotFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotFilterOperator" }),
);

export type BotFilterOperator = typeof Schema_String.Type;

export const BuiltInIntentSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BuiltInIntentSortAttribute" }),
);

export type BuiltInIntentSortAttribute = typeof Schema_String.Type;

export const BuiltInSlotTypeSortAttribute = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BuiltInSlotTypeSortAttribute" }),
);

export type BuiltInSlotTypeSortAttribute = typeof Schema_String.Type;

export const ExportSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportSortAttribute" }),
);

export type ExportSortAttribute = typeof Schema_String.Type;

export const ExportFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportFilterName" }),
);

export type ExportFilterName = typeof Schema_String.Type;

export const ExportFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportFilterOperator" }),
);

export type ExportFilterOperator = typeof Schema_String.Type;

export const ImportSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportSortAttribute" }),
);

export type ImportSortAttribute = typeof Schema_String.Type;

export const ImportFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportFilterName" }),
);

export type ImportFilterName = typeof Schema_String.Type;

export const ImportFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportFilterOperator" }),
);

export type ImportFilterOperator = typeof Schema_String.Type;

export const ImportResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportResourceType" }),
);

export type ImportResourceType = typeof Schema_String.Type;

export const AnalyticsIntentMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsIntentMetricName" }),
);

export type AnalyticsIntentMetricName = typeof Schema_String.Type;

export const AnalyticsMetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsMetricStatistic" }),
);

export type AnalyticsMetricStatistic = typeof Schema_String.Type;

export const AnalyticsSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsSortOrder" }),
);

export type AnalyticsSortOrder = typeof Schema_String.Type;

export const AnalyticsBinByName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsBinByName" }),
);

export type AnalyticsBinByName = typeof Schema_String.Type;

export const AnalyticsInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsInterval" }),
);

export type AnalyticsInterval = typeof Schema_String.Type;

export const AnalyticsIntentField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsIntentField" }),
);

export type AnalyticsIntentField = typeof Schema_String.Type;

export const AnalyticsIntentFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsIntentFilterName" }),
);

export type AnalyticsIntentFilterName = typeof Schema_String.Type;

export const AnalyticsFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsFilterOperator" }),
);

export type AnalyticsFilterOperator = typeof Schema_String.Type;

export const AnalyticsCommonFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsCommonFilterName" }),
);

export type AnalyticsCommonFilterName = typeof Schema_String.Type;

export const AnalyticsNodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsNodeType" }),
);

export type AnalyticsNodeType = typeof Schema_String.Type;

export const AnalyticsIntentStageMetricName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AnalyticsIntentStageMetricName" }),
);

export type AnalyticsIntentStageMetricName = typeof Schema_String.Type;

export const AnalyticsIntentStageField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsIntentStageField" }),
);

export type AnalyticsIntentStageField = typeof Schema_String.Type;

export const AnalyticsIntentStageFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AnalyticsIntentStageFilterName" }),
);

export type AnalyticsIntentStageFilterName = typeof Schema_String.Type;

export const IntentSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntentSortAttribute" }),
);

export type IntentSortAttribute = typeof Schema_String.Type;

export const IntentFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntentFilterName" }),
);

export type IntentFilterName = typeof Schema_String.Type;

export const IntentFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntentFilterOperator" }),
);

export type IntentFilterOperator = typeof Schema_String.Type;

export const AnalyticsSessionSortByName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsSessionSortByName" }),
);

export type AnalyticsSessionSortByName = typeof Schema_String.Type;

export const AnalyticsSessionFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsSessionFilterName" }),
);

export type AnalyticsSessionFilterName = typeof Schema_String.Type;

export const ConversationEndState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConversationEndState" }),
);

export type ConversationEndState = typeof Schema_String.Type;

export const AnalyticsModality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsModality" }),
);

export type AnalyticsModality = typeof Schema_String.Type;

export const InvokedIntentSample = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "InvokedIntentSample" }),
);

export type InvokedIntentSample = {
  readonly intentName?: typeof Schema_String.Type;
};

export const AnalyticsSessionMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsSessionMetricName" }),
);

export type AnalyticsSessionMetricName = typeof Schema_String.Type;

export const AnalyticsSessionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsSessionField" }),
);

export type AnalyticsSessionField = typeof Schema_String.Type;

export const SlotTypeSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotTypeSortAttribute" }),
);

export type SlotTypeSortAttribute = typeof Schema_String.Type;

export const SlotTypeFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotTypeFilterName" }),
);

export type SlotTypeFilterName = typeof Schema_String.Type;

export const SlotTypeFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotTypeFilterOperator" }),
);

export type SlotTypeFilterOperator = typeof Schema_String.Type;

export const SlotTypeCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotTypeCategory" }),
);

export type SlotTypeCategory = typeof Schema_String.Type;

export const SlotSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotSortAttribute" }),
);

export type SlotSortAttribute = typeof Schema_String.Type;

export const SlotFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotFilterName" }),
);

export type SlotFilterName = typeof Schema_String.Type;

export const SlotFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotFilterOperator" }),
);

export type SlotFilterOperator = typeof Schema_String.Type;

export const TestResultTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestResultTypeFilter" }),
);

export type TestResultTypeFilter = typeof Schema_String.Type;

export const TestExecutionSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestExecutionSortAttribute" }),
);

export type TestExecutionSortAttribute = typeof Schema_String.Type;

export const TestSetSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestSetSortAttribute" }),
);

export type TestSetSortAttribute = typeof Schema_String.Type;

export const AnalyticsUtteranceSortByName = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AnalyticsUtteranceSortByName" }),
);

export type AnalyticsUtteranceSortByName = typeof Schema_String.Type;

export const AnalyticsUtteranceFilterName = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AnalyticsUtteranceFilterName" }),
);

export type AnalyticsUtteranceFilterName = typeof Schema_String.Type;

export const IntentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntentState" }),
);

export type IntentState = typeof Schema_String.Type;

export const AnalyticsUtteranceMetricName = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AnalyticsUtteranceMetricName" }),
);

export type AnalyticsUtteranceMetricName = typeof Schema_String.Type;

export const AnalyticsUtteranceField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsUtteranceField" }),
);

export type AnalyticsUtteranceField = typeof Schema_String.Type;

export const AnalyticsUtteranceAttributeName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AnalyticsUtteranceAttributeName" }),
);

export type AnalyticsUtteranceAttributeName = typeof Schema_String.Type;

export const AnalyticsUtteranceAttributeResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lastUsedIntent: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "AnalyticsUtteranceAttributeResult" }),
  );

export type AnalyticsUtteranceAttributeResult = {
  readonly lastUsedIntent?: typeof Schema_String.Type;
};

export const AssociatedTranscriptFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AssociatedTranscriptFilterName" }),
);

export type AssociatedTranscriptFilterName = typeof Schema_String.Type;

export const DeepgramSpeechModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apiTokenSecretArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_27,
    ),
    modelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_28,
        ),
      ),
    ),
  }).annotate({ identifier: "DeepgramSpeechModelConfig" }),
);

export type DeepgramSpeechModelConfig = {
  readonly apiTokenSecretArn: typeof Schema_String.Type;
  readonly modelId?: typeof Schema_String.Type;
};

export const MessageSelectionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageSelectionStrategy" }),
);

export type MessageSelectionStrategy = typeof Schema_String.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "StringMap",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const QnAKendraConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kendraIndex: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
    queryFilterStringEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    queryFilterString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5000),
        ),
      ),
    ),
    exactResponse: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "QnAKendraConfiguration" }),
);

export type QnAKendraConfiguration = {
  readonly kendraIndex: typeof Schema_String.Type;
  readonly queryFilterStringEnabled?: typeof Schema_Boolean.Type;
  readonly queryFilterString?: typeof Schema_String.Type;
  readonly exactResponse?: typeof Schema_Boolean.Type;
};

export const BedrockGuardrailConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_32,
      ),
      version: Schema_String.check(schemaPattern_33),
    }).annotate({ identifier: "BedrockGuardrailConfiguration" }),
);

export type BedrockGuardrailConfiguration = {
  readonly identifier: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
};

export const BedrockTraceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BedrockTraceStatus" }),
);

export type BedrockTraceStatus = typeof Schema_String.Type;

export const SlotDefaultValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(202),
    ),
  }).annotate({ identifier: "SlotDefaultValue" }),
);

export type SlotDefaultValue = {
  readonly defaultValue: typeof Schema_String.Type;
};

export const SlotResolutionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotResolutionStrategy" }),
);

export type SlotResolutionStrategy = typeof Schema_String.Type;

export const AudioRecognitionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioRecognitionStrategy" }),
);

export type AudioRecognitionStrategy = typeof Schema_String.Type;

export const GrammarSlotTypeSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3BucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_20,
    ),
    s3ObjectKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_21,
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "GrammarSlotTypeSource" }),
);

export type GrammarSlotTypeSource = {
  readonly s3BucketName: typeof Schema_String.Type;
  readonly s3ObjectKey: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const PathFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    objectPrefixes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_34),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(2)),
      ),
    ),
  }).annotate({ identifier: "PathFormat" }),
);

export type PathFormat = {
  readonly objectPrefixes?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TranscriptFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscriptFormat" }),
);

export type TranscriptFormat = typeof Schema_String.Type;

export const IntentStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    discoveredIntentCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IntentStatistics" }),
);

export type IntentStatistics = {
  readonly discoveredIntentCount?: typeof Schema_Number.Type;
};

export const SlotTypeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    discoveredSlotTypeCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SlotTypeStatistics" }),
);

export type SlotTypeStatistics = {
  readonly discoveredSlotTypeCount?: typeof Schema_Number.Type;
};

export const TestSetImportInputLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3BucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_20,
    ),
    s3Path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_21,
    ),
  }).annotate({ identifier: "TestSetImportInputLocation" }),
);

export type TestSetImportInputLocation = {
  readonly s3BucketName: typeof Schema_String.Type;
  readonly s3Path: typeof Schema_String.Type;
};

export const TimeDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeDimension" }),
);

export type TimeDimension = typeof Schema_String.Type;

export const TestResultMatchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestResultMatchStatus" }),
);

export type TestResultMatchStatus = typeof Schema_String.Type;

export const AgentTurnSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentPrompt: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "AgentTurnSpecification" }),
);

export type AgentTurnSpecification = {
  readonly agentPrompt: typeof Schema_String.Type;
};

export const UtteranceContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UtteranceContentType" }),
);

export type UtteranceContentType = typeof Schema_String.Type;

export const LambdaCodeHook = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lambdaARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_35,
    ),
    codeHookInterfaceVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
    ),
  }).annotate({ identifier: "LambdaCodeHook" }),
);

export type LambdaCodeHook = {
  readonly lambdaARN: typeof Schema_String.Type;
  readonly codeHookInterfaceVersion: typeof Schema_String.Type;
};

export const CloudWatchLogGroupLogDestination =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudWatchLogGroupArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_36,
      ),
      logPrefix: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    }).annotate({ identifier: "CloudWatchLogGroupLogDestination" }),
  );

export type CloudWatchLogGroupLogDestination = {
  readonly cloudWatchLogGroupArn: typeof Schema_String.Type;
  readonly logPrefix: typeof Schema_String.Type;
};

export const S3BucketLogDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    s3BucketArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_37,
    ),
    logPrefix: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "S3BucketLogDestination" }),
);

export type S3BucketLogDestination = {
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly s3BucketArn: typeof Schema_String.Type;
  readonly logPrefix: typeof Schema_String.Type;
};

export const AssistedNluMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssistedNluMode" }),
);

export type AssistedNluMode = typeof Schema_String.Type;

export const IntentDisambiguationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_Boolean.annotate({ default: false }),
      maxDisambiguationIntents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            Schema_isLessThanOrEqualTo(5).annotate({
              expected: "a value less than or equal to 5",
            }),
          ),
        ),
      ),
      customDisambiguationMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }).annotate({ identifier: "IntentDisambiguationSettings" }),
);

export type IntentDisambiguationSettings = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly maxDisambiguationIntents?: typeof Schema_Number.Type;
  readonly customDisambiguationMessage?: typeof Schema_String.Type;
};

export const DialogActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DialogActionType" }),
);

export type DialogActionType = typeof Schema_String.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    expressionString: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = {
  readonly expressionString: typeof Schema_String.Type;
};

export const ExactResponseFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    questionField: Schema_String,
    answerField: Schema_String,
  }).annotate({ identifier: "ExactResponseFields" }),
);

export type ExactResponseFields = {
  readonly questionField: typeof Schema_String.Type;
  readonly answerField: typeof Schema_String.Type;
};

export const BedrockKnowledgeStoreExactResponseFields =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      answerField: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BedrockKnowledgeStoreExactResponseFields" }),
  );

export type BedrockKnowledgeStoreExactResponseFields = {
  readonly answerField?: typeof Schema_String.Type;
};

export const ConversationLogsInputModeFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ConversationLogsInputModeFilter" }),
);

export type ConversationLogsInputModeFilter = typeof Schema_String.Type;

export const TestResultMatchStatusCountMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "TestResultMatchStatusCountMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TestResultMatchStatusCountMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const Button = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
    ),
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
    ),
  }).annotate({ identifier: "Button" }),
);

export type Button = {
  readonly text: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const PlainTextMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }).annotate({ identifier: "PlainTextMessage" }),
);

export type PlainTextMessage = {
  readonly value: typeof Schema_String.Type;
};

export const CustomPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }).annotate({ identifier: "CustomPayload" }),
);

export type CustomPayload = {
  readonly value: typeof Schema_String.Type;
};

export const SSMLMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }).annotate({ identifier: "SSMLMessage" }),
);

export type SSMLMessage = {
  readonly value: typeof Schema_String.Type;
};

export const AllowedInputTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowAudioInput: Schema_Boolean,
    allowDTMFInput: Schema_Boolean,
  }).annotate({ identifier: "AllowedInputTypes" }),
);

export type AllowedInputTypes = {
  readonly allowAudioInput: typeof Schema_Boolean.Type;
  readonly allowDTMFInput: typeof Schema_Boolean.Type;
};

export const TextInputSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTimeoutMs: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "TextInputSpecification" }),
);

export type TextInputSpecification = {
  readonly startTimeoutMs: typeof Schema_Number.Type;
};

export const DateRangeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DateRangeFilter" }),
);

export type DateRangeFilter = {
  readonly startDateTime: typeof Schema_Number.Type;
  readonly endDateTime: typeof Schema_Number.Type;
};

export const ActiveContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_39,
    ),
  }).annotate({ identifier: "ActiveContext" }),
);

export type ActiveContext = {
  readonly name: typeof Schema_String.Type;
};

export const AudioSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxLengthMs: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    endTimeoutMs: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "AudioSpecification" }),
);

export type AudioSpecification = {
  readonly maxLengthMs: typeof Schema_Number.Type;
  readonly endTimeoutMs: typeof Schema_Number.Type;
};

export const DTMFSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxLength: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1024).annotate({
        expected: "a value less than or equal to 1024",
      }),
    ),
    endTimeoutMs: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    deletionCharacter: Schema_String.check(schemaPattern_40),
    endCharacter: Schema_String.check(schemaPattern_40),
  }).annotate({ identifier: "DTMFSpecification" }),
);

export type DTMFSpecification = {
  readonly maxLength: typeof Schema_Number.Type;
  readonly endTimeoutMs: typeof Schema_Number.Type;
  readonly deletionCharacter: typeof Schema_String.Type;
  readonly endCharacter: typeof Schema_String.Type;
};

export const SlotShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotShape" }),
);

export type SlotShape = typeof Schema_String.Type;

export const SlotValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    interpretedValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "SlotValue" }),
);

export type SlotValue = {
  readonly interpretedValue?: typeof Schema_String.Type;
};

export const ExecutionErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_String.check(Schema_isMinLength(1)),
    errorMessage: Schema_String.check(Schema_isMinLength(1)),
  }).annotate({ identifier: "ExecutionErrorDetails" }),
);

export type ExecutionErrorDetails = {
  readonly errorCode: typeof Schema_String.Type;
  readonly errorMessage: typeof Schema_String.Type;
};

export const UtteranceAudioInputSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      audioFileS3Location: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_41,
      ),
    }).annotate({ identifier: "UtteranceAudioInputSpecification" }),
  );

export type UtteranceAudioInputSpecification = {
  readonly audioFileS3Location: typeof Schema_String.Type;
};

export const UserTurnSlotOutput: Schema_Codec<UserTurnSlotOutput> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      values: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend(
              (): Schema_Codec<UserTurnSlotOutput> => UserTurnSlotOutput,
            ),
          ),
        ),
      ),
      subSlots: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<UserTurnSlotOutputMap> => UserTurnSlotOutputMap,
          ),
        ),
      ),
    }).annotate({ identifier: "UserTurnSlotOutput" }),
  );

export type UserTurnSlotOutput = {
  readonly value?: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<UserTurnSlotOutput>;
  readonly subSlots?: UserTurnSlotOutputMap;
};

export const RuntimeHintValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    phrase: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
    ),
  }).annotate({ identifier: "RuntimeHintValue" }),
);

export type RuntimeHintValue = {
  readonly phrase: typeof Schema_String.Type;
};

export const BatchCreateCustomVocabularyItemRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
      customVocabularyItemList: Schema_Array(NewCustomVocabularyItem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type BatchCreateCustomVocabularyItemRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly customVocabularyItemList: ReadonlyArray<NewCustomVocabularyItem>;
};

export const BatchUpdateCustomVocabularyItemRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
      customVocabularyItemList: Schema_Array(CustomVocabularyItem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type BatchUpdateCustomVocabularyItemRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly customVocabularyItemList: ReadonlyArray<CustomVocabularyItem>;
};

export const ListCustomVocabularyItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      customVocabularyItems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CustomVocabularyItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomVocabularyItemsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly customVocabularyItems?: ReadonlyArray<CustomVocabularyItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchDeleteCustomVocabularyItemRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
      customVocabularyItemList: Schema_Array(CustomVocabularyEntryId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type BatchDeleteCustomVocabularyItemRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly customVocabularyItemList: ReadonlyArray<CustomVocabularyEntryId>;
};

export const BuildBotLocaleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botLocaleStatus: Schema_optionalKey(
        optionalRestJsonMember(BotLocaleStatus),
      ),
      lastBuildSubmittedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type BuildBotLocaleResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botLocaleStatus?: BotLocaleStatus;
  readonly lastBuildSubmittedDateTime?: typeof Schema_Number.Type;
};

export const DeleteBotLocaleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botLocaleStatus: Schema_optionalKey(
        optionalRestJsonMember(BotLocaleStatus),
      ),
    }),
);

export type DeleteBotLocaleResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botLocaleStatus?: BotLocaleStatus;
};

export const BotLocaleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    botLocaleStatus: Schema_optionalKey(
      optionalRestJsonMember(BotLocaleStatus),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastBuildSubmittedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BotLocaleSummary" }),
);

export type BotLocaleSummary = {
  readonly localeId?: typeof Schema_String.Type;
  readonly localeName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botLocaleStatus?: BotLocaleStatus;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly lastBuildSubmittedDateTime?: typeof Schema_Number.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const CreateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    dataPrivacy: DataPrivacy,
    idleSessionTTLInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    botTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    testBotAliasTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    botType: Schema_optionalKey(optionalRestJsonMember(BotType)),
    botMembers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BotMember).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    errorLogSettings: Schema_optionalKey(
      optionalRestJsonMember(ErrorLogSettings),
    ),
  }),
);

export type CreateBotRequest = {
  readonly botName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly dataPrivacy: DataPrivacy;
  readonly idleSessionTTLInSeconds: typeof Schema_Number.Type;
  readonly botTags?: TagMap;
  readonly testBotAliasTags?: TagMap;
  readonly botType?: BotType;
  readonly botMembers?: ReadonlyArray<BotMember>;
  readonly errorLogSettings?: ErrorLogSettings;
};

export const UpdateBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    dataPrivacy: DataPrivacy,
    idleSessionTTLInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    botType: Schema_optionalKey(optionalRestJsonMember(BotType)),
    botMembers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BotMember).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    errorLogSettings: Schema_optionalKey(
      optionalRestJsonMember(ErrorLogSettings),
    ),
  }),
);

export type UpdateBotRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly dataPrivacy: DataPrivacy;
  readonly idleSessionTTLInSeconds: typeof Schema_Number.Type;
  readonly botType?: BotType;
  readonly botMembers?: ReadonlyArray<BotMember>;
  readonly errorLogSettings?: ErrorLogSettings;
};

export const BotImportSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    dataPrivacy: DataPrivacy,
    errorLogSettings: Schema_optionalKey(
      optionalRestJsonMember(ErrorLogSettings),
    ),
    idleSessionTTLInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    botTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    testBotAliasTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "BotImportSpecification" }),
);

export type BotImportSpecification = {
  readonly botName: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly dataPrivacy: DataPrivacy;
  readonly errorLogSettings?: ErrorLogSettings;
  readonly idleSessionTTLInSeconds?: typeof Schema_Number.Type;
  readonly botTags?: TagMap;
  readonly testBotAliasTags?: TagMap;
};

export const CreateBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    dataPrivacy: Schema_optionalKey(optionalRestJsonMember(DataPrivacy)),
    idleSessionTTLInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    botStatus: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    botTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    testBotAliasTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    botType: Schema_optionalKey(optionalRestJsonMember(BotType)),
    botMembers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BotMember).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    errorLogSettings: Schema_optionalKey(
      optionalRestJsonMember(ErrorLogSettings),
    ),
  }),
);

export type CreateBotResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly dataPrivacy?: DataPrivacy;
  readonly idleSessionTTLInSeconds?: typeof Schema_Number.Type;
  readonly botStatus?: BotStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly botTags?: TagMap;
  readonly testBotAliasTags?: TagMap;
  readonly botType?: BotType;
  readonly botMembers?: ReadonlyArray<BotMember>;
  readonly errorLogSettings?: ErrorLogSettings;
};

export const DeleteBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botStatus: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
  }),
);

export type DeleteBotResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botStatus?: BotStatus;
};

export const DeleteBotVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
      botStatus: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
    }),
);

export type DeleteBotVersionResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly botStatus?: BotStatus;
};

export const DescribeBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    dataPrivacy: Schema_optionalKey(optionalRestJsonMember(DataPrivacy)),
    idleSessionTTLInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    botStatus: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    botType: Schema_optionalKey(optionalRestJsonMember(BotType)),
    botMembers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BotMember).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    failureReasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    errorLogSettings: Schema_optionalKey(
      optionalRestJsonMember(ErrorLogSettings),
    ),
  }),
);

export type DescribeBotResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly dataPrivacy?: DataPrivacy;
  readonly idleSessionTTLInSeconds?: typeof Schema_Number.Type;
  readonly botStatus?: BotStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly botType?: BotType;
  readonly botMembers?: ReadonlyArray<BotMember>;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly errorLogSettings?: ErrorLogSettings;
};

export const UpdateBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    dataPrivacy: Schema_optionalKey(optionalRestJsonMember(DataPrivacy)),
    idleSessionTTLInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    botStatus: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    botType: Schema_optionalKey(optionalRestJsonMember(BotType)),
    botMembers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BotMember).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    errorLogSettings: Schema_optionalKey(
      optionalRestJsonMember(ErrorLogSettings),
    ),
  }),
);

export type UpdateBotResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly dataPrivacy?: DataPrivacy;
  readonly idleSessionTTLInSeconds?: typeof Schema_Number.Type;
  readonly botStatus?: BotStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly botType?: BotType;
  readonly botMembers?: ReadonlyArray<BotMember>;
  readonly errorLogSettings?: ErrorLogSettings;
};

export const BotVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    botStatus: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BotVersionSummary" }),
);

export type BotVersionSummary = {
  readonly botName?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botStatus?: BotStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
};

export const BotSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    botStatus: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
    latestBotVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_6,
        ),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    botType: Schema_optionalKey(optionalRestJsonMember(BotType)),
  }).annotate({ identifier: "BotSummary" }),
);

export type BotSummary = {
  readonly botId?: typeof Schema_String.Type;
  readonly botName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botStatus?: BotStatus;
  readonly latestBotVersion?: typeof Schema_String.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly botType?: BotType;
};

export const DeleteBotAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botAliasId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botAliasStatus: Schema_optionalKey(
        optionalRestJsonMember(BotAliasStatus),
      ),
    }),
);

export type DeleteBotAliasResponseContent = {
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botId?: typeof Schema_String.Type;
  readonly botAliasStatus?: BotAliasStatus;
};

export const BotAliasSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAliasId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_7,
        ),
      ),
    ),
    botAliasName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    botAliasStatus: Schema_optionalKey(optionalRestJsonMember(BotAliasStatus)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BotAliasSummary" }),
);

export type BotAliasSummary = {
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botAliasName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly botAliasStatus?: BotAliasStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const CreateBotReplicaResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      replicaRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      sourceRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      botReplicaStatus: Schema_optionalKey(
        optionalRestJsonMember(BotReplicaStatus),
      ),
    }),
);

export type CreateBotReplicaResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly replicaRegion?: typeof Schema_String.Type;
  readonly sourceRegion?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly botReplicaStatus?: BotReplicaStatus;
};

export const DeleteBotReplicaResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      replicaRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      botReplicaStatus: Schema_optionalKey(
        optionalRestJsonMember(BotReplicaStatus),
      ),
    }),
);

export type DeleteBotReplicaResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly replicaRegion?: typeof Schema_String.Type;
  readonly botReplicaStatus?: BotReplicaStatus;
};

export const DescribeBotReplicaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      replicaRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      sourceRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      botReplicaStatus: Schema_optionalKey(
        optionalRestJsonMember(BotReplicaStatus),
      ),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type DescribeBotReplicaResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly replicaRegion?: typeof Schema_String.Type;
  readonly sourceRegion?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly botReplicaStatus?: BotReplicaStatus;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BotReplicaSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    replicaRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(25),
        ),
      ),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    botReplicaStatus: Schema_optionalKey(
      optionalRestJsonMember(BotReplicaStatus),
    ),
    failureReasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "BotReplicaSummary" }),
);

export type BotReplicaSummary = {
  readonly replicaRegion?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly botReplicaStatus?: BotReplicaStatus;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DeleteExportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exportId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      exportStatus: Schema_optionalKey(optionalRestJsonMember(ExportStatus)),
    }),
);

export type DeleteExportResponseContent = {
  readonly exportId?: typeof Schema_String.Type;
  readonly exportStatus?: ExportStatus;
};

export const GenerateBotElementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      intentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      sampleUtterances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SampleUtterance)),
      ),
    }),
  );

export type GenerateBotElementResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly intentId?: typeof Schema_String.Type;
  readonly sampleUtterances?: ReadonlyArray<SampleUtterance>;
};

export const IntentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    intentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    intentDisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    parentIntentSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    inputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    outputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OutputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "IntentSummary" }),
);

export type IntentSummary = {
  readonly intentId?: typeof Schema_String.Type;
  readonly intentName?: typeof Schema_String.Type;
  readonly intentDisplayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentIntentSignature?: typeof Schema_String.Type;
  readonly inputContexts?: ReadonlyArray<InputContext>;
  readonly outputContexts?: ReadonlyArray<OutputContext>;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const DeleteCustomVocabularyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      customVocabularyStatus: Schema_optionalKey(
        optionalRestJsonMember(CustomVocabularyStatus),
      ),
    }),
  );

export type DeleteCustomVocabularyResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly customVocabularyStatus?: CustomVocabularyStatus;
};

export const DescribeCustomVocabularyMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      customVocabularyStatus: Schema_optionalKey(
        optionalRestJsonMember(CustomVocabularyStatus),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeCustomVocabularyMetadataResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly customVocabularyStatus?: CustomVocabularyStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const DeleteImportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      importId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      importStatus: Schema_optionalKey(optionalRestJsonMember(ImportStatus)),
    }),
);

export type DeleteImportResponseContent = {
  readonly importId?: typeof Schema_String.Type;
  readonly importStatus?: ImportStatus;
};

export const DescribeBotVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      dataPrivacy: Schema_optionalKey(optionalRestJsonMember(DataPrivacy)),
      idleSessionTTLInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      botStatus: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      parentBotNetworks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParentBotNetwork).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(30),
          ),
        ),
      ),
      botType: Schema_optionalKey(optionalRestJsonMember(BotType)),
      botMembers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BotMember).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type DescribeBotVersionResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botName?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly dataPrivacy?: DataPrivacy;
  readonly idleSessionTTLInSeconds?: typeof Schema_Number.Type;
  readonly botStatus?: BotStatus;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly parentBotNetworks?: ReadonlyArray<ParentBotNetwork>;
  readonly botType?: BotType;
  readonly botMembers?: ReadonlyArray<BotMember>;
};

export const StartBotAnalyzerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botAnalyzerStatus: Schema_optionalKey(
        optionalRestJsonMember(BotAnalyzerStatus),
      ),
      botAnalyzerRequestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_10,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type StartBotAnalyzerResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botAnalyzerStatus?: BotAnalyzerStatus;
  readonly botAnalyzerRequestId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
};

export const StopBotAnalyzerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botAnalyzerStatus: Schema_optionalKey(
        optionalRestJsonMember(BotAnalyzerStatus),
      ),
      botAnalyzerRequestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type StopBotAnalyzerResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botAnalyzerStatus?: BotAnalyzerStatus;
  readonly botAnalyzerRequestId?: typeof Schema_String.Type;
};

export const BotAnalyzerHistorySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAnalyzerStatus: BotAnalyzerStatus,
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    botAnalyzerRequestId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "BotAnalyzerHistorySummary" }),
);

export type BotAnalyzerHistorySummary = {
  readonly botAnalyzerStatus: BotAnalyzerStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly botAnalyzerRequestId: typeof Schema_String.Type;
};

export const StopBotRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botRecommendationStatus: Schema_optionalKey(
        optionalRestJsonMember(BotRecommendationStatus),
      ),
      botRecommendationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type StopBotRecommendationResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botRecommendationStatus?: BotRecommendationStatus;
  readonly botRecommendationId?: typeof Schema_String.Type;
};

export const BotRecommendationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botRecommendationStatus: BotRecommendationStatus,
    botRecommendationId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BotRecommendationSummary" }),
);

export type BotRecommendationSummary = {
  readonly botRecommendationStatus: BotRecommendationStatus;
  readonly botRecommendationId: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const UpdateBotRecommendationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(5),
        schemaPattern_3,
      ),
      localeId: Schema_String,
      botRecommendationId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      encryptionSetting: EncryptionSetting,
    }),
);

export type UpdateBotRecommendationRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly botRecommendationId: typeof Schema_String.Type;
  readonly encryptionSetting: EncryptionSetting;
};

export const DescribeBotResourceGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      generationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      generationStatus: Schema_optionalKey(
        optionalRestJsonMember(GenerationStatus),
      ),
      generationInputPrompt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(100),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      generatedBotLocaleUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      modelArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeBotResourceGenerationResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly generationId?: typeof Schema_String.Type;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly generationStatus?: GenerationStatus;
  readonly generationInputPrompt?: typeof Schema_String.Type;
  readonly generatedBotLocaleUrl?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly modelArn?: typeof Schema_String.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const StartBotResourceGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      generationInputPrompt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(100),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      generationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      generationStatus: Schema_optionalKey(
        optionalRestJsonMember(GenerationStatus),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartBotResourceGenerationResponseContent = {
  readonly generationInputPrompt?: typeof Schema_String.Type;
  readonly generationId?: typeof Schema_String.Type;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly generationStatus?: GenerationStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
};

export const GenerationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    generationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    generationStatus: Schema_optionalKey(
      optionalRestJsonMember(GenerationStatus),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "GenerationSummary" }),
);

export type GenerationSummary = {
  readonly generationId?: typeof Schema_String.Type;
  readonly generationStatus?: GenerationStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const DescribeTestSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      testSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      testSetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      modality: Schema_optionalKey(optionalRestJsonMember(TestSetModality)),
      status: Schema_optionalKey(optionalRestJsonMember(TestSetStatus)),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      numTurns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      storageLocation: Schema_optionalKey(
        optionalRestJsonMember(TestSetStorageLocation),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeTestSetResponseContent = {
  readonly testSetId?: typeof Schema_String.Type;
  readonly testSetName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly modality?: TestSetModality;
  readonly status?: TestSetStatus;
  readonly roleArn?: typeof Schema_String.Type;
  readonly numTurns?: typeof Schema_Number.Type;
  readonly storageLocation?: TestSetStorageLocation;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const UpdateTestSetResponseContent = DescribeTestSetResponseContent;

export type UpdateTestSetResponseContent = {
  readonly testSetId?: typeof Schema_String.Type;
  readonly testSetName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly modality?: TestSetModality;
  readonly status?: TestSetStatus;
  readonly roleArn?: typeof Schema_String.Type;
  readonly numTurns?: typeof Schema_Number.Type;
  readonly storageLocation?: TestSetStorageLocation;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const TestSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    testSetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    modality: Schema_optionalKey(optionalRestJsonMember(TestSetModality)),
    status: Schema_optionalKey(optionalRestJsonMember(TestSetStatus)),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    numTurns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    storageLocation: Schema_optionalKey(
      optionalRestJsonMember(TestSetStorageLocation),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TestSetSummary" }),
);

export type TestSetSummary = {
  readonly testSetId?: typeof Schema_String.Type;
  readonly testSetName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly modality?: TestSetModality;
  readonly status?: TestSetStatus;
  readonly roleArn?: typeof Schema_String.Type;
  readonly numTurns?: typeof Schema_Number.Type;
  readonly storageLocation?: TestSetStorageLocation;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const ListBuiltInIntentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      builtInIntentSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BuiltInIntentSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBuiltInIntentsResponseContent = {
  readonly builtInIntentSummaries?: ReadonlyArray<BuiltInIntentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
};

export const ListBuiltInSlotTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      builtInSlotTypeSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BuiltInSlotTypeSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBuiltInSlotTypesResponseContent = {
  readonly builtInSlotTypeSummaries?: ReadonlyArray<BuiltInSlotTypeSummary>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
};

export const ListRecommendedIntentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botRecommendationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      summaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendedIntentSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRecommendedIntentsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botRecommendationId?: typeof Schema_String.Type;
  readonly summaryList?: ReadonlyArray<RecommendedIntentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchAssociatedTranscriptsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botRecommendationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      nextIndex: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(10000000).annotate({
              expected: "a value less than or equal to 10000000",
            }),
          ),
        ),
      ),
      associatedTranscripts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedTranscript)),
      ),
      totalResults: Schema_optionalKey(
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
    }),
  );

export type SearchAssociatedTranscriptsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botRecommendationId?: typeof Schema_String.Type;
  readonly nextIndex?: typeof Schema_Number.Type;
  readonly associatedTranscripts?: ReadonlyArray<AssociatedTranscript>;
  readonly totalResults?: typeof Schema_Number.Type;
};

export const StartBotAnalyzerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    analysisScope: AnalysisScope,
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(5),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StartBotAnalyzerRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly analysisScope: AnalysisScope;
  readonly localeId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
};

export const FailedCustomVocabularyItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
  }).annotate({ identifier: "FailedCustomVocabularyItem" }),
);

export type FailedCustomVocabularyItem = {
  readonly itemId?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorCode?: ErrorCode;
};

export const VoiceSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    engine: Schema_optionalKey(optionalRestJsonMember(VoiceEngine)),
    voiceId: Schema_String,
  }).annotate({ identifier: "VoiceSettings" }),
);

export type VoiceSettings = {
  readonly engine?: VoiceEngine;
  readonly voiceId: typeof Schema_String.Type;
};

export const UnifiedSpeechSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    speechFoundationModel: SpeechFoundationModel,
  }).annotate({ identifier: "UnifiedSpeechSettings" }),
);

export type UnifiedSpeechSettings = {
  readonly speechFoundationModel: SpeechFoundationModel;
};

export const AudioFillerSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    audioType: Schema_optionalKey(optionalRestJsonMember(AudioFillerType)),
    startDelayInMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minimumPlayDurationInMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    responseDeliveryDelayInMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AudioFillerSettings" }),
);

export type AudioFillerSettings = {
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly audioType?: AudioFillerType;
  readonly startDelayInMilliseconds?: typeof Schema_Number.Type;
  readonly minimumPlayDurationInMilliseconds?: typeof Schema_Number.Type;
  readonly responseDeliveryDelayInMilliseconds?: typeof Schema_Number.Type;
};

export const BotVersionLocaleSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, BotVersionLocaleDetails).check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "BotVersionLocaleSpecification",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type BotVersionLocaleSpecification = Readonly<
  Record<typeof Schema_String.Type, BotVersionLocaleDetails>
>;

export const ExportResourceSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botExportSpecification: Schema_optionalKey(
        optionalRestJsonMember(BotExportSpecification),
      ),
      botLocaleExportSpecification: Schema_optionalKey(
        optionalRestJsonMember(BotLocaleExportSpecification),
      ),
      customVocabularyExportSpecification: Schema_optionalKey(
        optionalRestJsonMember(CustomVocabularyExportSpecification),
      ),
      testSetExportSpecification: Schema_optionalKey(
        optionalRestJsonMember(TestSetExportSpecification),
      ),
    }).annotate({ identifier: "ExportResourceSpecification" }),
);

export type ExportResourceSpecification = {
  readonly botExportSpecification?: BotExportSpecification;
  readonly botLocaleExportSpecification?: BotLocaleExportSpecification;
  readonly customVocabularyExportSpecification?: CustomVocabularyExportSpecification;
  readonly testSetExportSpecification?: TestSetExportSpecification;
};

export const QInConnectIntentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      qInConnectAssistantConfiguration: Schema_optionalKey(
        optionalRestJsonMember(QInConnectAssistantConfiguration),
      ),
    }).annotate({ identifier: "QInConnectIntentConfiguration" }),
);

export type QInConnectIntentConfiguration = {
  readonly qInConnectAssistantConfiguration?: QInConnectAssistantConfiguration;
};

export const ConditionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ConditionKeyValueMap).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "ConditionMap",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type ConditionMap = Readonly<
  Record<typeof Schema_String.Type, ConditionKeyValueMap>
>;

export const ObfuscationSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    obfuscationSettingType: ObfuscationSettingType,
  }).annotate({ identifier: "ObfuscationSetting" }),
);

export type ObfuscationSetting = {
  readonly obfuscationSettingType: ObfuscationSettingType;
};

export const SlotTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sampleValue: Schema_optionalKey(optionalRestJsonMember(SampleValue)),
    synonyms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SampleValue).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10000),
        ),
      ),
    ),
  }).annotate({ identifier: "SlotTypeValue" }),
);

export type SlotTypeValue = {
  readonly sampleValue?: SampleValue;
  readonly synonyms?: ReadonlyArray<SampleValue>;
};

export const CompositeSlotTypeSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subSlots: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SubSlotTypeComposition).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(6),
        ),
      ),
    ),
  }).annotate({ identifier: "CompositeSlotTypeSetting" }),
);

export type CompositeSlotTypeSetting = {
  readonly subSlots?: ReadonlyArray<SubSlotTypeComposition>;
};

export const TestSetDiscrepancyReportResourceTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botAliasTarget: Schema_optionalKey(
        optionalRestJsonMember(TestSetDiscrepancyReportBotAliasTarget),
      ),
    }).annotate({ identifier: "TestSetDiscrepancyReportResourceTarget" }),
  );

export type TestSetDiscrepancyReportResourceTarget = {
  readonly botAliasTarget?: TestSetDiscrepancyReportBotAliasTarget;
};

export const BotAnalyzerRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    issueLocation: IssueLocation,
    priority: Priority,
    issueDescription: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2000),
    ),
    proposedFix: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2000),
    ),
  }).annotate({ identifier: "BotAnalyzerRecommendation" }),
);

export type BotAnalyzerRecommendation = {
  readonly issueLocation: IssueLocation;
  readonly priority: Priority;
  readonly issueDescription: typeof Schema_String.Type;
  readonly proposedFix: typeof Schema_String.Type;
};

export const TestExecutionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAliasTarget: Schema_optionalKey(
      optionalRestJsonMember(BotAliasTestExecutionTarget),
    ),
  }).annotate({ identifier: "TestExecutionTarget" }),
);

export type TestExecutionTarget = {
  readonly botAliasTarget?: BotAliasTestExecutionTarget;
};

export const TestSetDiscrepancyErrors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentDiscrepancies: Schema_Array(TestSetIntentDiscrepancyItem),
    slotDiscrepancies: Schema_Array(TestSetSlotDiscrepancyItem),
  }).annotate({ identifier: "TestSetDiscrepancyErrors" }),
);

export type TestSetDiscrepancyErrors = {
  readonly intentDiscrepancies: ReadonlyArray<TestSetIntentDiscrepancyItem>;
  readonly slotDiscrepancies: ReadonlyArray<TestSetSlotDiscrepancyItem>;
};

export const AggregatedUtterancesSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: AggregatedUtterancesSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "AggregatedUtterancesSortBy" }),
);

export type AggregatedUtterancesSortBy = {
  readonly attribute: AggregatedUtterancesSortAttribute;
  readonly order: SortOrder;
};

export const AggregatedUtterancesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AggregatedUtterancesFilterName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    operator: AggregatedUtterancesFilterOperator,
  }).annotate({ identifier: "AggregatedUtterancesFilter" }),
);

export type AggregatedUtterancesFilter = {
  readonly name: AggregatedUtterancesFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: AggregatedUtterancesFilterOperator;
};

export const BotAliasReplicaSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAliasId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_7,
        ),
      ),
    ),
    botAliasReplicationStatus: Schema_optionalKey(
      optionalRestJsonMember(BotAliasReplicationStatus),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    failureReasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "BotAliasReplicaSummary" }),
);

export type BotAliasReplicaSummary = {
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botAliasReplicationStatus?: BotAliasReplicationStatus;
  readonly botVersion?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BotLocaleSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: BotLocaleSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "BotLocaleSortBy" }),
);

export type BotLocaleSortBy = {
  readonly attribute: BotLocaleSortAttribute;
  readonly order: SortOrder;
};

export const BotLocaleFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: BotLocaleFilterName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    operator: BotLocaleFilterOperator,
  }).annotate({ identifier: "BotLocaleFilter" }),
);

export type BotLocaleFilter = {
  readonly name: BotLocaleFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: BotLocaleFilterOperator;
};

export const GenerationSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: GenerationSortByAttribute,
    order: SortOrder,
  }).annotate({ identifier: "GenerationSortBy" }),
);

export type GenerationSortBy = {
  readonly attribute: GenerationSortByAttribute;
  readonly order: SortOrder;
};

export const BotVersionReplicaSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: BotVersionReplicaSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "BotVersionReplicaSortBy" }),
);

export type BotVersionReplicaSortBy = {
  readonly attribute: BotVersionReplicaSortAttribute;
  readonly order: SortOrder;
};

export const BotVersionReplicaSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    botVersionReplicationStatus: Schema_optionalKey(
      optionalRestJsonMember(BotVersionReplicationStatus),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    failureReasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "BotVersionReplicaSummary" }),
);

export type BotVersionReplicaSummary = {
  readonly botVersion?: typeof Schema_String.Type;
  readonly botVersionReplicationStatus?: BotVersionReplicationStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BotVersionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: BotVersionSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "BotVersionSortBy" }),
);

export type BotVersionSortBy = {
  readonly attribute: BotVersionSortAttribute;
  readonly order: SortOrder;
};

export const BotSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: BotSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "BotSortBy" }),
);

export type BotSortBy = {
  readonly attribute: BotSortAttribute;
  readonly order: SortOrder;
};

export const BotFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: BotFilterName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    operator: BotFilterOperator,
  }).annotate({ identifier: "BotFilter" }),
);

export type BotFilter = {
  readonly name: BotFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: BotFilterOperator;
};

export const BuiltInIntentSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: BuiltInIntentSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "BuiltInIntentSortBy" }),
);

export type BuiltInIntentSortBy = {
  readonly attribute: BuiltInIntentSortAttribute;
  readonly order: SortOrder;
};

export const BuiltInSlotTypeSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: BuiltInSlotTypeSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "BuiltInSlotTypeSortBy" }),
);

export type BuiltInSlotTypeSortBy = {
  readonly attribute: BuiltInSlotTypeSortAttribute;
  readonly order: SortOrder;
};

export const ExportSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: ExportSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "ExportSortBy" }),
);

export type ExportSortBy = {
  readonly attribute: ExportSortAttribute;
  readonly order: SortOrder;
};

export const ExportFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ExportFilterName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    operator: ExportFilterOperator,
  }).annotate({ identifier: "ExportFilter" }),
);

export type ExportFilter = {
  readonly name: ExportFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: ExportFilterOperator;
};

export const ImportSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: ImportSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "ImportSortBy" }),
);

export type ImportSortBy = {
  readonly attribute: ImportSortAttribute;
  readonly order: SortOrder;
};

export const ImportFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ImportFilterName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    operator: ImportFilterOperator,
  }).annotate({ identifier: "ImportFilter" }),
);

export type ImportFilter = {
  readonly name: ImportFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: ImportFilterOperator;
};

export const ImportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    importedResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(10),
          schemaPattern_13,
        ),
      ),
    ),
    importedResourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    importStatus: Schema_optionalKey(optionalRestJsonMember(ImportStatus)),
    mergeStrategy: Schema_optionalKey(optionalRestJsonMember(MergeStrategy)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    importedResourceType: Schema_optionalKey(
      optionalRestJsonMember(ImportResourceType),
    ),
  }).annotate({ identifier: "ImportSummary" }),
);

export type ImportSummary = {
  readonly importId?: typeof Schema_String.Type;
  readonly importedResourceId?: typeof Schema_String.Type;
  readonly importedResourceName?: typeof Schema_String.Type;
  readonly importStatus?: ImportStatus;
  readonly mergeStrategy?: MergeStrategy;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly importedResourceType?: ImportResourceType;
};

export const AnalyticsIntentMetricResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(AnalyticsIntentMetricName),
      ),
      statistic: Schema_optionalKey(
        optionalRestJsonMember(AnalyticsMetricStatistic),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "AnalyticsIntentMetricResult" }),
);

export type AnalyticsIntentMetricResult = {
  readonly name?: AnalyticsIntentMetricName;
  readonly statistic?: AnalyticsMetricStatistic;
  readonly value?: typeof Schema_Number.Type;
};

export const AnalyticsIntentMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsIntentMetricName,
    statistic: AnalyticsMetricStatistic,
    order: Schema_optionalKey(optionalRestJsonMember(AnalyticsSortOrder)),
  }).annotate({ identifier: "AnalyticsIntentMetric" }),
);

export type AnalyticsIntentMetric = {
  readonly name: AnalyticsIntentMetricName;
  readonly statistic: AnalyticsMetricStatistic;
  readonly order?: AnalyticsSortOrder;
};

export const AnalyticsBinKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(AnalyticsBinByName)),
    value: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AnalyticsBinKey" }),
);

export type AnalyticsBinKey = {
  readonly name?: AnalyticsBinByName;
  readonly value?: typeof Schema_Number.Type;
};

export const AnalyticsBinBySpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: AnalyticsBinByName,
      interval: AnalyticsInterval,
      order: Schema_optionalKey(optionalRestJsonMember(AnalyticsSortOrder)),
    }).annotate({ identifier: "AnalyticsBinBySpecification" }),
);

export type AnalyticsBinBySpecification = {
  readonly name: AnalyticsBinByName;
  readonly interval: AnalyticsInterval;
  readonly order?: AnalyticsSortOrder;
};

export const AnalyticsIntentGroupBySpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: AnalyticsIntentField,
    }).annotate({ identifier: "AnalyticsIntentGroupBySpecification" }),
  );

export type AnalyticsIntentGroupBySpecification = {
  readonly name: AnalyticsIntentField;
};

export const AnalyticsIntentGroupByKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(AnalyticsIntentField)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnalyticsIntentGroupByKey" }),
);

export type AnalyticsIntentGroupByKey = {
  readonly name?: AnalyticsIntentField;
  readonly value?: typeof Schema_String.Type;
};

export const AnalyticsIntentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsIntentFilterName,
    operator: AnalyticsFilterOperator,
    values: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "AnalyticsIntentFilter" }),
);

export type AnalyticsIntentFilter = {
  readonly name: AnalyticsIntentFilterName;
  readonly operator: AnalyticsFilterOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const AnalyticsPathFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsCommonFilterName,
    operator: AnalyticsFilterOperator,
    values: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "AnalyticsPathFilter" }),
);

export type AnalyticsPathFilter = {
  readonly name: AnalyticsCommonFilterName;
  readonly operator: AnalyticsFilterOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const AnalyticsIntentNodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    intentPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    intentCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    intentLevel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nodeType: Schema_optionalKey(optionalRestJsonMember(AnalyticsNodeType)),
  }).annotate({ identifier: "AnalyticsIntentNodeSummary" }),
);

export type AnalyticsIntentNodeSummary = {
  readonly intentName?: typeof Schema_String.Type;
  readonly intentPath?: typeof Schema_String.Type;
  readonly intentCount?: typeof Schema_Number.Type;
  readonly intentLevel?: typeof Schema_Number.Type;
  readonly nodeType?: AnalyticsNodeType;
};

export const AnalyticsIntentStageMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsIntentStageMetricName,
    statistic: AnalyticsMetricStatistic,
    order: Schema_optionalKey(optionalRestJsonMember(AnalyticsSortOrder)),
  }).annotate({ identifier: "AnalyticsIntentStageMetric" }),
);

export type AnalyticsIntentStageMetric = {
  readonly name: AnalyticsIntentStageMetricName;
  readonly statistic: AnalyticsMetricStatistic;
  readonly order?: AnalyticsSortOrder;
};

export const AnalyticsIntentStageMetricResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(AnalyticsIntentStageMetricName),
      ),
      statistic: Schema_optionalKey(
        optionalRestJsonMember(AnalyticsMetricStatistic),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "AnalyticsIntentStageMetricResult" }),
  );

export type AnalyticsIntentStageMetricResult = {
  readonly name?: AnalyticsIntentStageMetricName;
  readonly statistic?: AnalyticsMetricStatistic;
  readonly value?: typeof Schema_Number.Type;
};

export const AnalyticsIntentStageGroupBySpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: AnalyticsIntentStageField,
    }).annotate({ identifier: "AnalyticsIntentStageGroupBySpecification" }),
  );

export type AnalyticsIntentStageGroupBySpecification = {
  readonly name: AnalyticsIntentStageField;
};

export const AnalyticsIntentStageGroupByKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(AnalyticsIntentStageField),
      ),
      value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AnalyticsIntentStageGroupByKey" }),
);

export type AnalyticsIntentStageGroupByKey = {
  readonly name?: AnalyticsIntentStageField;
  readonly value?: typeof Schema_String.Type;
};

export const AnalyticsIntentStageFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsIntentStageFilterName,
    operator: AnalyticsFilterOperator,
    values: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "AnalyticsIntentStageFilter" }),
);

export type AnalyticsIntentStageFilter = {
  readonly name: AnalyticsIntentStageFilterName;
  readonly operator: AnalyticsFilterOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const IntentSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: IntentSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "IntentSortBy" }),
);

export type IntentSortBy = {
  readonly attribute: IntentSortAttribute;
  readonly order: SortOrder;
};

export const IntentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: IntentFilterName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    operator: IntentFilterOperator,
  }).annotate({ identifier: "IntentFilter" }),
);

export type IntentFilter = {
  readonly name: IntentFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: IntentFilterOperator;
};

export const SessionDataSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsSessionSortByName,
    order: AnalyticsSortOrder,
  }).annotate({ identifier: "SessionDataSortBy" }),
);

export type SessionDataSortBy = {
  readonly name: AnalyticsSessionSortByName;
  readonly order: AnalyticsSortOrder;
};

export const AnalyticsSessionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsSessionFilterName,
    operator: AnalyticsFilterOperator,
    values: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "AnalyticsSessionFilter" }),
);

export type AnalyticsSessionFilter = {
  readonly name: AnalyticsSessionFilterName;
  readonly operator: AnalyticsFilterOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const SessionSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAliasId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_7,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_6,
        ),
      ),
    ),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    channel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
      ),
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_23)),
    ),
    conversationStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    conversationEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    conversationDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    conversationEndState: Schema_optionalKey(
      optionalRestJsonMember(ConversationEndState),
    ),
    mode: Schema_optionalKey(optionalRestJsonMember(AnalyticsModality)),
    numberOfTurns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    invokedIntentSamples: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InvokedIntentSample)),
    ),
    originatingRequestId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "SessionSpecification" }),
);

export type SessionSpecification = {
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly channel?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly conversationStartTime?: typeof Schema_Number.Type;
  readonly conversationEndTime?: typeof Schema_Number.Type;
  readonly conversationDurationSeconds?: typeof Schema_Number.Type;
  readonly conversationEndState?: ConversationEndState;
  readonly mode?: AnalyticsModality;
  readonly numberOfTurns?: typeof Schema_Number.Type;
  readonly invokedIntentSamples?: ReadonlyArray<InvokedIntentSample>;
  readonly originatingRequestId?: typeof Schema_String.Type;
};

export const AnalyticsSessionMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsSessionMetricName,
    statistic: AnalyticsMetricStatistic,
    order: Schema_optionalKey(optionalRestJsonMember(AnalyticsSortOrder)),
  }).annotate({ identifier: "AnalyticsSessionMetric" }),
);

export type AnalyticsSessionMetric = {
  readonly name: AnalyticsSessionMetricName;
  readonly statistic: AnalyticsMetricStatistic;
  readonly order?: AnalyticsSortOrder;
};

export const AnalyticsSessionMetricResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(AnalyticsSessionMetricName),
      ),
      statistic: Schema_optionalKey(
        optionalRestJsonMember(AnalyticsMetricStatistic),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "AnalyticsSessionMetricResult" }),
);

export type AnalyticsSessionMetricResult = {
  readonly name?: AnalyticsSessionMetricName;
  readonly statistic?: AnalyticsMetricStatistic;
  readonly value?: typeof Schema_Number.Type;
};

export const AnalyticsSessionGroupBySpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: AnalyticsSessionField,
    }).annotate({ identifier: "AnalyticsSessionGroupBySpecification" }),
  );

export type AnalyticsSessionGroupBySpecification = {
  readonly name: AnalyticsSessionField;
};

export const AnalyticsSessionGroupByKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(AnalyticsSessionField)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnalyticsSessionGroupByKey" }),
);

export type AnalyticsSessionGroupByKey = {
  readonly name?: AnalyticsSessionField;
  readonly value?: typeof Schema_String.Type;
};

export const SlotTypeSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: SlotTypeSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "SlotTypeSortBy" }),
);

export type SlotTypeSortBy = {
  readonly attribute: SlotTypeSortAttribute;
  readonly order: SortOrder;
};

export const SlotTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: SlotTypeFilterName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    operator: SlotTypeFilterOperator,
  }).annotate({ identifier: "SlotTypeFilter" }),
);

export type SlotTypeFilter = {
  readonly name: SlotTypeFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: SlotTypeFilterOperator;
};

export const SlotTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    slotTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    parentSlotTypeSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    slotTypeCategory: Schema_optionalKey(
      optionalRestJsonMember(SlotTypeCategory),
    ),
  }).annotate({ identifier: "SlotTypeSummary" }),
);

export type SlotTypeSummary = {
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly slotTypeName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentSlotTypeSignature?: typeof Schema_String.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly slotTypeCategory?: SlotTypeCategory;
};

export const SlotSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: SlotSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "SlotSortBy" }),
);

export type SlotSortBy = {
  readonly attribute: SlotSortAttribute;
  readonly order: SortOrder;
};

export const SlotFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: SlotFilterName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    operator: SlotFilterOperator,
  }).annotate({ identifier: "SlotFilter" }),
);

export type SlotFilter = {
  readonly name: SlotFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
  readonly operator: SlotFilterOperator;
};

export const TestExecutionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: TestExecutionSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "TestExecutionSortBy" }),
);

export type TestExecutionSortBy = {
  readonly attribute: TestExecutionSortAttribute;
  readonly order: SortOrder;
};

export const TestSetSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: TestSetSortAttribute,
    order: SortOrder,
  }).annotate({ identifier: "TestSetSortBy" }),
);

export type TestSetSortBy = {
  readonly attribute: TestSetSortAttribute;
  readonly order: SortOrder;
};

export const UtteranceDataSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsUtteranceSortByName,
    order: AnalyticsSortOrder,
  }).annotate({ identifier: "UtteranceDataSortBy" }),
);

export type UtteranceDataSortBy = {
  readonly name: AnalyticsUtteranceSortByName;
  readonly order: AnalyticsSortOrder;
};

export const AnalyticsUtteranceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsUtteranceFilterName,
    operator: AnalyticsFilterOperator,
    values: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "AnalyticsUtteranceFilter" }),
);

export type AnalyticsUtteranceFilter = {
  readonly name: AnalyticsUtteranceFilterName;
  readonly operator: AnalyticsFilterOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const AnalyticsUtteranceMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AnalyticsUtteranceMetricName,
    statistic: AnalyticsMetricStatistic,
    order: Schema_optionalKey(optionalRestJsonMember(AnalyticsSortOrder)),
  }).annotate({ identifier: "AnalyticsUtteranceMetric" }),
);

export type AnalyticsUtteranceMetric = {
  readonly name: AnalyticsUtteranceMetricName;
  readonly statistic: AnalyticsMetricStatistic;
  readonly order?: AnalyticsSortOrder;
};

export const AnalyticsUtteranceMetricResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(AnalyticsUtteranceMetricName),
      ),
      statistic: Schema_optionalKey(
        optionalRestJsonMember(AnalyticsMetricStatistic),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "AnalyticsUtteranceMetricResult" }),
);

export type AnalyticsUtteranceMetricResult = {
  readonly name?: AnalyticsUtteranceMetricName;
  readonly statistic?: AnalyticsMetricStatistic;
  readonly value?: typeof Schema_Number.Type;
};

export const AnalyticsUtteranceGroupBySpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: AnalyticsUtteranceField,
    }).annotate({ identifier: "AnalyticsUtteranceGroupBySpecification" }),
  );

export type AnalyticsUtteranceGroupBySpecification = {
  readonly name: AnalyticsUtteranceField;
};

export const AnalyticsUtteranceGroupByKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(AnalyticsUtteranceField)),
      value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AnalyticsUtteranceGroupByKey" }),
);

export type AnalyticsUtteranceGroupByKey = {
  readonly name?: AnalyticsUtteranceField;
  readonly value?: typeof Schema_String.Type;
};

export const AnalyticsUtteranceAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: AnalyticsUtteranceAttributeName,
    }).annotate({ identifier: "AnalyticsUtteranceAttribute" }),
);

export type AnalyticsUtteranceAttribute = {
  readonly name: AnalyticsUtteranceAttributeName;
};

export const AssociatedTranscriptFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AssociatedTranscriptFilterName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
  }).annotate({ identifier: "AssociatedTranscriptFilter" }),
);

export type AssociatedTranscriptFilter = {
  readonly name: AssociatedTranscriptFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const SpeechModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deepgramConfig: Schema_optionalKey(
      optionalRestJsonMember(DeepgramSpeechModelConfig),
    ),
  }).annotate({ identifier: "SpeechModelConfig" }),
);

export type SpeechModelConfig = {
  readonly deepgramConfig?: DeepgramSpeechModelConfig;
};

export const BedrockModelSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelArn: Schema_String.check(schemaPattern_12),
    guardrail: Schema_optionalKey(
      optionalRestJsonMember(BedrockGuardrailConfiguration),
    ),
    traceStatus: Schema_optionalKey(optionalRestJsonMember(BedrockTraceStatus)),
    customPrompt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4000),
        ),
      ),
    ),
  }).annotate({ identifier: "BedrockModelSpecification" }),
);

export type BedrockModelSpecification = {
  readonly modelArn: typeof Schema_String.Type;
  readonly guardrail?: BedrockGuardrailConfiguration;
  readonly traceStatus?: BedrockTraceStatus;
  readonly customPrompt?: typeof Schema_String.Type;
};

export const SlotDefaultValueSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      defaultValueList: Schema_Array(SlotDefaultValue).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    }).annotate({ identifier: "SlotDefaultValueSpecification" }),
);

export type SlotDefaultValueSpecification = {
  readonly defaultValueList: ReadonlyArray<SlotDefaultValue>;
};

export const SlotResolutionSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotResolutionStrategy: SlotResolutionStrategy,
  }).annotate({ identifier: "SlotResolutionSetting" }),
);

export type SlotResolutionSetting = {
  readonly slotResolutionStrategy: SlotResolutionStrategy;
};

export const AdvancedRecognitionSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    audioRecognitionStrategy: Schema_optionalKey(
      optionalRestJsonMember(AudioRecognitionStrategy),
    ),
  }).annotate({ identifier: "AdvancedRecognitionSetting" }),
);

export type AdvancedRecognitionSetting = {
  readonly audioRecognitionStrategy?: AudioRecognitionStrategy;
};

export const GrammarSlotTypeSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(optionalRestJsonMember(GrammarSlotTypeSource)),
  }).annotate({ identifier: "GrammarSlotTypeSetting" }),
);

export type GrammarSlotTypeSetting = {
  readonly source?: GrammarSlotTypeSource;
};

export const BotRecommendationResultStatistics =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intents: Schema_optionalKey(optionalRestJsonMember(IntentStatistics)),
      slotTypes: Schema_optionalKey(optionalRestJsonMember(SlotTypeStatistics)),
    }).annotate({ identifier: "BotRecommendationResultStatistics" }),
  );

export type BotRecommendationResultStatistics = {
  readonly intents?: IntentStatistics;
  readonly slotTypes?: SlotTypeStatistics;
};

export const TestSetImportResourceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testSetName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      storageLocation: TestSetStorageLocation,
      importInputLocation: TestSetImportInputLocation,
      modality: TestSetModality,
      testSetTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "TestSetImportResourceSpecification" }),
  );

export type TestSetImportResourceSpecification = {
  readonly testSetName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly storageLocation: TestSetStorageLocation;
  readonly importInputLocation: TestSetImportInputLocation;
  readonly modality: TestSetModality;
  readonly testSetTags?: TagMap;
};

export const RelativeAggregationDuration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeDimension: TimeDimension,
      timeValue: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    }).annotate({ identifier: "RelativeAggregationDuration" }),
);

export type RelativeAggregationDuration = {
  readonly timeDimension: TimeDimension;
  readonly timeValue: typeof Schema_Number.Type;
};

export const ConversationLevelTestResultsFilterBy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      endToEndResult: Schema_optionalKey(
        optionalRestJsonMember(TestResultMatchStatus),
      ),
    }).annotate({ identifier: "ConversationLevelTestResultsFilterBy" }),
  );

export type ConversationLevelTestResultsFilterBy = {
  readonly endToEndResult?: TestResultMatchStatus;
};

export const ConversationLevelIntentClassificationResultItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      matchResult: TestResultMatchStatus,
    }).annotate({
      identifier: "ConversationLevelIntentClassificationResultItem",
    }),
  );

export type ConversationLevelIntentClassificationResultItem = {
  readonly intentName: typeof Schema_String.Type;
  readonly matchResult: TestResultMatchStatus;
};

export const ConversationLevelSlotResolutionResultItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      slotName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_38,
      ),
      matchResult: TestResultMatchStatus,
    }).annotate({ identifier: "ConversationLevelSlotResolutionResultItem" }),
  );

export type ConversationLevelSlotResolutionResultItem = {
  readonly intentName: typeof Schema_String.Type;
  readonly slotName: typeof Schema_String.Type;
  readonly matchResult: TestResultMatchStatus;
};

export const ConversationLevelResultDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endToEndResult: TestResultMatchStatus,
      speechTranscriptionResult: Schema_optionalKey(
        optionalRestJsonMember(TestResultMatchStatus),
      ),
    }).annotate({ identifier: "ConversationLevelResultDetail" }),
);

export type ConversationLevelResultDetail = {
  readonly endToEndResult: TestResultMatchStatus;
  readonly speechTranscriptionResult?: TestResultMatchStatus;
};

export const CodeHookSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lambdaCodeHook: LambdaCodeHook,
  }).annotate({ identifier: "CodeHookSpecification" }),
);

export type CodeHookSpecification = {
  readonly lambdaCodeHook: LambdaCodeHook;
};

export const TextLogDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatch: CloudWatchLogGroupLogDestination,
  }).annotate({ identifier: "TextLogDestination" }),
);

export type TextLogDestination = {
  readonly cloudWatch: CloudWatchLogGroupLogDestination;
};

export const AudioLogDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: S3BucketLogDestination,
  }).annotate({ identifier: "AudioLogDestination" }),
);

export type AudioLogDestination = {
  readonly s3Bucket: S3BucketLogDestination;
};

export const NluImprovementSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_Boolean.annotate({ default: false }),
      assistedNluMode: Schema_optionalKey(
        optionalRestJsonMember(AssistedNluMode),
      ),
      intentDisambiguationSettings: Schema_optionalKey(
        optionalRestJsonMember(IntentDisambiguationSettings),
      ),
    }).annotate({ identifier: "NluImprovementSpecification" }),
);

export type NluImprovementSpecification = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly assistedNluMode?: AssistedNluMode;
  readonly intentDisambiguationSettings?: IntentDisambiguationSettings;
};

export const DialogAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: DialogActionType,
    slotToElicit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    suppressNextMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "DialogAction" }),
);

export type DialogAction = {
  readonly type: DialogActionType;
  readonly slotToElicit?: typeof Schema_String.Type;
  readonly suppressNextMessage?: typeof Schema_Boolean.Type;
};

export const OpensearchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainEndpoint: Schema_String.check(schemaPattern_29),
    indexName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_30,
    ),
    exactResponse: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    exactResponseFields: Schema_optionalKey(
      optionalRestJsonMember(ExactResponseFields),
    ),
    includeFields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "OpensearchConfiguration" }),
);

export type OpensearchConfiguration = {
  readonly domainEndpoint: typeof Schema_String.Type;
  readonly indexName: typeof Schema_String.Type;
  readonly exactResponse?: typeof Schema_Boolean.Type;
  readonly exactResponseFields?: ExactResponseFields;
  readonly includeFields?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BedrockKnowledgeStoreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bedrockKnowledgeBaseArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_31,
      ),
      exactResponse: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      exactResponseFields: Schema_optionalKey(
        optionalRestJsonMember(BedrockKnowledgeStoreExactResponseFields),
      ),
    }).annotate({ identifier: "BedrockKnowledgeStoreConfiguration" }),
  );

export type BedrockKnowledgeStoreConfiguration = {
  readonly bedrockKnowledgeBaseArn: typeof Schema_String.Type;
  readonly exactResponse?: typeof Schema_Boolean.Type;
  readonly exactResponseFields?: BedrockKnowledgeStoreExactResponseFields;
};

export const ConversationLogsDataSourceFilterBy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      inputMode: ConversationLogsInputModeFilter,
    }).annotate({ identifier: "ConversationLogsDataSourceFilterBy" }),
  );

export type ConversationLogsDataSourceFilterBy = {
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly inputMode: ConversationLogsInputModeFilter;
};

export const OverallTestResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    multiTurnConversation: Schema_Boolean.annotate({ default: false }),
    totalResultCount: Schema_Number.check(Schema_isFinite()),
    speechTranscriptionResultCounts: Schema_optionalKey(
      optionalRestJsonMember(TestResultMatchStatusCountMap),
    ),
    endToEndResultCounts: TestResultMatchStatusCountMap,
  }).annotate({ identifier: "OverallTestResultItem" }),
);

export type OverallTestResultItem = {
  readonly multiTurnConversation: typeof Schema_Boolean.Type;
  readonly totalResultCount: typeof Schema_Number.Type;
  readonly speechTranscriptionResultCounts?: TestResultMatchStatusCountMap;
  readonly endToEndResultCounts: TestResultMatchStatusCountMap;
};

export const IntentClassificationTestResultItemCounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      totalResultCount: Schema_Number.check(Schema_isFinite()),
      speechTranscriptionResultCounts: Schema_optionalKey(
        optionalRestJsonMember(TestResultMatchStatusCountMap),
      ),
      intentMatchResultCounts: TestResultMatchStatusCountMap,
    }).annotate({ identifier: "IntentClassificationTestResultItemCounts" }),
  );

export type IntentClassificationTestResultItemCounts = {
  readonly totalResultCount: typeof Schema_Number.Type;
  readonly speechTranscriptionResultCounts?: TestResultMatchStatusCountMap;
  readonly intentMatchResultCounts: TestResultMatchStatusCountMap;
};

export const SlotResolutionTestResultItemCounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      totalResultCount: Schema_Number.check(Schema_isFinite()),
      speechTranscriptionResultCounts: Schema_optionalKey(
        optionalRestJsonMember(TestResultMatchStatusCountMap),
      ),
      slotMatchResultCounts: TestResultMatchStatusCountMap,
    }).annotate({ identifier: "SlotResolutionTestResultItemCounts" }),
  );

export type SlotResolutionTestResultItemCounts = {
  readonly totalResultCount: typeof Schema_Number.Type;
  readonly speechTranscriptionResultCounts?: TestResultMatchStatusCountMap;
  readonly slotMatchResultCounts: TestResultMatchStatusCountMap;
};

export const ImageResponseCard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
    ),
    subtitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    imageUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    buttons: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Button).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageResponseCard" }),
);

export type ImageResponseCard = {
  readonly title: typeof Schema_String.Type;
  readonly subtitle?: typeof Schema_String.Type;
  readonly imageUrl?: typeof Schema_String.Type;
  readonly buttons?: ReadonlyArray<Button>;
};

export const LexTranscriptFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dateRangeFilter: Schema_optionalKey(
      optionalRestJsonMember(DateRangeFilter),
    ),
  }).annotate({ identifier: "LexTranscriptFilter" }),
);

export type LexTranscriptFilter = {
  readonly dateRangeFilter?: DateRangeFilter;
};

export const AudioAndDTMFInputSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      startTimeoutMs: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      audioSpecification: Schema_optionalKey(
        optionalRestJsonMember(AudioSpecification),
      ),
      dtmfSpecification: Schema_optionalKey(
        optionalRestJsonMember(DTMFSpecification),
      ),
    }).annotate({ identifier: "AudioAndDTMFInputSpecification" }),
);

export type AudioAndDTMFInputSpecification = {
  readonly startTimeoutMs: typeof Schema_Number.Type;
  readonly audioSpecification?: AudioSpecification;
  readonly dtmfSpecification?: DTMFSpecification;
};

export const SlotValueOverride: Schema_Codec<SlotValueOverride> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      shape: Schema_optionalKey(optionalRestJsonMember(SlotShape)),
      value: Schema_optionalKey(optionalRestJsonMember(SlotValue)),
      values: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend(
              (): Schema_Codec<SlotValueOverride> => SlotValueOverride,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "SlotValueOverride" }),
  );

export type SlotValueOverride = {
  readonly shape?: SlotShape;
  readonly value?: SlotValue;
  readonly values?: ReadonlyArray<SlotValueOverride>;
};

export const AgentTurnResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    expectedAgentPrompt: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    actualAgentPrompt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    errorDetails: Schema_optionalKey(
      optionalRestJsonMember(ExecutionErrorDetails),
    ),
    actualElicitedSlot: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_38,
        ),
      ),
    ),
    actualIntent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "AgentTurnResult" }),
);

export type AgentTurnResult = {
  readonly expectedAgentPrompt: typeof Schema_String.Type;
  readonly actualAgentPrompt?: typeof Schema_String.Type;
  readonly errorDetails?: ExecutionErrorDetails;
  readonly actualElicitedSlot?: typeof Schema_String.Type;
  readonly actualIntent?: typeof Schema_String.Type;
};

export const UtteranceInputSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      textInput: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      audioInput: Schema_optionalKey(
        optionalRestJsonMember(UtteranceAudioInputSpecification),
      ),
    }).annotate({ identifier: "UtteranceInputSpecification" }),
);

export type UtteranceInputSpecification = {
  readonly textInput?: typeof Schema_String.Type;
  readonly audioInput?: UtteranceAudioInputSpecification;
};

export const UserTurnSlotOutputMap: Schema_Codec<UserTurnSlotOutputMap> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, UserTurnSlotOutput).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ).annotate({
        identifier: "UserTurnSlotOutputMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type UserTurnSlotOutputMap = Readonly<
  Record<typeof Schema_String.Type, UserTurnSlotOutput>
>;

export const RuntimeHintDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runtimeHintValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RuntimeHintValue).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    subSlotHints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<SlotHintsSlotMap> => SlotHintsSlotMap),
      ),
    ),
  }).annotate({ identifier: "RuntimeHintDetails" }),
);

export type RuntimeHintDetails = {
  readonly runtimeHintValues?: ReadonlyArray<RuntimeHintValue>;
  readonly subSlotHints?: SlotHintsSlotMap;
};

export const ListBotLocalesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botLocaleSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotLocaleSummary)),
      ),
    }),
);

export type ListBotLocalesResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly botLocaleSummaries?: ReadonlyArray<BotLocaleSummary>;
};

export const ListBotVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersionSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotVersionSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBotVersionsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersionSummaries?: ReadonlyArray<BotVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BotSummary)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBotsResponseContent = {
  readonly botSummaries?: ReadonlyArray<BotSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotAliasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botAliasSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotAliasSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListBotAliasesResponseContent = {
  readonly botAliasSummaries?: ReadonlyArray<BotAliasSummary>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly botId?: typeof Schema_String.Type;
};

export const ListBotReplicasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      sourceRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      botReplicaSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotReplicaSummary)),
      ),
    }),
);

export type ListBotReplicasResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly sourceRegion?: typeof Schema_String.Type;
  readonly botReplicaSummaries?: ReadonlyArray<BotReplicaSummary>;
};

export const ListIntentsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    intentSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IntentSummary)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListIntentsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly intentSummaries?: ReadonlyArray<IntentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotAnalyzerHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      botAnalyzerHistoryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotAnalyzerHistorySummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBotAnalyzerHistoryResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly botAnalyzerHistoryList?: ReadonlyArray<BotAnalyzerHistorySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botRecommendationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotRecommendationSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBotRecommendationsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botRecommendationSummaries?: ReadonlyArray<BotRecommendationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotResourceGenerationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      generationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GenerationSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBotResourceGenerationsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly generationSummaries?: ReadonlyArray<GenerationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTestSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      testSets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TestSetSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListTestSetsResponseContent = {
  readonly testSets?: ReadonlyArray<TestSetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchCreateCustomVocabularyItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FailedCustomVocabularyItem)),
      ),
      resources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CustomVocabularyItem)),
      ),
    }),
  );

export type BatchCreateCustomVocabularyItemResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly errors?: ReadonlyArray<FailedCustomVocabularyItem>;
  readonly resources?: ReadonlyArray<CustomVocabularyItem>;
};

export const BatchDeleteCustomVocabularyItemResponseContent =
  BatchCreateCustomVocabularyItemResponseContent;

export type BatchDeleteCustomVocabularyItemResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly errors?: ReadonlyArray<FailedCustomVocabularyItem>;
  readonly resources?: ReadonlyArray<CustomVocabularyItem>;
};

export const BatchUpdateCustomVocabularyItemResponseContent =
  BatchCreateCustomVocabularyItemResponseContent;

export type BatchUpdateCustomVocabularyItemResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly errors?: ReadonlyArray<FailedCustomVocabularyItem>;
  readonly resources?: ReadonlyArray<CustomVocabularyItem>;
};

export const CreateBotVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    botVersionLocaleSpecification: BotVersionLocaleSpecification,
  }),
);

export type CreateBotVersionRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botVersionLocaleSpecification: BotVersionLocaleSpecification;
};

export const CreateBotVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
      botVersionLocaleSpecification: Schema_optionalKey(
        optionalRestJsonMember(BotVersionLocaleSpecification),
      ),
      botStatus: Schema_optionalKey(optionalRestJsonMember(BotStatus)),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateBotVersionResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly botVersionLocaleSpecification?: BotVersionLocaleSpecification;
  readonly botStatus?: BotStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
};

export const CreateExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceSpecification: ExportResourceSpecification,
    fileFormat: ImportExportFileFormat,
    filePassword: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type CreateExportRequest = {
  readonly resourceSpecification: ExportResourceSpecification;
  readonly fileFormat: ImportExportFileFormat;
  readonly filePassword?: typeof Schema_String.Type;
};

export const CreateExportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exportId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      resourceSpecification: Schema_optionalKey(
        optionalRestJsonMember(ExportResourceSpecification),
      ),
      fileFormat: Schema_optionalKey(
        optionalRestJsonMember(ImportExportFileFormat),
      ),
      exportStatus: Schema_optionalKey(optionalRestJsonMember(ExportStatus)),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateExportResponseContent = {
  readonly exportId?: typeof Schema_String.Type;
  readonly resourceSpecification?: ExportResourceSpecification;
  readonly fileFormat?: ImportExportFileFormat;
  readonly exportStatus?: ExportStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
};

export const DescribeExportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exportId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      resourceSpecification: Schema_optionalKey(
        optionalRestJsonMember(ExportResourceSpecification),
      ),
      fileFormat: Schema_optionalKey(
        optionalRestJsonMember(ImportExportFileFormat),
      ),
      exportStatus: Schema_optionalKey(optionalRestJsonMember(ExportStatus)),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      downloadUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeExportResponseContent = {
  readonly exportId?: typeof Schema_String.Type;
  readonly resourceSpecification?: ExportResourceSpecification;
  readonly fileFormat?: ImportExportFileFormat;
  readonly exportStatus?: ExportStatus;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly downloadUrl?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const UpdateExportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exportId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      resourceSpecification: Schema_optionalKey(
        optionalRestJsonMember(ExportResourceSpecification),
      ),
      fileFormat: Schema_optionalKey(
        optionalRestJsonMember(ImportExportFileFormat),
      ),
      exportStatus: Schema_optionalKey(optionalRestJsonMember(ExportStatus)),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type UpdateExportResponseContent = {
  readonly exportId?: typeof Schema_String.Type;
  readonly resourceSpecification?: ExportResourceSpecification;
  readonly fileFormat?: ImportExportFileFormat;
  readonly exportStatus?: ExportStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const ExportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    resourceSpecification: Schema_optionalKey(
      optionalRestJsonMember(ExportResourceSpecification),
    ),
    fileFormat: Schema_optionalKey(
      optionalRestJsonMember(ImportExportFileFormat),
    ),
    exportStatus: Schema_optionalKey(optionalRestJsonMember(ExportStatus)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ExportSummary" }),
);

export type ExportSummary = {
  readonly exportId?: typeof Schema_String.Type;
  readonly resourceSpecification?: ExportResourceSpecification;
  readonly fileFormat?: ImportExportFileFormat;
  readonly exportStatus?: ExportStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const CreateResourcePolicyStatementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
      ),
      statementId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      effect: Effect,
      principal: Schema_Array(Principal),
      action: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(50),
          schemaPattern_8,
        ),
      ),
      condition: Schema_optionalKey(optionalRestJsonMember(ConditionMap)),
      expectedRevisionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type CreateResourcePolicyStatementRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly statementId: typeof Schema_String.Type;
  readonly effect: Effect;
  readonly principal: ReadonlyArray<Principal>;
  readonly action: ReadonlyArray<typeof Schema_String.Type>;
  readonly condition?: ConditionMap;
  readonly expectedRevisionId?: typeof Schema_String.Type;
};

export const CreateTestSetDiscrepancyReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testSetId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      target: TestSetDiscrepancyReportResourceTarget,
    }),
  );

export type CreateTestSetDiscrepancyReportRequest = {
  readonly testSetId: typeof Schema_String.Type;
  readonly target: TestSetDiscrepancyReportResourceTarget;
};

export const CreateTestSetDiscrepancyReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testSetDiscrepancyReportId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      testSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      target: Schema_optionalKey(
        optionalRestJsonMember(TestSetDiscrepancyReportResourceTarget),
      ),
    }),
  );

export type CreateTestSetDiscrepancyReportResponseContent = {
  readonly testSetDiscrepancyReportId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly testSetId?: typeof Schema_String.Type;
  readonly target?: TestSetDiscrepancyReportResourceTarget;
};

export const DescribeBotAnalyzerRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botAnalyzerStatus: Schema_optionalKey(
        optionalRestJsonMember(BotAnalyzerStatus),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      botAnalyzerRecommendationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotAnalyzerRecommendation)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeBotAnalyzerRecommendationResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botAnalyzerStatus?: BotAnalyzerStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly botAnalyzerRecommendationList?: ReadonlyArray<BotAnalyzerRecommendation>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DescribeTestExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testExecutionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      testExecutionStatus: Schema_optionalKey(
        optionalRestJsonMember(TestExecutionStatus),
      ),
      testSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      testSetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      target: Schema_optionalKey(optionalRestJsonMember(TestExecutionTarget)),
      apiMode: Schema_optionalKey(optionalRestJsonMember(TestExecutionApiMode)),
      testExecutionModality: Schema_optionalKey(
        optionalRestJsonMember(TestExecutionModality),
      ),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type DescribeTestExecutionResponseContent = {
  readonly testExecutionId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly testExecutionStatus?: TestExecutionStatus;
  readonly testSetId?: typeof Schema_String.Type;
  readonly testSetName?: typeof Schema_String.Type;
  readonly target?: TestExecutionTarget;
  readonly apiMode?: TestExecutionApiMode;
  readonly testExecutionModality?: TestExecutionModality;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
};

export const StartTestExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testSetId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    target: TestExecutionTarget,
    apiMode: TestExecutionApiMode,
    testExecutionModality: Schema_optionalKey(
      optionalRestJsonMember(TestExecutionModality),
    ),
  }),
);

export type StartTestExecutionRequest = {
  readonly testSetId: typeof Schema_String.Type;
  readonly target: TestExecutionTarget;
  readonly apiMode: TestExecutionApiMode;
  readonly testExecutionModality?: TestExecutionModality;
};

export const StartTestExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testExecutionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      testSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      target: Schema_optionalKey(optionalRestJsonMember(TestExecutionTarget)),
      apiMode: Schema_optionalKey(optionalRestJsonMember(TestExecutionApiMode)),
      testExecutionModality: Schema_optionalKey(
        optionalRestJsonMember(TestExecutionModality),
      ),
    }),
  );

export type StartTestExecutionResponseContent = {
  readonly testExecutionId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly testSetId?: typeof Schema_String.Type;
  readonly target?: TestExecutionTarget;
  readonly apiMode?: TestExecutionApiMode;
  readonly testExecutionModality?: TestExecutionModality;
};

export const TestExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testExecutionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    testExecutionStatus: Schema_optionalKey(
      optionalRestJsonMember(TestExecutionStatus),
    ),
    testSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    testSetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    target: Schema_optionalKey(optionalRestJsonMember(TestExecutionTarget)),
    apiMode: Schema_optionalKey(optionalRestJsonMember(TestExecutionApiMode)),
    testExecutionModality: Schema_optionalKey(
      optionalRestJsonMember(TestExecutionModality),
    ),
  }).annotate({ identifier: "TestExecutionSummary" }),
);

export type TestExecutionSummary = {
  readonly testExecutionId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly testExecutionStatus?: TestExecutionStatus;
  readonly testSetId?: typeof Schema_String.Type;
  readonly testSetName?: typeof Schema_String.Type;
  readonly target?: TestExecutionTarget;
  readonly apiMode?: TestExecutionApiMode;
  readonly testExecutionModality?: TestExecutionModality;
};

export const DescribeTestSetDiscrepancyReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testSetDiscrepancyReportId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      testSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      target: Schema_optionalKey(
        optionalRestJsonMember(TestSetDiscrepancyReportResourceTarget),
      ),
      testSetDiscrepancyReportStatus: Schema_optionalKey(
        optionalRestJsonMember(TestSetDiscrepancyReportStatus),
      ),
      lastUpdatedDataTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      testSetDiscrepancyTopErrors: Schema_optionalKey(
        optionalRestJsonMember(TestSetDiscrepancyErrors),
      ),
      testSetDiscrepancyRawOutputUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type DescribeTestSetDiscrepancyReportResponseContent = {
  readonly testSetDiscrepancyReportId?: typeof Schema_String.Type;
  readonly testSetId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly target?: TestSetDiscrepancyReportResourceTarget;
  readonly testSetDiscrepancyReportStatus?: TestSetDiscrepancyReportStatus;
  readonly lastUpdatedDataTime?: typeof Schema_Number.Type;
  readonly testSetDiscrepancyTopErrors?: TestSetDiscrepancyErrors;
  readonly testSetDiscrepancyRawOutputUrl?: typeof Schema_String.Type;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListBotAliasReplicasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      sourceRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      replicaRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      botAliasReplicaSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotAliasReplicaSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBotAliasReplicasResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly sourceRegion?: typeof Schema_String.Type;
  readonly replicaRegion?: typeof Schema_String.Type;
  readonly botAliasReplicaSummaries?: ReadonlyArray<BotAliasReplicaSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotLocalesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
    sortBy: Schema_optionalKey(optionalRestJsonMember(BotLocaleSortBy)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BotLocaleFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBotLocalesRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly sortBy?: BotLocaleSortBy;
  readonly filters?: ReadonlyArray<BotLocaleFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotResourceGenerationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
      sortBy: Schema_optionalKey(optionalRestJsonMember(GenerationSortBy)),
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBotResourceGenerationsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly sortBy?: GenerationSortBy;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotVersionReplicasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      replicaRegion: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(25),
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sortBy: Schema_optionalKey(
        optionalRestJsonMember(BotVersionReplicaSortBy),
      ),
    }),
);

export type ListBotVersionReplicasRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly replicaRegion: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: BotVersionReplicaSortBy;
};

export const ListBotVersionReplicasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      sourceRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      replicaRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
          ),
        ),
      ),
      botVersionReplicaSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotVersionReplicaSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBotVersionReplicasResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly sourceRegion?: typeof Schema_String.Type;
  readonly replicaRegion?: typeof Schema_String.Type;
  readonly botVersionReplicaSummaries?: ReadonlyArray<BotVersionReplicaSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    sortBy: Schema_optionalKey(optionalRestJsonMember(BotVersionSortBy)),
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBotVersionsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly sortBy?: BotVersionSortBy;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortBy: Schema_optionalKey(optionalRestJsonMember(BotSortBy)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BotFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBotsRequest = {
  readonly sortBy?: BotSortBy;
  readonly filters?: ReadonlyArray<BotFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBuiltInIntentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    localeId: Schema_String,
    sortBy: Schema_optionalKey(optionalRestJsonMember(BuiltInIntentSortBy)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBuiltInIntentsRequest = {
  readonly localeId: typeof Schema_String.Type;
  readonly sortBy?: BuiltInIntentSortBy;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBuiltInSlotTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      localeId: Schema_String,
      sortBy: Schema_optionalKey(optionalRestJsonMember(BuiltInSlotTypeSortBy)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(20).annotate({
              expected: "a value greater than or equal to 20",
            }),
            Schema_isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBuiltInSlotTypesRequest = {
  readonly localeId: typeof Schema_String.Type;
  readonly sortBy?: BuiltInSlotTypeSortBy;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListExportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    sortBy: Schema_optionalKey(optionalRestJsonMember(ExportSortBy)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExportFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListExportsRequest = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly sortBy?: ExportSortBy;
  readonly filters?: ReadonlyArray<ExportFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
};

export const ListImportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(5),
          schemaPattern_3,
        ),
      ),
    ),
    sortBy: Schema_optionalKey(optionalRestJsonMember(ImportSortBy)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImportFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListImportsRequest = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly sortBy?: ImportSortBy;
  readonly filters?: ReadonlyArray<ImportFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
};

export const ListImportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(5),
          schemaPattern_3,
        ),
      ),
    ),
    importSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ImportSummary)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListImportsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly importSummaries?: ReadonlyArray<ImportSummary>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
};

export const AnalyticsIntentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    binKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsBinKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    groupByKeys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalyticsIntentGroupByKey)),
    ),
    metricsResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalyticsIntentMetricResult)),
    ),
  }).annotate({ identifier: "AnalyticsIntentResult" }),
);

export type AnalyticsIntentResult = {
  readonly binKeys?: ReadonlyArray<AnalyticsBinKey>;
  readonly groupByKeys?: ReadonlyArray<AnalyticsIntentGroupByKey>;
  readonly metricsResults?: ReadonlyArray<AnalyticsIntentMetricResult>;
};

export const ListIntentMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    startDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    metrics: Schema_Array(AnalyticsIntentMetric).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    binBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsBinBySpecification).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    groupBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsIntentGroupBySpecification).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsIntentFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(9),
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListIntentMetricsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly startDateTime: typeof Schema_Number.Type;
  readonly endDateTime: typeof Schema_Number.Type;
  readonly metrics: ReadonlyArray<AnalyticsIntentMetric>;
  readonly binBy?: ReadonlyArray<AnalyticsBinBySpecification>;
  readonly groupBy?: ReadonlyArray<AnalyticsIntentGroupBySpecification>;
  readonly filters?: ReadonlyArray<AnalyticsIntentFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListIntentPathsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    startDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    intentPath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsPathFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type ListIntentPathsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly startDateTime: typeof Schema_Number.Type;
  readonly endDateTime: typeof Schema_Number.Type;
  readonly intentPath: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<AnalyticsPathFilter>;
};

export const ListIntentPathsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nodeSummaries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsIntentNodeSummary).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type ListIntentPathsResponseContent = {
  readonly nodeSummaries?: ReadonlyArray<AnalyticsIntentNodeSummary>;
};

export const AnalyticsIntentStageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    binKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsBinKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    groupByKeys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalyticsIntentStageGroupByKey)),
    ),
    metricsResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalyticsIntentStageMetricResult)),
    ),
  }).annotate({ identifier: "AnalyticsIntentStageResult" }),
);

export type AnalyticsIntentStageResult = {
  readonly binKeys?: ReadonlyArray<AnalyticsBinKey>;
  readonly groupByKeys?: ReadonlyArray<AnalyticsIntentStageGroupByKey>;
  readonly metricsResults?: ReadonlyArray<AnalyticsIntentStageMetricResult>;
};

export const ListIntentStageMetricsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      startDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      metrics: Schema_Array(AnalyticsIntentStageMetric).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      binBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsBinBySpecification).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      groupBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsIntentStageGroupBySpecification).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsIntentStageFilter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(9),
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListIntentStageMetricsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly startDateTime: typeof Schema_Number.Type;
  readonly endDateTime: typeof Schema_Number.Type;
  readonly metrics: ReadonlyArray<AnalyticsIntentStageMetric>;
  readonly binBy?: ReadonlyArray<AnalyticsBinBySpecification>;
  readonly groupBy?: ReadonlyArray<AnalyticsIntentStageGroupBySpecification>;
  readonly filters?: ReadonlyArray<AnalyticsIntentStageFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListIntentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
    localeId: Schema_String,
    sortBy: Schema_optionalKey(optionalRestJsonMember(IntentSortBy)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IntentFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListIntentsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly sortBy?: IntentSortBy;
  readonly filters?: ReadonlyArray<IntentFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSessionAnalyticsDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      startDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      sortBy: Schema_optionalKey(optionalRestJsonMember(SessionDataSortBy)),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsSessionFilter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSessionAnalyticsDataRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly startDateTime: typeof Schema_Number.Type;
  readonly endDateTime: typeof Schema_Number.Type;
  readonly sortBy?: SessionDataSortBy;
  readonly filters?: ReadonlyArray<AnalyticsSessionFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSessionAnalyticsDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sessions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SessionSpecification)),
      ),
    }),
  );

export type ListSessionAnalyticsDataResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sessions?: ReadonlyArray<SessionSpecification>;
};

export const ListSessionMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    startDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    metrics: Schema_Array(AnalyticsSessionMetric).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(7),
    ),
    binBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsBinBySpecification).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    groupBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsSessionGroupBySpecification).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsSessionFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSessionMetricsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly startDateTime: typeof Schema_Number.Type;
  readonly endDateTime: typeof Schema_Number.Type;
  readonly metrics: ReadonlyArray<AnalyticsSessionMetric>;
  readonly binBy?: ReadonlyArray<AnalyticsBinBySpecification>;
  readonly groupBy?: ReadonlyArray<AnalyticsSessionGroupBySpecification>;
  readonly filters?: ReadonlyArray<AnalyticsSessionFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AnalyticsSessionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    binKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsBinKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    groupByKeys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalyticsSessionGroupByKey)),
    ),
    metricsResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalyticsSessionMetricResult)),
    ),
  }).annotate({ identifier: "AnalyticsSessionResult" }),
);

export type AnalyticsSessionResult = {
  readonly binKeys?: ReadonlyArray<AnalyticsBinKey>;
  readonly groupByKeys?: ReadonlyArray<AnalyticsSessionGroupByKey>;
  readonly metricsResults?: ReadonlyArray<AnalyticsSessionMetricResult>;
};

export const ListSlotTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
    localeId: Schema_String,
    sortBy: Schema_optionalKey(optionalRestJsonMember(SlotTypeSortBy)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SlotTypeFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSlotTypesRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly sortBy?: SlotTypeSortBy;
  readonly filters?: ReadonlyArray<SlotTypeFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSlotTypesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      slotTypeSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SlotTypeSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSlotTypesResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly slotTypeSummaries?: ReadonlyArray<SlotTypeSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSlotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_2,
    ),
    localeId: Schema_String,
    intentId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    sortBy: Schema_optionalKey(optionalRestJsonMember(SlotSortBy)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SlotFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSlotsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly intentId: typeof Schema_String.Type;
  readonly sortBy?: SlotSortBy;
  readonly filters?: ReadonlyArray<SlotFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTestExecutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortBy: Schema_optionalKey(optionalRestJsonMember(TestExecutionSortBy)),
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTestExecutionsRequest = {
  readonly sortBy?: TestExecutionSortBy;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTestSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortBy: Schema_optionalKey(optionalRestJsonMember(TestSetSortBy)),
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTestSetsRequest = {
  readonly sortBy?: TestSetSortBy;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListUtteranceAnalyticsDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      startDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      sortBy: Schema_optionalKey(optionalRestJsonMember(UtteranceDataSortBy)),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsUtteranceFilter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(9),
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListUtteranceAnalyticsDataRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly startDateTime: typeof Schema_Number.Type;
  readonly endDateTime: typeof Schema_Number.Type;
  readonly sortBy?: UtteranceDataSortBy;
  readonly filters?: ReadonlyArray<AnalyticsUtteranceFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AnalyticsUtteranceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    binKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalyticsBinKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    groupByKeys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalyticsUtteranceGroupByKey)),
    ),
    metricsResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalyticsUtteranceMetricResult)),
    ),
    attributeResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalyticsUtteranceAttributeResult)),
    ),
  }).annotate({ identifier: "AnalyticsUtteranceResult" }),
);

export type AnalyticsUtteranceResult = {
  readonly binKeys?: ReadonlyArray<AnalyticsBinKey>;
  readonly groupByKeys?: ReadonlyArray<AnalyticsUtteranceGroupByKey>;
  readonly metricsResults?: ReadonlyArray<AnalyticsUtteranceMetricResult>;
  readonly attributeResults?: ReadonlyArray<AnalyticsUtteranceAttributeResult>;
};

export const ListUtteranceMetricsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      startDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      metrics: Schema_Array(AnalyticsUtteranceMetric).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
      binBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsBinBySpecification).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      groupBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsUtteranceGroupBySpecification).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsUtteranceAttribute).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalyticsUtteranceFilter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(9),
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListUtteranceMetricsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly startDateTime: typeof Schema_Number.Type;
  readonly endDateTime: typeof Schema_Number.Type;
  readonly metrics: ReadonlyArray<AnalyticsUtteranceMetric>;
  readonly binBy?: ReadonlyArray<AnalyticsBinBySpecification>;
  readonly groupBy?: ReadonlyArray<AnalyticsUtteranceGroupBySpecification>;
  readonly attributes?: ReadonlyArray<AnalyticsUtteranceAttribute>;
  readonly filters?: ReadonlyArray<AnalyticsUtteranceFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchAssociatedTranscriptsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_2,
      ),
      localeId: Schema_String,
      botRecommendationId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      searchOrder: Schema_optionalKey(optionalRestJsonMember(SearchOrder)),
      filters: Schema_Array(AssociatedTranscriptFilter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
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
      nextIndex: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(10000000).annotate({
              expected: "a value less than or equal to 10000000",
            }),
          ),
        ),
      ),
    }),
  );

export type SearchAssociatedTranscriptsRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly botRecommendationId: typeof Schema_String.Type;
  readonly searchOrder?: SearchOrder;
  readonly filters: ReadonlyArray<AssociatedTranscriptFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextIndex?: typeof Schema_Number.Type;
};

export const SpeechRecognitionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    speechModelPreference: Schema_optionalKey(
      optionalRestJsonMember(SpeechModelPreference),
    ),
    speechModelConfig: Schema_optionalKey(
      optionalRestJsonMember(SpeechModelConfig),
    ),
  }).annotate({ identifier: "SpeechRecognitionSettings" }),
);

export type SpeechRecognitionSettings = {
  readonly speechModelPreference?: SpeechModelPreference;
  readonly speechModelConfig?: SpeechModelConfig;
};

export const SlotResolutionImprovementSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabled: Schema_Boolean.annotate({ default: false }),
      bedrockModelSpecification: Schema_optionalKey(
        optionalRestJsonMember(BedrockModelSpecification),
      ),
    }).annotate({ identifier: "SlotResolutionImprovementSpecification" }),
  );

export type SlotResolutionImprovementSpecification = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly bedrockModelSpecification?: BedrockModelSpecification;
};

export const DescriptiveBotBuilderSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabled: Schema_Boolean.annotate({ default: false }),
      bedrockModelSpecification: Schema_optionalKey(
        optionalRestJsonMember(BedrockModelSpecification),
      ),
    }).annotate({ identifier: "DescriptiveBotBuilderSpecification" }),
  );

export type DescriptiveBotBuilderSpecification = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly bedrockModelSpecification?: BedrockModelSpecification;
};

export const SampleUtteranceGenerationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabled: Schema_Boolean.annotate({ default: false }),
      bedrockModelSpecification: Schema_optionalKey(
        optionalRestJsonMember(BedrockModelSpecification),
      ),
    }).annotate({ identifier: "SampleUtteranceGenerationSpecification" }),
  );

export type SampleUtteranceGenerationSpecification = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly bedrockModelSpecification?: BedrockModelSpecification;
};

export const SlotValueSelectionSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resolutionStrategy: SlotValueResolutionStrategy,
    regexFilter: Schema_optionalKey(
      optionalRestJsonMember(SlotValueRegexFilter),
    ),
    advancedRecognitionSetting: Schema_optionalKey(
      optionalRestJsonMember(AdvancedRecognitionSetting),
    ),
  }).annotate({ identifier: "SlotValueSelectionSetting" }),
);

export type SlotValueSelectionSetting = {
  readonly resolutionStrategy: SlotValueResolutionStrategy;
  readonly regexFilter?: SlotValueRegexFilter;
  readonly advancedRecognitionSetting?: AdvancedRecognitionSetting;
};

export const ExternalSourceSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    grammarSlotTypeSetting: Schema_optionalKey(
      optionalRestJsonMember(GrammarSlotTypeSetting),
    ),
  }).annotate({ identifier: "ExternalSourceSetting" }),
);

export type ExternalSourceSetting = {
  readonly grammarSlotTypeSetting?: GrammarSlotTypeSetting;
};

export const BotRecommendationResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botLocaleExportUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    associatedTranscriptsUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    statistics: Schema_optionalKey(
      optionalRestJsonMember(BotRecommendationResultStatistics),
    ),
  }).annotate({ identifier: "BotRecommendationResults" }),
);

export type BotRecommendationResults = {
  readonly botLocaleExportUrl?: typeof Schema_String.Type;
  readonly associatedTranscriptsUrl?: typeof Schema_String.Type;
  readonly statistics?: BotRecommendationResultStatistics;
};

export const UtteranceAggregationDuration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      relativeAggregationDuration: RelativeAggregationDuration,
    }).annotate({ identifier: "UtteranceAggregationDuration" }),
);

export type UtteranceAggregationDuration = {
  readonly relativeAggregationDuration: RelativeAggregationDuration;
};

export const TestExecutionResultFilterBy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resultTypeFilter: TestResultTypeFilter,
      conversationLevelTestResultsFilterBy: Schema_optionalKey(
        optionalRestJsonMember(ConversationLevelTestResultsFilterBy),
      ),
    }).annotate({ identifier: "TestExecutionResultFilterBy" }),
);

export type TestExecutionResultFilterBy = {
  readonly resultTypeFilter: TestResultTypeFilter;
  readonly conversationLevelTestResultsFilterBy?: ConversationLevelTestResultsFilterBy;
};

export const ConversationLevelTestResultItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      conversationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_24,
      ),
      endToEndResult: TestResultMatchStatus,
      speechTranscriptionResult: Schema_optionalKey(
        optionalRestJsonMember(TestResultMatchStatus),
      ),
      intentClassificationResults: Schema_Array(
        ConversationLevelIntentClassificationResultItem,
      ),
      slotResolutionResults: Schema_Array(
        ConversationLevelSlotResolutionResultItem,
      ),
    }).annotate({ identifier: "ConversationLevelTestResultItem" }),
);

export type ConversationLevelTestResultItem = {
  readonly conversationId: typeof Schema_String.Type;
  readonly endToEndResult: TestResultMatchStatus;
  readonly speechTranscriptionResult?: TestResultMatchStatus;
  readonly intentClassificationResults: ReadonlyArray<ConversationLevelIntentClassificationResultItem>;
  readonly slotResolutionResults: ReadonlyArray<ConversationLevelSlotResolutionResultItem>;
};

export const BotAliasLocaleSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
    codeHookSpecification: Schema_optionalKey(
      optionalRestJsonMember(CodeHookSpecification),
    ),
  }).annotate({ identifier: "BotAliasLocaleSettings" }),
);

export type BotAliasLocaleSettings = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly codeHookSpecification?: CodeHookSpecification;
};

export const TextLogSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
    destination: TextLogDestination,
    selectiveLoggingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "TextLogSetting" }),
);

export type TextLogSetting = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly destination: TextLogDestination;
  readonly selectiveLoggingEnabled?: typeof Schema_Boolean.Type;
};

export const AudioLogSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
    destination: AudioLogDestination,
    selectiveLoggingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AudioLogSetting" }),
);

export type AudioLogSetting = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly destination: AudioLogDestination;
  readonly selectiveLoggingEnabled?: typeof Schema_Boolean.Type;
};

export const DataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    opensearchConfiguration: Schema_optionalKey(
      optionalRestJsonMember(OpensearchConfiguration),
    ),
    kendraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QnAKendraConfiguration),
    ),
    bedrockKnowledgeStoreConfiguration: Schema_optionalKey(
      optionalRestJsonMember(BedrockKnowledgeStoreConfiguration),
    ),
  }).annotate({ identifier: "DataSourceConfiguration" }),
);

export type DataSourceConfiguration = {
  readonly opensearchConfiguration?: OpensearchConfiguration;
  readonly kendraConfiguration?: QnAKendraConfiguration;
  readonly bedrockKnowledgeStoreConfiguration?: BedrockKnowledgeStoreConfiguration;
};

export const ConversationLogsDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botAliasId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern_7,
    ),
    localeId: Schema_String,
    filter: ConversationLogsDataSourceFilterBy,
  }).annotate({ identifier: "ConversationLogsDataSource" }),
);

export type ConversationLogsDataSource = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly filter: ConversationLogsDataSourceFilterBy;
};

export const OverallTestResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(OverallTestResultItem),
  }).annotate({ identifier: "OverallTestResults" }),
);

export type OverallTestResults = {
  readonly items: ReadonlyArray<OverallTestResultItem>;
};

export const IntentClassificationTestResultItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      multiTurnConversation: Schema_Boolean.annotate({ default: false }),
      resultCounts: IntentClassificationTestResultItemCounts,
    }).annotate({ identifier: "IntentClassificationTestResultItem" }),
  );

export type IntentClassificationTestResultItem = {
  readonly intentName: typeof Schema_String.Type;
  readonly multiTurnConversation: typeof Schema_Boolean.Type;
  readonly resultCounts: IntentClassificationTestResultItemCounts;
};

export const SlotResolutionTestResultItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      slotName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_38,
      ),
      resultCounts: SlotResolutionTestResultItemCounts,
    }).annotate({ identifier: "SlotResolutionTestResultItem" }),
);

export type SlotResolutionTestResultItem = {
  readonly slotName: typeof Schema_String.Type;
  readonly resultCounts: SlotResolutionTestResultItemCounts;
};

export const UtteranceBotResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: Schema_optionalKey(
      optionalRestJsonMember(UtteranceContentType),
    ),
    imageResponseCard: Schema_optionalKey(
      optionalRestJsonMember(ImageResponseCard),
    ),
  }).annotate({ identifier: "UtteranceBotResponse" }),
);

export type UtteranceBotResponse = {
  readonly content?: typeof Schema_String.Type;
  readonly contentType?: UtteranceContentType;
  readonly imageResponseCard?: ImageResponseCard;
};

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    plainTextMessage: Schema_optionalKey(
      optionalRestJsonMember(PlainTextMessage),
    ),
    customPayload: Schema_optionalKey(optionalRestJsonMember(CustomPayload)),
    ssmlMessage: Schema_optionalKey(optionalRestJsonMember(SSMLMessage)),
    imageResponseCard: Schema_optionalKey(
      optionalRestJsonMember(ImageResponseCard),
    ),
  }).annotate({ identifier: "Message" }),
);

export type Message = {
  readonly plainTextMessage?: PlainTextMessage;
  readonly customPayload?: CustomPayload;
  readonly ssmlMessage?: SSMLMessage;
  readonly imageResponseCard?: ImageResponseCard;
};

export const TranscriptFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lexTranscriptFilter: Schema_optionalKey(
      optionalRestJsonMember(LexTranscriptFilter),
    ),
  }).annotate({ identifier: "TranscriptFilter" }),
);

export type TranscriptFilter = {
  readonly lexTranscriptFilter?: LexTranscriptFilter;
};

export const PromptAttemptSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowInterrupt: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    allowedInputTypes: AllowedInputTypes,
    audioAndDTMFInputSpecification: Schema_optionalKey(
      optionalRestJsonMember(AudioAndDTMFInputSpecification),
    ),
    textInputSpecification: Schema_optionalKey(
      optionalRestJsonMember(TextInputSpecification),
    ),
  }).annotate({ identifier: "PromptAttemptSpecification" }),
);

export type PromptAttemptSpecification = {
  readonly allowInterrupt?: typeof Schema_Boolean.Type;
  readonly allowedInputTypes: AllowedInputTypes;
  readonly audioAndDTMFInputSpecification?: AudioAndDTMFInputSpecification;
  readonly textInputSpecification?: TextInputSpecification;
};

export const SlotValueOverrideMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SlotValueOverride).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "SlotValueOverrideMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SlotValueOverrideMap = Readonly<
  Record<typeof Schema_String.Type, SlotValueOverride>
>;

export const UserTurnIntentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    slots: Schema_optionalKey(optionalRestJsonMember(UserTurnSlotOutputMap)),
  }).annotate({ identifier: "UserTurnIntentOutput" }),
);

export type UserTurnIntentOutput = {
  readonly name: typeof Schema_String.Type;
  readonly slots?: UserTurnSlotOutputMap;
};

export const SlotHintsSlotMap: Schema_Codec<SlotHintsSlotMap> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, RuntimeHintDetails).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ).annotate({
        identifier: "SlotHintsSlotMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type SlotHintsSlotMap = Readonly<
  Record<typeof Schema_String.Type, RuntimeHintDetails>
>;

export const ListExportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    exportSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExportSummary)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListExportsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly exportSummaries?: ReadonlyArray<ExportSummary>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
};

export const ListTestExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testExecutions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TestExecutionSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTestExecutionsResponseContent = {
  readonly testExecutions?: ReadonlyArray<TestExecutionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListIntentMetricsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      results: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsIntentResult)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIntentMetricsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly results?: ReadonlyArray<AnalyticsIntentResult>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListIntentStageMetricsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      results: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsIntentStageResult)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIntentStageMetricsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly results?: ReadonlyArray<AnalyticsIntentStageResult>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSessionMetricsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      results: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsSessionResult)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSessionMetricsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly results?: ReadonlyArray<AnalyticsSessionResult>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListUtteranceMetricsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      results: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnalyticsUtteranceResult)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListUtteranceMetricsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly results?: ReadonlyArray<AnalyticsUtteranceResult>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BotLocaleImportSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(5),
        schemaPattern_3,
      ),
      localeId: Schema_String,
      nluIntentConfidenceThreshold: Schema_optionalKey(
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
      voiceSettings: Schema_optionalKey(optionalRestJsonMember(VoiceSettings)),
      speechRecognitionSettings: Schema_optionalKey(
        optionalRestJsonMember(SpeechRecognitionSettings),
      ),
      speechDetectionSensitivity: Schema_optionalKey(
        optionalRestJsonMember(SpeechDetectionSensitivity),
      ),
      unifiedSpeechSettings: Schema_optionalKey(
        optionalRestJsonMember(UnifiedSpeechSettings),
      ),
      audioFillerSettings: Schema_optionalKey(
        optionalRestJsonMember(AudioFillerSettings),
      ),
      speakerDiarizationSettings: Schema_optionalKey(
        optionalRestJsonMember(SpeakerDiarizationSettings),
      ),
    }).annotate({ identifier: "BotLocaleImportSpecification" }),
);

export type BotLocaleImportSpecification = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly nluIntentConfidenceThreshold?: typeof Schema_Number.Type;
  readonly voiceSettings?: VoiceSettings;
  readonly speechRecognitionSettings?: SpeechRecognitionSettings;
  readonly speechDetectionSensitivity?: SpeechDetectionSensitivity;
  readonly unifiedSpeechSettings?: UnifiedSpeechSettings;
  readonly audioFillerSettings?: AudioFillerSettings;
  readonly speakerDiarizationSettings?: SpeakerDiarizationSettings;
};

export const RuntimeSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotResolutionImprovement: Schema_optionalKey(
      optionalRestJsonMember(SlotResolutionImprovementSpecification),
    ),
    nluImprovement: Schema_optionalKey(
      optionalRestJsonMember(NluImprovementSpecification),
    ),
  }).annotate({ identifier: "RuntimeSettings" }),
);

export type RuntimeSettings = {
  readonly slotResolutionImprovement?: SlotResolutionImprovementSpecification;
  readonly nluImprovement?: NluImprovementSpecification;
};

export const BuildtimeSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    descriptiveBotBuilder: Schema_optionalKey(
      optionalRestJsonMember(DescriptiveBotBuilderSpecification),
    ),
    sampleUtteranceGeneration: Schema_optionalKey(
      optionalRestJsonMember(SampleUtteranceGenerationSpecification),
    ),
  }).annotate({ identifier: "BuildtimeSettings" }),
);

export type BuildtimeSettings = {
  readonly descriptiveBotBuilder?: DescriptiveBotBuilderSpecification;
  readonly sampleUtteranceGeneration?: SampleUtteranceGenerationSpecification;
};

export const CreateSlotTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotTypeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    slotTypeValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SlotTypeValue).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10000),
        ),
      ),
    ),
    valueSelectionSetting: Schema_optionalKey(
      optionalRestJsonMember(SlotValueSelectionSetting),
    ),
    parentSlotTypeSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
    externalSourceSetting: Schema_optionalKey(
      optionalRestJsonMember(ExternalSourceSetting),
    ),
    compositeSlotTypeSetting: Schema_optionalKey(
      optionalRestJsonMember(CompositeSlotTypeSetting),
    ),
  }),
);

export type CreateSlotTypeRequest = {
  readonly slotTypeName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeValues?: ReadonlyArray<SlotTypeValue>;
  readonly valueSelectionSetting?: SlotValueSelectionSetting;
  readonly parentSlotTypeSignature?: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly externalSourceSetting?: ExternalSourceSetting;
  readonly compositeSlotTypeSetting?: CompositeSlotTypeSetting;
};

export const CreateSlotTypeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      slotTypeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      slotTypeName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      slotTypeValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SlotTypeValue).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10000),
          ),
        ),
      ),
      valueSelectionSetting: Schema_optionalKey(
        optionalRestJsonMember(SlotValueSelectionSetting),
      ),
      parentSlotTypeSignature: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      externalSourceSetting: Schema_optionalKey(
        optionalRestJsonMember(ExternalSourceSetting),
      ),
      compositeSlotTypeSetting: Schema_optionalKey(
        optionalRestJsonMember(CompositeSlotTypeSetting),
      ),
    }),
);

export type CreateSlotTypeResponseContent = {
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly slotTypeName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeValues?: ReadonlyArray<SlotTypeValue>;
  readonly valueSelectionSetting?: SlotValueSelectionSetting;
  readonly parentSlotTypeSignature?: typeof Schema_String.Type;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly externalSourceSetting?: ExternalSourceSetting;
  readonly compositeSlotTypeSetting?: CompositeSlotTypeSetting;
};

export const DescribeSlotTypeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      slotTypeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      slotTypeName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      slotTypeValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SlotTypeValue).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10000),
          ),
        ),
      ),
      valueSelectionSetting: Schema_optionalKey(
        optionalRestJsonMember(SlotValueSelectionSetting),
      ),
      parentSlotTypeSignature: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      externalSourceSetting: Schema_optionalKey(
        optionalRestJsonMember(ExternalSourceSetting),
      ),
      compositeSlotTypeSetting: Schema_optionalKey(
        optionalRestJsonMember(CompositeSlotTypeSetting),
      ),
    }),
);

export type DescribeSlotTypeResponseContent = {
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly slotTypeName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeValues?: ReadonlyArray<SlotTypeValue>;
  readonly valueSelectionSetting?: SlotValueSelectionSetting;
  readonly parentSlotTypeSignature?: typeof Schema_String.Type;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly externalSourceSetting?: ExternalSourceSetting;
  readonly compositeSlotTypeSetting?: CompositeSlotTypeSetting;
};

export const UpdateSlotTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotTypeId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    slotTypeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    slotTypeValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SlotTypeValue).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10000),
        ),
      ),
    ),
    valueSelectionSetting: Schema_optionalKey(
      optionalRestJsonMember(SlotValueSelectionSetting),
    ),
    parentSlotTypeSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
    externalSourceSetting: Schema_optionalKey(
      optionalRestJsonMember(ExternalSourceSetting),
    ),
    compositeSlotTypeSetting: Schema_optionalKey(
      optionalRestJsonMember(CompositeSlotTypeSetting),
    ),
  }),
);

export type UpdateSlotTypeRequest = {
  readonly slotTypeId: typeof Schema_String.Type;
  readonly slotTypeName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeValues?: ReadonlyArray<SlotTypeValue>;
  readonly valueSelectionSetting?: SlotValueSelectionSetting;
  readonly parentSlotTypeSignature?: typeof Schema_String.Type;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly externalSourceSetting?: ExternalSourceSetting;
  readonly compositeSlotTypeSetting?: CompositeSlotTypeSetting;
};

export const UpdateSlotTypeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      slotTypeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      slotTypeName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      slotTypeValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SlotTypeValue).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10000),
          ),
        ),
      ),
      valueSelectionSetting: Schema_optionalKey(
        optionalRestJsonMember(SlotValueSelectionSetting),
      ),
      parentSlotTypeSignature: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      externalSourceSetting: Schema_optionalKey(
        optionalRestJsonMember(ExternalSourceSetting),
      ),
      compositeSlotTypeSetting: Schema_optionalKey(
        optionalRestJsonMember(CompositeSlotTypeSetting),
      ),
    }),
);

export type UpdateSlotTypeResponseContent = {
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly slotTypeName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeValues?: ReadonlyArray<SlotTypeValue>;
  readonly valueSelectionSetting?: SlotValueSelectionSetting;
  readonly parentSlotTypeSignature?: typeof Schema_String.Type;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly externalSourceSetting?: ExternalSourceSetting;
  readonly compositeSlotTypeSetting?: CompositeSlotTypeSetting;
};

export const ListAggregatedUtterancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botAliasId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_String,
      aggregationDuration: UtteranceAggregationDuration,
      sortBy: Schema_optionalKey(
        optionalRestJsonMember(AggregatedUtterancesSortBy),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AggregatedUtterancesFilter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAggregatedUtterancesRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly aggregationDuration: UtteranceAggregationDuration;
  readonly sortBy?: AggregatedUtterancesSortBy;
  readonly filters?: ReadonlyArray<AggregatedUtterancesFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAggregatedUtterancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botAliasId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      aggregationDuration: Schema_optionalKey(
        optionalRestJsonMember(UtteranceAggregationDuration),
      ),
      aggregationWindowStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      aggregationWindowEndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      aggregationLastRefreshedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      aggregatedUtterancesSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AggregatedUtterancesSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAggregatedUtterancesResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly aggregationDuration?: UtteranceAggregationDuration;
  readonly aggregationWindowStartTime?: typeof Schema_Number.Type;
  readonly aggregationWindowEndTime?: typeof Schema_Number.Type;
  readonly aggregationLastRefreshedDateTime?: typeof Schema_Number.Type;
  readonly aggregatedUtterancesSummaries?: ReadonlyArray<AggregatedUtterancesSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTestExecutionResultItemsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testExecutionId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      resultFilterBy: TestExecutionResultFilterBy,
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTestExecutionResultItemsRequest = {
  readonly testExecutionId: typeof Schema_String.Type;
  readonly resultFilterBy: TestExecutionResultFilterBy;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ConversationLevelTestResults = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(ConversationLevelTestResultItem),
    }).annotate({ identifier: "ConversationLevelTestResults" }),
);

export type ConversationLevelTestResults = {
  readonly items: ReadonlyArray<ConversationLevelTestResultItem>;
};

export const BotAliasLocaleSettingsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, BotAliasLocaleSettings).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "BotAliasLocaleSettingsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BotAliasLocaleSettingsMap = Readonly<
  Record<typeof Schema_String.Type, BotAliasLocaleSettings>
>;

export const ConversationLogSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    textLogSettings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TextLogSetting).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    audioLogSettings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AudioLogSetting).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "ConversationLogSettings" }),
);

export type ConversationLogSettings = {
  readonly textLogSettings?: ReadonlyArray<TextLogSetting>;
  readonly audioLogSettings?: ReadonlyArray<AudioLogSetting>;
};

export const QnAIntentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataSourceConfiguration),
    ),
    bedrockModelConfiguration: Schema_optionalKey(
      optionalRestJsonMember(BedrockModelSpecification),
    ),
  }).annotate({ identifier: "QnAIntentConfiguration" }),
);

export type QnAIntentConfiguration = {
  readonly dataSourceConfiguration?: DataSourceConfiguration;
  readonly bedrockModelConfiguration?: BedrockModelSpecification;
};

export const TestSetGenerationDataSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      conversationLogsDataSource: Schema_optionalKey(
        optionalRestJsonMember(ConversationLogsDataSource),
      ),
    }).annotate({ identifier: "TestSetGenerationDataSource" }),
);

export type TestSetGenerationDataSource = {
  readonly conversationLogsDataSource?: ConversationLogsDataSource;
};

export const IntentClassificationTestResults = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(IntentClassificationTestResultItem),
    }).annotate({ identifier: "IntentClassificationTestResults" }),
);

export type IntentClassificationTestResults = {
  readonly items: ReadonlyArray<IntentClassificationTestResultItem>;
};

export const IntentLevelSlotResolutionTestResultItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      multiTurnConversation: Schema_Boolean.annotate({ default: false }),
      slotResolutionResults: Schema_Array(SlotResolutionTestResultItem),
    }).annotate({ identifier: "IntentLevelSlotResolutionTestResultItem" }),
  );

export type IntentLevelSlotResolutionTestResultItem = {
  readonly intentName: typeof Schema_String.Type;
  readonly multiTurnConversation: typeof Schema_Boolean.Type;
  readonly slotResolutionResults: ReadonlyArray<SlotResolutionTestResultItem>;
};

export const UtteranceSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAliasId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_7,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_6,
        ),
      ),
    ),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_23)),
    ),
    channel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
      ),
    ),
    mode: Schema_optionalKey(optionalRestJsonMember(AnalyticsModality)),
    conversationStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    conversationEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    utterance: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    utteranceTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    audioVoiceDurationMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    utteranceUnderstood: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    inputType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    outputType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    associatedIntentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    associatedSlotName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    intentState: Schema_optionalKey(optionalRestJsonMember(IntentState)),
    dialogActionType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    botResponseAudioVoiceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    slotsFilledInSession: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    utteranceRequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botResponses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UtteranceBotResponse)),
    ),
  }).annotate({ identifier: "UtteranceSpecification" }),
);

export type UtteranceSpecification = {
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly channel?: typeof Schema_String.Type;
  readonly mode?: AnalyticsModality;
  readonly conversationStartTime?: typeof Schema_Number.Type;
  readonly conversationEndTime?: typeof Schema_Number.Type;
  readonly utterance?: typeof Schema_String.Type;
  readonly utteranceTimestamp?: typeof Schema_Number.Type;
  readonly audioVoiceDurationMillis?: typeof Schema_Number.Type;
  readonly utteranceUnderstood?: typeof Schema_Boolean.Type;
  readonly inputType?: typeof Schema_String.Type;
  readonly outputType?: typeof Schema_String.Type;
  readonly associatedIntentName?: typeof Schema_String.Type;
  readonly associatedSlotName?: typeof Schema_String.Type;
  readonly intentState?: IntentState;
  readonly dialogActionType?: typeof Schema_String.Type;
  readonly botResponseAudioVoiceId?: typeof Schema_String.Type;
  readonly slotsFilledInSession?: typeof Schema_String.Type;
  readonly utteranceRequestId?: typeof Schema_String.Type;
  readonly botResponses?: ReadonlyArray<UtteranceBotResponse>;
};

export const MessageGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Message,
    variations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Message).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "MessageGroup" }),
);

export type MessageGroup = {
  readonly message: Message;
  readonly variations?: ReadonlyArray<Message>;
};

export const S3BucketTranscriptSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3BucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_20,
    ),
    pathFormat: Schema_optionalKey(optionalRestJsonMember(PathFormat)),
    transcriptFormat: TranscriptFormat,
    transcriptFilter: Schema_optionalKey(
      optionalRestJsonMember(TranscriptFilter),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "S3BucketTranscriptSource" }),
);

export type S3BucketTranscriptSource = {
  readonly s3BucketName: typeof Schema_String.Type;
  readonly pathFormat?: PathFormat;
  readonly transcriptFormat: TranscriptFormat;
  readonly transcriptFilter?: TranscriptFilter;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const PromptAttemptsSpecificationMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, PromptAttemptSpecification).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "PromptAttemptsSpecificationMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PromptAttemptsSpecificationMap = Readonly<
  Record<typeof Schema_String.Type, PromptAttemptSpecification>
>;

export const IntentOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    slots: Schema_optionalKey(optionalRestJsonMember(SlotValueOverrideMap)),
  }).annotate({ identifier: "IntentOverride" }),
);

export type IntentOverride = {
  readonly name?: typeof Schema_String.Type;
  readonly slots?: SlotValueOverrideMap;
};

export const UserTurnOutputSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      intent: UserTurnIntentOutput,
      activeContexts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ActiveContext).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
      transcript: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }).annotate({ identifier: "UserTurnOutputSpecification" }),
);

export type UserTurnOutputSpecification = {
  readonly intent: UserTurnIntentOutput;
  readonly activeContexts?: ReadonlyArray<ActiveContext>;
  readonly transcript?: typeof Schema_String.Type;
};

export const SlotHintsIntentMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SlotHintsSlotMap).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "SlotHintsIntentMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SlotHintsIntentMap = Readonly<
  Record<typeof Schema_String.Type, SlotHintsSlotMap>
>;

export const ImportResourceSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botImportSpecification: Schema_optionalKey(
        optionalRestJsonMember(BotImportSpecification),
      ),
      botLocaleImportSpecification: Schema_optionalKey(
        optionalRestJsonMember(BotLocaleImportSpecification),
      ),
      customVocabularyImportSpecification: Schema_optionalKey(
        optionalRestJsonMember(CustomVocabularyImportSpecification),
      ),
      testSetImportResourceSpecification: Schema_optionalKey(
        optionalRestJsonMember(TestSetImportResourceSpecification),
      ),
    }).annotate({ identifier: "ImportResourceSpecification" }),
);

export type ImportResourceSpecification = {
  readonly botImportSpecification?: BotImportSpecification;
  readonly botLocaleImportSpecification?: BotLocaleImportSpecification;
  readonly customVocabularyImportSpecification?: CustomVocabularyImportSpecification;
  readonly testSetImportResourceSpecification?: TestSetImportResourceSpecification;
};

export const GenerativeAISettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runtimeSettings: Schema_optionalKey(
      optionalRestJsonMember(RuntimeSettings),
    ),
    buildtimeSettings: Schema_optionalKey(
      optionalRestJsonMember(BuildtimeSettings),
    ),
  }).annotate({ identifier: "GenerativeAISettings" }),
);

export type GenerativeAISettings = {
  readonly runtimeSettings?: RuntimeSettings;
  readonly buildtimeSettings?: BuildtimeSettings;
};

export const CreateBotAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAliasName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_6,
        ),
      ),
    ),
    botAliasLocaleSettings: Schema_optionalKey(
      optionalRestJsonMember(BotAliasLocaleSettingsMap),
    ),
    conversationLogSettings: Schema_optionalKey(
      optionalRestJsonMember(ConversationLogSettings),
    ),
    sentimentAnalysisSettings: Schema_optionalKey(
      optionalRestJsonMember(SentimentAnalysisSettings),
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateBotAliasRequest = {
  readonly botAliasName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly botAliasLocaleSettings?: BotAliasLocaleSettingsMap;
  readonly conversationLogSettings?: ConversationLogSettings;
  readonly sentimentAnalysisSettings?: SentimentAnalysisSettings;
  readonly botId: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateBotAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botAliasId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      botAliasName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
      botAliasLocaleSettings: Schema_optionalKey(
        optionalRestJsonMember(BotAliasLocaleSettingsMap),
      ),
      conversationLogSettings: Schema_optionalKey(
        optionalRestJsonMember(ConversationLogSettings),
      ),
      sentimentAnalysisSettings: Schema_optionalKey(
        optionalRestJsonMember(SentimentAnalysisSettings),
      ),
      botAliasStatus: Schema_optionalKey(
        optionalRestJsonMember(BotAliasStatus),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateBotAliasResponseContent = {
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botAliasName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly botAliasLocaleSettings?: BotAliasLocaleSettingsMap;
  readonly conversationLogSettings?: ConversationLogSettings;
  readonly sentimentAnalysisSettings?: SentimentAnalysisSettings;
  readonly botAliasStatus?: BotAliasStatus;
  readonly botId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly tags?: TagMap;
};

export const DescribeBotAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botAliasId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      botAliasName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      botAliasLocaleSettings: Schema_optionalKey(
        optionalRestJsonMember(BotAliasLocaleSettingsMap),
      ),
      conversationLogSettings: Schema_optionalKey(
        optionalRestJsonMember(ConversationLogSettings),
      ),
      sentimentAnalysisSettings: Schema_optionalKey(
        optionalRestJsonMember(SentimentAnalysisSettings),
      ),
      botAliasHistoryEvents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotAliasHistoryEvent)),
      ),
      botAliasStatus: Schema_optionalKey(
        optionalRestJsonMember(BotAliasStatus),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      parentBotNetworks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParentBotNetwork).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(30),
          ),
        ),
      ),
    }),
);

export type DescribeBotAliasResponseContent = {
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botAliasName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly botAliasLocaleSettings?: BotAliasLocaleSettingsMap;
  readonly conversationLogSettings?: ConversationLogSettings;
  readonly sentimentAnalysisSettings?: SentimentAnalysisSettings;
  readonly botAliasHistoryEvents?: ReadonlyArray<BotAliasHistoryEvent>;
  readonly botAliasStatus?: BotAliasStatus;
  readonly botId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly parentBotNetworks?: ReadonlyArray<ParentBotNetwork>;
};

export const UpdateBotAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botAliasId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern_7,
    ),
    botAliasName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    botAliasLocaleSettings: Schema_optionalKey(
      optionalRestJsonMember(BotAliasLocaleSettingsMap),
    ),
    conversationLogSettings: Schema_optionalKey(
      optionalRestJsonMember(ConversationLogSettings),
    ),
    sentimentAnalysisSettings: Schema_optionalKey(
      optionalRestJsonMember(SentimentAnalysisSettings),
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
  }),
);

export type UpdateBotAliasRequest = {
  readonly botAliasId: typeof Schema_String.Type;
  readonly botAliasName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly botAliasLocaleSettings?: BotAliasLocaleSettingsMap;
  readonly conversationLogSettings?: ConversationLogSettings;
  readonly sentimentAnalysisSettings?: SentimentAnalysisSettings;
  readonly botId: typeof Schema_String.Type;
};

export const UpdateBotAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botAliasId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      botAliasName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      botAliasLocaleSettings: Schema_optionalKey(
        optionalRestJsonMember(BotAliasLocaleSettingsMap),
      ),
      conversationLogSettings: Schema_optionalKey(
        optionalRestJsonMember(ConversationLogSettings),
      ),
      sentimentAnalysisSettings: Schema_optionalKey(
        optionalRestJsonMember(SentimentAnalysisSettings),
      ),
      botAliasStatus: Schema_optionalKey(
        optionalRestJsonMember(BotAliasStatus),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type UpdateBotAliasResponseContent = {
  readonly botAliasId?: typeof Schema_String.Type;
  readonly botAliasName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly botAliasLocaleSettings?: BotAliasLocaleSettingsMap;
  readonly conversationLogSettings?: ConversationLogSettings;
  readonly sentimentAnalysisSettings?: SentimentAnalysisSettings;
  readonly botAliasStatus?: BotAliasStatus;
  readonly botId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const DescribeTestSetGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testSetGenerationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      testSetGenerationStatus: Schema_optionalKey(
        optionalRestJsonMember(TestSetGenerationStatus),
      ),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      testSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      testSetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      storageLocation: Schema_optionalKey(
        optionalRestJsonMember(TestSetStorageLocation),
      ),
      generationDataSource: Schema_optionalKey(
        optionalRestJsonMember(TestSetGenerationDataSource),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeTestSetGenerationResponseContent = {
  readonly testSetGenerationId?: typeof Schema_String.Type;
  readonly testSetGenerationStatus?: TestSetGenerationStatus;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly testSetId?: typeof Schema_String.Type;
  readonly testSetName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly storageLocation?: TestSetStorageLocation;
  readonly generationDataSource?: TestSetGenerationDataSource;
  readonly roleArn?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const StartTestSetGenerationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      testSetName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      storageLocation: TestSetStorageLocation,
      generationDataSource: TestSetGenerationDataSource,
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      testSetTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type StartTestSetGenerationRequest = {
  readonly testSetName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly storageLocation: TestSetStorageLocation;
  readonly generationDataSource: TestSetGenerationDataSource;
  readonly roleArn: typeof Schema_String.Type;
  readonly testSetTags?: TagMap;
};

export const StartTestSetGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testSetGenerationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      testSetGenerationStatus: Schema_optionalKey(
        optionalRestJsonMember(TestSetGenerationStatus),
      ),
      testSetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      storageLocation: Schema_optionalKey(
        optionalRestJsonMember(TestSetStorageLocation),
      ),
      generationDataSource: Schema_optionalKey(
        optionalRestJsonMember(TestSetGenerationDataSource),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      testSetTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type StartTestSetGenerationResponseContent = {
  readonly testSetGenerationId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly testSetGenerationStatus?: TestSetGenerationStatus;
  readonly testSetName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly storageLocation?: TestSetStorageLocation;
  readonly generationDataSource?: TestSetGenerationDataSource;
  readonly roleArn?: typeof Schema_String.Type;
  readonly testSetTags?: TagMap;
};

export const IntentLevelSlotResolutionTestResults =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(IntentLevelSlotResolutionTestResultItem),
    }).annotate({ identifier: "IntentLevelSlotResolutionTestResults" }),
  );

export type IntentLevelSlotResolutionTestResults = {
  readonly items: ReadonlyArray<IntentLevelSlotResolutionTestResultItem>;
};

export const ListUtteranceAnalyticsDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      utterances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UtteranceSpecification)),
      ),
    }),
  );

export type ListUtteranceAnalyticsDataResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly utterances?: ReadonlyArray<UtteranceSpecification>;
};

export const ResponseSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messageGroups: Schema_Array(MessageGroup).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    allowInterrupt: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ResponseSpecification" }),
);

export type ResponseSpecification = {
  readonly messageGroups: ReadonlyArray<MessageGroup>;
  readonly allowInterrupt?: typeof Schema_Boolean.Type;
};

export const FulfillmentStartResponseSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      delayInSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
      messageGroups: Schema_Array(MessageGroup).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      allowInterrupt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "FulfillmentStartResponseSpecification" }),
  );

export type FulfillmentStartResponseSpecification = {
  readonly delayInSeconds: typeof Schema_Number.Type;
  readonly messageGroups: ReadonlyArray<MessageGroup>;
  readonly allowInterrupt?: typeof Schema_Boolean.Type;
};

export const FulfillmentUpdateResponseSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      frequencyInSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
      messageGroups: Schema_Array(MessageGroup).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      allowInterrupt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "FulfillmentUpdateResponseSpecification" }),
  );

export type FulfillmentUpdateResponseSpecification = {
  readonly frequencyInSeconds: typeof Schema_Number.Type;
  readonly messageGroups: ReadonlyArray<MessageGroup>;
  readonly allowInterrupt?: typeof Schema_Boolean.Type;
};

export const StillWaitingResponseSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      messageGroups: Schema_Array(MessageGroup).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      frequencyInSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
      timeoutInSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
      allowInterrupt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "StillWaitingResponseSpecification" }),
  );

export type StillWaitingResponseSpecification = {
  readonly messageGroups: ReadonlyArray<MessageGroup>;
  readonly frequencyInSeconds: typeof Schema_Number.Type;
  readonly timeoutInSeconds: typeof Schema_Number.Type;
  readonly allowInterrupt?: typeof Schema_Boolean.Type;
};

export const TranscriptSourceSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3BucketTranscriptSource: Schema_optionalKey(
      optionalRestJsonMember(S3BucketTranscriptSource),
    ),
  }).annotate({ identifier: "TranscriptSourceSetting" }),
);

export type TranscriptSourceSetting = {
  readonly s3BucketTranscriptSource?: S3BucketTranscriptSource;
};

export const PromptSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messageGroups: Schema_Array(MessageGroup).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    maxRetries: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
    allowInterrupt: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    messageSelectionStrategy: Schema_optionalKey(
      optionalRestJsonMember(MessageSelectionStrategy),
    ),
    promptAttemptsSpecification: Schema_optionalKey(
      optionalRestJsonMember(PromptAttemptsSpecificationMap),
    ),
  }).annotate({ identifier: "PromptSpecification" }),
);

export type PromptSpecification = {
  readonly messageGroups: ReadonlyArray<MessageGroup>;
  readonly maxRetries: typeof Schema_Number.Type;
  readonly allowInterrupt?: typeof Schema_Boolean.Type;
  readonly messageSelectionStrategy?: MessageSelectionStrategy;
  readonly promptAttemptsSpecification?: PromptAttemptsSpecificationMap;
};

export const DialogState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dialogAction: Schema_optionalKey(optionalRestJsonMember(DialogAction)),
    intent: Schema_optionalKey(optionalRestJsonMember(IntentOverride)),
    sessionAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
  }).annotate({ identifier: "DialogState" }),
);

export type DialogState = {
  readonly dialogAction?: DialogAction;
  readonly intent?: IntentOverride;
  readonly sessionAttributes?: StringMap;
};

export const RuntimeHints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotHints: Schema_optionalKey(optionalRestJsonMember(SlotHintsIntentMap)),
  }).annotate({ identifier: "RuntimeHints" }),
);

export type RuntimeHints = {
  readonly slotHints?: SlotHintsIntentMap;
};

export const DescribeImportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      importId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      resourceSpecification: Schema_optionalKey(
        optionalRestJsonMember(ImportResourceSpecification),
      ),
      importedResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(10),
            schemaPattern_13,
          ),
        ),
      ),
      importedResourceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      mergeStrategy: Schema_optionalKey(optionalRestJsonMember(MergeStrategy)),
      importStatus: Schema_optionalKey(optionalRestJsonMember(ImportStatus)),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeImportResponseContent = {
  readonly importId?: typeof Schema_String.Type;
  readonly resourceSpecification?: ImportResourceSpecification;
  readonly importedResourceId?: typeof Schema_String.Type;
  readonly importedResourceName?: typeof Schema_String.Type;
  readonly mergeStrategy?: MergeStrategy;
  readonly importStatus?: ImportStatus;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const StartImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    resourceSpecification: ImportResourceSpecification,
    mergeStrategy: MergeStrategy,
    filePassword: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type StartImportRequest = {
  readonly importId: typeof Schema_String.Type;
  readonly resourceSpecification: ImportResourceSpecification;
  readonly mergeStrategy: MergeStrategy;
  readonly filePassword?: typeof Schema_String.Type;
};

export const StartImportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    resourceSpecification: Schema_optionalKey(
      optionalRestJsonMember(ImportResourceSpecification),
    ),
    mergeStrategy: Schema_optionalKey(optionalRestJsonMember(MergeStrategy)),
    importStatus: Schema_optionalKey(optionalRestJsonMember(ImportStatus)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type StartImportResponseContent = {
  readonly importId?: typeof Schema_String.Type;
  readonly resourceSpecification?: ImportResourceSpecification;
  readonly mergeStrategy?: MergeStrategy;
  readonly importStatus?: ImportStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
};

export const CreateBotLocaleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    nluIntentConfidenceThreshold: Schema_Number.annotate({
      format: "double",
    }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    voiceSettings: Schema_optionalKey(optionalRestJsonMember(VoiceSettings)),
    unifiedSpeechSettings: Schema_optionalKey(
      optionalRestJsonMember(UnifiedSpeechSettings),
    ),
    audioFillerSettings: Schema_optionalKey(
      optionalRestJsonMember(AudioFillerSettings),
    ),
    speechRecognitionSettings: Schema_optionalKey(
      optionalRestJsonMember(SpeechRecognitionSettings),
    ),
    generativeAISettings: Schema_optionalKey(
      optionalRestJsonMember(GenerativeAISettings),
    ),
    speechDetectionSensitivity: Schema_optionalKey(
      optionalRestJsonMember(SpeechDetectionSensitivity),
    ),
    speakerDiarizationSettings: Schema_optionalKey(
      optionalRestJsonMember(SpeakerDiarizationSettings),
    ),
  }),
);

export type CreateBotLocaleRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly nluIntentConfidenceThreshold: typeof Schema_Number.Type;
  readonly voiceSettings?: VoiceSettings;
  readonly unifiedSpeechSettings?: UnifiedSpeechSettings;
  readonly audioFillerSettings?: AudioFillerSettings;
  readonly speechRecognitionSettings?: SpeechRecognitionSettings;
  readonly generativeAISettings?: GenerativeAISettings;
  readonly speechDetectionSensitivity?: SpeechDetectionSensitivity;
  readonly speakerDiarizationSettings?: SpeakerDiarizationSettings;
};

export const CreateBotLocaleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      nluIntentConfidenceThreshold: Schema_optionalKey(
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
      voiceSettings: Schema_optionalKey(optionalRestJsonMember(VoiceSettings)),
      unifiedSpeechSettings: Schema_optionalKey(
        optionalRestJsonMember(UnifiedSpeechSettings),
      ),
      audioFillerSettings: Schema_optionalKey(
        optionalRestJsonMember(AudioFillerSettings),
      ),
      speechRecognitionSettings: Schema_optionalKey(
        optionalRestJsonMember(SpeechRecognitionSettings),
      ),
      botLocaleStatus: Schema_optionalKey(
        optionalRestJsonMember(BotLocaleStatus),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      generativeAISettings: Schema_optionalKey(
        optionalRestJsonMember(GenerativeAISettings),
      ),
      speechDetectionSensitivity: Schema_optionalKey(
        optionalRestJsonMember(SpeechDetectionSensitivity),
      ),
      speakerDiarizationSettings: Schema_optionalKey(
        optionalRestJsonMember(SpeakerDiarizationSettings),
      ),
    }),
);

export type CreateBotLocaleResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeName?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly nluIntentConfidenceThreshold?: typeof Schema_Number.Type;
  readonly voiceSettings?: VoiceSettings;
  readonly unifiedSpeechSettings?: UnifiedSpeechSettings;
  readonly audioFillerSettings?: AudioFillerSettings;
  readonly speechRecognitionSettings?: SpeechRecognitionSettings;
  readonly botLocaleStatus?: BotLocaleStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly generativeAISettings?: GenerativeAISettings;
  readonly speechDetectionSensitivity?: SpeechDetectionSensitivity;
  readonly speakerDiarizationSettings?: SpeakerDiarizationSettings;
};

export const DescribeBotLocaleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      localeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      nluIntentConfidenceThreshold: Schema_optionalKey(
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
      voiceSettings: Schema_optionalKey(optionalRestJsonMember(VoiceSettings)),
      unifiedSpeechSettings: Schema_optionalKey(
        optionalRestJsonMember(UnifiedSpeechSettings),
      ),
      audioFillerSettings: Schema_optionalKey(
        optionalRestJsonMember(AudioFillerSettings),
      ),
      speechRecognitionSettings: Schema_optionalKey(
        optionalRestJsonMember(SpeechRecognitionSettings),
      ),
      intentsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      slotTypesCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      botLocaleStatus: Schema_optionalKey(
        optionalRestJsonMember(BotLocaleStatus),
      ),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastBuildSubmittedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      botLocaleHistoryEvents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotLocaleHistoryEvent)),
      ),
      recommendedActions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      generativeAISettings: Schema_optionalKey(
        optionalRestJsonMember(GenerativeAISettings),
      ),
      speechDetectionSensitivity: Schema_optionalKey(
        optionalRestJsonMember(SpeechDetectionSensitivity),
      ),
      speakerDiarizationSettings: Schema_optionalKey(
        optionalRestJsonMember(SpeakerDiarizationSettings),
      ),
    }),
  );

export type DescribeBotLocaleResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly localeName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly nluIntentConfidenceThreshold?: typeof Schema_Number.Type;
  readonly voiceSettings?: VoiceSettings;
  readonly unifiedSpeechSettings?: UnifiedSpeechSettings;
  readonly audioFillerSettings?: AudioFillerSettings;
  readonly speechRecognitionSettings?: SpeechRecognitionSettings;
  readonly intentsCount?: typeof Schema_Number.Type;
  readonly slotTypesCount?: typeof Schema_Number.Type;
  readonly botLocaleStatus?: BotLocaleStatus;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly lastBuildSubmittedDateTime?: typeof Schema_Number.Type;
  readonly botLocaleHistoryEvents?: ReadonlyArray<BotLocaleHistoryEvent>;
  readonly recommendedActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly generativeAISettings?: GenerativeAISettings;
  readonly speechDetectionSensitivity?: SpeechDetectionSensitivity;
  readonly speakerDiarizationSettings?: SpeakerDiarizationSettings;
};

export const UpdateBotLocaleRequest = CreateBotLocaleRequest;

export type UpdateBotLocaleRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly nluIntentConfidenceThreshold: typeof Schema_Number.Type;
  readonly voiceSettings?: VoiceSettings;
  readonly unifiedSpeechSettings?: UnifiedSpeechSettings;
  readonly audioFillerSettings?: AudioFillerSettings;
  readonly speechRecognitionSettings?: SpeechRecognitionSettings;
  readonly generativeAISettings?: GenerativeAISettings;
  readonly speechDetectionSensitivity?: SpeechDetectionSensitivity;
  readonly speakerDiarizationSettings?: SpeakerDiarizationSettings;
};

export const UpdateBotLocaleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      localeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      nluIntentConfidenceThreshold: Schema_optionalKey(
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
      voiceSettings: Schema_optionalKey(optionalRestJsonMember(VoiceSettings)),
      unifiedSpeechSettings: Schema_optionalKey(
        optionalRestJsonMember(UnifiedSpeechSettings),
      ),
      audioFillerSettings: Schema_optionalKey(
        optionalRestJsonMember(AudioFillerSettings),
      ),
      speechRecognitionSettings: Schema_optionalKey(
        optionalRestJsonMember(SpeechRecognitionSettings),
      ),
      botLocaleStatus: Schema_optionalKey(
        optionalRestJsonMember(BotLocaleStatus),
      ),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      recommendedActions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      generativeAISettings: Schema_optionalKey(
        optionalRestJsonMember(GenerativeAISettings),
      ),
      speechDetectionSensitivity: Schema_optionalKey(
        optionalRestJsonMember(SpeechDetectionSensitivity),
      ),
      speakerDiarizationSettings: Schema_optionalKey(
        optionalRestJsonMember(SpeakerDiarizationSettings),
      ),
    }),
);

export type UpdateBotLocaleResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly localeName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly nluIntentConfidenceThreshold?: typeof Schema_Number.Type;
  readonly voiceSettings?: VoiceSettings;
  readonly unifiedSpeechSettings?: UnifiedSpeechSettings;
  readonly audioFillerSettings?: AudioFillerSettings;
  readonly speechRecognitionSettings?: SpeechRecognitionSettings;
  readonly botLocaleStatus?: BotLocaleStatus;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly recommendedActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly generativeAISettings?: GenerativeAISettings;
  readonly speechDetectionSensitivity?: SpeechDetectionSensitivity;
  readonly speakerDiarizationSettings?: SpeakerDiarizationSettings;
};

export const FulfillmentUpdatesSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      active: Schema_Boolean,
      startResponse: Schema_optionalKey(
        optionalRestJsonMember(FulfillmentStartResponseSpecification),
      ),
      updateResponse: Schema_optionalKey(
        optionalRestJsonMember(FulfillmentUpdateResponseSpecification),
      ),
      timeoutInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
    }).annotate({ identifier: "FulfillmentUpdatesSpecification" }),
);

export type FulfillmentUpdatesSpecification = {
  readonly active: typeof Schema_Boolean.Type;
  readonly startResponse?: FulfillmentStartResponseSpecification;
  readonly updateResponse?: FulfillmentUpdateResponseSpecification;
  readonly timeoutInSeconds?: typeof Schema_Number.Type;
};

export const WaitAndContinueSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      waitingResponse: Schema_optionalKey(
        optionalRestJsonMember(ResponseSpecification),
      ),
      continueResponse: Schema_optionalKey(
        optionalRestJsonMember(ResponseSpecification),
      ),
      stillWaitingResponse: Schema_optionalKey(
        optionalRestJsonMember(StillWaitingResponseSpecification),
      ),
      active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "WaitAndContinueSpecification" }),
);

export type WaitAndContinueSpecification = {
  readonly waitingResponse?: ResponseSpecification;
  readonly continueResponse?: ResponseSpecification;
  readonly stillWaitingResponse?: StillWaitingResponseSpecification;
  readonly active?: typeof Schema_Boolean.Type;
};

export const DescribeBotRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botRecommendationStatus: Schema_optionalKey(
        optionalRestJsonMember(BotRecommendationStatus),
      ),
      botRecommendationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      failureReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      transcriptSourceSetting: Schema_optionalKey(
        optionalRestJsonMember(TranscriptSourceSetting),
      ),
      encryptionSetting: Schema_optionalKey(
        optionalRestJsonMember(EncryptionSetting),
      ),
      botRecommendationResults: Schema_optionalKey(
        optionalRestJsonMember(BotRecommendationResults),
      ),
    }),
  );

export type DescribeBotRecommendationResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botRecommendationStatus?: BotRecommendationStatus;
  readonly botRecommendationId?: typeof Schema_String.Type;
  readonly failureReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly transcriptSourceSetting?: TranscriptSourceSetting;
  readonly encryptionSetting?: EncryptionSetting;
  readonly botRecommendationResults?: BotRecommendationResults;
};

export const StartBotRecommendationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern,
      ),
      botVersion: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(5),
        schemaPattern_3,
      ),
      localeId: Schema_String,
      transcriptSourceSetting: TranscriptSourceSetting,
      encryptionSetting: Schema_optionalKey(
        optionalRestJsonMember(EncryptionSetting),
      ),
    }),
);

export type StartBotRecommendationRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly transcriptSourceSetting: TranscriptSourceSetting;
  readonly encryptionSetting?: EncryptionSetting;
};

export const StartBotRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botRecommendationStatus: Schema_optionalKey(
        optionalRestJsonMember(BotRecommendationStatus),
      ),
      botRecommendationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      transcriptSourceSetting: Schema_optionalKey(
        optionalRestJsonMember(TranscriptSourceSetting),
      ),
      encryptionSetting: Schema_optionalKey(
        optionalRestJsonMember(EncryptionSetting),
      ),
    }),
  );

export type StartBotRecommendationResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botRecommendationStatus?: BotRecommendationStatus;
  readonly botRecommendationId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly transcriptSourceSetting?: TranscriptSourceSetting;
  readonly encryptionSetting?: EncryptionSetting;
};

export const UpdateBotRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botRecommendationStatus: Schema_optionalKey(
        optionalRestJsonMember(BotRecommendationStatus),
      ),
      botRecommendationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      transcriptSourceSetting: Schema_optionalKey(
        optionalRestJsonMember(TranscriptSourceSetting),
      ),
      encryptionSetting: Schema_optionalKey(
        optionalRestJsonMember(EncryptionSetting),
      ),
    }),
  );

export type UpdateBotRecommendationResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly botRecommendationStatus?: BotRecommendationStatus;
  readonly botRecommendationId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly transcriptSourceSetting?: TranscriptSourceSetting;
  readonly encryptionSetting?: EncryptionSetting;
};

export const SlotSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    slotName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    slotConstraint: Schema_optionalKey(optionalRestJsonMember(SlotConstraint)),
    slotTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_9,
        ),
      ),
    ),
    valueElicitationPromptSpecification: Schema_optionalKey(
      optionalRestJsonMember(PromptSpecification),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SlotSummary" }),
);

export type SlotSummary = {
  readonly slotId?: typeof Schema_String.Type;
  readonly slotName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotConstraint?: SlotConstraint;
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly valueElicitationPromptSpecification?: PromptSpecification;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
};

export const ConditionalBranch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    condition: Condition,
    nextStep: DialogState,
    response: Schema_optionalKey(optionalRestJsonMember(ResponseSpecification)),
  }).annotate({ identifier: "ConditionalBranch" }),
);

export type ConditionalBranch = {
  readonly name: typeof Schema_String.Type;
  readonly condition: Condition;
  readonly nextStep: DialogState;
  readonly response?: ResponseSpecification;
};

export const DefaultConditionalBranch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
    response: Schema_optionalKey(optionalRestJsonMember(ResponseSpecification)),
  }).annotate({ identifier: "DefaultConditionalBranch" }),
);

export type DefaultConditionalBranch = {
  readonly nextStep?: DialogState;
  readonly response?: ResponseSpecification;
};

export const InputSessionStateSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
      activeContexts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ActiveContext).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
      runtimeHints: Schema_optionalKey(optionalRestJsonMember(RuntimeHints)),
    }).annotate({ identifier: "InputSessionStateSpecification" }),
);

export type InputSessionStateSpecification = {
  readonly sessionAttributes?: StringMap;
  readonly activeContexts?: ReadonlyArray<ActiveContext>;
  readonly runtimeHints?: RuntimeHints;
};

export const SubSlotValueElicitationSetting = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      defaultValueSpecification: Schema_optionalKey(
        optionalRestJsonMember(SlotDefaultValueSpecification),
      ),
      promptSpecification: PromptSpecification,
      sampleUtterances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SampleUtterance)),
      ),
      waitAndContinueSpecification: Schema_optionalKey(
        optionalRestJsonMember(WaitAndContinueSpecification),
      ),
    }).annotate({ identifier: "SubSlotValueElicitationSetting" }),
);

export type SubSlotValueElicitationSetting = {
  readonly defaultValueSpecification?: SlotDefaultValueSpecification;
  readonly promptSpecification: PromptSpecification;
  readonly sampleUtterances?: ReadonlyArray<SampleUtterance>;
  readonly waitAndContinueSpecification?: WaitAndContinueSpecification;
};

export const ListSlotsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_2,
        ),
      ),
    ),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    intentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    slotSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SlotSummary)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSlotsResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly intentId?: typeof Schema_String.Type;
  readonly slotSummaries?: ReadonlyArray<SlotSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ConditionalSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    active: Schema_Boolean,
    conditionalBranches: Schema_Array(ConditionalBranch).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4),
    ),
    defaultBranch: DefaultConditionalBranch,
  }).annotate({ identifier: "ConditionalSpecification" }),
);

export type ConditionalSpecification = {
  readonly active: typeof Schema_Boolean.Type;
  readonly conditionalBranches: ReadonlyArray<ConditionalBranch>;
  readonly defaultBranch: DefaultConditionalBranch;
};

export const UserTurnInputSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    utteranceInput: UtteranceInputSpecification,
    requestAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    sessionState: Schema_optionalKey(
      optionalRestJsonMember(InputSessionStateSpecification),
    ),
  }).annotate({ identifier: "UserTurnInputSpecification" }),
);

export type UserTurnInputSpecification = {
  readonly utteranceInput: UtteranceInputSpecification;
  readonly requestAttributes?: StringMap;
  readonly sessionState?: InputSessionStateSpecification;
};

export const Specifications = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotTypeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(25),
      schemaPattern_9,
    ),
    valueElicitationSetting: SubSlotValueElicitationSetting,
  }).annotate({ identifier: "Specifications" }),
);

export type Specifications = {
  readonly slotTypeId: typeof Schema_String.Type;
  readonly valueElicitationSetting: SubSlotValueElicitationSetting;
};

export const IntentClosingSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    closingResponse: Schema_optionalKey(
      optionalRestJsonMember(ResponseSpecification),
    ),
    active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    nextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
    conditional: Schema_optionalKey(
      optionalRestJsonMember(ConditionalSpecification),
    ),
  }).annotate({ identifier: "IntentClosingSetting" }),
);

export type IntentClosingSetting = {
  readonly closingResponse?: ResponseSpecification;
  readonly active?: typeof Schema_Boolean.Type;
  readonly nextStep?: DialogState;
  readonly conditional?: ConditionalSpecification;
};

export const PostFulfillmentStatusSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      successResponse: Schema_optionalKey(
        optionalRestJsonMember(ResponseSpecification),
      ),
      failureResponse: Schema_optionalKey(
        optionalRestJsonMember(ResponseSpecification),
      ),
      timeoutResponse: Schema_optionalKey(
        optionalRestJsonMember(ResponseSpecification),
      ),
      successNextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
      successConditional: Schema_optionalKey(
        optionalRestJsonMember(ConditionalSpecification),
      ),
      failureNextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
      failureConditional: Schema_optionalKey(
        optionalRestJsonMember(ConditionalSpecification),
      ),
      timeoutNextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
      timeoutConditional: Schema_optionalKey(
        optionalRestJsonMember(ConditionalSpecification),
      ),
    }).annotate({ identifier: "PostFulfillmentStatusSpecification" }),
  );

export type PostFulfillmentStatusSpecification = {
  readonly successResponse?: ResponseSpecification;
  readonly failureResponse?: ResponseSpecification;
  readonly timeoutResponse?: ResponseSpecification;
  readonly successNextStep?: DialogState;
  readonly successConditional?: ConditionalSpecification;
  readonly failureNextStep?: DialogState;
  readonly failureConditional?: ConditionalSpecification;
  readonly timeoutNextStep?: DialogState;
  readonly timeoutConditional?: ConditionalSpecification;
};

export const PostDialogCodeHookInvocationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      successResponse: Schema_optionalKey(
        optionalRestJsonMember(ResponseSpecification),
      ),
      successNextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
      successConditional: Schema_optionalKey(
        optionalRestJsonMember(ConditionalSpecification),
      ),
      failureResponse: Schema_optionalKey(
        optionalRestJsonMember(ResponseSpecification),
      ),
      failureNextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
      failureConditional: Schema_optionalKey(
        optionalRestJsonMember(ConditionalSpecification),
      ),
      timeoutResponse: Schema_optionalKey(
        optionalRestJsonMember(ResponseSpecification),
      ),
      timeoutNextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
      timeoutConditional: Schema_optionalKey(
        optionalRestJsonMember(ConditionalSpecification),
      ),
    }).annotate({ identifier: "PostDialogCodeHookInvocationSpecification" }),
  );

export type PostDialogCodeHookInvocationSpecification = {
  readonly successResponse?: ResponseSpecification;
  readonly successNextStep?: DialogState;
  readonly successConditional?: ConditionalSpecification;
  readonly failureResponse?: ResponseSpecification;
  readonly failureNextStep?: DialogState;
  readonly failureConditional?: ConditionalSpecification;
  readonly timeoutResponse?: ResponseSpecification;
  readonly timeoutNextStep?: DialogState;
  readonly timeoutConditional?: ConditionalSpecification;
};

export const UserTurnSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    input: UserTurnInputSpecification,
    expected: UserTurnOutputSpecification,
  }).annotate({ identifier: "UserTurnSpecification" }),
);

export type UserTurnSpecification = {
  readonly input: UserTurnInputSpecification;
  readonly expected: UserTurnOutputSpecification;
};

export const UserTurnResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    input: UserTurnInputSpecification,
    expectedOutput: UserTurnOutputSpecification,
    actualOutput: Schema_optionalKey(
      optionalRestJsonMember(UserTurnOutputSpecification),
    ),
    errorDetails: Schema_optionalKey(
      optionalRestJsonMember(ExecutionErrorDetails),
    ),
    endToEndResult: Schema_optionalKey(
      optionalRestJsonMember(TestResultMatchStatus),
    ),
    intentMatchResult: Schema_optionalKey(
      optionalRestJsonMember(TestResultMatchStatus),
    ),
    slotMatchResult: Schema_optionalKey(
      optionalRestJsonMember(TestResultMatchStatus),
    ),
    speechTranscriptionResult: Schema_optionalKey(
      optionalRestJsonMember(TestResultMatchStatus),
    ),
    conversationLevelResult: Schema_optionalKey(
      optionalRestJsonMember(ConversationLevelResultDetail),
    ),
  }).annotate({ identifier: "UserTurnResult" }),
);

export type UserTurnResult = {
  readonly input: UserTurnInputSpecification;
  readonly expectedOutput: UserTurnOutputSpecification;
  readonly actualOutput?: UserTurnOutputSpecification;
  readonly errorDetails?: ExecutionErrorDetails;
  readonly endToEndResult?: TestResultMatchStatus;
  readonly intentMatchResult?: TestResultMatchStatus;
  readonly slotMatchResult?: TestResultMatchStatus;
  readonly speechTranscriptionResult?: TestResultMatchStatus;
  readonly conversationLevelResult?: ConversationLevelResultDetail;
};

export const SubSlotSpecificationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Specifications).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(6).annotate({
      expected: "a value with at most 6 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "SubSlotSpecificationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SubSlotSpecificationMap = Readonly<
  Record<typeof Schema_String.Type, Specifications>
>;

export const FulfillmentCodeHookSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_Boolean.annotate({ default: false }),
      postFulfillmentStatusSpecification: Schema_optionalKey(
        optionalRestJsonMember(PostFulfillmentStatusSpecification),
      ),
      fulfillmentUpdatesSpecification: Schema_optionalKey(
        optionalRestJsonMember(FulfillmentUpdatesSpecification),
      ),
      active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "FulfillmentCodeHookSettings" }),
);

export type FulfillmentCodeHookSettings = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly postFulfillmentStatusSpecification?: PostFulfillmentStatusSpecification;
  readonly fulfillmentUpdatesSpecification?: FulfillmentUpdatesSpecification;
  readonly active?: typeof Schema_Boolean.Type;
};

export const DialogCodeHookInvocationSetting = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enableCodeHookInvocation: Schema_Boolean,
      active: Schema_Boolean,
      invocationLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      postCodeHookSpecification: PostDialogCodeHookInvocationSpecification,
    }).annotate({ identifier: "DialogCodeHookInvocationSetting" }),
);

export type DialogCodeHookInvocationSetting = {
  readonly enableCodeHookInvocation: typeof Schema_Boolean.Type;
  readonly active: typeof Schema_Boolean.Type;
  readonly invocationLabel?: typeof Schema_String.Type;
  readonly postCodeHookSpecification: PostDialogCodeHookInvocationSpecification;
};

export const TurnSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentTurn: Schema_optionalKey(
      optionalRestJsonMember(AgentTurnSpecification),
    ),
    userTurn: Schema_optionalKey(optionalRestJsonMember(UserTurnSpecification)),
  }).annotate({ identifier: "TurnSpecification" }),
);

export type TurnSpecification = {
  readonly agentTurn?: AgentTurnSpecification;
  readonly userTurn?: UserTurnSpecification;
};

export const TestSetTurnResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agent: Schema_optionalKey(optionalRestJsonMember(AgentTurnResult)),
    user: Schema_optionalKey(optionalRestJsonMember(UserTurnResult)),
  }).annotate({ identifier: "TestSetTurnResult" }),
);

export type TestSetTurnResult = {
  readonly agent?: AgentTurnResult;
  readonly user?: UserTurnResult;
};

export const SubSlotSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    expression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(640),
          schemaPattern_18,
        ),
      ),
    ),
    slotSpecifications: Schema_optionalKey(
      optionalRestJsonMember(SubSlotSpecificationMap),
    ),
  }).annotate({ identifier: "SubSlotSetting" }),
);

export type SubSlotSetting = {
  readonly expression?: typeof Schema_String.Type;
  readonly slotSpecifications?: SubSlotSpecificationMap;
};

export const IntentConfirmationSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    promptSpecification: Schema_optionalKey(
      optionalRestJsonMember(PromptSpecification),
    ),
    declinationResponse: Schema_optionalKey(
      optionalRestJsonMember(ResponseSpecification),
    ),
    active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    confirmationResponse: Schema_optionalKey(
      optionalRestJsonMember(ResponseSpecification),
    ),
    confirmationNextStep: Schema_optionalKey(
      optionalRestJsonMember(DialogState),
    ),
    confirmationConditional: Schema_optionalKey(
      optionalRestJsonMember(ConditionalSpecification),
    ),
    declinationNextStep: Schema_optionalKey(
      optionalRestJsonMember(DialogState),
    ),
    declinationConditional: Schema_optionalKey(
      optionalRestJsonMember(ConditionalSpecification),
    ),
    failureResponse: Schema_optionalKey(
      optionalRestJsonMember(ResponseSpecification),
    ),
    failureNextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
    failureConditional: Schema_optionalKey(
      optionalRestJsonMember(ConditionalSpecification),
    ),
    codeHook: Schema_optionalKey(
      optionalRestJsonMember(DialogCodeHookInvocationSetting),
    ),
    elicitationCodeHook: Schema_optionalKey(
      optionalRestJsonMember(ElicitationCodeHookInvocationSetting),
    ),
  }).annotate({ identifier: "IntentConfirmationSetting" }),
);

export type IntentConfirmationSetting = {
  readonly promptSpecification?: PromptSpecification;
  readonly declinationResponse?: ResponseSpecification;
  readonly active?: typeof Schema_Boolean.Type;
  readonly confirmationResponse?: ResponseSpecification;
  readonly confirmationNextStep?: DialogState;
  readonly confirmationConditional?: ConditionalSpecification;
  readonly declinationNextStep?: DialogState;
  readonly declinationConditional?: ConditionalSpecification;
  readonly failureResponse?: ResponseSpecification;
  readonly failureNextStep?: DialogState;
  readonly failureConditional?: ConditionalSpecification;
  readonly codeHook?: DialogCodeHookInvocationSetting;
  readonly elicitationCodeHook?: ElicitationCodeHookInvocationSetting;
};

export const InitialResponseSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    initialResponse: Schema_optionalKey(
      optionalRestJsonMember(ResponseSpecification),
    ),
    nextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
    conditional: Schema_optionalKey(
      optionalRestJsonMember(ConditionalSpecification),
    ),
    codeHook: Schema_optionalKey(
      optionalRestJsonMember(DialogCodeHookInvocationSetting),
    ),
  }).annotate({ identifier: "InitialResponseSetting" }),
);

export type InitialResponseSetting = {
  readonly initialResponse?: ResponseSpecification;
  readonly nextStep?: DialogState;
  readonly conditional?: ConditionalSpecification;
  readonly codeHook?: DialogCodeHookInvocationSetting;
};

export const SlotCaptureSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    captureResponse: Schema_optionalKey(
      optionalRestJsonMember(ResponseSpecification),
    ),
    captureNextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
    captureConditional: Schema_optionalKey(
      optionalRestJsonMember(ConditionalSpecification),
    ),
    failureResponse: Schema_optionalKey(
      optionalRestJsonMember(ResponseSpecification),
    ),
    failureNextStep: Schema_optionalKey(optionalRestJsonMember(DialogState)),
    failureConditional: Schema_optionalKey(
      optionalRestJsonMember(ConditionalSpecification),
    ),
    codeHook: Schema_optionalKey(
      optionalRestJsonMember(DialogCodeHookInvocationSetting),
    ),
    elicitationCodeHook: Schema_optionalKey(
      optionalRestJsonMember(ElicitationCodeHookInvocationSetting),
    ),
  }).annotate({ identifier: "SlotCaptureSetting" }),
);

export type SlotCaptureSetting = {
  readonly captureResponse?: ResponseSpecification;
  readonly captureNextStep?: DialogState;
  readonly captureConditional?: ConditionalSpecification;
  readonly failureResponse?: ResponseSpecification;
  readonly failureNextStep?: DialogState;
  readonly failureConditional?: ConditionalSpecification;
  readonly codeHook?: DialogCodeHookInvocationSetting;
  readonly elicitationCodeHook?: ElicitationCodeHookInvocationSetting;
};

export const TestSetTurnRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recordNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(200000).annotate({
        expected: "a value less than or equal to 200000",
      }),
    ),
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_24,
        ),
      ),
    ),
    turnNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
    turnSpecification: TurnSpecification,
  }).annotate({ identifier: "TestSetTurnRecord" }),
);

export type TestSetTurnRecord = {
  readonly recordNumber: typeof Schema_Number.Type;
  readonly conversationId?: typeof Schema_String.Type;
  readonly turnNumber?: typeof Schema_Number.Type;
  readonly turnSpecification: TurnSpecification;
};

export const UtteranceLevelTestResultItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recordNumber: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(200000).annotate({
          expected: "a value less than or equal to 200000",
        }),
      ),
      conversationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_24,
          ),
        ),
      ),
      turnResult: TestSetTurnResult,
    }).annotate({ identifier: "UtteranceLevelTestResultItem" }),
);

export type UtteranceLevelTestResultItem = {
  readonly recordNumber: typeof Schema_Number.Type;
  readonly conversationId?: typeof Schema_String.Type;
  readonly turnResult: TestSetTurnResult;
};

export const CreateIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    intentDisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    parentIntentSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    sampleUtterances: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SampleUtterance)),
    ),
    dialogCodeHook: Schema_optionalKey(
      optionalRestJsonMember(DialogCodeHookSettings),
    ),
    fulfillmentCodeHook: Schema_optionalKey(
      optionalRestJsonMember(FulfillmentCodeHookSettings),
    ),
    intentConfirmationSetting: Schema_optionalKey(
      optionalRestJsonMember(IntentConfirmationSetting),
    ),
    intentClosingSetting: Schema_optionalKey(
      optionalRestJsonMember(IntentClosingSetting),
    ),
    inputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    outputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OutputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    kendraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(KendraConfiguration),
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
    initialResponseSetting: Schema_optionalKey(
      optionalRestJsonMember(InitialResponseSetting),
    ),
    qnAIntentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QnAIntentConfiguration),
    ),
    qInConnectIntentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QInConnectIntentConfiguration),
    ),
  }),
);

export type CreateIntentRequest = {
  readonly intentName: typeof Schema_String.Type;
  readonly intentDisplayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentIntentSignature?: typeof Schema_String.Type;
  readonly sampleUtterances?: ReadonlyArray<SampleUtterance>;
  readonly dialogCodeHook?: DialogCodeHookSettings;
  readonly fulfillmentCodeHook?: FulfillmentCodeHookSettings;
  readonly intentConfirmationSetting?: IntentConfirmationSetting;
  readonly intentClosingSetting?: IntentClosingSetting;
  readonly inputContexts?: ReadonlyArray<InputContext>;
  readonly outputContexts?: ReadonlyArray<OutputContext>;
  readonly kendraConfiguration?: KendraConfiguration;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly initialResponseSetting?: InitialResponseSetting;
  readonly qnAIntentConfiguration?: QnAIntentConfiguration;
  readonly qInConnectIntentConfiguration?: QInConnectIntentConfiguration;
};

export const CreateIntentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      intentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      intentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      intentDisplayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      parentIntentSignature: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      sampleUtterances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SampleUtterance)),
      ),
      dialogCodeHook: Schema_optionalKey(
        optionalRestJsonMember(DialogCodeHookSettings),
      ),
      fulfillmentCodeHook: Schema_optionalKey(
        optionalRestJsonMember(FulfillmentCodeHookSettings),
      ),
      intentConfirmationSetting: Schema_optionalKey(
        optionalRestJsonMember(IntentConfirmationSetting),
      ),
      intentClosingSetting: Schema_optionalKey(
        optionalRestJsonMember(IntentClosingSetting),
      ),
      inputContexts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InputContext).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      outputContexts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(OutputContext).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      kendraConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KendraConfiguration),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      initialResponseSetting: Schema_optionalKey(
        optionalRestJsonMember(InitialResponseSetting),
      ),
      qnAIntentConfiguration: Schema_optionalKey(
        optionalRestJsonMember(QnAIntentConfiguration),
      ),
      qInConnectIntentConfiguration: Schema_optionalKey(
        optionalRestJsonMember(QInConnectIntentConfiguration),
      ),
    }),
);

export type CreateIntentResponseContent = {
  readonly intentId?: typeof Schema_String.Type;
  readonly intentName?: typeof Schema_String.Type;
  readonly intentDisplayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentIntentSignature?: typeof Schema_String.Type;
  readonly sampleUtterances?: ReadonlyArray<SampleUtterance>;
  readonly dialogCodeHook?: DialogCodeHookSettings;
  readonly fulfillmentCodeHook?: FulfillmentCodeHookSettings;
  readonly intentConfirmationSetting?: IntentConfirmationSetting;
  readonly intentClosingSetting?: IntentClosingSetting;
  readonly inputContexts?: ReadonlyArray<InputContext>;
  readonly outputContexts?: ReadonlyArray<OutputContext>;
  readonly kendraConfiguration?: KendraConfiguration;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly initialResponseSetting?: InitialResponseSetting;
  readonly qnAIntentConfiguration?: QnAIntentConfiguration;
  readonly qInConnectIntentConfiguration?: QInConnectIntentConfiguration;
};

export const DescribeIntentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      intentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      intentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      intentDisplayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      parentIntentSignature: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      sampleUtterances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SampleUtterance)),
      ),
      dialogCodeHook: Schema_optionalKey(
        optionalRestJsonMember(DialogCodeHookSettings),
      ),
      fulfillmentCodeHook: Schema_optionalKey(
        optionalRestJsonMember(FulfillmentCodeHookSettings),
      ),
      slotPriorities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SlotPriority)),
      ),
      intentConfirmationSetting: Schema_optionalKey(
        optionalRestJsonMember(IntentConfirmationSetting),
      ),
      intentClosingSetting: Schema_optionalKey(
        optionalRestJsonMember(IntentClosingSetting),
      ),
      inputContexts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InputContext).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      outputContexts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(OutputContext).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      kendraConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KendraConfiguration),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_3,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      initialResponseSetting: Schema_optionalKey(
        optionalRestJsonMember(InitialResponseSetting),
      ),
      qnAIntentConfiguration: Schema_optionalKey(
        optionalRestJsonMember(QnAIntentConfiguration),
      ),
      qInConnectIntentConfiguration: Schema_optionalKey(
        optionalRestJsonMember(QInConnectIntentConfiguration),
      ),
    }),
);

export type DescribeIntentResponseContent = {
  readonly intentId?: typeof Schema_String.Type;
  readonly intentName?: typeof Schema_String.Type;
  readonly intentDisplayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentIntentSignature?: typeof Schema_String.Type;
  readonly sampleUtterances?: ReadonlyArray<SampleUtterance>;
  readonly dialogCodeHook?: DialogCodeHookSettings;
  readonly fulfillmentCodeHook?: FulfillmentCodeHookSettings;
  readonly slotPriorities?: ReadonlyArray<SlotPriority>;
  readonly intentConfirmationSetting?: IntentConfirmationSetting;
  readonly intentClosingSetting?: IntentClosingSetting;
  readonly inputContexts?: ReadonlyArray<InputContext>;
  readonly outputContexts?: ReadonlyArray<OutputContext>;
  readonly kendraConfiguration?: KendraConfiguration;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly initialResponseSetting?: InitialResponseSetting;
  readonly qnAIntentConfiguration?: QnAIntentConfiguration;
  readonly qInConnectIntentConfiguration?: QInConnectIntentConfiguration;
};

export const UpdateIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    intentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    intentDisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    parentIntentSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    sampleUtterances: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SampleUtterance)),
    ),
    dialogCodeHook: Schema_optionalKey(
      optionalRestJsonMember(DialogCodeHookSettings),
    ),
    fulfillmentCodeHook: Schema_optionalKey(
      optionalRestJsonMember(FulfillmentCodeHookSettings),
    ),
    slotPriorities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SlotPriority)),
    ),
    intentConfirmationSetting: Schema_optionalKey(
      optionalRestJsonMember(IntentConfirmationSetting),
    ),
    intentClosingSetting: Schema_optionalKey(
      optionalRestJsonMember(IntentClosingSetting),
    ),
    inputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    outputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OutputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    kendraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(KendraConfiguration),
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
    initialResponseSetting: Schema_optionalKey(
      optionalRestJsonMember(InitialResponseSetting),
    ),
    qnAIntentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QnAIntentConfiguration),
    ),
    qInConnectIntentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QInConnectIntentConfiguration),
    ),
  }),
);

export type UpdateIntentRequest = {
  readonly intentId: typeof Schema_String.Type;
  readonly intentName: typeof Schema_String.Type;
  readonly intentDisplayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentIntentSignature?: typeof Schema_String.Type;
  readonly sampleUtterances?: ReadonlyArray<SampleUtterance>;
  readonly dialogCodeHook?: DialogCodeHookSettings;
  readonly fulfillmentCodeHook?: FulfillmentCodeHookSettings;
  readonly slotPriorities?: ReadonlyArray<SlotPriority>;
  readonly intentConfirmationSetting?: IntentConfirmationSetting;
  readonly intentClosingSetting?: IntentClosingSetting;
  readonly inputContexts?: ReadonlyArray<InputContext>;
  readonly outputContexts?: ReadonlyArray<OutputContext>;
  readonly kendraConfiguration?: KendraConfiguration;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly initialResponseSetting?: InitialResponseSetting;
  readonly qnAIntentConfiguration?: QnAIntentConfiguration;
  readonly qInConnectIntentConfiguration?: QInConnectIntentConfiguration;
};

export const UpdateIntentResponseContent = DescribeIntentResponseContent;

export type UpdateIntentResponseContent = {
  readonly intentId?: typeof Schema_String.Type;
  readonly intentName?: typeof Schema_String.Type;
  readonly intentDisplayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentIntentSignature?: typeof Schema_String.Type;
  readonly sampleUtterances?: ReadonlyArray<SampleUtterance>;
  readonly dialogCodeHook?: DialogCodeHookSettings;
  readonly fulfillmentCodeHook?: FulfillmentCodeHookSettings;
  readonly slotPriorities?: ReadonlyArray<SlotPriority>;
  readonly intentConfirmationSetting?: IntentConfirmationSetting;
  readonly intentClosingSetting?: IntentClosingSetting;
  readonly inputContexts?: ReadonlyArray<InputContext>;
  readonly outputContexts?: ReadonlyArray<OutputContext>;
  readonly kendraConfiguration?: KendraConfiguration;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly initialResponseSetting?: InitialResponseSetting;
  readonly qnAIntentConfiguration?: QnAIntentConfiguration;
  readonly qInConnectIntentConfiguration?: QInConnectIntentConfiguration;
};

export const SlotValueElicitationSetting = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      defaultValueSpecification: Schema_optionalKey(
        optionalRestJsonMember(SlotDefaultValueSpecification),
      ),
      slotConstraint: SlotConstraint,
      promptSpecification: Schema_optionalKey(
        optionalRestJsonMember(PromptSpecification),
      ),
      sampleUtterances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SampleUtterance)),
      ),
      waitAndContinueSpecification: Schema_optionalKey(
        optionalRestJsonMember(WaitAndContinueSpecification),
      ),
      slotCaptureSetting: Schema_optionalKey(
        optionalRestJsonMember(SlotCaptureSetting),
      ),
      slotResolutionSetting: Schema_optionalKey(
        optionalRestJsonMember(SlotResolutionSetting),
      ),
    }).annotate({ identifier: "SlotValueElicitationSetting" }),
);

export type SlotValueElicitationSetting = {
  readonly defaultValueSpecification?: SlotDefaultValueSpecification;
  readonly slotConstraint: SlotConstraint;
  readonly promptSpecification?: PromptSpecification;
  readonly sampleUtterances?: ReadonlyArray<SampleUtterance>;
  readonly waitAndContinueSpecification?: WaitAndContinueSpecification;
  readonly slotCaptureSetting?: SlotCaptureSetting;
  readonly slotResolutionSetting?: SlotResolutionSetting;
};

export const ListTestSetRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testSetRecords: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TestSetTurnRecord)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTestSetRecordsResponseContent = {
  readonly testSetRecords?: ReadonlyArray<TestSetTurnRecord>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UtteranceLevelTestResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(UtteranceLevelTestResultItem),
  }).annotate({ identifier: "UtteranceLevelTestResults" }),
);

export type UtteranceLevelTestResults = {
  readonly items: ReadonlyArray<UtteranceLevelTestResultItem>;
};

export const CreateSlotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    slotTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_9,
        ),
      ),
    ),
    valueElicitationSetting: SlotValueElicitationSetting,
    obfuscationSetting: Schema_optionalKey(
      optionalRestJsonMember(ObfuscationSetting),
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
    intentId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    multipleValuesSetting: Schema_optionalKey(
      optionalRestJsonMember(MultipleValuesSetting),
    ),
    subSlotSetting: Schema_optionalKey(optionalRestJsonMember(SubSlotSetting)),
  }),
);

export type CreateSlotRequest = {
  readonly slotName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly valueElicitationSetting: SlotValueElicitationSetting;
  readonly obfuscationSetting?: ObfuscationSetting;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly intentId: typeof Schema_String.Type;
  readonly multipleValuesSetting?: MultipleValuesSetting;
  readonly subSlotSetting?: SubSlotSetting;
};

export const CreateSlotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    slotName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    slotTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_9,
        ),
      ),
    ),
    valueElicitationSetting: Schema_optionalKey(
      optionalRestJsonMember(SlotValueElicitationSetting),
    ),
    obfuscationSetting: Schema_optionalKey(
      optionalRestJsonMember(ObfuscationSetting),
    ),
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(5),
          schemaPattern_3,
        ),
      ),
    ),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    intentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    multipleValuesSetting: Schema_optionalKey(
      optionalRestJsonMember(MultipleValuesSetting),
    ),
    subSlotSetting: Schema_optionalKey(optionalRestJsonMember(SubSlotSetting)),
  }),
);

export type CreateSlotResponseContent = {
  readonly slotId?: typeof Schema_String.Type;
  readonly slotName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly valueElicitationSetting?: SlotValueElicitationSetting;
  readonly obfuscationSetting?: ObfuscationSetting;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly intentId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly multipleValuesSetting?: MultipleValuesSetting;
  readonly subSlotSetting?: SubSlotSetting;
};

export const DescribeSlotResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      slotId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      slotName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      slotTypeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(25),
            schemaPattern_9,
          ),
        ),
      ),
      valueElicitationSetting: Schema_optionalKey(
        optionalRestJsonMember(SlotValueElicitationSetting),
      ),
      obfuscationSetting: Schema_optionalKey(
        optionalRestJsonMember(ObfuscationSetting),
      ),
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_2,
          ),
        ),
      ),
      localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      intentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      multipleValuesSetting: Schema_optionalKey(
        optionalRestJsonMember(MultipleValuesSetting),
      ),
      subSlotSetting: Schema_optionalKey(
        optionalRestJsonMember(SubSlotSetting),
      ),
    }),
);

export type DescribeSlotResponseContent = {
  readonly slotId?: typeof Schema_String.Type;
  readonly slotName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly valueElicitationSetting?: SlotValueElicitationSetting;
  readonly obfuscationSetting?: ObfuscationSetting;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly intentId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly multipleValuesSetting?: MultipleValuesSetting;
  readonly subSlotSetting?: SubSlotSetting;
};

export const UpdateSlotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    slotName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    slotTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_9,
        ),
      ),
    ),
    valueElicitationSetting: SlotValueElicitationSetting,
    obfuscationSetting: Schema_optionalKey(
      optionalRestJsonMember(ObfuscationSetting),
    ),
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botVersion: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(5),
      schemaPattern_3,
    ),
    localeId: Schema_String,
    intentId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    multipleValuesSetting: Schema_optionalKey(
      optionalRestJsonMember(MultipleValuesSetting),
    ),
    subSlotSetting: Schema_optionalKey(optionalRestJsonMember(SubSlotSetting)),
  }),
);

export type UpdateSlotRequest = {
  readonly slotId: typeof Schema_String.Type;
  readonly slotName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly valueElicitationSetting: SlotValueElicitationSetting;
  readonly obfuscationSetting?: ObfuscationSetting;
  readonly botId: typeof Schema_String.Type;
  readonly botVersion: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly intentId: typeof Schema_String.Type;
  readonly multipleValuesSetting?: MultipleValuesSetting;
  readonly subSlotSetting?: SubSlotSetting;
};

export const UpdateSlotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    slotName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    slotTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_9,
        ),
      ),
    ),
    valueElicitationSetting: Schema_optionalKey(
      optionalRestJsonMember(SlotValueElicitationSetting),
    ),
    obfuscationSetting: Schema_optionalKey(
      optionalRestJsonMember(ObfuscationSetting),
    ),
    botId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(5),
          schemaPattern_3,
        ),
      ),
    ),
    localeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    intentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    multipleValuesSetting: Schema_optionalKey(
      optionalRestJsonMember(MultipleValuesSetting),
    ),
    subSlotSetting: Schema_optionalKey(optionalRestJsonMember(SubSlotSetting)),
  }),
);

export type UpdateSlotResponseContent = {
  readonly slotId?: typeof Schema_String.Type;
  readonly slotName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly slotTypeId?: typeof Schema_String.Type;
  readonly valueElicitationSetting?: SlotValueElicitationSetting;
  readonly obfuscationSetting?: ObfuscationSetting;
  readonly botId?: typeof Schema_String.Type;
  readonly botVersion?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly intentId?: typeof Schema_String.Type;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly lastUpdatedDateTime?: typeof Schema_Number.Type;
  readonly multipleValuesSetting?: MultipleValuesSetting;
  readonly subSlotSetting?: SubSlotSetting;
};

export const TestExecutionResultItems = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    overallTestResults: Schema_optionalKey(
      optionalRestJsonMember(OverallTestResults),
    ),
    conversationLevelTestResults: Schema_optionalKey(
      optionalRestJsonMember(ConversationLevelTestResults),
    ),
    intentClassificationTestResults: Schema_optionalKey(
      optionalRestJsonMember(IntentClassificationTestResults),
    ),
    intentLevelSlotResolutionTestResults: Schema_optionalKey(
      optionalRestJsonMember(IntentLevelSlotResolutionTestResults),
    ),
    utteranceLevelTestResults: Schema_optionalKey(
      optionalRestJsonMember(UtteranceLevelTestResults),
    ),
  }).annotate({ identifier: "TestExecutionResultItems" }),
);

export type TestExecutionResultItems = {
  readonly overallTestResults?: OverallTestResults;
  readonly conversationLevelTestResults?: ConversationLevelTestResults;
  readonly intentClassificationTestResults?: IntentClassificationTestResults;
  readonly intentLevelSlotResolutionTestResults?: IntentLevelSlotResolutionTestResults;
  readonly utteranceLevelTestResults?: UtteranceLevelTestResults;
};

export const ListTestExecutionResultItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testExecutionResults: Schema_optionalKey(
        optionalRestJsonMember(TestExecutionResultItems),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTestExecutionResultItemsResponseContent = {
  readonly testExecutionResults?: TestExecutionResultItems;
  readonly nextToken?: typeof Schema_String.Type;
};
