// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isMaxCodePoints,
  isMaxLength,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[0123456789abcdefghijklmnopqrstuvwxyz]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[^:]*:[^:]*:[^:]*:[^:]*:.*$", "u")),
);

export const GetRequestAuthorizationDetailsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authorizationId: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetRequestAuthorizationDetailsInput =
  typeof GetRequestAuthorizationDetailsInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const GetRequestAuthorizationPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authorizationId: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      policyUri: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    }),
  );

export type GetRequestAuthorizationPolicyInput =
  typeof GetRequestAuthorizationPolicyInput.Type;

export const GetRequestAuthorizationPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyDocument: Json.annotate({ expected: "JSON value" }),
    }),
  );

export type GetRequestAuthorizationPolicyResponseContent =
  typeof GetRequestAuthorizationPolicyResponseContent.Type;

export const AuthorizationContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AuthorizationContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AuthorizationContext = typeof AuthorizationContext.Type;

export const PolicyOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyUri: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    policyDocument: Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "PolicyOverride" }),
);

export type PolicyOverride = typeof PolicyOverride.Type;

export const EvaluatedEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluatedEffect" }),
);

export type EvaluatedEffect = typeof EvaluatedEffect.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyType" }),
);

export type PolicyType = typeof PolicyType.Type;

export const AttachedTo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "AttachedTo" }),
);

export type AttachedTo = typeof AttachedTo.Type;

export const PolicySource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "PolicySource",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PolicySource = typeof PolicySource.Type;

export const CheckType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CheckType" }),
);

export type CheckType = typeof CheckType.Type;

export const CheckEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CheckEffect" }),
);

export type CheckEffect = typeof CheckEffect.Type;

export const StatementEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatementEffect" }),
);

export type StatementEffect = typeof StatementEffect.Type;

export const TestRequestAuthorizationPoliciesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authorizationId: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      policyOverrides: Schema_Array(PolicyOverride).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type TestRequestAuthorizationPoliciesInput =
  typeof TestRequestAuthorizationPoliciesInput.Type;

export const PolicyInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(PolicyType)),
    inline: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
    attachedTo: optionalKey(optionalRestJsonMember(Schema_Array(AttachedTo))),
    policySource: optionalKey(optionalRestJsonMember(PolicySource)),
  }).annotate({ identifier: "PolicyInfo" }),
);

export type PolicyInfo = typeof PolicyInfo.Type;

export const MatchedStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sid: optionalKey(optionalRestJsonMember(Schema_String)),
    evaluatedEffect: optionalKey(optionalRestJsonMember(StatementEffect)),
  }).annotate({ identifier: "MatchedStatement" }),
);

export type MatchedStatement = typeof MatchedStatement.Type;

export const MatchedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String,
    matchedStatements: optionalKey(
      optionalRestJsonMember(Schema_Array(MatchedStatement)),
    ),
  }).annotate({ identifier: "MatchedPolicy" }),
);

export type MatchedPolicy = typeof MatchedPolicy.Type;

export const Check = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    checkType: CheckType,
    evaluatedEffect: CheckEffect,
    targetArn: optionalKey(optionalRestJsonMember(Schema_String)),
    relevantPolicyTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(PolicyType)),
    ),
    matchedPolicies: optionalKey(
      optionalRestJsonMember(Schema_Array(MatchedPolicy)),
    ),
  }).annotate({ identifier: "Check" }),
);

export type Check = typeof Check.Type;

export const Evaluation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: Schema_String,
    resource: Schema_String,
    context: optionalKey(optionalRestJsonMember(AuthorizationContext)),
    evaluatedEffect: optionalKey(optionalRestJsonMember(EvaluatedEffect)),
    matchedPolicies: optionalKey(
      optionalRestJsonMember(Schema_Array(MatchedPolicy)),
    ),
    checks: optionalKey(optionalRestJsonMember(Schema_Array(Check))),
  }).annotate({ identifier: "Evaluation" }),
);

export type Evaluation = typeof Evaluation.Type;

export const GetRequestAuthorizationDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestContext: AuthorizationContext,
      evaluations: Schema_Array(Evaluation),
      policies: Schema_Array(PolicyInfo),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetRequestAuthorizationDetailsResponseContent =
  typeof GetRequestAuthorizationDetailsResponseContent.Type;

export const TestRequestAuthorizationPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestContext: AuthorizationContext,
      evaluations: Schema_Array(Evaluation),
    }),
  );

export type TestRequestAuthorizationPoliciesResponseContent =
  typeof TestRequestAuthorizationPoliciesResponseContent.Type;
