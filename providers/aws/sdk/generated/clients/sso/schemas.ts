// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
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

export const ListAccountRolesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    accessToken: Schema.String.annotate({ format: "password" }),
    accountId: Schema.String,
  }),
);

export type ListAccountRolesRequest = typeof ListAccountRolesRequest.Type;

export const ListAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    accessToken: Schema.String.annotate({ format: "password" }),
  }),
);

export type ListAccountsRequest = typeof ListAccountsRequest.Type;

export const LogoutRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessToken: Schema.String.annotate({ format: "password" }),
  }),
);

export type LogoutRequest = typeof LogoutRequest.Type;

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

export const RoleInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    roleName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    accountId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "RoleInfo" }),
);

export type RoleInfo = typeof RoleInfo.Type;

export const AccountInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accountId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    accountName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    emailAddress: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(254)),
      ),
    ),
  }).annotate({ identifier: "AccountInfo" }),
);

export type AccountInfo = typeof AccountInfo.Type;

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

export const ListAccountRolesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      roleList: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RoleInfo)),
      ),
    }),
);

export type ListAccountRolesResponseContent =
  typeof ListAccountRolesResponseContent.Type;

export const ListAccountsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      accountList: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AccountInfo)),
      ),
    }),
);

export type ListAccountsResponseContent =
  typeof ListAccountsResponseContent.Type;
