// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0123456789abcdefghijklmnopqrstuvwxyz]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[^:]*:[^:]*:[^:]*:[^:]*:.*$", "u"),
  ),
);

export const GetRequestAuthorizationDetailsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authorizationId: Schema_String.check(schemaPattern),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetRequestAuthorizationDetailsInput =
  typeof GetRequestAuthorizationDetailsInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export const AuthorizationContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AuthorizationContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AuthorizationContext = typeof AuthorizationContext.Type;

export const EvaluatedEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluatedEffect" }),
);

export type EvaluatedEffect = typeof EvaluatedEffect.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyType" }),
);

export type PolicyType = typeof PolicyType.Type;

export const AttachedTo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "AttachedTo" }),
);

export type AttachedTo = typeof AttachedTo.Type;

export const StatementEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatementEffect" }),
);

export type StatementEffect = typeof StatementEffect.Type;

export const PolicyInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(PolicyType)),
    inline: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    attachedTo: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttachedTo)),
    ),
  }).annotate({ identifier: "PolicyInfo" }),
);

export type PolicyInfo = typeof PolicyInfo.Type;

export const MatchedStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    evaluatedEffect: Schema_optionalKey(
      optionalRestJsonMember(StatementEffect),
    ),
  }).annotate({ identifier: "MatchedStatement" }),
);

export type MatchedStatement = typeof MatchedStatement.Type;

export const MatchedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String,
    matchedStatements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MatchedStatement)),
    ),
  }).annotate({ identifier: "MatchedPolicy" }),
);

export type MatchedPolicy = typeof MatchedPolicy.Type;

export const Evaluation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_String,
    resource: Schema_String,
    context: Schema_optionalKey(optionalRestJsonMember(AuthorizationContext)),
    evaluatedEffect: Schema_optionalKey(
      optionalRestJsonMember(EvaluatedEffect),
    ),
    matchedPolicies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MatchedPolicy)),
    ),
  }).annotate({ identifier: "Evaluation" }),
);

export type Evaluation = typeof Evaluation.Type;

export const GetRequestAuthorizationDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestContext: AuthorizationContext,
      evaluations: Schema_Array(Evaluation),
      policies: Schema_Array(PolicyInfo),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetRequestAuthorizationDetailsResponseContent =
  typeof GetRequestAuthorizationDetailsResponseContent.Type;
