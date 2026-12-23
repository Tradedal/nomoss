// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-z]){1}([a-z0-9_]){2,254}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-\\._]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}||\\p{M}||\\p{Z}||\\p{S}||\\p{N}||\\p{P}]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])(\\/(.{0,1024}))?$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/?((.{1,1024})\\/)?$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/((.{1,1024}))$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:[^:]*:s3:[^:]*:[^:]*:accesspoint\\/.*$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([^:\\n]*):([^:\\n]*):([^:\\n]*):([0-9]{12}):([^:\\n]*)$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/?((.{1,1024})\\/)?$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{N}||\\p{P}]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}||\\p{N}]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{2}.[0-9]{2}.[0-9]$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\t\\n\\r]+$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "arn:([^:\\n]*):([^:\\n]*):([^:\\n]*):([0-9]{12}):([^:\\n]*)",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/?((.{1,800})\\/)?$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/(.{1,1024})$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+\\/.+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-f]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-f]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[0-9a-f]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^sha[\\p{L}||\\p{M}||\\p{Z}||\\p{S}||\\p{N}||\\p{P}]+$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^$|^arn:.+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-\\w+)*:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9\\/_+=.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9_]{1,255}$", "u")),
);

export const AbortMultipartReadSetUploadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type AbortMultipartReadSetUploadRequest =
  typeof AbortMultipartReadSetUploadRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const NotSupportedOperationException = AccessDeniedException;

export type NotSupportedOperationException =
  typeof NotSupportedOperationException.Type;

export const RequestTimeoutException = AccessDeniedException;

export type RequestTimeoutException = typeof RequestTimeoutException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const AcceptShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    shareId: Schema_String,
  }),
);

export type AcceptShareRequest = typeof AcceptShareRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const BatchDeleteReadSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ids: Schema_Array(
      Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
    ).check(isMinLength(1), isMaxLength(100)),
    sequenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type BatchDeleteReadSetRequest = typeof BatchDeleteReadSetRequest.Type;

export const CancelAnnotationImportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobId: Schema_String.check(schemaPattern_2),
    }),
);

export type CancelAnnotationImportRequest =
  typeof CancelAnnotationImportRequest.Type;

export const CancelRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
  }),
);

export type CancelRunRequest = typeof CancelRunRequest.Type;

export const CancelRunBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    batchId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(18),
      schemaPattern,
    ),
  }),
);

export type CancelRunBatchRequest = typeof CancelRunBatchRequest.Type;

export const CancelVariantImportRequest = CancelAnnotationImportRequest;

export type CancelVariantImportRequest = typeof CancelVariantImportRequest.Type;

export const CompleteMultipartReadSetUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      readSetId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type CompleteMultipartReadSetUploadResponseContent =
  typeof CompleteMultipartReadSetUploadResponseContent.Type;

export const CreateShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    principalSubscriber: Schema_String,
    shareName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type CreateShareRequest = typeof CreateShareRequest.Type;

export const DeleteAnnotationStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      force: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type DeleteAnnotationStoreRequest =
  typeof DeleteAnnotationStoreRequest.Type;

export const DeleteAnnotationStoreVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String,
      versions: Schema_Array(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ).check(isMinLength(1), isMaxLength(10)),
      force: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type DeleteAnnotationStoreVersionsRequest =
  typeof DeleteAnnotationStoreVersionsRequest.Type;

export const DeleteBatchRequest = CancelRunBatchRequest;

export type DeleteBatchRequest = typeof DeleteBatchRequest.Type;

export const DeleteConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
  }),
);

export type DeleteConfigurationRequest = typeof DeleteConfigurationRequest.Type;

export const DeleteReferenceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    referenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteReferenceRequest = typeof DeleteReferenceRequest.Type;

export const DeleteReferenceStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type DeleteReferenceStoreRequest =
  typeof DeleteReferenceStoreRequest.Type;

export const DeleteRunRequest = CancelRunRequest;

export type DeleteRunRequest = typeof DeleteRunRequest.Type;

export const DeleteRunBatchRequest = CancelRunBatchRequest;

export type DeleteRunBatchRequest = typeof DeleteRunBatchRequest.Type;

export const DeleteRunCacheRequest = CancelRunRequest;

export type DeleteRunCacheRequest = typeof DeleteRunCacheRequest.Type;

export const DeleteRunGroupRequest = CancelRunRequest;

export type DeleteRunGroupRequest = typeof DeleteRunGroupRequest.Type;

export const DeleteS3AccessPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      s3AccessPointArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_13,
      ),
    }),
);

export type DeleteS3AccessPolicyRequest =
  typeof DeleteS3AccessPolicyRequest.Type;

export const DeleteSequenceStoreRequest = DeleteReferenceStoreRequest;

export type DeleteSequenceStoreRequest = typeof DeleteSequenceStoreRequest.Type;

export const DeleteShareRequest = AcceptShareRequest;

export type DeleteShareRequest = typeof DeleteShareRequest.Type;

export const DeleteVariantStoreRequest = DeleteAnnotationStoreRequest;

export type DeleteVariantStoreRequest = typeof DeleteVariantStoreRequest.Type;

export const DeleteWorkflowRequest = CancelRunRequest;

export type DeleteWorkflowRequest = typeof DeleteWorkflowRequest.Type;

export const DeleteWorkflowVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workflowId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(18),
        schemaPattern,
      ),
      versionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
    }),
);

export type DeleteWorkflowVersionRequest =
  typeof DeleteWorkflowVersionRequest.Type;

export const GetAnnotationImportRequest = CancelAnnotationImportRequest;

export type GetAnnotationImportRequest = typeof GetAnnotationImportRequest.Type;

export const GetAnnotationStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
  }),
);

export type GetAnnotationStoreRequest = typeof GetAnnotationStoreRequest.Type;

export const GetAnnotationStoreVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String,
      versionName: Schema_String,
    }),
  );

export type GetAnnotationStoreVersionRequest =
  typeof GetAnnotationStoreVersionRequest.Type;

export const GetBatchRequest = CancelRunBatchRequest;

export type GetBatchRequest = typeof GetBatchRequest.Type;

export const GetConfigurationRequest = DeleteConfigurationRequest;

export type GetConfigurationRequest = typeof GetConfigurationRequest.Type;

export const GetReadSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    payload: optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type GetReadSetResponse = typeof GetReadSetResponse.Type;

export const RangeNotSatisfiableException = AccessDeniedException;

export type RangeNotSatisfiableException =
  typeof RangeNotSatisfiableException.Type;

export const GetReadSetActivationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type GetReadSetActivationJobRequest =
  typeof GetReadSetActivationJobRequest.Type;

export const GetReadSetExportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sequenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type GetReadSetExportJobRequest = typeof GetReadSetExportJobRequest.Type;

export const GetReadSetImportJobRequest = GetReadSetActivationJobRequest;

export type GetReadSetImportJobRequest = typeof GetReadSetImportJobRequest.Type;

export const GetReadSetMetadataRequest = GetReadSetActivationJobRequest;

export type GetReadSetMetadataRequest = typeof GetReadSetMetadataRequest.Type;

export const GetReferenceResponse = GetReadSetResponse;

export type GetReferenceResponse = typeof GetReferenceResponse.Type;

export const GetReferenceImportJobRequest = DeleteReferenceRequest;

export type GetReferenceImportJobRequest =
  typeof GetReferenceImportJobRequest.Type;

export const GetReferenceMetadataRequest = DeleteReferenceRequest;

export type GetReferenceMetadataRequest =
  typeof GetReferenceMetadataRequest.Type;

export const GetReferenceStoreRequest = DeleteReferenceStoreRequest;

export type GetReferenceStoreRequest = typeof GetReferenceStoreRequest.Type;

export const GetRunCacheRequest = CancelRunRequest;

export type GetRunCacheRequest = typeof GetRunCacheRequest.Type;

export const GetRunGroupRequest = CancelRunRequest;

export type GetRunGroupRequest = typeof GetRunGroupRequest.Type;

export const GetRunTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
    taskId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(18),
      schemaPattern,
    ),
  }),
);

export type GetRunTaskRequest = typeof GetRunTaskRequest.Type;

export const GetS3AccessPolicyRequest = DeleteS3AccessPolicyRequest;

export type GetS3AccessPolicyRequest = typeof GetS3AccessPolicyRequest.Type;

export const GetSequenceStoreRequest = DeleteReferenceStoreRequest;

export type GetSequenceStoreRequest = typeof GetSequenceStoreRequest.Type;

export const GetShareRequest = AcceptShareRequest;

export type GetShareRequest = typeof GetShareRequest.Type;

export const GetVariantImportRequest = CancelAnnotationImportRequest;

export type GetVariantImportRequest = typeof GetVariantImportRequest.Type;

export const GetVariantStoreRequest = GetAnnotationStoreRequest;

export type GetVariantStoreRequest = typeof GetVariantStoreRequest.Type;

export const ListConfigurationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    startingToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListConfigurationsRequest = typeof ListConfigurationsRequest.Type;

export const ListMultipartReadSetUploadsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type ListMultipartReadSetUploadsRequest =
  typeof ListMultipartReadSetUploadsRequest.Type;

export const ListRunCachesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    startingToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListRunCachesRequest = typeof ListRunCachesRequest.Type;

export const ListRunGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    startingToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListRunGroupsRequest = typeof ListRunGroupsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(150),
      schemaPattern_6,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutS3AccessPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3AccessPointArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    s3AccessPolicy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100000),
    ),
  }),
);

export type PutS3AccessPolicyRequest = typeof PutS3AccessPolicyRequest.Type;

export const StartAnnotationImportJobResponseContent =
  CancelAnnotationImportRequest;

export type StartAnnotationImportJobResponseContent =
  typeof StartAnnotationImportJobResponseContent.Type;

export const StartVariantImportJobResponseContent =
  CancelAnnotationImportRequest;

export type StartVariantImportJobResponseContent =
  typeof StartVariantImportJobResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(150),
      schemaPattern_6,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAnnotationStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
);

export type UpdateAnnotationStoreRequest =
  typeof UpdateAnnotationStoreRequest.Type;

export const UpdateAnnotationStoreVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String,
      versionName: Schema_String,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }),
  );

export type UpdateAnnotationStoreVersionRequest =
  typeof UpdateAnnotationStoreVersionRequest.Type;

