// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isMaxCodePoints,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:coda::[0-9]{12}:access-group\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:coda::[0-9]{12}:capability-grant\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-z0-9-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]{1,64}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:iam::[a-z0-9]*:contextProvider\\/[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const AccessGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern.annotate({ identifier: "AccessGroupArn" }),
  ),
);

export type AccessGroupArn = typeof AccessGroupArn.Type;

export const CapabilityGrantArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_2.annotate({ identifier: "CapabilityGrantArn" }),
  ),
);

export type CapabilityGrantArn = typeof CapabilityGrantArn.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(1011),
    schemaPattern_3.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const IssueGrantContextRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "IssueGrantContextRequestId" }),
  ),
);

export type IssueGrantContextRequestId = typeof IssueGrantContextRequestId.Type;

export const ContextProviderArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_5.annotate({ identifier: "ContextProviderArn" }),
  ),
);

export type ContextProviderArn = typeof ContextProviderArn.Type;

export const ContextAssertion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(8192).annotate({ identifier: "ContextAssertion" }),
  ),
);

export type ContextAssertion = typeof ContextAssertion.Type;

export const IssueGrantContextInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessGroupArn: AccessGroupArn,
    CapabilityGrantArn: CapabilityGrantArn,
  }),
);

export type IssueGrantContextInput = typeof IssueGrantContextInput.Type;

export const ProvidedContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProviderArn: ContextProviderArn,
    ContextAssertion: ContextAssertion,
  }).annotate({ identifier: "ProvidedContext" }),
);

export type ProvidedContext = typeof ProvidedContext.Type;

export const GrantContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: RoleArn,
    ProvidedContext: ProvidedContext,
    ExpiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RequestId: IssueGrantContextRequestId,
  }).annotate({ identifier: "GrantContext" }),
);

export type GrantContext = typeof GrantContext.Type;

export const IssueGrantContextOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrantContext: GrantContext,
  }),
);

export type IssueGrantContextOutput = typeof IssueGrantContextOutput.Type;
