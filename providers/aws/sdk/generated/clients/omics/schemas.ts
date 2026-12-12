// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-z]){1}([a-z0-9_]){2,254}$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-\\._]*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\p{L}||\\p{M}||\\p{Z}||\\p{S}||\\p{N}||\\p{P}]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])(\\/(.{0,1024}))?$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/?((.{1,1024})\\/)?$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/((.{1,1024}))$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[^:]*:s3:[^:]*:[^:]*:accesspoint\\/.*$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([^:\\n]*):([^:\\n]*):([^:\\n]*):([0-9]{12}):([^:\\n]*)$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/?((.{1,1024})\\/)?$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\p{N}||\\p{P}]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\p{L}||\\p{N}]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{2}.[0-9]{2}.[0-9]$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\t\\n\\r]+$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "arn:([^:\\n]*):([^:\\n]*):([^:\\n]*):([0-9]{12}):([^:\\n]*)",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/?((.{1,800})\\/)?$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/(.{1,1024})$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+\\/.+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-f]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-f]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[0-9a-f]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^sha[\\p{L}||\\p{M}||\\p{Z}||\\p{S}||\\p{N}||\\p{P}]+$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^arn:.+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-\\w+)*:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9\\/_+=.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9_]{1,255}$", "u")),
);

export const AbortMultipartReadSetUploadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type AbortMultipartReadSetUploadRequest =
  typeof AbortMultipartReadSetUploadRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    shareId: Schema_String,
  }),
);

export type AcceptShareRequest = typeof AcceptShareRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const BatchDeleteReadSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ids: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    sequenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type BatchDeleteReadSetRequest = typeof BatchDeleteReadSetRequest.Type;

export const CancelAnnotationImportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(schemaPattern_2),
    }),
);

export type CancelAnnotationImportRequest =
  typeof CancelAnnotationImportRequest.Type;

export const CancelRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
  }),
);

export type CancelRunRequest = typeof CancelRunRequest.Type;

export const CancelRunBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    batchId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
  }),
);

export type CancelRunBatchRequest = typeof CancelRunBatchRequest.Type;

export const CancelVariantImportRequest = CancelAnnotationImportRequest;

export type CancelVariantImportRequest = typeof CancelVariantImportRequest.Type;

export const CompleteMultipartReadSetUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      readSetId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type CompleteMultipartReadSetUploadResponseContent =
  typeof CompleteMultipartReadSetUploadResponseContent.Type;

export const CreateShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    principalSubscriber: Schema_String,
    shareName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type CreateShareRequest = typeof CreateShareRequest.Type;

export const DeleteAnnotationStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      force: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type DeleteAnnotationStoreRequest =
  typeof DeleteAnnotationStoreRequest.Type;

export const DeleteAnnotationStoreVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String,
      versions: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      force: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type DeleteAnnotationStoreVersionsRequest =
  typeof DeleteAnnotationStoreVersionsRequest.Type;

export const DeleteBatchRequest = CancelRunBatchRequest;

export type DeleteBatchRequest = typeof DeleteBatchRequest.Type;

export const DeleteConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
  }),
);

export type DeleteConfigurationRequest = typeof DeleteConfigurationRequest.Type;

export const DeleteReferenceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    referenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteReferenceRequest = typeof DeleteReferenceRequest.Type;

export const DeleteReferenceStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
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
    Schema_Struct({
      s3AccessPointArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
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
    Schema_Struct({
      workflowId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(18),
        schemaPattern,
      ),
      versionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
    }),
);

export type DeleteWorkflowVersionRequest =
  typeof DeleteWorkflowVersionRequest.Type;

export const GetAnnotationImportRequest = CancelAnnotationImportRequest;

export type GetAnnotationImportRequest = typeof GetAnnotationImportRequest.Type;

export const GetAnnotationStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
  }),
);

export type GetAnnotationStoreRequest = typeof GetAnnotationStoreRequest.Type;

export const GetAnnotationStoreVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
  Schema_Struct({
    payload: Schema_optionalKey(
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
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type GetReadSetActivationJobRequest =
  typeof GetReadSetActivationJobRequest.Type;

export const GetReadSetExportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sequenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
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
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    taskId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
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
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    startingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListConfigurationsRequest = typeof ListConfigurationsRequest.Type;

export const ListMultipartReadSetUploadsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type ListMultipartReadSetUploadsRequest =
  typeof ListMultipartReadSetUploadsRequest.Type;

export const ListRunCachesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    startingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListRunCachesRequest = typeof ListRunCachesRequest.Type;

export const ListRunGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    startingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListRunGroupsRequest = typeof ListRunGroupsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern_6,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutS3AccessPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3AccessPointArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    s3AccessPolicy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100000),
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
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern_6,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAnnotationStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
);

export type UpdateAnnotationStoreRequest =
  typeof UpdateAnnotationStoreRequest.Type;

export const UpdateAnnotationStoreVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String,
      versionName: Schema_String,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type UpdateAnnotationStoreVersionRequest =
  typeof UpdateAnnotationStoreVersionRequest.Type;

export const UpdateRunGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxCpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxRuns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxGpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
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
    Schema_Struct({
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
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ReadSetBatchError" }),
);

export type ReadSetBatchError = typeof ReadSetBatchError.Type;

export const ReferenceItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        referenceArn: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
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
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "CacheBehavior" }),
  ),
);

export type CacheBehavior = typeof CacheBehavior.Type;

export const RunCacheStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "RunCacheStatus" }),
  ),
);

export type RunCacheStatus = typeof RunCacheStatus.Type;

export const ETagAlgorithmFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ETagAlgorithmFamily" }),
);

export type ETagAlgorithmFamily = typeof ETagAlgorithmFamily.Type;

export const S3AccessConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessLogLocation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_23)),
    ),
  }).annotate({ identifier: "S3AccessConfig" }),
);

export type S3AccessConfig = typeof S3AccessConfig.Type;

export const SequenceStoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SequenceStoreStatus" }),
);

export type SequenceStoreStatus = typeof SequenceStoreStatus.Type;

export const SequenceStoreS3Access = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    s3AccessPointArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_13,
        ),
      ),
    ),
    accessLogLocation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_23)),
    ),
  }).annotate({ identifier: "SequenceStoreS3Access" }),
);

export type SequenceStoreS3Access = typeof SequenceStoreS3Access.Type;

export const WorkflowEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "WorkflowEngine" }),
  ),
);

export type WorkflowEngine = typeof WorkflowEngine.Type;

export const Accelerators = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "Accelerators" }),
  ),
);

export type Accelerators = typeof Accelerators.Type;

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "StorageType" }),
  ),
);

export type StorageType = typeof StorageType.Type;

export const WorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "WorkflowStatus" }),
  ),
);

export type WorkflowStatus = typeof WorkflowStatus.Type;

export const VersionDeleteError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    versionName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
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
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(21)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(21)),
    ).annotate({
      identifier: "AnnotationFieldMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AnnotationFieldMap = typeof AnnotationFieldMap.Type;

export const BatchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "BatchStatus" }),
  ),
);

export type BatchStatus = typeof BatchStatus.Type;

export const SubmissionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    successfulStartSubmissionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failedStartSubmissionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pendingStartSubmissionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    successfulCancelSubmissionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failedCancelSubmissionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    successfulDeleteSubmissionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failedDeleteSubmissionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SubmissionSummary" }),
);

export type SubmissionSummary = typeof SubmissionSummary.Type;

export const RunSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pendingRunCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    startingRunCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    runningRunCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppingRunCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    completedRunCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    deletedRunCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failedRunCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    cancelledRunCount: Schema_optionalKey(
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
  Schema_Struct({
    totalReadCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalBaseCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    generatedFrom: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    alignment: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "RunExport" }),
  ),
);

export type RunExport = typeof RunExport.Type;

export const RunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "RunStatus" }),
  ),
);

export type RunStatus = typeof RunStatus.Type;

export const WorkflowType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "WorkflowType" }),
  ),
);

export type WorkflowType = typeof WorkflowType.Type;

export const RunLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "RunLogLevel" }),
  ),
);

export type RunLogLevel = typeof RunLogLevel.Type;

