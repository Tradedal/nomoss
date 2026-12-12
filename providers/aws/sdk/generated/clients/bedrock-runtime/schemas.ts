// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsEventStreamInput } from "@nomoss/aws-sdk-core/event-stream";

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
      "^(|([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(|([1-9][0-9]{0,7})|(DRAFT))$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}\\/[a-z0-9]{12})|(:foundation-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63}))|([0-9]{12}:imported-model\\/[a-z0-9]{12})|([0-9]{12}:provisioned-model\\/[a-z0-9]{12})|([0-9]{12}:custom-model-deployment\\/[a-z0-9]{12})|([0-9]{12}:(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+)))|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63}))|(([0-9a-zA-Z][_-]?)+)|([a-zA-Z0-9-:.]+)|(^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:prompt\\/[0-9a-zA-Z]{10}(?::[0-9]{1,5})?))$|(^arn:aws:sagemaker:[a-z0-9-]+:[0-9]{12}:endpoint\\/[a-zA-Z0-9-]+$)|(^arn:aws(-[^:]+)?:bedrock:([0-9a-z-]{1,20}):([0-9]{12}):(default-)?prompt-router\\/[a-zA-Z0-9-:.]+$)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_\\.\\-/0-9:]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:async-invoke\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:bedrock:[a-z0-9\\-]*:[0-9]*:(provisioned-model|foundation-model)\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:(([0-9]{12}:custom-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}\\/[a-z0-9]{12})|(:foundation-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63}))|([0-9]{12}:imported-model\\/[a-z0-9]{12})|([0-9]{12}:provisioned-model\\/[a-z0-9]{12})|([0-9]{12}:custom-model-deployment\\/[a-z0-9]{12})|([0-9]{12}:(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+)))|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([.:]?[a-z0-9-]{1,63}))|(([0-9a-zA-Z][_-]?)+)|([a-zA-Z0-9-:.]+)$|(^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:prompt\\/[0-9a-zA-Z]{10}(?::[0-9]{1,5})?))$|(^arn:aws:sagemaker:[a-z0-9-]+:[0-9]{12}:endpoint\\/[a-zA-Z0-9-]+$)|(^arn:aws(-[^:]+)?:bedrock:([0-9a-z-]{1,20}):([0-9]{12}):(default-)?prompt-router\\/[a-zA-Z0-9-:.]+$)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9\\s:_@$#=/+,-.]{0,256}$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9\\s:_@$#=/+,-.]{1,256}$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-z0-9]+)$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/[a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2})|(arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{1,20}):(|[0-9]{12}):inference-profile\\/[a-zA-Z0-9-:.]+)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:((key\\/[a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+))$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.:-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{12}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:automated-reasoning-policy\\/[a-z0-9]{12}(:([1-9][0-9]{0,11}))?$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type AccessDeniedException = {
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

export const ModelErrorException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    originalStatusCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(599).annotate({
            expected: "a value less than or equal to 599",
          }),
        ),
      ),
    ),
    resourceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ModelErrorException = {
  readonly message?: typeof Schema_String.Type;
  readonly originalStatusCode?: typeof Schema_Number.Type;
  readonly resourceName?: typeof Schema_String.Type;
};

export const ModelNotReadyException = AccessDeniedException;

export type ModelNotReadyException = {
  readonly message?: typeof Schema_String.Type;
};

export const CountTokensResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputTokens: Schema_Number.check(Schema_isFinite()),
  }),
);

export type CountTokensResponseContent = {
  readonly inputTokens: typeof Schema_Number.Type;
};

export const GetAsyncInvokeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invocationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_6,
    ),
  }),
);

export type GetAsyncInvokeRequest = {
  readonly invocationArn: typeof Schema_String.Type;
};

export const StartAsyncInvokeResponseContent = GetAsyncInvokeRequest;

export type StartAsyncInvokeResponseContent = {
  readonly invocationArn: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const GuardrailContentSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailContentSource" }),
);

export type GuardrailContentSource = typeof Schema_String.Type;

export const GuardrailOutputScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailOutputScope" }),
);

export type GuardrailOutputScope = typeof Schema_String.Type;

export const GuardrailUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topicPolicyUnits: Schema_Number.check(Schema_isFinite()),
    contentPolicyUnits: Schema_Number.check(Schema_isFinite()),
    wordPolicyUnits: Schema_Number.check(Schema_isFinite()),
    sensitiveInformationPolicyUnits: Schema_Number.check(Schema_isFinite()),
    sensitiveInformationPolicyFreeUnits: Schema_Number.check(Schema_isFinite()),
    contextualGroundingPolicyUnits: Schema_Number.check(Schema_isFinite()),
    contentPolicyImageUnits: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    automatedReasoningPolicyUnits: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    automatedReasoningPolicies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "GuardrailUsage" }),
);

export type GuardrailUsage = {
  readonly topicPolicyUnits: typeof Schema_Number.Type;
  readonly contentPolicyUnits: typeof Schema_Number.Type;
  readonly wordPolicyUnits: typeof Schema_Number.Type;
  readonly sensitiveInformationPolicyUnits: typeof Schema_Number.Type;
  readonly sensitiveInformationPolicyFreeUnits: typeof Schema_Number.Type;
  readonly contextualGroundingPolicyUnits: typeof Schema_Number.Type;
  readonly contentPolicyImageUnits?: typeof Schema_Number.Type;
  readonly automatedReasoningPolicyUnits?: typeof Schema_Number.Type;
  readonly automatedReasoningPolicies?: typeof Schema_Number.Type;
};

export const GuardrailAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailAction" }),
);

export type GuardrailAction = typeof Schema_String.Type;

export const GuardrailOutputContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GuardrailOutputContent" }),
);

export type GuardrailOutputContent = {
  readonly text?: typeof Schema_String.Type;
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

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }).annotate({ identifier: "ServiceUnavailableException" }),
);

export type ServiceUnavailableException = {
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

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "ValidationException" }),
);

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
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

export const GuardrailConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guardrailIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    guardrailVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(schemaPattern_2),
      ),
    ),
    trace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<GuardrailTrace> => GuardrailTrace,
        ).annotate({ default: "disabled" }),
      ),
    ),
  }).annotate({ identifier: "GuardrailConfiguration" }),
);

export type GuardrailConfiguration = {
  readonly guardrailIdentifier?: typeof Schema_String.Type;
  readonly guardrailVersion?: typeof Schema_String.Type;
  readonly trace?: GuardrailTrace;
};

export const RequestMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(16).annotate({
        expected: "a value with at most 16 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ).annotate({
        identifier: "RequestMetadata",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RequestMetadata = Readonly<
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

export const StopReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StopReason" }),
);

export type StopReason = typeof Schema_String.Type;

export const ConverseMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    latencyMs: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ConverseMetrics" }),
);

export type ConverseMetrics = {
  readonly latencyMs: typeof Schema_Number.Type;
};

export const ModelTimeoutException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "ModelTimeoutException" }),
);

export type ModelTimeoutException = {
  readonly message?: typeof Schema_String.Type;
};

export const GuardrailStreamConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      guardrailIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      guardrailVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(schemaPattern_2),
        ),
      ),
      trace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<GuardrailTrace> => GuardrailTrace,
          ).annotate({ default: "disabled" }),
        ),
      ),
      streamProcessingMode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<GuardrailStreamProcessingMode> =>
              GuardrailStreamProcessingMode,
          ).annotate({ default: "sync" }),
        ),
      ),
    }).annotate({ identifier: "GuardrailStreamConfiguration" }),
);

export type GuardrailStreamConfiguration = {
  readonly guardrailIdentifier?: typeof Schema_String.Type;
  readonly guardrailVersion?: typeof Schema_String.Type;
  readonly trace?: GuardrailTrace;
  readonly streamProcessingMode?: GuardrailStreamProcessingMode;
};

export const AsyncInvokeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AsyncInvokeStatus" }),
);

export type AsyncInvokeStatus = typeof Schema_String.Type;

export const Trace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Trace" }),
);

export type Trace = typeof Schema_String.Type;

export const PerformanceConfigLatency: Schema_Codec<PerformanceConfigLatency> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PerformanceConfigLatency" }),
  );

export type PerformanceConfigLatency = typeof Schema_String.Type;

export const ServiceTierType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceTierType" }),
);

export type ServiceTierType = typeof Schema_String.Type;

export const ModelStreamErrorException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    originalStatusCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(599).annotate({
            expected: "a value less than or equal to 599",
          }),
        ),
      ),
    ),
    originalMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "ModelStreamErrorException" }),
);

export type ModelStreamErrorException = {
  readonly message?: typeof Schema_String.Type;
  readonly originalStatusCode?: typeof Schema_Number.Type;
  readonly originalMessage?: typeof Schema_String.Type;
};

export const SortAsyncInvocationBy: Schema_Codec<SortAsyncInvocationBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SortAsyncInvocationBy" }),
  );

export type SortAsyncInvocationBy = typeof Schema_String.Type;

export const SortOrder: Schema_Codec<SortOrder> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SortOrder" }),
  );

export type SortOrder = typeof Schema_String.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_13,
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const ContentBlockStopEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentBlockIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ContentBlockStopEvent" }),
);

export type ContentBlockStopEvent = {
  readonly contentBlockIndex: typeof Schema_Number.Type;
};

export const BidirectionalOutputPayloadPart = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000000)),
        ),
      ),
    }).annotate({
      identifier: "BidirectionalOutputPayloadPart",
      format: "password",
    }),
);

export type BidirectionalOutputPayloadPart = {
  readonly bytes?: typeof Schema_String.Type;
};

export const PayloadPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1000000)),
      ),
    ),
  }).annotate({ identifier: "PayloadPart", format: "password" }),
);

export type PayloadPart = {
  readonly bytes?: typeof Schema_String.Type;
};

export const GuardrailTextCharactersCoverage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      guarded: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      total: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "GuardrailTextCharactersCoverage" }),
);

export type GuardrailTextCharactersCoverage = {
  readonly guarded?: typeof Schema_Number.Type;
  readonly total?: typeof Schema_Number.Type;
};

export const GuardrailImageCoverage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guarded: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    total: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "GuardrailImageCoverage" }),
);

export type GuardrailImageCoverage = {
  readonly guarded?: typeof Schema_Number.Type;
  readonly total?: typeof Schema_Number.Type;
};

export const ConversationRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConversationRole" }),
);

export type ConversationRole = typeof Schema_String.Type;

export const GuardrailTrace: Schema_Codec<GuardrailTrace> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GuardrailTrace" }),
  );

export type GuardrailTrace = typeof Schema_String.Type;

export const PromptVariableValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PromptVariableValues" }),
);

export type PromptVariableValues = {
  readonly text: typeof Schema_String.Type;
};

export const PromptRouterTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invokedModelId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
  }).annotate({ identifier: "PromptRouterTrace" }),
);

export type PromptRouterTrace = {
  readonly invokedModelId?: typeof Schema_String.Type;
};

export const GuardrailStreamProcessingMode: Schema_Codec<GuardrailStreamProcessingMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GuardrailStreamProcessingMode" }),
  );

export type GuardrailStreamProcessingMode = typeof Schema_String.Type;