export const UpdateRunGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxCpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxRuns: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxDuration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxGpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateRunGroupRequest = typeof UpdateRunGroupRequest.Type;

export const UpdateVariantStoreRequest = UpdateAnnotationStoreRequest;

export type UpdateVariantStoreRequest = typeof UpdateVariantStoreRequest.Type;

export const UploadReadSetPartResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      checksum: Schema_String,
    }),
  );

export type UploadReadSetPartResponseContent =
  typeof UploadReadSetPartResponseContent.Type;

export const ShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareStatus" }),
);

export type ShareStatus = typeof ShareStatus.Type;

export const ReadSetBatchError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ReadSetBatchError" }),
);

export type ReadSetBatchError = typeof ReadSetBatchError.Type;

export const ReferenceItem = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        referenceArn: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_6,
        ),
      }).annotate({ title: "referenceArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReferenceItem" }),
);

export type ReferenceItem = typeof ReferenceItem.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const StoreFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StoreFormat" }),
);

export type StoreFormat = typeof StoreFormat.Type;

export const StoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StoreStatus" }),
);

export type StoreStatus = typeof StoreStatus.Type;

export const VersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VersionStatus" }),
);

export type VersionStatus = typeof VersionStatus.Type;

export const ConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationStatus" }),
);

export type ConfigurationStatus = typeof ConfigurationStatus.Type;

export const FileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileType" }),
);

export type FileType = typeof FileType.Type;

export const CacheBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "CacheBehavior" }),
  ),
);

export type CacheBehavior = typeof CacheBehavior.Type;

export const RunCacheStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "RunCacheStatus" }),
  ),
);

export type RunCacheStatus = typeof RunCacheStatus.Type;

export const ETagAlgorithmFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ETagAlgorithmFamily" }),
);

export type ETagAlgorithmFamily = typeof ETagAlgorithmFamily.Type;

export const S3AccessConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessLogLocation: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
  }).annotate({ identifier: "S3AccessConfig" }),
);

export type S3AccessConfig = typeof S3AccessConfig.Type;

export const SequenceStoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SequenceStoreStatus" }),
);

export type SequenceStoreStatus = typeof SequenceStoreStatus.Type;

export const SequenceStoreS3Access = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    s3AccessPointArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_13,
        ),
      ),
    ),
    accessLogLocation: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
  }).annotate({ identifier: "SequenceStoreS3Access" }),
);

export type SequenceStoreS3Access = typeof SequenceStoreS3Access.Type;

export const WorkflowEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "WorkflowEngine" }),
  ),
);

export type WorkflowEngine = typeof WorkflowEngine.Type;

export const Accelerators = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "Accelerators" }),
  ),
);

export type Accelerators = typeof Accelerators.Type;

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "StorageType" }),
  ),
);

export type StorageType = typeof StorageType.Type;

export const WorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "WorkflowStatus" }),
  ),
);

export type WorkflowStatus = typeof WorkflowStatus.Type;

export const VersionDeleteError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    versionName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    message: Schema_String,
  }).annotate({ identifier: "VersionDeleteError" }),
);

export type VersionDeleteError = typeof VersionDeleteError.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const AnnotationFieldMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(21)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(21)),
    ).annotate({
      identifier: "AnnotationFieldMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AnnotationFieldMap = typeof AnnotationFieldMap.Type;

export const BatchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "BatchStatus" }),
  ),
);

export type BatchStatus = typeof BatchStatus.Type;

export const SubmissionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    successfulStartSubmissionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failedStartSubmissionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pendingStartSubmissionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    successfulCancelSubmissionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failedCancelSubmissionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    successfulDeleteSubmissionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failedDeleteSubmissionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SubmissionSummary" }),
);

export type SubmissionSummary = typeof SubmissionSummary.Type;

export const RunSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pendingRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    startingRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    runningRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppingRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    completedRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    deletedRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failedRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    cancelledRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RunSummary" }),
);

export type RunSummary = typeof RunSummary.Type;

export const ReadSetFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadSetFile" }),
);

export type ReadSetFile = typeof ReadSetFile.Type;

export const ReadSetActivationJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadSetActivationJobStatus" }),
);

export type ReadSetActivationJobStatus = typeof ReadSetActivationJobStatus.Type;

export const ReadSetExportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadSetExportJobStatus" }),
);

export type ReadSetExportJobStatus = typeof ReadSetExportJobStatus.Type;

export const ReadSetImportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadSetImportJobStatus" }),
);

export type ReadSetImportJobStatus = typeof ReadSetImportJobStatus.Type;

export const ReadSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadSetStatus" }),
);

export type ReadSetStatus = typeof ReadSetStatus.Type;

export const SequenceInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalReadCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalBaseCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    generatedFrom: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    alignment: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SequenceInformation" }),
);

export type SequenceInformation = typeof SequenceInformation.Type;

export const CreationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CreationType" }),
);

export type CreationType = typeof CreationType.Type;

export const ReferenceFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceFile" }),
);

export type ReferenceFile = typeof ReferenceFile.Type;

export const ReferenceImportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceImportJobStatus" }),
);

export type ReferenceImportJobStatus = typeof ReferenceImportJobStatus.Type;

export const ReferenceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceStatus" }),
);

export type ReferenceStatus = typeof ReferenceStatus.Type;

export const ReferenceCreationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceCreationType" }),
);

export type ReferenceCreationType = typeof ReferenceCreationType.Type;

export const RunExport = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "RunExport" }),
  ),
);

export type RunExport = typeof RunExport.Type;

export const RunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "RunStatus" }),
  ),
);

export type RunStatus = typeof RunStatus.Type;

export const WorkflowType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "WorkflowType" }),
  ),
);

export type WorkflowType = typeof WorkflowType.Type;

export const RunLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "RunLogLevel" }),
  ),
);

export type RunLogLevel = typeof RunLogLevel.Type;

export const RunResourceDigests = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "RunResourceDigests",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RunResourceDigests = typeof RunResourceDigests.Type;

export const RunRetentionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "RunRetentionMode" }),
  ),
);

export type RunRetentionMode = typeof RunRetentionMode.Type;

export const RunLogLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    engineLogStream: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    runLogStream: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    manifestLogStream: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }).annotate({ identifier: "RunLogLocation" }),
);

export type RunLogLocation = typeof RunLogLocation.Type;

export const NetworkingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkingMode" }),
);

export type NetworkingMode = typeof NetworkingMode.Type;

export const ScratchStorageMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ScratchStorageMode" }),
  ),
);

export type ScratchStorageMode = typeof ScratchStorageMode.Type;

export const ConfigurationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(190),
          schemaPattern_6,
        ),
      ),
    ),
    uuid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ConfigurationDetails" }),
);

export type ConfigurationDetails = typeof ConfigurationDetails.Type;

export const VpcConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(4),
            isMaxCodePoints(128),
            schemaPattern_28,
          ),
        ),
      ),
    ),
    subnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(8),
            isMaxCodePoints(128),
            schemaPattern_29,
          ),
        ),
      ),
    ),
    vpcId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(128),
          schemaPattern_30,
        ),
      ),
    ),
    vpcOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "VpcConfigResponse" }),
);

export type VpcConfigResponse = typeof VpcConfigResponse.Type;

export const RunOutputUriPrefixMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RunOutputUriPrefixMode" }),
);

export type RunOutputUriPrefixMode = typeof RunOutputUriPrefixMode.Type;

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "TaskStatus" }),
  ),
);

export type TaskStatus = typeof TaskStatus.Type;

export const ImageDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    imageDigest: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_31,
        ),
      ),
    ),
    sourceImage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ImageDetails" }),
);

export type ImageDetails = typeof ImageDetails.Type;

export const StoreType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StoreType" }),
);

export type StoreType = typeof StoreType.Type;

export const WorkflowExport = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "WorkflowExport" }),
  ),
);

export type WorkflowExport = typeof WorkflowExport.Type;

export const WorkflowMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "WorkflowMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type WorkflowMetadata = typeof WorkflowMetadata.Type;

export const ReadSetPartSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadSetPartSource" }),
);

export type ReadSetPartSource = typeof ReadSetPartSource.Type;

export const ReadSetUploadPartListFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      createdAfter: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdBefore: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "ReadSetUploadPartListFilter" }),
);

export type ReadSetUploadPartListFilter =
  typeof ReadSetUploadPartListFilter.Type;

export const ReferenceStoreFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ReferenceStoreFilter" }),
);

export type ReferenceStoreFilter = typeof ReferenceStoreFilter.Type;

export const ReferenceFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    md5: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_19,
        ),
      ),
    ),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ReferenceFilter" }),
);

export type ReferenceFilter = typeof ReferenceFilter.Type;

export const RunGroupListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxCpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxRuns: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxDuration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    maxGpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RunGroupListItem" }),
);

export type RunGroupListItem = typeof RunGroupListItem.Type;

export const SubmissionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "SubmissionStatus" }),
  ),
);

export type SubmissionStatus = typeof SubmissionStatus.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const AnnotationImportItemSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: Schema_String.check(schemaPattern_25),
  }).annotate({ identifier: "AnnotationImportItemSource" }),
);

export type AnnotationImportItemSource = typeof AnnotationImportItemSource.Type;

export const StartReadSetActivationJobSourceItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      readSetId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
    }).annotate({ identifier: "StartReadSetActivationJobSourceItem" }),
  );

export type StartReadSetActivationJobSourceItem =
  typeof StartReadSetActivationJobSourceItem.Type;

export const ExportReadSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    readSetId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
  }).annotate({ identifier: "ExportReadSet" }),
);

export type ExportReadSet = typeof ExportReadSet.Type;

export const VariantImportItemSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: Schema_String.check(schemaPattern_25),
  }).annotate({ identifier: "VariantImportItemSource" }),
);

export type VariantImportItemSource = typeof VariantImportItemSource.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(4),
            isMaxCodePoints(128),
            schemaPattern_28,
          ),
        ).check(isMaxLength(5)),
      ),
    ),
    subnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(8),
            isMaxCodePoints(128),
            schemaPattern_29,
          ),
        ).check(isMaxLength(16)),
      ),
    ),
    vpcOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const WorkflowParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    optional: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "WorkflowParameter" }),
);

export type WorkflowParameter = typeof WorkflowParameter.Type;