export const RunResourceDigests = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "RunRetentionMode" }),
  ),
);

export type RunRetentionMode = typeof RunRetentionMode.Type;

export const RunLogLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    engineLogStream: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    runLogStream: Schema_optionalKey(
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ScratchStorageMode" }),
  ),
);

export type ScratchStorageMode = typeof ScratchStorageMode.Type;

export const ConfigurationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(190),
          schemaPattern_6,
        ),
      ),
    ),
    uuid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ConfigurationDetails" }),
);

export type ConfigurationDetails = typeof ConfigurationDetails.Type;

export const VpcConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(128),
            schemaPattern_27,
          ),
        ),
      ),
    ),
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(8),
            Schema_isMaxCodePoints(128),
            schemaPattern_28,
          ),
        ),
      ),
    ),
    vpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(128),
          schemaPattern_29,
        ),
      ),
    ),
    vpcOwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "TaskStatus" }),
  ),
);

export type TaskStatus = typeof TaskStatus.Type;

export const ImageDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    image: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    imageDigest: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_30,
        ),
      ),
    ),
    sourceImage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "WorkflowExport" }),
  ),
);

export type WorkflowExport = typeof WorkflowExport.Type;

export const WorkflowMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
    Schema_Struct({
      createdAfter: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdBefore: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "ReadSetUploadPartListFilter" }),
);

export type ReadSetUploadPartListFilter =
  typeof ReadSetUploadPartListFilter.Type;

export const ReferenceStoreFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ReferenceStoreFilter" }),
);

export type ReferenceStoreFilter = typeof ReferenceStoreFilter.Type;

export const ReferenceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    md5: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_19,
        ),
      ),
    ),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ReferenceFilter" }),
);

export type ReferenceFilter = typeof ReferenceFilter.Type;

export const RunGroupListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxCpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxRuns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    maxGpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "SubmissionStatus" }),
  ),
);

export type SubmissionStatus = typeof SubmissionStatus.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const AnnotationImportItemSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_String.check(schemaPattern_24),
  }).annotate({ identifier: "AnnotationImportItemSource" }),
);

export type AnnotationImportItemSource = typeof AnnotationImportItemSource.Type;

export const StartReadSetActivationJobSourceItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      readSetId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }).annotate({ identifier: "StartReadSetActivationJobSourceItem" }),
  );

export type StartReadSetActivationJobSourceItem =
  typeof StartReadSetActivationJobSourceItem.Type;

export const ExportReadSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    readSetId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }).annotate({ identifier: "ExportReadSet" }),
);

export type ExportReadSet = typeof ExportReadSet.Type;

export const VariantImportItemSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_String.check(schemaPattern_24),
  }).annotate({ identifier: "VariantImportItemSource" }),
);

export type VariantImportItemSource = typeof VariantImportItemSource.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(128),
            schemaPattern_27,
          ),
        ).check(Schema_isMaxLength(5)),
      ),
    ),
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(8),
            Schema_isMaxCodePoints(128),
            schemaPattern_28,
          ),
        ).check(Schema_isMaxLength(16)),
      ),
    ),
    vpcOwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const WorkflowParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    optional: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "WorkflowParameter" }),
);

export type WorkflowParameter = typeof WorkflowParameter.Type;

export const RegistryMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    upstreamRegistryUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(750),
      schemaPattern_5,
    ),
    ecrRepositoryPrefix: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
    upstreamRepositoryPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(30),
          schemaPattern_5,
        ),
      ),
    ),
    ecrAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    credentialArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_32,
        ),
      ),
    ),
  }).annotate({ identifier: "RegistryMapping" }),
);

export type RegistryMapping = typeof RegistryMapping.Type;

export const ImageMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceImage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    destinationImage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ImageMapping" }),
);

export type ImageMapping = typeof ImageMapping.Type;

export const VcfOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ignoreQualField: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ignoreFilterField: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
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
  Schema_Struct({
    source1: Schema_String.check(schemaPattern_24),
    source2: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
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
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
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
  Schema_Struct({
    sep: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(20)),
      ),
    ),
    encoding: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(20)),
      ),
    ),
    quote: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1)),
      ),
    ),
    quoteAll: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    escape: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1)),
      ),
    ),
    escapeQuotes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1)),
      ),
    ),
    header: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    lineSep: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(20)),
      ),
    ),
  }).annotate({ identifier: "ReadOptions" }),
);

export type ReadOptions = typeof ReadOptions.Type;

export const ReadSetS3Access = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
  }).annotate({ identifier: "ReadSetS3Access" }),
);

export type ReadSetS3Access = typeof ReadSetS3Access.Type;

export const SchemaValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaValueType" }),
);

export type SchemaValueType = typeof SchemaValueType.Type;

export const AcceptShareResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type AcceptShareResponseContent = typeof AcceptShareResponseContent.Type;

export const CreateShareResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    shareId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
    shareName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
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
  Schema_Struct({
    shareId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    principalSubscriber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ownerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    shareName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ShareDetails" }),
);

export type ShareDetails = typeof ShareDetails.Type;

export const BatchDeleteReadSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReadSetBatchError)),
      ),
    }),
  );

export type BatchDeleteReadSetResponseContent =
  typeof BatchDeleteReadSetResponseContent.Type;

export const CreateRunGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxCpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxRuns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    requestId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    maxGpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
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
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateRunGroupResponseContent =
  typeof CreateRunGroupResponseContent.Type;

export const GetRunGroupResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxCpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxRuns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    maxDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    maxGpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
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
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern_6,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const StartReferenceImportJobSourceItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceFile: Schema_String.check(schemaPattern_24),
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "StartReferenceImportJobSourceItem" }),
  );

export type StartReferenceImportJobSourceItem =
  typeof StartReferenceImportJobSourceItem.Type;

export const InlineSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runSettingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    outputUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    outputBucketOwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    runTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    engineSettings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "InlineSetting" }),
);

export type InlineSetting = typeof InlineSetting.Type;

export const CreateVariantStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: Schema_optionalKey(optionalRestJsonMember(ReferenceItem)),
      status: StoreStatus,
      name: Schema_String,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateVariantStoreResponseContent =
  typeof CreateVariantStoreResponseContent.Type;

export const DeleteAnnotationStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: ReferenceItem,
      status: StoreStatus,
      name: Schema_String,
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateVariantStoreResponseContent =
  typeof UpdateVariantStoreResponseContent.Type;

export const ListAnnotationStoresFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(StoreStatus)),
  }).annotate({ identifier: "ListAnnotationStoresFilter" }),
);

export type ListAnnotationStoresFilter = typeof ListAnnotationStoresFilter.Type;

export const ListVariantStoresFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(StoreStatus)),
  }).annotate({ identifier: "ListVariantStoresFilter" }),
);

export type ListVariantStoresFilter = typeof ListVariantStoresFilter.Type;

export const UpdateAnnotationStoreVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      storeId: Schema_String.check(schemaPattern_2),
      id: Schema_String.check(schemaPattern_2),
      status: VersionStatus,
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateAnnotationStoreVersionResponseContent =
  typeof UpdateAnnotationStoreVersionResponseContent.Type;

export const ListAnnotationStoreVersionsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(VersionStatus)),
    }).annotate({ identifier: "ListAnnotationStoreVersionsFilter" }),
  );

export type ListAnnotationStoreVersionsFilter =
  typeof ListAnnotationStoreVersionsFilter.Type;

export const AnnotationStoreVersionItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    storeId: Schema_String.check(schemaPattern_2),
    id: Schema_String.check(schemaPattern_2),
    status: VersionStatus,
    versionArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    versionName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    statusMessage: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    versionSizeBytes: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AnnotationStoreVersionItem" }),
);

export type AnnotationStoreVersionItem = typeof AnnotationStoreVersionItem.Type;

export const ConfigurationListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(190),
          schemaPattern_6,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ConfigurationStatus)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ConfigurationListItem" }),
);

export type ConfigurationListItem = typeof ConfigurationListItem.Type;

export const CreateMultipartReadSetUploadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sourceFileType: FileType,
      subjectId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      sampleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      generatedFrom: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      referenceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_6,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateMultipartReadSetUploadRequest =
  typeof CreateMultipartReadSetUploadRequest.Type;

