// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(task-[0-9a-f]{17,})$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z0-9-]{1,20}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.{1,2048}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{0,4096}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9](.[0-9]*)*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(sg-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^d-[0-9a-f]{10}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:.-]{1,203}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,47}$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(dra-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([Tt][Rr][Uu][Ee]|[Ff][Aa][Ll][Ss][Ee])$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(vpc-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(eni-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u"),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$", "u"),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$", "u"),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,36}$", "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$", "u"),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-z\\\\-]{1,63}$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([A-Za-z0-9_-]{1,8})$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
      "u",
    ),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.{1,256}$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+-[a-zA-Z0-9]{6}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([0-9]{1,10}):([0-9]{1,10})$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([0-9\\[\\]\\-]*\\.){3}([0-9\\[\\]\\-]*)@tcp$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(aggr[0-9]{1,2})$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-za-z0-9_\\.:\\-\\/]*$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[ -~]{1,128}$", "u")),
);

export const DescribeSharedVpcConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(Schema.String, Schema.Never),
  );

export type DescribeSharedVpcConfigurationRequest = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Never.Type>
>;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof Schema.String.Type;

export const FileSystemId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
    Schema.isMaxCodePoints(21).annotate({
      expected: "a string with at most 21 code points",
    }),
    schemaPattern_2.annotate({ identifier: "FileSystemId" }),
  ),
);

export type FileSystemId = typeof Schema.String.Type;

export const AlternateDNSName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      expected: "a string with at least 4 code points",
    }),
    Schema.isMaxCodePoints(253).annotate({
      expected: "a string with at most 253 code points",
    }),
    schemaPattern_3.annotate({ identifier: "AlternateDNSName" }),
  ),
);

export type AlternateDNSName = typeof Schema.String.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ErrorMessage",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ErrorMessage = typeof Schema.String.Type;

export const TaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_4.annotate({ identifier: "TaskId" }),
  ),
);

export type TaskId = typeof Schema.String.Type;

export const DataRepositoryTaskLifecycle = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("PENDING"),
      Schema.Literal("EXECUTING"),
      Schema.Literal("FAILED"),
      Schema.Literal("SUCCEEDED"),
      Schema.Literal("CANCELED"),
      Schema.Literal("CANCELING"),
    ]).annotate({ identifier: "DataRepositoryTaskLifecycle" }),
);

export type DataRepositoryTaskLifecycle =
  | "PENDING"
  | "EXECUTING"
  | "FAILED"
  | "SUCCEEDED"
  | "CANCELED"
  | "CANCELING";

export const SourceBackupId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_5.annotate({ identifier: "SourceBackupId" }),
  ),
);

export type SourceBackupId = typeof Schema.String.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern_6.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Schema.String.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_7.annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof Schema.String.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "Parameter",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type Parameter = typeof Schema.String.Type;

export const ServiceLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FILE_SYSTEM_COUNT"),
    Schema.Literal("TOTAL_THROUGHPUT_CAPACITY"),
    Schema.Literal("TOTAL_STORAGE"),
    Schema.Literal("TOTAL_USER_INITIATED_BACKUPS"),
    Schema.Literal("TOTAL_USER_TAGS"),
    Schema.Literal("TOTAL_IN_PROGRESS_COPY_BACKUPS"),
    Schema.Literal("STORAGE_VIRTUAL_MACHINES_PER_FILE_SYSTEM"),
    Schema.Literal("VOLUMES_PER_FILE_SYSTEM"),
    Schema.Literal("TOTAL_SSD_IOPS"),
    Schema.Literal("FILE_CACHE_COUNT"),
  ]).annotate({ identifier: "ServiceLimit" }),
);

export type ServiceLimit =
  | "FILE_SYSTEM_COUNT"
  | "TOTAL_THROUGHPUT_CAPACITY"
  | "TOTAL_STORAGE"
  | "TOTAL_USER_INITIATED_BACKUPS"
  | "TOTAL_USER_TAGS"
  | "TOTAL_IN_PROGRESS_COPY_BACKUPS"
  | "STORAGE_VIRTUAL_MACHINES_PER_FILE_SYSTEM"
  | "VOLUMES_PER_FILE_SYSTEM"
  | "TOTAL_SSD_IOPS"
  | "FILE_CACHE_COUNT";

export const BackupId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_5.annotate({ identifier: "BackupId" }),
  ),
);

export type BackupId = typeof Schema.String.Type;

export const VolumeId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(23).annotate({
      expected: "a string with at least 23 code points",
    }),
    Schema.isMaxCodePoints(23).annotate({
      expected: "a string with at most 23 code points",
    }),
    schemaPattern_8.annotate({ identifier: "VolumeId" }),
  ),
);

export type VolumeId = typeof Schema.String.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_9.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof Schema.String.Type;

export const OpenZFSCopyStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CLONE"),
    Schema.Literal("FULL_COPY"),
    Schema.Literal("INCREMENTAL_COPY"),
  ]).annotate({ identifier: "OpenZFSCopyStrategy" }),
);

export type OpenZFSCopyStrategy = "CLONE" | "FULL_COPY" | "INCREMENTAL_COPY";

export const UpdateOpenZFSVolumeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DELETE_INTERMEDIATE_SNAPSHOTS"),
    Schema.Literal("DELETE_CLONED_VOLUMES"),
    Schema.Literal("DELETE_INTERMEDIATE_DATA"),
  ]).annotate({ identifier: "UpdateOpenZFSVolumeOption" }),
);

export type UpdateOpenZFSVolumeOption =
  | "DELETE_INTERMEDIATE_SNAPSHOTS"
  | "DELETE_CLONED_VOLUMES"
  | "DELETE_INTERMEDIATE_DATA";

export const VolumeLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("CREATED"),
    Schema.Literal("DELETING"),
    Schema.Literal("FAILED"),
    Schema.Literal("MISCONFIGURED"),
    Schema.Literal("PENDING"),
    Schema.Literal("AVAILABLE"),
  ]).annotate({ identifier: "VolumeLifecycle" }),
);

export type VolumeLifecycle =
  | "CREATING"
  | "CREATED"
  | "DELETING"
  | "FAILED"
  | "MISCONFIGURED"
  | "PENDING"
  | "AVAILABLE";

export const S3AccessPointAttachmentName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
      schemaPattern_10.annotate({ identifier: "S3AccessPointAttachmentName" }),
    ),
);

export type S3AccessPointAttachmentName = typeof Schema.String.Type;

export const S3AccessPointAttachmentType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("OPENZFS"), Schema.Literal("ONTAP")]).annotate(
      { identifier: "S3AccessPointAttachmentType" },
    ),
);

export type S3AccessPointAttachmentType = "OPENZFS" | "ONTAP";

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ErrorCode",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ErrorCode = typeof Schema.String.Type;

export const Namespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_11.annotate({ identifier: "Namespace" }),
  ),
);

export type Namespace = typeof Schema.String.Type;

export const ArchivePath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(4357).annotate({
      expected: "a string with at most 4357 code points",
    }),
    schemaPattern_12.annotate({ identifier: "ArchivePath" }),
  ),
);

export type ArchivePath = typeof Schema.String.Type;

export const DataRepositoryTaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EXPORT_TO_REPOSITORY"),
    Schema.Literal("IMPORT_METADATA_FROM_REPOSITORY"),
    Schema.Literal("RELEASE_DATA_FROM_FILESYSTEM"),
    Schema.Literal("AUTO_RELEASE_DATA"),
  ]).annotate({ identifier: "DataRepositoryTaskType" }),
);

export type DataRepositoryTaskType =
  | "EXPORT_TO_REPOSITORY"
  | "IMPORT_METADATA_FROM_REPOSITORY"
  | "RELEASE_DATA_FROM_FILESYSTEM"
  | "AUTO_RELEASE_DATA";

export const DataRepositoryTaskPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_13.annotate({ identifier: "DataRepositoryTaskPath" }),
  ),
);

export type DataRepositoryTaskPath = typeof Schema.String.Type;

export const FileCacheType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("LUSTRE").annotate({ identifier: "FileCacheType" }),
);

export type FileCacheType = "LUSTRE";

export const FileSystemTypeVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern_14.annotate({ identifier: "FileSystemTypeVersion" }),
  ),
);

export type FileSystemTypeVersion = typeof Schema.String.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(15).annotate({
      expected: "a string with at least 15 code points",
    }),
    Schema.isMaxCodePoints(24).annotate({
      expected: "a string with at most 24 code points",
    }),
    schemaPattern_15.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof Schema.String.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern_16.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof Schema.String.Type;

export const RouteTableId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(21).annotate({
      expected: "a string with at most 21 code points",
    }),
    schemaPattern_17.annotate({ identifier: "RouteTableId" }),
  ),
);

export type RouteTableId = typeof Schema.String.Type;

export const FileSystemType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("WINDOWS"),
    Schema.Literal("LUSTRE"),
    Schema.Literal("ONTAP"),
    Schema.Literal("OPENZFS"),
  ]).annotate({ identifier: "FileSystemType" }),
);

export type FileSystemType = "WINDOWS" | "LUSTRE" | "ONTAP" | "OPENZFS";

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SSD"),
    Schema.Literal("HDD"),
    Schema.Literal("INTELLIGENT_TIERING"),
  ]).annotate({ identifier: "StorageType" }),
);

export type StorageType = "SSD" | "HDD" | "INTELLIGENT_TIERING";

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("IPV4"), Schema.Literal("DUAL")]).annotate({
    identifier: "NetworkType",
  }),
);

export type NetworkType = "IPV4" | "DUAL";

export const DirectoryId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_18.annotate({ identifier: "DirectoryId" }),
  ),
);

export type DirectoryId = typeof Schema.String.Type;

export const ActiveDirectoryErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DOMAIN_NOT_FOUND"),
    Schema.Literal("INCOMPATIBLE_DOMAIN_MODE"),
    Schema.Literal("WRONG_VPC"),
    Schema.Literal("INVALID_NETWORK_TYPE"),
    Schema.Literal("INVALID_DOMAIN_STAGE"),
  ]).annotate({ identifier: "ActiveDirectoryErrorType" }),
);

export type ActiveDirectoryErrorType =
  | "DOMAIN_NOT_FOUND"
  | "INCOMPATIBLE_DOMAIN_MODE"
  | "WRONG_VPC"
  | "INVALID_NETWORK_TYPE"
  | "INVALID_DOMAIN_STAGE";

export const SnapshotName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(203).annotate({
      expected: "a string with at most 203 code points",
    }),
    schemaPattern_19.annotate({ identifier: "SnapshotName" }),
  ),
);

export type SnapshotName = typeof Schema.String.Type;

export const StorageVirtualMachineName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(47).annotate({
      expected: "a string with at most 47 code points",
    }),
    schemaPattern_20.annotate({ identifier: "StorageVirtualMachineName" }),
  ),
);

export type StorageVirtualMachineName = typeof Schema.String.Type;

export const AdminPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern_21.annotate({ identifier: "AdminPassword" }),
  ),
);

export type AdminPassword = typeof Schema.String.Type;

export const StorageVirtualMachineRootVolumeSecurityStyle =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("UNIX"),
      Schema.Literal("NTFS"),
      Schema.Literal("MIXED"),
    ]).annotate({ identifier: "StorageVirtualMachineRootVolumeSecurityStyle" }),
  );

export type StorageVirtualMachineRootVolumeSecurityStyle =
  | "UNIX"
  | "NTFS"
  | "MIXED";

export const VolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ONTAP"), Schema.Literal("OPENZFS")]).annotate({
    identifier: "VolumeType",
  }),
);

export type VolumeType = "ONTAP" | "OPENZFS";

export const VolumeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(203).annotate({
      expected: "a string with at most 203 code points",
    }),
    schemaPattern_22.annotate({ identifier: "VolumeName" }),
  ),
);

export type VolumeName = typeof Schema.String.Type;

export const BackupLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AVAILABLE"),
    Schema.Literal("CREATING"),
    Schema.Literal("TRANSFERRING"),
    Schema.Literal("DELETED"),
    Schema.Literal("FAILED"),
    Schema.Literal("PENDING"),
    Schema.Literal("COPYING"),
  ]).annotate({ identifier: "BackupLifecycle" }),
);

export type BackupLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "TRANSFERRING"
  | "DELETED"
  | "FAILED"
  | "PENDING"
  | "COPYING";

export const DataRepositoryAssociationId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(13).annotate({
        expected: "a string with at least 13 code points",
      }),
      Schema.isMaxCodePoints(23).annotate({
        expected: "a string with at most 23 code points",
      }),
      schemaPattern_23.annotate({ identifier: "DataRepositoryAssociationId" }),
    ),
);

export type DataRepositoryAssociationId = typeof Schema.String.Type;

export const DataRepositoryLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("AVAILABLE"),
    Schema.Literal("MISCONFIGURED"),
    Schema.Literal("UPDATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "DataRepositoryLifecycle" }),
);

export type DataRepositoryLifecycle =
  | "CREATING"
  | "AVAILABLE"
  | "MISCONFIGURED"
  | "UPDATING"
  | "DELETING"
  | "FAILED";

export const FileCacheId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
    Schema.isMaxCodePoints(21).annotate({
      expected: "a string with at most 21 code points",
    }),
    schemaPattern_24.annotate({ identifier: "FileCacheId" }),
  ),
);

export type FileCacheId = typeof Schema.String.Type;

export const FileCacheLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AVAILABLE"),
    Schema.Literal("CREATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("UPDATING"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "FileCacheLifecycle" }),
);

export type FileCacheLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "DELETING"
  | "UPDATING"
  | "FAILED";

export const FileSystemLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AVAILABLE"),
    Schema.Literal("CREATING"),
    Schema.Literal("FAILED"),
    Schema.Literal("DELETING"),
    Schema.Literal("MISCONFIGURED"),
    Schema.Literal("UPDATING"),
    Schema.Literal("MISCONFIGURED_UNAVAILABLE"),
  ]).annotate({ identifier: "FileSystemLifecycle" }),
);

export type FileSystemLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "FAILED"
  | "DELETING"
  | "MISCONFIGURED"
  | "UPDATING"
  | "MISCONFIGURED_UNAVAILABLE";

export const SnapshotId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
    Schema.isMaxCodePoints(28).annotate({
      expected: "a string with at most 28 code points",
    }),
    schemaPattern_25.annotate({ identifier: "SnapshotId" }),
  ),
);

export type SnapshotId = typeof Schema.String.Type;

export const SnapshotLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING"),
    Schema.Literal("CREATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("AVAILABLE"),
  ]).annotate({ identifier: "SnapshotLifecycle" }),
);

export type SnapshotLifecycle =
  | "PENDING"
  | "CREATING"
  | "DELETING"
  | "AVAILABLE";

export const StorageVirtualMachineId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(21).annotate({
      expected: "a string with at least 21 code points",
    }),
    Schema.isMaxCodePoints(21).annotate({
      expected: "a string with at most 21 code points",
    }),
    schemaPattern_26.annotate({ identifier: "StorageVirtualMachineId" }),
  ),
);

export type StorageVirtualMachineId = typeof Schema.String.Type;

export const StorageVirtualMachineLifecycle = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("CREATED"),
      Schema.Literal("CREATING"),
      Schema.Literal("DELETING"),
      Schema.Literal("FAILED"),
      Schema.Literal("MISCONFIGURED"),
      Schema.Literal("PENDING"),
    ]).annotate({ identifier: "StorageVirtualMachineLifecycle" }),
);

export type StorageVirtualMachineLifecycle =
  | "CREATED"
  | "CREATING"
  | "DELETING"
  | "FAILED"
  | "MISCONFIGURED"
  | "PENDING";

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_27.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema.String.Type;

export const VerboseFlag = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      expected: "a string with at least 4 code points",
    }),
    Schema.isMaxCodePoints(5).annotate({
      expected: "a string with at most 5 code points",
    }),
    schemaPattern_28.annotate({ identifier: "VerboseFlag" }),
  ),
);

export type VerboseFlag = typeof Schema.String.Type;

export const S3AccessPointAttachmentLifecycle =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("AVAILABLE"),
      Schema.Literal("CREATING"),
      Schema.Literal("DELETING"),
      Schema.Literal("UPDATING"),
      Schema.Literal("FAILED"),
      Schema.Literal("MISCONFIGURED"),
    ]).annotate({ identifier: "S3AccessPointAttachmentLifecycle" }),
  );

export type S3AccessPointAttachmentLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "DELETING"
  | "UPDATING"
  | "FAILED"
  | "MISCONFIGURED";

export const RestoreOpenZFSVolumeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DELETE_INTERMEDIATE_SNAPSHOTS"),
    Schema.Literal("DELETE_CLONED_VOLUMES"),
  ]).annotate({ identifier: "RestoreOpenZFSVolumeOption" }),
);

export type RestoreOpenZFSVolumeOption =
  | "DELETE_INTERMEDIATE_SNAPSHOTS"
  | "DELETE_CLONED_VOLUMES";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_29.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema.String.Type;

export const AliasLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AVAILABLE"),
    Schema.Literal("CREATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "AliasLifecycle" }),
);

export type AliasLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "DELETING"
  | "CREATE_FAILED"
  | "DELETE_FAILED";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_29.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema.String.Type;

export const BackupType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AUTOMATIC"),
    Schema.Literal("USER_INITIATED"),
    Schema.Literal("AWS_BACKUP"),
  ]).annotate({ identifier: "BackupType" }),
);

export type BackupType = "AUTOMATIC" | "USER_INITIATED" | "AWS_BACKUP";

export const AWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_30.annotate({ identifier: "AWSAccountId" }),
  ),
);

export type AWSAccountId = typeof Schema.String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FILE_SYSTEM"),
    Schema.Literal("VOLUME"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = "FILE_SYSTEM" | "VOLUME";

export const AdministrativeActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FILE_SYSTEM_UPDATE"),
    Schema.Literal("STORAGE_OPTIMIZATION"),
    Schema.Literal("FILE_SYSTEM_ALIAS_ASSOCIATION"),
    Schema.Literal("FILE_SYSTEM_ALIAS_DISASSOCIATION"),
    Schema.Literal("VOLUME_UPDATE"),
    Schema.Literal("SNAPSHOT_UPDATE"),
    Schema.Literal("RELEASE_NFS_V3_LOCKS"),
    Schema.Literal("VOLUME_RESTORE"),
    Schema.Literal("THROUGHPUT_OPTIMIZATION"),
    Schema.Literal("IOPS_OPTIMIZATION"),
    Schema.Literal("STORAGE_TYPE_OPTIMIZATION"),
    Schema.Literal("MISCONFIGURED_STATE_RECOVERY"),
    Schema.Literal("VOLUME_UPDATE_WITH_SNAPSHOT"),
    Schema.Literal("VOLUME_INITIALIZE_WITH_SNAPSHOT"),
    Schema.Literal("DOWNLOAD_DATA_FROM_BACKUP"),
  ]).annotate({ identifier: "AdministrativeActionType" }),
);

export type AdministrativeActionType =
  | "FILE_SYSTEM_UPDATE"
  | "STORAGE_OPTIMIZATION"
  | "FILE_SYSTEM_ALIAS_ASSOCIATION"
  | "FILE_SYSTEM_ALIAS_DISASSOCIATION"
  | "VOLUME_UPDATE"
  | "SNAPSHOT_UPDATE"
  | "RELEASE_NFS_V3_LOCKS"
  | "VOLUME_RESTORE"
  | "THROUGHPUT_OPTIMIZATION"
  | "IOPS_OPTIMIZATION"
  | "STORAGE_TYPE_OPTIMIZATION"
  | "MISCONFIGURED_STATE_RECOVERY"
  | "VOLUME_UPDATE_WITH_SNAPSHOT"
  | "VOLUME_INITIALIZE_WITH_SNAPSHOT"
  | "DOWNLOAD_DATA_FROM_BACKUP";

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FAILED"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("PENDING"),
    Schema.Literal("COMPLETED"),
    Schema.Literal("UPDATED_OPTIMIZING"),
    Schema.Literal("OPTIMIZING"),
    Schema.Literal("PAUSED"),
    Schema.Literal("CANCELLED"),
  ]).annotate({ identifier: "Status" }),
);

export type Status =
  | "FAILED"
  | "IN_PROGRESS"
  | "PENDING"
  | "COMPLETED"
  | "UPDATED_OPTIMIZING"
  | "OPTIMIZING"
  | "PAUSED"
  | "CANCELLED";

export const AccessPointPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200000).annotate({
      identifier: "AccessPointPolicy",
      expected: "a string with at most 200000 code points",
    }),
  ),
);

export type AccessPointPolicy = typeof Schema.String.Type;

export const ReportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("REPORT_CSV_20191124").annotate({
    identifier: "ReportFormat",
  }),
);

export type ReportFormat = "REPORT_CSV_20191124";

export const ReportScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("FAILED_FILES_ONLY").annotate({ identifier: "ReportScope" }),
);

export type ReportScope = "FAILED_FILES_ONLY";

export const DataRepositoryTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TotalCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    SucceededCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FailedCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    LastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReleasedCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "DataRepositoryTaskStatus" }),
);

