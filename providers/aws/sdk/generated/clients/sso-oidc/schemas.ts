// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const CreateTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clientId: Schema.String,
    clientSecret: Schema.String.annotate({ format: "password" }),
    grantType: Schema.String,
    deviceCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    refreshToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    scope: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    redirectUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    codeVerifier: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
  }),
);

export type CreateTokenRequest = typeof CreateTokenRequest.Type;

export const CreateTokenResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    tokenType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    expiresIn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
    refreshToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    idToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
  }),
);

export type CreateTokenResponseContent = typeof CreateTokenResponseContent.Type;

export const AuthorizationPendingException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      error_description: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
);

export type AuthorizationPendingException =
  typeof AuthorizationPendingException.Type;

export const ExpiredTokenException = AuthorizationPendingException;

export type ExpiredTokenException = typeof ExpiredTokenException.Type;

export const InternalServerException = AuthorizationPendingException;

export type InternalServerException = typeof InternalServerException.Type;

export const InvalidClientException = AuthorizationPendingException;

export type InvalidClientException = typeof InvalidClientException.Type;

export const InvalidGrantException = AuthorizationPendingException;

export type InvalidGrantException = typeof InvalidGrantException.Type;

export const InvalidScopeException = AuthorizationPendingException;

export type InvalidScopeException = typeof InvalidScopeException.Type;

export const SlowDownException = AuthorizationPendingException;

export type SlowDownException = typeof SlowDownException.Type;

export const UnauthorizedClientException = AuthorizationPendingException;

export type UnauthorizedClientException =
  typeof UnauthorizedClientException.Type;

export const UnsupportedGrantTypeException = AuthorizationPendingException;

export type UnsupportedGrantTypeException =
  typeof UnsupportedGrantTypeException.Type;

export const CreateTokenWithIAMRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clientId: Schema.String,
    grantType: Schema.String,
    code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    refreshToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    assertion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    scope: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    redirectUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    subjectToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    subjectTokenType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestedTokenType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    codeVerifier: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
  }),
);

export type CreateTokenWithIAMRequest = typeof CreateTokenWithIAMRequest.Type;

export const InvalidRequestRegionException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      error_description: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      endpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      region: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type InvalidRequestRegionException =
  typeof InvalidRequestRegionException.Type;

export const RegisterClientRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clientName: Schema.String,
    clientType: Schema.String,
    scopes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    redirectUris: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    grantTypes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    issuerUrl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    entitledApplicationArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type RegisterClientRequest = typeof RegisterClientRequest.Type;

export const RegisterClientResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clientId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      clientSecret: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
      ),
      clientIdIssuedAt: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
        ),
      ),
      clientSecretExpiresAt: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
        ),
      ),
      authorizationEndpoint: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      tokenEndpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type RegisterClientResponseContent =
  typeof RegisterClientResponseContent.Type;

export const InvalidClientMetadataException = AuthorizationPendingException;

export type InvalidClientMetadataException =
  typeof InvalidClientMetadataException.Type;

export const InvalidRedirectUriException = AuthorizationPendingException;

export type InvalidRedirectUriException =
  typeof InvalidRedirectUriException.Type;

export const StartDeviceAuthorizationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clientId: Schema.String,
      clientSecret: Schema.String.annotate({ format: "password" }),
      startUrl: Schema.String,
    }),
);

export type StartDeviceAuthorizationRequest =
  typeof StartDeviceAuthorizationRequest.Type;

export const StartDeviceAuthorizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      deviceCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      userCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      verificationUri: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      verificationUriComplete: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      expiresIn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
        ),
      ),
      interval: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
        ),
      ),
    }),
  );

export type StartDeviceAuthorizationResponseContent =
  typeof StartDeviceAuthorizationResponseContent.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "AccessDeniedExceptionReason" }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const InvalidRequestExceptionReason = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "InvalidRequestExceptionReason" }),
);

export type InvalidRequestExceptionReason =
  typeof InvalidRequestExceptionReason.Type;

export const AwsAdditionalDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    identityContext: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "AwsAdditionalDetails" }),
);

export type AwsAdditionalDetails = typeof AwsAdditionalDetails.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    reason: Schema.optionalKey(
      optionalRestJsonMember(AccessDeniedExceptionReason),
    ),
    error_description: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    error: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    reason: Schema.optionalKey(
      optionalRestJsonMember(InvalidRequestExceptionReason),
    ),
    error_description: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const CreateTokenWithIAMResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      accessToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
      ),
      tokenType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      expiresIn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
        ),
      ),
      refreshToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
      ),
      idToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
      ),
      issuedTokenType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      scope: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      awsAdditionalDetails: Schema.optionalKey(
        optionalRestJsonMember(AwsAdditionalDetails),
      ),
    }),
  );

export type CreateTokenWithIAMResponseContent =
  typeof CreateTokenWithIAMResponseContent.Type;