export const RegistryMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    upstreamRegistryUrl: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(750),
      schemaPattern_5,
    ),
    ecrRepositoryPrefix: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    upstreamRepositoryPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(30),
          schemaPattern_5,
        ),
      ),
    ),
    ecrAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    credentialArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_33,
        ),
      ),
    ),
  }).annotate({ identifier: "RegistryMapping" }),
);

export type RegistryMapping = typeof RegistryMapping.Type;

export const ImageMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceImage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    destinationImage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ImageMapping" }),
);

export type ImageMapping = typeof ImageMapping.Type;

export const VcfOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ignoreQualField: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ignoreFilterField: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VcfOptions" }),
);

export type VcfOptions = typeof VcfOptions.Type;

export const ReadSetActivationJobItemStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ReadSetActivationJobItemStatus" }),
);

export type ReadSetActivationJobItemStatus =
  typeof ReadSetActivationJobItemStatus.Type;

export const ReadSetExportJobItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadSetExportJobItemStatus" }),
);

export type ReadSetExportJobItemStatus = typeof ReadSetExportJobItemStatus.Type;

export const SourceFiles = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source1: Schema_String.check(schemaPattern_25),
    source2: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "SourceFiles" }),
);

export type SourceFiles = typeof SourceFiles.Type;

export const ReadSetImportJobItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadSetImportJobItemStatus" }),
);

export type ReadSetImportJobItemStatus = typeof ReadSetImportJobItemStatus.Type;

export const ETagAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ETagAlgorithm" }),
);

export type ETagAlgorithm = typeof ETagAlgorithm.Type;

export const ReferenceImportJobItemStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ReferenceImportJobItemStatus" }),
);

export type ReferenceImportJobItemStatus =
  typeof ReferenceImportJobItemStatus.Type;

export const ShareResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareResourceType" }),
);

export type ShareResourceType = typeof ShareResourceType.Type;

export const AnnotationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnnotationType" }),
);

export type AnnotationType = typeof AnnotationType.Type;

export const FormatToHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "FormatToHeader",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FormatToHeader = typeof FormatToHeader.Type;

export const SourceReferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceReferenceType" }),
);

export type SourceReferenceType = typeof SourceReferenceType.Type;

export const ReadOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sep: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      ),
    ),
    encoding: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      ),
    ),
    quote: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1)),
      ),
    ),
    quoteAll: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    escape: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1)),
      ),
    ),
    escapeQuotes: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    comment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1)),
      ),
    ),
    header: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    lineSep: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      ),
    ),
  }).annotate({ identifier: "ReadOptions" }),
);

export type ReadOptions = typeof ReadOptions.Type;

export const ReadSetS3Access = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "ReadSetS3Access" }),
);

export type ReadSetS3Access = typeof ReadSetS3Access.Type;

export const SchemaValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaValueType" }),
);

export type SchemaValueType = typeof SchemaValueType.Type;

export const AcceptShareResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type AcceptShareResponseContent = typeof AcceptShareResponseContent.Type;

export const CreateShareResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    shareId: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(ShareStatus)),
    shareName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type CreateShareResponseContent = typeof CreateShareResponseContent.Type;

export const DeleteShareResponseContent = AcceptShareResponseContent;

export type DeleteShareResponseContent = typeof DeleteShareResponseContent.Type;

export const ShareDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    shareId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    principalSubscriber: optionalKey(optionalRestJsonMember(Schema_String)),
    ownerId: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(ShareStatus)),
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
      ),
    ),
    shareName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updateTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ShareDetails" }),
);

export type ShareDetails = typeof ShareDetails.Type;

export const BatchDeleteReadSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      errors: optionalKey(
        optionalRestJsonMember(Schema_Array(ReadSetBatchError)),
      ),
    }),
  );

export type BatchDeleteReadSetResponseContent =
  typeof BatchDeleteReadSetResponseContent.Type;

export const CreateRunGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxCpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxRuns: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxDuration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    requestId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    maxGpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
  }),
);

export type CreateRunGroupRequest = typeof CreateRunGroupRequest.Type;

export const CreateRunGroupResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateRunGroupResponseContent =
  typeof CreateRunGroupResponseContent.Type;

export const GetRunGroupResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxCpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxRuns: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxDuration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    maxGpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
  }),
);

export type GetRunGroupResponseContent = typeof GetRunGroupResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(150),
      schemaPattern_6,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const StartReferenceImportJobSourceItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceFile: Schema_String.check(schemaPattern_25),
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "StartReferenceImportJobSourceItem" }),
  );

export type StartReferenceImportJobSourceItem =
  typeof StartReferenceImportJobSourceItem.Type;

export const InlineSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runSettingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    outputUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    parameters: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    outputBucketOwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    runTags: optionalKey(optionalRestJsonMember(TagMap)),
    engineSettings: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    parametersUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1093),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "InlineSetting" }),
);

export type InlineSetting = typeof InlineSetting.Type;

export const CreateVariantStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: optionalKey(optionalRestJsonMember(ReferenceItem)),
      status: StoreStatus,
      name: Schema_String,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateVariantStoreResponseContent =
  typeof CreateVariantStoreResponseContent.Type;

export const DeleteAnnotationStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: StoreStatus,
    }),
  );

export type DeleteAnnotationStoreResponseContent =
  typeof DeleteAnnotationStoreResponseContent.Type;

export const DeleteVariantStoreResponseContent =
  DeleteAnnotationStoreResponseContent;

export type DeleteVariantStoreResponseContent =
  typeof DeleteVariantStoreResponseContent.Type;

export const UpdateVariantStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: ReferenceItem,
      status: StoreStatus,
      name: Schema_String,
      description: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateVariantStoreResponseContent =
  typeof UpdateVariantStoreResponseContent.Type;

export const ListAnnotationStoresFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(StoreStatus)),
  }).annotate({ identifier: "ListAnnotationStoresFilter" }),
);

export type ListAnnotationStoresFilter = typeof ListAnnotationStoresFilter.Type;

export const ListVariantStoresFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(StoreStatus)),
  }).annotate({ identifier: "ListVariantStoresFilter" }),
);

export type ListVariantStoresFilter = typeof ListVariantStoresFilter.Type;

export const UpdateAnnotationStoreVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storeId: Schema_String.check(schemaPattern_2),
      id: Schema_String.check(schemaPattern_2),
      status: VersionStatus,
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      description: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateAnnotationStoreVersionResponseContent =
  typeof UpdateAnnotationStoreVersionResponseContent.Type;

export const ListAnnotationStoreVersionsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(VersionStatus)),
    }).annotate({ identifier: "ListAnnotationStoreVersionsFilter" }),
  );

export type ListAnnotationStoreVersionsFilter =
  typeof ListAnnotationStoreVersionsFilter.Type;

export const AnnotationStoreVersionItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    storeId: Schema_String.check(schemaPattern_2),
    id: Schema_String.check(schemaPattern_2),
    status: VersionStatus,
    versionArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    versionName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    description: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    statusMessage: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1000),
    ),
    versionSizeBytes: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AnnotationStoreVersionItem" }),
);

export type AnnotationStoreVersionItem = typeof AnnotationStoreVersionItem.Type;

export const ConfigurationListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(190),
          schemaPattern_6,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ConfigurationStatus)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ConfigurationListItem" }),
);

export type ConfigurationListItem = typeof ConfigurationListItem.Type;

export const CreateMultipartReadSetUploadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sourceFileType: FileType,
      subjectId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      sampleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      generatedFrom: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      referenceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_6,
          ),
        ),
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateMultipartReadSetUploadRequest =
  typeof CreateMultipartReadSetUploadRequest.Type;

export const CreateMultipartReadSetUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      sourceFileType: FileType,
      subjectId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      sampleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      generatedFrom: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      referenceArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateMultipartReadSetUploadResponseContent =
  typeof CreateMultipartReadSetUploadResponseContent.Type;

export const MultipartReadSetUploadListItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      sourceFileType: FileType,
      subjectId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      sampleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      generatedFrom: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      referenceArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "MultipartReadSetUploadListItem" }),
);

export type MultipartReadSetUploadListItem =
  typeof MultipartReadSetUploadListItem.Type;

export const CreateRunCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cacheBehavior: optionalKey(optionalRestJsonMember(CacheBehavior)),
    cacheS3Location: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    requestId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    cacheBucketOwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type CreateRunCacheRequest = typeof CreateRunCacheRequest.Type;

export const UpdateRunCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cacheBehavior: optionalKey(optionalRestJsonMember(CacheBehavior)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type UpdateRunCacheRequest = typeof UpdateRunCacheRequest.Type;

export const CreateRunCacheResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(RunCacheStatus)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateRunCacheResponseContent =
  typeof CreateRunCacheResponseContent.Type;

export const GetRunCacheResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    cacheBehavior: optionalKey(optionalRestJsonMember(CacheBehavior)),
    cacheBucketOwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    cacheS3Uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RunCacheStatus)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetRunCacheResponseContent = typeof GetRunCacheResponseContent.Type;

export const RunCacheListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    cacheBehavior: optionalKey(optionalRestJsonMember(CacheBehavior)),
    cacheS3Uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RunCacheStatus)),
  }).annotate({ identifier: "RunCacheListItem" }),
);

export type RunCacheListItem = typeof RunCacheListItem.Type;

export const UpdateSequenceStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    fallbackLocation: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    propagatedSetLevelTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    s3AccessConfig: optionalKey(optionalRestJsonMember(S3AccessConfig)),
  }),
);

export type UpdateSequenceStoreRequest = typeof UpdateSequenceStoreRequest.Type;

export const SequenceStoreFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
    updatedAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SequenceStoreFilter" }),
);

export type SequenceStoreFilter = typeof SequenceStoreFilter.Type;

export const UpdateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    storageType: optionalKey(optionalRestJsonMember(StorageType)),
    storageCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    readmeMarkdown: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateWorkflowRequest = typeof UpdateWorkflowRequest.Type;

export const UpdateWorkflowVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workflowId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(18),
        schemaPattern,
      ),
      versionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      storageType: optionalKey(optionalRestJsonMember(StorageType)),
      storageCapacity: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
      readmeMarkdown: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateWorkflowVersionRequest =
  typeof UpdateWorkflowVersionRequest.Type;