export const InvokeModelTokensRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    body: Schema_String.check(Schema_isMaxCodePoints(25000000)),
  }).annotate({ identifier: "InvokeModelTokensRequest" }),
);

export type InvokeModelTokensRequest = {
  readonly body: typeof Schema_String.Type;
};

export const AsyncInvokeS3OutputDataConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3Uri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_17,
      ),
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_18,
          ),
        ),
      ),
      bucketOwner: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
    }).annotate({ identifier: "AsyncInvokeS3OutputDataConfig" }),
);

export type AsyncInvokeS3OutputDataConfig = {
  readonly s3Uri: typeof Schema_String.Type;
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly bucketOwner?: typeof Schema_String.Type;
};

export const GuardrailChecksRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailChecksRole" }),
);

export type GuardrailChecksRole = typeof Schema_String.Type;

export const GuardrailChecksContentBlock = /* @__PURE__ */ initializeSchema(
  () =>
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
    ).annotate({ identifier: "GuardrailChecksContentBlock" }),
);

export type GuardrailChecksContentBlock = {
  readonly text: typeof Schema_String.Type;
};

export const GuardrailChecksContentFilterUsage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      textUnits: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "GuardrailChecksContentFilterUsage" }),
  );

export type GuardrailChecksContentFilterUsage = {
  readonly textUnits: typeof Schema_Number.Type;
};

export const GuardrailChecksPromptAttackUsage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      textUnits: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "GuardrailChecksPromptAttackUsage" }),
  );

export type GuardrailChecksPromptAttackUsage = {
  readonly textUnits: typeof Schema_Number.Type;
};

export const GuardrailChecksSensitiveInformationUsage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      textUnits: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "GuardrailChecksSensitiveInformationUsage" }),
  );

export type GuardrailChecksSensitiveInformationUsage = {
  readonly textUnits: typeof Schema_Number.Type;
};

export const BidirectionalInputPayloadPart = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000000)),
        ),
      ),
    }).annotate({
      identifier: "BidirectionalInputPayloadPart",
      format: "password",
    }),
);

export type BidirectionalInputPayloadPart = {
  readonly bytes?: typeof Schema_String.Type;
};

export const ConverseStreamMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    latencyMs: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ConverseStreamMetrics" }),
);

export type ConverseStreamMetrics = {
  readonly latencyMs: typeof Schema_Number.Type;
};

export const GuardrailContentQualifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailContentQualifier" }),
);

export type GuardrailContentQualifier = typeof Schema_String.Type;

export const GuardrailImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailImageFormat" }),
);

export type GuardrailImageFormat = typeof Schema_String.Type;

export const GuardrailImageSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        bytes: Schema_String.check(Schema_isMinLength(1)),
      }).annotate({ title: "bytes" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GuardrailImageSource", format: "password" }),
);

export type GuardrailImageSource = {
  readonly bytes: typeof Schema_String.Type;
};

export const GuardrailOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailOrigin" }),
);

export type GuardrailOrigin = typeof Schema_String.Type;

export const GuardrailOwnership = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailOwnership" }),
);

export type GuardrailOwnership = typeof Schema_String.Type;

export const CachePointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CachePointType" }),
);

export type CachePointType = typeof Schema_String.Type;

export const CacheTTL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CacheTTL" }),
);

export type CacheTTL = typeof Schema_String.Type;

export const SystemTool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_21,
    ),
  }).annotate({ identifier: "SystemTool" }),
);

export type SystemTool = {
  readonly name: typeof Schema_String.Type;
};

export const AutoToolChoice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AutoToolChoice" }),
);

export type AutoToolChoice = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const AnyToolChoice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AnyToolChoice" }),
);

export type AnyToolChoice = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const SpecificToolChoice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_21,
    ),
  }).annotate({ identifier: "SpecificToolChoice" }),
);

export type SpecificToolChoice = {
  readonly name: typeof Schema_String.Type;
};

export const OutputFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputFormatType" }),
);

export type OutputFormatType = typeof Schema_String.Type;

export const ToolUseBlockDelta = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    input: Schema_String,
  }).annotate({ identifier: "ToolUseBlockDelta" }),
);

export type ToolUseBlockDelta = {
  readonly input: typeof Schema_String.Type;
};

export const ToolResultBlockDelta = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
      Schema_Struct({
        json: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "json" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolResultBlockDelta" }),
);

export type ToolResultBlockDelta =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly json: typeof Schema_Json.Type;
    };

export const ReasoningContentBlockDelta = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
      Schema_Struct({
        redactedContent: Schema_String,
      }).annotate({ title: "redactedContent" }),
      Schema_Struct({
        signature: Schema_String,
      }).annotate({ title: "signature" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReasoningContentBlockDelta", format: "password" }),
);

export type ReasoningContentBlockDelta =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly redactedContent: typeof Schema_String.Type;
    }
  | {
      readonly signature: typeof Schema_String.Type;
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

export const GuardrailContentFilterStrength = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "GuardrailContentFilterStrength" }),
);

export type GuardrailContentFilterStrength = typeof Schema_String.Type;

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

export const GuardrailContextualGroundingFilterType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailContextualGroundingFilterType",
    }),
  );

export type GuardrailContextualGroundingFilterType = typeof Schema_String.Type;

export const GuardrailContextualGroundingPolicyAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailContextualGroundingPolicyAction",
    }),
  );

export type GuardrailContextualGroundingPolicyAction =
  typeof Schema_String.Type;

export const GuardrailAutomatedReasoningTooComplexFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "GuardrailAutomatedReasoningTooComplexFinding" }),
  );

export type GuardrailAutomatedReasoningTooComplexFinding = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const GuardrailAutomatedReasoningNoTranslationsFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "GuardrailAutomatedReasoningNoTranslationsFinding",
    }),
  );

export type GuardrailAutomatedReasoningNoTranslationsFinding = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const ImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageFormat" }),
);

export type ImageFormat = typeof Schema_String.Type;

export const ErrorBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorBlock", format: "password" }),
);

export type ErrorBlock = {
  readonly message?: typeof Schema_String.Type;
};

export const DocumentFormat: Schema_Codec<DocumentFormat> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DocumentFormat" }),
  );

export type DocumentFormat = typeof Schema_String.Type;

export const CitationsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
  }).annotate({ identifier: "CitationsConfig" }),
);

export type CitationsConfig = {
  readonly enabled: typeof Schema_Boolean.Type;
};

export const VideoFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoFormat" }),
);

export type VideoFormat = typeof Schema_String.Type;

export const AudioFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioFormat" }),
);

export type AudioFormat = typeof Schema_String.Type;

export const ToolUseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ToolUseType" }),
);

export type ToolUseType = typeof Schema_String.Type;

export const ToolResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ToolResultStatus" }),
);

export type ToolResultStatus = typeof Schema_String.Type;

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

export const CitationGeneratedContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CitationGeneratedContent" }),
);

export type CitationGeneratedContent = {
  readonly text: typeof Schema_String.Type;
};

export const SearchResultContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String,
  }).annotate({ identifier: "SearchResultContentBlock" }),
);

export type SearchResultContentBlock = {
  readonly text: typeof Schema_String.Type;
};

export const ToolReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    serverName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "ToolReference" }),
);

export type ToolReference = {
  readonly type?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly serverName?: typeof Schema_String.Type;
};

export const GuardrailConverseContentQualifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GuardrailConverseContentQualifier" }),
  );

export type GuardrailConverseContentQualifier = typeof Schema_String.Type;

export const GuardrailConverseImageFormat = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "GuardrailConverseImageFormat" }),
);

export type GuardrailConverseImageFormat = typeof Schema_String.Type;

export const GuardrailConverseImageSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          bytes: Schema_String.check(Schema_isMinLength(1)),
        }).annotate({ title: "bytes" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "GuardrailConverseImageSource",
      format: "password",
    }),
);

export type GuardrailConverseImageSource = {
  readonly bytes: typeof Schema_String.Type;
};

export const ToolInputSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        json: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "json" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolInputSchema" }),
);

export type ToolInputSchema = {
  readonly json: typeof Schema_Json.Type;
};

export const JsonSchemaDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schema: Schema_String,
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JsonSchemaDefinition" }),
);

export type JsonSchemaDefinition = {
  readonly schema: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const GuardrailChecksContentFilterCategory =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailChecksContentFilterCategory",
    }),
  );

export type GuardrailChecksContentFilterCategory = typeof Schema_String.Type;

export const GuardrailChecksPromptAttackCategory =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailChecksPromptAttackCategory",
    }),
  );

export type GuardrailChecksPromptAttackCategory = typeof Schema_String.Type;

export const GuardrailChecksSensitiveInformationEntityType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailChecksSensitiveInformationEntityType",
    }),
  );

export type GuardrailChecksSensitiveInformationEntityType =
  typeof Schema_String.Type;

export const CitationSourceContentDelta = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CitationSourceContentDelta" }),
);

export type CitationSourceContentDelta = {
  readonly text?: typeof Schema_String.Type;
};

export const GuardrailAutomatedReasoningRule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(12), schemaPattern_22),
        ),
      ),
      policyVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_23),
        ),
      ),
    }).annotate({ identifier: "GuardrailAutomatedReasoningRule" }),
);

export type GuardrailAutomatedReasoningRule = {
  readonly identifier?: typeof Schema_String.Type;
  readonly policyVersionArn?: typeof Schema_String.Type;
};

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_17,
    ),
    bucketOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = {
  readonly uri: typeof Schema_String.Type;
  readonly bucketOwner?: typeof Schema_String.Type;
};

export const DocumentContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DocumentContentBlock" }),
);

export type DocumentContentBlock = {
  readonly text: typeof Schema_String.Type;
};

export const CitationSourceContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CitationSourceContent" }),
);

export type CitationSourceContent = {
  readonly text: typeof Schema_String.Type;
};

export const WebLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WebLocation" }),
);

export type WebLocation = {
  readonly url?: typeof Schema_String.Type;
  readonly domain?: typeof Schema_String.Type;
};

export const DocumentCharLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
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
  }).annotate({ identifier: "DocumentCharLocation" }),
);

export type DocumentCharLocation = {
  readonly documentIndex?: typeof Schema_Number.Type;
  readonly start?: typeof Schema_Number.Type;
  readonly end?: typeof Schema_Number.Type;
};

export const DocumentPageLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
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
  }).annotate({ identifier: "DocumentPageLocation" }),
);

export type DocumentPageLocation = {
  readonly documentIndex?: typeof Schema_Number.Type;
  readonly start?: typeof Schema_Number.Type;
  readonly end?: typeof Schema_Number.Type;
};

export const DocumentChunkLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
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
  }).annotate({ identifier: "DocumentChunkLocation" }),
);

export type DocumentChunkLocation = {
  readonly documentIndex?: typeof Schema_Number.Type;
  readonly start?: typeof Schema_Number.Type;
  readonly end?: typeof Schema_Number.Type;
};

export const SearchResultLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    searchResultIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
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
  }).annotate({ identifier: "SearchResultLocation" }),
);

export type SearchResultLocation = {
  readonly searchResultIndex?: typeof Schema_Number.Type;
  readonly start?: typeof Schema_Number.Type;
  readonly end?: typeof Schema_Number.Type;
};