export const CreateMultipartReadSetUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      sourceFileType: FileType,
      subjectId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      sampleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      generatedFrom: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      referenceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateMultipartReadSetUploadResponseContent =
  typeof CreateMultipartReadSetUploadResponseContent.Type;

export const MultipartReadSetUploadListItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      sourceFileType: FileType,
      subjectId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      sampleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      generatedFrom: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      referenceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "MultipartReadSetUploadListItem" }),
);

export type MultipartReadSetUploadListItem =
  typeof MultipartReadSetUploadListItem.Type;

export const CreateRunCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cacheBehavior: Schema_optionalKey(optionalRestJsonMember(CacheBehavior)),
    cacheS3Location: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    requestId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    cacheBucketOwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type CreateRunCacheRequest = typeof CreateRunCacheRequest.Type;

export const UpdateRunCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cacheBehavior: Schema_optionalKey(optionalRestJsonMember(CacheBehavior)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type UpdateRunCacheRequest = typeof UpdateRunCacheRequest.Type;

export const CreateRunCacheResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(RunCacheStatus)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateRunCacheResponseContent =
  typeof CreateRunCacheResponseContent.Type;

export const GetRunCacheResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    cacheBehavior: Schema_optionalKey(optionalRestJsonMember(CacheBehavior)),
    cacheBucketOwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    cacheS3Uri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(RunCacheStatus)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetRunCacheResponseContent = typeof GetRunCacheResponseContent.Type;

export const RunCacheListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    cacheBehavior: Schema_optionalKey(optionalRestJsonMember(CacheBehavior)),
    cacheS3Uri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(RunCacheStatus)),
  }).annotate({ identifier: "RunCacheListItem" }),
);

export type RunCacheListItem = typeof RunCacheListItem.Type;

export const UpdateSequenceStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    fallbackLocation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    propagatedSetLevelTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    s3AccessConfig: Schema_optionalKey(optionalRestJsonMember(S3AccessConfig)),
  }),
);

export type UpdateSequenceStoreRequest = typeof UpdateSequenceStoreRequest.Type;

export const SequenceStoreFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
    updatedAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SequenceStoreFilter" }),
);

export type SequenceStoreFilter = typeof SequenceStoreFilter.Type;

export const UpdateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
    storageCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    readmeMarkdown: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateWorkflowRequest = typeof UpdateWorkflowRequest.Type;

export const UpdateWorkflowVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(18),
        schemaPattern,
      ),
      versionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
      storageCapacity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
      readmeMarkdown: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateWorkflowVersionRequest =
  typeof UpdateWorkflowVersionRequest.Type;

export const CreateWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(WorkflowStatus)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      uuid: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
);

export type CreateWorkflowResponseContent =
  typeof CreateWorkflowResponseContent.Type;

export const CreateWorkflowVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(150),
            schemaPattern_6,
          ),
        ),
      ),
      workflowId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      versionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(WorkflowStatus)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      uuid: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
  );

export type CreateWorkflowVersionResponseContent =
  typeof CreateWorkflowVersionResponseContent.Type;

export const DeleteAnnotationStoreVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VersionDeleteError)),
      ),
    }),
  );

export type DeleteAnnotationStoreVersionsResponseContent =
  typeof DeleteAnnotationStoreVersionsResponseContent.Type;

export const AnnotationImportItemDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_String.check(schemaPattern_24),
    jobStatus: JobStatus,
  }).annotate({ identifier: "AnnotationImportItemDetail" }),
);

export type AnnotationImportItemDetail = typeof AnnotationImportItemDetail.Type;

export const VariantImportItemDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_String.check(schemaPattern_24),
    jobStatus: JobStatus,
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VariantImportItemDetail" }),
);

export type VariantImportItemDetail = typeof VariantImportItemDetail.Type;

export const ListAnnotationImportJobsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
      storeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListAnnotationImportJobsFilter" }),
);

export type ListAnnotationImportJobsFilter =
  typeof ListAnnotationImportJobsFilter.Type;

export const ListVariantImportJobsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
      storeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListVariantImportJobsFilter" }),
);

export type ListVariantImportJobsFilter =
  typeof ListVariantImportJobsFilter.Type;

export const AnnotationImportJobItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    destinationName: Schema_String,
    versionName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    status: JobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    runLeftNormalization: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    annotationFields: Schema_optionalKey(
      optionalRestJsonMember(AnnotationFieldMap),
    ),
  }).annotate({ identifier: "AnnotationImportJobItem" }),
);

export type AnnotationImportJobItem = typeof AnnotationImportJobItem.Type;

export const VariantImportJobItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    destinationName: Schema_String,
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    status: JobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    runLeftNormalization: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    annotationFields: Schema_optionalKey(
      optionalRestJsonMember(AnnotationFieldMap),
    ),
  }).annotate({ identifier: "VariantImportJobItem" }),
);

export type VariantImportJobItem = typeof VariantImportJobItem.Type;

export const ListBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxItems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    startingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(BatchStatus)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    runGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListBatchRequest = typeof ListBatchRequest.Type;

export const StartRunBatchResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(BatchStatus)),
      uuid: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type StartRunBatchResponseContent =
  typeof StartRunBatchResponseContent.Type;

export const BatchListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(BatchStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    totalRuns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    workflowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "BatchListItem" }),
);

export type BatchListItem = typeof BatchListItem.Type;

export const GetReadSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    sequenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    file: Schema_optionalKey(optionalRestJsonMember(ReadSetFile)),
    partNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  }),
);

export type GetReadSetRequest = typeof GetReadSetRequest.Type;

export const StartReadSetActivationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      status: ReadSetActivationJobStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartReadSetActivationJobResponseContent =
  typeof StartReadSetActivationJobResponseContent.Type;

export const ActivateReadSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(
      optionalRestJsonMember(ReadSetActivationJobStatus),
    ),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ActivateReadSetFilter" }),
);

export type ActivateReadSetFilter = typeof ActivateReadSetFilter.Type;

export const ActivateReadSetJobItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    sequenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    status: ReadSetActivationJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ActivateReadSetJobItem" }),
);

export type ActivateReadSetJobItem = typeof ActivateReadSetJobItem.Type;

export const StartReadSetExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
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
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ReadSetExportJobStatus)),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ExportReadSetFilter" }),
);

export type ExportReadSetFilter = typeof ExportReadSetFilter.Type;

export const ExportReadSetJobDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    sequenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    destination: Schema_String.check(schemaPattern_15),
    status: ReadSetExportJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ExportReadSetJobDetail" }),
);

export type ExportReadSetJobDetail = typeof ExportReadSetJobDetail.Type;

export const StartReadSetImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      status: ReadSetImportJobStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartReadSetImportJobResponseContent =
  typeof StartReadSetImportJobResponseContent.Type;

export const ImportReadSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ReadSetImportJobStatus)),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ImportReadSetFilter" }),
);

export type ImportReadSetFilter = typeof ImportReadSetFilter.Type;

export const ImportReadSetJobItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    sequenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    status: ReadSetImportJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ImportReadSetJobItem" }),
);

export type ImportReadSetJobItem = typeof ImportReadSetJobItem.Type;

export const ReadSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ReadSetStatus)),
    referenceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(127),
          schemaPattern_31,
        ),
      ),
    ),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    sampleId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    subjectId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    generatedFrom: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    creationType: Schema_optionalKey(optionalRestJsonMember(CreationType)),
  }).annotate({ identifier: "ReadSetFilter" }),
);

export type ReadSetFilter = typeof ReadSetFilter.Type;

export const GetReferenceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    referenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    range: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_18,
        ),
      ),
    ),
    partNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    file: Schema_optionalKey(optionalRestJsonMember(ReferenceFile)),
  }),
);

export type GetReferenceRequest = typeof GetReferenceRequest.Type;

export const StartReferenceImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      referenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      status: ReferenceImportJobStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartReferenceImportJobResponseContent =
  typeof StartReferenceImportJobResponseContent.Type;