export const CreateWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(WorkflowStatus)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      uuid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
);

export type CreateWorkflowResponseContent =
  typeof CreateWorkflowResponseContent.Type;

export const CreateWorkflowVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(150),
            schemaPattern_6,
          ),
        ),
      ),
      workflowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      versionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(WorkflowStatus)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      uuid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type CreateWorkflowVersionResponseContent =
  typeof CreateWorkflowVersionResponseContent.Type;

export const DeleteAnnotationStoreVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      errors: optionalKey(
        optionalRestJsonMember(Schema_Array(VersionDeleteError)),
      ),
    }),
  );

export type DeleteAnnotationStoreVersionsResponseContent =
  typeof DeleteAnnotationStoreVersionsResponseContent.Type;

export const AnnotationImportItemDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: Schema_String.check(schemaPattern_25),
    jobStatus: JobStatus,
  }).annotate({ identifier: "AnnotationImportItemDetail" }),
);

export type AnnotationImportItemDetail = typeof AnnotationImportItemDetail.Type;

export const VariantImportItemDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: Schema_String.check(schemaPattern_25),
    jobStatus: JobStatus,
    statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VariantImportItemDetail" }),
);

export type VariantImportItemDetail = typeof VariantImportItemDetail.Type;

export const ListAnnotationImportJobsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(optionalRestJsonMember(JobStatus)),
      storeName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListAnnotationImportJobsFilter" }),
);

export type ListAnnotationImportJobsFilter =
  typeof ListAnnotationImportJobsFilter.Type;

export const ListVariantImportJobsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(optionalRestJsonMember(JobStatus)),
      storeName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListVariantImportJobsFilter" }),
);

export type ListVariantImportJobsFilter =
  typeof ListVariantImportJobsFilter.Type;

export const AnnotationImportJobItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String,
    destinationName: Schema_String,
    versionName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    roleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    status: JobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    runLeftNormalization: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    annotationFields: optionalKey(optionalRestJsonMember(AnnotationFieldMap)),
  }).annotate({ identifier: "AnnotationImportJobItem" }),
);

export type AnnotationImportJobItem = typeof AnnotationImportJobItem.Type;

export const VariantImportJobItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String,
    destinationName: Schema_String,
    roleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    status: JobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    runLeftNormalization: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    annotationFields: optionalKey(optionalRestJsonMember(AnnotationFieldMap)),
  }).annotate({ identifier: "VariantImportJobItem" }),
);

export type VariantImportJobItem = typeof VariantImportJobItem.Type;

export const ListBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    startingToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(BatchStatus)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    runGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
  }),
);

export type ListBatchRequest = typeof ListBatchRequest.Type;

export const StartRunBatchResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(BatchStatus)),
      uuid: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type StartRunBatchResponseContent =
  typeof StartRunBatchResponseContent.Type;

export const BatchListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(BatchStatus)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    totalRuns: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    workflowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
  }).annotate({ identifier: "BatchListItem" }),
);

export type BatchListItem = typeof BatchListItem.Type;

export const GetReadSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    sequenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    file: optionalKey(optionalRestJsonMember(ReadSetFile)),
    partNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  }),
);

export type GetReadSetRequest = typeof GetReadSetRequest.Type;

export const StartReadSetActivationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      status: ReadSetActivationJobStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartReadSetActivationJobResponseContent =
  typeof StartReadSetActivationJobResponseContent.Type;

export const ActivateReadSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ReadSetActivationJobStatus)),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ActivateReadSetFilter" }),
);

export type ActivateReadSetFilter = typeof ActivateReadSetFilter.Type;

export const ActivateReadSetJobItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    sequenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    status: ReadSetActivationJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ActivateReadSetJobItem" }),
);

export type ActivateReadSetJobItem = typeof ActivateReadSetJobItem.Type;

export const StartReadSetExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      destination: Schema_String.check(schemaPattern_15),
      status: ReadSetExportJobStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartReadSetExportJobResponseContent =
  typeof StartReadSetExportJobResponseContent.Type;

export const ExportReadSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ReadSetExportJobStatus)),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ExportReadSetFilter" }),
);

export type ExportReadSetFilter = typeof ExportReadSetFilter.Type;

export const ExportReadSetJobDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    sequenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    destination: Schema_String.check(schemaPattern_15),
    status: ReadSetExportJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ExportReadSetJobDetail" }),
);

export type ExportReadSetJobDetail = typeof ExportReadSetJobDetail.Type;

export const StartReadSetImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      status: ReadSetImportJobStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartReadSetImportJobResponseContent =
  typeof StartReadSetImportJobResponseContent.Type;

export const ImportReadSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ReadSetImportJobStatus)),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ImportReadSetFilter" }),
);

export type ImportReadSetFilter = typeof ImportReadSetFilter.Type;

export const ImportReadSetJobItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    sequenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    roleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    status: ReadSetImportJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ImportReadSetJobItem" }),
);

export type ImportReadSetJobItem = typeof ImportReadSetJobItem.Type;

export const ReadSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ReadSetStatus)),
    referenceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(127),
          schemaPattern_32,
        ),
      ),
    ),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    sampleId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    subjectId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    generatedFrom: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    creationType: optionalKey(optionalRestJsonMember(CreationType)),
  }).annotate({ identifier: "ReadSetFilter" }),
);

export type ReadSetFilter = typeof ReadSetFilter.Type;

export const GetReferenceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    referenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    range: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_18,
        ),
      ),
    ),
    partNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    file: optionalKey(optionalRestJsonMember(ReferenceFile)),
  }),
);

export type GetReferenceRequest = typeof GetReferenceRequest.Type;

export const StartReferenceImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      referenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      status: ReferenceImportJobStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartReferenceImportJobResponseContent =
  typeof StartReferenceImportJobResponseContent.Type;

export const ImportReferenceFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ReferenceImportJobStatus)),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ImportReferenceFilter" }),
);

export type ImportReferenceFilter = typeof ImportReferenceFilter.Type;

export const ImportReferenceJobItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    referenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    roleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    status: ReferenceImportJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ImportReferenceJobItem" }),
);

export type ImportReferenceJobItem = typeof ImportReferenceJobItem.Type;

export const ReferenceListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_6,
    ),
    referenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    md5: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_19,
    ),
    status: optionalKey(optionalRestJsonMember(ReferenceStatus)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ReferenceListItem" }),
);

export type ReferenceListItem = typeof ReferenceListItem.Type;

export const GetRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
    export: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RunExport).check(isMinLength(0), isMaxLength(32)),
      ),
    ),
  }),
);

export type GetRunRequest = typeof GetRunRequest.Type;

export const ListRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    batchId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    startingToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RunStatus)),
  }),
);

export type ListRunsRequest = typeof ListRunsRequest.Type;

export const RunListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RunStatus)),
    workflowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    batchId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    storageCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stopTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    storageType: optionalKey(optionalRestJsonMember(StorageType)),
    workflowVersionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    workflowName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "RunListItem" }),
);

export type RunListItem = typeof RunListItem.Type;

export const ListWorkflowVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workflowId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(18),
        schemaPattern,
      ),
      type: optionalKey(optionalRestJsonMember(WorkflowType)),
      workflowOwnerId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      startingToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type ListWorkflowVersionsRequest =
  typeof ListWorkflowVersionsRequest.Type;

export const ListWorkflowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    startingToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListWorkflowsRequest = typeof ListWorkflowsRequest.Type;

export const DefaultRunSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workflowId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(18),
      schemaPattern,
    ),
    workflowType: optionalKey(optionalRestJsonMember(WorkflowType)),
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_6,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    cacheId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    cacheBehavior: optionalKey(optionalRestJsonMember(CacheBehavior)),
    runGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    parameters: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    storageCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    outputUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    logLevel: optionalKey(optionalRestJsonMember(RunLogLevel)),
    runTags: optionalKey(optionalRestJsonMember(TagMap)),
    retentionMode: optionalKey(optionalRestJsonMember(RunRetentionMode)),
    storageType: optionalKey(optionalRestJsonMember(StorageType)),
    workflowOwnerId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    outputBucketOwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    workflowVersionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    networkingMode: optionalKey(optionalRestJsonMember(NetworkingMode)),
    configurationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    sessionPolicy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_21,
        ),
      ),
    ),
    engineSettings: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    scratchStorageMode: optionalKey(optionalRestJsonMember(ScratchStorageMode)),
    requesterPaysEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "DefaultRunSetting" }),
);

export type DefaultRunSetting = typeof DefaultRunSetting.Type;

export const StartRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RunStatus)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    uuid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runOutputUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    configuration: optionalKey(optionalRestJsonMember(ConfigurationDetails)),
    networkingMode: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type StartRunResponseContent = typeof StartRunResponseContent.Type;

export const RunConfigurationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcConfig: optionalKey(optionalRestJsonMember(VpcConfigResponse)),
  }).annotate({ identifier: "RunConfigurationsResponse" }),
);

export type RunConfigurationsResponse = typeof RunConfigurationsResponse.Type;

export const GetRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    cacheId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    cacheBehavior: optionalKey(optionalRestJsonMember(CacheBehavior)),
    engineVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    status: optionalKey(optionalRestJsonMember(RunStatus)),
    workflowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    workflowType: optionalKey(optionalRestJsonMember(WorkflowType)),
    runId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    roleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    batchId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    definition: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    digest: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    parameters: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    storageCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    outputUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    logLevel: optionalKey(optionalRestJsonMember(RunLogLevel)),
    resourceDigests: optionalKey(optionalRestJsonMember(RunResourceDigests)),
    startedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stopTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    accelerators: optionalKey(optionalRestJsonMember(Accelerators)),
    retentionMode: optionalKey(optionalRestJsonMember(RunRetentionMode)),
    failureReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    logLocation: optionalKey(optionalRestJsonMember(RunLogLocation)),
    uuid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runOutputUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    storageType: optionalKey(optionalRestJsonMember(StorageType)),
    workflowOwnerId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    workflowVersionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    workflowUuid: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    networkingMode: optionalKey(optionalRestJsonMember(NetworkingMode)),
    scratchStorageMode: optionalKey(optionalRestJsonMember(ScratchStorageMode)),
    configuration: optionalKey(optionalRestJsonMember(ConfigurationDetails)),
    vpcConfig: optionalKey(optionalRestJsonMember(VpcConfigResponse)),
    engineSettings: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    sessionPolicy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_21,
        ),
      ),
    ),
    outputUriPrefixMode: optionalKey(
      optionalRestJsonMember(RunOutputUriPrefixMode),
    ),
    requesterPaysEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parametersUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    resourceDigestsUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(8192),
        ),
      ),
    ),
  }),
);

