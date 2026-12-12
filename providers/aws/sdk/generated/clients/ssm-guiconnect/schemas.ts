// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Never as Schema_Never,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(?=^.{3,63}$)(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)",
      "u",
    ),
  ),
);

export const DeleteConnectionRecordingPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type DeleteConnectionRecordingPreferencesRequest =
  typeof DeleteConnectionRecordingPreferencesRequest.Type;

export const DeleteConnectionRecordingPreferencesResponseContent =
  DeleteConnectionRecordingPreferencesRequest;

export type DeleteConnectionRecordingPreferencesResponseContent =
  typeof DeleteConnectionRecordingPreferencesResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketOwner: Schema_String.check(schemaPattern),
    BucketName: Schema_String.check(schemaPattern_2),
  }).annotate({ identifier: "S3Bucket" }),
);

export type S3Bucket = typeof S3Bucket.Type;

export const RecordingDestinations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Buckets: Schema_Array(S3Bucket).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "RecordingDestinations" }),
);

export type RecordingDestinations = typeof RecordingDestinations.Type;

export const ConnectionRecordingPreferences = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RecordingDestinations: RecordingDestinations,
      KMSKeyArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }).annotate({ identifier: "ConnectionRecordingPreferences" }),
);

export type ConnectionRecordingPreferences =
  typeof ConnectionRecordingPreferences.Type;

export const GetConnectionRecordingPreferencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      ConnectionRecordingPreferences: Schema_optionalKey(
        optionalRestJsonMember(ConnectionRecordingPreferences),
      ),
    }),
  );

export type GetConnectionRecordingPreferencesResponseContent =
  typeof GetConnectionRecordingPreferencesResponseContent.Type;

export const UpdateConnectionRecordingPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectionRecordingPreferences: ConnectionRecordingPreferences,
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type UpdateConnectionRecordingPreferencesRequest =
  typeof UpdateConnectionRecordingPreferencesRequest.Type;

export const UpdateConnectionRecordingPreferencesResponseContent =
  GetConnectionRecordingPreferencesResponseContent;

export type UpdateConnectionRecordingPreferencesResponseContent =
  typeof UpdateConnectionRecordingPreferencesResponseContent.Type;