export const GuardrailAutomatedReasoningStatement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logic: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      naturalLanguage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }).annotate({ identifier: "GuardrailAutomatedReasoningStatement" }),
  );

export type GuardrailAutomatedReasoningStatement = {
  readonly logic?: typeof Schema_String.Type;
  readonly naturalLanguage?: typeof Schema_String.Type;
};

export const GuardrailAutomatedReasoningInputTextReference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      text: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }).annotate({
      identifier: "GuardrailAutomatedReasoningInputTextReference",
    }),
  );

export type GuardrailAutomatedReasoningInputTextReference = {
  readonly text?: typeof Schema_String.Type;
};

export const GuardrailAutomatedReasoningLogicWarningType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GuardrailAutomatedReasoningLogicWarningType",
    }),
  );

export type GuardrailAutomatedReasoningLogicWarningType =
  typeof Schema_String.Type;

export const MessageStopEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stopReason: StopReason,
    additionalModelResponseFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "MessageStopEvent" }),
);

export type MessageStopEvent = {
  readonly stopReason: StopReason;
  readonly additionalModelResponseFields?: typeof Schema_Json.Type;
};

export const ListAsyncInvokesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    submitTimeAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    submitTimeBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusEquals: Schema_optionalKey(optionalRestJsonMember(AsyncInvokeStatus)),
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
          schemaPattern_10,
        ),
      ),
    ),
    sortBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<SortAsyncInvocationBy> => SortAsyncInvocationBy,
        ).annotate({ default: "SubmissionTime" }),
      ),
    ),
    sortOrder: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<SortOrder> => SortOrder).annotate({
          default: "Descending",
        }),
      ),
    ),
  }),
);

export type ListAsyncInvokesRequest = {
  readonly submitTimeAfter?: typeof Schema_String.Type;
  readonly submitTimeBefore?: typeof Schema_String.Type;
  readonly statusEquals?: AsyncInvokeStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortAsyncInvocationBy;
  readonly sortOrder?: SortOrder;
};

export const InvokeModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    body: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    accept: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    modelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    trace: Schema_optionalKey(optionalRestJsonMember(Trace)),
    guardrailIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern),
      ),
    ),
    guardrailVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    performanceConfigLatency: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<PerformanceConfigLatency> =>
            PerformanceConfigLatency,
        ).annotate({ default: "standard" }),
      ),
    ),
    serviceTier: Schema_optionalKey(optionalRestJsonMember(ServiceTierType)),
    requestMetadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(8500),
        ),
      ),
    ),
  }),
);

export type InvokeModelRequest = {
  readonly body?: typeof Schema_Uint8Array.Type;
  readonly contentType?: typeof Schema_String.Type;
  readonly accept?: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly trace?: Trace;
  readonly guardrailIdentifier?: typeof Schema_String.Type;
  readonly guardrailVersion?: typeof Schema_String.Type;
  readonly performanceConfigLatency?: PerformanceConfigLatency;
  readonly serviceTier?: ServiceTierType;
  readonly requestMetadata?: typeof Schema_String.Type;
};

export const InvokeModelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    contentType: Schema_String,
    performanceConfigLatency: Schema_optionalKey(
      optionalRestJsonMember(PerformanceConfigLatency),
    ),
    serviceTier: Schema_optionalKey(optionalRestJsonMember(ServiceTierType)),
  }),
);

export type InvokeModelResponse = {
  readonly body: typeof Schema_Uint8Array.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly performanceConfigLatency?: PerformanceConfigLatency;
  readonly serviceTier?: ServiceTierType;
};

export const InvokeModelWithResponseStreamRequest = InvokeModelRequest;

export type InvokeModelWithResponseStreamRequest = {
  readonly body?: typeof Schema_Uint8Array.Type;
  readonly contentType?: typeof Schema_String.Type;
  readonly accept?: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly trace?: Trace;
  readonly guardrailIdentifier?: typeof Schema_String.Type;
  readonly guardrailVersion?: typeof Schema_String.Type;
  readonly performanceConfigLatency?: PerformanceConfigLatency;
  readonly serviceTier?: ServiceTierType;
  readonly requestMetadata?: typeof Schema_String.Type;
};

export const ServiceTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ServiceTierType,
  }).annotate({ identifier: "ServiceTier" }),
);

export type ServiceTier = {
  readonly type: ServiceTierType;
};

export const InvokeModelWithBidirectionalStreamOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          chunk: BidirectionalOutputPayloadPart,
        }).annotate({ title: "chunk" }),
        Schema_Struct({
          internalServerException: InternalServerException,
        }).annotate({ title: "internalServerException" }),
        Schema_Struct({
          modelStreamErrorException: ModelStreamErrorException,
        }).annotate({ title: "modelStreamErrorException" }),
        Schema_Struct({
          validationException: ValidationException,
        }).annotate({ title: "validationException" }),
        Schema_Struct({
          throttlingException: ThrottlingException,
        }).annotate({ title: "throttlingException" }),
        Schema_Struct({
          modelTimeoutException: ModelTimeoutException,
        }).annotate({ title: "modelTimeoutException" }),
        Schema_Struct({
          serviceUnavailableException: ServiceUnavailableException,
        }).annotate({ title: "serviceUnavailableException" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "InvokeModelWithBidirectionalStreamOutput" }),
  );

export type InvokeModelWithBidirectionalStreamOutput =
  | {
      readonly chunk: BidirectionalOutputPayloadPart;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly modelStreamErrorException: ModelStreamErrorException;
    }
  | {
      readonly validationException: ValidationException;
    }
  | {
      readonly throttlingException: ThrottlingException;
    }
  | {
      readonly modelTimeoutException: ModelTimeoutException;
    }
  | {
      readonly serviceUnavailableException: ServiceUnavailableException;
    };

export const ResponseStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        chunk: PayloadPart,
      }).annotate({ title: "chunk" }),
      Schema_Struct({
        internalServerException: InternalServerException,
      }).annotate({ title: "internalServerException" }),
      Schema_Struct({
        modelStreamErrorException: ModelStreamErrorException,
      }).annotate({ title: "modelStreamErrorException" }),
      Schema_Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
      Schema_Struct({
        throttlingException: ThrottlingException,
      }).annotate({ title: "throttlingException" }),
      Schema_Struct({
        modelTimeoutException: ModelTimeoutException,
      }).annotate({ title: "modelTimeoutException" }),
      Schema_Struct({
        serviceUnavailableException: ServiceUnavailableException,
      }).annotate({ title: "serviceUnavailableException" }),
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
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly modelStreamErrorException: ModelStreamErrorException;
    }
  | {
      readonly validationException: ValidationException;
    }
  | {
      readonly throttlingException: ThrottlingException;
    }
  | {
      readonly modelTimeoutException: ModelTimeoutException;
    }
  | {
      readonly serviceUnavailableException: ServiceUnavailableException;
    };

export const GuardrailCoverage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    textCharacters: Schema_optionalKey(
      optionalRestJsonMember(GuardrailTextCharactersCoverage),
    ),
    images: Schema_optionalKey(optionalRestJsonMember(GuardrailImageCoverage)),
  }).annotate({ identifier: "GuardrailCoverage" }),
);

export type GuardrailCoverage = {
  readonly textCharacters?: GuardrailTextCharactersCoverage;
  readonly images?: GuardrailImageCoverage;
};

export const MessageStartEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    role: ConversationRole,
  }).annotate({ identifier: "MessageStartEvent" }),
);

export type MessageStartEvent = {
  readonly role: ConversationRole;
};

export const PromptVariableMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PromptVariableValues)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "PromptVariableMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PromptVariableMap = Readonly<
  Record<typeof Schema_String.Type, PromptVariableValues>
>;

export const AsyncInvokeOutputDataConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          s3OutputDataConfig: AsyncInvokeS3OutputDataConfig,
        }).annotate({ title: "s3OutputDataConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AsyncInvokeOutputDataConfig" }),
);

export type AsyncInvokeOutputDataConfig = {
  readonly s3OutputDataConfig: AsyncInvokeS3OutputDataConfig;
};

export const GuardrailChecksMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    role: GuardrailChecksRole,
    content: Schema_Array(GuardrailChecksContentBlock).check(
      Schema_isMinLength(1),
    ),
  }).annotate({ identifier: "GuardrailChecksMessage" }),
);

export type GuardrailChecksMessage = {
  readonly role: GuardrailChecksRole;
  readonly content: ReadonlyArray<GuardrailChecksContentBlock>;
};

export const GuardrailChecksUsageResults = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contentFilter: Schema_optionalKey(
        optionalRestJsonMember(GuardrailChecksContentFilterUsage),
      ),
      promptAttack: Schema_optionalKey(
        optionalRestJsonMember(GuardrailChecksPromptAttackUsage),
      ),
      sensitiveInformation: Schema_optionalKey(
        optionalRestJsonMember(GuardrailChecksSensitiveInformationUsage),
      ),
    }).annotate({ identifier: "GuardrailChecksUsageResults" }),
);

export type GuardrailChecksUsageResults = {
  readonly contentFilter?: GuardrailChecksContentFilterUsage;
  readonly promptAttack?: GuardrailChecksPromptAttackUsage;
  readonly sensitiveInformation?: GuardrailChecksSensitiveInformationUsage;
};

export const InvokeModelWithBidirectionalStreamInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          chunk: BidirectionalInputPayloadPart,
        }).annotate({ title: "chunk" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "InvokeModelWithBidirectionalStreamInput" }),
  );

export type InvokeModelWithBidirectionalStreamInput = {
  readonly chunk: BidirectionalInputPayloadPart;
};

export const GuardrailTextBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String,
    qualifiers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GuardrailContentQualifier)),
    ),
  }).annotate({ identifier: "GuardrailTextBlock" }),
);

export type GuardrailTextBlock = {
  readonly text: typeof Schema_String.Type;
  readonly qualifiers?: ReadonlyArray<GuardrailContentQualifier>;
};

export const GuardrailImageBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: GuardrailImageFormat,
    source: GuardrailImageSource,
  }).annotate({ identifier: "GuardrailImageBlock", format: "password" }),
);

export type GuardrailImageBlock = {
  readonly format: GuardrailImageFormat;
  readonly source: GuardrailImageSource;
};

export const AppliedGuardrailDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guardrailId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_14),
      ),
    ),
    guardrailVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    guardrailArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_15),
      ),
    ),
    guardrailOrigin: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GuardrailOrigin)),
    ),
    guardrailOwnership: Schema_optionalKey(
      optionalRestJsonMember(GuardrailOwnership),
    ),
  }).annotate({ identifier: "AppliedGuardrailDetails" }),
);

export type AppliedGuardrailDetails = {
  readonly guardrailId?: typeof Schema_String.Type;
  readonly guardrailVersion?: typeof Schema_String.Type;
  readonly guardrailArn?: typeof Schema_String.Type;
  readonly guardrailOrigin?: ReadonlyArray<GuardrailOrigin>;
  readonly guardrailOwnership?: GuardrailOwnership;
};