export type GetRunResponseContent = typeof GetRunResponseContent.Type;

export const StartRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workflowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    workflowType: optionalKey(optionalRestJsonMember(WorkflowType)),
    runId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_6,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    cacheId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    cacheBehavior: optionalKey(optionalRestJsonMember(CacheBehavior)),
    runGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    parameters: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    storageCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    outputUri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(750),
      schemaPattern_5,
    ),
    logLevel: optionalKey(optionalRestJsonMember(RunLogLevel)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    requestId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    retentionMode: optionalKey(optionalRestJsonMember(RunRetentionMode)),
    storageType: optionalKey(optionalRestJsonMember(StorageType)),
    workflowOwnerId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    workflowVersionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    networkingMode: optionalKey(optionalRestJsonMember(NetworkingMode)),
    scratchStorageMode: optionalKey(optionalRestJsonMember(ScratchStorageMode)),
    configurationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    sessionPolicy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_21,
        ),
      ),
    ),
    engineSettings: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    outputUriPrefixMode: optionalKey(
      optionalRestJsonMember(RunOutputUriPrefixMode),
    ),
    requesterPaysEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parametersUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1093),
          schemaPattern_22,
        ),
      ),
    ),
  }),
);

export type StartRunRequest = typeof StartRunRequest.Type;

export const ListRunTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
    status: optionalKey(optionalRestJsonMember(TaskStatus)),
    startingToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListRunTasksRequest = typeof ListRunTasksRequest.Type;

export const TaskListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(TaskStatus)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    cpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    cacheHit: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    cacheS3Uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    memory: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stopTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    gpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    instanceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    uuid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "TaskListItem" }),
);

export type TaskListItem = typeof TaskListItem.Type;

export const GetRunTaskResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(TaskStatus)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    cpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    cacheHit: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    cacheS3Uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    memory: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stopTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    logStream: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    gpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    instanceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    failureReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    imageDetails: optionalKey(optionalRestJsonMember(ImageDetails)),
    uuid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    networkingMode: optionalKey(optionalRestJsonMember(NetworkingMode)),
    configuration: optionalKey(optionalRestJsonMember(ConfigurationDetails)),
  }),
);

export type GetRunTaskResponseContent = typeof GetRunTaskResponseContent.Type;

export const GetS3AccessPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      s3AccessPointArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_13,
          ),
        ),
      ),
      storeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      storeType: optionalKey(optionalRestJsonMember(StoreType)),
      updateTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      s3AccessPolicy: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100000),
      ),
    }),
  );

export type GetS3AccessPolicyResponseContent =
  typeof GetS3AccessPolicyResponseContent.Type;

export const PutS3AccessPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      s3AccessPointArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_13,
          ),
        ),
      ),
      storeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      storeType: optionalKey(optionalRestJsonMember(StoreType)),
    }),
  );

export type PutS3AccessPolicyResponseContent =
  typeof PutS3AccessPolicyResponseContent.Type;

export const GetWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    export: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkflowExport).check(isMinLength(0), isMaxLength(32)),
      ),
    ),
    workflowOwnerId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }),
);

export type GetWorkflowRequest = typeof GetWorkflowRequest.Type;

export const GetWorkflowVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workflowId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(18),
      schemaPattern,
    ),
    versionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    export: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkflowExport).check(isMinLength(0), isMaxLength(32)),
      ),
    ),
    workflowOwnerId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }),
);

export type GetWorkflowVersionRequest = typeof GetWorkflowVersionRequest.Type;

export const WorkflowVersionListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern_6,
        ),
      ),
    ),
    workflowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    versionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(WorkflowStatus)),
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    digest: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    metadata: optionalKey(optionalRestJsonMember(WorkflowMetadata)),
  }).annotate({ identifier: "WorkflowVersionListItem" }),
);

export type WorkflowVersionListItem = typeof WorkflowVersionListItem.Type;

export const WorkflowListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(WorkflowStatus)),
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    digest: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    metadata: optionalKey(optionalRestJsonMember(WorkflowMetadata)),
  }).annotate({ identifier: "WorkflowListItem" }),
);

export type WorkflowListItem = typeof WorkflowListItem.Type;

export const UploadReadSetPartRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sequenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    uploadId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    partSource: ReadSetPartSource,
    partNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    payload: AwsUploadBody,
  }),
);

export type UploadReadSetPartRequest = typeof UploadReadSetPartRequest.Type;

export const CompleteReadSetUploadPartListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      partNumber: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      partSource: ReadSetPartSource,
      checksum: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_5,
      ),
    }).annotate({ identifier: "CompleteReadSetUploadPartListItem" }),
  );

export type CompleteReadSetUploadPartListItem =
  typeof CompleteReadSetUploadPartListItem.Type;

export const ReadSetUploadPartListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    partSize: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(5368709120).annotate({
        expected: "a value less than or equal to 5368709120",
      }),
    ),
    partSource: ReadSetPartSource,
    checksum: Schema_String,
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ReadSetUploadPartListItem" }),
);

export type ReadSetUploadPartListItem = typeof ReadSetUploadPartListItem.Type;

export const ListReadSetUploadPartsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      partSource: ReadSetPartSource,
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      filter: optionalKey(optionalRestJsonMember(ReadSetUploadPartListFilter)),
    }),
);

export type ListReadSetUploadPartsRequest =
  typeof ListReadSetUploadPartsRequest.Type;

export const ListReferenceStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(6144),
          schemaPattern_5,
        ),
      ),
    ),
    filter: optionalKey(optionalRestJsonMember(ReferenceStoreFilter)),
  }),
);

export type ListReferenceStoresRequest = typeof ListReferenceStoresRequest.Type;

export const ListReferencesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    referenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(6144),
          schemaPattern_5,
        ),
      ),
    ),
    filter: optionalKey(optionalRestJsonMember(ReferenceFilter)),
  }),
);

export type ListReferencesRequest = typeof ListReferencesRequest.Type;

export const ListRunGroupsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(RunGroupListItem)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListRunGroupsResponseContent =
  typeof ListRunGroupsResponseContent.Type;

export const ListRunsInBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    batchId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(18),
      schemaPattern,
    ),
    maxItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    startingToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    submissionStatus: optionalKey(optionalRestJsonMember(SubmissionStatus)),
    runSettingId: optionalKey(optionalRestJsonMember(Schema_String)),
    runId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRunsInBatchRequest = typeof ListRunsInBatchRequest.Type;

export const RunBatchListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runSettingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    runInternalUuid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    submissionStatus: optionalKey(optionalRestJsonMember(SubmissionStatus)),
    submissionFailureReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    submissionFailureMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }).annotate({ identifier: "RunBatchListItem" }),
);

export type RunBatchListItem = typeof RunBatchListItem.Type;

export const StartReadSetActivationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sources: Schema_Array(StartReadSetActivationJobSourceItem).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    }),
  );

export type StartReadSetActivationJobRequest =
  typeof StartReadSetActivationJobRequest.Type;

export const StartReadSetExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      destination: Schema_String.check(schemaPattern_15),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sources: Schema_Array(ExportReadSet).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type StartReadSetExportJobRequest =
  typeof StartReadSetExportJobRequest.Type;

export const StartVariantImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    roleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    items: Schema_Array(VariantImportItemSource).check(isMinLength(1)),
    runLeftNormalization: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    annotationFields: optionalKey(optionalRestJsonMember(AnnotationFieldMap)),
  }),
);

export type StartVariantImportRequest = typeof StartVariantImportRequest.Type;

export const SseConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: EncryptionType,
    keyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_23,
        ),
      ),
    ),
  }).annotate({ identifier: "SseConfig" }),
);

export type SseConfig = typeof SseConfig.Type;

export const RunConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
  }).annotate({ identifier: "RunConfigurations" }),
);

export type RunConfigurations = typeof RunConfigurations.Type;

export const WorkflowParameterTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, WorkflowParameter).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(2000).annotate({
      expected: "a value with at most 2000 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "WorkflowParameterTemplate",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type WorkflowParameterTemplate = typeof WorkflowParameterTemplate.Type;

export const ContainerRegistryMap = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(RegistryMapping)),
    ),
    imageMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(ImageMapping)),
    ),
  }).annotate({ identifier: "ContainerRegistryMap" }),
);

export type ContainerRegistryMap = typeof ContainerRegistryMap.Type;

export const ActivateReadSetSourceItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    readSetId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    status: ReadSetActivationJobItemStatus,
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ActivateReadSetSourceItem" }),
);

export type ActivateReadSetSourceItem = typeof ActivateReadSetSourceItem.Type;

export const ExportReadSetDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    status: ReadSetExportJobItemStatus,
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ExportReadSetDetail" }),
);

export type ExportReadSetDetail = typeof ExportReadSetDetail.Type;

export const StartReadSetImportJobSourceItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceFiles: SourceFiles,
      sourceFileType: FileType,
      subjectId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      sampleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      generatedFrom: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      referenceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_6,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "StartReadSetImportJobSourceItem" }),
);

export type StartReadSetImportJobSourceItem =
  typeof StartReadSetImportJobSourceItem.Type;

export const ImportReadSetSourceItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceFiles: SourceFiles,
    sourceFileType: FileType,
    status: ReadSetImportJobItemStatus,
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    subjectId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_5,
    ),
    sampleId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_5,
    ),
    generatedFrom: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    referenceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_6,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    readSetId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ImportReadSetSourceItem" }),
);

export type ImportReadSetSourceItem = typeof ImportReadSetSourceItem.Type;

export const ETag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: optionalKey(optionalRestJsonMember(ETagAlgorithm)),
    source1: optionalKey(optionalRestJsonMember(Schema_String)),
    source2: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ETag" }),
);

export type ETag = typeof ETag.Type;

export const ImportReferenceSourceItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceFile: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    status: ReferenceImportJobItemStatus,
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    referenceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ImportReferenceSourceItem" }),
);

