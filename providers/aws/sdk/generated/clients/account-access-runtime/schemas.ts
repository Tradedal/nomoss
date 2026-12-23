// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isMaxCodePoints,
  isMinCodePoints,
  isPattern,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_+=,.@-]{2,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ListRolesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tenantId: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(24),
      schemaPattern,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRolesRequest = typeof ListRolesRequest.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessType" }),
);

export type AccessType = typeof AccessType.Type;

export const AccessDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(schemaPattern_3),
    accountName: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: Schema_String,
  }).annotate({ identifier: "AccessDetails" }),
);

export type AccessDetails = typeof AccessDetails.Type;

export const ProgrammaticAccessDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyId: Schema_String,
    secretAccessKey: Schema_String,
    sessionToken: Schema_String,
    expiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ProgrammaticAccessDetails", format: "password" }),
);

export type ProgrammaticAccessDetails = typeof ProgrammaticAccessDetails.Type;

export const GetRoleCredentialsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tenantId: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(24),
      schemaPattern,
    ),
    roleArn: Schema_String,
    accessType: AccessType,
    sessionName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    sessionDuration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetRoleCredentialsRequest = typeof GetRoleCredentialsRequest.Type;

export const ListRolesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roles: Schema_Array(AccessDetails),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRolesResponseContent = typeof ListRolesResponseContent.Type;

export const CredentialsDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        programmaticAccess: ProgrammaticAccessDetails,
      }).annotate({ title: "programmaticAccess" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CredentialsDetails", format: "password" }),
);

export type CredentialsDetails = typeof CredentialsDetails.Type;

export const GetRoleCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialsDetails: optionalKey(
        optionalRestJsonMember(CredentialsDetails),
      ),
    }),
  );

export type GetRoleCredentialsResponseContent =
  typeof GetRoleCredentialsResponseContent.Type;
