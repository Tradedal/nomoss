// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinLength,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^urn:ietf:params:oauth:request_uri:[a-zA-Z0-9-._~]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):credentialbroker:[a-z0-9-]{1,64}:[0-9]{12}:credentialproviderpool\\/[a-z0-9]{1,64}\\/credentialprovider\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/(\\[[0-9A-Fa-f:]+\\]|[^\\s:/?#\\[\\]]+)(:[0-9]+)?(\\/[^\\s]*)?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\s]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

export const CompleteOAuthSessionBindingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessionUri: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern,
      ),
    }),
  );

export type CompleteOAuthSessionBindingRequest =
  typeof CompleteOAuthSessionBindingRequest.Type;

export const CompleteOAuthSessionBindingResponseContent =
  CompleteOAuthSessionBindingRequest;

export type CompleteOAuthSessionBindingResponseContent =
  typeof CompleteOAuthSessionBindingResponseContent.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceUnavailableException = InternalServerException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const GetApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credentialProviderArn: Schema_String.check(schemaPattern_2),
  }),
);

export type GetApiKeyRequest = typeof GetApiKeyRequest.Type;

export const GetApiKeyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKey: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(65536),
    ),
  }),
);

export type GetApiKeyResponseContent = typeof GetApiKeyResponseContent.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessDeniedReason" }),
);

export type AccessDeniedReason = typeof AccessDeniedReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GrantType" }),
);

export type GrantType = typeof GrantType.Type;

export const CustomParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
  ).check(
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "CustomParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomParameters = typeof CustomParameters.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof SessionStatus.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(optionalRestJsonMember(AccessDeniedReason)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    reason: ConflictExceptionReason,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const GetOAuthTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credentialProviderArn: Schema_String.check(schemaPattern_2),
    grantType: GrantType,
    scopes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ).check(isMinLength(1), isMaxLength(20)),
      ),
    ),
    resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(10)),
      ),
    ),
    audiences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(10)),
      ),
    ),
    customParameters: optionalKey(optionalRestJsonMember(CustomParameters)),
    forceAuthentication: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    sessionUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetOAuthTokenRequest = typeof GetOAuthTokenRequest.Type;

export const StartOAuthSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credentialProviderArn: Schema_String.check(schemaPattern_2),
    scopes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ).check(isMinLength(1), isMaxLength(20)),
      ),
    ),
    sessionBindingUrl: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(10)),
      ),
    ),
    audiences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ).check(isMaxLength(10)),
      ),
    ),
    customParameters: optionalKey(optionalRestJsonMember(CustomParameters)),
    customState: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type StartOAuthSessionRequest = typeof StartOAuthSessionRequest.Type;

export const GetOAuthTokenResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accessToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(131072),
          ),
        ),
      ),
      expiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      sessionStatus: optionalKey(optionalRestJsonMember(SessionStatus)),
    }),
);

export type GetOAuthTokenResponseContent =
  typeof GetOAuthTokenResponseContent.Type;

export const StartOAuthSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authorizationUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(8192),
            schemaPattern_4,
          ),
        ),
      ),
      sessionUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      sessionStatus: optionalKey(optionalRestJsonMember(SessionStatus)),
      accessToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(131072),
          ),
        ),
      ),
      expiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartOAuthSessionResponseContent =
  typeof StartOAuthSessionResponseContent.Type;