export type ImportReferenceSourceItem = typeof ImportReferenceSourceItem.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ShareStatus).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    type: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ShareResourceType).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const SourceReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: SourceReferenceType,
    value: Schema_String,
  }).annotate({ identifier: "SourceReference" }),
);

export type SourceReference = typeof SourceReference.Type;

export const TsvOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    readOptions: optionalKey(optionalRestJsonMember(ReadOptions)),
  }).annotate({ identifier: "TsvOptions" }),
);

export type TsvOptions = typeof TsvOptions.Type;

export const FileInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalParts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    partSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5368709120).annotate({
            expected: "a value less than or equal to 5368709120",
          }),
        ),
      ),
    ),
    contentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5497558138880).annotate({
            expected: "a value less than or equal to 5497558138880",
          }),
        ),
      ),
    ),
    s3Access: optionalKey(optionalRestJsonMember(ReadSetS3Access)),
  }).annotate({ identifier: "FileInformation" }),
);

export type FileInformation = typeof FileInformation.Type;

export const SchemaItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SchemaValueType).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(1).annotate({ expected: "a value with at most 1 entry" }),
    isPropertyNames(Schema_String.check(schemaPattern_34)).annotate({
      identifier: "SchemaItem",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SchemaItem = typeof SchemaItem.Type;

export const GetShareResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    share: optionalKey(optionalRestJsonMember(ShareDetails)),
  }),
);

export type GetShareResponseContent = typeof GetShareResponseContent.Type;

export const ListSharesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    shares: Schema_Array(ShareDetails),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSharesResponseContent = typeof ListSharesResponseContent.Type;

export const StartReferenceImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      referenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sources: Schema_Array(StartReferenceImportJobSourceItem).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type StartReferenceImportJobRequest =
  typeof StartReferenceImportJobRequest.Type;

export const BatchRunSettings = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        inlineSettings: Schema_Array(InlineSetting).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      }).annotate({ title: "inlineSettings" }),
      Struct({
        s3UriSettings: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      }).annotate({ title: "s3UriSettings" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BatchRunSettings" }),
);

export type BatchRunSettings = typeof BatchRunSettings.Type;

export const ListAnnotationStoresRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
          ).check(isMinLength(1), isMaxLength(20)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
        ),
      ),
      filter: optionalKey(optionalRestJsonMember(ListAnnotationStoresFilter)),
    }),
);

export type ListAnnotationStoresRequest =
  typeof ListAnnotationStoresRequest.Type;

export const ListVariantStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    ids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
        ).check(isMinLength(1), isMaxLength(20)),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
      ),
    ),
    filter: optionalKey(optionalRestJsonMember(ListVariantStoresFilter)),
  }),
);

export type ListVariantStoresRequest = typeof ListVariantStoresRequest.Type;

export const ListAnnotationStoreVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String,
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
        ),
      ),
      filter: optionalKey(
        optionalRestJsonMember(ListAnnotationStoreVersionsFilter),
      ),
    }),
  );

export type ListAnnotationStoreVersionsRequest =
  typeof ListAnnotationStoreVersionsRequest.Type;

export const ListAnnotationStoreVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      annotationStoreVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(AnnotationStoreVersionItem)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnnotationStoreVersionsResponseContent =
  typeof ListAnnotationStoreVersionsResponseContent.Type;

export const ListConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationListItem)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type ListConfigurationsResponseContent =
  typeof ListConfigurationsResponseContent.Type;

export const ListMultipartReadSetUploadsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      uploads: optionalKey(
        optionalRestJsonMember(Schema_Array(MultipartReadSetUploadListItem)),
      ),
    }),
  );

export type ListMultipartReadSetUploadsResponseContent =
  typeof ListMultipartReadSetUploadsResponseContent.Type;

export const ListRunCachesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(RunCacheListItem)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListRunCachesResponseContent =
  typeof ListRunCachesResponseContent.Type;

export const ListSequenceStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(6144),
          schemaPattern_5,
        ),
      ),
    ),
    filter: optionalKey(optionalRestJsonMember(SequenceStoreFilter)),
  }),
);

export type ListSequenceStoresRequest = typeof ListSequenceStoresRequest.Type;

export const GetVariantImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      destinationName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      status: JobStatus,
      statusMessage: Schema_String,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      items: Schema_Array(VariantImportItemDetail).check(isMinLength(1)),
      runLeftNormalization: Schema_Boolean.annotate({ default: false }),
      annotationFields: optionalKey(optionalRestJsonMember(AnnotationFieldMap)),
    }),
  );

export type GetVariantImportJobResponseContent =
  typeof GetVariantImportJobResponseContent.Type;

export const ListAnnotationImportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      ids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
          ).check(isMinLength(1), isMaxLength(20)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
        ),
      ),
      filter: optionalKey(
        optionalRestJsonMember(ListAnnotationImportJobsFilter),
      ),
    }),
);

export type ListAnnotationImportJobsRequest =
  typeof ListAnnotationImportJobsRequest.Type;

export const ListVariantImportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      ids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
          ).check(isMinLength(1), isMaxLength(20)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
        ),
      ),
      filter: optionalKey(optionalRestJsonMember(ListVariantImportJobsFilter)),
    }),
);

export type ListVariantImportJobsRequest =
  typeof ListVariantImportJobsRequest.Type;

export const ListAnnotationImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      annotationImportJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(AnnotationImportJobItem)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnnotationImportJobsResponseContent =
  typeof ListAnnotationImportJobsResponseContent.Type;

export const ListVariantImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      variantImportJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(VariantImportJobItem)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVariantImportJobsResponseContent =
  typeof ListVariantImportJobsResponseContent.Type;

export const ListBatchResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(optionalRestJsonMember(Schema_Array(BatchListItem))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListBatchResponseContent = typeof ListBatchResponseContent.Type;

export const ListReadSetActivationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      filter: optionalKey(optionalRestJsonMember(ActivateReadSetFilter)),
    }),
  );

export type ListReadSetActivationJobsRequest =
  typeof ListReadSetActivationJobsRequest.Type;

export const ListReadSetActivationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      activationJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(ActivateReadSetJobItem)),
      ),
    }),
  );

export type ListReadSetActivationJobsResponseContent =
  typeof ListReadSetActivationJobsResponseContent.Type;

export const ListReadSetExportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      filter: optionalKey(optionalRestJsonMember(ExportReadSetFilter)),
    }),
);

export type ListReadSetExportJobsRequest =
  typeof ListReadSetExportJobsRequest.Type;

export const ListReadSetExportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      exportJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(ExportReadSetJobDetail)),
      ),
    }),
  );

export type ListReadSetExportJobsResponseContent =
  typeof ListReadSetExportJobsResponseContent.Type;

export const ListReadSetImportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      filter: optionalKey(optionalRestJsonMember(ImportReadSetFilter)),
    }),
);

export type ListReadSetImportJobsRequest =
  typeof ListReadSetImportJobsRequest.Type;

export const ListReadSetImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      importJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(ImportReadSetJobItem)),
      ),
    }),
  );

export type ListReadSetImportJobsResponseContent =
  typeof ListReadSetImportJobsResponseContent.Type;

export const ListReadSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sequenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(6144),
          schemaPattern_5,
        ),
      ),
    ),
    filter: optionalKey(optionalRestJsonMember(ReadSetFilter)),
  }),
);

export type ListReadSetsRequest = typeof ListReadSetsRequest.Type;

export const ListReferenceImportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      referenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      filter: optionalKey(optionalRestJsonMember(ImportReferenceFilter)),
    }),
);

export type ListReferenceImportJobsRequest =
  typeof ListReferenceImportJobsRequest.Type;

export const ListReferenceImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      importJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(ImportReferenceJobItem)),
      ),
    }),
  );

export type ListReferenceImportJobsResponseContent =
  typeof ListReferenceImportJobsResponseContent.Type;

export const ListReferencesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      references: Schema_Array(ReferenceListItem),
    }),
);

export type ListReferencesResponseContent =
  typeof ListReferencesResponseContent.Type;

export const ListRunsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(optionalRestJsonMember(Schema_Array(RunListItem))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListRunsResponseContent = typeof ListRunsResponseContent.Type;

export const GetBatchResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    uuid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(BatchStatus)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    totalRuns: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    defaultRunSetting: optionalKey(optionalRestJsonMember(DefaultRunSetting)),
    submissionSummary: optionalKey(optionalRestJsonMember(SubmissionSummary)),
    runSummary: optionalKey(optionalRestJsonMember(RunSummary)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    submittedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    processedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    failedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetBatchResponseContent = typeof GetBatchResponseContent.Type;

export const CreateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(190),
            schemaPattern_6,
          ),
        ),
      ),
      uuid: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      runConfigurations: optionalKey(
        optionalRestJsonMember(RunConfigurationsResponse),
      ),
      status: optionalKey(optionalRestJsonMember(ConfigurationStatus)),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateConfigurationResponseContent =
  typeof CreateConfigurationResponseContent.Type;

export const GetConfigurationResponseContent =
  CreateConfigurationResponseContent;

export type GetConfigurationResponseContent =
  typeof GetConfigurationResponseContent.Type;

export const ListRunTasksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(TaskListItem))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListRunTasksResponseContent =
  typeof ListRunTasksResponseContent.Type;

export const ListWorkflowVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowVersionListItem)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type ListWorkflowVersionsResponseContent =
  typeof ListWorkflowVersionsResponseContent.Type;

export const ListWorkflowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowListItem)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListWorkflowsResponseContent =
  typeof ListWorkflowsResponseContent.Type;

export const CompleteMultipartReadSetUploadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      parts: Schema_Array(CompleteReadSetUploadPartListItem),
    }),
  );

export type CompleteMultipartReadSetUploadRequest =
  typeof CompleteMultipartReadSetUploadRequest.Type;

export const ListReadSetUploadPartsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      parts: optionalKey(
        optionalRestJsonMember(Schema_Array(ReadSetUploadPartListItem)),
      ),
    }),
  );

export type ListReadSetUploadPartsResponseContent =
  typeof ListReadSetUploadPartsResponseContent.Type;

