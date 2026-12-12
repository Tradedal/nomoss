// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:job\\/[a-zA-Z0-9_\\-]+\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServiceError = AccessDeniedException;

export type InternalServiceError = typeof InternalServiceError.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const SampleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    TrajectoryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type SampleRequest = typeof SampleRequest.Type;

export const SampleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type SampleResponse = typeof SampleResponse.Type;

export const SampleWithResponseStreamRequest = SampleRequest;

export type SampleWithResponseStreamRequest =
  typeof SampleWithResponseStreamRequest.Type;

export const SampleWithResponseStreamResponse = SampleResponse;

export type SampleWithResponseStreamResponse =
  typeof SampleWithResponseStreamResponse.Type;

export const UpdateRewardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    TrajectoryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Rewards: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateRewardRequest = typeof UpdateRewardRequest.Type;

export const CompletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CompletionStatus" }),
);

export type CompletionStatus = typeof CompletionStatus.Type;

export const CompleteRolloutRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    TrajectoryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(CompletionStatus)),
    ClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CompleteRolloutRequest = typeof CompleteRolloutRequest.Type;