export const ImportReferenceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(
      optionalRestJsonMember(ReferenceImportJobStatus),
    ),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ImportReferenceFilter" }),
);

export type ImportReferenceFilter = typeof ImportReferenceFilter.Type;

export const ImportReferenceJobItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    referenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    status: ReferenceImportJobStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ImportReferenceJobItem" }),
);

export type ImportReferenceJobItem = typeof ImportReferenceJobItem.Type;

export const ReferenceListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_6,
    ),
    referenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    md5: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_19,
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ReferenceStatus)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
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
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    export: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RunExport).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(32),
        ),
      ),
    ),
  }),
);

export type GetRunRequest = typeof GetRunRequest.Type;

export const ListRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    batchId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    startingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(RunStatus)),
  }),
);

export type ListRunsRequest = typeof ListRunsRequest.Type;

export const RunListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(RunStatus)),
    workflowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    batchId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    storageCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stopTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
    workflowVersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    workflowName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "RunListItem" }),
);

export type RunListItem = typeof RunListItem.Type;

export const ListWorkflowVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(18),
        schemaPattern,
      ),
      type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
      workflowOwnerId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      startingToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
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
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    startingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListWorkflowsRequest = typeof ListWorkflowsRequest.Type;

export const DefaultRunSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    workflowType: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    cacheId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    cacheBehavior: Schema_optionalKey(optionalRestJsonMember(CacheBehavior)),
    runGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    storageCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    outputUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    logLevel: Schema_optionalKey(optionalRestJsonMember(RunLogLevel)),
    runTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    retentionMode: Schema_optionalKey(optionalRestJsonMember(RunRetentionMode)),
    storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
    workflowOwnerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    outputBucketOwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    workflowVersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    networkingMode: Schema_optionalKey(optionalRestJsonMember(NetworkingMode)),
    configurationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    sessionPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_21,
        ),
      ),
    ),
    engineSettings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    scratchStorageMode: Schema_optionalKey(
      optionalRestJsonMember(ScratchStorageMode),
    ),
  }).annotate({ identifier: "DefaultRunSetting" }),
);

export type DefaultRunSetting = typeof DefaultRunSetting.Type;

export const StartRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(RunStatus)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    uuid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runOutputUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationDetails),
    ),
    networkingMode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type StartRunResponseContent = typeof StartRunResponseContent.Type;

export const RunConfigurationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfigResponse)),
  }).annotate({ identifier: "RunConfigurationsResponse" }),
);

export type RunConfigurationsResponse = typeof RunConfigurationsResponse.Type;

export const GetRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    cacheId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    cacheBehavior: Schema_optionalKey(optionalRestJsonMember(CacheBehavior)),
    engineVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(RunStatus)),
    workflowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    workflowType: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    runId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    batchId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    definition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    digest: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    storageCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    outputUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    logLevel: Schema_optionalKey(optionalRestJsonMember(RunLogLevel)),
    resourceDigests: Schema_optionalKey(
      optionalRestJsonMember(RunResourceDigests),
    ),
    startedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stopTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    accelerators: Schema_optionalKey(optionalRestJsonMember(Accelerators)),
    retentionMode: Schema_optionalKey(optionalRestJsonMember(RunRetentionMode)),
    failureReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    logLocation: Schema_optionalKey(optionalRestJsonMember(RunLogLocation)),
    uuid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runOutputUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
    workflowOwnerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    workflowVersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    workflowUuid: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    networkingMode: Schema_optionalKey(optionalRestJsonMember(NetworkingMode)),
    scratchStorageMode: Schema_optionalKey(
      optionalRestJsonMember(ScratchStorageMode),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationDetails),
    ),
    vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfigResponse)),
    engineSettings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    sessionPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_21,
        ),
      ),
    ),
    outputUriPrefixMode: Schema_optionalKey(
      optionalRestJsonMember(RunOutputUriPrefixMode),
    ),
  }),
);

export type GetRunResponseContent = typeof GetRunResponseContent.Type;

export const StartRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    workflowType: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    runId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    cacheId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    cacheBehavior: Schema_optionalKey(optionalRestJsonMember(CacheBehavior)),
    runGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    storageCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    outputUri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(750),
      schemaPattern_5,
    ),
    logLevel: Schema_optionalKey(optionalRestJsonMember(RunLogLevel)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    requestId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    retentionMode: Schema_optionalKey(optionalRestJsonMember(RunRetentionMode)),
    storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
    workflowOwnerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    workflowVersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    networkingMode: Schema_optionalKey(optionalRestJsonMember(NetworkingMode)),
    scratchStorageMode: Schema_optionalKey(
      optionalRestJsonMember(ScratchStorageMode),
    ),
    configurationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    sessionPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_21,
        ),
      ),
    ),
    engineSettings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    outputUriPrefixMode: Schema_optionalKey(
      optionalRestJsonMember(RunOutputUriPrefixMode),
    ),
  }),
);

export type StartRunRequest = typeof StartRunRequest.Type;

export const ListRunTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    status: Schema_optionalKey(optionalRestJsonMember(TaskStatus)),
    startingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListRunTasksRequest = typeof ListRunTasksRequest.Type;

export const TaskListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(TaskStatus)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    cpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    cacheHit: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    cacheS3Uri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    memory: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stopTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    gpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    instanceType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    uuid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "TaskListItem" }),
);

export type TaskListItem = typeof TaskListItem.Type;

export const GetRunTaskResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(TaskStatus)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    cpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    cacheHit: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    cacheS3Uri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    memory: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stopTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    logStream: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    gpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    instanceType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    failureReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    imageDetails: Schema_optionalKey(optionalRestJsonMember(ImageDetails)),
    uuid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type GetRunTaskResponseContent = typeof GetRunTaskResponseContent.Type;

export const GetS3AccessPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3AccessPointArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_13,
          ),
        ),
      ),
      storeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      storeType: Schema_optionalKey(optionalRestJsonMember(StoreType)),
      updateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      s3AccessPolicy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100000),
      ),
    }),
  );

export type GetS3AccessPolicyResponseContent =
  typeof GetS3AccessPolicyResponseContent.Type;

export const PutS3AccessPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3AccessPointArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_13,
          ),
        ),
      ),
      storeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      storeType: Schema_optionalKey(optionalRestJsonMember(StoreType)),
    }),
  );

export type PutS3AccessPolicyResponseContent =
  typeof PutS3AccessPolicyResponseContent.Type;

export const GetWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    export: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkflowExport).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(32),
        ),
      ),
    ),
    workflowOwnerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }),
);

export type GetWorkflowRequest = typeof GetWorkflowRequest.Type;

export const GetWorkflowVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    versionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    export: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkflowExport).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(32),
        ),
      ),
    ),
    workflowOwnerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }),
);

export type GetWorkflowVersionRequest = typeof GetWorkflowVersionRequest.Type;

export const WorkflowVersionListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(150),
          schemaPattern_6,
        ),
      ),
    ),
    workflowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    versionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(WorkflowStatus)),
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    digest: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(WorkflowMetadata)),
  }).annotate({ identifier: "WorkflowVersionListItem" }),
);

export type WorkflowVersionListItem = typeof WorkflowVersionListItem.Type;

export const WorkflowListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(WorkflowStatus)),
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    digest: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(WorkflowMetadata)),
  }).annotate({ identifier: "WorkflowListItem" }),
);

export type WorkflowListItem = typeof WorkflowListItem.Type;

export const UploadReadSetPartRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sequenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    uploadId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    partSource: ReadSetPartSource,
    partNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    payload: AwsUploadBody,
  }),
);

export type UploadReadSetPartRequest = typeof UploadReadSetPartRequest.Type;

export const CompleteReadSetUploadPartListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      partNumber: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      partSource: ReadSetPartSource,
      checksum: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
    }).annotate({ identifier: "CompleteReadSetUploadPartListItem" }),
  );

export type CompleteReadSetUploadPartListItem =
  typeof CompleteReadSetUploadPartListItem.Type;

export const ReadSetUploadPartListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    partNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    partSize: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(5368709120).annotate({
        expected: "a value less than or equal to 5368709120",
      }),
    ),
    partSource: ReadSetPartSource,
    checksum: Schema_String,
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ReadSetUploadPartListItem" }),
);