export const ListRunsInBatchResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      runs: optionalKey(optionalRestJsonMember(Schema_Array(RunBatchListItem))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListRunsInBatchResponseContent =
  typeof ListRunsInBatchResponseContent.Type;

export const CreateReferenceStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type CreateReferenceStoreRequest =
  typeof CreateReferenceStoreRequest.Type;

export const CreateReferenceStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateReferenceStoreResponseContent =
  typeof CreateReferenceStoreResponseContent.Type;

export const CreateSequenceStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    fallbackLocation: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    eTagAlgorithmFamily: optionalKey(
      optionalRestJsonMember(ETagAlgorithmFamily),
    ),
    propagatedSetLevelTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    s3AccessConfig: optionalKey(optionalRestJsonMember(S3AccessConfig)),
  }),
);

export type CreateSequenceStoreRequest = typeof CreateSequenceStoreRequest.Type;

export const CreateSequenceStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      fallbackLocation: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      eTagAlgorithmFamily: optionalKey(
        optionalRestJsonMember(ETagAlgorithmFamily),
      ),
      status: optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      propagatedSetLevelTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      s3Access: optionalKey(optionalRestJsonMember(SequenceStoreS3Access)),
    }),
  );

export type CreateSequenceStoreResponseContent =
  typeof CreateSequenceStoreResponseContent.Type;

export const CreateVariantStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reference: ReferenceItem,
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
  }),
);

export type CreateVariantStoreRequest = typeof CreateVariantStoreRequest.Type;

export const GetReferenceStoreResponseContent =
  CreateReferenceStoreResponseContent;

export type GetReferenceStoreResponseContent =
  typeof GetReferenceStoreResponseContent.Type;

export const GetSequenceStoreResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      fallbackLocation: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      s3Access: optionalKey(optionalRestJsonMember(SequenceStoreS3Access)),
      eTagAlgorithmFamily: optionalKey(
        optionalRestJsonMember(ETagAlgorithmFamily),
      ),
      status: optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      propagatedSetLevelTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      updateTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetSequenceStoreResponseContent =
  typeof GetSequenceStoreResponseContent.Type;

export const GetVariantStoreResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: ReferenceItem,
      status: StoreStatus,
      storeArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      name: Schema_String,
      description: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      sseConfig: SseConfig,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      tags: TagMap,
      statusMessage: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1000),
      ),
      storeSizeBytes: Schema_Number.check(Schema_isFinite()),
    }),
);

export type GetVariantStoreResponseContent =
  typeof GetVariantStoreResponseContent.Type;

export const UpdateSequenceStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      propagatedSetLevelTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      fallbackLocation: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      s3Access: optionalKey(optionalRestJsonMember(SequenceStoreS3Access)),
      eTagAlgorithmFamily: optionalKey(
        optionalRestJsonMember(ETagAlgorithmFamily),
      ),
    }),
  );

export type UpdateSequenceStoreResponseContent =
  typeof UpdateSequenceStoreResponseContent.Type;

export const AnnotationStoreItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    reference: ReferenceItem,
    status: StoreStatus,
    storeArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    name: Schema_String,
    storeFormat: StoreFormat,
    description: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
    sseConfig: SseConfig,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    statusMessage: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1000),
    ),
    storeSizeBytes: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AnnotationStoreItem" }),
);

export type AnnotationStoreItem = typeof AnnotationStoreItem.Type;

export const ReferenceStoreDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_6,
    ),
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
    creationTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ReferenceStoreDetail" }),
);

export type ReferenceStoreDetail = typeof ReferenceStoreDetail.Type;

export const SequenceStoreDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_6,
    ),
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    fallbackLocation: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    eTagAlgorithmFamily: optionalKey(
      optionalRestJsonMember(ETagAlgorithmFamily),
    ),
    status: optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    updateTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SequenceStoreDetail" }),
);

export type SequenceStoreDetail = typeof SequenceStoreDetail.Type;

export const VariantStoreItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    reference: ReferenceItem,
    status: StoreStatus,
    storeArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    name: Schema_String,
    description: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
    sseConfig: SseConfig,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    statusMessage: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1000),
    ),
    storeSizeBytes: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "VariantStoreItem" }),
);

export type VariantStoreItem = typeof VariantStoreItem.Type;

export const CreateConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    runConfigurations: RunConfigurations,
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    requestId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
  }),
);

export type CreateConfigurationRequest = typeof CreateConfigurationRequest.Type;

export const WorkflowProfileParameterTemplates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, WorkflowParameterTemplate).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "WorkflowProfileParameterTemplates",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type WorkflowProfileParameterTemplates =
  typeof WorkflowProfileParameterTemplates.Type;

export const GetReadSetActivationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      status: ReadSetActivationJobStatus,
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sources: optionalKey(
        optionalRestJsonMember(Schema_Array(ActivateReadSetSourceItem)),
      ),
    }),
  );

export type GetReadSetActivationJobResponseContent =
  typeof GetReadSetActivationJobResponseContent.Type;

export const GetReadSetExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      destination: Schema_String.check(schemaPattern_15),
      status: ReadSetExportJobStatus,
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      readSets: optionalKey(
        optionalRestJsonMember(Schema_Array(ExportReadSetDetail)),
      ),
    }),
  );

export type GetReadSetExportJobResponseContent =
  typeof GetReadSetExportJobResponseContent.Type;

export const StartReadSetImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sources: Schema_Array(StartReadSetImportJobSourceItem).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type StartReadSetImportJobRequest =
  typeof StartReadSetImportJobRequest.Type;

export const GetReadSetImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      status: ReadSetImportJobStatus,
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sources: Schema_Array(ImportReadSetSourceItem),
    }),
  );

export type GetReadSetImportJobResponseContent =
  typeof GetReadSetImportJobResponseContent.Type;

export const ReadSetListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_6,
    ),
    sequenceStoreId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    subjectId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    sampleId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    status: ReadSetStatus,
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    referenceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_6,
        ),
      ),
    ),
    fileType: FileType,
    sequenceInformation: optionalKey(
      optionalRestJsonMember(SequenceInformation),
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    creationType: optionalKey(optionalRestJsonMember(CreationType)),
    etag: optionalKey(optionalRestJsonMember(ETag)),
  }).annotate({ identifier: "ReadSetListItem" }),
);

export type ReadSetListItem = typeof ReadSetListItem.Type;

export const GetReferenceImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      referenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      status: ReferenceImportJobStatus,
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sources: Schema_Array(ImportReferenceSourceItem),
    }),
  );

export type GetReferenceImportJobResponseContent =
  typeof GetReferenceImportJobResponseContent.Type;

export const ListSharesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceOwner: ResourceOwner,
    filter: optionalKey(optionalRestJsonMember(Filter)),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListSharesRequest = typeof ListSharesRequest.Type;

export const DefinitionRepository = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_26,
    ),
    fullRepositoryId: Schema_String.check(schemaPattern_27),
    sourceReference: optionalKey(optionalRestJsonMember(SourceReference)),
    excludeFilePatterns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          isMinLength(1),
          isMaxLength(50),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "DefinitionRepository" }),
);

export type DefinitionRepository = typeof DefinitionRepository.Type;

export const DefinitionRepositoryDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_26,
          ),
        ),
      ),
      fullRepositoryId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      sourceReference: optionalKey(optionalRestJsonMember(SourceReference)),
      providerType: optionalKey(optionalRestJsonMember(Schema_String)),
      providerEndpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DefinitionRepositoryDetails" }),
);

export type DefinitionRepositoryDetails =
  typeof DefinitionRepositoryDetails.Type;

export const FormatOptions = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        tsvOptions: TsvOptions,
      }).annotate({ title: "tsvOptions" }),
      Struct({
        vcfOptions: VcfOptions,
      }).annotate({ title: "vcfOptions" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FormatOptions" }),
);

export type FormatOptions = typeof FormatOptions.Type;

export const ReadSetFiles = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source1: optionalKey(optionalRestJsonMember(FileInformation)),
    source2: optionalKey(optionalRestJsonMember(FileInformation)),
    index: optionalKey(optionalRestJsonMember(FileInformation)),
  }).annotate({ identifier: "ReadSetFiles" }),
);

export type ReadSetFiles = typeof ReadSetFiles.Type;

export const ReferenceFiles = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(optionalRestJsonMember(FileInformation)),
    index: optionalKey(optionalRestJsonMember(FileInformation)),
  }).annotate({ identifier: "ReferenceFiles" }),
);

export type ReferenceFiles = typeof ReferenceFiles.Type;

export const TsvStoreOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    annotationType: optionalKey(optionalRestJsonMember(AnnotationType)),
    formatToHeader: optionalKey(optionalRestJsonMember(FormatToHeader)),
    schema: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SchemaItem).check(isMinLength(1), isMaxLength(5000)),
      ),
    ),
  }).annotate({ identifier: "TsvStoreOptions" }),
);

export type TsvStoreOptions = typeof TsvStoreOptions.Type;

export const TsvVersionOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    annotationType: optionalKey(optionalRestJsonMember(AnnotationType)),
    formatToHeader: optionalKey(optionalRestJsonMember(FormatToHeader)),
    schema: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SchemaItem).check(isMinLength(1), isMaxLength(5000)),
      ),
    ),
  }).annotate({ identifier: "TsvVersionOptions" }),
);

export type TsvVersionOptions = typeof TsvVersionOptions.Type;

export const StartRunBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    batchName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    requestId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    defaultRunSetting: DefaultRunSetting,
    batchRunSettings: BatchRunSettings,
  }),
);

export type StartRunBatchRequest = typeof StartRunBatchRequest.Type;

export const ListAnnotationStoresResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      annotationStores: optionalKey(
        optionalRestJsonMember(Schema_Array(AnnotationStoreItem)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnnotationStoresResponseContent =
  typeof ListAnnotationStoresResponseContent.Type;

export const ListReferenceStoresResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      referenceStores: Schema_Array(ReferenceStoreDetail),
    }),
  );

export type ListReferenceStoresResponseContent =
  typeof ListReferenceStoresResponseContent.Type;

export const ListSequenceStoresResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      sequenceStores: Schema_Array(SequenceStoreDetail),
    }),
  );

export type ListSequenceStoresResponseContent =
  typeof ListSequenceStoresResponseContent.Type;