export type DataRepositoryTaskStatus = {
  readonly TotalCount?: typeof Schema.Number.Type;
  readonly SucceededCount?: typeof Schema.Number.Type;
  readonly FailedCount?: typeof Schema.Number.Type;
  readonly LastUpdatedTime?: typeof Schema.Number.Type;
  readonly ReleasedCapacity?: typeof Schema.Number.Type;
};

export const FileCacheLustreDeploymentType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("CACHE_1").annotate({
      identifier: "FileCacheLustreDeploymentType",
    }),
);

export type FileCacheLustreDeploymentType = "CACHE_1";

export const WeeklyTime = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
    Schema.isMaxCodePoints(7).annotate({
      expected: "a string with at most 7 code points",
    }),
    schemaPattern_31.annotate({ identifier: "WeeklyTime" }),
  ),
);

export type WeeklyTime = typeof Schema.String.Type;

export const FileCacheLustreMetadataConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StorageCapacity: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    }).annotate({ identifier: "FileCacheLustreMetadataConfiguration" }),
  );

export type FileCacheLustreMetadataConfiguration = {
  readonly StorageCapacity: typeof Schema.Number.Type;
};

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(21).annotate({
      expected: "a string with at most 21 code points",
    }),
    schemaPattern_32.annotate({ identifier: "VpcId" }),
  ),
);

export type VpcId = typeof Schema.String.Type;

export const NetworkInterfaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(21).annotate({
      expected: "a string with at most 21 code points",
    }),
    schemaPattern_33.annotate({ identifier: "NetworkInterfaceId" }),
  ),
);

export type NetworkInterfaceId = typeof Schema.String.Type;

export const DNSName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(16).annotate({
      expected: "a string with at least 16 code points",
    }),
    Schema.isMaxCodePoints(275).annotate({
      expected: "a string with at most 275 code points",
    }),
    schemaPattern_34.annotate({ identifier: "DNSName" }),
  ),
);

export type DNSName = typeof Schema.String.Type;

export const WindowsDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MULTI_AZ_1"),
    Schema.Literal("SINGLE_AZ_1"),
    Schema.Literal("SINGLE_AZ_2"),
  ]).annotate({ identifier: "WindowsDeploymentType" }),
);

export type WindowsDeploymentType =
  | "MULTI_AZ_1"
  | "SINGLE_AZ_1"
  | "SINGLE_AZ_2";

export const DailyTime = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(5).annotate({
      expected: "a string with at most 5 code points",
    }),
    schemaPattern_35.annotate({ identifier: "DailyTime" }),
  ),
);

export type DailyTime = typeof Schema.String.Type;

export const LustreDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SCRATCH_1"),
    Schema.Literal("SCRATCH_2"),
    Schema.Literal("PERSISTENT_1"),
    Schema.Literal("PERSISTENT_2"),
  ]).annotate({ identifier: "LustreDeploymentType" }),
);

export type LustreDeploymentType =
  | "SCRATCH_1"
  | "SCRATCH_2"
  | "PERSISTENT_1"
  | "PERSISTENT_2";

export const AutoImportPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("NEW"),
    Schema.Literal("NEW_CHANGED"),
    Schema.Literal("NEW_CHANGED_DELETED"),
  ]).annotate({ identifier: "AutoImportPolicyType" }),
);

export type AutoImportPolicyType =
  | "NONE"
  | "NEW"
  | "NEW_CHANGED"
  | "NEW_CHANGED_DELETED";

export const DriveCacheType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("READ")]).annotate({
    identifier: "DriveCacheType",
  }),
);

export type DriveCacheType = "NONE" | "READ";

export const DataCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("LZ4")]).annotate({
    identifier: "DataCompressionType",
  }),
);

export type DataCompressionType = "NONE" | "LZ4";

export const OntapDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MULTI_AZ_1"),
    Schema.Literal("SINGLE_AZ_1"),
    Schema.Literal("SINGLE_AZ_2"),
    Schema.Literal("MULTI_AZ_2"),
  ]).annotate({ identifier: "OntapDeploymentType" }),
);

export type OntapDeploymentType =
  | "MULTI_AZ_1"
  | "SINGLE_AZ_1"
  | "SINGLE_AZ_2"
  | "MULTI_AZ_2";

export const IpAddressRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(9).annotate({
      expected: "a string with at least 9 code points",
    }),
    Schema.isMaxCodePoints(17).annotate({
      expected: "a string with at most 17 code points",
    }),
    schemaPattern_36.annotate({ identifier: "IpAddressRange" }),
  ),
);

export type IpAddressRange = typeof Schema.String.Type;

export const Ipv6AddressRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      expected: "a string with at least 4 code points",
    }),
    Schema.isMaxCodePoints(43).annotate({
      expected: "a string with at most 43 code points",
    }),
    schemaPattern_37.annotate({ identifier: "Ipv6AddressRange" }),
  ),
);

export type Ipv6AddressRange = typeof Schema.String.Type;

export const OpenZFSDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SINGLE_AZ_1"),
    Schema.Literal("SINGLE_AZ_2"),
    Schema.Literal("SINGLE_AZ_HA_1"),
    Schema.Literal("SINGLE_AZ_HA_2"),
    Schema.Literal("MULTI_AZ_1"),
  ]).annotate({ identifier: "OpenZFSDeploymentType" }),
);

export type OpenZFSDeploymentType =
  | "SINGLE_AZ_1"
  | "SINGLE_AZ_2"
  | "SINGLE_AZ_HA_1"
  | "SINGLE_AZ_HA_2"
  | "MULTI_AZ_1";

export const NetBiosAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(15).annotate({
      expected: "a string with at most 15 code points",
    }),
    schemaPattern_38.annotate({ identifier: "NetBiosAlias" }),
  ),
);

export type NetBiosAlias = typeof Schema.String.Type;

export const StorageVirtualMachineSubtype = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("DEFAULT"),
      Schema.Literal("DP_DESTINATION"),
      Schema.Literal("SYNC_DESTINATION"),
      Schema.Literal("SYNC_SOURCE"),
    ]).annotate({ identifier: "StorageVirtualMachineSubtype" }),
);

export type StorageVirtualMachineSubtype =
  | "DEFAULT"
  | "DP_DESTINATION"
  | "SYNC_DESTINATION"
  | "SYNC_SOURCE";

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_39.annotate({ identifier: "UUID" }),
  ),
);

export type UUID = typeof Schema.String.Type;

export const JunctionPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_38.annotate({ identifier: "JunctionPath" }),
  ),
);

export type JunctionPath = typeof Schema.String.Type;

export const SecurityStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("UNIX"),
    Schema.Literal("NTFS"),
    Schema.Literal("MIXED"),
  ]).annotate({ identifier: "SecurityStyle" }),
);

export type SecurityStyle = "UNIX" | "NTFS" | "MIXED";

export const InputOntapVolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("RW"), Schema.Literal("DP")]).annotate({
    identifier: "InputOntapVolumeType",
  }),
);

export type InputOntapVolumeType = "RW" | "DP";

export const SnapshotPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "SnapshotPolicy",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type SnapshotPolicy = typeof Schema.String.Type;

export const VolumeStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FLEXVOL"),
    Schema.Literal("FLEXGROUP"),
  ]).annotate({ identifier: "VolumeStyle" }),
);

export type VolumeStyle = "FLEXVOL" | "FLEXGROUP";

export const OpenZFSDataCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("ZSTD"),
    Schema.Literal("LZ4"),
  ]).annotate({ identifier: "OpenZFSDataCompressionType" }),
);

export type OpenZFSDataCompressionType = "NONE" | "ZSTD" | "LZ4";

export const DeleteFileSystemOpenZFSOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("DELETE_CHILD_VOLUMES_AND_SNAPSHOTS").annotate({
      identifier: "DeleteFileSystemOpenZFSOption",
    }),
);

export type DeleteFileSystemOpenZFSOption =
  "DELETE_CHILD_VOLUMES_AND_SNAPSHOTS";

export const DeleteOpenZFSVolumeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("DELETE_CHILD_VOLUMES_AND_SNAPSHOTS").annotate({
    identifier: "DeleteOpenZFSVolumeOption",
  }),
);

export type DeleteOpenZFSVolumeOption = "DELETE_CHILD_VOLUMES_AND_SNAPSHOTS";

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("file-system-id"),
    Schema.Literal("backup-type"),
    Schema.Literal("file-system-type"),
    Schema.Literal("volume-id"),
    Schema.Literal("data-repository-type"),
    Schema.Literal("file-cache-id"),
    Schema.Literal("file-cache-type"),
  ]).annotate({ identifier: "FilterName" }),
);

export type FilterName =
  | "file-system-id"
  | "backup-type"
  | "file-system-type"
  | "volume-id"
  | "data-repository-type"
  | "file-cache-id"
  | "file-cache-type";

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_40.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof Schema.String.Type;

export const DataRepositoryTaskFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("file-system-id"),
      Schema.Literal("task-lifecycle"),
      Schema.Literal("data-repository-association-id"),
      Schema.Literal("file-cache-id"),
    ]).annotate({ identifier: "DataRepositoryTaskFilterName" }),
);

export type DataRepositoryTaskFilterName =
  | "file-system-id"
  | "task-lifecycle"
  | "data-repository-association-id"
  | "file-cache-id";

export const DataRepositoryTaskFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_40.annotate({
        identifier: "DataRepositoryTaskFilterValue",
      }),
    ),
);

export type DataRepositoryTaskFilterValue = typeof Schema.String.Type;

export const S3AccessPointAttachmentsFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("file-system-id"),
      Schema.Literal("volume-id"),
      Schema.Literal("type"),
    ]).annotate({ identifier: "S3AccessPointAttachmentsFilterName" }),
  );

export type S3AccessPointAttachmentsFilterName =
  | "file-system-id"
  | "volume-id"
  | "type";

export const S3AccessPointAttachmentsFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_40.annotate({
        identifier: "S3AccessPointAttachmentsFilterValue",
      }),
    ),
  );

export type S3AccessPointAttachmentsFilterValue = typeof Schema.String.Type;

export const SnapshotFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("file-system-id"),
    Schema.Literal("volume-id"),
  ]).annotate({ identifier: "SnapshotFilterName" }),
);

export type SnapshotFilterName = "file-system-id" | "volume-id";

export const SnapshotFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_40.annotate({ identifier: "SnapshotFilterValue" }),
  ),
);

export type SnapshotFilterValue = typeof Schema.String.Type;

export const StorageVirtualMachineFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("file-system-id").annotate({
      identifier: "StorageVirtualMachineFilterName",
    }),
);

export type StorageVirtualMachineFilterName = "file-system-id";

export const StorageVirtualMachineFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_40.annotate({
        identifier: "StorageVirtualMachineFilterValue",
      }),
    ),
  );

export type StorageVirtualMachineFilterValue = typeof Schema.String.Type;

export const VolumeFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("file-system-id"),
    Schema.Literal("storage-virtual-machine-id"),
  ]).annotate({ identifier: "VolumeFilterName" }),
);

export type VolumeFilterName = "file-system-id" | "storage-virtual-machine-id";

export const VolumeFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_40.annotate({ identifier: "VolumeFilterValue" }),
  ),
);

export type VolumeFilterValue = typeof Schema.String.Type;

export const ActiveDirectoryFullyQualifiedName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_38.annotate({
        identifier: "ActiveDirectoryFullyQualifiedName",
      }),
    ),
  );

export type ActiveDirectoryFullyQualifiedName = typeof Schema.String.Type;

export const OpenZFSFileSystemUserType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("POSIX").annotate({ identifier: "OpenZFSFileSystemUserType" }),
);

export type OpenZFSFileSystemUserType = "POSIX";

export const OpenZFSPosixFileSystemUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Uid: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Gid: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    SecondaryGids: Schema.optionalKey(
      Schema.Array(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(15).annotate({
          expected: "a value with a length of at most 15",
        }),
      ),
    ),
  }).annotate({ identifier: "OpenZFSPosixFileSystemUser" }),
);

export type OpenZFSPosixFileSystemUser = {
  readonly Uid: typeof Schema.Number.Type;
  readonly Gid: typeof Schema.Number.Type;
  readonly SecondaryGids?: ReadonlyArray<typeof Schema.Number.Type>;
};

export const OntapFileSystemUserType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("UNIX"), Schema.Literal("WINDOWS")]).annotate({
    identifier: "OntapFileSystemUserType",
  }),
);

export type OntapFileSystemUserType = "UNIX" | "WINDOWS";

export const GeneralARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_41.annotate({ identifier: "GeneralARN" }),
  ),
);

export type GeneralARN = typeof Schema.String.Type;

export const S3AccessPointAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_42.annotate({ identifier: "S3AccessPointAlias" }),
  ),
);

export type S3AccessPointAlias = typeof Schema.String.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NEW"),
    Schema.Literal("CHANGED"),
    Schema.Literal("DELETED"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = "NEW" | "CHANGED" | "DELETED";

export const NfsVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("NFS3").annotate({ identifier: "NfsVersion" }),
);

export type NfsVersion = "NFS3";

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(45).annotate({
      expected: "a string with at most 45 code points",
    }),
    schemaPattern_43.annotate({ identifier: "IpAddress" }),
  ),
);

export type IpAddress = typeof Schema.String.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("DAYS").annotate({ identifier: "Unit" }),
);

export type Unit = "DAYS";

export const LustreFileSystemMountName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(8).annotate({
      expected: "a string with at most 8 code points",
    }),
    schemaPattern_44.annotate({ identifier: "LustreFileSystemMountName" }),
  ),
);

export type LustreFileSystemMountName = typeof Schema.String.Type;

export const OrganizationalUnitDistinguishedName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
      schemaPattern_45.annotate({
        identifier: "OrganizationalUnitDistinguishedName",
      }),
    ),
  );

export type OrganizationalUnitDistinguishedName = typeof Schema.String.Type;

export const FileSystemAdministratorsGroupName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_46.annotate({
        identifier: "FileSystemAdministratorsGroupName",
      }),
    ),
  );

export type FileSystemAdministratorsGroupName = typeof Schema.String.Type;

export const DirectoryUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_46.annotate({ identifier: "DirectoryUserName" }),
  ),
);

export type DirectoryUserName = typeof Schema.String.Type;

export const DirectoryPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_47.annotate({ identifier: "DirectoryPassword" }),
  ),
);

export type DirectoryPassword = typeof Schema.String.Type;

export const CustomerSecretsManagerARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(64).annotate({
      expected: "a string with at least 64 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_48.annotate({ identifier: "CustomerSecretsManagerARN" }),
  ),
);

export type CustomerSecretsManagerARN = typeof Schema.String.Type;

export const WindowsAccessAuditLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DISABLED"),
    Schema.Literal("SUCCESS_ONLY"),
    Schema.Literal("FAILURE_ONLY"),
    Schema.Literal("SUCCESS_AND_FAILURE"),
  ]).annotate({ identifier: "WindowsAccessAuditLogLevel" }),
);

export type WindowsAccessAuditLogLevel =
  | "DISABLED"
  | "SUCCESS_ONLY"
  | "FAILURE_ONLY"
  | "SUCCESS_AND_FAILURE";

export const DiskIopsConfigurationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AUTOMATIC"),
    Schema.Literal("USER_PROVISIONED"),
  ]).annotate({ identifier: "DiskIopsConfigurationMode" }),
);

export type DiskIopsConfigurationMode = "AUTOMATIC" | "USER_PROVISIONED";

export const LustreAccessAuditLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DISABLED"),
    Schema.Literal("WARN_ONLY"),
    Schema.Literal("ERROR_ONLY"),
    Schema.Literal("WARN_ERROR"),
  ]).annotate({ identifier: "LustreAccessAuditLogLevel" }),
);

export type LustreAccessAuditLogLevel =
  | "DISABLED"
  | "WARN_ONLY"
  | "ERROR_ONLY"
  | "WARN_ERROR";

export const LustreRootSquash = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(21).annotate({
      expected: "a string with at most 21 code points",
    }),
    schemaPattern_49.annotate({ identifier: "LustreRootSquash" }),
  ),
);

export type LustreRootSquash = typeof Schema.String.Type;

export const LustreNoSquashNid = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(11).annotate({
      expected: "a string with at least 11 code points",
    }),
    Schema.isMaxCodePoints(43).annotate({
      expected: "a string with at most 43 code points",
    }),
    schemaPattern_50.annotate({ identifier: "LustreNoSquashNid" }),
  ),
);

export type LustreNoSquashNid = typeof Schema.String.Type;

export const MetadataConfigurationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AUTOMATIC"),
    Schema.Literal("USER_PROVISIONED"),
  ]).annotate({ identifier: "MetadataConfigurationMode" }),
);

export type MetadataConfigurationMode = "AUTOMATIC" | "USER_PROVISIONED";

export const LustreReadCacheSizingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NO_CACHE"),
    Schema.Literal("USER_PROVISIONED"),
    Schema.Literal("PROPORTIONAL_TO_THROUGHPUT_CAPACITY"),
  ]).annotate({ identifier: "LustreReadCacheSizingMode" }),
);

export type LustreReadCacheSizingMode =
  | "NO_CACHE"
  | "USER_PROVISIONED"
  | "PROPORTIONAL_TO_THROUGHPUT_CAPACITY";

export const OpenZFSReadCacheSizingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NO_CACHE"),
    Schema.Literal("USER_PROVISIONED"),
    Schema.Literal("PROPORTIONAL_TO_THROUGHPUT_CAPACITY"),
  ]).annotate({ identifier: "OpenZFSReadCacheSizingMode" }),
);

export type OpenZFSReadCacheSizingMode =
  | "NO_CACHE"
  | "USER_PROVISIONED"
  | "PROPORTIONAL_TO_THROUGHPUT_CAPACITY";

export const FileSystemMaintenanceOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("PATCHING"),
      Schema.Literal("BACKING_UP"),
    ]).annotate({ identifier: "FileSystemMaintenanceOperation" }),
);

export type FileSystemMaintenanceOperation = "PATCHING" | "BACKING_UP";

export const TieringPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SNAPSHOT_ONLY"),
    Schema.Literal("AUTO"),
    Schema.Literal("ALL"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "TieringPolicyName" }),
);

export type TieringPolicyName = "SNAPSHOT_ONLY" | "AUTO" | "ALL" | "NONE";

export const PrivilegedDelete = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DISABLED"),
    Schema.Literal("ENABLED"),
    Schema.Literal("PERMANENTLY_DISABLED"),
  ]).annotate({ identifier: "PrivilegedDelete" }),
);

export type PrivilegedDelete = "DISABLED" | "ENABLED" | "PERMANENTLY_DISABLED";

export const SnaplockType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLIANCE"),
    Schema.Literal("ENTERPRISE"),
  ]).annotate({ identifier: "SnaplockType" }),
);

export type SnaplockType = "COMPLIANCE" | "ENTERPRISE";

export const Aggregate = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(6).annotate({
      expected: "a string with at most 6 code points",
    }),
    schemaPattern_51.annotate({ identifier: "Aggregate" }),
  ),
);

export type Aggregate = typeof Schema.String.Type;

export const OpenZFSQuotaType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("USER"), Schema.Literal("GROUP")]).annotate({
    identifier: "OpenZFSQuotaType",
  }),
);

export type OpenZFSQuotaType = "USER" | "GROUP";

export const FlexCacheEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("ORIGIN"),
    Schema.Literal("CACHE"),
  ]).annotate({ identifier: "FlexCacheEndpointType" }),
);

export type FlexCacheEndpointType = "NONE" | "ORIGIN" | "CACHE";

export const OntapVolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RW"),
    Schema.Literal("DP"),
    Schema.Literal("LS"),
  ]).annotate({ identifier: "OntapVolumeType" }),
);

export type OntapVolumeType = "RW" | "DP" | "LS";

export const VolumePath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_52.annotate({ identifier: "VolumePath" }),
  ),
);

export type VolumePath = typeof Schema.String.Type;

export const OntapFileSystemUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_46.annotate({ identifier: "OntapFileSystemUserName" }),
  ),
);

export type OntapFileSystemUserName = typeof Schema.String.Type;

export const AutocommitPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MINUTES"),
    Schema.Literal("HOURS"),
    Schema.Literal("DAYS"),
    Schema.Literal("MONTHS"),
    Schema.Literal("YEARS"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "AutocommitPeriodType" }),
);

export type AutocommitPeriodType =
  | "MINUTES"
  | "HOURS"
  | "DAYS"
  | "MONTHS"
  | "YEARS"
  | "NONE";

export const OpenZFSClients = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_53.annotate({ identifier: "OpenZFSClients" }),
  ),
);

export type OpenZFSClients = typeof Schema.String.Type;

export const OpenZFSNfsExportOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_53.annotate({ identifier: "OpenZFSNfsExportOption" }),
  ),
);

export type OpenZFSNfsExportOption = typeof Schema.String.Type;

export const RetentionPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SECONDS"),
    Schema.Literal("MINUTES"),
    Schema.Literal("HOURS"),
    Schema.Literal("DAYS"),
    Schema.Literal("MONTHS"),
    Schema.Literal("YEARS"),
    Schema.Literal("INFINITE"),
    Schema.Literal("UNSPECIFIED"),
  ]).annotate({ identifier: "RetentionPeriodType" }),
);