export type ReadSetUploadPartListItem = typeof ReadSetUploadPartListItem.Type;

export const ListReadSetUploadPartsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      partSource: ReadSetPartSource,
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      filter: Schema_optionalKey(
        optionalRestJsonMember(ReadSetUploadPartListFilter),
      ),
    }),
);

export type ListReadSetUploadPartsRequest =
  typeof ListReadSetUploadPartsRequest.Type;

export const ListReferenceStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
          schemaPattern_5,
        ),
      ),
    ),
    filter: Schema_optionalKey(optionalRestJsonMember(ReferenceStoreFilter)),
  }),
);

export type ListReferenceStoresRequest = typeof ListReferenceStoresRequest.Type;

export const ListReferencesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    referenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
          schemaPattern_5,
        ),
      ),
    ),
    filter: Schema_optionalKey(optionalRestJsonMember(ReferenceFilter)),
  }),
);

export type ListReferencesRequest = typeof ListReferencesRequest.Type;

export const ListRunGroupsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RunGroupListItem)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListRunGroupsResponseContent =
  typeof ListRunGroupsResponseContent.Type;

export const ListRunsInBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    batchId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(18),
      schemaPattern,
    ),
    maxItems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    startingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    submissionStatus: Schema_optionalKey(
      optionalRestJsonMember(SubmissionStatus),
    ),
    runSettingId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    runId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRunsInBatchRequest = typeof ListRunsInBatchRequest.Type;

export const RunBatchListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runSettingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    runInternalUuid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    runArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    submissionStatus: Schema_optionalKey(
      optionalRestJsonMember(SubmissionStatus),
    ),
    submissionFailureReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    submissionFailureMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }).annotate({ identifier: "RunBatchListItem" }),
);

export type RunBatchListItem = typeof RunBatchListItem.Type;

export const StartReadSetActivationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sources: Schema_Array(StartReadSetActivationJobSourceItem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }),
  );

export type StartReadSetActivationJobRequest =
  typeof StartReadSetActivationJobRequest.Type;

export const StartReadSetExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      destination: Schema_String.check(schemaPattern_15),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sources: Schema_Array(ExportReadSet).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
);

export type StartReadSetExportJobRequest =
  typeof StartReadSetExportJobRequest.Type;

export const StartVariantImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    destinationName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    items: Schema_Array(VariantImportItemSource).check(Schema_isMinLength(1)),
    runLeftNormalization: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    annotationFields: Schema_optionalKey(
      optionalRestJsonMember(AnnotationFieldMap),
    ),
  }),
);

export type StartVariantImportRequest = typeof StartVariantImportRequest.Type;

export const SseConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: EncryptionType,
    keyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "SseConfig" }),
);

export type SseConfig = typeof SseConfig.Type;

export const RunConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfig)),
  }).annotate({ identifier: "RunConfigurations" }),
);

export type RunConfigurations = typeof RunConfigurations.Type;

export const WorkflowParameterTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, WorkflowParameter).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(2000).annotate({
      expected: "a value with at most 2000 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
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
  Schema_Struct({
    registryMappings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RegistryMapping)),
    ),
    imageMappings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ImageMapping)),
    ),
  }).annotate({ identifier: "ContainerRegistryMap" }),
);

export type ContainerRegistryMap = typeof ContainerRegistryMap.Type;

export const ActivateReadSetSourceItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    readSetId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    status: ReadSetActivationJobItemStatus,
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ActivateReadSetSourceItem" }),
);

export type ActivateReadSetSourceItem = typeof ActivateReadSetSourceItem.Type;

export const ExportReadSetDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    status: ReadSetExportJobItemStatus,
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ExportReadSetDetail" }),
);

export type ExportReadSetDetail = typeof ExportReadSetDetail.Type;

export const StartReadSetImportJobSourceItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceFiles: SourceFiles,
      sourceFileType: FileType,
      subjectId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      sampleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      generatedFrom: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      referenceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_6,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "StartReadSetImportJobSourceItem" }),
);

export type StartReadSetImportJobSourceItem =
  typeof StartReadSetImportJobSourceItem.Type;

export const ImportReadSetSourceItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceFiles: SourceFiles,
    sourceFileType: FileType,
    status: ReadSetImportJobItemStatus,
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    subjectId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_5,
    ),
    sampleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_5,
    ),
    generatedFrom: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    referenceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_6,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    readSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ImportReadSetSourceItem" }),
);

export type ImportReadSetSourceItem = typeof ImportReadSetSourceItem.Type;

export const ETag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    algorithm: Schema_optionalKey(optionalRestJsonMember(ETagAlgorithm)),
    source1: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    source2: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ETag" }),
);

export type ETag = typeof ETag.Type;

export const ImportReferenceSourceItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceFile: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    status: ReferenceImportJobItemStatus,
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    referenceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ImportReferenceSourceItem" }),
);

export type ImportReferenceSourceItem = typeof ImportReferenceSourceItem.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ShareStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ShareResourceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const SourceReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: SourceReferenceType,
    value: Schema_String,
  }).annotate({ identifier: "SourceReference" }),
);

export type SourceReference = typeof SourceReference.Type;

export const TsvOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    readOptions: Schema_optionalKey(optionalRestJsonMember(ReadOptions)),
  }).annotate({ identifier: "TsvOptions" }),
);

export type TsvOptions = typeof TsvOptions.Type;

export const FileInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalParts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    partSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5368709120).annotate({
            expected: "a value less than or equal to 5368709120",
          }),
        ),
      ),
    ),
    contentLength: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5497558138880).annotate({
            expected: "a value less than or equal to 5497558138880",
          }),
        ),
      ),
    ),
    s3Access: Schema_optionalKey(optionalRestJsonMember(ReadSetS3Access)),
  }).annotate({ identifier: "FileInformation" }),
);

export type FileInformation = typeof FileInformation.Type;

export const SchemaItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SchemaValueType).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_33)).annotate({
      identifier: "SchemaItem",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SchemaItem = typeof SchemaItem.Type;

export const GetShareResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    share: Schema_optionalKey(optionalRestJsonMember(ShareDetails)),
  }),
);

export type GetShareResponseContent = typeof GetShareResponseContent.Type;

export const ListSharesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    shares: Schema_Array(ShareDetails),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSharesResponseContent = typeof ListSharesResponseContent.Type;

export const StartReferenceImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      referenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sources: Schema_Array(StartReferenceImportJobSourceItem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
);

export type StartReferenceImportJobRequest =
  typeof StartReferenceImportJobRequest.Type;

export const BatchRunSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        inlineSettings: Schema_Array(InlineSetting).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      }).annotate({ title: "inlineSettings" }),
      Schema_Struct({
        s3UriSettings: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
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
    Schema_Struct({
      ids: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(50),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      filter: Schema_optionalKey(
        optionalRestJsonMember(ListAnnotationStoresFilter),
      ),
    }),
);

export type ListAnnotationStoresRequest =
  typeof ListAnnotationStoresRequest.Type;

export const ListVariantStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    ids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10000),
        ),
      ),
    ),
    filter: Schema_optionalKey(optionalRestJsonMember(ListVariantStoresFilter)),
  }),
);

export type ListVariantStoresRequest = typeof ListVariantStoresRequest.Type;

export const ListAnnotationStoreVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String,
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      filter: Schema_optionalKey(
        optionalRestJsonMember(ListAnnotationStoreVersionsFilter),
      ),
    }),
  );

export type ListAnnotationStoreVersionsRequest =
  typeof ListAnnotationStoreVersionsRequest.Type;

export const ListAnnotationStoreVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      annotationStoreVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnnotationStoreVersionItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnnotationStoreVersionsResponseContent =
  typeof ListAnnotationStoreVersionsResponseContent.Type;

export const ListConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationListItem)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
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
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      uploads: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MultipartReadSetUploadListItem)),
      ),
    }),
  );

export type ListMultipartReadSetUploadsResponseContent =
  typeof ListMultipartReadSetUploadsResponseContent.Type;

export const ListRunCachesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RunCacheListItem)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListRunCachesResponseContent =
  typeof ListRunCachesResponseContent.Type;

