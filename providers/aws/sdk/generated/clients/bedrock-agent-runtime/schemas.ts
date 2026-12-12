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
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-zA-Z]{10}$|^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:knowledge-base\\/[0-9a-zA-Z]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\P{C}*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]+:[0-9]{12}:session\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})|([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]+:[0-9]{12}:session\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._:-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10})|([0-9a-zA-Z]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10}\\/alias\\/[0-9a-zA-Z]{10})|(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9-]{1,36}$|^(arn:aws:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10}\\/alias\\/[0-9a-zA-Z]{10}\\/execution\\/[a-zA-Z0-9-]{1,36})$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(DRAFT|[0-9]{0,4}[1-9][0-9]{0,4})$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/(service-role\\/)?.+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent\\/[0-9a-zA-Z]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}(([:][a-z0-9-]{1,63}){0,2})?\\/[a-z0-9]{12})|(:foundation-model\\/([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2})))|(([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.]?[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}))|(([0-9a-zA-Z][_-]?)+))$|(^arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{1,20}):(|[0-9]{12}):inference-profile\\/[a-zA-Z0-9-:.]+)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(^arn:aws(-[^:]+)?:bedrock:[a-zA-Z0-9-]+:[0-9]{12}:(session)\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$)",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}\\/[a-z0-9]{12})|(:foundation-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63}))|([0-9]{12}:provisioned-model\\/[a-z0-9]{12})))|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63}))|(([0-9a-zA-Z][_-]?)+)$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,36}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z][a-zA-Z0-9\\-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(DRAFT|[1-9][0-9]{0,8})$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!\\s*$).+", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z]([_]?[0-9a-zA-Z]){0,99}$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(([1-9][0-9]{0,7})|(DRAFT))$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent-alias\\/[0-9a-zA-Z]{10}\\/[0-9a-zA-Z]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9][a-zA-Z0-9\\-_/]*(?::[a-zA-Z0-9\\-_/]+)*[a-zA-Z0-9\\-_/]*$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-_]*$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9/*][a-zA-Z0-9\\-_/*]*(?::[a-zA-Z0-9\\-_/*]+)*[a-zA-Z0-9\\-_/*]*$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:(bedrock|sagemaker):[a-z0-9-]{1,20}:([0-9]{12})?:([a-z-]+\\/)?)?([a-z0-9.-]{1,63}){0,2}(([:][a-z0-9-]{1,63}){0,2})?(\\/[a-z0-9]{1,12})?$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:knowledge-base\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\.\\-!\\*_'\\(\\)a-zA-Z0-9][\\.\\-!\\*_'\\(\\)\\/a-zA-Z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(proj_[a-zA-Z0-9]+|default)$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.{1,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z]([_]?[0-9a-zA-Z]){1,50}$", "u"),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[a-z]{1,20}\\/.{1,20}", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/(.*))?$",
      "u",
    ),
  ),
);

export const CheckIngestedDocumentAclResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      hasAccess: Schema_Boolean,
    }),
  );

export type CheckIngestedDocumentAclResponseContent = {
  readonly hasAccess: typeof Schema_Boolean.Type;
};

export const CreateInvocationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invocationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    sessionIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type CreateInvocationRequest = {
  readonly invocationId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly sessionIdentifier: typeof Schema_String.Type;
};

export const CreateInvocationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionId: Schema_String.check(schemaPattern_5),
      invocationId: Schema_String.check(schemaPattern_5),
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreateInvocationResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly invocationId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
};

export const DeleteAgentMemoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentId: Schema_String.check(Schema_isMaxCodePoints(10), schemaPattern_3),
    agentAliasId: Schema_String.check(
      Schema_isMaxCodePoints(10),
      schemaPattern_3,
    ),
    memoryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type DeleteAgentMemoryRequest = {
  readonly agentId: typeof Schema_String.Type;
  readonly agentAliasId: typeof Schema_String.Type;
  readonly memoryId?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
};

export const DeleteSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type DeleteSessionRequest = {
  readonly sessionIdentifier: typeof Schema_String.Type;
};

export const EndSessionRequest = DeleteSessionRequest;

export type EndSessionRequest = {
  readonly sessionIdentifier: typeof Schema_String.Type;
};

export const GetDocumentContentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      mimeType: Schema_String,
      presignedUrl: Schema_String.annotate({ format: "password" }),
      documentContentLength: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetDocumentContentResponseContent = {
  readonly mimeType: typeof Schema_String.Type;
  readonly presignedUrl: typeof Schema_String.Type;
  readonly documentContentLength?: typeof Schema_Number.Type;
};

export const GetExecutionFlowSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      flowIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      flowAliasIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      executionIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
    }),
);

export type GetExecutionFlowSnapshotRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowAliasIdentifier: typeof Schema_String.Type;
  readonly executionIdentifier: typeof Schema_String.Type;
};

export const GetExecutionFlowSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flowIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      flowAliasIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      flowVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_13,
      ),
      executionRoleArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      definition: Schema_String,
      customerEncryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type GetExecutionFlowSnapshotResponseContent = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowAliasIdentifier: typeof Schema_String.Type;
  readonly flowVersion: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
};

export const GetFlowExecutionRequest = GetExecutionFlowSnapshotRequest;

export type GetFlowExecutionRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowAliasIdentifier: typeof Schema_String.Type;
  readonly executionIdentifier: typeof Schema_String.Type;
};

export const GetIngestedDocumentAclRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      knowledgeBaseId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      dataSourceId: Schema_String.check(
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      documentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1825),
        schemaPattern_4,
      ),
    }),
);

export type GetIngestedDocumentAclRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly documentId: typeof Schema_String.Type;
};

export const GetInvocationStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invocationIdentifier: Schema_String.check(schemaPattern_5),
    invocationStepId: Schema_String.check(schemaPattern_5),
    sessionIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type GetInvocationStepRequest = {
  readonly invocationIdentifier: typeof Schema_String.Type;
  readonly invocationStepId: typeof Schema_String.Type;
  readonly sessionIdentifier: typeof Schema_String.Type;
};

export const GetSessionRequest = DeleteSessionRequest;

export type GetSessionRequest = {
  readonly sessionIdentifier: typeof Schema_String.Type;
};

export const ListFlowExecutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowIdentifier: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    flowAliasIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_11),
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListFlowExecutionsRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowAliasIdentifier?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListInvocationStepsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invocationIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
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
    sessionIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type ListInvocationStepsRequest = {
  readonly invocationIdentifier?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly sessionIdentifier: typeof Schema_String.Type;
};

export const ListInvocationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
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
    sessionIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type ListInvocationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly sessionIdentifier: typeof Schema_String.Type;
};

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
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
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListSessionsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_18,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const PutInvocationStepResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      invocationStepId: Schema_String.check(schemaPattern_5),
    }),
  );

export type PutInvocationStepResponseContent = {
  readonly invocationStepId: typeof Schema_String.Type;
};

export const StartFlowExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_12),
        ),
      ),
    }),
  );

export type StartFlowExecutionResponseContent = {
  readonly executionArn?: typeof Schema_String.Type;
};

export const StopFlowExecutionRequest = GetExecutionFlowSnapshotRequest;

export type StopFlowExecutionRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowAliasIdentifier: typeof Schema_String.Type;
  readonly executionIdentifier: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_18,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_21,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UserContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_String,
  }).annotate({ identifier: "UserContext", format: "password" }),
);

export type UserContext = {
  readonly userId: typeof Schema_String.Type;
};

export const AgenticRetrieveInstructionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      retrievalInstructionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_23,
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(9),
            schemaPattern_24,
          ),
        ),
      ),
    }).annotate({ identifier: "AgenticRetrieveInstructionConfiguration" }),
  );

export type AgenticRetrieveInstructionConfiguration = {
  readonly retrievalInstructionId: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "AccessDeniedException" }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const BadGatewayException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    resourceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "BadGatewayException" }),
);

export type BadGatewayException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceName?: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "ConflictException" }),
);

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const DependencyFailedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    resourceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "DependencyFailedException" }),
);

export type DependencyFailedException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceName?: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InternalServerException" }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
  readonly reason?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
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
        optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
      ),
    }).annotate({ identifier: "ServiceQuotaExceededException" }),
);

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "ThrottlingException" }),
);

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "ValidationException" }),
);

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const SessionMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(5000),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ).annotate({
      identifier: "SessionMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SessionMetadataMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_21,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_21,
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

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof Schema_String.Type;

export const MemoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemoryType" }),
);

export type MemoryType = typeof Schema_String.Type;

export const DocumentOutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentOutputFormat" }),
);

export type DocumentOutputFormat = typeof Schema_String.Type;

export const FlowExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowExecutionStatus" }),
);

export type FlowExecutionStatus = typeof Schema_String.Type;

export const StreamingConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamFinalResponse: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    applyGuardrailInterval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StreamingConfigurations" }),
);

export type StreamingConfigurations = {
  readonly streamFinalResponse?: typeof Schema_Boolean.Type;
  readonly applyGuardrailInterval?: typeof Schema_Number.Type;
};

export const PromptCreationConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      previousConversationTurnsToInclude: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      excludePreviousThinkingSteps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "PromptCreationConfigurations" }),
);

export type PromptCreationConfigurations = {
  readonly previousConversationTurnsToInclude?: typeof Schema_Number.Type;
  readonly excludePreviousThinkingSteps?: typeof Schema_Boolean.Type;
};

export const ModelNotReadyException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "ModelNotReadyException" }),
);

export type ModelNotReadyException = {
  readonly message?: typeof Schema_String.Type;
};

export const GuardrailConfigurationWithArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      guardrailIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_28,
      ),
      guardrailVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_29,
      ),
    }).annotate({ identifier: "GuardrailConfigurationWithArn" }),
);

export type GuardrailConfigurationWithArn = {
  readonly guardrailIdentifier: typeof Schema_String.Type;
  readonly guardrailVersion: typeof Schema_String.Type;
};

export const AgentCollaboration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentCollaboration" }),
);

export type AgentCollaboration = typeof Schema_String.Type;

export const OrchestrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrchestrationType" }),
);

export type OrchestrationType = typeof Schema_String.Type;

export const FlowExecutionEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowExecutionEventType" }),
);

export type FlowExecutionEventType = typeof Schema_String.Type;

export const InvocationStepSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_5),
    invocationId: Schema_String.check(schemaPattern_5),
    invocationStepId: Schema_String.check(schemaPattern_5),
    invocationStepTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "InvocationStepSummary" }),
);

export type InvocationStepSummary = {
  readonly sessionId: typeof Schema_String.Type;
  readonly invocationId: typeof Schema_String.Type;
  readonly invocationStepId: typeof Schema_String.Type;
  readonly invocationStepTime: typeof Schema_String.Type;
};

export const InvocationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_5),
    invocationId: Schema_String.check(schemaPattern_5),
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "InvocationSummary" }),
);

export type InvocationSummary = {
  readonly sessionId: typeof Schema_String.Type;
  readonly invocationId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
};

export const GuardrailConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guardrailId: Schema_String.check(
      Schema_isMaxCodePoints(64),
      schemaPattern_23,
    ),
    guardrailVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_29,
    ),
  }).annotate({ identifier: "GuardrailConfiguration" }),
);

export type GuardrailConfiguration = {
  readonly guardrailId: typeof Schema_String.Type;
  readonly guardrailVersion: typeof Schema_String.Type;
};

export const GuadrailAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuadrailAction" }),
);

export type GuadrailAction = typeof Schema_String.Type;

export const RetrieveAndGenerateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String.check(Schema_isMaxCodePoints(1000)),
  }).annotate({ identifier: "RetrieveAndGenerateInput", format: "password" }),
);

export type RetrieveAndGenerateInput = {
  readonly text: typeof Schema_String.Type;
};

export const RetrieveAndGenerateSessionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      kmsKeyArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
    }).annotate({ identifier: "RetrieveAndGenerateSessionConfiguration" }),
  );

export type RetrieveAndGenerateSessionConfiguration = {
  readonly kmsKeyArn: typeof Schema_String.Type;
};

export const RetrieveAndGenerateOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String,
  }).annotate({ identifier: "RetrieveAndGenerateOutput", format: "password" }),
);

export type RetrieveAndGenerateOutput = {
  readonly text: typeof Schema_String.Type;
};

export const AgenticRetrieveResponseEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      text: Schema_String,
    }).annotate({ identifier: "AgenticRetrieveResponseEvent" }),
);

export type AgenticRetrieveResponseEvent = {
  readonly text: typeof Schema_String.Type;
};

export const AnalyzePromptEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnalyzePromptEvent", format: "password" }),
);

export type AnalyzePromptEvent = {
  readonly message?: typeof Schema_String.Type;
};

export const RetrieveAndGenerateOutputEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      text: Schema_String,
    }).annotate({
      identifier: "RetrieveAndGenerateOutputEvent",
      format: "password",
    }),
);

export type RetrieveAndGenerateOutputEvent = {
  readonly text: typeof Schema_String.Type;
};

export const AgenticRetrieveMessageContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "AgenticRetrieveMessageContent",
      format: "password",
    }),
);

export type AgenticRetrieveMessageContent = {
  readonly text?: typeof Schema_String.Type;
};

export const ConversationRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConversationRole" }),
);

export type ConversationRole = typeof Schema_String.Type;

export const FoundationModelType: Schema_Codec<FoundationModelType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "FoundationModelType" }),
  );

export type FoundationModelType = typeof Schema_String.Type;

export const AgenticRetrieveRerankingModelType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AgenticRetrieveRerankingModelType" }),
  );

export type AgenticRetrieveRerankingModelType = typeof Schema_String.Type;

export const AgenticRetrieveBedrockGuardrailConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      guardrailId: Schema_String.check(
        Schema_isMaxCodePoints(64),
        schemaPattern_23,
      ),
      guardrailVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_29,
      ),
    }).annotate({ identifier: "AgenticRetrieveBedrockGuardrailConfiguration" }),
  );

export type AgenticRetrieveBedrockGuardrailConfiguration = {
  readonly guardrailId: typeof Schema_String.Type;
  readonly guardrailVersion: typeof Schema_String.Type;
};

export const AgenticRetrieveMemorySessionBinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_32,
      ),
      sessionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_33,
      ),
    }).annotate({ identifier: "AgenticRetrieveMemorySessionBinding" }),
  );

export type AgenticRetrieveMemorySessionBinding = {
  readonly actorId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const AgenticRetrieveMemoryPersistenceMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AgenticRetrieveMemoryPersistenceMode",
    }),
  );

export type AgenticRetrieveMemoryPersistenceMode = typeof Schema_String.Type;

export const InputQueryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputQueryType" }),
);

export type InputQueryType = typeof Schema_String.Type;

export const QueryTransformationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryTransformationMode" }),
);

export type QueryTransformationMode = typeof Schema_String.Type;

export const GeneratedQueryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeneratedQueryType" }),
);

export type GeneratedQueryType = typeof Schema_String.Type;

export const MemorySessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
    sessionStartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    sessionExpiryTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    summaryText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(25000000),
        ),
      ),
    ),
  }).annotate({ identifier: "MemorySessionSummary" }),
);

export type MemorySessionSummary = {
  readonly memoryId?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly sessionStartTime?: typeof Schema_String.Type;
  readonly sessionExpiryTime?: typeof Schema_String.Type;
  readonly summaryText?: typeof Schema_String.Type;
};

export const FlowExecutionErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowExecutionErrorType" }),
);

export type FlowExecutionErrorType = typeof Schema_String.Type;

export const SessionAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "SessionAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SessionAttributesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const PromptSessionAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "PromptSessionAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PromptSessionAttributesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const PerformanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    latency: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<PerformanceConfigLatency> =>
            PerformanceConfigLatency,
        ).annotate({ default: "standard" }),
      ),
    ),
  }).annotate({ identifier: "PerformanceConfiguration" }),
);

export type PerformanceConfiguration = {
  readonly latency?: PerformanceConfigLatency;
};

export const FlowInputContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        document: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "document" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowInputContent", format: "password" }),
);

export type FlowInputContent = {
  readonly document: typeof Schema_Json.Type;
};

export const ActionGroupSignature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionGroupSignature" }),
);

export type ActionGroupSignature = typeof Schema_String.Type;

export const ActionGroupSignatureParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(100)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMaxCodePoints(100)),
    ).annotate({
      identifier: "ActionGroupSignatureParams",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ActionGroupSignatureParams = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const RelayConversationHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelayConversationHistory" }),
);

export type RelayConversationHistory = typeof Schema_String.Type;

export const OrchestrationExecutor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        lambda: Schema_String,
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

export const NodeActionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    requestId: Schema_String,
    serviceName: Schema_String,
    operationName: Schema_String,
    operationRequest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    operationResponse: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "NodeActionEvent", format: "password" }),
);

export type NodeActionEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly serviceName: typeof Schema_String.Type;
  readonly operationName: typeof Schema_String.Type;
  readonly operationRequest?: typeof Schema_Json.Type;
  readonly operationResponse?: typeof Schema_Json.Type;
};

export const TextPrompt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200000),
    ),
  }).annotate({ identifier: "TextPrompt", format: "password" }),
);

export type TextPrompt = {
  readonly text: typeof Schema_String.Type;
};

export const RerankQueryContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RerankQueryContentType" }),
);

export type RerankQueryContentType = typeof Schema_String.Type;

export const RerankTextDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32000),
        ),
      ),
    ),
  }).annotate({ identifier: "RerankTextDocument", format: "password" }),
);

export type RerankTextDocument = {
  readonly text?: typeof Schema_String.Type;
};

export const RerankSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RerankSourceType" }),
);

export type RerankSourceType = typeof Schema_String.Type;

export const RerankingConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RerankingConfigurationType" }),
);

export type RerankingConfigurationType = typeof Schema_String.Type;

export const KnowledgeBaseQueryType: Schema_Codec<KnowledgeBaseQueryType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "KnowledgeBaseQueryType" }),
  );

export type KnowledgeBaseQueryType = typeof Schema_String.Type;

export const RetrievalResultMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Json.annotate({ expected: "JSON value" }))
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ).annotate({
        identifier: "RetrievalResultMetadata",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RetrievalResultMetadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const RetrieveAndGenerateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetrieveAndGenerateType" }),
);

export type RetrieveAndGenerateType = typeof Schema_String.Type;

export const OutputFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    bytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1000000)),
      ),
    ),
  }).annotate({ identifier: "OutputFile", format: "password" }),
);

export type OutputFile = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly bytes?: typeof Schema_String.Type;
};

export const Caller = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentAliasArn: Schema_String.check(
          Schema_isMaxCodePoints(2048),
          schemaPattern_31,
        ),
      }).annotate({ title: "agentAliasArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Caller" }),
);

export type Caller = {
  readonly agentAliasArn: typeof Schema_String.Type;
};

export const FlowCompletionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowCompletionReason" }),
);

export type FlowCompletionReason = typeof Schema_String.Type;

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeType" }),
);

export type NodeType = typeof Schema_String.Type;

export const FlowMultiTurnInputContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        document: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "document" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowMultiTurnInputContent" }),
);

export type FlowMultiTurnInputContent = {
  readonly document: typeof Schema_Json.Type;
};

export const FlowOutputContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        document: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "document" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowOutputContent" }),
);

export type FlowOutputContent = {
  readonly document: typeof Schema_Json.Type;
};

export const FoundationModelConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "FoundationModelConfigurationType" }),
  );

export type FoundationModelConfigurationType = typeof Schema_String.Type;

export const AgenticRetrieveRerankingConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AgenticRetrieveRerankingConfigurationType",
    }),
  );

export type AgenticRetrieveRerankingConfigurationType =
  typeof Schema_String.Type;

export const TextToSqlConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TextToSqlConfigurationType" }),
);

export type TextToSqlConfigurationType = typeof Schema_String.Type;

export const TextToSqlKnowledgeBaseConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      knowledgeBaseArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_36,
      ),
    }).annotate({ identifier: "TextToSqlKnowledgeBaseConfiguration" }),
  );

export type TextToSqlKnowledgeBaseConfiguration = {
  readonly knowledgeBaseArn: typeof Schema_String.Type;
};

export const DocumentAclMemberRelation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentAclMemberRelation" }),
);

export type DocumentAclMemberRelation = typeof Schema_String.Type;

export const FileUseCase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileUseCase" }),
);

export type FileUseCase = typeof Schema_String.Type;

export const PerformanceConfigLatency: Schema_Codec<PerformanceConfigLatency> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PerformanceConfigLatency" }),
  );

export type PerformanceConfigLatency = typeof Schema_String.Type;

export const CustomControlMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomControlMethod" }),
);

export type CustomControlMethod = typeof Schema_String.Type;

export const S3Identifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3BucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern_37,
        ),
      ),
    ),
    s3ObjectKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_38,
        ),
      ),
    ),
  }).annotate({ identifier: "S3Identifier" }),
);

export type S3Identifier = {
  readonly s3BucketName?: typeof Schema_String.Type;
  readonly s3ObjectKey?: typeof Schema_String.Type;
};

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
  Schema_Struct({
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
    maximumLength: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
    stopSequences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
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

export const SatisfiedCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conditionName: Schema_String,
  }).annotate({ identifier: "SatisfiedCondition", format: "password" }),
);

export type SatisfiedCondition = {
  readonly conditionName: typeof Schema_String.Type;
};

export const NodeErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeErrorCode" }),
);

export type NodeErrorCode = typeof Schema_String.Type;

export const FlowErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowErrorCode" }),
);

export type FlowErrorCode = typeof Schema_String.Type;

export const RerankDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RerankDocumentType" }),
);

export type RerankDocumentType = typeof Schema_String.Type;

export const InputImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputImageFormat" }),
);

export type InputImageFormat = typeof Schema_String.Type;

export const SearchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchType" }),
);

export type SearchType = typeof Schema_String.Type;

export const RerankingModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RerankingModelType" }),
);

export type RerankingModelType = typeof Schema_String.Type;

export const RetrievalResultContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetrievalResultContentType" }),
);

export type RetrievalResultContentType = typeof Schema_String.Type;

export const VideoSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: Schema_String.check(Schema_isMinLength(1)),
    summary: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VideoSegment" }),
);

export type VideoSegment = {
  readonly s3Uri: typeof Schema_String.Type;
  readonly summary?: typeof Schema_String.Type;
};

export const AudioSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: Schema_String.check(Schema_isMinLength(1)),
    transcription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AudioSegment" }),
);

export type AudioSegment = {
  readonly s3Uri: typeof Schema_String.Type;
  readonly transcription?: typeof Schema_String.Type;
};

export const RetrievalResultLocationType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RetrievalResultLocationType" }),
);

export type RetrievalResultLocationType = typeof Schema_String.Type;

export const RetrievalResultS3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RetrievalResultS3Location" }),
);

export type RetrievalResultS3Location = {
  readonly uri?: typeof Schema_String.Type;
};

export const RetrievalResultWebLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RetrievalResultWebLocation" }),
);

export type RetrievalResultWebLocation = {
  readonly url?: typeof Schema_String.Type;
};

export const RetrievalResultConfluenceLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RetrievalResultConfluenceLocation" }),
  );

export type RetrievalResultConfluenceLocation = {
  readonly url?: typeof Schema_String.Type;
};

export const RetrievalResultSalesforceLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RetrievalResultSalesforceLocation" }),
  );

export type RetrievalResultSalesforceLocation = {
  readonly url?: typeof Schema_String.Type;
};

export const RetrievalResultSharePointLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RetrievalResultSharePointLocation" }),
  );

export type RetrievalResultSharePointLocation = {
  readonly url?: typeof Schema_String.Type;
};

export const RetrievalResultCustomDocumentLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RetrievalResultCustomDocumentLocation" }),
  );

export type RetrievalResultCustomDocumentLocation = {
  readonly id?: typeof Schema_String.Type;
};

export const RetrievalResultKendraDocumentLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RetrievalResultKendraDocumentLocation" }),
  );

export type RetrievalResultKendraDocumentLocation = {
  readonly uri?: typeof Schema_String.Type;
};

export const RetrievalResultSqlLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    query: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RetrievalResultSqlLocation" }),
);

export type RetrievalResultSqlLocation = {
  readonly query?: typeof Schema_String.Type;
};

export const RetrievalResultOneDriveLocation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RetrievalResultOneDriveLocation" }),
);

export type RetrievalResultOneDriveLocation = {
  readonly url?: typeof Schema_String.Type;
};

export const RetrievalResultGoogleDriveLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RetrievalResultGoogleDriveLocation" }),
  );

export type RetrievalResultGoogleDriveLocation = {
  readonly url?: typeof Schema_String.Type;
};

export const RetrievalContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    byteContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mimeType: Schema_String,
  }).annotate({ identifier: "RetrievalContent" }),
);

export type RetrievalContent = {
  readonly byteContent?: typeof Schema_String.Type;
  readonly text?: typeof Schema_String.Type;
  readonly mimeType: typeof Schema_String.Type;
};

export const AgenticRetrieveMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AgenticRetrieveMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AgenticRetrieveMetadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const AgenticRetrieveSourceRetriever = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifier: Schema_String,
    }).annotate({ identifier: "AgenticRetrieveSourceRetriever" }),
);

export type AgenticRetrieveSourceRetriever = {
  readonly identifier: typeof Schema_String.Type;
};

export const AgenticRetrieveStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgenticRetrieveStep" }),
);

export type AgenticRetrieveStep = typeof Schema_String.Type;

export const AgenticRetrieveStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgenticRetrieveStatus" }),
);

export type AgenticRetrieveStatus = typeof Schema_String.Type;

export const AgenticRetrieveFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "AgenticRetrieveFailure" }),
);

export type AgenticRetrieveFailure = {
  readonly message: typeof Schema_String.Type;
};

export const AgenticRetrieveAppliedInstruction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_23,
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(9),
            schemaPattern_24,
          ),
        ),
      ),
    }).annotate({ identifier: "AgenticRetrieveAppliedInstruction" }),
  );

export type AgenticRetrieveAppliedInstruction = {
  readonly id: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const FlowTraceNodeActionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    requestId: Schema_String,
    serviceName: Schema_String,
    operationName: Schema_String,
    operationRequest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    operationResponse: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "FlowTraceNodeActionEvent", format: "password" }),
);

export type FlowTraceNodeActionEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly serviceName: typeof Schema_String.Type;
  readonly operationName: typeof Schema_String.Type;
  readonly operationRequest?: typeof Schema_Json.Type;
  readonly operationResponse?: typeof Schema_Json.Type;
};

export const BedrockFoundationModelModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_35,
      ),
    }).annotate({ identifier: "BedrockFoundationModelModelConfiguration" }),
  );

export type BedrockFoundationModelModelConfiguration = {
  readonly modelArn: typeof Schema_String.Type;
};

export const MantleFoundationModelModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_35,
      ),
      projectId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_39),
        ),
      ),
    }).annotate({ identifier: "MantleFoundationModelModelConfiguration" }),
  );

export type MantleFoundationModelModelConfiguration = {
  readonly modelArn: typeof Schema_String.Type;
  readonly projectId?: typeof Schema_String.Type;
};

export const AgenticRetrieveBedrockRerankingModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_35,
      ),
    }).annotate({
      identifier: "AgenticRetrieveBedrockRerankingModelConfiguration",
    }),
  );

export type AgenticRetrieveBedrockRerankingModelConfiguration = {
  readonly modelArn: typeof Schema_String.Type;
};

export const AgenticRetrieveMemoryMetadataFilterLeft =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          metadataKey: Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_21,
          ),
        }).annotate({ title: "metadataKey" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AgenticRetrieveMemoryMetadataFilterLeft" }),
  );

export type AgenticRetrieveMemoryMetadataFilterLeft = {
  readonly metadataKey: typeof Schema_String.Type;
};

export const AgenticRetrieveMemoryMetadataFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AgenticRetrieveMemoryMetadataFilterOperator",
    }),
  );

export type AgenticRetrieveMemoryMetadataFilterOperator =
  typeof Schema_String.Type;

export const ConfirmationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfirmationState" }),
);

export type ConfirmationState = typeof Schema_String.Type;

export const ResponseState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResponseState" }),
);

export type ResponseState = typeof Schema_String.Type;

export const FileSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileSourceType" }),
);

export type FileSourceType = typeof Schema_String.Type;

export const S3ObjectFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_40,
    ),
  }).annotate({ identifier: "S3ObjectFile" }),
);

export type S3ObjectFile = {
  readonly uri: typeof Schema_String.Type;
};

export const ByteContentFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mediaType: Schema_String,
    data: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10485760),
    ),
  }).annotate({ identifier: "ByteContentFile" }),
);

export type ByteContentFile = {
  readonly mediaType: typeof Schema_String.Type;
  readonly data: typeof Schema_String.Type;
};

export const ContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentBlock", format: "password" }),
);

export type ContentBlock = {
  readonly text: typeof Schema_String.Type;
};

export const RequireConfirmation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequireConfirmation" }),
);

export type RequireConfirmation = typeof Schema_String.Type;

export const FlowExecutionContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        document: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "document" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowExecutionContent", format: "password" }),
);

export type FlowExecutionContent = {
  readonly document: typeof Schema_Json.Type;
};

export const NodeExecutionContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        document: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "document" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NodeExecutionContent", format: "password" }),
);

export type NodeExecutionContent = {
  readonly document: typeof Schema_Json.Type;
};

export const NodeInputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    outputFieldName: Schema_String.check(schemaPattern_41),
    expression: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "NodeInputSource" }),
);

export type NodeInputSource = {
  readonly nodeName: typeof Schema_String.Type;
  readonly outputFieldName: typeof Schema_String.Type;
  readonly expression: typeof Schema_String.Type;
};

export const FlowNodeIODataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowNodeIODataType" }),
);

export type FlowNodeIODataType = typeof Schema_String.Type;

export const FlowNodeInputCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowNodeInputCategory" }),
);

export type FlowNodeInputCategory = typeof Schema_String.Type;

export const NodeOutputNext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    inputFieldName: Schema_String.check(schemaPattern_41),
  }).annotate({ identifier: "NodeOutputNext", format: "password" }),
);

export type NodeOutputNext = {
  readonly nodeName: typeof Schema_String.Type;
  readonly inputFieldName: typeof Schema_String.Type;
};

export const ImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageFormat" }),
);

export type ImageFormat = typeof Schema_String.Type;

export const AdditionalModelRequestFields = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ).annotate({
        identifier: "AdditionalModelRequestFields",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AdditionalModelRequestFields = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const FilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    value: Schema_Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "FilterAttribute" }),
);

export type FilterAttribute = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_Json.Type;
};

export const VectorSearchRerankingConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "VectorSearchRerankingConfigurationType",
    }),
  );

export type VectorSearchRerankingConfigurationType = typeof Schema_String.Type;

export const ManagedSearchRerankingConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ManagedSearchRerankingConfigurationType",
    }),
  );

export type ManagedSearchRerankingConfigurationType = typeof Schema_String.Type;

export const RetrievalResultContentColumnType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "RetrievalResultContentColumnType" }),
  );

export type RetrievalResultContentColumnType = typeof Schema_String.Type;

export const PromptTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    textPromptTemplate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4000),
        ),
      ),
    ),
  }).annotate({ identifier: "PromptTemplate" }),
);

export type PromptTemplate = {
  readonly textPromptTemplate?: typeof Schema_String.Type;
};

export const ExternalSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExternalSourceType" }),
);

export type ExternalSourceType = typeof Schema_String.Type;

export const S3ObjectDoc = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_40,
    ),
  }).annotate({ identifier: "S3ObjectDoc" }),
);

export type S3ObjectDoc = {
  readonly uri: typeof Schema_String.Type;
};

export const ByteContentDoc = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    contentType: Schema_String.check(schemaPattern_43),
    data: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10485760),
    ),
  }).annotate({ identifier: "ByteContentDoc" }),
);

export type ByteContentDoc = {
  readonly identifier: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly data: typeof Schema_String.Type;
};

export const Span = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    end: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Span" }),
);

export type Span = {
  readonly start?: typeof Schema_Number.Type;
  readonly end?: typeof Schema_Number.Type;
};

export const AgenticRetrieveCitationReference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resultIndex: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "AgenticRetrieveCitationReference" }),
  );

export type AgenticRetrieveCitationReference = {
  readonly resultIndex: typeof Schema_Number.Type;
};

export const AgenticRetrieveWarningMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
    }).annotate({ identifier: "AgenticRetrieveWarningMessage" }),
);

export type AgenticRetrieveWarningMessage = {
  readonly message: typeof Schema_String.Type;
};

export const AgenticRetrieveType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgenticRetrieveType" }),
);

export type AgenticRetrieveType = typeof Schema_String.Type;

export const ApiParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ApiParameter" }),
);

export type ApiParameter = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const ActionInvocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionInvocationType" }),
);

export type ActionInvocationType = typeof Schema_String.Type;

export const FunctionParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FunctionParameter" }),
);

export type FunctionParameter = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const GuardrailAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailAction" }),
);

export type GuardrailAction = typeof Schema_String.Type;

export const Rationale = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
    text: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Rationale", format: "password" }),
);

export type Rationale = {
  readonly traceId?: typeof Schema_String.Type;
  readonly text?: typeof Schema_String.Type;
};

export const CustomOrchestrationTraceEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "CustomOrchestrationTraceEvent",
      format: "password",
    }),
);

export type CustomOrchestrationTraceEvent = {
  readonly text?: typeof Schema_String.Type;
};

export const FlowTraceCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conditionName: Schema_String,
  }).annotate({ identifier: "FlowTraceCondition", format: "password" }),
);

export type FlowTraceCondition = {
  readonly conditionName: typeof Schema_String.Type;
};

export const AgenticRetrieveMemoryMetadataValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          stringValue: Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_21,
          ),
        }).annotate({ title: "stringValue" }),
        Schema_Struct({
          numberValue: Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
          ),
        }).annotate({ title: "numberValue" }),
        Schema_Struct({
          stringListValue: Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_21,
            ),
          ),
        }).annotate({ title: "stringListValue" }),
        Schema_Struct({
          dateTimeValue: Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
          ),
        }).annotate({ title: "dateTimeValue" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AgenticRetrieveMemoryMetadataValue" }),
  );

export type AgenticRetrieveMemoryMetadataValue =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly numberValue: typeof Schema_Number.Type;
    }
  | {
      readonly stringListValue: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly dateTimeValue: typeof Schema_Number.Type;
    };

export const DocumentAclMembershipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentAclMembershipType" }),
);

export type DocumentAclMembershipType = typeof Schema_String.Type;

export const FlowControlNodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowControlNodeType" }),
);

export type FlowControlNodeType = typeof Schema_String.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_40,
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = {
  readonly uri: typeof Schema_String.Type;
};

export const AttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttributeType" }),
);

export type AttributeType = typeof Schema_String.Type;

export const TextInferenceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    maxTokens: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    stopSequences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(4)),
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

export const Usage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    outputTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Usage", format: "password" }),
);

export type Usage = {
  readonly inputTokens?: typeof Schema_Number.Type;
  readonly outputTokens?: typeof Schema_Number.Type;
};

export const PreProcessingParsedResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      rationale: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      isValid: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({
      identifier: "PreProcessingParsedResponse",
      format: "password",
    }),
);

export type PreProcessingParsedResponse = {
  readonly rationale?: typeof Schema_String.Type;
  readonly isValid?: typeof Schema_Boolean.Type;
};

export const RawResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RawResponse", format: "password" }),
);

export type RawResponse = {
  readonly content?: typeof Schema_String.Type;
};

export const InvocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvocationType" }),
);

export type InvocationType = typeof Schema_String.Type;

export const KnowledgeBaseLookupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    knowledgeBaseId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "KnowledgeBaseLookupInput" }),
);

export type KnowledgeBaseLookupInput = {
  readonly text?: typeof Schema_String.Type;
  readonly knowledgeBaseId?: typeof Schema_String.Type;
};

export const CodeInterpreterInvocationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      files: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "CodeInterpreterInvocationInput" }),
);

export type CodeInterpreterInvocationInput = {
  readonly code?: typeof Schema_String.Type;
  readonly files?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Schema_String.Type;

export const PostProcessingParsedResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      text: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }).annotate({
      identifier: "PostProcessingParsedResponse",
      format: "password",
    }),
);

export type PostProcessingParsedResponse = {
  readonly text?: typeof Schema_String.Type;
};

export const FlowTraceNodeInputContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        document: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "document" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowTraceNodeInputContent", format: "password" }),
);

export type FlowTraceNodeInputContent = {
  readonly document: typeof Schema_Json.Type;
};

export const FlowTraceNodeInputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    outputFieldName: Schema_String.check(schemaPattern_41),
    expression: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "FlowTraceNodeInputSource", format: "password" }),
);

export type FlowTraceNodeInputSource = {
  readonly nodeName: typeof Schema_String.Type;
  readonly outputFieldName: typeof Schema_String.Type;
  readonly expression: typeof Schema_String.Type;
};

export const FlowTraceNodeOutputContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        document: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "document" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowTraceNodeOutputContent" }),
);

export type FlowTraceNodeOutputContent = {
  readonly document: typeof Schema_Json.Type;
};

export const FlowTraceNodeOutputNext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    inputFieldName: Schema_String.check(schemaPattern_41),
  }).annotate({ identifier: "FlowTraceNodeOutputNext", format: "password" }),
);

export type FlowTraceNodeOutputNext = {
  readonly nodeName: typeof Schema_String.Type;
  readonly inputFieldName: typeof Schema_String.Type;
};

export const ParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParameterType" }),
);

export type ParameterType = typeof Schema_String.Type;

export const RerankingMetadataSelectionMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RerankingMetadataSelectionMode" }),
);

export type RerankingMetadataSelectionMode = typeof Schema_String.Type;

export const ReasoningTextBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String,
    signature: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReasoningTextBlock", format: "password" }),
);

export type ReasoningTextBlock = {
  readonly text: typeof Schema_String.Type;
  readonly signature?: typeof Schema_String.Type;
};

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Parameter" }),
);

export type Parameter = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const ExecutionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionType" }),
);

export type ExecutionType = typeof Schema_String.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Source", format: "password" }),
);

export type Source = typeof Schema_String.Type;

export const ImageInputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageInputFormat" }),
);

export type ImageInputFormat = typeof Schema_String.Type;

export const ImageInputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        bytes: Schema_String.check(Schema_isMinLength(1)),
      }).annotate({ title: "bytes" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ImageInputSource" }),
);

export type ImageInputSource = {
  readonly bytes: typeof Schema_String.Type;
};

export const FieldForReranking = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fieldName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
    ),
  }).annotate({ identifier: "FieldForReranking" }),
);

export type FieldForReranking = {
  readonly fieldName: typeof Schema_String.Type;
};

export const GuardrailTopicType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailTopicType" }),
);

export type GuardrailTopicType = typeof Schema_String.Type;

export const GuardrailTopicPolicyAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailTopicPolicyAction" }),
);

export type GuardrailTopicPolicyAction = typeof Schema_String.Type;

export const GuardrailContentFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailContentFilterType" }),
);

export type GuardrailContentFilterType = typeof Schema_String.Type;

export const GuardrailContentFilterConfidence =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GuardrailContentFilterConfidence" }),
  );

export type GuardrailContentFilterConfidence = typeof Schema_String.Type;

export const GuardrailContentPolicyAction = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "GuardrailContentPolicyAction" }),
);

export type GuardrailContentPolicyAction = typeof Schema_String.Type;

export const GuardrailWordPolicyAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailWordPolicyAction" }),
);

export type GuardrailWordPolicyAction = typeof Schema_String.Type;

export const GuardrailManagedWordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailManagedWordType" }),
);

export type GuardrailManagedWordType = typeof Schema_String.Type;

export const GuardrailPiiEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailPiiEntityType" }),
);

export type GuardrailPiiEntityType = typeof Schema_String.Type;

export const GuardrailSensitiveInformationPolicyAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailSensitiveInformationPolicyAction",
    }),
  );

export type GuardrailSensitiveInformationPolicyAction =
  typeof Schema_String.Type;

export const PayloadType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PayloadType" }),
);

export type PayloadType = typeof Schema_String.Type;

export const CheckIngestedDocumentAclRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      knowledgeBaseId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      dataSourceId: Schema_String.check(
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      documentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1825),
        schemaPattern_4,
      ),
      userContext: UserContext,
    }),
);

export type CheckIngestedDocumentAclRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly documentId: typeof Schema_String.Type;
  readonly userContext: UserContext;
};

export const UpdateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionMetadata: Schema_optionalKey(
      optionalRestJsonMember(SessionMetadataMap),
    ),
    sessionIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type UpdateSessionRequest = {
  readonly sessionMetadata?: SessionMetadataMap;
  readonly sessionIdentifier: typeof Schema_String.Type;
};

export const CreateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionMetadata: Schema_optionalKey(
      optionalRestJsonMember(SessionMetadataMap),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateSessionRequest = {
  readonly sessionMetadata?: SessionMetadataMap;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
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
      schemaPattern_18,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagsMap;
};

export const CreateSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionId: Schema_String.check(schemaPattern_5),
      sessionArn: Schema_String.check(schemaPattern_8),
      sessionStatus: SessionStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreateSessionResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionStatus: SessionStatus;
  readonly createdAt: typeof Schema_String.Type;
};

export const EndSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_5),
    sessionArn: Schema_String.check(schemaPattern_8),
    sessionStatus: SessionStatus,
  }),
);

export type EndSessionResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionStatus: SessionStatus;
};

export const GetSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_5),
    sessionArn: Schema_String.check(schemaPattern_8),
    sessionStatus: SessionStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    sessionMetadata: Schema_optionalKey(
      optionalRestJsonMember(SessionMetadataMap),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type GetSessionResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionStatus: SessionStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly sessionMetadata?: SessionMetadataMap;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
};

export const UpdateSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionId: Schema_String.check(schemaPattern_5),
      sessionArn: Schema_String.check(schemaPattern_8),
      sessionStatus: SessionStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type UpdateSessionResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionStatus: SessionStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_5),
    sessionArn: Schema_String.check(schemaPattern_8),
    sessionStatus: SessionStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = {
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionArn: typeof Schema_String.Type;
  readonly sessionStatus: SessionStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const GetAgentMemoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    maxItems: Schema_optionalKey(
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
    agentId: Schema_String.check(Schema_isMaxCodePoints(10), schemaPattern_3),
    agentAliasId: Schema_String.check(
      Schema_isMaxCodePoints(10),
      schemaPattern_3,
    ),
    memoryType: MemoryType,
    memoryId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_9,
    ),
  }),
);

export type GetAgentMemoryRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxItems?: typeof Schema_Number.Type;
  readonly agentId: typeof Schema_String.Type;
  readonly agentAliasId: typeof Schema_String.Type;
  readonly memoryType: MemoryType;
  readonly memoryId: typeof Schema_String.Type;
};

export const GetDocumentContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    dataSourceId: Schema_String.check(
      Schema_isMaxCodePoints(10),
      schemaPattern_3,
    ),
    documentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1825),
      schemaPattern_4,
    ),
    outputFormat: Schema_optionalKey(
      optionalRestJsonMember(DocumentOutputFormat),
    ),
    userContext: Schema_optionalKey(optionalRestJsonMember(UserContext)),
  }),
);

export type GetDocumentContentRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly documentId: typeof Schema_String.Type;
  readonly outputFormat?: DocumentOutputFormat;
  readonly userContext?: UserContext;
};

export const StopFlowExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_12),
        ),
      ),
      status: FlowExecutionStatus,
    }),
  );

export type StopFlowExecutionResponseContent = {
  readonly executionArn?: typeof Schema_String.Type;
  readonly status: FlowExecutionStatus;
};

export const FlowExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    flowAliasIdentifier: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    flowIdentifier: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    flowVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_13,
    ),
    status: FlowExecutionStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "FlowExecutionSummary" }),
);

export type FlowExecutionSummary = {
  readonly executionArn: typeof Schema_String.Type;
  readonly flowAliasIdentifier: typeof Schema_String.Type;
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowVersion: typeof Schema_String.Type;
  readonly status: FlowExecutionStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
};

export const ListFlowExecutionEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      flowIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      flowAliasIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      executionIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      eventType: FlowExecutionEventType,
    }),
);

export type ListFlowExecutionEventsRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowAliasIdentifier: typeof Schema_String.Type;
  readonly executionIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly eventType: FlowExecutionEventType;
};

export const ListInvocationStepsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      invocationStepSummaries: Schema_Array(InvocationStepSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListInvocationStepsResponseContent = {
  readonly invocationStepSummaries: ReadonlyArray<InvocationStepSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListInvocationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      invocationSummaries: Schema_Array(InvocationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListInvocationsResponseContent = {
  readonly invocationSummaries: ReadonlyArray<InvocationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GuardrailEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(GuadrailAction)),
  }).annotate({ identifier: "GuardrailEvent" }),
);

export type GuardrailEvent = {
  readonly action?: GuadrailAction;
};

export const AgenticRetrieveMemoryRetrieveDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      inputQuery: AgenticRetrieveMessageContent,
      memoryId: Schema_String,
      namespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      namespacePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      strategyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AgenticRetrieveMemoryRetrieveDetails" }),
  );

export type AgenticRetrieveMemoryRetrieveDetails = {
  readonly inputQuery: AgenticRetrieveMessageContent;
  readonly memoryId: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
  readonly namespacePath?: typeof Schema_String.Type;
  readonly strategyId?: typeof Schema_String.Type;
};

export const AgenticRetrieveMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: AgenticRetrieveMessageContent,
    role: ConversationRole,
  }).annotate({ identifier: "AgenticRetrieveMessage" }),
);

export type AgenticRetrieveMessage = {
  readonly content: AgenticRetrieveMessageContent;
  readonly role: ConversationRole;
};

export const AgenticRetrievePolicyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bedrockGuardrailConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveBedrockGuardrailConfiguration),
      ),
    }).annotate({ identifier: "AgenticRetrievePolicyConfiguration" }),
  );

export type AgenticRetrievePolicyConfiguration = {
  readonly bedrockGuardrailConfiguration?: AgenticRetrieveBedrockGuardrailConfiguration;
};

export const QueryGenerationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: InputQueryType,
    text: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20000),
      schemaPattern_26,
    ),
  }).annotate({ identifier: "QueryGenerationInput", format: "password" }),
);

export type QueryGenerationInput = {
  readonly type: InputQueryType;
  readonly text: typeof Schema_String.Type;
};

export const GeneratedQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(GeneratedQueryType)),
    sql: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GeneratedQuery", format: "password" }),
);

export type GeneratedQuery = {
  readonly type?: GeneratedQueryType;
  readonly sql?: typeof Schema_String.Type;
};

export const Memory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sessionSummary: MemorySessionSummary,
      }).annotate({ title: "sessionSummary" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Memory" }),
);

export type Memory = {
  readonly sessionSummary: MemorySessionSummary;
};

export const FlowExecutionError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(FlowExecutionErrorType)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FlowExecutionError" }),
);

export type FlowExecutionError = {
  readonly nodeName?: typeof Schema_String.Type;
  readonly error?: FlowExecutionErrorType;
  readonly message?: typeof Schema_String.Type;
};

export const BedrockModelConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    performanceConfig: Schema_optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
  }).annotate({ identifier: "BedrockModelConfigurations" }),
);

export type BedrockModelConfigurations = {
  readonly performanceConfig?: PerformanceConfiguration;
};

export const ModelPerformanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      performanceConfig: Schema_optionalKey(
        optionalRestJsonMember(PerformanceConfiguration),
      ),
    }).annotate({ identifier: "ModelPerformanceConfiguration" }),
);

export type ModelPerformanceConfiguration = {
  readonly performanceConfig?: PerformanceConfiguration;
};

export const InlineBedrockModelConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      performanceConfig: Schema_optionalKey(
        optionalRestJsonMember(PerformanceConfiguration),
      ),
    }).annotate({ identifier: "InlineBedrockModelConfigurations" }),
  );

export type InlineBedrockModelConfigurations = {
  readonly performanceConfig?: PerformanceConfiguration;
};

export const FlowInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    nodeOutputName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    content: FlowInputContent,
    nodeInputName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
  }).annotate({ identifier: "FlowInput" }),
);

export type FlowInput = {
  readonly nodeName: typeof Schema_String.Type;
  readonly nodeOutputName?: typeof Schema_String.Type;
  readonly content: FlowInputContent;
  readonly nodeInputName?: typeof Schema_String.Type;
};

export const CollaboratorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaboratorName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_17,
    ),
    collaboratorInstruction: Schema_String.annotate({
      format: "password",
    }).check(Schema_isMinLength(1), Schema_isMaxCodePoints(4000)),
    agentAliasArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_31),
      ),
    ),
    relayConversationHistory: Schema_optionalKey(
      optionalRestJsonMember(RelayConversationHistory),
    ),
  }).annotate({ identifier: "CollaboratorConfiguration" }),
);

export type CollaboratorConfiguration = {
  readonly collaboratorName: typeof Schema_String.Type;
  readonly collaboratorInstruction: typeof Schema_String.Type;
  readonly agentAliasArn?: typeof Schema_String.Type;
  readonly relayConversationHistory?: RelayConversationHistory;
};

export const CustomOrchestration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executor: Schema_optionalKey(optionalRestJsonMember(OrchestrationExecutor)),
  }).annotate({ identifier: "CustomOrchestration" }),
);

export type CustomOrchestration = {
  readonly executor?: OrchestrationExecutor;
};

export const InputPrompt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        textPrompt: TextPrompt,
      }).annotate({ title: "textPrompt" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InputPrompt" }),
);

export type InputPrompt = {
  readonly textPrompt: TextPrompt;
};

export const OptimizedPrompt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        textPrompt: TextPrompt,
      }).annotate({ title: "textPrompt" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OptimizedPrompt" }),
);

export type OptimizedPrompt = {
  readonly textPrompt: TextPrompt;
};

export const RerankQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: RerankQueryContentType,
    textQuery: RerankTextDocument,
  }).annotate({ identifier: "RerankQuery", format: "password" }),
);

export type RerankQuery = {
  readonly type: RerankQueryContentType;
  readonly textQuery: RerankTextDocument;
};

export const FilePart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    files: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OutputFile).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "FilePart" }),
);

export type FilePart = {
  readonly files?: ReadonlyArray<OutputFile>;
};

export const InlineAgentFilePart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    files: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OutputFile).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "InlineAgentFilePart" }),
);

export type InlineAgentFilePart = {
  readonly files?: ReadonlyArray<OutputFile>;
};

export const FlowCompletionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    completionReason: FlowCompletionReason,
  }).annotate({ identifier: "FlowCompletionEvent", format: "password" }),
);

export type FlowCompletionEvent = {
  readonly completionReason: FlowCompletionReason;
};

export const FlowMultiTurnInputRequestEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nodeName: Schema_String.check(schemaPattern_27),
      nodeType: NodeType,
      content: FlowMultiTurnInputContent,
    }).annotate({
      identifier: "FlowMultiTurnInputRequestEvent",
      format: "password",
    }),
);

export type FlowMultiTurnInputRequestEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly nodeType: NodeType;
  readonly content: FlowMultiTurnInputContent;
};

export const FlowOutputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    nodeType: NodeType,
    content: FlowOutputContent,
  }).annotate({ identifier: "FlowOutputEvent", format: "password" }),
);

export type FlowOutputEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly nodeType: NodeType;
  readonly content: FlowOutputContent;
};

export const TextToSqlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: TextToSqlConfigurationType,
    knowledgeBaseConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TextToSqlKnowledgeBaseConfiguration),
    ),
  }).annotate({ identifier: "TextToSqlConfiguration" }),
);

export type TextToSqlConfiguration = {
  readonly type: TextToSqlConfigurationType;
  readonly knowledgeBaseConfiguration?: TextToSqlKnowledgeBaseConfiguration;
};

export const ActionGroupExecutor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        lambda: Schema_String.check(
          Schema_isMaxCodePoints(2048),
          schemaPattern_30,
        ),
      }).annotate({ title: "lambda" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        s3: S3Identifier,
      }).annotate({ title: "s3" }),
      Schema_Struct({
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

export const PromptConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    promptType: Schema_optionalKey(optionalRestJsonMember(PromptType)),
    promptCreationMode: Schema_optionalKey(
      optionalRestJsonMember(CreationMode),
    ),
    promptState: Schema_optionalKey(optionalRestJsonMember(PromptState)),
    basePromptTemplate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100000),
        ),
      ),
    ),
    inferenceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InferenceConfiguration),
    ),
    parserMode: Schema_optionalKey(optionalRestJsonMember(CreationMode)),
    foundationModel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    additionalModelRequestFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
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
  readonly additionalModelRequestFields?: typeof Schema_Json.Type;
};

export const ModelInvocationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
    text: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(PromptType)),
    overrideLambda: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    promptCreationMode: Schema_optionalKey(
      optionalRestJsonMember(CreationMode),
    ),
    inferenceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InferenceConfiguration),
    ),
    parserMode: Schema_optionalKey(optionalRestJsonMember(CreationMode)),
    foundationModel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "ModelInvocationInput", format: "password" }),
);

export type ModelInvocationInput = {
  readonly traceId?: typeof Schema_String.Type;
  readonly text?: typeof Schema_String.Type;
  readonly type?: PromptType;
  readonly overrideLambda?: typeof Schema_String.Type;
  readonly promptCreationMode?: CreationMode;
  readonly inferenceConfiguration?: InferenceConfiguration;
  readonly parserMode?: CreationMode;
  readonly foundationModel?: typeof Schema_String.Type;
};

export const ConditionResultEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    satisfiedConditions: Schema_Array(SatisfiedCondition).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "ConditionResultEvent", format: "password" }),
);

export type ConditionResultEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly satisfiedConditions: ReadonlyArray<SatisfiedCondition>;
};

export const NodeFailureEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    errorCode: NodeErrorCode,
    errorMessage: Schema_String,
  }).annotate({ identifier: "NodeFailureEvent", format: "password" }),
);

export type NodeFailureEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly errorCode: NodeErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const FlowFailureEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestamp: Schema_String.annotate({ format: "date-time" }),
    errorCode: FlowErrorCode,
    errorMessage: Schema_String,
  }).annotate({ identifier: "FlowFailureEvent", format: "password" }),
);

export type FlowFailureEvent = {
  readonly timestamp: typeof Schema_String.Type;
  readonly errorCode: FlowErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const RerankDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: RerankDocumentType,
    textDocument: Schema_optionalKey(
      optionalRestJsonMember(RerankTextDocument),
    ),
    jsonDocument: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "RerankDocument", format: "password" }),
);

export type RerankDocument = {
  readonly type: RerankDocumentType;
  readonly textDocument?: RerankTextDocument;
  readonly jsonDocument?: typeof Schema_Json.Type;
};

export const InputImage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: InputImageFormat,
    inlineContent: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5242880),
    ),
  }).annotate({ identifier: "InputImage" }),
);

export type InputImage = {
  readonly format: InputImageFormat;
  readonly inlineContent: typeof Schema_String.Type;
};

export const RetrievalResultLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: RetrievalResultLocationType,
    s3Location: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultS3Location),
    ),
    webLocation: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultWebLocation),
    ),
    confluenceLocation: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultConfluenceLocation),
    ),
    salesforceLocation: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultSalesforceLocation),
    ),
    sharePointLocation: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultSharePointLocation),
    ),
    customDocumentLocation: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultCustomDocumentLocation),
    ),
    kendraDocumentLocation: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultKendraDocumentLocation),
    ),
    sqlLocation: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultSqlLocation),
    ),
    oneDriveLocation: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultOneDriveLocation),
    ),
    googleDriveLocation: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultGoogleDriveLocation),
    ),
  }).annotate({ identifier: "RetrievalResultLocation", format: "password" }),
);

export type RetrievalResultLocation = {
  readonly type: RetrievalResultLocationType;
  readonly s3Location?: RetrievalResultS3Location;
  readonly webLocation?: RetrievalResultWebLocation;
  readonly confluenceLocation?: RetrievalResultConfluenceLocation;
  readonly salesforceLocation?: RetrievalResultSalesforceLocation;
  readonly sharePointLocation?: RetrievalResultSharePointLocation;
  readonly customDocumentLocation?: RetrievalResultCustomDocumentLocation;
  readonly kendraDocumentLocation?: RetrievalResultKendraDocumentLocation;
  readonly sqlLocation?: RetrievalResultSqlLocation;
  readonly oneDriveLocation?: RetrievalResultOneDriveLocation;
  readonly googleDriveLocation?: RetrievalResultGoogleDriveLocation;
};

export const AgenticRetrieveResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: RetrievalContent,
    metadata: Schema_optionalKey(
      optionalRestJsonMember(AgenticRetrieveMetadata),
    ),
    sourceRetriever: AgenticRetrieveSourceRetriever,
  }).annotate({ identifier: "AgenticRetrieveResultItem" }),
);

export type AgenticRetrieveResultItem = {
  readonly content: RetrievalContent;
  readonly metadata?: AgenticRetrieveMetadata;
  readonly sourceRetriever: AgenticRetrieveSourceRetriever;
};

export const AgenticRetrieveTraceResultItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      content: Schema_optionalKey(optionalRestJsonMember(RetrievalContent)),
      metadata: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveMetadata),
      ),
      sourceRetriever: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveSourceRetriever),
      ),
    }).annotate({ identifier: "AgenticRetrieveTraceResultItem" }),
);

export type AgenticRetrieveTraceResultItem = {
  readonly content?: RetrievalContent;
  readonly metadata?: AgenticRetrieveMetadata;
  readonly sourceRetriever?: AgenticRetrieveSourceRetriever;
};

export const AgenticRetrieveActionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      inputQuery: AgenticRetrieveMessageContent,
      sourceRetrievers: Schema_Array(AgenticRetrieveSourceRetriever),
    }).annotate({ identifier: "AgenticRetrieveActionDetails" }),
);

export type AgenticRetrieveActionDetails = {
  readonly inputQuery: AgenticRetrieveMessageContent;
  readonly sourceRetrievers: ReadonlyArray<AgenticRetrieveSourceRetriever>;
};

export const AgenticRetrieveFullDocExpansionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      documentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sourceRetriever: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveSourceRetriever),
      ),
    }).annotate({ identifier: "AgenticRetrieveFullDocExpansionDetails" }),
  );

export type AgenticRetrieveFullDocExpansionDetails = {
  readonly documentId?: typeof Schema_String.Type;
  readonly sourceRetriever?: AgenticRetrieveSourceRetriever;
};

export const AgenticRetrieveCodeExecutionDocument =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      documentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sourceRetriever: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveSourceRetriever),
      ),
    }).annotate({ identifier: "AgenticRetrieveCodeExecutionDocument" }),
  );

export type AgenticRetrieveCodeExecutionDocument = {
  readonly documentId?: typeof Schema_String.Type;
  readonly sourceRetriever?: AgenticRetrieveSourceRetriever;
};

export const BedrockFoundationModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelConfiguration: BedrockFoundationModelModelConfiguration,
    }).annotate({ identifier: "BedrockFoundationModelConfiguration" }),
  );

export type BedrockFoundationModelConfiguration = {
  readonly modelConfiguration: BedrockFoundationModelModelConfiguration;
};

export const MantleFoundationModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelConfiguration: MantleFoundationModelModelConfiguration,
    }).annotate({ identifier: "MantleFoundationModelConfiguration" }),
  );

export type MantleFoundationModelConfiguration = {
  readonly modelConfiguration: MantleFoundationModelModelConfiguration;
};

export const AgenticRetrieveBedrockRerankingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelConfiguration: AgenticRetrieveBedrockRerankingModelConfiguration,
    }).annotate({ identifier: "AgenticRetrieveBedrockRerankingConfiguration" }),
  );

export type AgenticRetrieveBedrockRerankingConfiguration = {
  readonly modelConfiguration: AgenticRetrieveBedrockRerankingModelConfiguration;
};

export const FileSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceType: FileSourceType,
    s3Location: Schema_optionalKey(optionalRestJsonMember(S3ObjectFile)),
    byteContent: Schema_optionalKey(optionalRestJsonMember(ByteContentFile)),
  }).annotate({ identifier: "FileSource" }),
);

export type FileSource = {
  readonly sourceType: FileSourceType;
  readonly s3Location?: S3ObjectFile;
  readonly byteContent?: ByteContentFile;
};

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    role: ConversationRole,
    content: Schema_Array(ContentBlock),
  }).annotate({ identifier: "Message" }),
);

export type Message = {
  readonly role: ConversationRole;
  readonly content: ReadonlyArray<ContentBlock>;
};

export const FlowInputField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_27),
    content: FlowExecutionContent,
  }).annotate({ identifier: "FlowInputField", format: "password" }),
);

export type FlowInputField = {
  readonly name: typeof Schema_String.Type;
  readonly content: FlowExecutionContent;
};

export const FlowOutputField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_27),
    content: FlowExecutionContent,
  }).annotate({ identifier: "FlowOutputField", format: "password" }),
);

export type FlowOutputField = {
  readonly name: typeof Schema_String.Type;
  readonly content: FlowExecutionContent;
};

export const NodeOutputField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_27),
    content: NodeExecutionContent,
    next: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NodeOutputNext)),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(FlowNodeIODataType)),
  }).annotate({ identifier: "NodeOutputField", format: "password" }),
);

export type NodeOutputField = {
  readonly name: typeof Schema_String.Type;
  readonly content: NodeExecutionContent;
  readonly next?: ReadonlyArray<NodeOutputNext>;
  readonly type?: FlowNodeIODataType;
};

export const BedrockRerankingModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_35,
      ),
      additionalModelRequestFields: Schema_optionalKey(
        optionalRestJsonMember(AdditionalModelRequestFields),
      ),
    }).annotate({ identifier: "BedrockRerankingModelConfiguration" }),
  );

export type BedrockRerankingModelConfiguration = {
  readonly modelArn: typeof Schema_String.Type;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
};

export const VectorSearchBedrockRerankingModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_44,
      ),
      additionalModelRequestFields: Schema_optionalKey(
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

export const ManagedSearchBedrockRerankingModelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_44,
      ),
      additionalModelRequestFields: Schema_optionalKey(
        optionalRestJsonMember(AdditionalModelRequestFields),
      ),
    }).annotate({
      identifier: "ManagedSearchBedrockRerankingModelConfiguration",
    }),
  );

export type ManagedSearchBedrockRerankingModelConfiguration = {
  readonly modelArn: typeof Schema_String.Type;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
};

export const RetrievalFilter: Schema_Codec<RetrievalFilter> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          equals: FilterAttribute,
        }).annotate({ title: "equals" }),
        Schema_Struct({
          notEquals: FilterAttribute,
        }).annotate({ title: "notEquals" }),
        Schema_Struct({
          greaterThan: FilterAttribute,
        }).annotate({ title: "greaterThan" }),
        Schema_Struct({
          greaterThanOrEquals: FilterAttribute,
        }).annotate({ title: "greaterThanOrEquals" }),
        Schema_Struct({
          lessThan: FilterAttribute,
        }).annotate({ title: "lessThan" }),
        Schema_Struct({
          lessThanOrEquals: FilterAttribute,
        }).annotate({ title: "lessThanOrEquals" }),
        Schema_Struct({
          in: FilterAttribute,
        }).annotate({ title: "in" }),
        Schema_Struct({
          notIn: FilterAttribute,
        }).annotate({ title: "notIn" }),
        Schema_Struct({
          startsWith: FilterAttribute,
        }).annotate({ title: "startsWith" }),
        Schema_Struct({
          listContains: FilterAttribute,
        }).annotate({ title: "listContains" }),
        Schema_Struct({
          stringContains: FilterAttribute,
        }).annotate({ title: "stringContains" }),
        Schema_Struct({
          andAll: Schema_Array(
            Schema_suspend(
              (): Schema_Codec<RetrievalFilter> => RetrievalFilter,
            ),
          ).check(Schema_isMinLength(2)),
        }).annotate({ title: "andAll" }),
        Schema_Struct({
          orAll: Schema_Array(
            Schema_suspend(
              (): Schema_Codec<RetrievalFilter> => RetrievalFilter,
            ),
          ).check(Schema_isMinLength(2)),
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

export const RetrievalResultContentColumn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      columnName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      columnValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      type: Schema_optionalKey(
        optionalRestJsonMember(RetrievalResultContentColumnType),
      ),
    }).annotate({
      identifier: "RetrievalResultContentColumn",
      format: "password",
    }),
);

export type RetrievalResultContentColumn = {
  readonly columnName?: typeof Schema_String.Type;
  readonly columnValue?: typeof Schema_String.Type;
  readonly type?: RetrievalResultContentColumnType;
};

export const ExternalSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceType: ExternalSourceType,
    s3Location: Schema_optionalKey(optionalRestJsonMember(S3ObjectDoc)),
    byteContent: Schema_optionalKey(optionalRestJsonMember(ByteContentDoc)),
  }).annotate({ identifier: "ExternalSource" }),
);

export type ExternalSource = {
  readonly sourceType: ExternalSourceType;
  readonly s3Location?: S3ObjectDoc;
  readonly byteContent?: ByteContentDoc;
};

export const TextResponsePart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    span: Schema_optionalKey(optionalRestJsonMember(Span)),
  }).annotate({ identifier: "TextResponsePart", format: "password" }),
);

export type TextResponsePart = {
  readonly text?: typeof Schema_String.Type;
  readonly span?: Span;
};

export const AgenticRetrieveCitation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startIndex: Schema_Number.check(Schema_isFinite()),
    endIndex: Schema_Number.check(Schema_isFinite()),
    references: Schema_Array(AgenticRetrieveCitationReference),
  }).annotate({ identifier: "AgenticRetrieveCitation" }),
);

export type AgenticRetrieveCitation = {
  readonly startIndex: typeof Schema_Number.Type;
  readonly endIndex: typeof Schema_Number.Type;
  readonly references: ReadonlyArray<AgenticRetrieveCitationReference>;
};

export const AgenticRetrieveSourceMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      retrievalType: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveType),
      ),
    }).annotate({ identifier: "AgenticRetrieveSourceMetadata" }),
);

export type AgenticRetrieveSourceMetadata = {
  readonly identifier?: typeof Schema_String.Type;
  readonly retrievalType?: AgenticRetrieveType;
};

export const FunctionInvocationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionGroup: Schema_String,
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FunctionParameter)),
    ),
    function: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    actionInvocationType: Schema_optionalKey(
      optionalRestJsonMember(ActionInvocationType),
    ),
    agentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    collaboratorName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
      ),
    ),
  }).annotate({ identifier: "FunctionInvocationInput" }),
);

export type FunctionInvocationInput = {
  readonly actionGroup: typeof Schema_String.Type;
  readonly parameters?: ReadonlyArray<FunctionParameter>;
  readonly function?: typeof Schema_String.Type;
  readonly actionInvocationType?: ActionInvocationType;
  readonly agentId?: typeof Schema_String.Type;
  readonly collaboratorName?: typeof Schema_String.Type;
};

export const AgenticRetrieveGuardrailWarning = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String,
      version: Schema_String,
      action: GuardrailAction,
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AgenticRetrieveGuardrailWarning" }),
);

export type AgenticRetrieveGuardrailWarning = {
  readonly id: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly action: GuardrailAction;
  readonly message?: typeof Schema_String.Type;
};

export const CustomOrchestrationTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
    event: Schema_optionalKey(
      optionalRestJsonMember(CustomOrchestrationTraceEvent),
    ),
  }).annotate({ identifier: "CustomOrchestrationTrace", format: "password" }),
);

export type CustomOrchestrationTrace = {
  readonly traceId?: typeof Schema_String.Type;
  readonly event?: CustomOrchestrationTraceEvent;
};

export const FlowTraceConditionNodeResultEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nodeName: Schema_String.check(schemaPattern_27),
      timestamp: Schema_String.annotate({ format: "date-time" }),
      satisfiedConditions: Schema_Array(FlowTraceCondition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    }).annotate({
      identifier: "FlowTraceConditionNodeResultEvent",
      format: "password",
    }),
  );

export type FlowTraceConditionNodeResultEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly satisfiedConditions: ReadonlyArray<FlowTraceCondition>;
};

export const AgenticRetrieveMemoryMetadataFilterRight =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          metadataValue: AgenticRetrieveMemoryMetadataValue,
        }).annotate({ title: "metadataValue" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AgenticRetrieveMemoryMetadataFilterRight" }),
  );

export type AgenticRetrieveMemoryMetadataFilterRight = {
  readonly metadataValue: AgenticRetrieveMemoryMetadataValue;
};

export const DocumentAclUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    type: DocumentAclMembershipType,
  }).annotate({ identifier: "DocumentAclUser" }),
);

export type DocumentAclUser = {
  readonly id: typeof Schema_String.Type;
  readonly type: DocumentAclMembershipType;
};

export const DocumentAclGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4,
    ),
    type: DocumentAclMembershipType,
  }).annotate({ identifier: "DocumentAclGroup" }),
);

export type DocumentAclGroup = {
  readonly id: typeof Schema_String.Type;
  readonly type: DocumentAclMembershipType;
};

export const NodeInputExecutionChainItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nodeName: Schema_String.check(schemaPattern_27),
      index: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      type: FlowControlNodeType,
    }).annotate({ identifier: "NodeInputExecutionChainItem" }),
);

export type NodeInputExecutionChainItem = {
  readonly nodeName: typeof Schema_String.Type;
  readonly index?: typeof Schema_Number.Type;
  readonly type: FlowControlNodeType;
};

export const FlowTraceNodeInputExecutionChainItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nodeName: Schema_String.check(schemaPattern_27),
      index: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      type: FlowControlNodeType,
    }).annotate({
      identifier: "FlowTraceNodeInputExecutionChainItem",
      format: "password",
    }),
  );

export type FlowTraceNodeInputExecutionChainItem = {
  readonly nodeName: typeof Schema_String.Type;
  readonly index?: typeof Schema_Number.Type;
  readonly type: FlowControlNodeType;
};

export const ImageSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        bytes: Schema_String.check(Schema_isMinLength(1)),
      }).annotate({ title: "bytes" }),
      Schema_Struct({
        s3Location: S3Location,
      }).annotate({ title: "s3Location" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ImageSource" }),
);

export type ImageSource =
  | {
      readonly bytes: typeof Schema_String.Type;
    }
  | {
      readonly s3Location: S3Location;
    };

export const MetadataAttributeSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_42,
    ),
    type: AttributeType,
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_42,
    ),
  }).annotate({ identifier: "MetadataAttributeSchema", format: "password" }),
);

export type MetadataAttributeSchema = {
  readonly key: typeof Schema_String.Type;
  readonly type: AttributeType;
  readonly description: typeof Schema_String.Type;
};

export const InferenceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    textInferenceConfig: Schema_optionalKey(
      optionalRestJsonMember(TextInferenceConfig),
    ),
  }).annotate({ identifier: "InferenceConfig" }),
);

export type InferenceConfig = {
  readonly textInferenceConfig?: TextInferenceConfig;
};

export const QueryTransformationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: QueryTransformationType,
    }).annotate({ identifier: "QueryTransformationConfiguration" }),
  );

export type QueryTransformationConfiguration = {
  readonly type: QueryTransformationType;
};

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    totalTimeMs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    operationTotalTimeMs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    clientRequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    usage: Schema_optionalKey(optionalRestJsonMember(Usage)),
  }).annotate({ identifier: "Metadata", format: "password" }),
);

export type Metadata = {
  readonly startTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly totalTimeMs?: typeof Schema_Number.Type;
  readonly operationTotalTimeMs?: typeof Schema_Number.Type;
  readonly clientRequestId?: typeof Schema_String.Type;
  readonly usage?: Usage;
};

export const FlowTraceNodeOutputField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeOutputName: Schema_String.check(schemaPattern_27),
    content: FlowTraceNodeOutputContent,
    next: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FlowTraceNodeOutputNext)),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(FlowNodeIODataType)),
  }).annotate({ identifier: "FlowTraceNodeOutputField", format: "password" }),
);

export type FlowTraceNodeOutputField = {
  readonly nodeOutputName: typeof Schema_String.Type;
  readonly content: FlowTraceNodeOutputContent;
  readonly next?: ReadonlyArray<FlowTraceNodeOutputNext>;
  readonly type?: FlowNodeIODataType;
};

export const ParameterDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    type: ParameterType,
    required: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ParameterDetail" }),
);

export type ParameterDetail = {
  readonly description?: typeof Schema_String.Type;
  readonly type: ParameterType;
  readonly required?: typeof Schema_Boolean.Type;
};

export const ReasoningContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        reasoningText: ReasoningTextBlock,
      }).annotate({ title: "reasoningText" }),
      Schema_Struct({
        redactedContent: Schema_String,
      }).annotate({ title: "redactedContent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReasoningContentBlock", format: "password" }),
);

export type ReasoningContentBlock =
  | {
      readonly reasoningText: ReasoningTextBlock;
    }
  | {
      readonly redactedContent: typeof Schema_String.Type;
    };

export const PropertyParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    properties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Parameter)),
    ),
  }).annotate({ identifier: "PropertyParameters" }),
);

export type PropertyParameters = {
  readonly properties?: ReadonlyArray<Parameter>;
};

export const ContentMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Parameter)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ContentMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContentMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<Parameter>>
>;

export const RepromptResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    source: Schema_optionalKey(optionalRestJsonMember(Source)),
  }).annotate({ identifier: "RepromptResponse", format: "password" }),
);

export type RepromptResponse = {
  readonly text?: typeof Schema_String.Type;
  readonly source?: Source;
};

export const ImageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: ImageInputFormat,
    source: ImageInputSource,
  }).annotate({ identifier: "ImageInput" }),
);

export type ImageInput = {
  readonly format: ImageInputFormat;
  readonly source: ImageInputSource;
};

export const RerankingMetadataSelectiveModeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          fieldsToInclude: Schema_Array(FieldForReranking)
            .annotate({ format: "password" })
            .check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        }).annotate({ title: "fieldsToInclude" }),
        Schema_Struct({
          fieldsToExclude: Schema_Array(FieldForReranking)
            .annotate({ format: "password" })
            .check(Schema_isMinLength(1), Schema_isMaxLength(100)),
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

export const GuardrailTopic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(GuardrailTopicType)),
    action: Schema_optionalKey(
      optionalRestJsonMember(GuardrailTopicPolicyAction),
    ),
  }).annotate({ identifier: "GuardrailTopic", format: "password" }),
);

export type GuardrailTopic = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: GuardrailTopicType;
  readonly action?: GuardrailTopicPolicyAction;
};

export const GuardrailContentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(
      optionalRestJsonMember(GuardrailContentFilterType),
    ),
    confidence: Schema_optionalKey(
      optionalRestJsonMember(GuardrailContentFilterConfidence),
    ),
    action: Schema_optionalKey(
      optionalRestJsonMember(GuardrailContentPolicyAction),
    ),
  }).annotate({ identifier: "GuardrailContentFilter", format: "password" }),
);

export type GuardrailContentFilter = {
  readonly type?: GuardrailContentFilterType;
  readonly confidence?: GuardrailContentFilterConfidence;
  readonly action?: GuardrailContentPolicyAction;
};

export const GuardrailCustomWord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    match: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    action: Schema_optionalKey(
      optionalRestJsonMember(GuardrailWordPolicyAction),
    ),
  }).annotate({ identifier: "GuardrailCustomWord", format: "password" }),
);

export type GuardrailCustomWord = {
  readonly match?: typeof Schema_String.Type;
  readonly action?: GuardrailWordPolicyAction;
};

export const GuardrailManagedWord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    match: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(GuardrailManagedWordType)),
    action: Schema_optionalKey(
      optionalRestJsonMember(GuardrailWordPolicyAction),
    ),
  }).annotate({ identifier: "GuardrailManagedWord", format: "password" }),
);

export type GuardrailManagedWord = {
  readonly match?: typeof Schema_String.Type;
  readonly type?: GuardrailManagedWordType;
  readonly action?: GuardrailWordPolicyAction;
};

export const GuardrailPiiEntityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(GuardrailPiiEntityType)),
    match: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    action: Schema_optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationPolicyAction),
    ),
  }).annotate({ identifier: "GuardrailPiiEntityFilter", format: "password" }),
);

export type GuardrailPiiEntityFilter = {
  readonly type?: GuardrailPiiEntityType;
  readonly match?: typeof Schema_String.Type;
  readonly action?: GuardrailSensitiveInformationPolicyAction;
};

export const GuardrailRegexFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    regex: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    match: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    action: Schema_optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationPolicyAction),
    ),
  }).annotate({ identifier: "GuardrailRegexFilter", format: "password" }),
);

export type GuardrailRegexFilter = {
  readonly name?: typeof Schema_String.Type;
  readonly regex?: typeof Schema_String.Type;
  readonly match?: typeof Schema_String.Type;
  readonly action?: GuardrailSensitiveInformationPolicyAction;
};

export const ListSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionSummaries: Schema_Array(SessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListSessionsResponseContent = {
  readonly sessionSummaries: ReadonlyArray<SessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFlowExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flowExecutionSummaries: Schema_Array(FlowExecutionSummary).check(
        Schema_isMaxLength(10),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListFlowExecutionsResponseContent = {
  readonly flowExecutionSummaries: ReadonlyArray<FlowExecutionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GenerateQueryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GeneratedQuery).check(Schema_isMinLength(0)),
        ),
      ),
    }),
);

export type GenerateQueryResponseContent = {
  readonly queries?: ReadonlyArray<GeneratedQuery>;
};

export const GetAgentMemoryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      memoryContents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Memory)),
      ),
    }),
);

export type GetAgentMemoryResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly memoryContents?: ReadonlyArray<Memory>;
};

export const GetFlowExecutionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      executionArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      status: FlowExecutionStatus,
      startedAt: Schema_String.annotate({ format: "date-time" }),
      endedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FlowExecutionError)),
      ),
      flowAliasIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      flowIdentifier: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      flowVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_13,
      ),
    }),
);

export type GetFlowExecutionResponseContent = {
  readonly executionArn: typeof Schema_String.Type;
  readonly status: FlowExecutionStatus;
  readonly startedAt: typeof Schema_String.Type;
  readonly endedAt?: typeof Schema_String.Type;
  readonly errors?: ReadonlyArray<FlowExecutionError>;
  readonly flowAliasIdentifier: typeof Schema_String.Type;
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowVersion: typeof Schema_String.Type;
};

export const InvokeFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowIdentifier: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    flowAliasIdentifier: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    inputs: Schema_Array(FlowInput).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    enableTrace: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    modelPerformanceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ModelPerformanceConfiguration),
    ),
    executionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type InvokeFlowRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowAliasIdentifier: typeof Schema_String.Type;
  readonly inputs: ReadonlyArray<FlowInput>;
  readonly enableTrace?: typeof Schema_Boolean.Type;
  readonly modelPerformanceConfiguration?: ModelPerformanceConfiguration;
  readonly executionId?: typeof Schema_String.Type;
};

export const StartFlowExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowIdentifier: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    flowAliasIdentifier: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    flowExecutionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(36), schemaPattern_20),
      ),
    ),
    inputs: Schema_Array(FlowInput).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    modelPerformanceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ModelPerformanceConfiguration),
    ),
  }),
);

export type StartFlowExecutionRequest = {
  readonly flowIdentifier: typeof Schema_String.Type;
  readonly flowAliasIdentifier: typeof Schema_String.Type;
  readonly flowExecutionName?: typeof Schema_String.Type;
  readonly inputs: ReadonlyArray<FlowInput>;
  readonly modelPerformanceConfiguration?: ModelPerformanceConfiguration;
};

export const OptimizePromptRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    input: InputPrompt,
    targetModelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_19,
    ),
  }),
);

export type OptimizePromptRequest = {
  readonly input: InputPrompt;
  readonly targetModelId: typeof Schema_String.Type;
};

export const OptimizedPromptEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optimizedPrompt: Schema_optionalKey(
      optionalRestJsonMember(OptimizedPrompt),
    ),
  }).annotate({ identifier: "OptimizedPromptEvent", format: "password" }),
);

export type OptimizedPromptEvent = {
  readonly optimizedPrompt?: OptimizedPrompt;
};

export const TransformationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      mode: QueryTransformationMode,
      textToSqlConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TextToSqlConfiguration),
      ),
    }).annotate({ identifier: "TransformationConfiguration" }),
);

export type TransformationConfiguration = {
  readonly mode: QueryTransformationMode;
  readonly textToSqlConfiguration?: TextToSqlConfiguration;
};

export const PromptOverrideConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      promptConfigurations: Schema_Array(PromptConfiguration).check(
        Schema_isMaxLength(10),
      ),
      overrideLambda: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_30),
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

export const RerankSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: RerankSourceType,
    inlineDocumentSource: RerankDocument,
  }).annotate({ identifier: "RerankSource", format: "password" }),
);

export type RerankSource = {
  readonly type: RerankSourceType;
  readonly inlineDocumentSource: RerankDocument;
};

export const RerankResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    index: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    relevanceScore: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
    document: Schema_optionalKey(optionalRestJsonMember(RerankDocument)),
  }).annotate({ identifier: "RerankResult" }),
);

export type RerankResult = {
  readonly index: typeof Schema_Number.Type;
  readonly relevanceScore: typeof Schema_Number.Type;
  readonly document?: RerankDocument;
};

export const KnowledgeBaseQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<KnowledgeBaseQueryType> => KnowledgeBaseQueryType,
        ).annotate({ default: "TEXT" }),
      ),
    ),
    text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          Schema_isMaxCodePoints(20000),
        ),
      ),
    ),
    image: Schema_optionalKey(optionalRestJsonMember(InputImage)),
  }).annotate({ identifier: "KnowledgeBaseQuery", format: "password" }),
);

export type KnowledgeBaseQuery = {
  readonly type?: KnowledgeBaseQueryType;
  readonly text?: typeof Schema_String.Type;
  readonly image?: InputImage;
};

export const AgenticRetrieveCodeExecutionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      documents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AgenticRetrieveCodeExecutionDocument),
        ),
      ),
    }).annotate({ identifier: "AgenticRetrieveCodeExecutionDetails" }),
  );

export type AgenticRetrieveCodeExecutionDetails = {
  readonly documents?: ReadonlyArray<AgenticRetrieveCodeExecutionDocument>;
};

export const FoundationModelConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: FoundationModelConfigurationType,
      bedrockFoundationModelConfiguration: Schema_optionalKey(
        optionalRestJsonMember(BedrockFoundationModelConfiguration),
      ),
      mantleFoundationModelConfiguration: Schema_optionalKey(
        optionalRestJsonMember(MantleFoundationModelConfiguration),
      ),
    }).annotate({ identifier: "FoundationModelConfiguration" }),
);

export type FoundationModelConfiguration = {
  readonly type: FoundationModelConfigurationType;
  readonly bedrockFoundationModelConfiguration?: BedrockFoundationModelConfiguration;
  readonly mantleFoundationModelConfiguration?: MantleFoundationModelConfiguration;
};

export const AgenticRetrieveRerankingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: AgenticRetrieveRerankingConfigurationType,
      bedrockRerankingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveBedrockRerankingConfiguration),
      ),
    }).annotate({ identifier: "AgenticRetrieveRerankingConfiguration" }),
  );

export type AgenticRetrieveRerankingConfiguration = {
  readonly type: AgenticRetrieveRerankingConfigurationType;
  readonly bedrockRerankingConfiguration?: AgenticRetrieveBedrockRerankingConfiguration;
};

export const InputFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    source: FileSource,
    useCase: FileUseCase,
  }).annotate({ identifier: "InputFile" }),
);

export type InputFile = {
  readonly name: typeof Schema_String.Type;
  readonly source: FileSource;
  readonly useCase: FileUseCase;
};

export const ConversationHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messages: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Message))),
  }).annotate({ identifier: "ConversationHistory" }),
);

export type ConversationHistory = {
  readonly messages?: ReadonlyArray<Message>;
};

export const FlowExecutionInputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    fields: Schema_Array(FlowInputField).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "FlowExecutionInputEvent", format: "password" }),
);

export type FlowExecutionInputEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<FlowInputField>;
};

export const FlowExecutionOutputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    fields: Schema_Array(FlowOutputField).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "FlowExecutionOutputEvent", format: "password" }),
);

export type FlowExecutionOutputEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<FlowOutputField>;
};

export const NodeOutputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    fields: Schema_Array(NodeOutputField).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
  }).annotate({ identifier: "NodeOutputEvent", format: "password" }),
);

export type NodeOutputEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<NodeOutputField>;
};

export const BedrockRerankingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      numberOfResults: Schema_optionalKey(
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
      modelConfiguration: BedrockRerankingModelConfiguration,
    }).annotate({ identifier: "BedrockRerankingConfiguration" }),
);

export type BedrockRerankingConfiguration = {
  readonly numberOfResults?: typeof Schema_Number.Type;
  readonly modelConfiguration: BedrockRerankingModelConfiguration;
};

export const RetrievalOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filter: Schema_optionalKey(optionalRestJsonMember(RetrievalFilter)),
    maxNumberOfResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RetrievalOverrides" }),
);

export type RetrievalOverrides = {
  readonly filter?: RetrievalFilter;
  readonly maxNumberOfResults?: typeof Schema_Number.Type;
};

export const RetrievalResultContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultContentType),
    ),
    text: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ default: "" })),
    ),
    byteContent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    video: Schema_optionalKey(optionalRestJsonMember(VideoSegment)),
    audio: Schema_optionalKey(optionalRestJsonMember(AudioSegment)),
    row: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RetrievalResultContentColumn).annotate({
          format: "password",
        }),
      ),
    ),
  }).annotate({ identifier: "RetrievalResultContent", format: "password" }),
);

export type RetrievalResultContent = {
  readonly type?: RetrievalResultContentType;
  readonly text?: typeof Schema_String.Type;
  readonly byteContent?: typeof Schema_String.Type;
  readonly video?: VideoSegment;
  readonly audio?: AudioSegment;
  readonly row?: ReadonlyArray<RetrievalResultContentColumn>;
};

export const GeneratedResponsePart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    textResponsePart: Schema_optionalKey(
      optionalRestJsonMember(TextResponsePart),
    ),
  }).annotate({ identifier: "GeneratedResponsePart" }),
);

export type GeneratedResponsePart = {
  readonly textResponsePart?: TextResponsePart;
};

export const AgenticRetrieveGeneratedResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      answer: Schema_String,
      citations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgenticRetrieveCitation)),
      ),
    }).annotate({ identifier: "AgenticRetrieveGeneratedResponse" }),
  );

export type AgenticRetrieveGeneratedResponse = {
  readonly answer: typeof Schema_String.Type;
  readonly citations?: ReadonlyArray<AgenticRetrieveCitation>;
};

export const AgenticRetrieveWarning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        message: AgenticRetrieveWarningMessage,
      }).annotate({ title: "message" }),
      Schema_Struct({
        guardrail: AgenticRetrieveGuardrailWarning,
      }).annotate({ title: "guardrail" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgenticRetrieveWarning" }),
);

export type AgenticRetrieveWarning =
  | {
      readonly message: AgenticRetrieveWarningMessage;
    }
  | {
      readonly guardrail: AgenticRetrieveGuardrailWarning;
    };

export const AgenticRetrieveMemoryMetadataFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      left: AgenticRetrieveMemoryMetadataFilterLeft,
      operator: AgenticRetrieveMemoryMetadataFilterOperator,
      right: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveMemoryMetadataFilterRight),
      ),
    }).annotate({ identifier: "AgenticRetrieveMemoryMetadataFilter" }),
  );

export type AgenticRetrieveMemoryMetadataFilter = {
  readonly left: AgenticRetrieveMemoryMetadataFilterLeft;
  readonly operator: AgenticRetrieveMemoryMetadataFilterOperator;
  readonly right?: AgenticRetrieveMemoryMetadataFilterRight;
};

export const DocumentAclCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conditionOperator: Schema_optionalKey(
      optionalRestJsonMember(DocumentAclMemberRelation),
    ),
    users: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DocumentAclUser).check(Schema_isMaxLength(3000)),
      ),
    ),
    groups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DocumentAclGroup).check(Schema_isMaxLength(3000)),
      ),
    ),
  }).annotate({ identifier: "DocumentAclCondition" }),
);

export type DocumentAclCondition = {
  readonly conditionOperator?: DocumentAclMemberRelation;
  readonly users?: ReadonlyArray<DocumentAclUser>;
  readonly groups?: ReadonlyArray<DocumentAclGroup>;
};

export const NodeInputField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_27),
    content: NodeExecutionContent,
    source: Schema_optionalKey(optionalRestJsonMember(NodeInputSource)),
    type: Schema_optionalKey(optionalRestJsonMember(FlowNodeIODataType)),
    category: Schema_optionalKey(optionalRestJsonMember(FlowNodeInputCategory)),
    executionChain: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NodeInputExecutionChainItem)),
    ),
  }).annotate({ identifier: "NodeInputField", format: "password" }),
);

export type NodeInputField = {
  readonly name: typeof Schema_String.Type;
  readonly content: NodeExecutionContent;
  readonly source?: NodeInputSource;
  readonly type?: FlowNodeIODataType;
  readonly category?: FlowNodeInputCategory;
  readonly executionChain?: ReadonlyArray<NodeInputExecutionChainItem>;
};

export const FlowTraceNodeInputField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeInputName: Schema_String.check(schemaPattern_27),
    content: FlowTraceNodeInputContent,
    source: Schema_optionalKey(
      optionalRestJsonMember(FlowTraceNodeInputSource),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(FlowNodeIODataType)),
    category: Schema_optionalKey(optionalRestJsonMember(FlowNodeInputCategory)),
    executionChain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FlowTraceNodeInputExecutionChainItem).annotate({
          format: "password",
        }),
      ),
    ),
  }).annotate({ identifier: "FlowTraceNodeInputField", format: "password" }),
);

export type FlowTraceNodeInputField = {
  readonly nodeInputName: typeof Schema_String.Type;
  readonly content: FlowTraceNodeInputContent;
  readonly source?: FlowTraceNodeInputSource;
  readonly type?: FlowNodeIODataType;
  readonly category?: FlowNodeInputCategory;
  readonly executionChain?: ReadonlyArray<FlowTraceNodeInputExecutionChainItem>;
};

export const ImageBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: ImageFormat,
    source: ImageSource,
  }).annotate({ identifier: "ImageBlock" }),
);

export type ImageBlock = {
  readonly format: ImageFormat;
  readonly source: ImageSource;
};

export const ImplicitFilterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metadataAttributes: Schema_Array(MetadataAttributeSchema).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_35,
      ),
    }).annotate({ identifier: "ImplicitFilterConfiguration" }),
);

export type ImplicitFilterConfiguration = {
  readonly metadataAttributes: ReadonlyArray<MetadataAttributeSchema>;
  readonly modelArn: typeof Schema_String.Type;
};

export const GenerationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    promptTemplate: Schema_optionalKey(optionalRestJsonMember(PromptTemplate)),
    guardrailConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
    inferenceConfig: Schema_optionalKey(
      optionalRestJsonMember(InferenceConfig),
    ),
    additionalModelRequestFields: Schema_optionalKey(
      optionalRestJsonMember(AdditionalModelRequestFields),
    ),
    performanceConfig: Schema_optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
  }).annotate({ identifier: "GenerationConfiguration" }),
);

export type GenerationConfiguration = {
  readonly promptTemplate?: PromptTemplate;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly inferenceConfig?: InferenceConfig;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
  readonly performanceConfig?: PerformanceConfiguration;
};

export const ExternalSourcesGenerationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      promptTemplate: Schema_optionalKey(
        optionalRestJsonMember(PromptTemplate),
      ),
      guardrailConfiguration: Schema_optionalKey(
        optionalRestJsonMember(GuardrailConfiguration),
      ),
      inferenceConfig: Schema_optionalKey(
        optionalRestJsonMember(InferenceConfig),
      ),
      additionalModelRequestFields: Schema_optionalKey(
        optionalRestJsonMember(AdditionalModelRequestFields),
      ),
      performanceConfig: Schema_optionalKey(
        optionalRestJsonMember(PerformanceConfiguration),
      ),
    }).annotate({ identifier: "ExternalSourcesGenerationConfiguration" }),
  );

export type ExternalSourcesGenerationConfiguration = {
  readonly promptTemplate?: PromptTemplate;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly inferenceConfig?: InferenceConfig;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
  readonly performanceConfig?: PerformanceConfiguration;
};

export const OrchestrationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    promptTemplate: Schema_optionalKey(optionalRestJsonMember(PromptTemplate)),
    inferenceConfig: Schema_optionalKey(
      optionalRestJsonMember(InferenceConfig),
    ),
    additionalModelRequestFields: Schema_optionalKey(
      optionalRestJsonMember(AdditionalModelRequestFields),
    ),
    queryTransformationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QueryTransformationConfiguration),
    ),
    performanceConfig: Schema_optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
  }).annotate({ identifier: "OrchestrationConfiguration" }),
);

export type OrchestrationConfiguration = {
  readonly promptTemplate?: PromptTemplate;
  readonly inferenceConfig?: InferenceConfig;
  readonly additionalModelRequestFields?: AdditionalModelRequestFields;
  readonly queryTransformationConfiguration?: QueryTransformationConfiguration;
  readonly performanceConfig?: PerformanceConfiguration;
};

export const FailureTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
    failureReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    failureCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
  }).annotate({ identifier: "FailureTrace", format: "password" }),
);

export type FailureTrace = {
  readonly traceId?: typeof Schema_String.Type;
  readonly failureReason?: typeof Schema_String.Type;
  readonly failureCode?: typeof Schema_Number.Type;
  readonly metadata?: Metadata;
};

export const RoutingClassifierModelInvocationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      traceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(16),
          ),
        ),
      ),
      rawResponse: Schema_optionalKey(optionalRestJsonMember(RawResponse)),
      metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
    }).annotate({
      identifier: "RoutingClassifierModelInvocationOutput",
      format: "password",
    }),
  );

export type RoutingClassifierModelInvocationOutput = {
  readonly traceId?: typeof Schema_String.Type;
  readonly rawResponse?: RawResponse;
  readonly metadata?: Metadata;
};

export const ActionGroupInvocationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      text: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
    }).annotate({ identifier: "ActionGroupInvocationOutput" }),
);

export type ActionGroupInvocationOutput = {
  readonly text?: typeof Schema_String.Type;
  readonly metadata?: Metadata;
};

export const FinalResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
  }).annotate({ identifier: "FinalResponse" }),
);

export type FinalResponse = {
  readonly text?: typeof Schema_String.Type;
  readonly metadata?: Metadata;
};

export const CodeInterpreterInvocationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      executionOutput: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      executionError: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      files: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      executionTimeout: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
    }).annotate({ identifier: "CodeInterpreterInvocationOutput" }),
);

export type CodeInterpreterInvocationOutput = {
  readonly executionOutput?: typeof Schema_String.Type;
  readonly executionError?: typeof Schema_String.Type;
  readonly files?: ReadonlyArray<typeof Schema_String.Type>;
  readonly executionTimeout?: typeof Schema_Boolean.Type;
  readonly metadata?: Metadata;
};

export const FlowTraceNodeOutputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    fields: Schema_Array(FlowTraceNodeOutputField).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
  }).annotate({ identifier: "FlowTraceNodeOutputEvent", format: "password" }),
);

export type FlowTraceNodeOutputEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<FlowTraceNodeOutputField>;
};

export const ParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ParameterDetail).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_17)).annotate({
      identifier: "ParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParameterMap = Readonly<
  Record<typeof Schema_String.Type, ParameterDetail>
>;

export const PreProcessingModelInvocationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      traceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(16),
          ),
        ),
      ),
      parsedResponse: Schema_optionalKey(
        optionalRestJsonMember(PreProcessingParsedResponse),
      ),
      rawResponse: Schema_optionalKey(optionalRestJsonMember(RawResponse)),
      metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
      reasoningContent: Schema_optionalKey(
        optionalRestJsonMember(ReasoningContentBlock),
      ),
    }).annotate({
      identifier: "PreProcessingModelInvocationOutput",
      format: "password",
    }),
  );

export type PreProcessingModelInvocationOutput = {
  readonly traceId?: typeof Schema_String.Type;
  readonly parsedResponse?: PreProcessingParsedResponse;
  readonly rawResponse?: RawResponse;
  readonly metadata?: Metadata;
  readonly reasoningContent?: ReasoningContentBlock;
};

export const OrchestrationModelInvocationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      traceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(16),
          ),
        ),
      ),
      rawResponse: Schema_optionalKey(optionalRestJsonMember(RawResponse)),
      metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
      reasoningContent: Schema_optionalKey(
        optionalRestJsonMember(ReasoningContentBlock),
      ),
    }).annotate({
      identifier: "OrchestrationModelInvocationOutput",
      format: "password",
    }),
  );

export type OrchestrationModelInvocationOutput = {
  readonly traceId?: typeof Schema_String.Type;
  readonly rawResponse?: RawResponse;
  readonly metadata?: Metadata;
  readonly reasoningContent?: ReasoningContentBlock;
};

export const PostProcessingModelInvocationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      traceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(16),
          ),
        ),
      ),
      parsedResponse: Schema_optionalKey(
        optionalRestJsonMember(PostProcessingParsedResponse),
      ),
      rawResponse: Schema_optionalKey(optionalRestJsonMember(RawResponse)),
      metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
      reasoningContent: Schema_optionalKey(
        optionalRestJsonMember(ReasoningContentBlock),
      ),
    }).annotate({
      identifier: "PostProcessingModelInvocationOutput",
      format: "password",
    }),
  );

export type PostProcessingModelInvocationOutput = {
  readonly traceId?: typeof Schema_String.Type;
  readonly parsedResponse?: PostProcessingParsedResponse;
  readonly rawResponse?: RawResponse;
  readonly metadata?: Metadata;
  readonly reasoningContent?: ReasoningContentBlock;
};

export const ApiContentMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PropertyParameters).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ApiContentMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ApiContentMap = Readonly<
  Record<typeof Schema_String.Type, PropertyParameters>
>;

export const RequestBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_optionalKey(optionalRestJsonMember(ContentMap)),
  }).annotate({ identifier: "RequestBody" }),
);

export type RequestBody = {
  readonly content?: ContentMap;
};

export const ContentBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    images: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ImageInput)),
    ),
  }).annotate({ identifier: "ContentBody" }),
);

export type ContentBody = {
  readonly body?: typeof Schema_String.Type;
  readonly images?: ReadonlyArray<ImageInput>;
};

export const MetadataConfigurationForReranking =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      selectionMode: RerankingMetadataSelectionMode,
      selectiveModeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RerankingMetadataSelectiveModeConfiguration),
      ),
    }).annotate({ identifier: "MetadataConfigurationForReranking" }),
  );

export type MetadataConfigurationForReranking = {
  readonly selectionMode: RerankingMetadataSelectionMode;
  readonly selectiveModeConfiguration?: RerankingMetadataSelectiveModeConfiguration;
};

export const GuardrailTopicPolicyAssessment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      topics: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailTopic).annotate({ format: "password" }),
        ),
      ),
    }).annotate({
      identifier: "GuardrailTopicPolicyAssessment",
      format: "password",
    }),
);

export type GuardrailTopicPolicyAssessment = {
  readonly topics?: ReadonlyArray<GuardrailTopic>;
};

export const GuardrailContentPolicyAssessment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailContentFilter).annotate({ format: "password" }),
        ),
      ),
    }).annotate({
      identifier: "GuardrailContentPolicyAssessment",
      format: "password",
    }),
  );

export type GuardrailContentPolicyAssessment = {
  readonly filters?: ReadonlyArray<GuardrailContentFilter>;
};

export const GuardrailWordPolicyAssessment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      customWords: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailCustomWord).annotate({ format: "password" }),
        ),
      ),
      managedWordLists: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailManagedWord).annotate({ format: "password" }),
        ),
      ),
    }).annotate({
      identifier: "GuardrailWordPolicyAssessment",
      format: "password",
    }),
);

export type GuardrailWordPolicyAssessment = {
  readonly customWords?: ReadonlyArray<GuardrailCustomWord>;
  readonly managedWordLists?: ReadonlyArray<GuardrailManagedWord>;
};

export const GuardrailSensitiveInformationPolicyAssessment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      piiEntities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailPiiEntityFilter).annotate({
            format: "password",
          }),
        ),
      ),
      regexes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailRegexFilter).annotate({ format: "password" }),
        ),
      ),
    }).annotate({
      identifier: "GuardrailSensitiveInformationPolicyAssessment",
      format: "password",
    }),
  );

export type GuardrailSensitiveInformationPolicyAssessment = {
  readonly piiEntities?: ReadonlyArray<GuardrailPiiEntityFilter>;
  readonly regexes?: ReadonlyArray<GuardrailRegexFilter>;
};

export const OptimizedPromptStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        optimizedPromptEvent: OptimizedPromptEvent,
      }).annotate({ title: "optimizedPromptEvent" }),
      Schema_Struct({
        analyzePromptEvent: AnalyzePromptEvent,
      }).annotate({ title: "analyzePromptEvent" }),
      Schema_Struct({
        internalServerException: InternalServerException,
      }).annotate({ title: "internalServerException" }),
      Schema_Struct({
        throttlingException: ThrottlingException,
      }).annotate({ title: "throttlingException" }),
      Schema_Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
      Schema_Struct({
        dependencyFailedException: DependencyFailedException,
      }).annotate({ title: "dependencyFailedException" }),
      Schema_Struct({
        accessDeniedException: AccessDeniedException,
      }).annotate({ title: "accessDeniedException" }),
      Schema_Struct({
        badGatewayException: BadGatewayException,
      }).annotate({ title: "badGatewayException" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OptimizedPromptStream" }),
);

export type OptimizedPromptStream =
  | {
      readonly optimizedPromptEvent: OptimizedPromptEvent;
    }
  | {
      readonly analyzePromptEvent: AnalyzePromptEvent;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly throttlingException: ThrottlingException;
    }
  | {
      readonly validationException: ValidationException;
    }
  | {
      readonly dependencyFailedException: DependencyFailedException;
    }
  | {
      readonly accessDeniedException: AccessDeniedException;
    }
  | {
      readonly badGatewayException: BadGatewayException;
    };

export const GenerateQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryGenerationInput: QueryGenerationInput,
    transformationConfiguration: TransformationConfiguration,
  }),
);

export type GenerateQueryRequest = {
  readonly queryGenerationInput: QueryGenerationInput;
  readonly transformationConfiguration: TransformationConfiguration;
};

export const RerankResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    results: Schema_Array(RerankResult),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type RerankResponseContent = {
  readonly results: ReadonlyArray<RerankResult>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AgenticRetrieveAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    retrieve: Schema_optionalKey(
      optionalRestJsonMember(AgenticRetrieveActionDetails),
    ),
    fullDocumentExpansion: Schema_optionalKey(
      optionalRestJsonMember(AgenticRetrieveFullDocExpansionDetails),
    ),
    memoryRetrieve: Schema_optionalKey(
      optionalRestJsonMember(AgenticRetrieveMemoryRetrieveDetails),
    ),
    codeExecution: Schema_optionalKey(
      optionalRestJsonMember(AgenticRetrieveCodeExecutionDetails),
    ),
  }).annotate({ identifier: "AgenticRetrieveAction" }),
);

export type AgenticRetrieveAction = {
  readonly retrieve?: AgenticRetrieveActionDetails;
  readonly fullDocumentExpansion?: AgenticRetrieveFullDocExpansionDetails;
  readonly memoryRetrieve?: AgenticRetrieveMemoryRetrieveDetails;
  readonly codeExecution?: AgenticRetrieveCodeExecutionDetails;
};

export const AgenticRetrieveConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      foundationModelType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<FoundationModelType> => FoundationModelType,
          ).annotate({ default: "MANAGED" }),
        ),
      ),
      foundationModelConfiguration: Schema_optionalKey(
        optionalRestJsonMember(FoundationModelConfiguration),
      ),
      rerankingModelType: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveRerankingModelType),
      ),
      rerankingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveRerankingConfiguration),
      ),
      maxAgentIteration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 5 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "AgenticRetrieveConfiguration" }),
);

export type AgenticRetrieveConfiguration = {
  readonly foundationModelType?: FoundationModelType;
  readonly foundationModelConfiguration?: FoundationModelConfiguration;
  readonly rerankingModelType?: AgenticRetrieveRerankingModelType;
  readonly rerankingConfiguration?: AgenticRetrieveRerankingConfiguration;
  readonly maxAgentIteration?: typeof Schema_Number.Type;
};

export const RerankingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: RerankingConfigurationType,
    bedrockRerankingConfiguration: BedrockRerankingConfiguration,
  }).annotate({ identifier: "RerankingConfiguration" }),
);

export type RerankingConfiguration = {
  readonly type: RerankingConfigurationType;
  readonly bedrockRerankingConfiguration: BedrockRerankingConfiguration;
};

export const KnowledgeBaseRetrieverConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      knowledgeBaseId: Schema_String.check(
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      retrievalOverrides: Schema_optionalKey(
        optionalRestJsonMember(RetrievalOverrides),
      ),
    }).annotate({ identifier: "KnowledgeBaseRetrieverConfiguration" }),
  );

export type KnowledgeBaseRetrieverConfiguration = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly retrievalOverrides?: RetrievalOverrides;
};

export const KnowledgeBaseRetrievalResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      content: RetrievalResultContent,
      location: Schema_optionalKey(
        optionalRestJsonMember(RetrievalResultLocation),
      ),
      score: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      metadata: Schema_optionalKey(
        optionalRestJsonMember(RetrievalResultMetadata),
      ),
      documentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1825),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "KnowledgeBaseRetrievalResult" }),
);

export type KnowledgeBaseRetrievalResult = {
  readonly content: RetrievalResultContent;
  readonly location?: RetrievalResultLocation;
  readonly score?: typeof Schema_Number.Type;
  readonly metadata?: RetrievalResultMetadata;
  readonly documentId?: typeof Schema_String.Type;
};

export const RetrievedReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_optionalKey(optionalRestJsonMember(RetrievalResultContent)),
    location: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultLocation),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(RetrievalResultMetadata),
    ),
  }).annotate({ identifier: "RetrievedReference" }),
);

export type RetrievedReference = {
  readonly content?: RetrievalResultContent;
  readonly location?: RetrievalResultLocation;
  readonly metadata?: RetrievalResultMetadata;
};

export const AgenticRetrieveResultEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    results: Schema_Array(AgenticRetrieveResultItem),
    generatedResponse: Schema_optionalKey(
      optionalRestJsonMember(AgenticRetrieveGeneratedResponse),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "AgenticRetrieveResultEvent" }),
);

export type AgenticRetrieveResultEvent = {
  readonly results: ReadonlyArray<AgenticRetrieveResultItem>;
  readonly generatedResponse?: AgenticRetrieveGeneratedResponse;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AgenticRetrieveMemoryRetrievalConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_34,
          ),
        ),
      ),
      namespacePath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_34,
          ),
        ),
      ),
      strategyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_33,
          ),
        ),
      ),
      metadataFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AgenticRetrieveMemoryMetadataFilter),
        ),
      ),
    }).annotate({ identifier: "AgenticRetrieveMemoryRetrievalConfig" }),
  );

export type AgenticRetrieveMemoryRetrievalConfig = {
  readonly namespace?: typeof Schema_String.Type;
  readonly namespacePath?: typeof Schema_String.Type;
  readonly strategyId?: typeof Schema_String.Type;
  readonly metadataFilters?: ReadonlyArray<AgenticRetrieveMemoryMetadataFilter>;
};

export const DocumentAclMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memberRelation: Schema_optionalKey(
      optionalRestJsonMember(DocumentAclMemberRelation),
    ),
    conditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DocumentAclCondition).check(Schema_isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "DocumentAclMembership" }),
);

export type DocumentAclMembership = {
  readonly memberRelation?: DocumentAclMemberRelation;
  readonly conditions?: ReadonlyArray<DocumentAclCondition>;
};

export const NodeInputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    fields: Schema_Array(NodeInputField).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "NodeInputEvent", format: "password" }),
);

export type NodeInputEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<NodeInputField>;
};

export const FlowTraceNodeInputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    fields: Schema_Array(FlowTraceNodeInputField).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "FlowTraceNodeInputEvent", format: "password" }),
);

export type FlowTraceNodeInputEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<FlowTraceNodeInputField>;
};

export const BedrockSessionContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.check(Schema_isMinLength(1)),
      }).annotate({ title: "text" }),
      Schema_Struct({
        image: ImageBlock,
      }).annotate({ title: "image" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BedrockSessionContentBlock", format: "password" }),
);

export type BedrockSessionContentBlock =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly image: ImageBlock;
    };

export const ExternalSourcesRetrieveAndGenerateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_35,
      ),
      sources: Schema_Array(ExternalSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      generationConfiguration: Schema_optionalKey(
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

export const FunctionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_17,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1200),
        ),
      ),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(ParameterMap)),
    requireConfirmation: Schema_optionalKey(
      optionalRestJsonMember(RequireConfirmation),
    ),
  }).annotate({ identifier: "FunctionDefinition" }),
);

export type FunctionDefinition = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parameters?: ParameterMap;
  readonly requireConfirmation?: RequireConfirmation;
};

export const PreProcessingTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        modelInvocationInput: ModelInvocationInput,
      }).annotate({ title: "modelInvocationInput" }),
      Schema_Struct({
        modelInvocationOutput: PreProcessingModelInvocationOutput,
      }).annotate({ title: "modelInvocationOutput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PreProcessingTrace", format: "password" }),
);

export type PreProcessingTrace =
  | {
      readonly modelInvocationInput: ModelInvocationInput;
    }
  | {
      readonly modelInvocationOutput: PreProcessingModelInvocationOutput;
    };

export const PostProcessingTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        modelInvocationInput: ModelInvocationInput,
      }).annotate({ title: "modelInvocationInput" }),
      Schema_Struct({
        modelInvocationOutput: PostProcessingModelInvocationOutput,
      }).annotate({ title: "modelInvocationOutput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PostProcessingTrace", format: "password" }),
);

export type PostProcessingTrace =
  | {
      readonly modelInvocationInput: ModelInvocationInput;
    }
  | {
      readonly modelInvocationOutput: PostProcessingModelInvocationOutput;
    };

export const ApiRequestBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_optionalKey(optionalRestJsonMember(ApiContentMap)),
  }).annotate({ identifier: "ApiRequestBody" }),
);

export type ApiRequestBody = {
  readonly content?: ApiContentMap;
};

export const ActionGroupInvocationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionGroupName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    verb: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    apiPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Parameter)),
    ),
    requestBody: Schema_optionalKey(optionalRestJsonMember(RequestBody)),
    function: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    executionType: Schema_optionalKey(optionalRestJsonMember(ExecutionType)),
    invocationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ActionGroupInvocationInput" }),
);

export type ActionGroupInvocationInput = {
  readonly actionGroupName?: typeof Schema_String.Type;
  readonly verb?: typeof Schema_String.Type;
  readonly apiPath?: typeof Schema_String.Type;
  readonly parameters?: ReadonlyArray<Parameter>;
  readonly requestBody?: RequestBody;
  readonly function?: typeof Schema_String.Type;
  readonly executionType?: ExecutionType;
  readonly invocationId?: typeof Schema_String.Type;
};

export const ResponseBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ContentBody).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ResponseBody",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResponseBody = Readonly<
  Record<typeof Schema_String.Type, ContentBody>
>;

export const VectorSearchBedrockRerankingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelConfiguration: VectorSearchBedrockRerankingModelConfiguration,
      numberOfRerankedResults: Schema_optionalKey(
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
      metadataConfiguration: Schema_optionalKey(
        optionalRestJsonMember(MetadataConfigurationForReranking),
      ),
    }).annotate({ identifier: "VectorSearchBedrockRerankingConfiguration" }),
  );

export type VectorSearchBedrockRerankingConfiguration = {
  readonly modelConfiguration: VectorSearchBedrockRerankingModelConfiguration;
  readonly numberOfRerankedResults?: typeof Schema_Number.Type;
  readonly metadataConfiguration?: MetadataConfigurationForReranking;
};

export const ManagedSearchBedrockRerankingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelConfiguration: ManagedSearchBedrockRerankingModelConfiguration,
      numberOfRerankedResults: Schema_optionalKey(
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
      metadataConfiguration: Schema_optionalKey(
        optionalRestJsonMember(MetadataConfigurationForReranking),
      ),
    }).annotate({ identifier: "ManagedSearchBedrockRerankingConfiguration" }),
  );

export type ManagedSearchBedrockRerankingConfiguration = {
  readonly modelConfiguration: ManagedSearchBedrockRerankingModelConfiguration;
  readonly numberOfRerankedResults?: typeof Schema_Number.Type;
  readonly metadataConfiguration?: MetadataConfigurationForReranking;
};

export const GuardrailAssessment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topicPolicy: Schema_optionalKey(
      optionalRestJsonMember(GuardrailTopicPolicyAssessment),
    ),
    contentPolicy: Schema_optionalKey(
      optionalRestJsonMember(GuardrailContentPolicyAssessment),
    ),
    wordPolicy: Schema_optionalKey(
      optionalRestJsonMember(GuardrailWordPolicyAssessment),
    ),
    sensitiveInformationPolicy: Schema_optionalKey(
      optionalRestJsonMember(GuardrailSensitiveInformationPolicyAssessment),
    ),
  }).annotate({ identifier: "GuardrailAssessment", format: "password" }),
);

export type GuardrailAssessment = {
  readonly topicPolicy?: GuardrailTopicPolicyAssessment;
  readonly contentPolicy?: GuardrailContentPolicyAssessment;
  readonly wordPolicy?: GuardrailWordPolicyAssessment;
  readonly sensitiveInformationPolicy?: GuardrailSensitiveInformationPolicyAssessment;
};

export const OptimizePromptResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optimizedPrompt: OptimizedPromptStream,
  }),
);

export type OptimizePromptResponse = {
  readonly optimizedPrompt: OptimizedPromptStream;
};

export const AgenticRetrieveTraceEventAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      step: AgenticRetrieveStep,
      status: AgenticRetrieveStatus,
      message: Schema_String,
      actions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgenticRetrieveAction)),
      ),
      warnings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AgenticRetrieveWarning).check(Schema_isMinLength(1)),
        ),
      ),
      failures: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AgenticRetrieveFailure).check(Schema_isMinLength(1)),
        ),
      ),
      retrievalMetadata: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgenticRetrieveSourceMetadata)),
      ),
      retrievalResponse: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgenticRetrieveTraceResultItem)),
      ),
      appliedInstruction: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveAppliedInstruction),
      ),
    }).annotate({ identifier: "AgenticRetrieveTraceEventAttributes" }),
  );

export type AgenticRetrieveTraceEventAttributes = {
  readonly step: AgenticRetrieveStep;
  readonly status: AgenticRetrieveStatus;
  readonly message: typeof Schema_String.Type;
  readonly actions?: ReadonlyArray<AgenticRetrieveAction>;
  readonly warnings?: ReadonlyArray<AgenticRetrieveWarning>;
  readonly failures?: ReadonlyArray<AgenticRetrieveFailure>;
  readonly retrievalMetadata?: ReadonlyArray<AgenticRetrieveSourceMetadata>;
  readonly retrievalResponse?: ReadonlyArray<AgenticRetrieveTraceResultItem>;
  readonly appliedInstruction?: AgenticRetrieveAppliedInstruction;
};

export const RerankRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queries: Schema_Array(RerankQuery)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    sources: Schema_Array(RerankSource)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
    rerankingConfiguration: RerankingConfiguration,
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type RerankRequest = {
  readonly queries: ReadonlyArray<RerankQuery>;
  readonly sources: ReadonlyArray<RerankSource>;
  readonly rerankingConfiguration: RerankingConfiguration;
  readonly nextToken?: typeof Schema_String.Type;
};

export const RetrieverConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        knowledgeBase: KnowledgeBaseRetrieverConfiguration,
      }).annotate({ title: "knowledgeBase" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RetrieverConfiguration" }),
);

export type RetrieverConfiguration = {
  readonly knowledgeBase: KnowledgeBaseRetrieverConfiguration;
};

export const RetrieveResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    retrievalResults: Schema_Array(KnowledgeBaseRetrievalResult).annotate({
      format: "password",
    }),
    guardrailAction: Schema_optionalKey(optionalRestJsonMember(GuadrailAction)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type RetrieveResponseContent = {
  readonly retrievalResults: ReadonlyArray<KnowledgeBaseRetrievalResult>;
  readonly guardrailAction?: GuadrailAction;
  readonly nextToken?: typeof Schema_String.Type;
};

export const Citation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    generatedResponsePart: Schema_optionalKey(
      optionalRestJsonMember(GeneratedResponsePart),
    ),
    retrievedReferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RetrievedReference)),
    ),
  }).annotate({ identifier: "Citation" }),
);

export type Citation = {
  readonly generatedResponsePart?: GeneratedResponsePart;
  readonly retrievedReferences?: ReadonlyArray<RetrievedReference>;
};

export const KnowledgeBaseLookupOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    retrievedReferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RetrievedReference)),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
  }).annotate({ identifier: "KnowledgeBaseLookupOutput" }),
);

export type KnowledgeBaseLookupOutput = {
  readonly retrievedReferences?: ReadonlyArray<RetrievedReference>;
  readonly metadata?: Metadata;
};

export const AgenticRetrieveMemoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      memoryId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(111),
        schemaPattern_22,
      ),
      sessionBinding: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveMemorySessionBinding),
      ),
      retrievalConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AgenticRetrieveMemoryRetrievalConfig),
        ),
      ),
      persistenceMode: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveMemoryPersistenceMode),
      ),
    }).annotate({ identifier: "AgenticRetrieveMemoryConfiguration" }),
  );

export type AgenticRetrieveMemoryConfiguration = {
  readonly memoryId: typeof Schema_String.Type;
  readonly sessionBinding?: AgenticRetrieveMemorySessionBinding;
  readonly retrievalConfigs?: ReadonlyArray<AgenticRetrieveMemoryRetrievalConfig>;
  readonly persistenceMode?: AgenticRetrieveMemoryPersistenceMode;
};

export const DocumentAcl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowList: Schema_optionalKey(
      optionalRestJsonMember(DocumentAclMembership),
    ),
    denyList: Schema_optionalKey(optionalRestJsonMember(DocumentAclMembership)),
  }).annotate({ identifier: "DocumentAcl", format: "password" }),
);

export type DocumentAcl = {
  readonly allowList?: DocumentAclMembership;
  readonly denyList?: DocumentAclMembership;
};

export const InvocationStepPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        contentBlocks: Schema_Array(BedrockSessionContentBlock).check(
          Schema_isMinLength(1),
        ),
      }).annotate({ title: "contentBlocks" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InvocationStepPayload" }),
);

export type InvocationStepPayload = {
  readonly contentBlocks: ReadonlyArray<BedrockSessionContentBlock>;
};

export const FunctionSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        functions: Schema_Array(FunctionDefinition),
      }).annotate({ title: "functions" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FunctionSchema" }),
);

export type FunctionSchema = {
  readonly functions: ReadonlyArray<FunctionDefinition>;
};

export const ApiInvocationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionGroup: Schema_String,
    httpMethod: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    apiPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ApiParameter)),
    ),
    requestBody: Schema_optionalKey(optionalRestJsonMember(ApiRequestBody)),
    actionInvocationType: Schema_optionalKey(
      optionalRestJsonMember(ActionInvocationType),
    ),
    agentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    collaboratorName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
      ),
    ),
  }).annotate({ identifier: "ApiInvocationInput" }),
);

export type ApiInvocationInput = {
  readonly actionGroup: typeof Schema_String.Type;
  readonly httpMethod?: typeof Schema_String.Type;
  readonly apiPath?: typeof Schema_String.Type;
  readonly parameters?: ReadonlyArray<ApiParameter>;
  readonly requestBody?: ApiRequestBody;
  readonly actionInvocationType?: ActionInvocationType;
  readonly agentId?: typeof Schema_String.Type;
  readonly collaboratorName?: typeof Schema_String.Type;
};

export const ApiResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionGroup: Schema_String,
    httpMethod: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    apiPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    confirmationState: Schema_optionalKey(
      optionalRestJsonMember(ConfirmationState),
    ),
    responseState: Schema_optionalKey(optionalRestJsonMember(ResponseState)),
    httpStatusCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    responseBody: Schema_optionalKey(optionalRestJsonMember(ResponseBody)),
    agentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ApiResult" }),
);

export type ApiResult = {
  readonly actionGroup: typeof Schema_String.Type;
  readonly httpMethod?: typeof Schema_String.Type;
  readonly apiPath?: typeof Schema_String.Type;
  readonly confirmationState?: ConfirmationState;
  readonly responseState?: ResponseState;
  readonly httpStatusCode?: typeof Schema_Number.Type;
  readonly responseBody?: ResponseBody;
  readonly agentId?: typeof Schema_String.Type;
};

export const FunctionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionGroup: Schema_String,
    confirmationState: Schema_optionalKey(
      optionalRestJsonMember(ConfirmationState),
    ),
    function: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    responseBody: Schema_optionalKey(optionalRestJsonMember(ResponseBody)),
    responseState: Schema_optionalKey(optionalRestJsonMember(ResponseState)),
    agentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FunctionResult" }),
);

export type FunctionResult = {
  readonly actionGroup: typeof Schema_String.Type;
  readonly confirmationState?: ConfirmationState;
  readonly function?: typeof Schema_String.Type;
  readonly responseBody?: ResponseBody;
  readonly responseState?: ResponseState;
  readonly agentId?: typeof Schema_String.Type;
};

export const VectorSearchRerankingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: VectorSearchRerankingConfigurationType,
      bedrockRerankingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(VectorSearchBedrockRerankingConfiguration),
      ),
    }).annotate({ identifier: "VectorSearchRerankingConfiguration" }),
  );

export type VectorSearchRerankingConfiguration = {
  readonly type: VectorSearchRerankingConfigurationType;
  readonly bedrockRerankingConfiguration?: VectorSearchBedrockRerankingConfiguration;
};

export const ManagedSearchRerankingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: ManagedSearchRerankingConfigurationType,
      bedrockRerankingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ManagedSearchBedrockRerankingConfiguration),
      ),
    }).annotate({ identifier: "ManagedSearchRerankingConfiguration" }),
  );

export type ManagedSearchRerankingConfiguration = {
  readonly type: ManagedSearchRerankingConfigurationType;
  readonly bedrockRerankingConfiguration?: ManagedSearchBedrockRerankingConfiguration;
};

export const GuardrailTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(GuardrailAction)),
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
    inputAssessments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GuardrailAssessment)),
    ),
    outputAssessments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GuardrailAssessment)),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
  }).annotate({ identifier: "GuardrailTrace", format: "password" }),
);

export type GuardrailTrace = {
  readonly action?: GuardrailAction;
  readonly traceId?: typeof Schema_String.Type;
  readonly inputAssessments?: ReadonlyArray<GuardrailAssessment>;
  readonly outputAssessments?: ReadonlyArray<GuardrailAssessment>;
  readonly metadata?: Metadata;
};

export const AgenticRetrieveTraceEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    timestamp: Schema_Number.check(Schema_isFinite()),
    attributes: AgenticRetrieveTraceEventAttributes,
  }).annotate({ identifier: "AgenticRetrieveTraceEvent" }),
);

export type AgenticRetrieveTraceEvent = {
  readonly id: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_Number.Type;
  readonly attributes: AgenticRetrieveTraceEventAttributes;
};

export const AgenticRetriever = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    configuration: RetrieverConfiguration,
  }).annotate({ identifier: "AgenticRetriever" }),
);

export type AgenticRetriever = {
  readonly description?: typeof Schema_String.Type;
  readonly configuration: RetrieverConfiguration;
};

export const RetrieveAndGenerateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionId: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_9,
      ),
      output: RetrieveAndGenerateOutput,
      citations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Citation)),
      ),
      guardrailAction: Schema_optionalKey(
        optionalRestJsonMember(GuadrailAction),
      ),
    }),
  );

export type RetrieveAndGenerateResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
  readonly output: RetrieveAndGenerateOutput;
  readonly citations?: ReadonlyArray<Citation>;
  readonly guardrailAction?: GuadrailAction;
};

export const CitationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    citation: Schema_optionalKey(optionalRestJsonMember(Citation)),
    generatedResponsePart: Schema_optionalKey(
      optionalRestJsonMember(GeneratedResponsePart),
    ),
    retrievedReferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RetrievedReference)),
    ),
  }).annotate({ identifier: "CitationEvent" }),
);

export type CitationEvent = {
  readonly citation?: Citation;
  readonly generatedResponsePart?: GeneratedResponsePart;
  readonly retrievedReferences?: ReadonlyArray<RetrievedReference>;
};

export const Attribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    citations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Citation)),
    ),
  }).annotate({ identifier: "Attribution" }),
);

export type Attribution = {
  readonly citations?: ReadonlyArray<Citation>;
};

export const GetIngestedDocumentAclResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      documentAcl: DocumentAcl,
    }),
  );

export type GetIngestedDocumentAclResponseContent = {
  readonly documentAcl: DocumentAcl;
};

export const PutInvocationStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionIdentifier: Schema_String.check(schemaPattern_6),
    invocationIdentifier: Schema_String.check(schemaPattern_5),
    invocationStepTime: Schema_String.annotate({ format: "date-time" }),
    payload: InvocationStepPayload,
    invocationStepId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type PutInvocationStepRequest = {
  readonly sessionIdentifier: typeof Schema_String.Type;
  readonly invocationIdentifier: typeof Schema_String.Type;
  readonly invocationStepTime: typeof Schema_String.Type;
  readonly payload: InvocationStepPayload;
  readonly invocationStepId?: typeof Schema_String.Type;
};

export const InvocationStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String.check(schemaPattern_5),
    invocationId: Schema_String.check(schemaPattern_5),
    invocationStepId: Schema_String.check(schemaPattern_5),
    invocationStepTime: Schema_String.annotate({ format: "date-time" }),
    payload: InvocationStepPayload,
  }).annotate({ identifier: "InvocationStep" }),
);

export type InvocationStep = {
  readonly sessionId: typeof Schema_String.Type;
  readonly invocationId: typeof Schema_String.Type;
  readonly invocationStepId: typeof Schema_String.Type;
  readonly invocationStepTime: typeof Schema_String.Type;
  readonly payload: InvocationStepPayload;
};

export const AgentActionGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionGroupName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_17,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    parentActionGroupSignature: Schema_optionalKey(
      optionalRestJsonMember(ActionGroupSignature),
    ),
    actionGroupExecutor: Schema_optionalKey(
      optionalRestJsonMember(ActionGroupExecutor),
    ),
    apiSchema: Schema_optionalKey(optionalRestJsonMember(APISchema)),
    functionSchema: Schema_optionalKey(optionalRestJsonMember(FunctionSchema)),
    parentActionGroupSignatureParams: Schema_optionalKey(
      optionalRestJsonMember(ActionGroupSignatureParams),
    ),
  }).annotate({ identifier: "AgentActionGroup" }),
);

export type AgentActionGroup = {
  readonly actionGroupName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parentActionGroupSignature?: ActionGroupSignature;
  readonly actionGroupExecutor?: ActionGroupExecutor;
  readonly apiSchema?: APISchema;
  readonly functionSchema?: FunctionSchema;
  readonly parentActionGroupSignatureParams?: ActionGroupSignatureParams;
};

export const InvocationInputMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        apiInvocationInput: ApiInvocationInput,
      }).annotate({ title: "apiInvocationInput" }),
      Schema_Struct({
        functionInvocationInput: FunctionInvocationInput,
      }).annotate({ title: "functionInvocationInput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InvocationInputMember" }),
);

export type InvocationInputMember =
  | {
      readonly apiInvocationInput: ApiInvocationInput;
    }
  | {
      readonly functionInvocationInput: FunctionInvocationInput;
    };

export const InvocationResultMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        apiResult: ApiResult,
      }).annotate({ title: "apiResult" }),
      Schema_Struct({
        functionResult: FunctionResult,
      }).annotate({ title: "functionResult" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InvocationResultMember" }),
);

export type InvocationResultMember =
  | {
      readonly apiResult: ApiResult;
    }
  | {
      readonly functionResult: FunctionResult;
    };

export const KnowledgeBaseVectorSearchConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      numberOfResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 5 }).check(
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
      overrideSearchType: Schema_optionalKey(
        optionalRestJsonMember(SearchType),
      ),
      filter: Schema_optionalKey(optionalRestJsonMember(RetrievalFilter)),
      rerankingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(VectorSearchRerankingConfiguration),
      ),
      implicitFilterConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ImplicitFilterConfiguration),
      ),
    }).annotate({ identifier: "KnowledgeBaseVectorSearchConfiguration" }),
  );

export type KnowledgeBaseVectorSearchConfiguration = {
  readonly numberOfResults?: typeof Schema_Number.Type;
  readonly overrideSearchType?: SearchType;
  readonly filter?: RetrievalFilter;
  readonly rerankingConfiguration?: VectorSearchRerankingConfiguration;
  readonly implicitFilterConfiguration?: ImplicitFilterConfiguration;
};

export const ManagedSearchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numberOfResults: Schema_optionalKey(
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
    filter: Schema_optionalKey(optionalRestJsonMember(RetrievalFilter)),
    rerankingModelType: Schema_optionalKey(
      optionalRestJsonMember(RerankingModelType),
    ),
    rerankingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ManagedSearchRerankingConfiguration),
    ),
  }).annotate({ identifier: "ManagedSearchConfiguration" }),
);

export type ManagedSearchConfiguration = {
  readonly numberOfResults?: typeof Schema_Number.Type;
  readonly filter?: RetrievalFilter;
  readonly rerankingModelType?: RerankingModelType;
  readonly rerankingConfiguration?: ManagedSearchRerankingConfiguration;
};

export const AgenticRetrieveStreamResponseOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          result: AgenticRetrieveResultEvent,
        }).annotate({ title: "result" }),
        Schema_Struct({
          traceEvent: AgenticRetrieveTraceEvent,
        }).annotate({ title: "traceEvent" }),
        Schema_Struct({
          responseEvent: AgenticRetrieveResponseEvent,
        }).annotate({ title: "responseEvent" }),
        Schema_Struct({
          internalServerException: InternalServerException,
        }).annotate({ title: "internalServerException" }),
        Schema_Struct({
          validationException: ValidationException,
        }).annotate({ title: "validationException" }),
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
          accessDeniedException: AccessDeniedException,
        }).annotate({ title: "accessDeniedException" }),
        Schema_Struct({
          conflictException: ConflictException,
        }).annotate({ title: "conflictException" }),
        Schema_Struct({
          dependencyFailedException: DependencyFailedException,
        }).annotate({ title: "dependencyFailedException" }),
        Schema_Struct({
          badGatewayException: BadGatewayException,
        }).annotate({ title: "badGatewayException" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AgenticRetrieveStreamResponseOutput" }),
  );

export type AgenticRetrieveStreamResponseOutput =
  | {
      readonly result: AgenticRetrieveResultEvent;
    }
  | {
      readonly traceEvent: AgenticRetrieveTraceEvent;
    }
  | {
      readonly responseEvent: AgenticRetrieveResponseEvent;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly validationException: ValidationException;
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
      readonly accessDeniedException: AccessDeniedException;
    }
  | {
      readonly conflictException: ConflictException;
    }
  | {
      readonly dependencyFailedException: DependencyFailedException;
    }
  | {
      readonly badGatewayException: BadGatewayException;
    };

export const AgenticRetrieveStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      messages: Schema_Array(AgenticRetrieveMessage).check(
        Schema_isMinLength(1),
      ),
      retrievers: Schema_Array(AgenticRetriever).check(Schema_isMinLength(1)),
      agenticRetrieveConfiguration: AgenticRetrieveConfiguration,
      policyConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrievePolicyConfiguration),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      userContext: Schema_optionalKey(optionalRestJsonMember(UserContext)),
      memoryConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveMemoryConfiguration),
      ),
      retrievalInstructionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AgenticRetrieveInstructionConfiguration),
      ),
      generateResponse: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
    }),
);

export type AgenticRetrieveStreamRequest = {
  readonly messages: ReadonlyArray<AgenticRetrieveMessage>;
  readonly retrievers: ReadonlyArray<AgenticRetriever>;
  readonly agenticRetrieveConfiguration: AgenticRetrieveConfiguration;
  readonly policyConfiguration?: AgenticRetrievePolicyConfiguration;
  readonly nextToken?: typeof Schema_String.Type;
  readonly userContext?: UserContext;
  readonly memoryConfiguration?: AgenticRetrieveMemoryConfiguration;
  readonly retrievalInstructionConfiguration?: AgenticRetrieveInstructionConfiguration;
  readonly generateResponse?: typeof Schema_Boolean.Type;
};

export const RetrieveAndGenerateStreamResponseOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          output: RetrieveAndGenerateOutputEvent,
        }).annotate({ title: "output" }),
        Schema_Struct({
          citation: CitationEvent,
        }).annotate({ title: "citation" }),
        Schema_Struct({
          guardrail: GuardrailEvent,
        }).annotate({ title: "guardrail" }),
        Schema_Struct({
          internalServerException: InternalServerException,
        }).annotate({ title: "internalServerException" }),
        Schema_Struct({
          validationException: ValidationException,
        }).annotate({ title: "validationException" }),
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
          accessDeniedException: AccessDeniedException,
        }).annotate({ title: "accessDeniedException" }),
        Schema_Struct({
          conflictException: ConflictException,
        }).annotate({ title: "conflictException" }),
        Schema_Struct({
          dependencyFailedException: DependencyFailedException,
        }).annotate({ title: "dependencyFailedException" }),
        Schema_Struct({
          badGatewayException: BadGatewayException,
        }).annotate({ title: "badGatewayException" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RetrieveAndGenerateStreamResponseOutput" }),
  );

export type RetrieveAndGenerateStreamResponseOutput =
  | {
      readonly output: RetrieveAndGenerateOutputEvent;
    }
  | {
      readonly citation: CitationEvent;
    }
  | {
      readonly guardrail: GuardrailEvent;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly validationException: ValidationException;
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
      readonly accessDeniedException: AccessDeniedException;
    }
  | {
      readonly conflictException: ConflictException;
    }
  | {
      readonly dependencyFailedException: DependencyFailedException;
    }
  | {
      readonly badGatewayException: BadGatewayException;
    };

export const PayloadPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1000000)),
      ),
    ),
    attribution: Schema_optionalKey(optionalRestJsonMember(Attribution)),
  }).annotate({ identifier: "PayloadPart", format: "password" }),
);

export type PayloadPart = {
  readonly bytes?: typeof Schema_String.Type;
  readonly attribution?: Attribution;
};

export const InlineAgentPayloadPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1000000)),
      ),
    ),
    attribution: Schema_optionalKey(optionalRestJsonMember(Attribution)),
  }).annotate({ identifier: "InlineAgentPayloadPart", format: "password" }),
);

export type InlineAgentPayloadPart = {
  readonly bytes?: typeof Schema_String.Type;
  readonly attribution?: Attribution;
};

export const GetInvocationStepResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      invocationStep: InvocationStep,
    }),
  );

export type GetInvocationStepResponseContent = {
  readonly invocationStep: InvocationStep;
};

export const ReturnControlPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invocationInputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InvocationInputMember).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    invocationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReturnControlPayload", format: "password" }),
);

export type ReturnControlPayload = {
  readonly invocationInputs?: ReadonlyArray<InvocationInputMember>;
  readonly invocationId?: typeof Schema_String.Type;
};

export const InlineAgentReturnControlPayload = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      invocationInputs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InvocationInputMember).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      invocationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "InlineAgentReturnControlPayload",
      format: "password",
    }),
);

export type InlineAgentReturnControlPayload = {
  readonly invocationInputs?: ReadonlyArray<InvocationInputMember>;
  readonly invocationId?: typeof Schema_String.Type;
};

export const InlineSessionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionAttributes: Schema_optionalKey(
      optionalRestJsonMember(SessionAttributesMap),
    ),
    promptSessionAttributes: Schema_optionalKey(
      optionalRestJsonMember(PromptSessionAttributesMap),
    ),
    returnControlInvocationResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InvocationResultMember).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    invocationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    files: Schema_optionalKey(optionalRestJsonMember(Schema_Array(InputFile))),
    conversationHistory: Schema_optionalKey(
      optionalRestJsonMember(ConversationHistory),
    ),
  }).annotate({ identifier: "InlineSessionState" }),
);

export type InlineSessionState = {
  readonly sessionAttributes?: SessionAttributesMap;
  readonly promptSessionAttributes?: PromptSessionAttributesMap;
  readonly returnControlInvocationResults?: ReadonlyArray<InvocationResultMember>;
  readonly invocationId?: typeof Schema_String.Type;
  readonly files?: ReadonlyArray<InputFile>;
  readonly conversationHistory?: ConversationHistory;
};

export const ReturnControlResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invocationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    returnControlInvocationResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InvocationResultMember).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "ReturnControlResults" }),
);

export type ReturnControlResults = {
  readonly invocationId?: typeof Schema_String.Type;
  readonly returnControlInvocationResults?: ReadonlyArray<InvocationResultMember>;
};

export const KnowledgeBaseRetrievalConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vectorSearchConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KnowledgeBaseVectorSearchConfiguration),
      ),
      managedSearchConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ManagedSearchConfiguration),
      ),
    }).annotate({ identifier: "KnowledgeBaseRetrievalConfiguration" }),
  );

export type KnowledgeBaseRetrievalConfiguration = {
  readonly vectorSearchConfiguration?: KnowledgeBaseVectorSearchConfiguration;
  readonly managedSearchConfiguration?: ManagedSearchConfiguration;
};

export const AgenticRetrieveStreamResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      stream: AgenticRetrieveStreamResponseOutput,
    }),
);

export type AgenticRetrieveStreamResponse = {
  readonly stream: AgenticRetrieveStreamResponseOutput;
};

export const RetrieveAndGenerateStreamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stream: RetrieveAndGenerateStreamResponseOutput,
      sessionId: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(100),
        schemaPattern_9,
      ),
    }),
  );

export type RetrieveAndGenerateStreamResponse = {
  readonly stream: RetrieveAndGenerateStreamResponseOutput;
  readonly sessionId: typeof Schema_String.Type;
};

export const AgentCollaboratorOutputPayload = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: Schema_optionalKey(optionalRestJsonMember(PayloadType)),
      text: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      returnControlPayload: Schema_optionalKey(
        optionalRestJsonMember(ReturnControlPayload),
      ),
    }).annotate({ identifier: "AgentCollaboratorOutputPayload" }),
);

export type AgentCollaboratorOutputPayload = {
  readonly type?: PayloadType;
  readonly text?: typeof Schema_String.Type;
  readonly returnControlPayload?: ReturnControlPayload;
};

export const AgentCollaboratorInputPayload = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: Schema_optionalKey(optionalRestJsonMember(PayloadType)),
      text: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      returnControlResults: Schema_optionalKey(
        optionalRestJsonMember(ReturnControlResults),
      ),
    }).annotate({ identifier: "AgentCollaboratorInputPayload" }),
);

export type AgentCollaboratorInputPayload = {
  readonly type?: PayloadType;
  readonly text?: typeof Schema_String.Type;
  readonly returnControlResults?: ReturnControlResults;
};

export const RetrieveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    retrievalQuery: KnowledgeBaseQuery,
    retrievalConfiguration: Schema_optionalKey(
      optionalRestJsonMember(KnowledgeBaseRetrievalConfiguration),
    ),
    guardrailConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    userContext: Schema_optionalKey(optionalRestJsonMember(UserContext)),
  }),
);

export type RetrieveRequest = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly retrievalQuery: KnowledgeBaseQuery;
  readonly retrievalConfiguration?: KnowledgeBaseRetrievalConfiguration;
  readonly guardrailConfiguration?: GuardrailConfiguration;
  readonly nextToken?: typeof Schema_String.Type;
  readonly userContext?: UserContext;
};

export const KnowledgeBase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(
      Schema_isMaxCodePoints(10),
      schemaPattern_3,
    ),
    description: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    retrievalConfiguration: Schema_optionalKey(
      optionalRestJsonMember(KnowledgeBaseRetrievalConfiguration),
    ),
  }).annotate({ identifier: "KnowledgeBase" }),
);

export type KnowledgeBase = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly retrievalConfiguration?: KnowledgeBaseRetrievalConfiguration;
};

export const KnowledgeBaseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseId: Schema_String.check(
      Schema_isMaxCodePoints(10),
      schemaPattern_3,
    ),
    retrievalConfiguration: KnowledgeBaseRetrievalConfiguration,
  }).annotate({ identifier: "KnowledgeBaseConfiguration" }),
);

export type KnowledgeBaseConfiguration = {
  readonly knowledgeBaseId: typeof Schema_String.Type;
  readonly retrievalConfiguration: KnowledgeBaseRetrievalConfiguration;
};

export const KnowledgeBaseRetrieveAndGenerateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      knowledgeBaseId: Schema_String.check(
        Schema_isMaxCodePoints(10),
        schemaPattern_3,
      ),
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_35,
      ),
      retrievalConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KnowledgeBaseRetrievalConfiguration),
      ),
      generationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(GenerationConfiguration),
      ),
      orchestrationConfiguration: Schema_optionalKey(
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

export const AgentCollaboratorInvocationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentCollaboratorName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      agentCollaboratorAliasArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_31),
        ),
      ),
      output: Schema_optionalKey(
        optionalRestJsonMember(AgentCollaboratorOutputPayload),
      ),
      metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
    }).annotate({ identifier: "AgentCollaboratorInvocationOutput" }),
  );

export type AgentCollaboratorInvocationOutput = {
  readonly agentCollaboratorName?: typeof Schema_String.Type;
  readonly agentCollaboratorAliasArn?: typeof Schema_String.Type;
  readonly output?: AgentCollaboratorOutputPayload;
  readonly metadata?: Metadata;
};

export const AgentCollaboratorInvocationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentCollaboratorName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      agentCollaboratorAliasArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_31),
        ),
      ),
      input: Schema_optionalKey(
        optionalRestJsonMember(AgentCollaboratorInputPayload),
      ),
    }).annotate({ identifier: "AgentCollaboratorInvocationInput" }),
  );

export type AgentCollaboratorInvocationInput = {
  readonly agentCollaboratorName?: typeof Schema_String.Type;
  readonly agentCollaboratorAliasArn?: typeof Schema_String.Type;
  readonly input?: AgentCollaboratorInputPayload;
};

export const Collaborator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customerEncryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    foundationModel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    instruction: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(40),
    ),
    idleSessionTTLInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
    actionGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AgentActionGroup)),
    ),
    knowledgeBases: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KnowledgeBase)),
    ),
    guardrailConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GuardrailConfigurationWithArn),
    ),
    promptOverrideConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PromptOverrideConfiguration),
    ),
    agentCollaboration: Schema_optionalKey(
      optionalRestJsonMember(AgentCollaboration),
    ),
    collaboratorConfigurations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CollaboratorConfiguration)),
    ),
    agentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
      ),
    ),
  }).annotate({ identifier: "Collaborator" }),
);

export type Collaborator = {
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly foundationModel: typeof Schema_String.Type;
  readonly instruction: typeof Schema_String.Type;
  readonly idleSessionTTLInSeconds?: typeof Schema_Number.Type;
  readonly actionGroups?: ReadonlyArray<AgentActionGroup>;
  readonly knowledgeBases?: ReadonlyArray<KnowledgeBase>;
  readonly guardrailConfiguration?: GuardrailConfigurationWithArn;
  readonly promptOverrideConfiguration?: PromptOverrideConfiguration;
  readonly agentCollaboration?: AgentCollaboration;
  readonly collaboratorConfigurations?: ReadonlyArray<CollaboratorConfiguration>;
  readonly agentName?: typeof Schema_String.Type;
};

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionAttributes: Schema_optionalKey(
      optionalRestJsonMember(SessionAttributesMap),
    ),
    promptSessionAttributes: Schema_optionalKey(
      optionalRestJsonMember(PromptSessionAttributesMap),
    ),
    returnControlInvocationResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InvocationResultMember).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    invocationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    files: Schema_optionalKey(optionalRestJsonMember(Schema_Array(InputFile))),
    knowledgeBaseConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(KnowledgeBaseConfiguration).check(Schema_isMinLength(1)),
      ),
    ),
    conversationHistory: Schema_optionalKey(
      optionalRestJsonMember(ConversationHistory),
    ),
  }).annotate({ identifier: "SessionState" }),
);

export type SessionState = {
  readonly sessionAttributes?: SessionAttributesMap;
  readonly promptSessionAttributes?: PromptSessionAttributesMap;
  readonly returnControlInvocationResults?: ReadonlyArray<InvocationResultMember>;
  readonly invocationId?: typeof Schema_String.Type;
  readonly files?: ReadonlyArray<InputFile>;
  readonly knowledgeBaseConfigurations?: ReadonlyArray<KnowledgeBaseConfiguration>;
  readonly conversationHistory?: ConversationHistory;
};

export const RetrieveAndGenerateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: RetrieveAndGenerateType,
      knowledgeBaseConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KnowledgeBaseRetrieveAndGenerateConfiguration),
      ),
      externalSourcesConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExternalSourcesRetrieveAndGenerateConfiguration),
      ),
    }).annotate({ identifier: "RetrieveAndGenerateConfiguration" }),
  );

export type RetrieveAndGenerateConfiguration = {
  readonly type: RetrieveAndGenerateType;
  readonly knowledgeBaseConfiguration?: KnowledgeBaseRetrieveAndGenerateConfiguration;
  readonly externalSourcesConfiguration?: ExternalSourcesRetrieveAndGenerateConfiguration;
};

export const Observation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(Type)),
    actionGroupInvocationOutput: Schema_optionalKey(
      optionalRestJsonMember(ActionGroupInvocationOutput),
    ),
    agentCollaboratorInvocationOutput: Schema_optionalKey(
      optionalRestJsonMember(AgentCollaboratorInvocationOutput),
    ),
    knowledgeBaseLookupOutput: Schema_optionalKey(
      optionalRestJsonMember(KnowledgeBaseLookupOutput),
    ),
    finalResponse: Schema_optionalKey(optionalRestJsonMember(FinalResponse)),
    repromptResponse: Schema_optionalKey(
      optionalRestJsonMember(RepromptResponse),
    ),
    codeInterpreterInvocationOutput: Schema_optionalKey(
      optionalRestJsonMember(CodeInterpreterInvocationOutput),
    ),
  }).annotate({ identifier: "Observation", format: "password" }),
);

export type Observation = {
  readonly traceId?: typeof Schema_String.Type;
  readonly type?: Type;
  readonly actionGroupInvocationOutput?: ActionGroupInvocationOutput;
  readonly agentCollaboratorInvocationOutput?: AgentCollaboratorInvocationOutput;
  readonly knowledgeBaseLookupOutput?: KnowledgeBaseLookupOutput;
  readonly finalResponse?: FinalResponse;
  readonly repromptResponse?: RepromptResponse;
  readonly codeInterpreterInvocationOutput?: CodeInterpreterInvocationOutput;
};

export const InvocationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    traceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
    invocationType: Schema_optionalKey(optionalRestJsonMember(InvocationType)),
    actionGroupInvocationInput: Schema_optionalKey(
      optionalRestJsonMember(ActionGroupInvocationInput),
    ),
    knowledgeBaseLookupInput: Schema_optionalKey(
      optionalRestJsonMember(KnowledgeBaseLookupInput),
    ),
    codeInterpreterInvocationInput: Schema_optionalKey(
      optionalRestJsonMember(CodeInterpreterInvocationInput),
    ),
    agentCollaboratorInvocationInput: Schema_optionalKey(
      optionalRestJsonMember(AgentCollaboratorInvocationInput),
    ),
  }).annotate({ identifier: "InvocationInput", format: "password" }),
);

export type InvocationInput = {
  readonly traceId?: typeof Schema_String.Type;
  readonly invocationType?: InvocationType;
  readonly actionGroupInvocationInput?: ActionGroupInvocationInput;
  readonly knowledgeBaseLookupInput?: KnowledgeBaseLookupInput;
  readonly codeInterpreterInvocationInput?: CodeInterpreterInvocationInput;
  readonly agentCollaboratorInvocationInput?: AgentCollaboratorInvocationInput;
};

export const InvokeInlineAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customerEncryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    foundationModel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    instruction: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(40),
    ),
    idleSessionTTLInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
    actionGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AgentActionGroup)),
    ),
    knowledgeBases: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KnowledgeBase)),
    ),
    guardrailConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GuardrailConfigurationWithArn),
    ),
    promptOverrideConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PromptOverrideConfiguration),
    ),
    agentCollaboration: Schema_optionalKey(
      optionalRestJsonMember(AgentCollaboration),
    ),
    collaboratorConfigurations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CollaboratorConfiguration)),
    ),
    agentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
      ),
    ),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_9,
    ),
    endSession: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableTrace: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    inputText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(25000000),
        ),
      ),
    ),
    streamingConfigurations: Schema_optionalKey(
      optionalRestJsonMember(StreamingConfigurations),
    ),
    promptCreationConfigurations: Schema_optionalKey(
      optionalRestJsonMember(PromptCreationConfigurations),
    ),
    inlineSessionState: Schema_optionalKey(
      optionalRestJsonMember(InlineSessionState),
    ),
    collaborators: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Collaborator)),
    ),
    bedrockModelConfigurations: Schema_optionalKey(
      optionalRestJsonMember(InlineBedrockModelConfigurations),
    ),
    orchestrationType: Schema_optionalKey(
      optionalRestJsonMember(OrchestrationType),
    ),
    customOrchestration: Schema_optionalKey(
      optionalRestJsonMember(CustomOrchestration),
    ),
  }),
);

export type InvokeInlineAgentRequest = {
  readonly customerEncryptionKeyArn?: typeof Schema_String.Type;
  readonly foundationModel: typeof Schema_String.Type;
  readonly instruction: typeof Schema_String.Type;
  readonly idleSessionTTLInSeconds?: typeof Schema_Number.Type;
  readonly actionGroups?: ReadonlyArray<AgentActionGroup>;
  readonly knowledgeBases?: ReadonlyArray<KnowledgeBase>;
  readonly guardrailConfiguration?: GuardrailConfigurationWithArn;
  readonly promptOverrideConfiguration?: PromptOverrideConfiguration;
  readonly agentCollaboration?: AgentCollaboration;
  readonly collaboratorConfigurations?: ReadonlyArray<CollaboratorConfiguration>;
  readonly agentName?: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly endSession?: typeof Schema_Boolean.Type;
  readonly enableTrace?: typeof Schema_Boolean.Type;
  readonly inputText?: typeof Schema_String.Type;
  readonly streamingConfigurations?: StreamingConfigurations;
  readonly promptCreationConfigurations?: PromptCreationConfigurations;
  readonly inlineSessionState?: InlineSessionState;
  readonly collaborators?: ReadonlyArray<Collaborator>;
  readonly bedrockModelConfigurations?: InlineBedrockModelConfigurations;
  readonly orchestrationType?: OrchestrationType;
  readonly customOrchestration?: CustomOrchestration;
};

export const InvokeAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionState: Schema_optionalKey(optionalRestJsonMember(SessionState)),
    agentId: Schema_String.check(Schema_isMaxCodePoints(10), schemaPattern_3),
    agentAliasId: Schema_String.check(
      Schema_isMaxCodePoints(10),
      schemaPattern_3,
    ),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_9,
    ),
    endSession: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableTrace: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    inputText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(25000000),
        ),
      ),
    ),
    memoryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
    bedrockModelConfigurations: Schema_optionalKey(
      optionalRestJsonMember(BedrockModelConfigurations),
    ),
    streamingConfigurations: Schema_optionalKey(
      optionalRestJsonMember(StreamingConfigurations),
    ),
    promptCreationConfigurations: Schema_optionalKey(
      optionalRestJsonMember(PromptCreationConfigurations),
    ),
    sourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_15),
      ),
    ),
  }),
);

export type InvokeAgentRequest = {
  readonly sessionState?: SessionState;
  readonly agentId: typeof Schema_String.Type;
  readonly agentAliasId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly endSession?: typeof Schema_Boolean.Type;
  readonly enableTrace?: typeof Schema_Boolean.Type;
  readonly inputText?: typeof Schema_String.Type;
  readonly memoryId?: typeof Schema_String.Type;
  readonly bedrockModelConfigurations?: BedrockModelConfigurations;
  readonly streamingConfigurations?: StreamingConfigurations;
  readonly promptCreationConfigurations?: PromptCreationConfigurations;
  readonly sourceArn?: typeof Schema_String.Type;
};

export const RetrieveAndGenerateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
    input: RetrieveAndGenerateInput,
    retrieveAndGenerateConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RetrieveAndGenerateConfiguration),
    ),
    sessionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RetrieveAndGenerateSessionConfiguration),
    ),
    userContext: Schema_optionalKey(optionalRestJsonMember(UserContext)),
  }),
);

export type RetrieveAndGenerateRequest = {
  readonly sessionId?: typeof Schema_String.Type;
  readonly input: RetrieveAndGenerateInput;
  readonly retrieveAndGenerateConfiguration?: RetrieveAndGenerateConfiguration;
  readonly sessionConfiguration?: RetrieveAndGenerateSessionConfiguration;
  readonly userContext?: UserContext;
};

export const RetrieveAndGenerateStreamRequest = RetrieveAndGenerateRequest;

export type RetrieveAndGenerateStreamRequest = {
  readonly sessionId?: typeof Schema_String.Type;
  readonly input: RetrieveAndGenerateInput;
  readonly retrieveAndGenerateConfiguration?: RetrieveAndGenerateConfiguration;
  readonly sessionConfiguration?: RetrieveAndGenerateSessionConfiguration;
  readonly userContext?: UserContext;
};

export const OrchestrationTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        rationale: Rationale,
      }).annotate({ title: "rationale" }),
      Schema_Struct({
        invocationInput: InvocationInput,
      }).annotate({ title: "invocationInput" }),
      Schema_Struct({
        observation: Observation,
      }).annotate({ title: "observation" }),
      Schema_Struct({
        modelInvocationInput: ModelInvocationInput,
      }).annotate({ title: "modelInvocationInput" }),
      Schema_Struct({
        modelInvocationOutput: OrchestrationModelInvocationOutput,
      }).annotate({ title: "modelInvocationOutput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OrchestrationTrace", format: "password" }),
);

export type OrchestrationTrace =
  | {
      readonly rationale: Rationale;
    }
  | {
      readonly invocationInput: InvocationInput;
    }
  | {
      readonly observation: Observation;
    }
  | {
      readonly modelInvocationInput: ModelInvocationInput;
    }
  | {
      readonly modelInvocationOutput: OrchestrationModelInvocationOutput;
    };

export const RoutingClassifierTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        invocationInput: InvocationInput,
      }).annotate({ title: "invocationInput" }),
      Schema_Struct({
        observation: Observation,
      }).annotate({ title: "observation" }),
      Schema_Struct({
        modelInvocationInput: ModelInvocationInput,
      }).annotate({ title: "modelInvocationInput" }),
      Schema_Struct({
        modelInvocationOutput: RoutingClassifierModelInvocationOutput,
      }).annotate({ title: "modelInvocationOutput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RoutingClassifierTrace", format: "password" }),
);

export type RoutingClassifierTrace =
  | {
      readonly invocationInput: InvocationInput;
    }
  | {
      readonly observation: Observation;
    }
  | {
      readonly modelInvocationInput: ModelInvocationInput;
    }
  | {
      readonly modelInvocationOutput: RoutingClassifierModelInvocationOutput;
    };

export const Trace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        guardrailTrace: GuardrailTrace,
      }).annotate({ title: "guardrailTrace" }),
      Schema_Struct({
        preProcessingTrace: PreProcessingTrace,
      }).annotate({ title: "preProcessingTrace" }),
      Schema_Struct({
        orchestrationTrace: OrchestrationTrace,
      }).annotate({ title: "orchestrationTrace" }),
      Schema_Struct({
        postProcessingTrace: PostProcessingTrace,
      }).annotate({ title: "postProcessingTrace" }),
      Schema_Struct({
        routingClassifierTrace: RoutingClassifierTrace,
      }).annotate({ title: "routingClassifierTrace" }),
      Schema_Struct({
        failureTrace: FailureTrace,
      }).annotate({ title: "failureTrace" }),
      Schema_Struct({
        customOrchestrationTrace: CustomOrchestrationTrace,
      }).annotate({ title: "customOrchestrationTrace" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Trace", format: "password" }),
);

export type Trace =
  | {
      readonly guardrailTrace: GuardrailTrace;
    }
  | {
      readonly preProcessingTrace: PreProcessingTrace;
    }
  | {
      readonly orchestrationTrace: OrchestrationTrace;
    }
  | {
      readonly postProcessingTrace: PostProcessingTrace;
    }
  | {
      readonly routingClassifierTrace: RoutingClassifierTrace;
    }
  | {
      readonly failureTrace: FailureTrace;
    }
  | {
      readonly customOrchestrationTrace: CustomOrchestrationTrace;
    };

export const TracePart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
    trace: Schema_optionalKey(optionalRestJsonMember(Trace)),
    callerChain: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Caller)),
    ),
    eventTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    collaboratorName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
      ),
    ),
    agentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10), schemaPattern_3),
      ),
    ),
    agentAliasId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10), schemaPattern_3),
      ),
    ),
    agentVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "TracePart", format: "password" }),
);

export type TracePart = {
  readonly sessionId?: typeof Schema_String.Type;
  readonly trace?: Trace;
  readonly callerChain?: ReadonlyArray<Caller>;
  readonly eventTime?: typeof Schema_String.Type;
  readonly collaboratorName?: typeof Schema_String.Type;
  readonly agentId?: typeof Schema_String.Type;
  readonly agentAliasId?: typeof Schema_String.Type;
  readonly agentVersion?: typeof Schema_String.Type;
};

export const InlineAgentTracePart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
    trace: Schema_optionalKey(optionalRestJsonMember(Trace)),
    callerChain: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Caller)),
    ),
    eventTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    collaboratorName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_17),
      ),
    ),
  }).annotate({ identifier: "InlineAgentTracePart", format: "password" }),
);

export type InlineAgentTracePart = {
  readonly sessionId?: typeof Schema_String.Type;
  readonly trace?: Trace;
  readonly callerChain?: ReadonlyArray<Caller>;
  readonly eventTime?: typeof Schema_String.Type;
  readonly collaboratorName?: typeof Schema_String.Type;
};

export const ResponseStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        chunk: PayloadPart,
      }).annotate({ title: "chunk" }),
      Schema_Struct({
        trace: TracePart,
      }).annotate({ title: "trace" }),
      Schema_Struct({
        returnControl: ReturnControlPayload,
      }).annotate({ title: "returnControl" }),
      Schema_Struct({
        internalServerException: InternalServerException,
      }).annotate({ title: "internalServerException" }),
      Schema_Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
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
        accessDeniedException: AccessDeniedException,
      }).annotate({ title: "accessDeniedException" }),
      Schema_Struct({
        conflictException: ConflictException,
      }).annotate({ title: "conflictException" }),
      Schema_Struct({
        dependencyFailedException: DependencyFailedException,
      }).annotate({ title: "dependencyFailedException" }),
      Schema_Struct({
        badGatewayException: BadGatewayException,
      }).annotate({ title: "badGatewayException" }),
      Schema_Struct({
        modelNotReadyException: ModelNotReadyException,
      }).annotate({ title: "modelNotReadyException" }),
      Schema_Struct({
        files: FilePart,
      }).annotate({ title: "files" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResponseStream" }),
);

export type ResponseStream =
  | {
      readonly chunk: PayloadPart;
    }
  | {
      readonly trace: TracePart;
    }
  | {
      readonly returnControl: ReturnControlPayload;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly validationException: ValidationException;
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
      readonly accessDeniedException: AccessDeniedException;
    }
  | {
      readonly conflictException: ConflictException;
    }
  | {
      readonly dependencyFailedException: DependencyFailedException;
    }
  | {
      readonly badGatewayException: BadGatewayException;
    }
  | {
      readonly modelNotReadyException: ModelNotReadyException;
    }
  | {
      readonly files: FilePart;
    };

export const NodeTraceElements = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentTraces: Schema_Array(TracePart),
      }).annotate({ title: "agentTraces" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NodeTraceElements", format: "password" }),
);

export type NodeTraceElements = {
  readonly agentTraces: ReadonlyArray<TracePart>;
};

export const TraceElements = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentTraces: Schema_Array(TracePart),
      }).annotate({ title: "agentTraces" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TraceElements", format: "password" }),
);

export type TraceElements = {
  readonly agentTraces: ReadonlyArray<TracePart>;
};

export const InlineAgentResponseStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        chunk: InlineAgentPayloadPart,
      }).annotate({ title: "chunk" }),
      Schema_Struct({
        trace: InlineAgentTracePart,
      }).annotate({ title: "trace" }),
      Schema_Struct({
        returnControl: InlineAgentReturnControlPayload,
      }).annotate({ title: "returnControl" }),
      Schema_Struct({
        internalServerException: InternalServerException,
      }).annotate({ title: "internalServerException" }),
      Schema_Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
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
        accessDeniedException: AccessDeniedException,
      }).annotate({ title: "accessDeniedException" }),
      Schema_Struct({
        conflictException: ConflictException,
      }).annotate({ title: "conflictException" }),
      Schema_Struct({
        dependencyFailedException: DependencyFailedException,
      }).annotate({ title: "dependencyFailedException" }),
      Schema_Struct({
        badGatewayException: BadGatewayException,
      }).annotate({ title: "badGatewayException" }),
      Schema_Struct({
        files: InlineAgentFilePart,
      }).annotate({ title: "files" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InlineAgentResponseStream" }),
);

export type InlineAgentResponseStream =
  | {
      readonly chunk: InlineAgentPayloadPart;
    }
  | {
      readonly trace: InlineAgentTracePart;
    }
  | {
      readonly returnControl: InlineAgentReturnControlPayload;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly validationException: ValidationException;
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
      readonly accessDeniedException: AccessDeniedException;
    }
  | {
      readonly conflictException: ConflictException;
    }
  | {
      readonly dependencyFailedException: DependencyFailedException;
    }
  | {
      readonly badGatewayException: BadGatewayException;
    }
  | {
      readonly files: InlineAgentFilePart;
    };

export const InvokeAgentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    completion: ResponseStream,
    contentType: Schema_String,
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_9,
    ),
    memoryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type InvokeAgentResponse = {
  readonly completion: ResponseStream;
  readonly contentType: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly memoryId?: typeof Schema_String.Type;
};

export const NodeDependencyEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    traceElements: NodeTraceElements,
  }).annotate({ identifier: "NodeDependencyEvent", format: "password" }),
);

export type NodeDependencyEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly traceElements: NodeTraceElements;
};

export const FlowTraceDependencyEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeName: Schema_String.check(schemaPattern_27),
    timestamp: Schema_String.annotate({ format: "date-time" }),
    traceElements: TraceElements,
  }).annotate({ identifier: "FlowTraceDependencyEvent", format: "password" }),
);

export type FlowTraceDependencyEvent = {
  readonly nodeName: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
  readonly traceElements: TraceElements;
};

export const InvokeInlineAgentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    completion: InlineAgentResponseStream,
    contentType: Schema_String,
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_9,
    ),
  }),
);

export type InvokeInlineAgentResponse = {
  readonly completion: InlineAgentResponseStream;
  readonly contentType: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const FlowExecutionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        flowInputEvent: FlowExecutionInputEvent,
      }).annotate({ title: "flowInputEvent" }),
      Schema_Struct({
        flowOutputEvent: FlowExecutionOutputEvent,
      }).annotate({ title: "flowOutputEvent" }),
      Schema_Struct({
        nodeInputEvent: NodeInputEvent,
      }).annotate({ title: "nodeInputEvent" }),
      Schema_Struct({
        nodeOutputEvent: NodeOutputEvent,
      }).annotate({ title: "nodeOutputEvent" }),
      Schema_Struct({
        conditionResultEvent: ConditionResultEvent,
      }).annotate({ title: "conditionResultEvent" }),
      Schema_Struct({
        nodeFailureEvent: NodeFailureEvent,
      }).annotate({ title: "nodeFailureEvent" }),
      Schema_Struct({
        flowFailureEvent: FlowFailureEvent,
      }).annotate({ title: "flowFailureEvent" }),
      Schema_Struct({
        nodeActionEvent: NodeActionEvent,
      }).annotate({ title: "nodeActionEvent" }),
      Schema_Struct({
        nodeDependencyEvent: NodeDependencyEvent,
      }).annotate({ title: "nodeDependencyEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowExecutionEvent" }),
);

export type FlowExecutionEvent =
  | {
      readonly flowInputEvent: FlowExecutionInputEvent;
    }
  | {
      readonly flowOutputEvent: FlowExecutionOutputEvent;
    }
  | {
      readonly nodeInputEvent: NodeInputEvent;
    }
  | {
      readonly nodeOutputEvent: NodeOutputEvent;
    }
  | {
      readonly conditionResultEvent: ConditionResultEvent;
    }
  | {
      readonly nodeFailureEvent: NodeFailureEvent;
    }
  | {
      readonly flowFailureEvent: FlowFailureEvent;
    }
  | {
      readonly nodeActionEvent: NodeActionEvent;
    }
  | {
      readonly nodeDependencyEvent: NodeDependencyEvent;
    };

export const FlowTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        nodeInputTrace: FlowTraceNodeInputEvent,
      }).annotate({ title: "nodeInputTrace" }),
      Schema_Struct({
        nodeOutputTrace: FlowTraceNodeOutputEvent,
      }).annotate({ title: "nodeOutputTrace" }),
      Schema_Struct({
        conditionNodeResultTrace: FlowTraceConditionNodeResultEvent,
      }).annotate({ title: "conditionNodeResultTrace" }),
      Schema_Struct({
        nodeActionTrace: FlowTraceNodeActionEvent,
      }).annotate({ title: "nodeActionTrace" }),
      Schema_Struct({
        nodeDependencyTrace: FlowTraceDependencyEvent,
      }).annotate({ title: "nodeDependencyTrace" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowTrace", format: "password" }),
);

export type FlowTrace =
  | {
      readonly nodeInputTrace: FlowTraceNodeInputEvent;
    }
  | {
      readonly nodeOutputTrace: FlowTraceNodeOutputEvent;
    }
  | {
      readonly conditionNodeResultTrace: FlowTraceConditionNodeResultEvent;
    }
  | {
      readonly nodeActionTrace: FlowTraceNodeActionEvent;
    }
  | {
      readonly nodeDependencyTrace: FlowTraceDependencyEvent;
    };

export const ListFlowExecutionEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flowExecutionEvents: Schema_Array(FlowExecutionEvent).check(
        Schema_isMaxLength(10),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListFlowExecutionEventsResponseContent = {
  readonly flowExecutionEvents: ReadonlyArray<FlowExecutionEvent>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const FlowTraceEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trace: FlowTrace,
  }).annotate({ identifier: "FlowTraceEvent" }),
);

export type FlowTraceEvent = {
  readonly trace: FlowTrace;
};

export const FlowResponseStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        flowOutputEvent: FlowOutputEvent,
      }).annotate({ title: "flowOutputEvent" }),
      Schema_Struct({
        flowCompletionEvent: FlowCompletionEvent,
      }).annotate({ title: "flowCompletionEvent" }),
      Schema_Struct({
        flowTraceEvent: FlowTraceEvent,
      }).annotate({ title: "flowTraceEvent" }),
      Schema_Struct({
        internalServerException: InternalServerException,
      }).annotate({ title: "internalServerException" }),
      Schema_Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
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
        accessDeniedException: AccessDeniedException,
      }).annotate({ title: "accessDeniedException" }),
      Schema_Struct({
        conflictException: ConflictException,
      }).annotate({ title: "conflictException" }),
      Schema_Struct({
        dependencyFailedException: DependencyFailedException,
      }).annotate({ title: "dependencyFailedException" }),
      Schema_Struct({
        badGatewayException: BadGatewayException,
      }).annotate({ title: "badGatewayException" }),
      Schema_Struct({
        flowMultiTurnInputRequestEvent: FlowMultiTurnInputRequestEvent,
      }).annotate({ title: "flowMultiTurnInputRequestEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowResponseStream" }),
);

export type FlowResponseStream =
  | {
      readonly flowOutputEvent: FlowOutputEvent;
    }
  | {
      readonly flowCompletionEvent: FlowCompletionEvent;
    }
  | {
      readonly flowTraceEvent: FlowTraceEvent;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly validationException: ValidationException;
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
      readonly accessDeniedException: AccessDeniedException;
    }
  | {
      readonly conflictException: ConflictException;
    }
  | {
      readonly dependencyFailedException: DependencyFailedException;
    }
  | {
      readonly badGatewayException: BadGatewayException;
    }
  | {
      readonly flowMultiTurnInputRequestEvent: FlowMultiTurnInputRequestEvent;
    };

export const InvokeFlowResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    responseStream: FlowResponseStream,
    executionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type InvokeFlowResponse = {
  readonly responseStream: FlowResponseStream;
  readonly executionId?: typeof Schema_String.Type;
};