export type RetentionPeriodType =
  | "SECONDS"
  | "MINUTES"
  | "HOURS"
  | "DAYS"
  | "MONTHS"
  | "YEARS"
  | "INFINITE"
  | "UNSPECIFIED";

export const ReleaseFileSystemNfsV3LocksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FileSystemId: FileSystemId,
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    }),
  );

export type ReleaseFileSystemNfsV3LocksRequest = {
  readonly FileSystemId: FileSystemId;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const StartMisconfiguredStateRecoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      FileSystemId: FileSystemId,
    }),
  );

export type StartMisconfiguredStateRecoveryRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId: FileSystemId;
};

export const AssociateFileSystemAliasesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      FileSystemId: FileSystemId,
      Aliases: Schema.Array(AlternateDNSName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    }),
  );

export type AssociateFileSystemAliasesRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId: FileSystemId;
  readonly Aliases: ReadonlyArray<AlternateDNSName>;
};

export const DisassociateFileSystemAliasesRequest =
  AssociateFileSystemAliasesRequest;

export type DisassociateFileSystemAliasesRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId: FileSystemId;
  readonly Aliases: ReadonlyArray<AlternateDNSName>;
};

export const BadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
  }),
);

export type BadRequest = {
  readonly Message?: ErrorMessage;
};

export const FileSystemNotFound = BadRequest;

export type FileSystemNotFound = {
  readonly Message?: ErrorMessage;
};

export const InternalServerError = BadRequest;

export type InternalServerError = {
  readonly Message?: ErrorMessage;
};

export const DataRepositoryTaskEnded = BadRequest;

export type DataRepositoryTaskEnded = {
  readonly Message?: ErrorMessage;
};

export const DataRepositoryTaskNotFound = BadRequest;

export type DataRepositoryTaskNotFound = {
  readonly Message?: ErrorMessage;
};

export const UnsupportedOperation = BadRequest;

export type UnsupportedOperation = {
  readonly Message?: ErrorMessage;
};

export const BackupNotFound = BadRequest;

export type BackupNotFound = {
  readonly Message?: ErrorMessage;
};

export const IncompatibleRegionForMultiAZ = BadRequest;

export type IncompatibleRegionForMultiAZ = {
  readonly Message?: ErrorMessage;
};

export const InvalidDestinationKmsKey = BadRequest;

export type InvalidDestinationKmsKey = {
  readonly Message?: ErrorMessage;
};

export const InvalidRegion = BadRequest;

export type InvalidRegion = {
  readonly Message?: ErrorMessage;
};

export const InvalidSourceKmsKey = BadRequest;

export type InvalidSourceKmsKey = {
  readonly Message?: ErrorMessage;
};

export const VolumeNotFound = BadRequest;

export type VolumeNotFound = {
  readonly Message?: ErrorMessage;
};

export const BackupInProgress = BadRequest;

export type BackupInProgress = {
  readonly Message?: ErrorMessage;
};

export const DataRepositoryTaskExecuting = BadRequest;

export type DataRepositoryTaskExecuting = {
  readonly Message?: ErrorMessage;
};

export const InvalidPerUnitStorageThroughput = BadRequest;

export type InvalidPerUnitStorageThroughput = {
  readonly Message?: ErrorMessage;
};

export const MissingFileCacheConfiguration = BadRequest;

export type MissingFileCacheConfiguration = {
  readonly Message?: ErrorMessage;
};

export const InvalidExportPath = BadRequest;

export type InvalidExportPath = {
  readonly Message?: ErrorMessage;
};

export const InvalidImportPath = BadRequest;

export type InvalidImportPath = {
  readonly Message?: ErrorMessage;
};

export const MissingFileSystemConfiguration = BadRequest;

export type MissingFileSystemConfiguration = {
  readonly Message?: ErrorMessage;
};

export const MissingVolumeConfiguration = BadRequest;

export type MissingVolumeConfiguration = {
  readonly Message?: ErrorMessage;
};

export const StorageVirtualMachineNotFound = BadRequest;

export type StorageVirtualMachineNotFound = {
  readonly Message?: ErrorMessage;
};

export const BackupRestoring = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
    FileSystemId: Schema.optionalKey(FileSystemId),
  }),
);

export type BackupRestoring = {
  readonly Message?: ErrorMessage;
  readonly FileSystemId?: FileSystemId;
};

export const DataRepositoryAssociationNotFound = BadRequest;

export type DataRepositoryAssociationNotFound = {
  readonly Message?: ErrorMessage;
};

export const FileCacheNotFound = BadRequest;

export type FileCacheNotFound = {
  readonly Message?: ErrorMessage;
};

export const SnapshotNotFound = BadRequest;

export type SnapshotNotFound = {
  readonly Message?: ErrorMessage;
};

export const InvalidDataRepositoryType = BadRequest;

export type InvalidDataRepositoryType = {
  readonly Message?: ErrorMessage;
};

export const S3AccessPointAttachmentNotFound = BadRequest;

export type S3AccessPointAttachmentNotFound = {
  readonly Message?: ErrorMessage;
};

export const BackupFailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
  }).annotate({ identifier: "BackupFailureDetails" }),
);

export type BackupFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const AdministrativeActionFailureDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Message: Schema.optionalKey(ErrorMessage),
    }).annotate({ identifier: "AdministrativeActionFailureDetails" }),
  );

export type AdministrativeActionFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const LifecycleTransitionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
  }).annotate({ identifier: "LifecycleTransitionReason" }),
);

export type LifecycleTransitionReason = {
  readonly Message?: ErrorMessage;
};

export const DataRepositoryFailureDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.optionalKey(ErrorMessage),
    }).annotate({ identifier: "DataRepositoryFailureDetails" }),
);

export type DataRepositoryFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const DataRepositoryTaskFailureDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Message: Schema.optionalKey(ErrorMessage),
    }).annotate({ identifier: "DataRepositoryTaskFailureDetails" }),
  );

export type DataRepositoryTaskFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const FileCacheFailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
  }).annotate({ identifier: "FileCacheFailureDetails" }),
);

export type FileCacheFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const FileSystemFailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
  }).annotate({ identifier: "FileSystemFailureDetails" }),
);

export type FileSystemFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const CancelDataRepositoryTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TaskId: TaskId,
    }),
);

export type CancelDataRepositoryTaskRequest = {
  readonly TaskId: TaskId;
};

export const CancelDataRepositoryTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Lifecycle: Schema.optionalKey(DataRepositoryTaskLifecycle),
      TaskId: Schema.optionalKey(TaskId),
    }),
  );

export type CancelDataRepositoryTaskResponse = {
  readonly Lifecycle?: DataRepositoryTaskLifecycle;
  readonly TaskId?: TaskId;
};

export const IncompatibleParameterError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Parameter: Parameter,
    Message: Schema.optionalKey(ErrorMessage),
  }),
);

export type IncompatibleParameterError = {
  readonly Parameter: Parameter;
  readonly Message?: ErrorMessage;
};

export const ServiceLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: ServiceLimit,
    Message: Schema.optionalKey(ErrorMessage),
  }),
);

export type ServiceLimitExceeded = {
  readonly Limit: ServiceLimit;
  readonly Message?: ErrorMessage;
};

export const SourceBackupUnavailable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
    BackupId: Schema.optionalKey(BackupId),
  }),
);

export type SourceBackupUnavailable = {
  readonly Message?: ErrorMessage;
  readonly BackupId?: BackupId;
};

export const DeleteBackupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupId: BackupId,
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
  }),
);

export type DeleteBackupRequest = {
  readonly BackupId: BackupId;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const BackupBeingCopied = SourceBackupUnavailable;

export type BackupBeingCopied = {
  readonly Message?: ErrorMessage;
  readonly BackupId?: BackupId;
};

export const NotServiceResourceError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceARN,
    Message: Schema.optionalKey(ErrorMessage),
  }),
);

export type NotServiceResourceError = {
  readonly ResourceARN: ResourceARN;
  readonly Message?: ErrorMessage;
};

export const ResourceDoesNotSupportTagging = NotServiceResourceError;

export type ResourceDoesNotSupportTagging = {
  readonly ResourceARN: ResourceARN;
  readonly Message?: ErrorMessage;
};

export const ResourceNotFound = NotServiceResourceError;

export type ResourceNotFound = {
  readonly ResourceARN: ResourceARN;
  readonly Message?: ErrorMessage;
};

export const CreateOpenZFSOriginSnapshotConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SnapshotARN: ResourceARN,
      CopyStrategy: OpenZFSCopyStrategy,
    }).annotate({ identifier: "CreateOpenZFSOriginSnapshotConfiguration" }),
  );

export type CreateOpenZFSOriginSnapshotConfiguration = {
  readonly SnapshotARN: ResourceARN;
  readonly CopyStrategy: OpenZFSCopyStrategy;
};

export const OpenZFSOriginSnapshotConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SnapshotARN: Schema.optionalKey(ResourceARN),
      CopyStrategy: Schema.optionalKey(OpenZFSCopyStrategy),
    }).annotate({ identifier: "OpenZFSOriginSnapshotConfiguration" }),
  );

export type OpenZFSOriginSnapshotConfiguration = {
  readonly SnapshotARN?: ResourceARN;
  readonly CopyStrategy?: OpenZFSCopyStrategy;
};

export const CopySnapshotAndUpdateVolumeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      VolumeId: VolumeId,
      SourceSnapshotARN: ResourceARN,
      CopyStrategy: Schema.optionalKey(OpenZFSCopyStrategy),
      Options: Schema.optionalKey(Schema.Array(UpdateOpenZFSVolumeOption)),
    }),
  );

export type CopySnapshotAndUpdateVolumeRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly VolumeId: VolumeId;
  readonly SourceSnapshotARN: ResourceARN;
  readonly CopyStrategy?: OpenZFSCopyStrategy;
  readonly Options?: ReadonlyArray<UpdateOpenZFSVolumeOption>;
};

export const DetachAndDeleteS3AccessPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      Name: S3AccessPointAttachmentName,
    }),
  );

export type DetachAndDeleteS3AccessPointRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Name: S3AccessPointAttachmentName;
};

export const InvalidAccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.optionalKey(ErrorCode),
    Message: Schema.optionalKey(ErrorMessage),
  }),
);

export type InvalidAccessPoint = {
  readonly ErrorCode?: ErrorCode;
  readonly Message?: ErrorMessage;
};

export const InvalidRequest = InvalidAccessPoint;

export type InvalidRequest = {
  readonly ErrorCode?: ErrorCode;
  readonly Message?: ErrorMessage;
};

export const TooManyAccessPoints = InvalidAccessPoint;

export type TooManyAccessPoints = {
  readonly ErrorCode?: ErrorCode;
  readonly Message?: ErrorMessage;
};

export const AccessPointAlreadyOwnedByYou = InvalidAccessPoint;

export type AccessPointAlreadyOwnedByYou = {
  readonly ErrorCode?: ErrorCode;
  readonly Message?: ErrorMessage;
};

export const InvalidNetworkSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
    InvalidSubnetId: Schema.optionalKey(SubnetId),
    InvalidSecurityGroupId: Schema.optionalKey(SecurityGroupId),
    InvalidRouteTableId: Schema.optionalKey(RouteTableId),
  }),
);

export type InvalidNetworkSettings = {
  readonly Message?: ErrorMessage;
  readonly InvalidSubnetId?: SubnetId;
  readonly InvalidSecurityGroupId?: SecurityGroupId;
  readonly InvalidRouteTableId?: RouteTableId;
};

export const ActiveDirectoryError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActiveDirectoryId: DirectoryId,
    Type: Schema.optionalKey(ActiveDirectoryErrorType),
    Message: Schema.optionalKey(ErrorMessage),
  }),
);

export type ActiveDirectoryError = {
  readonly ActiveDirectoryId: DirectoryId;
  readonly Type?: ActiveDirectoryErrorType;
  readonly Message?: ErrorMessage;
};

export const DeleteBackupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupId: Schema.optionalKey(BackupId),
    Lifecycle: Schema.optionalKey(BackupLifecycle),
  }),
);

export type DeleteBackupResponse = {
  readonly BackupId?: BackupId;
  readonly Lifecycle?: BackupLifecycle;
};

export const DeleteDataRepositoryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationId: DataRepositoryAssociationId,
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      DeleteDataInFileSystem: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteDataRepositoryAssociationRequest = {
  readonly AssociationId: DataRepositoryAssociationId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly DeleteDataInFileSystem?: typeof Schema.Boolean.Type;
};

export const DeleteDataRepositoryAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationId: Schema.optionalKey(DataRepositoryAssociationId),
      Lifecycle: Schema.optionalKey(DataRepositoryLifecycle),
      DeleteDataInFileSystem: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteDataRepositoryAssociationResponse = {
  readonly AssociationId?: DataRepositoryAssociationId;
  readonly Lifecycle?: DataRepositoryLifecycle;
  readonly DeleteDataInFileSystem?: typeof Schema.Boolean.Type;
};

export const DeleteFileCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileCacheId: FileCacheId,
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
  }),
);

export type DeleteFileCacheRequest = {
  readonly FileCacheId: FileCacheId;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const DeleteFileCacheResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileCacheId: Schema.optionalKey(FileCacheId),
    Lifecycle: Schema.optionalKey(FileCacheLifecycle),
  }),
);

export type DeleteFileCacheResponse = {
  readonly FileCacheId?: FileCacheId;
  readonly Lifecycle?: FileCacheLifecycle;
};

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    SnapshotId: SnapshotId,
  }),
);

export type DeleteSnapshotRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SnapshotId: SnapshotId;
};

export const UpdateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    Name: SnapshotName,
    SnapshotId: SnapshotId,
  }),
);

export type UpdateSnapshotRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Name: SnapshotName;
  readonly SnapshotId: SnapshotId;
};

export const DeleteSnapshotResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SnapshotId: Schema.optionalKey(SnapshotId),
    Lifecycle: Schema.optionalKey(SnapshotLifecycle),
  }),
);

export type DeleteSnapshotResponse = {
  readonly SnapshotId?: SnapshotId;
  readonly Lifecycle?: SnapshotLifecycle;
};

export const DeleteStorageVirtualMachineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      StorageVirtualMachineId: StorageVirtualMachineId,
    }),
  );

export type DeleteStorageVirtualMachineRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly StorageVirtualMachineId: StorageVirtualMachineId;
};

export const DeleteStorageVirtualMachineResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StorageVirtualMachineId: Schema.optionalKey(StorageVirtualMachineId),
      Lifecycle: Schema.optionalKey(StorageVirtualMachineLifecycle),
    }),
  );

export type DeleteStorageVirtualMachineResponse = {
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly Lifecycle?: StorageVirtualMachineLifecycle;
};

export const DescribeFileCachesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileCacheIds: Schema.optionalKey(
      Schema.Array(FileCacheId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeFileCachesRequest = {
  readonly FileCacheIds?: ReadonlyArray<FileCacheId>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeFileSystemAliasesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      FileSystemId: FileSystemId,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeFileSystemAliasesRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId: FileSystemId;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeFileSystemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemIds: Schema.optionalKey(
      Schema.Array(FileSystemId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeFileSystemsRequest = {
  readonly FileSystemIds?: ReadonlyArray<FileSystemId>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceARN,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceARN: ResourceARN;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeSharedVpcConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EnableFsxRouteTableUpdatesFromParticipantAccounts:
        Schema.optionalKey(VerboseFlag),
    }),
  );

export type DescribeSharedVpcConfigurationResponse = {
  readonly EnableFsxRouteTableUpdatesFromParticipantAccounts?: VerboseFlag;
};

export const UpdateSharedVpcConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EnableFsxRouteTableUpdatesFromParticipantAccounts:
        Schema.optionalKey(VerboseFlag),
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    }),
  );

export type UpdateSharedVpcConfigurationRequest = {
  readonly EnableFsxRouteTableUpdatesFromParticipantAccounts?: VerboseFlag;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const UpdateSharedVpcConfigurationResponse =
  DescribeSharedVpcConfigurationResponse;

export type UpdateSharedVpcConfigurationResponse = {
  readonly EnableFsxRouteTableUpdatesFromParticipantAccounts?: VerboseFlag;
};

export const DetachAndDeleteS3AccessPointResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Lifecycle: Schema.optionalKey(S3AccessPointAttachmentLifecycle),
      Name: Schema.optionalKey(S3AccessPointAttachmentName),
    }),
  );

export type DetachAndDeleteS3AccessPointResponse = {
  readonly Lifecycle?: S3AccessPointAttachmentLifecycle;
  readonly Name?: S3AccessPointAttachmentName;
};

export const RestoreVolumeFromSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      VolumeId: VolumeId,
      SnapshotId: SnapshotId,
      Options: Schema.optionalKey(
        Schema.Array(RestoreOpenZFSVolumeOption).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
    }),
  );

export type RestoreVolumeFromSnapshotRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly VolumeId: VolumeId;
  readonly SnapshotId: SnapshotId;
  readonly Options?: ReadonlyArray<RestoreOpenZFSVolumeOption>;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceARN,
    TagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: ResourceARN;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const Alias = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(AlternateDNSName),
    Lifecycle: Schema.optionalKey(AliasLifecycle),
  }).annotate({ identifier: "Alias" }),
);

export type Alias = {
  readonly Name?: AlternateDNSName;
  readonly Lifecycle?: AliasLifecycle;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const CompletionReport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    Path: Schema.optionalKey(ArchivePath),
    Format: Schema.optionalKey(ReportFormat),
    Scope: Schema.optionalKey(ReportScope),
  }).annotate({ identifier: "CompletionReport" }),
);

export type CompletionReport = {
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly Path?: ArchivePath;
  readonly Format?: ReportFormat;
  readonly Scope?: ReportScope;
};

export const UpdateFileCacheLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
    }).annotate({ identifier: "UpdateFileCacheLustreConfiguration" }),
  );

export type UpdateFileCacheLustreConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
};

export const CreateFileCacheLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PerUnitStorageThroughput: Schema.Number.annotate({
        format: "int32",
      }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(12).annotate({
          expected: "a value greater than or equal to 12",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      DeploymentType: FileCacheLustreDeploymentType,
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      MetadataConfiguration: FileCacheLustreMetadataConfiguration,
    }).annotate({ identifier: "CreateFileCacheLustreConfiguration" }),
  );

export type CreateFileCacheLustreConfiguration = {
  readonly PerUnitStorageThroughput: typeof Schema.Number.Type;
  readonly DeploymentType: FileCacheLustreDeploymentType;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly MetadataConfiguration: FileCacheLustreMetadataConfiguration;
};

export const S3AccessPointVpcConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VpcId: Schema.optionalKey(VpcId),
    }).annotate({ identifier: "S3AccessPointVpcConfiguration" }),
);

export type S3AccessPointVpcConfiguration = {
  readonly VpcId?: VpcId;
};

export const DeleteVolumeOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Options: Schema.optionalKey(
        Schema.Array(DeleteOpenZFSVolumeOption).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    }).annotate({ identifier: "DeleteVolumeOpenZFSConfiguration" }),
  );

export type DeleteVolumeOpenZFSConfiguration = {
  readonly Options?: ReadonlyArray<DeleteOpenZFSVolumeOption>;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(FilterName),
    Values: Schema.optionalKey(
      Schema.Array(FilterValue).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly Name?: FilterName;
  readonly Values?: ReadonlyArray<FilterValue>;
};

export const DataRepositoryTaskFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(DataRepositoryTaskFilterName),
    Values: Schema.optionalKey(
      Schema.Array(DataRepositoryTaskFilterValue).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }).annotate({ identifier: "DataRepositoryTaskFilter" }),
);

export type DataRepositoryTaskFilter = {
  readonly Name?: DataRepositoryTaskFilterName;
  readonly Values?: ReadonlyArray<DataRepositoryTaskFilterValue>;
};

export const S3AccessPointAttachmentsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: Schema.optionalKey(S3AccessPointAttachmentsFilterName),
      Values: Schema.optionalKey(
        Schema.Array(S3AccessPointAttachmentsFilterValue).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
    }).annotate({ identifier: "S3AccessPointAttachmentsFilter" }),
);

export type S3AccessPointAttachmentsFilter = {
  readonly Name?: S3AccessPointAttachmentsFilterName;
  readonly Values?: ReadonlyArray<S3AccessPointAttachmentsFilterValue>;
};

export const SnapshotFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(SnapshotFilterName),
    Values: Schema.optionalKey(
      Schema.Array(SnapshotFilterValue).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }).annotate({ identifier: "SnapshotFilter" }),
);

export type SnapshotFilter = {
  readonly Name?: SnapshotFilterName;
  readonly Values?: ReadonlyArray<SnapshotFilterValue>;
};

export const StorageVirtualMachineFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: Schema.optionalKey(StorageVirtualMachineFilterName),
      Values: Schema.optionalKey(
        Schema.Array(StorageVirtualMachineFilterValue).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
    }).annotate({ identifier: "StorageVirtualMachineFilter" }),
);

export type StorageVirtualMachineFilter = {
  readonly Name?: StorageVirtualMachineFilterName;
  readonly Values?: ReadonlyArray<StorageVirtualMachineFilterValue>;
};

export const VolumeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(VolumeFilterName),
    Values: Schema.optionalKey(
      Schema.Array(VolumeFilterValue).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }).annotate({ identifier: "VolumeFilter" }),
);