export const CachePointBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: CachePointType,
    ttl: Schema_optionalKey(optionalRestJsonMember(CacheTTL)),
  }).annotate({ identifier: "CachePointBlock" }),
);

export type CachePointBlock = {
  readonly type: CachePointType;
  readonly ttl?: CacheTTL;
};

export const CacheDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ttl: CacheTTL,
    inputTokens: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "CacheDetail" }),
);

export type CacheDetail = {
  readonly ttl: CacheTTL;
  readonly inputTokens: typeof Schema_Number.Type;
};

export const ToolChoice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        auto: AutoToolChoice,
      }).annotate({ title: "auto" }),
      Schema_Struct({
        any: AnyToolChoice,
      }).annotate({ title: "any" }),
      Schema_Struct({
        tool: SpecificToolChoice,
      }).annotate({ title: "tool" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolChoice" }),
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

export const GuardrailTopic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    type: GuardrailTopicType,
    action: GuardrailTopicPolicyAction,
    detected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailTopic" }),
);

export type GuardrailTopic = {
  readonly name: typeof Schema_String.Type;
  readonly type: GuardrailTopicType;
  readonly action: GuardrailTopicPolicyAction;
  readonly detected?: typeof Schema_Boolean.Type;
};

export const GuardrailContentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: GuardrailContentFilterType,
    confidence: GuardrailContentFilterConfidence,
    filterStrength: Schema_optionalKey(
      optionalRestJsonMember(GuardrailContentFilterStrength),
    ),
    action: GuardrailContentPolicyAction,
    detected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailContentFilter" }),
);

export type GuardrailContentFilter = {
  readonly type: GuardrailContentFilterType;
  readonly confidence: GuardrailContentFilterConfidence;
  readonly filterStrength?: GuardrailContentFilterStrength;
  readonly action: GuardrailContentPolicyAction;
  readonly detected?: typeof Schema_Boolean.Type;
};

export const GuardrailCustomWord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    match: Schema_String,
    action: GuardrailWordPolicyAction,
    detected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailCustomWord" }),
);

export type GuardrailCustomWord = {
  readonly match: typeof Schema_String.Type;
  readonly action: GuardrailWordPolicyAction;
  readonly detected?: typeof Schema_Boolean.Type;
};

export const GuardrailManagedWord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    match: Schema_String,
    type: GuardrailManagedWordType,
    action: GuardrailWordPolicyAction,
    detected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailManagedWord" }),
);

export type GuardrailManagedWord = {
  readonly match: typeof Schema_String.Type;
  readonly type: GuardrailManagedWordType;
  readonly action: GuardrailWordPolicyAction;
  readonly detected?: typeof Schema_Boolean.Type;
};

export const GuardrailPiiEntityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    match: Schema_String,
    type: GuardrailPiiEntityType,
    action: GuardrailSensitiveInformationPolicyAction,
    detected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailPiiEntityFilter" }),
);

export type GuardrailPiiEntityFilter = {
  readonly match: typeof Schema_String.Type;
  readonly type: GuardrailPiiEntityType;
  readonly action: GuardrailSensitiveInformationPolicyAction;
  readonly detected?: typeof Schema_Boolean.Type;
};

export const GuardrailRegexFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    match: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    regex: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    action: GuardrailSensitiveInformationPolicyAction,
    detected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GuardrailRegexFilter" }),
);

export type GuardrailRegexFilter = {
  readonly name?: typeof Schema_String.Type;
  readonly match?: typeof Schema_String.Type;
  readonly regex?: typeof Schema_String.Type;
  readonly action: GuardrailSensitiveInformationPolicyAction;
  readonly detected?: typeof Schema_Boolean.Type;
};

export const GuardrailContextualGroundingFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: GuardrailContextualGroundingFilterType,
      threshold: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      score: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      action: GuardrailContextualGroundingPolicyAction,
      detected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "GuardrailContextualGroundingFilter" }),
  );

export type GuardrailContextualGroundingFilter = {
  readonly type: GuardrailContextualGroundingFilterType;
  readonly threshold: typeof Schema_Number.Type;
  readonly score: typeof Schema_Number.Type;
  readonly action: GuardrailContextualGroundingPolicyAction;
  readonly detected?: typeof Schema_Boolean.Type;
};

export const ImageBlockStart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: ImageFormat,
  }).annotate({ identifier: "ImageBlockStart" }),
);

export type ImageBlockStart = {
  readonly format: ImageFormat;
};

export const ToolUseBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toolUseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_20,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_21,
    ),
    input: Schema_Json.annotate({ expected: "JSON value" }),
    type: Schema_optionalKey(optionalRestJsonMember(ToolUseType)),
  }).annotate({ identifier: "ToolUseBlock" }),
);

export type ToolUseBlock = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly input: typeof Schema_Json.Type;
  readonly type?: ToolUseType;
};

export const ToolUseBlockStart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toolUseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_20,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_21,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ToolUseType)),
  }).annotate({ identifier: "ToolUseBlockStart" }),
);

export type ToolUseBlockStart = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type?: ToolUseType;
};

export const ToolResultBlockStart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toolUseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_20,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(ToolResultStatus)),
  }).annotate({ identifier: "ToolResultBlockStart" }),
);

export type ToolResultBlockStart = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly status?: ToolResultStatus;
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

export const SearchResultBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_String,
    title: Schema_String,
    content: Schema_Array(SearchResultContentBlock),
    citations: Schema_optionalKey(optionalRestJsonMember(CitationsConfig)),
  }).annotate({ identifier: "SearchResultBlock" }),
);

export type SearchResultBlock = {
  readonly source: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly content: ReadonlyArray<SearchResultContentBlock>;
  readonly citations?: CitationsConfig;
};

export const ToolAdditionBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tool: ToolReference,
  }).annotate({ identifier: "ToolAdditionBlock" }),
);

export type ToolAdditionBlock = {
  readonly tool: ToolReference;
};

export const ToolRemovalBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tool: ToolReference,
  }).annotate({ identifier: "ToolRemovalBlock" }),
);

export type ToolRemovalBlock = {
  readonly tool: ToolReference;
};

export const GuardrailConverseTextBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String,
    qualifiers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GuardrailConverseContentQualifier)),
    ),
  }).annotate({ identifier: "GuardrailConverseTextBlock" }),
);

export type GuardrailConverseTextBlock = {
  readonly text: typeof Schema_String.Type;
  readonly qualifiers?: ReadonlyArray<GuardrailConverseContentQualifier>;
};

export const GuardrailConverseImageBlock = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      format: GuardrailConverseImageFormat,
      source: GuardrailConverseImageSource,
    }).annotate({
      identifier: "GuardrailConverseImageBlock",
      format: "password",
    }),
);

export type GuardrailConverseImageBlock = {
  readonly format: GuardrailConverseImageFormat;
  readonly source: GuardrailConverseImageSource;
};

export const ToolSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_21,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    inputSchema: ToolInputSchema,
    strict: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ToolSpecification" }),
);

export type ToolSpecification = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly inputSchema: ToolInputSchema;
  readonly strict?: typeof Schema_Boolean.Type;
};

export const OutputFormatStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        jsonSchema: JsonSchemaDefinition,
      }).annotate({ title: "jsonSchema" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutputFormatStructure", format: "password" }),
);

export type OutputFormatStructure = {
  readonly jsonSchema: JsonSchemaDefinition;
};

export const GuardrailChecksContentFilterCategoryConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      category: GuardrailChecksContentFilterCategory,
    }).annotate({ identifier: "GuardrailChecksContentFilterCategoryConfig" }),
  );

export type GuardrailChecksContentFilterCategoryConfig = {
  readonly category: GuardrailChecksContentFilterCategory;
};

export const GuardrailChecksContentFilterResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      category: GuardrailChecksContentFilterCategory,
      severityScore: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "GuardrailChecksContentFilterResultEntry" }),
  );

export type GuardrailChecksContentFilterResultEntry = {
  readonly category: GuardrailChecksContentFilterCategory;
  readonly severityScore: typeof Schema_Number.Type;
};

export const GuardrailChecksPromptAttackCategoryConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      category: GuardrailChecksPromptAttackCategory,
    }).annotate({ identifier: "GuardrailChecksPromptAttackCategoryConfig" }),
  );

export type GuardrailChecksPromptAttackCategoryConfig = {
  readonly category: GuardrailChecksPromptAttackCategory;
};

export const GuardrailChecksPromptAttackResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      category: GuardrailChecksPromptAttackCategory,
      severityScore: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "GuardrailChecksPromptAttackResultEntry" }),
  );

export type GuardrailChecksPromptAttackResultEntry = {
  readonly category: GuardrailChecksPromptAttackCategory;
  readonly severityScore: typeof Schema_Number.Type;
};

export const GuardrailChecksSensitiveInformationEntityConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: GuardrailChecksSensitiveInformationEntityType,
    }).annotate({
      identifier: "GuardrailChecksSensitiveInformationEntityConfig",
    }),
  );

export type GuardrailChecksSensitiveInformationEntityConfig = {
  readonly type: GuardrailChecksSensitiveInformationEntityType;
};

export const GuardrailChecksSensitiveInformationResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: GuardrailChecksSensitiveInformationEntityType,
      confidenceScore: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      beginOffset: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      endOffset: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      messageIndex: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      contentIndex: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({
      identifier: "GuardrailChecksSensitiveInformationResultEntry",
    }),
  );

export type GuardrailChecksSensitiveInformationResultEntry = {
  readonly type: GuardrailChecksSensitiveInformationEntityType;
  readonly confidenceScore: typeof Schema_Number.Type;
  readonly beginOffset: typeof Schema_Number.Type;
  readonly endOffset: typeof Schema_Number.Type;
  readonly messageIndex: typeof Schema_Number.Type;
  readonly contentIndex: typeof Schema_Number.Type;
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
  ).annotate({ identifier: "ImageSource", format: "password" }),
);

export type ImageSource =
  | {
      readonly bytes: typeof Schema_String.Type;
    }
  | {
      readonly s3Location: S3Location;
    };

export const VideoSource = /* @__PURE__ */ initializeSchema(() =>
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
  ).annotate({ identifier: "VideoSource" }),
);

export type VideoSource =
  | {
      readonly bytes: typeof Schema_String.Type;
    }
  | {
      readonly s3Location: S3Location;
    };

export const AudioSource = /* @__PURE__ */ initializeSchema(() =>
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
  ).annotate({ identifier: "AudioSource", format: "password" }),
);

export type AudioSource =
  | {
      readonly bytes: typeof Schema_String.Type;
    }
  | {
      readonly s3Location: S3Location;
    };

export const DocumentSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        bytes: Schema_String.check(Schema_isMinLength(1)),
      }).annotate({ title: "bytes" }),
      Schema_Struct({
        s3Location: S3Location,
      }).annotate({ title: "s3Location" }),
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
      Schema_Struct({
        content: Schema_Array(DocumentContentBlock),
      }).annotate({ title: "content" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DocumentSource" }),
);

export type DocumentSource =
  | {
      readonly bytes: typeof Schema_String.Type;
    }
  | {
      readonly s3Location: S3Location;
    }
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly content: ReadonlyArray<DocumentContentBlock>;
    };

