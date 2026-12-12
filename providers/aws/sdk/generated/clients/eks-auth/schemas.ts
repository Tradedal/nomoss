// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9-_=]+\\.[A-Za-z0-9-_=]+\\.[A-Za-z0-9-_=]+$",
      "u",
    ),
  ),
);

export const AssumeRoleForPodIdentityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      token: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        schemaPattern_2,
      ),
      eksNodeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      instanceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      zone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type AssumeRoleForPodIdentityRequest =
  typeof AssumeRoleForPodIdentityRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ExpiredTokenException = AccessDeniedException;

export type ExpiredTokenException = typeof ExpiredTokenException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const InvalidParameterException = AccessDeniedException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const InvalidRequestException = AccessDeniedException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const InvalidTokenException = AccessDeniedException;

export type InvalidTokenException = typeof InvalidTokenException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const Subject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namespace: Schema_String,
    serviceAccount: Schema_String,
  }).annotate({ identifier: "Subject" }),
);

export type Subject = typeof Subject.Type;

export const PodIdentityAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    associationArn: Schema_String,
    associationId: Schema_String,
  }).annotate({ identifier: "PodIdentityAssociation" }),
);

export type PodIdentityAssociation = typeof PodIdentityAssociation.Type;

export const AssumedRoleUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    assumeRoleId: Schema_String,
  }).annotate({ identifier: "AssumedRoleUser" }),
);

export type AssumedRoleUser = typeof AssumedRoleUser.Type;

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionToken: Schema_String,
    secretAccessKey: Schema_String,
    accessKeyId: Schema_String,
    expiration: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Credentials", format: "password" }),
);

export type Credentials = typeof Credentials.Type;

export const AssumeRoleForPodIdentityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subject: Subject,
      audience: Schema_String,
      podIdentityAssociation: PodIdentityAssociation,
      assumedRoleUser: AssumedRoleUser,
      credentials: Credentials,
    }),
  );

export type AssumeRoleForPodIdentityResponseContent =
  typeof AssumeRoleForPodIdentityResponseContent.Type;