export type VolumeFilter = {
  readonly Name?: VolumeFilterName;
  readonly Values?: ReadonlyArray<VolumeFilterValue>;
};

export const ActiveDirectoryBackupAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DomainName: Schema.optionalKey(ActiveDirectoryFullyQualifiedName),
      ActiveDirectoryId: Schema.optionalKey(DirectoryId),
      ResourceARN: Schema.optionalKey(ResourceARN),
    }).annotate({ identifier: "ActiveDirectoryBackupAttributes" }),
);

export type ActiveDirectoryBackupAttributes = {
  readonly DomainName?: ActiveDirectoryFullyQualifiedName;
  readonly ActiveDirectoryId?: DirectoryId;
  readonly ResourceARN?: ResourceARN;
};

export const OpenZFSFileSystemIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: OpenZFSFileSystemUserType,
    PosixUser: Schema.optionalKey(OpenZFSPosixFileSystemUser),
  }).annotate({ identifier: "OpenZFSFileSystemIdentity" }),
);

export type OpenZFSFileSystemIdentity = {
  readonly Type: OpenZFSFileSystemUserType;
  readonly PosixUser?: OpenZFSPosixFileSystemUser;
};

export const WindowsFsrmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FsrmServiceEnabled: Schema.Boolean,
    EventLogDestination: Schema.optionalKey(GeneralARN),
  }).annotate({ identifier: "WindowsFsrmConfiguration" }),
);

export type WindowsFsrmConfiguration = {
  readonly FsrmServiceEnabled: typeof Schema.Boolean.Type;
  readonly EventLogDestination?: GeneralARN;
};

export const AutoImportPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Events: Schema.optionalKey(
      Schema.Array(EventType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
  }).annotate({ identifier: "AutoImportPolicy" }),
);

export type AutoImportPolicy = {
  readonly Events?: ReadonlyArray<EventType>;
};

export const AutoExportPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Events: Schema.optionalKey(
      Schema.Array(EventType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
  }).annotate({ identifier: "AutoExportPolicy" }),
);

export type AutoExportPolicy = {
  readonly Events?: ReadonlyArray<EventType>;
};

export const FileCacheNFSConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Version: NfsVersion,
    DnsIps: Schema.optionalKey(
      Schema.Array(IpAddress).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "FileCacheNFSConfiguration" }),
);

export type FileCacheNFSConfiguration = {
  readonly Version: NfsVersion;
  readonly DnsIps?: ReadonlyArray<IpAddress>;
};

export const SvmEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DNSName: Schema.optionalKey(DNSName),
    IpAddresses: Schema.optionalKey(
      Schema.Array(IpAddress).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(24).annotate({
          expected: "a value with a length of at most 24",
        }),
      ),
    ),
    Ipv6Addresses: Schema.optionalKey(
      Schema.Array(IpAddress).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(24).annotate({
          expected: "a value with a length of at most 24",
        }),
      ),
    ),
  }).annotate({ identifier: "SvmEndpoint" }),
);

export type SvmEndpoint = {
  readonly DNSName?: DNSName;
  readonly IpAddresses?: ReadonlyArray<IpAddress>;
  readonly Ipv6Addresses?: ReadonlyArray<IpAddress>;
};

export const FileSystemEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DNSName: Schema.optionalKey(DNSName),
    IpAddresses: Schema.optionalKey(
      Schema.Array(IpAddress).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(24).annotate({
          expected: "a value with a length of at most 24",
        }),
      ),
    ),
    Ipv6Addresses: Schema.optionalKey(
      Schema.Array(IpAddress).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(24).annotate({
          expected: "a value with a length of at most 24",
        }),
      ),
    ),
  }).annotate({ identifier: "FileSystemEndpoint" }),
);

export type FileSystemEndpoint = {
  readonly DNSName?: DNSName;
  readonly IpAddresses?: ReadonlyArray<IpAddress>;
  readonly Ipv6Addresses?: ReadonlyArray<IpAddress>;
};

export const DurationSinceLastAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Unit: Schema.optionalKey(Unit),
    Value: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "DurationSinceLastAccess" }),
);

export type DurationSinceLastAccess = {
  readonly Unit?: Unit;
  readonly Value?: typeof Schema.Number.Type;
};

export const SelfManagedActiveDirectoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainName: ActiveDirectoryFullyQualifiedName,
      OrganizationalUnitDistinguishedName: Schema.optionalKey(
        OrganizationalUnitDistinguishedName,
      ),
      FileSystemAdministratorsGroup: Schema.optionalKey(
        FileSystemAdministratorsGroupName,
      ),
      UserName: Schema.optionalKey(DirectoryUserName),
      Password: Schema.optionalKey(DirectoryPassword),
      DnsIps: Schema.Array(IpAddress).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
      DomainJoinServiceAccountSecret: Schema.optionalKey(
        CustomerSecretsManagerARN,
      ),
    }).annotate({ identifier: "SelfManagedActiveDirectoryConfiguration" }),
  );

export type SelfManagedActiveDirectoryConfiguration = {
  readonly DomainName: ActiveDirectoryFullyQualifiedName;
  readonly OrganizationalUnitDistinguishedName?: OrganizationalUnitDistinguishedName;
  readonly FileSystemAdministratorsGroup?: FileSystemAdministratorsGroupName;
  readonly UserName?: DirectoryUserName;
  readonly Password?: DirectoryPassword;
  readonly DnsIps: ReadonlyArray<IpAddress>;
  readonly DomainJoinServiceAccountSecret?: CustomerSecretsManagerARN;
};

export const SelfManagedActiveDirectoryConfigurationUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserName: Schema.optionalKey(DirectoryUserName),
      Password: Schema.optionalKey(DirectoryPassword),
      DnsIps: Schema.optionalKey(
        Schema.Array(IpAddress).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      ),
      DomainName: Schema.optionalKey(ActiveDirectoryFullyQualifiedName),
      OrganizationalUnitDistinguishedName: Schema.optionalKey(
        OrganizationalUnitDistinguishedName,
      ),
      FileSystemAdministratorsGroup: Schema.optionalKey(
        FileSystemAdministratorsGroupName,
      ),
      DomainJoinServiceAccountSecret: Schema.optionalKey(
        CustomerSecretsManagerARN,
      ),
    }).annotate({
      identifier: "SelfManagedActiveDirectoryConfigurationUpdates",
    }),
  );

export type SelfManagedActiveDirectoryConfigurationUpdates = {
  readonly UserName?: DirectoryUserName;
  readonly Password?: DirectoryPassword;
  readonly DnsIps?: ReadonlyArray<IpAddress>;
  readonly DomainName?: ActiveDirectoryFullyQualifiedName;
  readonly OrganizationalUnitDistinguishedName?: OrganizationalUnitDistinguishedName;
  readonly FileSystemAdministratorsGroup?: FileSystemAdministratorsGroupName;
  readonly DomainJoinServiceAccountSecret?: CustomerSecretsManagerARN;
};

export const SelfManagedActiveDirectoryAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DomainName: Schema.optionalKey(ActiveDirectoryFullyQualifiedName),
      OrganizationalUnitDistinguishedName: Schema.optionalKey(
        OrganizationalUnitDistinguishedName,
      ),
      FileSystemAdministratorsGroup: Schema.optionalKey(
        FileSystemAdministratorsGroupName,
      ),
      UserName: Schema.optionalKey(DirectoryUserName),
      DnsIps: Schema.optionalKey(
        Schema.Array(IpAddress).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      ),
      DomainJoinServiceAccountSecret: Schema.optionalKey(
        CustomerSecretsManagerARN,
      ),
    }).annotate({ identifier: "SelfManagedActiveDirectoryAttributes" }),
  );

export type SelfManagedActiveDirectoryAttributes = {
  readonly DomainName?: ActiveDirectoryFullyQualifiedName;
  readonly OrganizationalUnitDistinguishedName?: OrganizationalUnitDistinguishedName;
  readonly FileSystemAdministratorsGroup?: FileSystemAdministratorsGroupName;
  readonly UserName?: DirectoryUserName;
  readonly DnsIps?: ReadonlyArray<IpAddress>;
  readonly DomainJoinServiceAccountSecret?: CustomerSecretsManagerARN;
};

export const WindowsAuditLogCreateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FileAccessAuditLogLevel: WindowsAccessAuditLogLevel,
      FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel,
      AuditLogDestination: Schema.optionalKey(GeneralARN),
    }).annotate({ identifier: "WindowsAuditLogCreateConfiguration" }),
  );

export type WindowsAuditLogCreateConfiguration = {
  readonly FileAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly AuditLogDestination?: GeneralARN;
};

export const WindowsAuditLogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FileAccessAuditLogLevel: WindowsAccessAuditLogLevel,
      FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel,
      AuditLogDestination: Schema.optionalKey(GeneralARN),
    }).annotate({ identifier: "WindowsAuditLogConfiguration" }),
);

export type WindowsAuditLogConfiguration = {
  readonly FileAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly AuditLogDestination?: GeneralARN;
};

export const DiskIopsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Mode: Schema.optionalKey(DiskIopsConfigurationMode),
    Iops: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  }).annotate({ identifier: "DiskIopsConfiguration" }),
);

export type DiskIopsConfiguration = {
  readonly Mode?: DiskIopsConfigurationMode;
  readonly Iops?: typeof Schema.Number.Type;
};

export const LustreLogCreateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Level: LustreAccessAuditLogLevel,
      Destination: Schema.optionalKey(GeneralARN),
    }).annotate({ identifier: "LustreLogCreateConfiguration" }),
);

export type LustreLogCreateConfiguration = {
  readonly Level: LustreAccessAuditLogLevel;
  readonly Destination?: GeneralARN;
};

export const LustreLogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Level: LustreAccessAuditLogLevel,
    Destination: Schema.optionalKey(GeneralARN),
  }).annotate({ identifier: "LustreLogConfiguration" }),
);

export type LustreLogConfiguration = {
  readonly Level: LustreAccessAuditLogLevel;
  readonly Destination?: GeneralARN;
};

export const LustreRootSquashConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RootSquash: Schema.optionalKey(LustreRootSquash),
      NoSquashNids: Schema.optionalKey(
        Schema.Array(LustreNoSquashNid).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(64).annotate({
            expected: "a value with a length of at most 64",
          }),
        ),
      ),
    }).annotate({ identifier: "LustreRootSquashConfiguration" }),
);

export type LustreRootSquashConfiguration = {
  readonly RootSquash?: LustreRootSquash;
  readonly NoSquashNids?: ReadonlyArray<LustreNoSquashNid>;
};

export const CreateFileSystemLustreMetadataConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Iops: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1500).annotate({
            expected: "a value greater than or equal to 1500",
          }),
          Schema.isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
      Mode: MetadataConfigurationMode,
    }).annotate({ identifier: "CreateFileSystemLustreMetadataConfiguration" }),
  );

export type CreateFileSystemLustreMetadataConfiguration = {
  readonly Iops?: typeof Schema.Number.Type;
  readonly Mode: MetadataConfigurationMode;
};

export const UpdateFileSystemLustreMetadataConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Iops: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1500).annotate({
            expected: "a value greater than or equal to 1500",
          }),
          Schema.isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
      Mode: Schema.optionalKey(MetadataConfigurationMode),
    }).annotate({ identifier: "UpdateFileSystemLustreMetadataConfiguration" }),
  );

export type UpdateFileSystemLustreMetadataConfiguration = {
  readonly Iops?: typeof Schema.Number.Type;
  readonly Mode?: MetadataConfigurationMode;
};

export const FileSystemLustreMetadataConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Iops: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1500).annotate({
            expected: "a value greater than or equal to 1500",
          }),
          Schema.isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
      Mode: MetadataConfigurationMode,
    }).annotate({ identifier: "FileSystemLustreMetadataConfiguration" }),
  );

export type FileSystemLustreMetadataConfiguration = {
  readonly Iops?: typeof Schema.Number.Type;
  readonly Mode: MetadataConfigurationMode;
};

export const LustreReadCacheConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SizingMode: Schema.optionalKey(LustreReadCacheSizingMode),
      SizeGiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    }).annotate({ identifier: "LustreReadCacheConfiguration" }),
);

export type LustreReadCacheConfiguration = {
  readonly SizingMode?: LustreReadCacheSizingMode;
  readonly SizeGiB?: typeof Schema.Number.Type;
};

export const OpenZFSReadCacheConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SizingMode: Schema.optionalKey(OpenZFSReadCacheSizingMode),
      SizeGiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    }).annotate({ identifier: "OpenZFSReadCacheConfiguration" }),
);

export type OpenZFSReadCacheConfiguration = {
  readonly SizingMode?: OpenZFSReadCacheSizingMode;
  readonly SizeGiB?: typeof Schema.Number.Type;
};

export const TieringPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CoolingPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema.isLessThanOrEqualTo(183).annotate({
          expected: "a value less than or equal to 183",
        }),
      ),
    ),
    Name: Schema.optionalKey(TieringPolicyName),
  }).annotate({ identifier: "TieringPolicy" }),
);

export type TieringPolicy = {
  readonly CoolingPeriod?: typeof Schema.Number.Type;
  readonly Name?: TieringPolicyName;
};

export const CreateAggregateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Aggregates: Schema.optionalKey(
        Schema.Array(Aggregate).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(6).annotate({
            expected: "a value with a length of at most 6",
          }),
        ),
      ),
      ConstituentsPerAggregate: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    }).annotate({ identifier: "CreateAggregateConfiguration" }),
);

export type CreateAggregateConfiguration = {
  readonly Aggregates?: ReadonlyArray<Aggregate>;
  readonly ConstituentsPerAggregate?: typeof Schema.Number.Type;
};

export const AggregateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Aggregates: Schema.optionalKey(
      Schema.Array(Aggregate).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
    ),
    TotalConstituents: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }).annotate({ identifier: "AggregateConfiguration" }),
);

export type AggregateConfiguration = {
  readonly Aggregates?: ReadonlyArray<Aggregate>;
  readonly TotalConstituents?: typeof Schema.Number.Type;
};

export const OpenZFSUserOrGroupQuota = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: OpenZFSQuotaType,
    Id: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    StorageCapacityQuotaGiB: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }).annotate({ identifier: "OpenZFSUserOrGroupQuota" }),
);

export type OpenZFSUserOrGroupQuota = {
  readonly Type: OpenZFSQuotaType;
  readonly Id: typeof Schema.Number.Type;
  readonly StorageCapacityQuotaGiB: typeof Schema.Number.Type;
};

export const OntapUnixFileSystemUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: OntapFileSystemUserName,
  }).annotate({ identifier: "OntapUnixFileSystemUser" }),
);

export type OntapUnixFileSystemUser = {
  readonly Name: OntapFileSystemUserName;
};

export const OntapWindowsFileSystemUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: OntapFileSystemUserName,
  }).annotate({ identifier: "OntapWindowsFileSystemUser" }),
);

export type OntapWindowsFileSystemUser = {
  readonly Name: OntapFileSystemUserName;
};

export const AutocommitPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: AutocommitPeriodType,
    Value: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "AutocommitPeriod" }),
);

export type AutocommitPeriod = {
  readonly Type: AutocommitPeriodType;
  readonly Value?: typeof Schema.Number.Type;
};

export const OpenZFSClientConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Clients: OpenZFSClients,
    Options: Schema.Array(OpenZFSNfsExportOption).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
  }).annotate({ identifier: "OpenZFSClientConfiguration" }),
);

export type OpenZFSClientConfiguration = {
  readonly Clients: OpenZFSClients;
  readonly Options: ReadonlyArray<OpenZFSNfsExportOption>;
};

export const RetentionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: RetentionPeriodType,
    Value: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "RetentionPeriod" }),
);

export type RetentionPeriod = {
  readonly Type: RetentionPeriodType;
  readonly Value?: typeof Schema.Number.Type;
};

export const DataRepositoryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Lifecycle: Schema.optionalKey(DataRepositoryLifecycle),
      ImportPath: Schema.optionalKey(ArchivePath),
      ExportPath: Schema.optionalKey(ArchivePath),
      ImportedFileChunkSize: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(512000).annotate({
            expected: "a value less than or equal to 512000",
          }),
        ),
      ),
      AutoImportPolicy: Schema.optionalKey(AutoImportPolicyType),
      FailureDetails: Schema.optionalKey(DataRepositoryFailureDetails),
    }).annotate({ identifier: "DataRepositoryConfiguration" }),
);

export type DataRepositoryConfiguration = {
  readonly Lifecycle?: DataRepositoryLifecycle;
  readonly ImportPath?: ArchivePath;
  readonly ExportPath?: ArchivePath;
  readonly ImportedFileChunkSize?: typeof Schema.Number.Type;
  readonly AutoImportPolicy?: AutoImportPolicyType;
  readonly FailureDetails?: DataRepositoryFailureDetails;
};

export const AssociateFileSystemAliasesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Aliases: Schema.optionalKey(
        Schema.Array(Alias).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type AssociateFileSystemAliasesResponse = {
  readonly Aliases?: ReadonlyArray<Alias>;
};

export const DescribeFileSystemAliasesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Aliases: Schema.optionalKey(
        Schema.Array(Alias).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeFileSystemAliasesResponse = {
  readonly Aliases?: ReadonlyArray<Alias>;
  readonly NextToken?: NextToken;
};

export const DisassociateFileSystemAliasesResponse =
  AssociateFileSystemAliasesResponse;

export type DisassociateFileSystemAliasesResponse = {
  readonly Aliases?: ReadonlyArray<Alias>;
};

export const CopyBackupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    SourceBackupId: SourceBackupId,
    SourceRegion: Schema.optionalKey(Region),
    KmsKeyId: Schema.optionalKey(KmsKeyId),
    CopyTags: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type CopyBackupRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SourceBackupId: SourceBackupId;
  readonly SourceRegion?: Region;
  readonly KmsKeyId?: KmsKeyId;
  readonly CopyTags?: typeof Schema.Boolean.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateBackupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: Schema.optionalKey(FileSystemId),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    VolumeId: Schema.optionalKey(VolumeId),
  }),
);

export type CreateBackupRequest = {
  readonly FileSystemId?: FileSystemId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly VolumeId?: VolumeId;
};

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    Name: SnapshotName,
    VolumeId: VolumeId,
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type CreateSnapshotRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Name: SnapshotName;
  readonly VolumeId: VolumeId;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NextToken?: NextToken;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceARN,
    Tags: Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: ResourceARN;
  readonly Tags: ReadonlyArray<Tag>;
};

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: Schema.optionalKey(ResourceARN),
    SnapshotId: Schema.optionalKey(SnapshotId),
    Name: Schema.optionalKey(SnapshotName),
    VolumeId: Schema.optionalKey(VolumeId),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Lifecycle: Schema.optionalKey(SnapshotLifecycle),
    LifecycleTransitionReason: Schema.optionalKey(LifecycleTransitionReason),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    AdministrativeActions: Schema.optionalKey(
      Schema.Array(
        Schema.suspend(
          (): Schema.Codec<AdministrativeAction> => AdministrativeAction,
        ),
      ).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "Snapshot" }),
);

export type Snapshot = {
  readonly ResourceARN?: ResourceARN;
  readonly SnapshotId?: SnapshotId;
  readonly Name?: SnapshotName;
  readonly VolumeId?: VolumeId;
  readonly CreationTime?: typeof Schema.Number.Type;
  readonly Lifecycle?: SnapshotLifecycle;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AdministrativeActions?: ReadonlyArray<AdministrativeAction>;
};

export const DeleteFileSystemWindowsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SkipFinalBackup: Schema.optionalKey(Schema.Boolean),
      FinalBackupTags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }).annotate({ identifier: "DeleteFileSystemWindowsConfiguration" }),
  );

export type DeleteFileSystemWindowsConfiguration = {
  readonly SkipFinalBackup?: typeof Schema.Boolean.Type;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteFileSystemLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SkipFinalBackup: Schema.optionalKey(Schema.Boolean),
      FinalBackupTags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }).annotate({ identifier: "DeleteFileSystemLustreConfiguration" }),
  );

export type DeleteFileSystemLustreConfiguration = {
  readonly SkipFinalBackup?: typeof Schema.Boolean.Type;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteFileSystemOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SkipFinalBackup: Schema.optionalKey(Schema.Boolean),
      FinalBackupTags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      Options: Schema.optionalKey(
        Schema.Array(DeleteFileSystemOpenZFSOption).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    }).annotate({ identifier: "DeleteFileSystemOpenZFSConfiguration" }),
  );

export type DeleteFileSystemOpenZFSConfiguration = {
  readonly SkipFinalBackup?: typeof Schema.Boolean.Type;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
  readonly Options?: ReadonlyArray<DeleteFileSystemOpenZFSOption>;
};

export const DeleteFileSystemWindowsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FinalBackupId: Schema.optionalKey(BackupId),
      FinalBackupTags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }).annotate({ identifier: "DeleteFileSystemWindowsResponse" }),
);

export type DeleteFileSystemWindowsResponse = {
  readonly FinalBackupId?: BackupId;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteFileSystemLustreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FinalBackupId: Schema.optionalKey(BackupId),
      FinalBackupTags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }).annotate({ identifier: "DeleteFileSystemLustreResponse" }),
);