export const CitationLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        web: WebLocation,
      }).annotate({ title: "web" }),
      Schema_Struct({
        documentChar: DocumentCharLocation,
      }).annotate({ title: "documentChar" }),
      Schema_Struct({
        documentPage: DocumentPageLocation,
      }).annotate({ title: "documentPage" }),
      Schema_Struct({
        documentChunk: DocumentChunkLocation,
      }).annotate({ title: "documentChunk" }),
      Schema_Struct({
        searchResultLocation: SearchResultLocation,
      }).annotate({ title: "searchResultLocation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CitationLocation" }),
);

export type CitationLocation =
  | {
      readonly web: WebLocation;
    }
  | {
      readonly documentChar: DocumentCharLocation;
    }
  | {
      readonly documentPage: DocumentPageLocation;
    }
  | {
      readonly documentChunk: DocumentChunkLocation;
    }
  | {
      readonly searchResultLocation: SearchResultLocation;
    };

export const GuardrailAutomatedReasoningScenario =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      statements: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningStatement),
        ),
      ),
    }).annotate({ identifier: "GuardrailAutomatedReasoningScenario" }),
  );

export type GuardrailAutomatedReasoningScenario = {
  readonly statements?: ReadonlyArray<GuardrailAutomatedReasoningStatement>;
};

export const GuardrailAutomatedReasoningTranslation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      premises: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningStatement),
        ),
      ),
      claims: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningStatement),
        ),
      ),
      untranslatedPremises: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningInputTextReference),
        ),
      ),
      untranslatedClaims: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningInputTextReference),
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
    }).annotate({ identifier: "GuardrailAutomatedReasoningTranslation" }),
  );

export type GuardrailAutomatedReasoningTranslation = {
  readonly premises?: ReadonlyArray<GuardrailAutomatedReasoningStatement>;
  readonly claims?: ReadonlyArray<GuardrailAutomatedReasoningStatement>;
  readonly untranslatedPremises?: ReadonlyArray<GuardrailAutomatedReasoningInputTextReference>;
  readonly untranslatedClaims?: ReadonlyArray<GuardrailAutomatedReasoningInputTextReference>;
  readonly confidence?: typeof Schema_Number.Type;
};

export const GuardrailAutomatedReasoningLogicWarning =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningLogicWarningType),
      ),
      premises: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningStatement),
        ),
      ),
      claims: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningStatement),
        ),
      ),
    }).annotate({ identifier: "GuardrailAutomatedReasoningLogicWarning" }),
  );

export type GuardrailAutomatedReasoningLogicWarning = {
  readonly type?: GuardrailAutomatedReasoningLogicWarningType;
  readonly premises?: ReadonlyArray<GuardrailAutomatedReasoningStatement>;
  readonly claims?: ReadonlyArray<GuardrailAutomatedReasoningStatement>;
};

export const InvokeModelWithBidirectionalStreamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      body: InvokeModelWithBidirectionalStreamOutput,
    }),
  );

export type InvokeModelWithBidirectionalStreamResponse = {
  readonly body: InvokeModelWithBidirectionalStreamOutput;
};

export const InvokeModelWithResponseStreamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      body: ResponseStream,
      contentType: Schema_String,
      performanceConfigLatency: Schema_optionalKey(
        optionalRestJsonMember(PerformanceConfigLatency),
      ),
      serviceTier: Schema_optionalKey(optionalRestJsonMember(ServiceTierType)),
    }),
  );

export type InvokeModelWithResponseStreamResponse = {
  readonly body: ResponseStream;
  readonly contentType: typeof Schema_String.Type;
  readonly performanceConfigLatency?: PerformanceConfigLatency;
  readonly serviceTier?: ServiceTierType;
};

export const GuardrailInvocationMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guardrailProcessingLatency: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    usage: Schema_optionalKey(optionalRestJsonMember(GuardrailUsage)),
    guardrailCoverage: Schema_optionalKey(
      optionalRestJsonMember(GuardrailCoverage),
    ),
  }).annotate({ identifier: "GuardrailInvocationMetrics" }),
);

export type GuardrailInvocationMetrics = {
  readonly guardrailProcessingLatency?: typeof Schema_Number.Type;
  readonly usage?: GuardrailUsage;
  readonly guardrailCoverage?: GuardrailCoverage;
};

export const GetAsyncInvokeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      invocationArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      modelArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      clientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_8,
          ),
        ),
      ),
      status: AsyncInvokeStatus,
      failureMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      submitTime: Schema_String.annotate({ format: "date-time" }),
      lastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      outputDataConfig: AsyncInvokeOutputDataConfig,
    }),
);

export type GetAsyncInvokeResponseContent = {
  readonly invocationArn: typeof Schema_String.Type;
  readonly modelArn: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly status: AsyncInvokeStatus;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly submitTime: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly outputDataConfig: AsyncInvokeOutputDataConfig;
};

export const StartAsyncInvokeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    modelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
    modelInput: Schema_Json.annotate({
      expected: "JSON value",
      format: "password",
    }),
    outputDataConfig: AsyncInvokeOutputDataConfig,
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type StartAsyncInvokeRequest = {
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly modelInput: typeof Schema_Json.Type;
  readonly outputDataConfig: AsyncInvokeOutputDataConfig;
  readonly tags?: ReadonlyArray<Tag>;
};

export const AsyncInvokeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invocationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    modelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    clientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AsyncInvokeStatus)),
    failureMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    submitTime: Schema_String.annotate({ format: "date-time" }),
    lastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    outputDataConfig: AsyncInvokeOutputDataConfig,
  }).annotate({ identifier: "AsyncInvokeSummary" }),
);

export type AsyncInvokeSummary = {
  readonly invocationArn: typeof Schema_String.Type;
  readonly modelArn: typeof Schema_String.Type;
  readonly clientRequestToken?: typeof Schema_String.Type;
  readonly status?: AsyncInvokeStatus;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly submitTime: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly outputDataConfig: AsyncInvokeOutputDataConfig;
};

export const InvokeModelWithBidirectionalStreamRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      body: awsEventStreamInput(InvokeModelWithBidirectionalStreamInput),
    }),
  );

export type InvokeModelWithBidirectionalStreamRequest = {
  readonly modelId: typeof Schema_String.Type;
  readonly body: InvokeModelWithBidirectionalStreamInput;
};

export const GuardrailContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: GuardrailTextBlock,
      }).annotate({ title: "text" }),
      Schema_Struct({
        image: GuardrailImageBlock,
      }).annotate({ title: "image" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GuardrailContentBlock" }),
);

export type GuardrailContentBlock =
  | {
      readonly text: GuardrailTextBlock;
    }
  | {
      readonly image: GuardrailImageBlock;
    };

export const TokenUsage = /* @__PURE__ */ initializeSchema(() =>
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
    cacheDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CacheDetail)),
    ),
  }).annotate({ identifier: "TokenUsage" }),
);

export type TokenUsage = {
  readonly inputTokens: typeof Schema_Number.Type;
  readonly outputTokens: typeof Schema_Number.Type;
  readonly totalTokens: typeof Schema_Number.Type;
  readonly cacheReadInputTokens?: typeof Schema_Number.Type;
  readonly cacheWriteInputTokens?: typeof Schema_Number.Type;
  readonly cacheDetails?: ReadonlyArray<CacheDetail>;
};

export const GuardrailTopicPolicyAssessment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      topics: Schema_Array(GuardrailTopic),
    }).annotate({ identifier: "GuardrailTopicPolicyAssessment" }),
);

export type GuardrailTopicPolicyAssessment = {
  readonly topics: ReadonlyArray<GuardrailTopic>;
};

export const GuardrailContentPolicyAssessment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_Array(GuardrailContentFilter),
    }).annotate({ identifier: "GuardrailContentPolicyAssessment" }),
  );

export type GuardrailContentPolicyAssessment = {
  readonly filters: ReadonlyArray<GuardrailContentFilter>;
};

export const GuardrailWordPolicyAssessment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      customWords: Schema_Array(GuardrailCustomWord),
      managedWordLists: Schema_Array(GuardrailManagedWord),
    }).annotate({ identifier: "GuardrailWordPolicyAssessment" }),
);

export type GuardrailWordPolicyAssessment = {
  readonly customWords: ReadonlyArray<GuardrailCustomWord>;
  readonly managedWordLists: ReadonlyArray<GuardrailManagedWord>;
};

export const GuardrailSensitiveInformationPolicyAssessment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      piiEntities: Schema_Array(GuardrailPiiEntityFilter),
      regexes: Schema_Array(GuardrailRegexFilter),
    }).annotate({
      identifier: "GuardrailSensitiveInformationPolicyAssessment",
    }),
  );

export type GuardrailSensitiveInformationPolicyAssessment = {
  readonly piiEntities: ReadonlyArray<GuardrailPiiEntityFilter>;
  readonly regexes: ReadonlyArray<GuardrailRegexFilter>;
};

export const GuardrailContextualGroundingPolicyAssessment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailContextualGroundingFilter),
        ),
      ),
    }).annotate({ identifier: "GuardrailContextualGroundingPolicyAssessment" }),
  );

export type GuardrailContextualGroundingPolicyAssessment = {
  readonly filters?: ReadonlyArray<GuardrailContextualGroundingFilter>;
};

export const ContentBlockStart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        toolUse: ToolUseBlockStart,
      }).annotate({ title: "toolUse" }),
      Schema_Struct({
        toolResult: ToolResultBlockStart,
      }).annotate({ title: "toolResult" }),
      Schema_Struct({
        image: ImageBlockStart,
      }).annotate({ title: "image" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentBlockStart" }),
);

export type ContentBlockStart =
  | {
      readonly toolUse: ToolUseBlockStart;
    }
  | {
      readonly toolResult: ToolResultBlockStart;
    }
  | {
      readonly image: ImageBlockStart;
    };

export const GuardrailConverseContentBlock = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          text: GuardrailConverseTextBlock,
        }).annotate({ title: "text" }),
        Schema_Struct({
          image: GuardrailConverseImageBlock,
        }).annotate({ title: "image" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "GuardrailConverseContentBlock" }),
);

export type GuardrailConverseContentBlock =
  | {
      readonly text: GuardrailConverseTextBlock;
    }
  | {
      readonly image: GuardrailConverseImageBlock;
    };

export const Tool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        toolSpec: ToolSpecification,
      }).annotate({ title: "toolSpec" }),
      Schema_Struct({
        systemTool: SystemTool,
      }).annotate({ title: "systemTool" }),
      Schema_Struct({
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
      readonly systemTool: SystemTool;
    }
  | {
      readonly cachePoint: CachePointBlock;
    };

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: OutputFormatType,
    structure: OutputFormatStructure,
  }).annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = {
  readonly type: OutputFormatType;
  readonly structure: OutputFormatStructure;
};

export const GuardrailChecksContentFilterConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      categories: Schema_Array(
        GuardrailChecksContentFilterCategoryConfig,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
    }).annotate({ identifier: "GuardrailChecksContentFilterConfig" }),
  );

export type GuardrailChecksContentFilterConfig = {
  readonly categories: ReadonlyArray<GuardrailChecksContentFilterCategoryConfig>;
};

export const GuardrailChecksContentFilterResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: Schema_Array(GuardrailChecksContentFilterResultEntry),
    }).annotate({ identifier: "GuardrailChecksContentFilterResult" }),
  );

export type GuardrailChecksContentFilterResult = {
  readonly results: ReadonlyArray<GuardrailChecksContentFilterResultEntry>;
};

export const GuardrailChecksPromptAttackConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      categories: Schema_Array(GuardrailChecksPromptAttackCategoryConfig).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    }).annotate({ identifier: "GuardrailChecksPromptAttackConfig" }),
  );

export type GuardrailChecksPromptAttackConfig = {
  readonly categories: ReadonlyArray<GuardrailChecksPromptAttackCategoryConfig>;
};

export const GuardrailChecksPromptAttackResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: Schema_Array(GuardrailChecksPromptAttackResultEntry),
    }).annotate({ identifier: "GuardrailChecksPromptAttackResult" }),
  );

export type GuardrailChecksPromptAttackResult = {
  readonly results: ReadonlyArray<GuardrailChecksPromptAttackResultEntry>;
};

export const GuardrailChecksSensitiveInformationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entities: Schema_Array(
        GuardrailChecksSensitiveInformationEntityConfig,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(31)),
    }).annotate({ identifier: "GuardrailChecksSensitiveInformationConfig" }),
  );

export type GuardrailChecksSensitiveInformationConfig = {
  readonly entities: ReadonlyArray<GuardrailChecksSensitiveInformationEntityConfig>;
};

export const GuardrailChecksSensitiveInformationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: Schema_Array(GuardrailChecksSensitiveInformationResultEntry),
      truncated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "GuardrailChecksSensitiveInformationResult" }),
  );

export type GuardrailChecksSensitiveInformationResult = {
  readonly results: ReadonlyArray<GuardrailChecksSensitiveInformationResultEntry>;
  readonly truncated?: typeof Schema_Boolean.Type;
};

export const ImageBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: ImageFormat,
    source: ImageSource,
    error: Schema_optionalKey(optionalRestJsonMember(ErrorBlock)),
  }).annotate({ identifier: "ImageBlock" }),
);

export type ImageBlock = {
  readonly format: ImageFormat;
  readonly source: ImageSource;
  readonly error?: ErrorBlock;
};

export const ImageBlockDelta = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(optionalRestJsonMember(ImageSource)),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorBlock)),
  }).annotate({ identifier: "ImageBlockDelta" }),
);

export type ImageBlockDelta = {
  readonly source?: ImageSource;
  readonly error?: ErrorBlock;
};

export const VideoBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: VideoFormat,
    source: VideoSource,
  }).annotate({ identifier: "VideoBlock" }),
);

export type VideoBlock = {
  readonly format: VideoFormat;
  readonly source: VideoSource;
};

export const AudioBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: AudioFormat,
    source: AudioSource,
    error: Schema_optionalKey(optionalRestJsonMember(ErrorBlock)),
  }).annotate({ identifier: "AudioBlock" }),
);

export type AudioBlock = {
  readonly format: AudioFormat;
  readonly source: AudioSource;
  readonly error?: ErrorBlock;
};

export const DocumentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<DocumentFormat> => DocumentFormat,
        ).annotate({ default: "txt" }),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    source: DocumentSource,
    context: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    citations: Schema_optionalKey(optionalRestJsonMember(CitationsConfig)),
  }).annotate({ identifier: "DocumentBlock" }),
);

export type DocumentBlock = {
  readonly format?: DocumentFormat;
  readonly name: typeof Schema_String.Type;
  readonly source: DocumentSource;
  readonly context?: typeof Schema_String.Type;
  readonly citations?: CitationsConfig;
};

export const CitationsDelta = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    source: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceContent: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CitationSourceContentDelta)),
    ),
    location: Schema_optionalKey(optionalRestJsonMember(CitationLocation)),
  }).annotate({ identifier: "CitationsDelta" }),
);

export type CitationsDelta = {
  readonly title?: typeof Schema_String.Type;
  readonly source?: typeof Schema_String.Type;
  readonly sourceContent?: ReadonlyArray<CitationSourceContentDelta>;
  readonly location?: CitationLocation;
};

export const Citation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    source: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceContent: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CitationSourceContent)),
    ),
    location: Schema_optionalKey(optionalRestJsonMember(CitationLocation)),
  }).annotate({ identifier: "Citation" }),
);

export type Citation = {
  readonly title?: typeof Schema_String.Type;
  readonly source?: typeof Schema_String.Type;
  readonly sourceContent?: ReadonlyArray<CitationSourceContent>;
  readonly location?: CitationLocation;
};

export const GuardrailAutomatedReasoningTranslationOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      translations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningTranslation),
        ),
      ),
    }).annotate({ identifier: "GuardrailAutomatedReasoningTranslationOption" }),
  );

export type GuardrailAutomatedReasoningTranslationOption = {
  readonly translations?: ReadonlyArray<GuardrailAutomatedReasoningTranslation>;
};

export const GuardrailAutomatedReasoningValidFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      translation: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningTranslation),
      ),
      claimsTrueScenario: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningScenario),
      ),
      supportingRules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GuardrailAutomatedReasoningRule)),
      ),
      logicWarning: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningLogicWarning),
      ),
    }).annotate({ identifier: "GuardrailAutomatedReasoningValidFinding" }),
  );

export type GuardrailAutomatedReasoningValidFinding = {
  readonly translation?: GuardrailAutomatedReasoningTranslation;
  readonly claimsTrueScenario?: GuardrailAutomatedReasoningScenario;
  readonly supportingRules?: ReadonlyArray<GuardrailAutomatedReasoningRule>;
  readonly logicWarning?: GuardrailAutomatedReasoningLogicWarning;
};

export const GuardrailAutomatedReasoningInvalidFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      translation: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningTranslation),
      ),
      contradictingRules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GuardrailAutomatedReasoningRule)),
      ),
      logicWarning: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningLogicWarning),
      ),
    }).annotate({ identifier: "GuardrailAutomatedReasoningInvalidFinding" }),
  );

export type GuardrailAutomatedReasoningInvalidFinding = {
  readonly translation?: GuardrailAutomatedReasoningTranslation;
  readonly contradictingRules?: ReadonlyArray<GuardrailAutomatedReasoningRule>;
  readonly logicWarning?: GuardrailAutomatedReasoningLogicWarning;
};

export const GuardrailAutomatedReasoningSatisfiableFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      translation: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningTranslation),
      ),
      claimsTrueScenario: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningScenario),
      ),
      claimsFalseScenario: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningScenario),
      ),
      logicWarning: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningLogicWarning),
      ),
    }).annotate({
      identifier: "GuardrailAutomatedReasoningSatisfiableFinding",
    }),
  );

export type GuardrailAutomatedReasoningSatisfiableFinding = {
  readonly translation?: GuardrailAutomatedReasoningTranslation;
  readonly claimsTrueScenario?: GuardrailAutomatedReasoningScenario;
  readonly claimsFalseScenario?: GuardrailAutomatedReasoningScenario;
  readonly logicWarning?: GuardrailAutomatedReasoningLogicWarning;
};

export const GuardrailAutomatedReasoningImpossibleFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      translation: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningTranslation),
      ),
      contradictingRules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GuardrailAutomatedReasoningRule)),
      ),
      logicWarning: Schema_optionalKey(
        optionalRestJsonMember(GuardrailAutomatedReasoningLogicWarning),
      ),
    }).annotate({ identifier: "GuardrailAutomatedReasoningImpossibleFinding" }),
  );

export type GuardrailAutomatedReasoningImpossibleFinding = {
  readonly translation?: GuardrailAutomatedReasoningTranslation;
  readonly contradictingRules?: ReadonlyArray<GuardrailAutomatedReasoningRule>;
  readonly logicWarning?: GuardrailAutomatedReasoningLogicWarning;
};

export const ListAsyncInvokesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      asyncInvokeSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AsyncInvokeSummary)),
      ),
    }),
);

export type ListAsyncInvokesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly asyncInvokeSummaries?: ReadonlyArray<AsyncInvokeSummary>;
};

export const ApplyGuardrailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guardrailIdentifier: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    guardrailVersion: Schema_String.check(schemaPattern_2),
    source: GuardrailContentSource,
    content: Schema_Array(GuardrailContentBlock),
    outputScope: Schema_optionalKey(
      optionalRestJsonMember(GuardrailOutputScope),
    ),
  }),
);

export type ApplyGuardrailRequest = {
  readonly guardrailIdentifier: typeof Schema_String.Type;
  readonly guardrailVersion: typeof Schema_String.Type;
  readonly source: GuardrailContentSource;
  readonly content: ReadonlyArray<GuardrailContentBlock>;
  readonly outputScope?: GuardrailOutputScope;
};

export const ContentBlockStartEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: ContentBlockStart,
    contentBlockIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ContentBlockStartEvent" }),
);

export type ContentBlockStartEvent = {
  readonly start: ContentBlockStart;
  readonly contentBlockIndex: typeof Schema_Number.Type;
};

export const SystemContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.check(Schema_isMinLength(1)),
      }).annotate({ title: "text" }),
      Schema_Struct({
        guardContent: GuardrailConverseContentBlock,
      }).annotate({ title: "guardContent" }),
      Schema_Struct({
        cachePoint: CachePointBlock,
      }).annotate({ title: "cachePoint" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SystemContentBlock" }),
);

export type SystemContentBlock =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly guardContent: GuardrailConverseContentBlock;
    }
  | {
      readonly cachePoint: CachePointBlock;
    };

export const ToolConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tools: Schema_Array(Tool).check(Schema_isMinLength(1)),
    toolChoice: Schema_optionalKey(optionalRestJsonMember(ToolChoice)),
  }).annotate({ identifier: "ToolConfiguration" }),
);

export type ToolConfiguration = {
  readonly tools: ReadonlyArray<Tool>;
  readonly toolChoice?: ToolChoice;
};

export const OutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    textFormat: Schema_optionalKey(optionalRestJsonMember(OutputFormat)),
    effort: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(16))),
    ),
  }).annotate({ identifier: "OutputConfig" }),
);

export type OutputConfig = {
  readonly textFormat?: OutputFormat;
  readonly effort?: typeof Schema_String.Type;
};

export const GuardrailChecksConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentFilter: Schema_optionalKey(
      optionalRestJsonMember(GuardrailChecksContentFilterConfig),
    ),
    promptAttack: Schema_optionalKey(
      optionalRestJsonMember(GuardrailChecksPromptAttackConfig),
    ),
    sensitiveInformation: Schema_optionalKey(
      optionalRestJsonMember(GuardrailChecksSensitiveInformationConfig),
    ),
  }).annotate({ identifier: "GuardrailChecksConfig" }),
);

export type GuardrailChecksConfig = {
  readonly contentFilter?: GuardrailChecksContentFilterConfig;
  readonly promptAttack?: GuardrailChecksPromptAttackConfig;
  readonly sensitiveInformation?: GuardrailChecksSensitiveInformationConfig;
};