export const ListVariantStoresResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      variantStores: optionalKey(
        optionalRestJsonMember(Schema_Array(VariantStoreItem)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVariantStoresResponseContent =
  typeof ListVariantStoresResponseContent.Type;

export const ListReadSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      readSets: Schema_Array(ReadSetListItem),
    }),
);

export type ListReadSetsResponseContent =
  typeof ListReadSetsResponseContent.Type;

export const CreateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    engine: optionalKey(optionalRestJsonMember(WorkflowEngine)),
    definitionZip: optionalKey(optionalRestJsonMember(Schema_String)),
    definitionUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    main: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    parameterTemplate: optionalKey(
      optionalRestJsonMember(WorkflowParameterTemplate),
    ),
    storageCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    requestId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    accelerators: optionalKey(optionalRestJsonMember(Accelerators)),
    storageType: optionalKey(optionalRestJsonMember(StorageType)),
    containerRegistryMap: optionalKey(
      optionalRestJsonMember(ContainerRegistryMap),
    ),
    containerRegistryMapUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    readmeMarkdown: optionalKey(optionalRestJsonMember(Schema_String)),
    parameterTemplatePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    readmePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    definitionRepository: optionalKey(
      optionalRestJsonMember(DefinitionRepository),
    ),
    workflowBucketOwnerId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    readmeUri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }),
);

export type CreateWorkflowRequest = typeof CreateWorkflowRequest.Type;

export const CreateWorkflowVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workflowId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(18),
        schemaPattern,
      ),
      versionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      definitionZip: optionalKey(optionalRestJsonMember(Schema_String)),
      definitionUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      accelerators: optionalKey(optionalRestJsonMember(Accelerators)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      engine: optionalKey(optionalRestJsonMember(WorkflowEngine)),
      main: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      parameterTemplate: optionalKey(
        optionalRestJsonMember(WorkflowParameterTemplate),
      ),
      requestId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
      storageType: optionalKey(optionalRestJsonMember(StorageType)),
      storageCapacity: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      workflowBucketOwnerId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      containerRegistryMap: optionalKey(
        optionalRestJsonMember(ContainerRegistryMap),
      ),
      containerRegistryMapUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(750),
            schemaPattern_5,
          ),
        ),
      ),
      readmeMarkdown: optionalKey(optionalRestJsonMember(Schema_String)),
      parameterTemplatePath: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      readmePath: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      definitionRepository: optionalKey(
        optionalRestJsonMember(DefinitionRepository),
      ),
      readmeUri: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
);

export type CreateWorkflowVersionRequest =
  typeof CreateWorkflowVersionRequest.Type;

export const GetWorkflowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(18), schemaPattern),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(WorkflowStatus)),
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    engine: optionalKey(optionalRestJsonMember(WorkflowEngine)),
    definition: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    main: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    digest: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    parameterTemplate: optionalKey(
      optionalRestJsonMember(WorkflowParameterTemplate),
    ),
    storageCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    metadata: optionalKey(optionalRestJsonMember(WorkflowMetadata)),
    accelerators: optionalKey(optionalRestJsonMember(Accelerators)),
    storageType: optionalKey(optionalRestJsonMember(StorageType)),
    uuid: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    containerRegistryMap: optionalKey(
      optionalRestJsonMember(ContainerRegistryMap),
    ),
    readme: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    definitionRepositoryDetails: optionalKey(
      optionalRestJsonMember(DefinitionRepositoryDetails),
    ),
    readmePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    profiles: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    profileParameterTemplates: optionalKey(
      optionalRestJsonMember(WorkflowProfileParameterTemplates),
    ),
  }),
);

export type GetWorkflowResponseContent = typeof GetWorkflowResponseContent.Type;

export const GetWorkflowVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(150),
            schemaPattern_6,
          ),
        ),
      ),
      workflowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      versionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      accelerators: optionalKey(optionalRestJsonMember(Accelerators)),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      definition: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      digest: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      engine: optionalKey(optionalRestJsonMember(WorkflowEngine)),
      main: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      metadata: optionalKey(optionalRestJsonMember(WorkflowMetadata)),
      parameterTemplate: optionalKey(
        optionalRestJsonMember(WorkflowParameterTemplate),
      ),
      status: optionalKey(optionalRestJsonMember(WorkflowStatus)),
      statusMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      storageType: optionalKey(optionalRestJsonMember(StorageType)),
      storageCapacity: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(WorkflowType)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      uuid: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      workflowBucketOwnerId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      containerRegistryMap: optionalKey(
        optionalRestJsonMember(ContainerRegistryMap),
      ),
      readme: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      definitionRepositoryDetails: optionalKey(
        optionalRestJsonMember(DefinitionRepositoryDetails),
      ),
      readmePath: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      profiles: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      profileParameterTemplates: optionalKey(
        optionalRestJsonMember(WorkflowProfileParameterTemplates),
      ),
    }),
  );

export type GetWorkflowVersionResponseContent =
  typeof GetWorkflowVersionResponseContent.Type;

export const GetAnnotationImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      destinationName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      status: JobStatus,
      statusMessage: Schema_String,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: Schema_String.annotate({ format: "date-time" }),
      items: Schema_Array(AnnotationImportItemDetail).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      runLeftNormalization: Schema_Boolean.annotate({ default: false }),
      formatOptions: FormatOptions,
      annotationFields: optionalKey(optionalRestJsonMember(AnnotationFieldMap)),
    }),
  );

export type GetAnnotationImportJobResponseContent =
  typeof GetAnnotationImportJobResponseContent.Type;

export const StartAnnotationImportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destinationName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      roleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      items: Schema_Array(AnnotationImportItemSource).check(isMinLength(1)),
      versionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      formatOptions: optionalKey(optionalRestJsonMember(FormatOptions)),
      runLeftNormalization: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      annotationFields: optionalKey(optionalRestJsonMember(AnnotationFieldMap)),
    }),
);

export type StartAnnotationImportRequest =
  typeof StartAnnotationImportRequest.Type;

export const GetReadSetMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_6,
      ),
      sequenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      subjectId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sampleId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      status: ReadSetStatus,
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      fileType: FileType,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      sequenceInformation: optionalKey(
        optionalRestJsonMember(SequenceInformation),
      ),
      referenceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_6,
          ),
        ),
      ),
      files: optionalKey(optionalRestJsonMember(ReadSetFiles)),
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      creationType: optionalKey(optionalRestJsonMember(CreationType)),
      etag: optionalKey(optionalRestJsonMember(ETag)),
      creationJobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type GetReadSetMetadataResponseContent =
  typeof GetReadSetMetadataResponseContent.Type;

export const GetReferenceMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_6,
      ),
      referenceStoreId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(36),
        schemaPattern,
      ),
      md5: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_19,
      ),
      status: optionalKey(optionalRestJsonMember(ReferenceStatus)),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      files: optionalKey(optionalRestJsonMember(ReferenceFiles)),
      creationType: optionalKey(optionalRestJsonMember(ReferenceCreationType)),
      creationJobId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type GetReferenceMetadataResponseContent =
  typeof GetReferenceMetadataResponseContent.Type;

export const StoreOptions = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        tsvStoreOptions: TsvStoreOptions,
      }).annotate({ title: "tsvStoreOptions" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "StoreOptions" }),
);

export type StoreOptions = typeof StoreOptions.Type;

export const VersionOptions = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        tsvVersionOptions: TsvVersionOptions,
      }).annotate({ title: "tsvVersionOptions" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VersionOptions" }),
);

export type VersionOptions = typeof VersionOptions.Type;

export const CreateAnnotationStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reference: optionalKey(optionalRestJsonMember(ReferenceItem)),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      versionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      sseConfig: optionalKey(optionalRestJsonMember(SseConfig)),
      storeFormat: StoreFormat,
      storeOptions: optionalKey(optionalRestJsonMember(StoreOptions)),
    }),
);

export type CreateAnnotationStoreRequest =
  typeof CreateAnnotationStoreRequest.Type;

export const CreateAnnotationStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: optionalKey(optionalRestJsonMember(ReferenceItem)),
      storeFormat: optionalKey(optionalRestJsonMember(StoreFormat)),
      storeOptions: optionalKey(optionalRestJsonMember(StoreOptions)),
      status: StoreStatus,
      name: Schema_String,
      versionName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateAnnotationStoreResponseContent =
  typeof CreateAnnotationStoreResponseContent.Type;

export const GetAnnotationStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: ReferenceItem,
      status: StoreStatus,
      storeArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      name: Schema_String,
      description: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      sseConfig: SseConfig,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      tags: TagMap,
      storeOptions: optionalKey(optionalRestJsonMember(StoreOptions)),
      storeFormat: optionalKey(optionalRestJsonMember(StoreFormat)),
      statusMessage: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1000),
      ),
      storeSizeBytes: Schema_Number.check(Schema_isFinite()),
      numVersions: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type GetAnnotationStoreResponseContent =
  typeof GetAnnotationStoreResponseContent.Type;

export const UpdateAnnotationStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: ReferenceItem,
      status: StoreStatus,
      name: Schema_String,
      description: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      storeOptions: optionalKey(optionalRestJsonMember(StoreOptions)),
      storeFormat: optionalKey(optionalRestJsonMember(StoreFormat)),
    }),
  );

export type UpdateAnnotationStoreResponseContent =
  typeof UpdateAnnotationStoreResponseContent.Type;

export const CreateAnnotationStoreVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      versionOptions: optionalKey(optionalRestJsonMember(VersionOptions)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateAnnotationStoreVersionRequest =
  typeof CreateAnnotationStoreVersionRequest.Type;

export const CreateAnnotationStoreVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      versionName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      storeId: Schema_String.check(schemaPattern_2),
      versionOptions: optionalKey(optionalRestJsonMember(VersionOptions)),
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      status: VersionStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateAnnotationStoreVersionResponseContent =
  typeof CreateAnnotationStoreVersionResponseContent.Type;

export const GetAnnotationStoreVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storeId: Schema_String.check(schemaPattern_2),
      id: Schema_String.check(schemaPattern_2),
      status: VersionStatus,
      versionArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      description: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      tags: TagMap,
      versionOptions: optionalKey(optionalRestJsonMember(VersionOptions)),
      statusMessage: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1000),
      ),
      versionSizeBytes: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type GetAnnotationStoreVersionResponseContent =
  typeof GetAnnotationStoreVersionResponseContent.Type;