export type DeleteFileSystemLustreResponse = {
  readonly FinalBackupId?: BackupId;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteFileSystemOpenZFSResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FinalBackupId: Schema.optionalKey(BackupId),
      FinalBackupTags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }).annotate({ identifier: "DeleteFileSystemOpenZFSResponse" }),
);

export type DeleteFileSystemOpenZFSResponse = {
  readonly FinalBackupId?: BackupId;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteVolumeOntapConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SkipFinalBackup: Schema.optionalKey(Schema.Boolean),
      FinalBackupTags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      BypassSnaplockEnterpriseRetention: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "DeleteVolumeOntapConfiguration" }),
);

export type DeleteVolumeOntapConfiguration = {
  readonly SkipFinalBackup?: typeof Schema.Boolean.Type;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
  readonly BypassSnaplockEnterpriseRetention?: typeof Schema.Boolean.Type;
};

export const DeleteVolumeOntapResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FinalBackupId: Schema.optionalKey(BackupId),
    FinalBackupTags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "DeleteVolumeOntapResponse" }),
);

export type DeleteVolumeOntapResponse = {
  readonly FinalBackupId?: BackupId;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const UpdateFileCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileCacheId: FileCacheId,
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    LustreConfiguration: Schema.optionalKey(UpdateFileCacheLustreConfiguration),
  }),
);

export type UpdateFileCacheRequest = {
  readonly FileCacheId: FileCacheId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly LustreConfiguration?: UpdateFileCacheLustreConfiguration;
};

export const CreateAndAttachS3AccessPointS3Configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VpcConfiguration: Schema.optionalKey(S3AccessPointVpcConfiguration),
      Policy: Schema.optionalKey(AccessPointPolicy),
    }).annotate({ identifier: "CreateAndAttachS3AccessPointS3Configuration" }),
  );

export type CreateAndAttachS3AccessPointS3Configuration = {
  readonly VpcConfiguration?: S3AccessPointVpcConfiguration;
  readonly Policy?: AccessPointPolicy;
};

export const S3AccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: Schema.optionalKey(GeneralARN),
    Alias: Schema.optionalKey(S3AccessPointAlias),
    VpcConfiguration: Schema.optionalKey(S3AccessPointVpcConfiguration),
  }).annotate({ identifier: "S3AccessPoint" }),
);

export type S3AccessPoint = {
  readonly ResourceARN?: GeneralARN;
  readonly Alias?: S3AccessPointAlias;
  readonly VpcConfiguration?: S3AccessPointVpcConfiguration;
};

export const DescribeBackupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupIds: Schema.optionalKey(
      Schema.Array(BackupId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Filters: Schema.optionalKey(
      Schema.Array(Filter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeBackupsRequest = {
  readonly BackupIds?: ReadonlyArray<BackupId>;
  readonly Filters?: ReadonlyArray<Filter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeDataRepositoryAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationIds: Schema.optionalKey(
        Schema.Array(DataRepositoryAssociationId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      Filters: Schema.optionalKey(
        Schema.Array(Filter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeDataRepositoryAssociationsRequest = {
  readonly AssociationIds?: ReadonlyArray<DataRepositoryAssociationId>;
  readonly Filters?: ReadonlyArray<Filter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeDataRepositoryTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TaskIds: Schema.optionalKey(
        Schema.Array(TaskId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      Filters: Schema.optionalKey(
        Schema.Array(DataRepositoryTaskFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeDataRepositoryTasksRequest = {
  readonly TaskIds?: ReadonlyArray<TaskId>;
  readonly Filters?: ReadonlyArray<DataRepositoryTaskFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeS3AccessPointAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Names: Schema.optionalKey(
        Schema.Array(S3AccessPointAttachmentName).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      Filters: Schema.optionalKey(
        Schema.Array(S3AccessPointAttachmentsFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeS3AccessPointAttachmentsRequest = {
  readonly Names?: ReadonlyArray<S3AccessPointAttachmentName>;
  readonly Filters?: ReadonlyArray<S3AccessPointAttachmentsFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SnapshotIds: Schema.optionalKey(
      Schema.Array(SnapshotId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Filters: Schema.optionalKey(
      Schema.Array(SnapshotFilter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
    IncludeShared: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DescribeSnapshotsRequest = {
  readonly SnapshotIds?: ReadonlyArray<SnapshotId>;
  readonly Filters?: ReadonlyArray<SnapshotFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
  readonly IncludeShared?: typeof Schema.Boolean.Type;
};

export const DescribeStorageVirtualMachinesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StorageVirtualMachineIds: Schema.optionalKey(
        Schema.Array(StorageVirtualMachineId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      Filters: Schema.optionalKey(
        Schema.Array(StorageVirtualMachineFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeStorageVirtualMachinesRequest = {
  readonly StorageVirtualMachineIds?: ReadonlyArray<StorageVirtualMachineId>;
  readonly Filters?: ReadonlyArray<StorageVirtualMachineFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeVolumesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VolumeIds: Schema.optionalKey(
      Schema.Array(VolumeId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Filters: Schema.optionalKey(
      Schema.Array(VolumeFilter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeVolumesRequest = {
  readonly VolumeIds?: ReadonlyArray<VolumeId>;
  readonly Filters?: ReadonlyArray<VolumeFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: NextToken;
};

export const CreateAndAttachS3AccessPointOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VolumeId: VolumeId,
      FileSystemIdentity: OpenZFSFileSystemIdentity,
    }).annotate({
      identifier: "CreateAndAttachS3AccessPointOpenZFSConfiguration",
    }),
  );

export type CreateAndAttachS3AccessPointOpenZFSConfiguration = {
  readonly VolumeId: VolumeId;
  readonly FileSystemIdentity: OpenZFSFileSystemIdentity;
};

export const S3AccessPointOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VolumeId: Schema.optionalKey(VolumeId),
      FileSystemIdentity: Schema.optionalKey(OpenZFSFileSystemIdentity),
    }).annotate({ identifier: "S3AccessPointOpenZFSConfiguration" }),
  );

export type S3AccessPointOpenZFSConfiguration = {
  readonly VolumeId?: VolumeId;
  readonly FileSystemIdentity?: OpenZFSFileSystemIdentity;
};

export const S3DataRepositoryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutoImportPolicy: Schema.optionalKey(AutoImportPolicy),
      AutoExportPolicy: Schema.optionalKey(AutoExportPolicy),
    }).annotate({ identifier: "S3DataRepositoryConfiguration" }),
);

export type S3DataRepositoryConfiguration = {
  readonly AutoImportPolicy?: AutoImportPolicy;
  readonly AutoExportPolicy?: AutoExportPolicy;
};

export const NFSDataRepositoryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Version: NfsVersion,
      DnsIps: Schema.optionalKey(
        Schema.Array(IpAddress).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      AutoExportPolicy: Schema.optionalKey(AutoExportPolicy),
    }).annotate({ identifier: "NFSDataRepositoryConfiguration" }),
);

export type NFSDataRepositoryConfiguration = {
  readonly Version: NfsVersion;
  readonly DnsIps?: ReadonlyArray<IpAddress>;
  readonly AutoExportPolicy?: AutoExportPolicy;
};

export const FileCacheDataRepositoryAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FileCachePath: Namespace,
      DataRepositoryPath: ArchivePath,
      DataRepositorySubdirectories: Schema.optionalKey(
        Schema.Array(Namespace).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(500).annotate({
            expected: "a value with a length of at most 500",
          }),
        ),
      ),
      NFS: Schema.optionalKey(FileCacheNFSConfiguration),
    }).annotate({ identifier: "FileCacheDataRepositoryAssociation" }),
  );

export type FileCacheDataRepositoryAssociation = {
  readonly FileCachePath: Namespace;
  readonly DataRepositoryPath: ArchivePath;
  readonly DataRepositorySubdirectories?: ReadonlyArray<Namespace>;
  readonly NFS?: FileCacheNFSConfiguration;
};

export const SvmEndpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Iscsi: Schema.optionalKey(SvmEndpoint),
    Management: Schema.optionalKey(SvmEndpoint),
    Nfs: Schema.optionalKey(SvmEndpoint),
    Smb: Schema.optionalKey(SvmEndpoint),
  }).annotate({ identifier: "SvmEndpoints" }),
);

export type SvmEndpoints = {
  readonly Iscsi?: SvmEndpoint;
  readonly Management?: SvmEndpoint;
  readonly Nfs?: SvmEndpoint;
  readonly Smb?: SvmEndpoint;
};

export const FileSystemEndpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Intercluster: Schema.optionalKey(FileSystemEndpoint),
    Management: Schema.optionalKey(FileSystemEndpoint),
  }).annotate({ identifier: "FileSystemEndpoints" }),
);

export type FileSystemEndpoints = {
  readonly Intercluster?: FileSystemEndpoint;
  readonly Management?: FileSystemEndpoint;
};

export const ReleaseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DurationSinceLastAccess: Schema.optionalKey(DurationSinceLastAccess),
  }).annotate({ identifier: "ReleaseConfiguration" }),
);

export type ReleaseConfiguration = {
  readonly DurationSinceLastAccess?: DurationSinceLastAccess;
};

export const CreateSvmActiveDirectoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NetBiosName: NetBiosAlias,
      SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
        SelfManagedActiveDirectoryConfiguration,
      ),
    }).annotate({ identifier: "CreateSvmActiveDirectoryConfiguration" }),
  );

export type CreateSvmActiveDirectoryConfiguration = {
  readonly NetBiosName: NetBiosAlias;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfiguration;
};

export const UpdateSvmActiveDirectoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
        SelfManagedActiveDirectoryConfigurationUpdates,
      ),
      NetBiosName: Schema.optionalKey(NetBiosAlias),
    }).annotate({ identifier: "UpdateSvmActiveDirectoryConfiguration" }),
  );

export type UpdateSvmActiveDirectoryConfiguration = {
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfigurationUpdates;
  readonly NetBiosName?: NetBiosAlias;
};

export const SvmActiveDirectoryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NetBiosName: Schema.optionalKey(NetBiosAlias),
      SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
        SelfManagedActiveDirectoryAttributes,
      ),
    }).annotate({ identifier: "SvmActiveDirectoryConfiguration" }),
);

export type SvmActiveDirectoryConfiguration = {
  readonly NetBiosName?: NetBiosAlias;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryAttributes;
};

export const CreateFileSystemWindowsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ActiveDirectoryId: Schema.optionalKey(DirectoryId),
      SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
        SelfManagedActiveDirectoryConfiguration,
      ),
      DeploymentType: Schema.optionalKey(WindowsDeploymentType),
      PreferredSubnetId: Schema.optionalKey(SubnetId),
      ThroughputCapacity: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
      Aliases: Schema.optionalKey(
        Schema.Array(AlternateDNSName).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      AuditLogConfiguration: Schema.optionalKey(
        WindowsAuditLogCreateConfiguration,
      ),
      DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
      FsrmConfiguration: Schema.optionalKey(WindowsFsrmConfiguration),
    }).annotate({ identifier: "CreateFileSystemWindowsConfiguration" }),
  );

export type CreateFileSystemWindowsConfiguration = {
  readonly ActiveDirectoryId?: DirectoryId;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfiguration;
  readonly DeploymentType?: WindowsDeploymentType;
  readonly PreferredSubnetId?: SubnetId;
  readonly ThroughputCapacity: typeof Schema.Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly Aliases?: ReadonlyArray<AlternateDNSName>;
  readonly AuditLogConfiguration?: WindowsAuditLogCreateConfiguration;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly FsrmConfiguration?: WindowsFsrmConfiguration;
};

export const CreateFileSystemOntapConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      DeploymentType: OntapDeploymentType,
      EndpointIpAddressRange: Schema.optionalKey(IpAddressRange),
      FsxAdminPassword: Schema.optionalKey(AdminPassword),
      DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
      PreferredSubnetId: Schema.optionalKey(SubnetId),
      RouteTableIds: Schema.optionalKey(
        Schema.Array(RouteTableId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      HAPairs: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
      ThroughputCapacityPerHAPair: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      EndpointIpv6AddressRange: Schema.optionalKey(Ipv6AddressRange),
    }).annotate({ identifier: "CreateFileSystemOntapConfiguration" }),
  );

export type CreateFileSystemOntapConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly DeploymentType: OntapDeploymentType;
  readonly EndpointIpAddressRange?: IpAddressRange;
  readonly FsxAdminPassword?: AdminPassword;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly PreferredSubnetId?: SubnetId;
  readonly RouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly HAPairs?: typeof Schema.Number.Type;
  readonly ThroughputCapacityPerHAPair?: typeof Schema.Number.Type;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
};

export const UpdateFileSystemWindowsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
        SelfManagedActiveDirectoryConfigurationUpdates,
      ),
      AuditLogConfiguration: Schema.optionalKey(
        WindowsAuditLogCreateConfiguration,
      ),
      DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
      FsrmConfiguration: Schema.optionalKey(WindowsFsrmConfiguration),
    }).annotate({ identifier: "UpdateFileSystemWindowsConfiguration" }),
  );

export type UpdateFileSystemWindowsConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfigurationUpdates;
  readonly AuditLogConfiguration?: WindowsAuditLogCreateConfiguration;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly FsrmConfiguration?: WindowsFsrmConfiguration;
};

export const UpdateFileSystemOntapConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      FsxAdminPassword: Schema.optionalKey(AdminPassword),
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      AddRouteTableIds: Schema.optionalKey(
        Schema.Array(RouteTableId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      RemoveRouteTableIds: Schema.optionalKey(
        Schema.Array(RouteTableId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      ThroughputCapacityPerHAPair: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      HAPairs: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
      EndpointIpv6AddressRange: Schema.optionalKey(Ipv6AddressRange),
    }).annotate({ identifier: "UpdateFileSystemOntapConfiguration" }),
  );

export type UpdateFileSystemOntapConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly FsxAdminPassword?: AdminPassword;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly AddRouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly RemoveRouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly ThroughputCapacityPerHAPair?: typeof Schema.Number.Type;
  readonly HAPairs?: typeof Schema.Number.Type;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
};

export const WindowsFileSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ActiveDirectoryId: Schema.optionalKey(DirectoryId),
      SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
        SelfManagedActiveDirectoryAttributes,
      ),
      DeploymentType: Schema.optionalKey(WindowsDeploymentType),
      RemoteAdministrationEndpoint: Schema.optionalKey(DNSName),
      PreferredSubnetId: Schema.optionalKey(SubnetId),
      PreferredFileServerIp: Schema.optionalKey(IpAddress),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      MaintenanceOperationsInProgress: Schema.optionalKey(
        Schema.Array(FileSystemMaintenanceOperation).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
      Aliases: Schema.optionalKey(
        Schema.Array(Alias).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      AuditLogConfiguration: Schema.optionalKey(WindowsAuditLogConfiguration),
      DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
      PreferredFileServerIpv6: Schema.optionalKey(IpAddress),
      FsrmConfiguration: Schema.optionalKey(WindowsFsrmConfiguration),
    }).annotate({ identifier: "WindowsFileSystemConfiguration" }),
);

export type WindowsFileSystemConfiguration = {
  readonly ActiveDirectoryId?: DirectoryId;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryAttributes;
  readonly DeploymentType?: WindowsDeploymentType;
  readonly RemoteAdministrationEndpoint?: DNSName;
  readonly PreferredSubnetId?: SubnetId;
  readonly PreferredFileServerIp?: IpAddress;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly MaintenanceOperationsInProgress?: ReadonlyArray<FileSystemMaintenanceOperation>;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly Aliases?: ReadonlyArray<Alias>;
  readonly AuditLogConfiguration?: WindowsAuditLogConfiguration;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly PreferredFileServerIpv6?: IpAddress;
  readonly FsrmConfiguration?: WindowsFsrmConfiguration;
};

export const FileCacheLustreConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PerUnitStorageThroughput: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(12).annotate({
            expected: "a value greater than or equal to 12",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DeploymentType: Schema.optionalKey(FileCacheLustreDeploymentType),
      MountName: Schema.optionalKey(LustreFileSystemMountName),
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      MetadataConfiguration: Schema.optionalKey(
        FileCacheLustreMetadataConfiguration,
      ),
      LogConfiguration: Schema.optionalKey(LustreLogConfiguration),
    }).annotate({ identifier: "FileCacheLustreConfiguration" }),
);

export type FileCacheLustreConfiguration = {
  readonly PerUnitStorageThroughput?: typeof Schema.Number.Type;
  readonly DeploymentType?: FileCacheLustreDeploymentType;
  readonly MountName?: LustreFileSystemMountName;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly MetadataConfiguration?: FileCacheLustreMetadataConfiguration;
  readonly LogConfiguration?: LustreLogConfiguration;
};

export const CreateFileSystemLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      ImportPath: Schema.optionalKey(ArchivePath),
      ExportPath: Schema.optionalKey(ArchivePath),
      ImportedFileChunkSize: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(512000).annotate({
            expected: "a value less than or equal to 512000",
          }),
        ),
      ),
      DeploymentType: Schema.optionalKey(LustreDeploymentType),
      AutoImportPolicy: Schema.optionalKey(AutoImportPolicyType),
      PerUnitStorageThroughput: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(12).annotate({
            expected: "a value greater than or equal to 12",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
      DriveCacheType: Schema.optionalKey(DriveCacheType),
      DataCompressionType: Schema.optionalKey(DataCompressionType),
      EfaEnabled: Schema.optionalKey(Schema.Boolean),
      LogConfiguration: Schema.optionalKey(LustreLogCreateConfiguration),
      RootSquashConfiguration: Schema.optionalKey(
        LustreRootSquashConfiguration,
      ),
      MetadataConfiguration: Schema.optionalKey(
        CreateFileSystemLustreMetadataConfiguration,
      ),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(4000).annotate({
            expected: "a value greater than or equal to 4000",
          }),
          Schema.isLessThanOrEqualTo(2000000).annotate({
            expected: "a value less than or equal to 2000000",
          }),
        ),
      ),
      DataReadCacheConfiguration: Schema.optionalKey(
        LustreReadCacheConfiguration,
      ),
    }).annotate({ identifier: "CreateFileSystemLustreConfiguration" }),
  );

export type CreateFileSystemLustreConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly ImportPath?: ArchivePath;
  readonly ExportPath?: ArchivePath;
  readonly ImportedFileChunkSize?: typeof Schema.Number.Type;
  readonly DeploymentType?: LustreDeploymentType;
  readonly AutoImportPolicy?: AutoImportPolicyType;
  readonly PerUnitStorageThroughput?: typeof Schema.Number.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly DriveCacheType?: DriveCacheType;
  readonly DataCompressionType?: DataCompressionType;
  readonly EfaEnabled?: typeof Schema.Boolean.Type;
  readonly LogConfiguration?: LustreLogCreateConfiguration;
  readonly RootSquashConfiguration?: LustreRootSquashConfiguration;
  readonly MetadataConfiguration?: CreateFileSystemLustreMetadataConfiguration;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly DataReadCacheConfiguration?: LustreReadCacheConfiguration;
};

export const UpdateFileSystemLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      AutoImportPolicy: Schema.optionalKey(AutoImportPolicyType),
      DataCompressionType: Schema.optionalKey(DataCompressionType),
      LogConfiguration: Schema.optionalKey(LustreLogCreateConfiguration),
      RootSquashConfiguration: Schema.optionalKey(
        LustreRootSquashConfiguration,
      ),
      PerUnitStorageThroughput: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(12).annotate({
            expected: "a value greater than or equal to 12",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      MetadataConfiguration: Schema.optionalKey(
        UpdateFileSystemLustreMetadataConfiguration,
      ),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(4000).annotate({
            expected: "a value greater than or equal to 4000",
          }),
          Schema.isLessThanOrEqualTo(2000000).annotate({
            expected: "a value less than or equal to 2000000",
          }),
        ),
      ),
      DataReadCacheConfiguration: Schema.optionalKey(
        LustreReadCacheConfiguration,
      ),
    }).annotate({ identifier: "UpdateFileSystemLustreConfiguration" }),
  );

export type UpdateFileSystemLustreConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly AutoImportPolicy?: AutoImportPolicyType;
  readonly DataCompressionType?: DataCompressionType;
  readonly LogConfiguration?: LustreLogCreateConfiguration;
  readonly RootSquashConfiguration?: LustreRootSquashConfiguration;
  readonly PerUnitStorageThroughput?: typeof Schema.Number.Type;
  readonly MetadataConfiguration?: UpdateFileSystemLustreMetadataConfiguration;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly DataReadCacheConfiguration?: LustreReadCacheConfiguration;
};

export const UpdateFileSystemOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
      CopyTagsToVolumes: Schema.optionalKey(Schema.Boolean),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
      AddRouteTableIds: Schema.optionalKey(
        Schema.Array(RouteTableId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      RemoveRouteTableIds: Schema.optionalKey(
        Schema.Array(RouteTableId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      ReadCacheConfiguration: Schema.optionalKey(OpenZFSReadCacheConfiguration),
      EndpointIpv6AddressRange: Schema.optionalKey(Ipv6AddressRange),
    }).annotate({ identifier: "UpdateFileSystemOpenZFSConfiguration" }),
  );

export type UpdateFileSystemOpenZFSConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly CopyTagsToVolumes?: typeof Schema.Boolean.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly AddRouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly RemoveRouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly ReadCacheConfiguration?: OpenZFSReadCacheConfiguration;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
};