export const GuardrailChecksResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentFilter: Schema_optionalKey(
      optionalRestJsonMember(GuardrailChecksContentFilterResult),
    ),
    promptAttack: Schema_optionalKey(
      optionalRestJsonMember(GuardrailChecksPromptAttackResult),
    ),
    sensitiveInformation: Schema_optionalKey(
      optionalRestJsonMember(GuardrailChecksSensitiveInformationResult),
    ),
  }).annotate({ identifier: "GuardrailChecksResults" }),
);

export type GuardrailChecksResults = {
  readonly contentFilter?: GuardrailChecksContentFilterResult;
  readonly promptAttack?: GuardrailChecksPromptAttackResult;
  readonly sensitiveInformation?: GuardrailChecksSensitiveInformationResult;
};

export const ToolResultContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        json: Schema_Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "json" }),
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
      Schema_Struct({
        image: ImageBlock,
      }).annotate({ title: "image" }),
      Schema_Struct({
        document: DocumentBlock,
      }).annotate({ title: "document" }),
      Schema_Struct({
        video: VideoBlock,
      }).annotate({ title: "video" }),
      Schema_Struct({
        searchResult: SearchResultBlock,
      }).annotate({ title: "searchResult" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolResultContentBlock" }),
);

export type ToolResultContentBlock =
  | {
      readonly json: typeof Schema_Json.Type;
    }
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly image: ImageBlock;
    }
  | {
      readonly document: DocumentBlock;
    }
  | {
      readonly video: VideoBlock;
    }
  | {
      readonly searchResult: SearchResultBlock;
    };

export const ContentBlockDelta = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
      Schema_Struct({
        toolUse: ToolUseBlockDelta,
      }).annotate({ title: "toolUse" }),
      Schema_Struct({
        toolResult: Schema_Array(ToolResultBlockDelta),
      }).annotate({ title: "toolResult" }),
      Schema_Struct({
        reasoningContent: ReasoningContentBlockDelta,
      }).annotate({ title: "reasoningContent" }),
      Schema_Struct({
        citation: CitationsDelta,
      }).annotate({ title: "citation" }),
      Schema_Struct({
        image: ImageBlockDelta,
      }).annotate({ title: "image" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentBlockDelta" }),
);

export type ContentBlockDelta =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly toolUse: ToolUseBlockDelta;
    }
  | {
      readonly toolResult: ReadonlyArray<ToolResultBlockDelta>;
    }
  | {
      readonly reasoningContent: ReasoningContentBlockDelta;
    }
  | {
      readonly citation: CitationsDelta;
    }
  | {
      readonly image: ImageBlockDelta;
    };

export const CitationsContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CitationGeneratedContent)),
    ),
    citations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Citation)),
    ),
  }).annotate({ identifier: "CitationsContentBlock" }),
);

export type CitationsContentBlock = {
  readonly content?: ReadonlyArray<CitationGeneratedContent>;
  readonly citations?: ReadonlyArray<Citation>;
};

export const GuardrailAutomatedReasoningTranslationAmbiguousFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      options: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningTranslationOption).check(
            Schema_isMaxLength(2),
          ),
        ),
      ),
      differenceScenarios: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningScenario).check(
            Schema_isMaxLength(2),
          ),
        ),
      ),
    }).annotate({
      identifier: "GuardrailAutomatedReasoningTranslationAmbiguousFinding",
    }),
  );

export type GuardrailAutomatedReasoningTranslationAmbiguousFinding = {
  readonly options?: ReadonlyArray<GuardrailAutomatedReasoningTranslationOption>;
  readonly differenceScenarios?: ReadonlyArray<GuardrailAutomatedReasoningScenario>;
};

export const InvokeGuardrailChecksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      messages: Schema_Array(GuardrailChecksMessage).check(
        Schema_isMinLength(1),
      ),
      checks: GuardrailChecksConfig,
    }),
);

export type InvokeGuardrailChecksRequest = {
  readonly messages: ReadonlyArray<GuardrailChecksMessage>;
  readonly checks: GuardrailChecksConfig;
};

export const InvokeGuardrailChecksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: GuardrailChecksResults,
      usage: GuardrailChecksUsageResults,
    }),
  );

export type InvokeGuardrailChecksResponseContent = {
  readonly results: GuardrailChecksResults;
  readonly usage: GuardrailChecksUsageResults;
};

export const ToolResultBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toolUseId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_20,
    ),
    content: Schema_Array(ToolResultContentBlock),
    status: Schema_optionalKey(optionalRestJsonMember(ToolResultStatus)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ToolResultBlock" }),
);

export type ToolResultBlock = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly content: ReadonlyArray<ToolResultContentBlock>;
  readonly status?: ToolResultStatus;
  readonly type?: typeof Schema_String.Type;
};

export const ContentBlockDeltaEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    delta: ContentBlockDelta,
    contentBlockIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ContentBlockDeltaEvent" }),
);

export type ContentBlockDeltaEvent = {
  readonly delta: ContentBlockDelta;
  readonly contentBlockIndex: typeof Schema_Number.Type;
};

export const GuardrailAutomatedReasoningFinding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          valid: GuardrailAutomatedReasoningValidFinding,
        }).annotate({ title: "valid" }),
        Schema_Struct({
          invalid: GuardrailAutomatedReasoningInvalidFinding,
        }).annotate({ title: "invalid" }),
        Schema_Struct({
          satisfiable: GuardrailAutomatedReasoningSatisfiableFinding,
        }).annotate({ title: "satisfiable" }),
        Schema_Struct({
          impossible: GuardrailAutomatedReasoningImpossibleFinding,
        }).annotate({ title: "impossible" }),
        Schema_Struct({
          translationAmbiguous:
            GuardrailAutomatedReasoningTranslationAmbiguousFinding,
        }).annotate({ title: "translationAmbiguous" }),
        Schema_Struct({
          tooComplex: GuardrailAutomatedReasoningTooComplexFinding,
        }).annotate({ title: "tooComplex" }),
        Schema_Struct({
          noTranslations: GuardrailAutomatedReasoningNoTranslationsFinding,
        }).annotate({ title: "noTranslations" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "GuardrailAutomatedReasoningFinding" }),
  );

export type GuardrailAutomatedReasoningFinding =
  | {
      readonly valid: GuardrailAutomatedReasoningValidFinding;
    }
  | {
      readonly invalid: GuardrailAutomatedReasoningInvalidFinding;
    }
  | {
      readonly satisfiable: GuardrailAutomatedReasoningSatisfiableFinding;
    }
  | {
      readonly impossible: GuardrailAutomatedReasoningImpossibleFinding;
    }
  | {
      readonly translationAmbiguous: GuardrailAutomatedReasoningTranslationAmbiguousFinding;
    }
  | {
      readonly tooComplex: GuardrailAutomatedReasoningTooComplexFinding;
    }
  | {
      readonly noTranslations: GuardrailAutomatedReasoningNoTranslationsFinding;
    };

export const ContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
      Schema_Struct({
        image: ImageBlock,
      }).annotate({ title: "image" }),
      Schema_Struct({
        document: DocumentBlock,
      }).annotate({ title: "document" }),
      Schema_Struct({
        video: VideoBlock,
      }).annotate({ title: "video" }),
      Schema_Struct({
        audio: AudioBlock,
      }).annotate({ title: "audio" }),
      Schema_Struct({
        toolUse: ToolUseBlock,
      }).annotate({ title: "toolUse" }),
      Schema_Struct({
        toolResult: ToolResultBlock,
      }).annotate({ title: "toolResult" }),
      Schema_Struct({
        guardContent: GuardrailConverseContentBlock,
      }).annotate({ title: "guardContent" }),
      Schema_Struct({
        cachePoint: CachePointBlock,
      }).annotate({ title: "cachePoint" }),
      Schema_Struct({
        reasoningContent: ReasoningContentBlock,
      }).annotate({ title: "reasoningContent" }),
      Schema_Struct({
        citationsContent: CitationsContentBlock,
      }).annotate({ title: "citationsContent" }),
      Schema_Struct({
        searchResult: SearchResultBlock,
      }).annotate({ title: "searchResult" }),
      Schema_Struct({
        toolAddition: ToolAdditionBlock,
      }).annotate({ title: "toolAddition" }),
      Schema_Struct({
        toolRemoval: ToolRemovalBlock,
      }).annotate({ title: "toolRemoval" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentBlock" }),
);

export type ContentBlock =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly image: ImageBlock;
    }
  | {
      readonly document: DocumentBlock;
    }
  | {
      readonly video: VideoBlock;
    }
  | {
      readonly audio: AudioBlock;
    }
  | {
      readonly toolUse: ToolUseBlock;
    }
  | {
      readonly toolResult: ToolResultBlock;
    }
  | {
      readonly guardContent: GuardrailConverseContentBlock;
    }
  | {
      readonly cachePoint: CachePointBlock;
    }
  | {
      readonly reasoningContent: ReasoningContentBlock;
    }
  | {
      readonly citationsContent: CitationsContentBlock;
    }
  | {
      readonly searchResult: SearchResultBlock;
    }
  | {
      readonly toolAddition: ToolAdditionBlock;
    }
  | {
      readonly toolRemoval: ToolRemovalBlock;
    };

export const GuardrailAutomatedReasoningPolicyAssessment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GuardrailAutomatedReasoningFinding),
        ),
      ),
    }).annotate({ identifier: "GuardrailAutomatedReasoningPolicyAssessment" }),
  );

export type GuardrailAutomatedReasoningPolicyAssessment = {
  readonly findings?: ReadonlyArray<GuardrailAutomatedReasoningFinding>;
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
    contextualGroundingPolicy: Schema_optionalKey(
      optionalRestJsonMember(GuardrailContextualGroundingPolicyAssessment),
    ),
    automatedReasoningPolicy: Schema_optionalKey(
      optionalRestJsonMember(GuardrailAutomatedReasoningPolicyAssessment),
    ),
    invocationMetrics: Schema_optionalKey(
      optionalRestJsonMember(GuardrailInvocationMetrics),
    ),
    appliedGuardrailDetails: Schema_optionalKey(
      optionalRestJsonMember(AppliedGuardrailDetails),
    ),
  }).annotate({ identifier: "GuardrailAssessment" }),
);

export type GuardrailAssessment = {
  readonly topicPolicy?: GuardrailTopicPolicyAssessment;
  readonly contentPolicy?: GuardrailContentPolicyAssessment;
  readonly wordPolicy?: GuardrailWordPolicyAssessment;
  readonly sensitiveInformationPolicy?: GuardrailSensitiveInformationPolicyAssessment;
  readonly contextualGroundingPolicy?: GuardrailContextualGroundingPolicyAssessment;
  readonly automatedReasoningPolicy?: GuardrailAutomatedReasoningPolicyAssessment;
  readonly invocationMetrics?: GuardrailInvocationMetrics;
  readonly appliedGuardrailDetails?: AppliedGuardrailDetails;
};