export const ListSequenceStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
          schemaPattern_5,
        ),
      ),
    ),
    filter: Schema_optionalKey(optionalRestJsonMember(SequenceStoreFilter)),
  }),
);

export type ListSequenceStoresRequest = typeof ListSequenceStoresRequest.Type;

export const GetVariantImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      destinationName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      status: JobStatus,
      statusMessage: Schema_String,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      items: Schema_Array(VariantImportItemDetail).check(Schema_isMinLength(1)),
      runLeftNormalization: Schema_Boolean.annotate({ default: false }),
      annotationFields: Schema_optionalKey(
        optionalRestJsonMember(AnnotationFieldMap),
      ),
    }),
  );

export type GetVariantImportJobResponseContent =
  typeof GetVariantImportJobResponseContent.Type;

export const ListAnnotationImportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      ids: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(50),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      filter: Schema_optionalKey(
        optionalRestJsonMember(ListAnnotationImportJobsFilter),
      ),
    }),
);

export type ListAnnotationImportJobsRequest =
  typeof ListAnnotationImportJobsRequest.Type;

export const ListVariantImportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      ids: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(50),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      filter: Schema_optionalKey(
        optionalRestJsonMember(ListVariantImportJobsFilter),
      ),
    }),
);

export type ListVariantImportJobsRequest =
  typeof ListVariantImportJobsRequest.Type;

export const ListAnnotationImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      annotationImportJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnnotationImportJobItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnnotationImportJobsResponseContent =
  typeof ListAnnotationImportJobsResponseContent.Type;

export const ListVariantImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      variantImportJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VariantImportJobItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVariantImportJobsResponseContent =
  typeof ListVariantImportJobsResponseContent.Type;

export const ListBatchResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BatchListItem)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListBatchResponseContent = typeof ListBatchResponseContent.Type;

export const ListReadSetActivationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      filter: Schema_optionalKey(optionalRestJsonMember(ActivateReadSetFilter)),
    }),
  );

export type ListReadSetActivationJobsRequest =
  typeof ListReadSetActivationJobsRequest.Type;

export const ListReadSetActivationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      activationJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActivateReadSetJobItem)),
      ),
    }),
  );

export type ListReadSetActivationJobsResponseContent =
  typeof ListReadSetActivationJobsResponseContent.Type;

export const ListReadSetExportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      filter: Schema_optionalKey(optionalRestJsonMember(ExportReadSetFilter)),
    }),
);

export type ListReadSetExportJobsRequest =
  typeof ListReadSetExportJobsRequest.Type;

export const ListReadSetExportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      exportJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExportReadSetJobDetail)),
      ),
    }),
  );

export type ListReadSetExportJobsResponseContent =
  typeof ListReadSetExportJobsResponseContent.Type;

export const ListReadSetImportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      filter: Schema_optionalKey(optionalRestJsonMember(ImportReadSetFilter)),
    }),
);

export type ListReadSetImportJobsRequest =
  typeof ListReadSetImportJobsRequest.Type;

export const ListReadSetImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      importJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImportReadSetJobItem)),
      ),
    }),
  );

export type ListReadSetImportJobsResponseContent =
  typeof ListReadSetImportJobsResponseContent.Type;

export const ListReadSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sequenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
          schemaPattern_5,
        ),
      ),
    ),
    filter: Schema_optionalKey(optionalRestJsonMember(ReadSetFilter)),
  }),
);

export type ListReadSetsRequest = typeof ListReadSetsRequest.Type;

export const ListReferenceImportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      referenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      filter: Schema_optionalKey(optionalRestJsonMember(ImportReferenceFilter)),
    }),
);

export type ListReferenceImportJobsRequest =
  typeof ListReferenceImportJobsRequest.Type;

export const ListReferenceImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      importJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImportReferenceJobItem)),
      ),
    }),
  );

export type ListReferenceImportJobsResponseContent =
  typeof ListReferenceImportJobsResponseContent.Type;

export const ListReferencesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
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
  Schema_Struct({
    items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RunListItem)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListRunsResponseContent = typeof ListRunsResponseContent.Type;

export const GetBatchResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    uuid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(BatchStatus)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    totalRuns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    defaultRunSetting: Schema_optionalKey(
      optionalRestJsonMember(DefaultRunSetting),
    ),
    submissionSummary: Schema_optionalKey(
      optionalRestJsonMember(SubmissionSummary),
    ),
    runSummary: Schema_optionalKey(optionalRestJsonMember(RunSummary)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    submittedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    processedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    failedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetBatchResponseContent = typeof GetBatchResponseContent.Type;

export const CreateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(190),
            schemaPattern_6,
          ),
        ),
      ),
      uuid: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      runConfigurations: Schema_optionalKey(
        optionalRestJsonMember(RunConfigurationsResponse),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(ConfigurationStatus)),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TaskListItem)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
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
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowVersionListItem)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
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
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowListItem)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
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
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      uploadId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      parts: Schema_Array(CompleteReadSetUploadPartListItem),
    }),
  );

export type CompleteMultipartReadSetUploadRequest =
  typeof CompleteMultipartReadSetUploadRequest.Type;

export const ListReadSetUploadPartsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_5,
          ),
        ),
      ),
      parts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReadSetUploadPartListItem)),
      ),
    }),
  );

export type ListReadSetUploadPartsResponseContent =
  typeof ListReadSetUploadPartsResponseContent.Type;

export const ListRunsInBatchResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      runs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RunBatchListItem)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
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
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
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
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateReferenceStoreResponseContent =
  typeof CreateReferenceStoreResponseContent.Type;

export const CreateSequenceStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    fallbackLocation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    eTagAlgorithmFamily: Schema_optionalKey(
      optionalRestJsonMember(ETagAlgorithmFamily),
    ),
    propagatedSetLevelTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    s3AccessConfig: Schema_optionalKey(optionalRestJsonMember(S3AccessConfig)),
  }),
);

export type CreateSequenceStoreRequest = typeof CreateSequenceStoreRequest.Type;

export const CreateSequenceStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      fallbackLocation: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      eTagAlgorithmFamily: Schema_optionalKey(
        optionalRestJsonMember(ETagAlgorithmFamily),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      propagatedSetLevelTags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
      s3Access: Schema_optionalKey(
        optionalRestJsonMember(SequenceStoreS3Access),
      ),
    }),
  );

export type CreateSequenceStoreResponseContent =
  typeof CreateSequenceStoreResponseContent.Type;

export const CreateVariantStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reference: ReferenceItem,
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
  }),
);

export type CreateVariantStoreRequest = typeof CreateVariantStoreRequest.Type;

export const GetReferenceStoreResponseContent =
  CreateReferenceStoreResponseContent;

export type GetReferenceStoreResponseContent =
  typeof GetReferenceStoreResponseContent.Type;

export const GetSequenceStoreResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      fallbackLocation: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      s3Access: Schema_optionalKey(
        optionalRestJsonMember(SequenceStoreS3Access),
      ),
      eTagAlgorithmFamily: Schema_optionalKey(
        optionalRestJsonMember(ETagAlgorithmFamily),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      propagatedSetLevelTags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
      updateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetSequenceStoreResponseContent =
  typeof GetSequenceStoreResponseContent.Type;

export const GetVariantStoreResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: ReferenceItem,
      status: StoreStatus,
      storeArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      name: Schema_String,
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      sseConfig: SseConfig,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      tags: TagMap,
      statusMessage: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      storeSizeBytes: Schema_Number.check(Schema_isFinite()),
    }),
);

export type GetVariantStoreResponseContent =
  typeof GetVariantStoreResponseContent.Type;

export const UpdateSequenceStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_6,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      propagatedSetLevelTags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      fallbackLocation: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      s3Access: Schema_optionalKey(
        optionalRestJsonMember(SequenceStoreS3Access),
      ),
      eTagAlgorithmFamily: Schema_optionalKey(
        optionalRestJsonMember(ETagAlgorithmFamily),
      ),
    }),
  );

export type UpdateSequenceStoreResponseContent =
  typeof UpdateSequenceStoreResponseContent.Type;