export const OpenZFSFileSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
      CopyTagsToVolumes: Schema.optionalKey(Schema.Boolean),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      DeploymentType: Schema.optionalKey(OpenZFSDeploymentType),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
      RootVolumeId: Schema.optionalKey(VolumeId),
      PreferredSubnetId: Schema.optionalKey(SubnetId),
      EndpointIpAddressRange: Schema.optionalKey(IpAddressRange),
      EndpointIpv6AddressRange: Schema.optionalKey(Ipv6AddressRange),
      RouteTableIds: Schema.optionalKey(
        Schema.Array(RouteTableId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      EndpointIpAddress: Schema.optionalKey(IpAddress),
      EndpointIpv6Address: Schema.optionalKey(IpAddress),
      ReadCacheConfiguration: Schema.optionalKey(OpenZFSReadCacheConfiguration),
    }).annotate({ identifier: "OpenZFSFileSystemConfiguration" }),
);

export type OpenZFSFileSystemConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly CopyTagsToVolumes?: typeof Schema.Boolean.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly DeploymentType?: OpenZFSDeploymentType;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly RootVolumeId?: VolumeId;
  readonly PreferredSubnetId?: SubnetId;
  readonly EndpointIpAddressRange?: IpAddressRange;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
  readonly RouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly EndpointIpAddress?: IpAddress;
  readonly EndpointIpv6Address?: IpAddress;
  readonly ReadCacheConfiguration?: OpenZFSReadCacheConfiguration;
};

export const OntapFileSystemIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: OntapFileSystemUserType,
    UnixUser: Schema.optionalKey(OntapUnixFileSystemUser),
    WindowsUser: Schema.optionalKey(OntapWindowsFileSystemUser),
  }).annotate({ identifier: "OntapFileSystemIdentity" }),
);

export type OntapFileSystemIdentity = {
  readonly Type: OntapFileSystemUserType;
  readonly UnixUser?: OntapUnixFileSystemUser;
  readonly WindowsUser?: OntapWindowsFileSystemUser;
};

export const OpenZFSNfsExport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientConfigurations: Schema.Array(OpenZFSClientConfiguration).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
  }).annotate({ identifier: "OpenZFSNfsExport" }),
);

export type OpenZFSNfsExport = {
  readonly ClientConfigurations: ReadonlyArray<OpenZFSClientConfiguration>;
};

export const SnaplockRetentionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DefaultRetention: RetentionPeriod,
    MinimumRetention: RetentionPeriod,
    MaximumRetention: RetentionPeriod,
  }).annotate({ identifier: "SnaplockRetentionPeriod" }),
);

export type SnaplockRetentionPeriod = {
  readonly DefaultRetention: RetentionPeriod;
  readonly MinimumRetention: RetentionPeriod;
  readonly MaximumRetention: RetentionPeriod;
};

export const LustreFileSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      DataRepositoryConfiguration: Schema.optionalKey(
        DataRepositoryConfiguration,
      ),
      DeploymentType: Schema.optionalKey(LustreDeploymentType),
      PerUnitStorageThroughput: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(12).annotate({
            expected: "a value greater than or equal to 12",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      MountName: Schema.optionalKey(LustreFileSystemMountName),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
      DriveCacheType: Schema.optionalKey(DriveCacheType),
      DataCompressionType: Schema.optionalKey(DataCompressionType),
      LogConfiguration: Schema.optionalKey(LustreLogConfiguration),
      RootSquashConfiguration: Schema.optionalKey(
        LustreRootSquashConfiguration,
      ),
      MetadataConfiguration: Schema.optionalKey(
        FileSystemLustreMetadataConfiguration,
      ),
      EfaEnabled: Schema.optionalKey(Schema.Boolean),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(4000).annotate({
            expected: "a value greater than or equal to 4000",
          }),
          Schema.isLessThanOrEqualTo(2000000).annotate({
            expected: "a value less than or equal to 2000000",
          }),
        ),
      ),
      DataReadCacheConfiguration: Schema.optionalKey(
        LustreReadCacheConfiguration,
      ),
    }).annotate({ identifier: "LustreFileSystemConfiguration" }),
);

export type LustreFileSystemConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DataRepositoryConfiguration?: DataRepositoryConfiguration;
  readonly DeploymentType?: LustreDeploymentType;
  readonly PerUnitStorageThroughput?: typeof Schema.Number.Type;
  readonly MountName?: LustreFileSystemMountName;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly DriveCacheType?: DriveCacheType;
  readonly DataCompressionType?: DataCompressionType;
  readonly LogConfiguration?: LustreLogConfiguration;
  readonly RootSquashConfiguration?: LustreRootSquashConfiguration;
  readonly MetadataConfiguration?: FileSystemLustreMetadataConfiguration;
  readonly EfaEnabled?: typeof Schema.Boolean.Type;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly DataReadCacheConfiguration?: LustreReadCacheConfiguration;
};

export const CreateSnapshotResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Snapshot: Schema.optionalKey(Snapshot),
  }),
);

export type CreateSnapshotResponse = {
  readonly Snapshot?: Snapshot;
};

export const DescribeSnapshotsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Snapshots: Schema.optionalKey(
      Schema.Array(Snapshot).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeSnapshotsResponse = {
  readonly Snapshots?: ReadonlyArray<Snapshot>;
  readonly NextToken?: NextToken;
};

export const UpdateSnapshotResponse = CreateSnapshotResponse;

export type UpdateSnapshotResponse = {
  readonly Snapshot?: Snapshot;
};

export const DeleteFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: FileSystemId,
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    WindowsConfiguration: Schema.optionalKey(
      DeleteFileSystemWindowsConfiguration,
    ),
    LustreConfiguration: Schema.optionalKey(
      DeleteFileSystemLustreConfiguration,
    ),
    OpenZFSConfiguration: Schema.optionalKey(
      DeleteFileSystemOpenZFSConfiguration,
    ),
  }),
);

export type DeleteFileSystemRequest = {
  readonly FileSystemId: FileSystemId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly WindowsConfiguration?: DeleteFileSystemWindowsConfiguration;
  readonly LustreConfiguration?: DeleteFileSystemLustreConfiguration;
  readonly OpenZFSConfiguration?: DeleteFileSystemOpenZFSConfiguration;
};

export const DeleteFileSystemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: Schema.optionalKey(FileSystemId),
    Lifecycle: Schema.optionalKey(FileSystemLifecycle),
    WindowsResponse: Schema.optionalKey(DeleteFileSystemWindowsResponse),
    LustreResponse: Schema.optionalKey(DeleteFileSystemLustreResponse),
    OpenZFSResponse: Schema.optionalKey(DeleteFileSystemOpenZFSResponse),
  }),
);

export type DeleteFileSystemResponse = {
  readonly FileSystemId?: FileSystemId;
  readonly Lifecycle?: FileSystemLifecycle;
  readonly WindowsResponse?: DeleteFileSystemWindowsResponse;
  readonly LustreResponse?: DeleteFileSystemLustreResponse;
  readonly OpenZFSResponse?: DeleteFileSystemOpenZFSResponse;
};

export const DeleteVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    VolumeId: VolumeId,
    OntapConfiguration: Schema.optionalKey(DeleteVolumeOntapConfiguration),
    OpenZFSConfiguration: Schema.optionalKey(DeleteVolumeOpenZFSConfiguration),
  }),
);

export type DeleteVolumeRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly VolumeId: VolumeId;
  readonly OntapConfiguration?: DeleteVolumeOntapConfiguration;
  readonly OpenZFSConfiguration?: DeleteVolumeOpenZFSConfiguration;
};

export const DeleteVolumeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VolumeId: Schema.optionalKey(VolumeId),
    Lifecycle: Schema.optionalKey(VolumeLifecycle),
    OntapResponse: Schema.optionalKey(DeleteVolumeOntapResponse),
  }),
);

export type DeleteVolumeResponse = {
  readonly VolumeId?: VolumeId;
  readonly Lifecycle?: VolumeLifecycle;
  readonly OntapResponse?: DeleteVolumeOntapResponse;
};

export const CreateDataRepositoryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FileSystemId: FileSystemId,
      FileSystemPath: Schema.optionalKey(Namespace),
      DataRepositoryPath: ArchivePath,
      BatchImportMetaDataOnCreate: Schema.optionalKey(Schema.Boolean),
      ImportedFileChunkSize: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(512000).annotate({
            expected: "a value less than or equal to 512000",
          }),
        ),
      ),
      S3: Schema.optionalKey(S3DataRepositoryConfiguration),
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type CreateDataRepositoryAssociationRequest = {
  readonly FileSystemId: FileSystemId;
  readonly FileSystemPath?: Namespace;
  readonly DataRepositoryPath: ArchivePath;
  readonly BatchImportMetaDataOnCreate?: typeof Schema.Boolean.Type;
  readonly ImportedFileChunkSize?: typeof Schema.Number.Type;
  readonly S3?: S3DataRepositoryConfiguration;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateDataRepositoryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationId: DataRepositoryAssociationId,
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      ImportedFileChunkSize: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(512000).annotate({
            expected: "a value less than or equal to 512000",
          }),
        ),
      ),
      S3: Schema.optionalKey(S3DataRepositoryConfiguration),
    }),
  );

export type UpdateDataRepositoryAssociationRequest = {
  readonly AssociationId: DataRepositoryAssociationId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly ImportedFileChunkSize?: typeof Schema.Number.Type;
  readonly S3?: S3DataRepositoryConfiguration;
};

export const DataRepositoryAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssociationId: Schema.optionalKey(DataRepositoryAssociationId),
    ResourceARN: Schema.optionalKey(ResourceARN),
    FileSystemId: Schema.optionalKey(FileSystemId),
    Lifecycle: Schema.optionalKey(DataRepositoryLifecycle),
    FailureDetails: Schema.optionalKey(DataRepositoryFailureDetails),
    FileSystemPath: Schema.optionalKey(Namespace),
    DataRepositoryPath: Schema.optionalKey(ArchivePath),
    BatchImportMetaDataOnCreate: Schema.optionalKey(Schema.Boolean),
    ImportedFileChunkSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(512000).annotate({
          expected: "a value less than or equal to 512000",
        }),
      ),
    ),
    S3: Schema.optionalKey(S3DataRepositoryConfiguration),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    FileCacheId: Schema.optionalKey(FileCacheId),
    FileCachePath: Schema.optionalKey(Namespace),
    DataRepositorySubdirectories: Schema.optionalKey(
      Schema.Array(Namespace).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(500).annotate({
          expected: "a value with a length of at most 500",
        }),
      ),
    ),
    NFS: Schema.optionalKey(NFSDataRepositoryConfiguration),
  }).annotate({ identifier: "DataRepositoryAssociation" }),
);

export type DataRepositoryAssociation = {
  readonly AssociationId?: DataRepositoryAssociationId;
  readonly ResourceARN?: ResourceARN;
  readonly FileSystemId?: FileSystemId;
  readonly Lifecycle?: DataRepositoryLifecycle;
  readonly FailureDetails?: DataRepositoryFailureDetails;
  readonly FileSystemPath?: Namespace;
  readonly DataRepositoryPath?: ArchivePath;
  readonly BatchImportMetaDataOnCreate?: typeof Schema.Boolean.Type;
  readonly ImportedFileChunkSize?: typeof Schema.Number.Type;
  readonly S3?: S3DataRepositoryConfiguration;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CreationTime?: typeof Schema.Number.Type;
  readonly FileCacheId?: FileCacheId;
  readonly FileCachePath?: Namespace;
  readonly DataRepositorySubdirectories?: ReadonlyArray<Namespace>;
  readonly NFS?: NFSDataRepositoryConfiguration;
};

export const CreateFileCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    FileCacheType: FileCacheType,
    FileCacheTypeVersion: FileSystemTypeVersion,
    StorageCapacity: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    SubnetIds: Schema.Array(SubnetId).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
    SecurityGroupIds: Schema.optionalKey(
      Schema.Array(SecurityGroupId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    CopyTagsToDataRepositoryAssociations: Schema.optionalKey(Schema.Boolean),
    KmsKeyId: Schema.optionalKey(KmsKeyId),
    LustreConfiguration: Schema.optionalKey(CreateFileCacheLustreConfiguration),
    DataRepositoryAssociations: Schema.optionalKey(
      Schema.Array(FileCacheDataRepositoryAssociation).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
  }),
);

export type CreateFileCacheRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileCacheType: FileCacheType;
  readonly FileCacheTypeVersion: FileSystemTypeVersion;
  readonly StorageCapacity: typeof Schema.Number.Type;
  readonly SubnetIds: ReadonlyArray<SubnetId>;
  readonly SecurityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CopyTagsToDataRepositoryAssociations?: typeof Schema.Boolean.Type;
  readonly KmsKeyId?: KmsKeyId;
  readonly LustreConfiguration?: CreateFileCacheLustreConfiguration;
  readonly DataRepositoryAssociations?: ReadonlyArray<FileCacheDataRepositoryAssociation>;
};

export const OntapFileSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      DeploymentType: Schema.optionalKey(OntapDeploymentType),
      EndpointIpAddressRange: Schema.optionalKey(IpAddressRange),
      Endpoints: Schema.optionalKey(FileSystemEndpoints),
      DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
      PreferredSubnetId: Schema.optionalKey(SubnetId),
      RouteTableIds: Schema.optionalKey(
        Schema.Array(RouteTableId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      ThroughputCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      FsxAdminPassword: Schema.optionalKey(AdminPassword),
      HAPairs: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
      ThroughputCapacityPerHAPair: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      EndpointIpv6AddressRange: Schema.optionalKey(Ipv6AddressRange),
    }).annotate({ identifier: "OntapFileSystemConfiguration" }),
);

export type OntapFileSystemConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly DeploymentType?: OntapDeploymentType;
  readonly EndpointIpAddressRange?: IpAddressRange;
  readonly Endpoints?: FileSystemEndpoints;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly PreferredSubnetId?: SubnetId;
  readonly RouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly ThroughputCapacity?: typeof Schema.Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly FsxAdminPassword?: AdminPassword;
  readonly HAPairs?: typeof Schema.Number.Type;
  readonly ThroughputCapacityPerHAPair?: typeof Schema.Number.Type;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
};

export const CreateDataRepositoryTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Type: DataRepositoryTaskType,
      Paths: Schema.optionalKey(
        Schema.Array(DataRepositoryTaskPath).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      FileSystemId: FileSystemId,
      Report: CompletionReport,
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      CapacityToRelease: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      ReleaseConfiguration: Schema.optionalKey(ReleaseConfiguration),
    }),
);

export type CreateDataRepositoryTaskRequest = {
  readonly Type: DataRepositoryTaskType;
  readonly Paths?: ReadonlyArray<DataRepositoryTaskPath>;
  readonly FileSystemId: FileSystemId;
  readonly Report: CompletionReport;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CapacityToRelease?: typeof Schema.Number.Type;
  readonly ReleaseConfiguration?: ReleaseConfiguration;
};

export const DataRepositoryTask = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskId: TaskId,
    Lifecycle: DataRepositoryTaskLifecycle,
    Type: DataRepositoryTaskType,
    CreationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ResourceARN: Schema.optionalKey(ResourceARN),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    FileSystemId: Schema.optionalKey(FileSystemId),
    Paths: Schema.optionalKey(
      Schema.Array(DataRepositoryTaskPath).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    FailureDetails: Schema.optionalKey(DataRepositoryTaskFailureDetails),
    Status: Schema.optionalKey(DataRepositoryTaskStatus),
    Report: Schema.optionalKey(CompletionReport),
    CapacityToRelease: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    FileCacheId: Schema.optionalKey(FileCacheId),
    ReleaseConfiguration: Schema.optionalKey(ReleaseConfiguration),
  }).annotate({ identifier: "DataRepositoryTask" }),
);

export type DataRepositoryTask = {
  readonly TaskId: TaskId;
  readonly Lifecycle: DataRepositoryTaskLifecycle;
  readonly Type: DataRepositoryTaskType;
  readonly CreationTime: typeof Schema.Number.Type;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
  readonly ResourceARN?: ResourceARN;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly FileSystemId?: FileSystemId;
  readonly Paths?: ReadonlyArray<DataRepositoryTaskPath>;
  readonly FailureDetails?: DataRepositoryTaskFailureDetails;
  readonly Status?: DataRepositoryTaskStatus;
  readonly Report?: CompletionReport;
  readonly CapacityToRelease?: typeof Schema.Number.Type;
  readonly FileCacheId?: FileCacheId;
  readonly ReleaseConfiguration?: ReleaseConfiguration;
};

export const CreateStorageVirtualMachineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ActiveDirectoryConfiguration: Schema.optionalKey(
        CreateSvmActiveDirectoryConfiguration,
      ),
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      FileSystemId: FileSystemId,
      Name: StorageVirtualMachineName,
      SvmAdminPassword: Schema.optionalKey(AdminPassword),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      RootVolumeSecurityStyle: Schema.optionalKey(
        StorageVirtualMachineRootVolumeSecurityStyle,
      ),
    }),
  );

export type CreateStorageVirtualMachineRequest = {
  readonly ActiveDirectoryConfiguration?: CreateSvmActiveDirectoryConfiguration;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId: FileSystemId;
  readonly Name: StorageVirtualMachineName;
  readonly SvmAdminPassword?: AdminPassword;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly RootVolumeSecurityStyle?: StorageVirtualMachineRootVolumeSecurityStyle;
};

export const UpdateStorageVirtualMachineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ActiveDirectoryConfiguration: Schema.optionalKey(
        UpdateSvmActiveDirectoryConfiguration,
      ),
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      StorageVirtualMachineId: StorageVirtualMachineId,
      SvmAdminPassword: Schema.optionalKey(AdminPassword),
    }),
  );

export type UpdateStorageVirtualMachineRequest = {
  readonly ActiveDirectoryConfiguration?: UpdateSvmActiveDirectoryConfiguration;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly StorageVirtualMachineId: StorageVirtualMachineId;
  readonly SvmAdminPassword?: AdminPassword;
};

export const StorageVirtualMachine = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActiveDirectoryConfiguration: Schema.optionalKey(
      SvmActiveDirectoryConfiguration,
    ),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Endpoints: Schema.optionalKey(SvmEndpoints),
    FileSystemId: Schema.optionalKey(FileSystemId),
    Lifecycle: Schema.optionalKey(StorageVirtualMachineLifecycle),
    Name: Schema.optionalKey(StorageVirtualMachineName),
    ResourceARN: Schema.optionalKey(ResourceARN),
    StorageVirtualMachineId: Schema.optionalKey(StorageVirtualMachineId),
    Subtype: Schema.optionalKey(StorageVirtualMachineSubtype),
    UUID: Schema.optionalKey(UUID),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    LifecycleTransitionReason: Schema.optionalKey(LifecycleTransitionReason),
    RootVolumeSecurityStyle: Schema.optionalKey(
      StorageVirtualMachineRootVolumeSecurityStyle,
    ),
  }).annotate({ identifier: "StorageVirtualMachine" }),
);

export type StorageVirtualMachine = {
  readonly ActiveDirectoryConfiguration?: SvmActiveDirectoryConfiguration;
  readonly CreationTime?: typeof Schema.Number.Type;
  readonly Endpoints?: SvmEndpoints;
  readonly FileSystemId?: FileSystemId;
  readonly Lifecycle?: StorageVirtualMachineLifecycle;
  readonly Name?: StorageVirtualMachineName;
  readonly ResourceARN?: ResourceARN;
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly Subtype?: StorageVirtualMachineSubtype;
  readonly UUID?: UUID;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly RootVolumeSecurityStyle?: StorageVirtualMachineRootVolumeSecurityStyle;
};

