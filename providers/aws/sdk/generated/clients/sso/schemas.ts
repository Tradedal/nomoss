// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const GetRoleCredentialsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    roleName: Schema.String,
    accountId: Schema.String,
    accessToken: Schema.String.annotate({ format: "password" }),
  }),
);

export type GetRoleCredentialsRequest = typeof GetRoleCredentialsRequest.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = InvalidRequestException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TooManyRequestsException = InvalidRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const UnauthorizedException = InvalidRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const RoleCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessKeyId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    secretAccessKey: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    sessionToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    expiration: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
  }).annotate({ identifier: "RoleCredentials" }),
);

export type RoleCredentials = typeof RoleCredentials.Type;

export const GetRoleCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      roleCredentials: Schema.optionalKey(
        optionalRestJsonMember(RoleCredentials),
      ),
    }),
  );

export type GetRoleCredentialsResponseContent =
  typeof GetRoleCredentialsResponseContent.Type;
