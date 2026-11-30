// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import { Schema } from "effect";

export type RoleCredentials = {
  readonly accessKeyId?: string;
  readonly secretAccessKey?: string;
  readonly sessionToken?: string;
  readonly expiration?: number;
};

export const RoleCredentials = Schema.Struct({
  accessKeyId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  secretAccessKey: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
  sessionToken: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
  expiration: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "RoleCredentials" });

export type GetRoleCredentialsRequest = {
  readonly roleName: string;
  readonly accountId: string;
  readonly accessToken: string;
};

export const GetRoleCredentialsRequest = Schema.Struct({
  roleName: Schema.String,
  accountId: Schema.String,
  accessToken: Schema.String.annotate({ format: "password" }),
});

export type GetRoleCredentialsResponseContent = {
  readonly roleCredentials?: RoleCredentials;
};

export const GetRoleCredentialsResponseContent = Schema.Struct({
  roleCredentials: Schema.optionalKey(optionalRestJsonMember(RoleCredentials)),
});

export type InvalidRequestException = { readonly message?: string };

export const InvalidRequestException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type TooManyRequestsException = { readonly message?: string };

export const TooManyRequestsException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UnauthorizedException = { readonly message?: string };

export const UnauthorizedException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});