export const FileCacheCreating = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OwnerId: Schema.optionalKey(AWSAccountId),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    FileCacheId: Schema.optionalKey(FileCacheId),
    FileCacheType: Schema.optionalKey(FileCacheType),
    FileCacheTypeVersion: Schema.optionalKey(FileSystemTypeVersion),
    Lifecycle: Schema.optionalKey(FileCacheLifecycle),
    FailureDetails: Schema.optionalKey(FileCacheFailureDetails),
    StorageCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    VpcId: Schema.optionalKey(VpcId),
    SubnetIds: Schema.optionalKey(
      Schema.Array(SubnetId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NetworkInterfaceIds: Schema.optionalKey(
      Schema.Array(NetworkInterfaceId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    DNSName: Schema.optionalKey(DNSName),
    KmsKeyId: Schema.optionalKey(KmsKeyId),
    ResourceARN: Schema.optionalKey(ResourceARN),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    CopyTagsToDataRepositoryAssociations: Schema.optionalKey(Schema.Boolean),
    LustreConfiguration: Schema.optionalKey(FileCacheLustreConfiguration),
    DataRepositoryAssociationIds: Schema.optionalKey(
      Schema.Array(DataRepositoryAssociationId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "FileCacheCreating" }),
);

export type FileCacheCreating = {
  readonly OwnerId?: AWSAccountId;
  readonly CreationTime?: typeof Schema.Number.Type;
  readonly FileCacheId?: FileCacheId;
  readonly FileCacheType?: FileCacheType;
  readonly FileCacheTypeVersion?: FileSystemTypeVersion;
  readonly Lifecycle?: FileCacheLifecycle;
  readonly FailureDetails?: FileCacheFailureDetails;
  readonly StorageCapacity?: typeof Schema.Number.Type;
  readonly VpcId?: VpcId;
  readonly SubnetIds?: ReadonlyArray<SubnetId>;
  readonly NetworkInterfaceIds?: ReadonlyArray<NetworkInterfaceId>;
  readonly DNSName?: DNSName;
  readonly KmsKeyId?: KmsKeyId;
  readonly ResourceARN?: ResourceARN;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CopyTagsToDataRepositoryAssociations?: typeof Schema.Boolean.Type;
  readonly LustreConfiguration?: FileCacheLustreConfiguration;
  readonly DataRepositoryAssociationIds?: ReadonlyArray<DataRepositoryAssociationId>;
};

export const FileCache = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OwnerId: Schema.optionalKey(AWSAccountId),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    FileCacheId: Schema.optionalKey(FileCacheId),
    FileCacheType: Schema.optionalKey(FileCacheType),
    FileCacheTypeVersion: Schema.optionalKey(FileSystemTypeVersion),
    Lifecycle: Schema.optionalKey(FileCacheLifecycle),
    FailureDetails: Schema.optionalKey(FileCacheFailureDetails),
    StorageCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    VpcId: Schema.optionalKey(VpcId),
    SubnetIds: Schema.optionalKey(
      Schema.Array(SubnetId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NetworkInterfaceIds: Schema.optionalKey(
      Schema.Array(NetworkInterfaceId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    DNSName: Schema.optionalKey(DNSName),
    KmsKeyId: Schema.optionalKey(KmsKeyId),
    ResourceARN: Schema.optionalKey(ResourceARN),
    LustreConfiguration: Schema.optionalKey(FileCacheLustreConfiguration),
    DataRepositoryAssociationIds: Schema.optionalKey(
      Schema.Array(DataRepositoryAssociationId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "FileCache" }),
);

export type FileCache = {
  readonly OwnerId?: AWSAccountId;
  readonly CreationTime?: typeof Schema.Number.Type;
  readonly FileCacheId?: FileCacheId;
  readonly FileCacheType?: FileCacheType;
  readonly FileCacheTypeVersion?: FileSystemTypeVersion;
  readonly Lifecycle?: FileCacheLifecycle;
  readonly FailureDetails?: FileCacheFailureDetails;
  readonly StorageCapacity?: typeof Schema.Number.Type;
  readonly VpcId?: VpcId;
  readonly SubnetIds?: ReadonlyArray<SubnetId>;
  readonly NetworkInterfaceIds?: ReadonlyArray<NetworkInterfaceId>;
  readonly DNSName?: DNSName;
  readonly KmsKeyId?: KmsKeyId;
  readonly ResourceARN?: ResourceARN;
  readonly LustreConfiguration?: FileCacheLustreConfiguration;
  readonly DataRepositoryAssociationIds?: ReadonlyArray<DataRepositoryAssociationId>;
};

export const UpdateFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: FileSystemId,
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    StorageCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    WindowsConfiguration: Schema.optionalKey(
      UpdateFileSystemWindowsConfiguration,
    ),
    LustreConfiguration: Schema.optionalKey(
      UpdateFileSystemLustreConfiguration,
    ),
    OntapConfiguration: Schema.optionalKey(UpdateFileSystemOntapConfiguration),
    OpenZFSConfiguration: Schema.optionalKey(
      UpdateFileSystemOpenZFSConfiguration,
    ),
    StorageType: Schema.optionalKey(StorageType),
    FileSystemTypeVersion: Schema.optionalKey(FileSystemTypeVersion),
    NetworkType: Schema.optionalKey(NetworkType),
  }),
);

export type UpdateFileSystemRequest = {
  readonly FileSystemId: FileSystemId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly StorageCapacity?: typeof Schema.Number.Type;
  readonly WindowsConfiguration?: UpdateFileSystemWindowsConfiguration;
  readonly LustreConfiguration?: UpdateFileSystemLustreConfiguration;
  readonly OntapConfiguration?: UpdateFileSystemOntapConfiguration;
  readonly OpenZFSConfiguration?: UpdateFileSystemOpenZFSConfiguration;
  readonly StorageType?: StorageType;
  readonly FileSystemTypeVersion?: FileSystemTypeVersion;
  readonly NetworkType?: NetworkType;
};

export const CreateAndAttachS3AccessPointOntapConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VolumeId: VolumeId,
      FileSystemIdentity: OntapFileSystemIdentity,
    }).annotate({
      identifier: "CreateAndAttachS3AccessPointOntapConfiguration",
    }),
  );

export type CreateAndAttachS3AccessPointOntapConfiguration = {
  readonly VolumeId: VolumeId;
  readonly FileSystemIdentity: OntapFileSystemIdentity;
};

export const S3AccessPointOntapConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VolumeId: Schema.optionalKey(VolumeId),
      FileSystemIdentity: Schema.optionalKey(OntapFileSystemIdentity),
    }).annotate({ identifier: "S3AccessPointOntapConfiguration" }),
);

export type S3AccessPointOntapConfiguration = {
  readonly VolumeId?: VolumeId;
  readonly FileSystemIdentity?: OntapFileSystemIdentity;
};

export const CreateOpenZFSVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ParentVolumeId: VolumeId,
      StorageCapacityReservationGiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageCapacityQuotaGiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      RecordSizeKiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          Schema.isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
      DataCompressionType: Schema.optionalKey(OpenZFSDataCompressionType),
      CopyTagsToSnapshots: Schema.optionalKey(Schema.Boolean),
      OriginSnapshot: Schema.optionalKey(
        CreateOpenZFSOriginSnapshotConfiguration,
      ),
      ReadOnly: Schema.optionalKey(Schema.Boolean),
      NfsExports: Schema.optionalKey(
        Schema.Array(OpenZFSNfsExport).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      UserAndGroupQuotas: Schema.optionalKey(
        Schema.Array(OpenZFSUserOrGroupQuota).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(500).annotate({
            expected: "a value with a length of at most 500",
          }),
        ),
      ),
    }).annotate({ identifier: "CreateOpenZFSVolumeConfiguration" }),
  );

export type CreateOpenZFSVolumeConfiguration = {
  readonly ParentVolumeId: VolumeId;
  readonly StorageCapacityReservationGiB?: typeof Schema.Number.Type;
  readonly StorageCapacityQuotaGiB?: typeof Schema.Number.Type;
  readonly RecordSizeKiB?: typeof Schema.Number.Type;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly CopyTagsToSnapshots?: typeof Schema.Boolean.Type;
  readonly OriginSnapshot?: CreateOpenZFSOriginSnapshotConfiguration;
  readonly ReadOnly?: typeof Schema.Boolean.Type;
  readonly NfsExports?: ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: ReadonlyArray<OpenZFSUserOrGroupQuota>;
};

export const UpdateOpenZFSVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StorageCapacityReservationGiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageCapacityQuotaGiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      RecordSizeKiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          Schema.isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
      DataCompressionType: Schema.optionalKey(OpenZFSDataCompressionType),
      NfsExports: Schema.optionalKey(
        Schema.Array(OpenZFSNfsExport).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      UserAndGroupQuotas: Schema.optionalKey(
        Schema.Array(OpenZFSUserOrGroupQuota).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(500).annotate({
            expected: "a value with a length of at most 500",
          }),
        ),
      ),
      ReadOnly: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "UpdateOpenZFSVolumeConfiguration" }),
  );

export type UpdateOpenZFSVolumeConfiguration = {
  readonly StorageCapacityReservationGiB?: typeof Schema.Number.Type;
  readonly StorageCapacityQuotaGiB?: typeof Schema.Number.Type;
  readonly RecordSizeKiB?: typeof Schema.Number.Type;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly NfsExports?: ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: ReadonlyArray<OpenZFSUserOrGroupQuota>;
  readonly ReadOnly?: typeof Schema.Boolean.Type;
};

export const OpenZFSCreateRootVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RecordSizeKiB: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          Schema.isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
      DataCompressionType: Schema.optionalKey(OpenZFSDataCompressionType),
      NfsExports: Schema.optionalKey(
        Schema.Array(OpenZFSNfsExport).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      UserAndGroupQuotas: Schema.optionalKey(
        Schema.Array(OpenZFSUserOrGroupQuota).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(500).annotate({
            expected: "a value with a length of at most 500",
          }),
        ),
      ),
      CopyTagsToSnapshots: Schema.optionalKey(Schema.Boolean),
      ReadOnly: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "OpenZFSCreateRootVolumeConfiguration" }),
  );

export type OpenZFSCreateRootVolumeConfiguration = {
  readonly RecordSizeKiB?: typeof Schema.Number.Type;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly NfsExports?: ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: ReadonlyArray<OpenZFSUserOrGroupQuota>;
  readonly CopyTagsToSnapshots?: typeof Schema.Boolean.Type;
  readonly ReadOnly?: typeof Schema.Boolean.Type;
};

export const OpenZFSVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ParentVolumeId: Schema.optionalKey(VolumeId),
    VolumePath: Schema.optionalKey(VolumePath),
    StorageCapacityReservationGiB: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    StorageCapacityQuotaGiB: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    RecordSizeKiB: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
    DataCompressionType: Schema.optionalKey(OpenZFSDataCompressionType),
    CopyTagsToSnapshots: Schema.optionalKey(Schema.Boolean),
    OriginSnapshot: Schema.optionalKey(OpenZFSOriginSnapshotConfiguration),
    ReadOnly: Schema.optionalKey(Schema.Boolean),
    NfsExports: Schema.optionalKey(
      Schema.Array(OpenZFSNfsExport).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    UserAndGroupQuotas: Schema.optionalKey(
      Schema.Array(OpenZFSUserOrGroupQuota).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(500).annotate({
          expected: "a value with a length of at most 500",
        }),
      ),
    ),
    RestoreToSnapshot: Schema.optionalKey(SnapshotId),
    DeleteIntermediateSnaphots: Schema.optionalKey(Schema.Boolean),
    DeleteClonedVolumes: Schema.optionalKey(Schema.Boolean),
    DeleteIntermediateData: Schema.optionalKey(Schema.Boolean),
    SourceSnapshotARN: Schema.optionalKey(ResourceARN),
    DestinationSnapshot: Schema.optionalKey(SnapshotId),
    CopyStrategy: Schema.optionalKey(OpenZFSCopyStrategy),
  }).annotate({ identifier: "OpenZFSVolumeConfiguration" }),
);

export type OpenZFSVolumeConfiguration = {
  readonly ParentVolumeId?: VolumeId;
  readonly VolumePath?: VolumePath;
  readonly StorageCapacityReservationGiB?: typeof Schema.Number.Type;
  readonly StorageCapacityQuotaGiB?: typeof Schema.Number.Type;
  readonly RecordSizeKiB?: typeof Schema.Number.Type;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly CopyTagsToSnapshots?: typeof Schema.Boolean.Type;
  readonly OriginSnapshot?: OpenZFSOriginSnapshotConfiguration;
  readonly ReadOnly?: typeof Schema.Boolean.Type;
  readonly NfsExports?: ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: ReadonlyArray<OpenZFSUserOrGroupQuota>;
  readonly RestoreToSnapshot?: SnapshotId;
  readonly DeleteIntermediateSnaphots?: typeof Schema.Boolean.Type;
  readonly DeleteClonedVolumes?: typeof Schema.Boolean.Type;
  readonly DeleteIntermediateData?: typeof Schema.Boolean.Type;
  readonly SourceSnapshotARN?: ResourceARN;
  readonly DestinationSnapshot?: SnapshotId;
  readonly CopyStrategy?: OpenZFSCopyStrategy;
};

export const CreateSnaplockConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AuditLogVolume: Schema.optionalKey(Schema.Boolean),
      AutocommitPeriod: Schema.optionalKey(AutocommitPeriod),
      PrivilegedDelete: Schema.optionalKey(PrivilegedDelete),
      RetentionPeriod: Schema.optionalKey(SnaplockRetentionPeriod),
      SnaplockType: SnaplockType,
      VolumeAppendModeEnabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "CreateSnaplockConfiguration" }),
);

export type CreateSnaplockConfiguration = {
  readonly AuditLogVolume?: typeof Schema.Boolean.Type;
  readonly AutocommitPeriod?: AutocommitPeriod;
  readonly PrivilegedDelete?: PrivilegedDelete;
  readonly RetentionPeriod?: SnaplockRetentionPeriod;
  readonly SnaplockType: SnaplockType;
  readonly VolumeAppendModeEnabled?: typeof Schema.Boolean.Type;
};

export const UpdateSnaplockConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AuditLogVolume: Schema.optionalKey(Schema.Boolean),
      AutocommitPeriod: Schema.optionalKey(AutocommitPeriod),
      PrivilegedDelete: Schema.optionalKey(PrivilegedDelete),
      RetentionPeriod: Schema.optionalKey(SnaplockRetentionPeriod),
      VolumeAppendModeEnabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "UpdateSnaplockConfiguration" }),
);

export type UpdateSnaplockConfiguration = {
  readonly AuditLogVolume?: typeof Schema.Boolean.Type;
  readonly AutocommitPeriod?: AutocommitPeriod;
  readonly PrivilegedDelete?: PrivilegedDelete;
  readonly RetentionPeriod?: SnaplockRetentionPeriod;
  readonly VolumeAppendModeEnabled?: typeof Schema.Boolean.Type;
};

export const SnaplockConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AuditLogVolume: Schema.optionalKey(Schema.Boolean),
    AutocommitPeriod: Schema.optionalKey(AutocommitPeriod),
    PrivilegedDelete: Schema.optionalKey(PrivilegedDelete),
    RetentionPeriod: Schema.optionalKey(SnaplockRetentionPeriod),
    SnaplockType: Schema.optionalKey(SnaplockType),
    VolumeAppendModeEnabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "SnaplockConfiguration" }),
);

export type SnaplockConfiguration = {
  readonly AuditLogVolume?: typeof Schema.Boolean.Type;
  readonly AutocommitPeriod?: AutocommitPeriod;
  readonly PrivilegedDelete?: PrivilegedDelete;
  readonly RetentionPeriod?: SnaplockRetentionPeriod;
  readonly SnaplockType?: SnaplockType;
  readonly VolumeAppendModeEnabled?: typeof Schema.Boolean.Type;
};

export const CreateDataRepositoryAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Association: Schema.optionalKey(DataRepositoryAssociation),
    }),
  );

export type CreateDataRepositoryAssociationResponse = {
  readonly Association?: DataRepositoryAssociation;
};

export const DescribeDataRepositoryAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Associations: Schema.optionalKey(
        Schema.Array(DataRepositoryAssociation).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeDataRepositoryAssociationsResponse = {
  readonly Associations?: ReadonlyArray<DataRepositoryAssociation>;
  readonly NextToken?: NextToken;
};

export const UpdateDataRepositoryAssociationResponse =
  CreateDataRepositoryAssociationResponse;

export type UpdateDataRepositoryAssociationResponse = {
  readonly Association?: DataRepositoryAssociation;
};

export const CreateDataRepositoryTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DataRepositoryTask: Schema.optionalKey(DataRepositoryTask),
    }),
  );

export type CreateDataRepositoryTaskResponse = {
  readonly DataRepositoryTask?: DataRepositoryTask;
};

export const DescribeDataRepositoryTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DataRepositoryTasks: Schema.optionalKey(
        Schema.Array(DataRepositoryTask).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeDataRepositoryTasksResponse = {
  readonly DataRepositoryTasks?: ReadonlyArray<DataRepositoryTask>;
  readonly NextToken?: NextToken;
};

export const CreateStorageVirtualMachineResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StorageVirtualMachine: Schema.optionalKey(StorageVirtualMachine),
    }),
  );

export type CreateStorageVirtualMachineResponse = {
  readonly StorageVirtualMachine?: StorageVirtualMachine;
};

export const DescribeStorageVirtualMachinesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StorageVirtualMachines: Schema.optionalKey(
        Schema.Array(StorageVirtualMachine).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeStorageVirtualMachinesResponse = {
  readonly StorageVirtualMachines?: ReadonlyArray<StorageVirtualMachine>;
  readonly NextToken?: NextToken;
};

export const UpdateStorageVirtualMachineResponse =
  CreateStorageVirtualMachineResponse;

export type UpdateStorageVirtualMachineResponse = {
  readonly StorageVirtualMachine?: StorageVirtualMachine;
};

export const CreateFileCacheResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileCache: Schema.optionalKey(FileCacheCreating),
  }),
);

export type CreateFileCacheResponse = {
  readonly FileCache?: FileCacheCreating;
};

export const DescribeFileCachesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileCaches: Schema.optionalKey(
      Schema.Array(FileCache).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeFileCachesResponse = {
  readonly FileCaches?: ReadonlyArray<FileCache>;
  readonly NextToken?: NextToken;
};

export const UpdateFileCacheResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileCache: Schema.optionalKey(FileCache),
  }),
);

export type UpdateFileCacheResponse = {
  readonly FileCache?: FileCache;
};

export const CreateAndAttachS3AccessPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      Name: S3AccessPointAttachmentName,
      Type: S3AccessPointAttachmentType,
      OpenZFSConfiguration: Schema.optionalKey(
        CreateAndAttachS3AccessPointOpenZFSConfiguration,
      ),
      OntapConfiguration: Schema.optionalKey(
        CreateAndAttachS3AccessPointOntapConfiguration,
      ),
      S3AccessPoint: Schema.optionalKey(
        CreateAndAttachS3AccessPointS3Configuration,
      ),
    }),
  );

export type CreateAndAttachS3AccessPointRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Name: S3AccessPointAttachmentName;
  readonly Type: S3AccessPointAttachmentType;
  readonly OpenZFSConfiguration?: CreateAndAttachS3AccessPointOpenZFSConfiguration;
  readonly OntapConfiguration?: CreateAndAttachS3AccessPointOntapConfiguration;
  readonly S3AccessPoint?: CreateAndAttachS3AccessPointS3Configuration;
};

export const S3AccessPointAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Lifecycle: Schema.optionalKey(S3AccessPointAttachmentLifecycle),
    LifecycleTransitionReason: Schema.optionalKey(LifecycleTransitionReason),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Name: Schema.optionalKey(S3AccessPointAttachmentName),
    Type: Schema.optionalKey(S3AccessPointAttachmentType),
    OpenZFSConfiguration: Schema.optionalKey(S3AccessPointOpenZFSConfiguration),
    OntapConfiguration: Schema.optionalKey(S3AccessPointOntapConfiguration),
    S3AccessPoint: Schema.optionalKey(S3AccessPoint),
  }).annotate({ identifier: "S3AccessPointAttachment" }),
);

export type S3AccessPointAttachment = {
  readonly Lifecycle?: S3AccessPointAttachmentLifecycle;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly CreationTime?: typeof Schema.Number.Type;
  readonly Name?: S3AccessPointAttachmentName;
  readonly Type?: S3AccessPointAttachmentType;
  readonly OpenZFSConfiguration?: S3AccessPointOpenZFSConfiguration;
  readonly OntapConfiguration?: S3AccessPointOntapConfiguration;
  readonly S3AccessPoint?: S3AccessPoint;
};

export const CreateFileSystemOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutomaticBackupRetentionDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
      CopyTagsToVolumes: Schema.optionalKey(Schema.Boolean),
      DailyAutomaticBackupStartTime: Schema.optionalKey(DailyTime),
      DeploymentType: OpenZFSDeploymentType,
      ThroughputCapacity: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
      WeeklyMaintenanceStartTime: Schema.optionalKey(WeeklyTime),
      DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
      RootVolumeConfiguration: Schema.optionalKey(
        OpenZFSCreateRootVolumeConfiguration,
      ),
      PreferredSubnetId: Schema.optionalKey(SubnetId),
      EndpointIpAddressRange: Schema.optionalKey(IpAddressRange),
      EndpointIpv6AddressRange: Schema.optionalKey(Ipv6AddressRange),
      RouteTableIds: Schema.optionalKey(
        Schema.Array(RouteTableId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      ReadCacheConfiguration: Schema.optionalKey(OpenZFSReadCacheConfiguration),
    }).annotate({ identifier: "CreateFileSystemOpenZFSConfiguration" }),
  );

export type CreateFileSystemOpenZFSConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema.Number.Type;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly CopyTagsToVolumes?: typeof Schema.Boolean.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly DeploymentType: OpenZFSDeploymentType;
  readonly ThroughputCapacity: typeof Schema.Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly RootVolumeConfiguration?: OpenZFSCreateRootVolumeConfiguration;
  readonly PreferredSubnetId?: SubnetId;
  readonly EndpointIpAddressRange?: IpAddressRange;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
  readonly RouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly ReadCacheConfiguration?: OpenZFSReadCacheConfiguration;
};