export const AnnotationStoreItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_2),
    reference: ReferenceItem,
    status: StoreStatus,
    storeArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    name: Schema_String,
    storeFormat: StoreFormat,
    description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    sseConfig: SseConfig,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    statusMessage: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    storeSizeBytes: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AnnotationStoreItem" }),
);

export type AnnotationStoreItem = typeof AnnotationStoreItem.Type;

export const ReferenceStoreDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_6,
    ),
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
    creationTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ReferenceStoreDetail" }),
);

export type ReferenceStoreDetail = typeof ReferenceStoreDetail.Type;

export const SequenceStoreDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_6,
    ),
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    fallbackLocation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    eTagAlgorithmFamily: Schema_optionalKey(
      optionalRestJsonMember(ETagAlgorithmFamily),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SequenceStoreStatus)),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    updateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SequenceStoreDetail" }),
);

export type SequenceStoreDetail = typeof SequenceStoreDetail.Type;

export const VariantStoreItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_2),
    reference: ReferenceItem,
    status: StoreStatus,
    storeArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    name: Schema_String,
    description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
    sseConfig: SseConfig,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    updateTime: Schema_String.annotate({ format: "date-time" }),
    statusMessage: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    storeSizeBytes: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "VariantStoreItem" }),
);

export type VariantStoreItem = typeof VariantStoreItem.Type;

export const CreateConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    runConfigurations: RunConfigurations,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    requestId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
  }),
);

export type CreateConfigurationRequest = typeof CreateConfigurationRequest.Type;

export const WorkflowProfileParameterTemplates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, WorkflowParameterTemplate).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "WorkflowProfileParameterTemplates",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type WorkflowProfileParameterTemplates =
  typeof WorkflowProfileParameterTemplates.Type;

export const GetReadSetActivationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      status: ReadSetActivationJobStatus,
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActivateReadSetSourceItem)),
      ),
    }),
  );

export type GetReadSetActivationJobResponseContent =
  typeof GetReadSetActivationJobResponseContent.Type;

export const GetReadSetExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      destination: Schema_String.check(schemaPattern_15),
      status: ReadSetExportJobStatus,
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      readSets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExportReadSetDetail)),
      ),
    }),
  );

export type GetReadSetExportJobResponseContent =
  typeof GetReadSetExportJobResponseContent.Type;

export const StartReadSetImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sources: Schema_Array(StartReadSetImportJobSourceItem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
);

export type StartReadSetImportJobRequest =
  typeof StartReadSetImportJobRequest.Type;

export const GetReadSetImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      status: ReadSetImportJobStatus,
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sources: Schema_Array(ImportReadSetSourceItem),
    }),
  );

export type GetReadSetImportJobResponseContent =
  typeof GetReadSetImportJobResponseContent.Type;

export const ReadSetListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_6,
    ),
    sequenceStoreId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    subjectId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    sampleId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    status: ReadSetStatus,
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    referenceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_6,
        ),
      ),
    ),
    fileType: FileType,
    sequenceInformation: Schema_optionalKey(
      optionalRestJsonMember(SequenceInformation),
    ),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    creationType: Schema_optionalKey(optionalRestJsonMember(CreationType)),
    etag: Schema_optionalKey(optionalRestJsonMember(ETag)),
  }).annotate({ identifier: "ReadSetListItem" }),
);

export type ReadSetListItem = typeof ReadSetListItem.Type;

export const GetReferenceImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      referenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      status: ReferenceImportJobStatus,
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sources: Schema_Array(ImportReferenceSourceItem),
    }),
  );

export type GetReferenceImportJobResponseContent =
  typeof GetReferenceImportJobResponseContent.Type;

export const ListSharesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceOwner: ResourceOwner,
    filter: Schema_optionalKey(optionalRestJsonMember(Filter)),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListSharesRequest = typeof ListSharesRequest.Type;

export const DefinitionRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectionArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_25,
    ),
    fullRepositoryId: Schema_String.check(schemaPattern_26),
    sourceReference: Schema_optionalKey(
      optionalRestJsonMember(SourceReference),
    ),
    excludeFilePatterns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DefinitionRepository" }),
);

export type DefinitionRepository = typeof DefinitionRepository.Type;

export const DefinitionRepositoryDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ),
      ),
      fullRepositoryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
      ),
      sourceReference: Schema_optionalKey(
        optionalRestJsonMember(SourceReference),
      ),
      providerType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      providerEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "DefinitionRepositoryDetails" }),
);

export type DefinitionRepositoryDetails =
  typeof DefinitionRepositoryDetails.Type;

export const FormatOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        tsvOptions: TsvOptions,
      }).annotate({ title: "tsvOptions" }),
      Schema_Struct({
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
  Schema_Struct({
    source1: Schema_optionalKey(optionalRestJsonMember(FileInformation)),
    source2: Schema_optionalKey(optionalRestJsonMember(FileInformation)),
    index: Schema_optionalKey(optionalRestJsonMember(FileInformation)),
  }).annotate({ identifier: "ReadSetFiles" }),
);

export type ReadSetFiles = typeof ReadSetFiles.Type;

export const ReferenceFiles = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(optionalRestJsonMember(FileInformation)),
    index: Schema_optionalKey(optionalRestJsonMember(FileInformation)),
  }).annotate({ identifier: "ReferenceFiles" }),
);

export type ReferenceFiles = typeof ReferenceFiles.Type;

export const TsvStoreOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    annotationType: Schema_optionalKey(optionalRestJsonMember(AnnotationType)),
    formatToHeader: Schema_optionalKey(optionalRestJsonMember(FormatToHeader)),
    schema: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SchemaItem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5000),
        ),
      ),
    ),
  }).annotate({ identifier: "TsvStoreOptions" }),
);

export type TsvStoreOptions = typeof TsvStoreOptions.Type;

export const TsvVersionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    annotationType: Schema_optionalKey(optionalRestJsonMember(AnnotationType)),
    formatToHeader: Schema_optionalKey(optionalRestJsonMember(FormatToHeader)),
    schema: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SchemaItem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5000),
        ),
      ),
    ),
  }).annotate({ identifier: "TsvVersionOptions" }),
);

export type TsvVersionOptions = typeof TsvVersionOptions.Type;

export const StartRunBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    batchName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    requestId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    defaultRunSetting: DefaultRunSetting,
    batchRunSettings: BatchRunSettings,
  }),
);

export type StartRunBatchRequest = typeof StartRunBatchRequest.Type;

export const ListAnnotationStoresResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      annotationStores: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AnnotationStoreItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnnotationStoresResponseContent =
  typeof ListAnnotationStoresResponseContent.Type;

export const ListReferenceStoresResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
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
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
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
    Schema_Struct({
      variantStores: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VariantStoreItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVariantStoresResponseContent =
  typeof ListVariantStoresResponseContent.Type;

export const ListReadSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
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
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    engine: Schema_optionalKey(optionalRestJsonMember(WorkflowEngine)),
    definitionZip: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    definitionUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    main: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    parameterTemplate: Schema_optionalKey(
      optionalRestJsonMember(WorkflowParameterTemplate),
    ),
    storageCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    requestId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    accelerators: Schema_optionalKey(optionalRestJsonMember(Accelerators)),
    storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
    containerRegistryMap: Schema_optionalKey(
      optionalRestJsonMember(ContainerRegistryMap),
    ),
    containerRegistryMapUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(750),
          schemaPattern_5,
        ),
      ),
    ),
    readmeMarkdown: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    parameterTemplatePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    readmePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    definitionRepository: Schema_optionalKey(
      optionalRestJsonMember(DefinitionRepository),
    ),
    workflowBucketOwnerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    readmeUri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }),
);

export type CreateWorkflowRequest = typeof CreateWorkflowRequest.Type;