export const ConverseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    messages: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Message))),
    system: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SystemContentBlock)),
    ),
    inferenceConfig: Schema_optionalKey(
      optionalRestJsonMember(InferenceConfiguration),
    ),
    toolConfig: Schema_optionalKey(optionalRestJsonMember(ToolConfiguration)),
    guardrailConfig: Schema_optionalKey(
      optionalRestJsonMember(GuardrailConfiguration),
    ),
    additionalModelRequestFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    promptVariables: Schema_optionalKey(
      optionalRestJsonMember(PromptVariableMap),
    ),
    additionalModelResponseFieldPaths: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMaxLength(10)),
      ),
    ),
    requestMetadata: Schema_optionalKey(
      optionalRestJsonMember(RequestMetadata),
    ),
    performanceConfig: Schema_optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
    serviceTier: Schema_optionalKey(optionalRestJsonMember(ServiceTier)),
    outputConfig: Schema_optionalKey(optionalRestJsonMember(OutputConfig)),
  }),
);

export type ConverseRequest = {
  readonly modelId: typeof Schema_String.Type;
  readonly messages?: ReadonlyArray<Message>;
  readonly system?: ReadonlyArray<SystemContentBlock>;
  readonly inferenceConfig?: InferenceConfiguration;
  readonly toolConfig?: ToolConfiguration;
  readonly guardrailConfig?: GuardrailConfiguration;
  readonly additionalModelRequestFields?: typeof Schema_Json.Type;
  readonly promptVariables?: PromptVariableMap;
  readonly additionalModelResponseFieldPaths?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly requestMetadata?: RequestMetadata;
  readonly performanceConfig?: PerformanceConfiguration;
  readonly serviceTier?: ServiceTier;
  readonly outputConfig?: OutputConfig;
};

export const ConverseStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    messages: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Message))),
    system: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SystemContentBlock)),
    ),
    inferenceConfig: Schema_optionalKey(
      optionalRestJsonMember(InferenceConfiguration),
    ),
    toolConfig: Schema_optionalKey(optionalRestJsonMember(ToolConfiguration)),
    guardrailConfig: Schema_optionalKey(
      optionalRestJsonMember(GuardrailStreamConfiguration),
    ),
    additionalModelRequestFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    promptVariables: Schema_optionalKey(
      optionalRestJsonMember(PromptVariableMap),
    ),
    additionalModelResponseFieldPaths: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMaxLength(10)),
      ),
    ),
    requestMetadata: Schema_optionalKey(
      optionalRestJsonMember(RequestMetadata),
    ),
    performanceConfig: Schema_optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
    serviceTier: Schema_optionalKey(optionalRestJsonMember(ServiceTier)),
    outputConfig: Schema_optionalKey(optionalRestJsonMember(OutputConfig)),
  }),
);

export type ConverseStreamRequest = {
  readonly modelId: typeof Schema_String.Type;
  readonly messages?: ReadonlyArray<Message>;
  readonly system?: ReadonlyArray<SystemContentBlock>;
  readonly inferenceConfig?: InferenceConfiguration;
  readonly toolConfig?: ToolConfiguration;
  readonly guardrailConfig?: GuardrailStreamConfiguration;
  readonly additionalModelRequestFields?: typeof Schema_Json.Type;
  readonly promptVariables?: PromptVariableMap;
  readonly additionalModelResponseFieldPaths?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly requestMetadata?: RequestMetadata;
  readonly performanceConfig?: PerformanceConfiguration;
  readonly serviceTier?: ServiceTier;
  readonly outputConfig?: OutputConfig;
};

export const ConverseOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        message: Message,
      }).annotate({ title: "message" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConverseOutput" }),
);

export type ConverseOutput = {
  readonly message: Message;
};

export const ConverseTokensRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messages: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Message))),
    system: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SystemContentBlock)),
    ),
    toolConfig: Schema_optionalKey(optionalRestJsonMember(ToolConfiguration)),
    additionalModelRequestFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "ConverseTokensRequest" }),
);

export type ConverseTokensRequest = {
  readonly messages?: ReadonlyArray<Message>;
  readonly system?: ReadonlyArray<SystemContentBlock>;
  readonly toolConfig?: ToolConfiguration;
  readonly additionalModelRequestFields?: typeof Schema_Json.Type;
};

export const ApplyGuardrailResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      usage: GuardrailUsage,
      action: GuardrailAction,
      actionReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      outputs: Schema_Array(GuardrailOutputContent),
      assessments: Schema_Array(GuardrailAssessment),
      guardrailCoverage: Schema_optionalKey(
        optionalRestJsonMember(GuardrailCoverage),
      ),
    }),
);

export type ApplyGuardrailResponseContent = {
  readonly usage: GuardrailUsage;
  readonly action: GuardrailAction;
  readonly actionReason?: typeof Schema_String.Type;
  readonly outputs: ReadonlyArray<GuardrailOutputContent>;
  readonly assessments: ReadonlyArray<GuardrailAssessment>;
  readonly guardrailCoverage?: GuardrailCoverage;
};

export const GuardrailAssessmentMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, GuardrailAssessment).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "GuardrailAssessmentMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GuardrailAssessmentMap = Readonly<
  Record<typeof Schema_String.Type, GuardrailAssessment>
>;

export const GuardrailAssessmentListMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(GuardrailAssessment)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "GuardrailAssessmentListMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GuardrailAssessmentListMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<GuardrailAssessment>>
>;

export const CountTokensInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        invokeModel: InvokeModelTokensRequest,
      }).annotate({ title: "invokeModel" }),
      Schema_Struct({
        converse: ConverseTokensRequest,
      }).annotate({ title: "converse" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CountTokensInput" }),
);

export type CountTokensInput =
  | {
      readonly invokeModel: InvokeModelTokensRequest;
    }
  | {
      readonly converse: ConverseTokensRequest;
    };

export const GuardrailTraceAssessment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelOutput: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    inputAssessment: Schema_optionalKey(
      optionalRestJsonMember(GuardrailAssessmentMap),
    ),
    outputAssessments: Schema_optionalKey(
      optionalRestJsonMember(GuardrailAssessmentListMap),
    ),
    actionReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GuardrailTraceAssessment" }),
);

export type GuardrailTraceAssessment = {
  readonly modelOutput?: ReadonlyArray<typeof Schema_String.Type>;
  readonly inputAssessment?: GuardrailAssessmentMap;
  readonly outputAssessments?: GuardrailAssessmentListMap;
  readonly actionReason?: typeof Schema_String.Type;
};

export const CountTokensRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
    input: CountTokensInput,
  }),
);

export type CountTokensRequest = {
  readonly modelId: typeof Schema_String.Type;
  readonly input: CountTokensInput;
};

export const ConverseTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guardrail: Schema_optionalKey(
      optionalRestJsonMember(GuardrailTraceAssessment),
    ),
    promptRouter: Schema_optionalKey(optionalRestJsonMember(PromptRouterTrace)),
  }).annotate({ identifier: "ConverseTrace" }),
);

export type ConverseTrace = {
  readonly guardrail?: GuardrailTraceAssessment;
  readonly promptRouter?: PromptRouterTrace;
};

export const ConverseStreamTrace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guardrail: Schema_optionalKey(
      optionalRestJsonMember(GuardrailTraceAssessment),
    ),
    promptRouter: Schema_optionalKey(optionalRestJsonMember(PromptRouterTrace)),
  }).annotate({ identifier: "ConverseStreamTrace" }),
);

export type ConverseStreamTrace = {
  readonly guardrail?: GuardrailTraceAssessment;
  readonly promptRouter?: PromptRouterTrace;
};

export const ConverseResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    output: ConverseOutput,
    stopReason: StopReason,
    usage: TokenUsage,
    metrics: ConverseMetrics,
    additionalModelResponseFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    trace: Schema_optionalKey(optionalRestJsonMember(ConverseTrace)),
    performanceConfig: Schema_optionalKey(
      optionalRestJsonMember(PerformanceConfiguration),
    ),
    serviceTier: Schema_optionalKey(optionalRestJsonMember(ServiceTier)),
  }),
);

export type ConverseResponseContent = {
  readonly output: ConverseOutput;
  readonly stopReason: StopReason;
  readonly usage: TokenUsage;
  readonly metrics: ConverseMetrics;
  readonly additionalModelResponseFields?: typeof Schema_Json.Type;
  readonly trace?: ConverseTrace;
  readonly performanceConfig?: PerformanceConfiguration;
  readonly serviceTier?: ServiceTier;
};

export const ConverseStreamMetadataEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      usage: TokenUsage,
      metrics: ConverseStreamMetrics,
      trace: Schema_optionalKey(optionalRestJsonMember(ConverseStreamTrace)),
      performanceConfig: Schema_optionalKey(
        optionalRestJsonMember(PerformanceConfiguration),
      ),
      serviceTier: Schema_optionalKey(optionalRestJsonMember(ServiceTier)),
    }).annotate({ identifier: "ConverseStreamMetadataEvent" }),
);

export type ConverseStreamMetadataEvent = {
  readonly usage: TokenUsage;
  readonly metrics: ConverseStreamMetrics;
  readonly trace?: ConverseStreamTrace;
  readonly performanceConfig?: PerformanceConfiguration;
  readonly serviceTier?: ServiceTier;
};

export const ConverseStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        messageStart: MessageStartEvent,
      }).annotate({ title: "messageStart" }),
      Schema_Struct({
        contentBlockStart: ContentBlockStartEvent,
      }).annotate({ title: "contentBlockStart" }),
      Schema_Struct({
        contentBlockDelta: ContentBlockDeltaEvent,
      }).annotate({ title: "contentBlockDelta" }),
      Schema_Struct({
        contentBlockStop: ContentBlockStopEvent,
      }).annotate({ title: "contentBlockStop" }),
      Schema_Struct({
        messageStop: MessageStopEvent,
      }).annotate({ title: "messageStop" }),
      Schema_Struct({
        metadata: ConverseStreamMetadataEvent,
      }).annotate({ title: "metadata" }),
      Schema_Struct({
        internalServerException: InternalServerException,
      }).annotate({ title: "internalServerException" }),
      Schema_Struct({
        modelStreamErrorException: ModelStreamErrorException,
      }).annotate({ title: "modelStreamErrorException" }),
      Schema_Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
      Schema_Struct({
        throttlingException: ThrottlingException,
      }).annotate({ title: "throttlingException" }),
      Schema_Struct({
        serviceUnavailableException: ServiceUnavailableException,
      }).annotate({ title: "serviceUnavailableException" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConverseStreamOutput" }),
);

export type ConverseStreamOutput =
  | {
      readonly messageStart: MessageStartEvent;
    }
  | {
      readonly contentBlockStart: ContentBlockStartEvent;
    }
  | {
      readonly contentBlockDelta: ContentBlockDeltaEvent;
    }
  | {
      readonly contentBlockStop: ContentBlockStopEvent;
    }
  | {
      readonly messageStop: MessageStopEvent;
    }
  | {
      readonly metadata: ConverseStreamMetadataEvent;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly modelStreamErrorException: ModelStreamErrorException;
    }
  | {
      readonly validationException: ValidationException;
    }
  | {
      readonly throttlingException: ThrottlingException;
    }
  | {
      readonly serviceUnavailableException: ServiceUnavailableException;
    };

export const ConverseStreamResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stream: Schema_optionalKey(optionalRestJsonMember(ConverseStreamOutput)),
  }),
);

export type ConverseStreamResponse = {
  readonly stream?: ConverseStreamOutput;
};