export const CreateOntapVolumeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      JunctionPath: Schema.optionalKey(JunctionPath),
      SecurityStyle: Schema.optionalKey(SecurityStyle),
      SizeInMegabytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageEfficiencyEnabled: Schema.optionalKey(Schema.Boolean),
      StorageVirtualMachineId: StorageVirtualMachineId,
      TieringPolicy: Schema.optionalKey(TieringPolicy),
      OntapVolumeType: Schema.optionalKey(InputOntapVolumeType),
      SnapshotPolicy: Schema.optionalKey(SnapshotPolicy),
      CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
      SnaplockConfiguration: Schema.optionalKey(CreateSnaplockConfiguration),
      VolumeStyle: Schema.optionalKey(VolumeStyle),
      AggregateConfiguration: Schema.optionalKey(CreateAggregateConfiguration),
      SizeInBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(22517998000000000).annotate({
            expected: "a value less than or equal to 22517998000000000",
          }),
        ),
      ),
    }).annotate({ identifier: "CreateOntapVolumeConfiguration" }),
);

export type CreateOntapVolumeConfiguration = {
  readonly JunctionPath?: JunctionPath;
  readonly SecurityStyle?: SecurityStyle;
  readonly SizeInMegabytes?: typeof Schema.Number.Type;
  readonly StorageEfficiencyEnabled?: typeof Schema.Boolean.Type;
  readonly StorageVirtualMachineId: StorageVirtualMachineId;
  readonly TieringPolicy?: TieringPolicy;
  readonly OntapVolumeType?: InputOntapVolumeType;
  readonly SnapshotPolicy?: SnapshotPolicy;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly SnaplockConfiguration?: CreateSnaplockConfiguration;
  readonly VolumeStyle?: VolumeStyle;
  readonly AggregateConfiguration?: CreateAggregateConfiguration;
  readonly SizeInBytes?: typeof Schema.Number.Type;
};

export const UpdateOntapVolumeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      JunctionPath: Schema.optionalKey(JunctionPath),
      SecurityStyle: Schema.optionalKey(SecurityStyle),
      SizeInMegabytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageEfficiencyEnabled: Schema.optionalKey(Schema.Boolean),
      TieringPolicy: Schema.optionalKey(TieringPolicy),
      SnapshotPolicy: Schema.optionalKey(SnapshotPolicy),
      CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
      SnaplockConfiguration: Schema.optionalKey(UpdateSnaplockConfiguration),
      SizeInBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(22517998000000000).annotate({
            expected: "a value less than or equal to 22517998000000000",
          }),
        ),
      ),
    }).annotate({ identifier: "UpdateOntapVolumeConfiguration" }),
);

export type UpdateOntapVolumeConfiguration = {
  readonly JunctionPath?: JunctionPath;
  readonly SecurityStyle?: SecurityStyle;
  readonly SizeInMegabytes?: typeof Schema.Number.Type;
  readonly StorageEfficiencyEnabled?: typeof Schema.Boolean.Type;
  readonly TieringPolicy?: TieringPolicy;
  readonly SnapshotPolicy?: SnapshotPolicy;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly SnaplockConfiguration?: UpdateSnaplockConfiguration;
  readonly SizeInBytes?: typeof Schema.Number.Type;
};

export const OntapVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FlexCacheEndpointType: Schema.optionalKey(FlexCacheEndpointType),
    JunctionPath: Schema.optionalKey(JunctionPath),
    SecurityStyle: Schema.optionalKey(SecurityStyle),
    SizeInMegabytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    StorageEfficiencyEnabled: Schema.optionalKey(Schema.Boolean),
    StorageVirtualMachineId: Schema.optionalKey(StorageVirtualMachineId),
    StorageVirtualMachineRoot: Schema.optionalKey(Schema.Boolean),
    TieringPolicy: Schema.optionalKey(TieringPolicy),
    UUID: Schema.optionalKey(UUID),
    OntapVolumeType: Schema.optionalKey(OntapVolumeType),
    SnapshotPolicy: Schema.optionalKey(SnapshotPolicy),
    CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
    SnaplockConfiguration: Schema.optionalKey(SnaplockConfiguration),
    VolumeStyle: Schema.optionalKey(VolumeStyle),
    AggregateConfiguration: Schema.optionalKey(AggregateConfiguration),
    SizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(22517998000000000).annotate({
          expected: "a value less than or equal to 22517998000000000",
        }),
      ),
    ),
  }).annotate({ identifier: "OntapVolumeConfiguration" }),
);

export type OntapVolumeConfiguration = {
  readonly FlexCacheEndpointType?: FlexCacheEndpointType;
  readonly JunctionPath?: JunctionPath;
  readonly SecurityStyle?: SecurityStyle;
  readonly SizeInMegabytes?: typeof Schema.Number.Type;
  readonly StorageEfficiencyEnabled?: typeof Schema.Boolean.Type;
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly StorageVirtualMachineRoot?: typeof Schema.Boolean.Type;
  readonly TieringPolicy?: TieringPolicy;
  readonly UUID?: UUID;
  readonly OntapVolumeType?: OntapVolumeType;
  readonly SnapshotPolicy?: SnapshotPolicy;
  readonly CopyTagsToBackups?: typeof Schema.Boolean.Type;
  readonly SnaplockConfiguration?: SnaplockConfiguration;
  readonly VolumeStyle?: VolumeStyle;
  readonly AggregateConfiguration?: AggregateConfiguration;
  readonly SizeInBytes?: typeof Schema.Number.Type;
};

export const CreateAndAttachS3AccessPointResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      S3AccessPointAttachment: Schema.optionalKey(S3AccessPointAttachment),
    }),
  );

export type CreateAndAttachS3AccessPointResponse = {
  readonly S3AccessPointAttachment?: S3AccessPointAttachment;
};

export const DescribeS3AccessPointAttachmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      S3AccessPointAttachments: Schema.optionalKey(
        Schema.Array(S3AccessPointAttachment).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeS3AccessPointAttachmentsResponse = {
  readonly S3AccessPointAttachments?: ReadonlyArray<S3AccessPointAttachment>;
  readonly NextToken?: NextToken;
};

export const CreateFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    FileSystemType: FileSystemType,
    StorageCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    StorageType: Schema.optionalKey(StorageType),
    SubnetIds: Schema.Array(SubnetId).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
    SecurityGroupIds: Schema.optionalKey(
      Schema.Array(SecurityGroupId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    KmsKeyId: Schema.optionalKey(KmsKeyId),
    WindowsConfiguration: Schema.optionalKey(
      CreateFileSystemWindowsConfiguration,
    ),
    LustreConfiguration: Schema.optionalKey(
      CreateFileSystemLustreConfiguration,
    ),
    OntapConfiguration: Schema.optionalKey(CreateFileSystemOntapConfiguration),
    FileSystemTypeVersion: Schema.optionalKey(FileSystemTypeVersion),
    OpenZFSConfiguration: Schema.optionalKey(
      CreateFileSystemOpenZFSConfiguration,
    ),
    NetworkType: Schema.optionalKey(NetworkType),
  }),
);

export type CreateFileSystemRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemType: FileSystemType;
  readonly StorageCapacity?: typeof Schema.Number.Type;
  readonly StorageType?: StorageType;
  readonly SubnetIds: ReadonlyArray<SubnetId>;
  readonly SecurityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly KmsKeyId?: KmsKeyId;
  readonly WindowsConfiguration?: CreateFileSystemWindowsConfiguration;
  readonly LustreConfiguration?: CreateFileSystemLustreConfiguration;
  readonly OntapConfiguration?: CreateFileSystemOntapConfiguration;
  readonly FileSystemTypeVersion?: FileSystemTypeVersion;
  readonly OpenZFSConfiguration?: CreateFileSystemOpenZFSConfiguration;
  readonly NetworkType?: NetworkType;
};

export const CreateFileSystemFromBackupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupId: BackupId,
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      SubnetIds: Schema.Array(SubnetId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      SecurityGroupIds: Schema.optionalKey(
        Schema.Array(SecurityGroupId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      WindowsConfiguration: Schema.optionalKey(
        CreateFileSystemWindowsConfiguration,
      ),
      LustreConfiguration: Schema.optionalKey(
        CreateFileSystemLustreConfiguration,
      ),
      StorageType: Schema.optionalKey(StorageType),
      KmsKeyId: Schema.optionalKey(KmsKeyId),
      FileSystemTypeVersion: Schema.optionalKey(FileSystemTypeVersion),
      OpenZFSConfiguration: Schema.optionalKey(
        CreateFileSystemOpenZFSConfiguration,
      ),
      StorageCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NetworkType: Schema.optionalKey(NetworkType),
    }),
  );

export type CreateFileSystemFromBackupRequest = {
  readonly BackupId: BackupId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SubnetIds: ReadonlyArray<SubnetId>;
  readonly SecurityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly WindowsConfiguration?: CreateFileSystemWindowsConfiguration;
  readonly LustreConfiguration?: CreateFileSystemLustreConfiguration;
  readonly StorageType?: StorageType;
  readonly KmsKeyId?: KmsKeyId;
  readonly FileSystemTypeVersion?: FileSystemTypeVersion;
  readonly OpenZFSConfiguration?: CreateFileSystemOpenZFSConfiguration;
  readonly StorageCapacity?: typeof Schema.Number.Type;
  readonly NetworkType?: NetworkType;
};

export const CreateVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    VolumeType: VolumeType,
    Name: VolumeName,
    OntapConfiguration: Schema.optionalKey(CreateOntapVolumeConfiguration),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    OpenZFSConfiguration: Schema.optionalKey(CreateOpenZFSVolumeConfiguration),
  }),
);

export type CreateVolumeRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly VolumeType: VolumeType;
  readonly Name: VolumeName;
  readonly OntapConfiguration?: CreateOntapVolumeConfiguration;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly OpenZFSConfiguration?: CreateOpenZFSVolumeConfiguration;
};

export const CreateVolumeFromBackupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupId: BackupId,
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      Name: VolumeName,
      OntapConfiguration: Schema.optionalKey(CreateOntapVolumeConfiguration),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
);

export type CreateVolumeFromBackupRequest = {
  readonly BackupId: BackupId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Name: VolumeName;
  readonly OntapConfiguration?: CreateOntapVolumeConfiguration;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    VolumeId: VolumeId,
    OntapConfiguration: Schema.optionalKey(UpdateOntapVolumeConfiguration),
    Name: Schema.optionalKey(VolumeName),
    OpenZFSConfiguration: Schema.optionalKey(UpdateOpenZFSVolumeConfiguration),
  }),
);

export type UpdateVolumeRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly VolumeId: VolumeId;
  readonly OntapConfiguration?: UpdateOntapVolumeConfiguration;
  readonly Name?: VolumeName;
  readonly OpenZFSConfiguration?: UpdateOpenZFSVolumeConfiguration;
};

export const Volume = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    FileSystemId: Schema.optionalKey(FileSystemId),
    Lifecycle: Schema.optionalKey(VolumeLifecycle),
    Name: Schema.optionalKey(VolumeName),
    OntapConfiguration: Schema.optionalKey(OntapVolumeConfiguration),
    ResourceARN: Schema.optionalKey(ResourceARN),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    VolumeId: Schema.optionalKey(VolumeId),
    VolumeType: Schema.optionalKey(VolumeType),
    LifecycleTransitionReason: Schema.optionalKey(LifecycleTransitionReason),
    AdministrativeActions: Schema.optionalKey(
      Schema.Array(
        Schema.suspend(
          (): Schema.Codec<AdministrativeAction> => AdministrativeAction,
        ),
      ).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    OpenZFSConfiguration: Schema.optionalKey(OpenZFSVolumeConfiguration),
  }).annotate({ identifier: "Volume" }),
);

export type Volume = {
  readonly CreationTime?: typeof Schema.Number.Type;
  readonly FileSystemId?: FileSystemId;
  readonly Lifecycle?: VolumeLifecycle;
  readonly Name?: VolumeName;
  readonly OntapConfiguration?: OntapVolumeConfiguration;
  readonly ResourceARN?: ResourceARN;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly VolumeId?: VolumeId;
  readonly VolumeType?: VolumeType;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly AdministrativeActions?: ReadonlyArray<AdministrativeAction>;
  readonly OpenZFSConfiguration?: OpenZFSVolumeConfiguration;
};

export const CreateVolumeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Volume: Schema.optionalKey(Volume),
  }),
);

export type CreateVolumeResponse = {
  readonly Volume?: Volume;
};

export const CreateVolumeFromBackupResponse = CreateVolumeResponse;

export type CreateVolumeFromBackupResponse = {
  readonly Volume?: Volume;
};

export const DescribeVolumesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Volumes: Schema.optionalKey(
      Schema.Array(Volume).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeVolumesResponse = {
  readonly Volumes?: ReadonlyArray<Volume>;
  readonly NextToken?: NextToken;
};

export const UpdateVolumeResponse = CreateVolumeResponse;

export type UpdateVolumeResponse = {
  readonly Volume?: Volume;
};

export const AdministrativeAction: Schema.Codec<AdministrativeAction> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AdministrativeActionType: Schema.optionalKey(AdministrativeActionType),
      ProgressPercent: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      RequestTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Status: Schema.optionalKey(Status),
      TargetFileSystemValues: Schema.optionalKey(
        Schema.suspend((): Schema.Codec<FileSystem> => FileSystem),
      ),
      FailureDetails: Schema.optionalKey(AdministrativeActionFailureDetails),
      TargetVolumeValues: Schema.optionalKey(Volume),
      TargetSnapshotValues: Schema.optionalKey(Snapshot),
      TotalTransferBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      RemainingTransferBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Message: Schema.optionalKey(ErrorMessage),
    }).annotate({ identifier: "AdministrativeAction" }),
  );

export type AdministrativeAction = {
  readonly AdministrativeActionType?: AdministrativeActionType;
  readonly ProgressPercent?: typeof Schema.Number.Type;
  readonly RequestTime?: typeof Schema.Number.Type;
  readonly Status?: Status;
  readonly TargetFileSystemValues?: FileSystem;
  readonly FailureDetails?: AdministrativeActionFailureDetails;
  readonly TargetVolumeValues?: Volume;
  readonly TargetSnapshotValues?: Snapshot;
  readonly TotalTransferBytes?: typeof Schema.Number.Type;
  readonly RemainingTransferBytes?: typeof Schema.Number.Type;
  readonly Message?: ErrorMessage;
};

export const CopySnapshotAndUpdateVolumeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VolumeId: Schema.optionalKey(VolumeId),
      Lifecycle: Schema.optionalKey(VolumeLifecycle),
      AdministrativeActions: Schema.optionalKey(
        Schema.Array(AdministrativeAction).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type CopySnapshotAndUpdateVolumeResponse = {
  readonly VolumeId?: VolumeId;
  readonly Lifecycle?: VolumeLifecycle;
  readonly AdministrativeActions?: ReadonlyArray<AdministrativeAction>;
};

export const RestoreVolumeFromSnapshotResponse =
  CopySnapshotAndUpdateVolumeResponse;

export type RestoreVolumeFromSnapshotResponse = {
  readonly VolumeId?: VolumeId;
  readonly Lifecycle?: VolumeLifecycle;
  readonly AdministrativeActions?: ReadonlyArray<AdministrativeAction>;
};

export const FileSystem: Schema.Codec<FileSystem> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OwnerId: Schema.optionalKey(AWSAccountId),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      FileSystemId: Schema.optionalKey(FileSystemId),
      FileSystemType: Schema.optionalKey(FileSystemType),
      Lifecycle: Schema.optionalKey(FileSystemLifecycle),
      FailureDetails: Schema.optionalKey(FileSystemFailureDetails),
      StorageCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageType: Schema.optionalKey(StorageType),
      VpcId: Schema.optionalKey(VpcId),
      SubnetIds: Schema.optionalKey(
        Schema.Array(SubnetId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      NetworkInterfaceIds: Schema.optionalKey(
        Schema.Array(NetworkInterfaceId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      DNSName: Schema.optionalKey(DNSName),
      KmsKeyId: Schema.optionalKey(KmsKeyId),
      ResourceARN: Schema.optionalKey(ResourceARN),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      WindowsConfiguration: Schema.optionalKey(WindowsFileSystemConfiguration),
      LustreConfiguration: Schema.optionalKey(LustreFileSystemConfiguration),
      AdministrativeActions: Schema.optionalKey(
        Schema.Array(AdministrativeAction).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      OntapConfiguration: Schema.optionalKey(OntapFileSystemConfiguration),
      FileSystemTypeVersion: Schema.optionalKey(FileSystemTypeVersion),
      OpenZFSConfiguration: Schema.optionalKey(OpenZFSFileSystemConfiguration),
      NetworkType: Schema.optionalKey(NetworkType),
    }).annotate({ identifier: "FileSystem" }),
  );

export type FileSystem = {
  readonly OwnerId?: AWSAccountId;
  readonly CreationTime?: typeof Schema.Number.Type;
  readonly FileSystemId?: FileSystemId;
  readonly FileSystemType?: FileSystemType;
  readonly Lifecycle?: FileSystemLifecycle;
  readonly FailureDetails?: FileSystemFailureDetails;
  readonly StorageCapacity?: typeof Schema.Number.Type;
  readonly StorageType?: StorageType;
  readonly VpcId?: VpcId;
  readonly SubnetIds?: ReadonlyArray<SubnetId>;
  readonly NetworkInterfaceIds?: ReadonlyArray<NetworkInterfaceId>;
  readonly DNSName?: DNSName;
  readonly KmsKeyId?: KmsKeyId;
  readonly ResourceARN?: ResourceARN;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly WindowsConfiguration?: WindowsFileSystemConfiguration;
  readonly LustreConfiguration?: LustreFileSystemConfiguration;
  readonly AdministrativeActions?: ReadonlyArray<AdministrativeAction>;
  readonly OntapConfiguration?: OntapFileSystemConfiguration;
  readonly FileSystemTypeVersion?: FileSystemTypeVersion;
  readonly OpenZFSConfiguration?: OpenZFSFileSystemConfiguration;
  readonly NetworkType?: NetworkType;
};

export const CreateFileSystemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystem: Schema.optionalKey(FileSystem),
  }),
);

export type CreateFileSystemResponse = {
  readonly FileSystem?: FileSystem;
};

export const CreateFileSystemFromBackupResponse = CreateFileSystemResponse;

export type CreateFileSystemFromBackupResponse = {
  readonly FileSystem?: FileSystem;
};

export const DescribeFileSystemsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FileSystems: Schema.optionalKey(
        Schema.Array(FileSystem).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeFileSystemsResponse = {
  readonly FileSystems?: ReadonlyArray<FileSystem>;
  readonly NextToken?: NextToken;
};

export const ReleaseFileSystemNfsV3LocksResponse = CreateFileSystemResponse;

export type ReleaseFileSystemNfsV3LocksResponse = {
  readonly FileSystem?: FileSystem;
};

export const StartMisconfiguredStateRecoveryResponse = CreateFileSystemResponse;

export type StartMisconfiguredStateRecoveryResponse = {
  readonly FileSystem?: FileSystem;
};

export const UpdateFileSystemResponse = CreateFileSystemResponse;

export type UpdateFileSystemResponse = {
  readonly FileSystem?: FileSystem;
};

export const Backup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupId: BackupId,
    Lifecycle: BackupLifecycle,
    FailureDetails: Schema.optionalKey(BackupFailureDetails),
    Type: BackupType,
    ProgressPercent: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    CreationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    KmsKeyId: Schema.optionalKey(KmsKeyId),
    ResourceARN: Schema.optionalKey(ResourceARN),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    FileSystem: FileSystem,
    DirectoryInformation: Schema.optionalKey(ActiveDirectoryBackupAttributes),
    OwnerId: Schema.optionalKey(AWSAccountId),
    SourceBackupId: Schema.optionalKey(BackupId),
    SourceBackupRegion: Schema.optionalKey(Region),
    ResourceType: Schema.optionalKey(ResourceType),
    Volume: Schema.optionalKey(Volume),
    SizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "Backup" }),
);

export type Backup = {
  readonly BackupId: BackupId;
  readonly Lifecycle: BackupLifecycle;
  readonly FailureDetails?: BackupFailureDetails;
  readonly Type: BackupType;
  readonly ProgressPercent?: typeof Schema.Number.Type;
  readonly CreationTime: typeof Schema.Number.Type;
  readonly KmsKeyId?: KmsKeyId;
  readonly ResourceARN?: ResourceARN;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly FileSystem: FileSystem;
  readonly DirectoryInformation?: ActiveDirectoryBackupAttributes;
  readonly OwnerId?: AWSAccountId;
  readonly SourceBackupId?: BackupId;
  readonly SourceBackupRegion?: Region;
  readonly ResourceType?: ResourceType;
  readonly Volume?: Volume;
  readonly SizeInBytes?: typeof Schema.Number.Type;
};

export const CopyBackupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Backup: Schema.optionalKey(Backup),
  }),
);

export type CopyBackupResponse = {
  readonly Backup?: Backup;
};

export const CreateBackupResponse = CopyBackupResponse;

export type CreateBackupResponse = {
  readonly Backup?: Backup;
};

export const DescribeBackupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Backups: Schema.optionalKey(
      Schema.Array(Backup).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeBackupsResponse = {
  readonly Backups?: ReadonlyArray<Backup>;
  readonly NextToken?: NextToken;
};