export const CreateWorkflowVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(18),
        schemaPattern,
      ),
      versionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      definitionZip: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      definitionUri: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      accelerators: Schema_optionalKey(optionalRestJsonMember(Accelerators)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      engine: Schema_optionalKey(optionalRestJsonMember(WorkflowEngine)),
      main: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      parameterTemplate: Schema_optionalKey(
        optionalRestJsonMember(WorkflowParameterTemplate),
      ),
      requestId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
      storageCapacity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      workflowBucketOwnerId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      containerRegistryMap: Schema_optionalKey(
        optionalRestJsonMember(ContainerRegistryMap),
      ),
      containerRegistryMapUri: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(750),
            schemaPattern_5,
          ),
        ),
      ),
      readmeMarkdown: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      parameterTemplatePath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      readmePath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      definitionRepository: Schema_optionalKey(
        optionalRestJsonMember(DefinitionRepository),
      ),
      readmeUri: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
);

export type CreateWorkflowVersionRequest =
  typeof CreateWorkflowVersionRequest.Type;

export const GetWorkflowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(18),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(WorkflowStatus)),
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    engine: Schema_optionalKey(optionalRestJsonMember(WorkflowEngine)),
    definition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    main: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    digest: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    parameterTemplate: Schema_optionalKey(
      optionalRestJsonMember(WorkflowParameterTemplate),
    ),
    storageCapacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    metadata: Schema_optionalKey(optionalRestJsonMember(WorkflowMetadata)),
    accelerators: Schema_optionalKey(optionalRestJsonMember(Accelerators)),
    storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
    uuid: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    containerRegistryMap: Schema_optionalKey(
      optionalRestJsonMember(ContainerRegistryMap),
    ),
    readme: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    definitionRepositoryDetails: Schema_optionalKey(
      optionalRestJsonMember(DefinitionRepositoryDetails),
    ),
    readmePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    profiles: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    profileParameterTemplates: Schema_optionalKey(
      optionalRestJsonMember(WorkflowProfileParameterTemplates),
    ),
  }),
);

export type GetWorkflowResponseContent = typeof GetWorkflowResponseContent.Type;

export const GetWorkflowVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(150),
            schemaPattern_6,
          ),
        ),
      ),
      workflowId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(18),
            schemaPattern,
          ),
        ),
      ),
      versionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      accelerators: Schema_optionalKey(optionalRestJsonMember(Accelerators)),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      definition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      digest: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      engine: Schema_optionalKey(optionalRestJsonMember(WorkflowEngine)),
      main: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      metadata: Schema_optionalKey(optionalRestJsonMember(WorkflowMetadata)),
      parameterTemplate: Schema_optionalKey(
        optionalRestJsonMember(WorkflowParameterTemplate),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(WorkflowStatus)),
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      storageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
      storageCapacity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      uuid: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      workflowBucketOwnerId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      containerRegistryMap: Schema_optionalKey(
        optionalRestJsonMember(ContainerRegistryMap),
      ),
      readme: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      definitionRepositoryDetails: Schema_optionalKey(
        optionalRestJsonMember(DefinitionRepositoryDetails),
      ),
      readmePath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      profiles: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      profileParameterTemplates: Schema_optionalKey(
        optionalRestJsonMember(WorkflowProfileParameterTemplates),
      ),
    }),
  );

export type GetWorkflowVersionResponseContent =
  typeof GetWorkflowVersionResponseContent.Type;

export const GetAnnotationImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      destinationName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      status: JobStatus,
      statusMessage: Schema_String,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      completionTime: Schema_String.annotate({ format: "date-time" }),
      items: Schema_Array(AnnotationImportItemDetail).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      runLeftNormalization: Schema_Boolean.annotate({ default: false }),
      formatOptions: FormatOptions,
      annotationFields: Schema_optionalKey(
        optionalRestJsonMember(AnnotationFieldMap),
      ),
    }),
  );

export type GetAnnotationImportJobResponseContent =
  typeof GetAnnotationImportJobResponseContent.Type;

export const StartAnnotationImportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      destinationName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      items: Schema_Array(AnnotationImportItemSource).check(
        Schema_isMinLength(1),
      ),
      versionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      formatOptions: Schema_optionalKey(optionalRestJsonMember(FormatOptions)),
      runLeftNormalization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      annotationFields: Schema_optionalKey(
        optionalRestJsonMember(AnnotationFieldMap),
      ),
    }),
);

export type StartAnnotationImportRequest =
  typeof StartAnnotationImportRequest.Type;

export const GetReadSetMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_6,
      ),
      sequenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      subjectId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      sampleId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      status: ReadSetStatus,
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      fileType: FileType,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      sequenceInformation: Schema_optionalKey(
        optionalRestJsonMember(SequenceInformation),
      ),
      referenceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_6,
          ),
        ),
      ),
      files: Schema_optionalKey(optionalRestJsonMember(ReadSetFiles)),
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      creationType: Schema_optionalKey(optionalRestJsonMember(CreationType)),
      etag: Schema_optionalKey(optionalRestJsonMember(ETag)),
      creationJobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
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
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_6,
      ),
      referenceStoreId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      md5: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_19,
      ),
      status: Schema_optionalKey(optionalRestJsonMember(ReferenceStatus)),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      files: Schema_optionalKey(optionalRestJsonMember(ReferenceFiles)),
      creationType: Schema_optionalKey(
        optionalRestJsonMember(ReferenceCreationType),
      ),
      creationJobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type GetReferenceMetadataResponseContent =
  typeof GetReferenceMetadataResponseContent.Type;

export const StoreOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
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
    Schema_Struct({
      reference: Schema_optionalKey(optionalRestJsonMember(ReferenceItem)),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      versionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      sseConfig: Schema_optionalKey(optionalRestJsonMember(SseConfig)),
      storeFormat: StoreFormat,
      storeOptions: Schema_optionalKey(optionalRestJsonMember(StoreOptions)),
    }),
);

export type CreateAnnotationStoreRequest =
  typeof CreateAnnotationStoreRequest.Type;

export const CreateAnnotationStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: Schema_optionalKey(optionalRestJsonMember(ReferenceItem)),
      storeFormat: Schema_optionalKey(optionalRestJsonMember(StoreFormat)),
      storeOptions: Schema_optionalKey(optionalRestJsonMember(StoreOptions)),
      status: StoreStatus,
      name: Schema_String,
      versionName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateAnnotationStoreResponseContent =
  typeof CreateAnnotationStoreResponseContent.Type;

export const GetAnnotationStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: ReferenceItem,
      status: StoreStatus,
      storeArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      name: Schema_String,
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      sseConfig: SseConfig,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      tags: TagMap,
      storeOptions: Schema_optionalKey(optionalRestJsonMember(StoreOptions)),
      storeFormat: Schema_optionalKey(optionalRestJsonMember(StoreFormat)),
      statusMessage: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      storeSizeBytes: Schema_Number.check(Schema_isFinite()),
      numVersions: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type GetAnnotationStoreResponseContent =
  typeof GetAnnotationStoreResponseContent.Type;

export const UpdateAnnotationStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      reference: ReferenceItem,
      status: StoreStatus,
      name: Schema_String,
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      storeOptions: Schema_optionalKey(optionalRestJsonMember(StoreOptions)),
      storeFormat: Schema_optionalKey(optionalRestJsonMember(StoreFormat)),
    }),
  );

export type UpdateAnnotationStoreResponseContent =
  typeof UpdateAnnotationStoreResponseContent.Type;

export const CreateAnnotationStoreVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      versionOptions: Schema_optionalKey(
        optionalRestJsonMember(VersionOptions),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateAnnotationStoreVersionRequest =
  typeof CreateAnnotationStoreVersionRequest.Type;

export const CreateAnnotationStoreVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      versionName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      storeId: Schema_String.check(schemaPattern_2),
      versionOptions: Schema_optionalKey(
        optionalRestJsonMember(VersionOptions),
      ),
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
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
    Schema_Struct({
      storeId: Schema_String.check(schemaPattern_2),
      id: Schema_String.check(schemaPattern_2),
      status: VersionStatus,
      versionArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      updateTime: Schema_String.annotate({ format: "date-time" }),
      tags: TagMap,
      versionOptions: Schema_optionalKey(
        optionalRestJsonMember(VersionOptions),
      ),
      statusMessage: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
      versionSizeBytes: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type GetAnnotationStoreVersionResponseContent =
  typeof GetAnnotationStoreVersionResponseContent.Type;
