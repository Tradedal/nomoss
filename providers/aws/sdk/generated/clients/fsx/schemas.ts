// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-za-z0-9_.-]{0,63}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(task-[0-9a-f]{17,})$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(backup-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]{1,20}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{1,2048}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!\\/).{0,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+-[a-zA-Z0-9]{6}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,44}$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{0,4096}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9](.[0-9]*)*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(subnet-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(sg-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(rtb-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^d-[0-9a-f]{10}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:.-]{0,256}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(snapmirrorpol-[0-9a-f]{17})$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:.-]{1,203}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,47}$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,41}$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(clusterpeer-[0-9a-f]{17})$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(dra-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(fc-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(snapmirror-[0-9a-f]{17})$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^((fs)?volsnap-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^snapshotpol-[0-9a-f]{17}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(svmpeer-[0-9a-f]{17})$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([Tt][Rr][Uu][Ee]|[Ff][Aa][Ll][Ss][Ee])$", "u"),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,36}$", "u"),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(vpc-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(eni-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([01]\\d|2[0-3]):?([0-5]\\d)$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$", "u"),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,43}$", "u"),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:.-]{1,256}$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,512}$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?\\-_]*$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z\\\\-]{1,63}$", "u")),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([A-Za-z0-9_-]{1,8})$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$",
      "u",
    ),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$",
      "u",
    ),
  ),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{1,256}$", "u")),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9]{1,10}):([0-9]{1,10})$", "u")),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-9\\[\\]\\-]*\\.){3}([0-9\\[\\]\\-]*)@tcp$",
      "u",
    ),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(aggr[0-9]{1,2})$", "u")),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-za-z0-9_\\.:\\-\\/]*$", "u")),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -~]{1,128}$", "u")),
);

export const DescribeSharedVpcConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DescribeSharedVpcConfigurationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof Schema_String.Type;

export const FileSystemId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(11),
    isMaxCodePoints(21),
    schemaPattern_2.annotate({ identifier: "FileSystemId" }),
  ),
);

export type FileSystemId = typeof Schema_String.Type;

export const AlternateDNSName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(253),
    schemaPattern_3.annotate({ identifier: "AlternateDNSName" }),
  ),
);

export type AlternateDNSName = typeof Schema_String.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof Schema_String.Type;

export const TaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "TaskId" }),
  ),
);

export type TaskId = typeof Schema_String.Type;

export const DataRepositoryTaskLifecycle = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PENDING"),
      Literal("EXECUTING"),
      Literal("FAILED"),
      Literal("SUCCEEDED"),
      Literal("CANCELED"),
      Literal("CANCELING"),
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
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "SourceBackupId" }),
  ),
);

export type SourceBackupId = typeof Schema_String.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20),
    schemaPattern_6.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Schema_String.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof Schema_String.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "Parameter" })),
);

export type Parameter = typeof Schema_String.Type;

export const ServiceLimit = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FILE_SYSTEM_COUNT"),
    Literal("TOTAL_THROUGHPUT_CAPACITY"),
    Literal("TOTAL_STORAGE"),
    Literal("TOTAL_USER_INITIATED_BACKUPS"),
    Literal("TOTAL_USER_TAGS"),
    Literal("TOTAL_IN_PROGRESS_COPY_BACKUPS"),
    Literal("STORAGE_VIRTUAL_MACHINES_PER_FILE_SYSTEM"),
    Literal("VOLUMES_PER_FILE_SYSTEM"),
    Literal("TOTAL_SSD_IOPS"),
    Literal("FILE_CACHE_COUNT"),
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
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "BackupId" }),
  ),
);

export type BackupId = typeof Schema_String.Type;

export const VolumeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(23),
    isMaxCodePoints(23),
    schemaPattern_8.annotate({ identifier: "VolumeId" }),
  ),
);

export type VolumeId = typeof Schema_String.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    isMaxCodePoints(512),
    schemaPattern_9.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof Schema_String.Type;

export const OpenZFSCopyStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CLONE"),
    Literal("FULL_COPY"),
    Literal("INCREMENTAL_COPY"),
  ]).annotate({ identifier: "OpenZFSCopyStrategy" }),
);

export type OpenZFSCopyStrategy = "CLONE" | "FULL_COPY" | "INCREMENTAL_COPY";

export const UpdateOpenZFSVolumeOption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DELETE_INTERMEDIATE_SNAPSHOTS"),
    Literal("DELETE_CLONED_VOLUMES"),
    Literal("DELETE_INTERMEDIATE_DATA"),
  ]).annotate({ identifier: "UpdateOpenZFSVolumeOption" }),
);

export type UpdateOpenZFSVolumeOption =
  | "DELETE_INTERMEDIATE_SNAPSHOTS"
  | "DELETE_CLONED_VOLUMES"
  | "DELETE_INTERMEDIATE_DATA";

export const VolumeLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("DELETING"),
    Literal("FAILED"),
    Literal("MISCONFIGURED"),
    Literal("PENDING"),
    Literal("AVAILABLE"),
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
    Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(50),
      schemaPattern_10.annotate({ identifier: "S3AccessPointAttachmentName" }),
    ),
);

export type S3AccessPointAttachmentName = typeof Schema_String.Type;

export const S3AccessPointAttachmentType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("OPENZFS"), Literal("ONTAP")]).annotate({
      identifier: "S3AccessPointAttachmentType",
    }),
);

export type S3AccessPointAttachmentType = "OPENZFS" | "ONTAP";

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ErrorCode" }),
  ),
);

export type ErrorCode = typeof Schema_String.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(45),
    schemaPattern_11.annotate({ identifier: "IpAddress" }),
  ),
);

export type IpAddress = typeof Schema_String.Type;

export const CustomerSecretsManagerARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(64),
    isMaxCodePoints(1024),
    schemaPattern_12.annotate({ identifier: "CustomerSecretsManagerARN" }),
  ),
);

export type CustomerSecretsManagerARN = typeof Schema_String.Type;

export const PeerClusterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(44),
    schemaPattern_13.annotate({ identifier: "PeerClusterName" }),
  ),
);

export type PeerClusterName = typeof Schema_String.Type;

export const AllowedSvmMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL"), Literal("NONE"), Literal("SPECIFIED")]).annotate({
    identifier: "AllowedSvmMode",
  }),
);

export type AllowedSvmMode = "ALL" | "NONE" | "SPECIFIED";

export const StorageVirtualMachineId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(21),
    isMaxCodePoints(21),
    schemaPattern_14.annotate({ identifier: "StorageVirtualMachineId" }),
  ),
);

export type StorageVirtualMachineId = typeof Schema_String.Type;

export const Namespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_15.annotate({ identifier: "Namespace" }),
  ),
);

export type Namespace = typeof Schema_String.Type;

export const ArchivePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(4357),
    schemaPattern_16.annotate({ identifier: "ArchivePath" }),
  ),
);

export type ArchivePath = typeof Schema_String.Type;

export const DataRepositoryTaskType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EXPORT_TO_REPOSITORY"),
    Literal("IMPORT_METADATA_FROM_REPOSITORY"),
    Literal("RELEASE_DATA_FROM_FILESYSTEM"),
    Literal("AUTO_RELEASE_DATA"),
  ]).annotate({ identifier: "DataRepositoryTaskType" }),
);

export type DataRepositoryTaskType =
  | "EXPORT_TO_REPOSITORY"
  | "IMPORT_METADATA_FROM_REPOSITORY"
  | "RELEASE_DATA_FROM_FILESYSTEM"
  | "AUTO_RELEASE_DATA";

export const DataRepositoryTaskPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_17.annotate({ identifier: "DataRepositoryTaskPath" }),
  ),
);

export type DataRepositoryTaskPath = typeof Schema_String.Type;

export const FileCacheType = /* @__PURE__ */ initializeSchema(() =>
  Literal("LUSTRE").annotate({ identifier: "FileCacheType" }),
);

export type FileCacheType = "LUSTRE";

export const FileSystemTypeVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20),
    schemaPattern_18.annotate({ identifier: "FileSystemTypeVersion" }),
  ),
);

export type FileSystemTypeVersion = typeof Schema_String.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(15),
    isMaxCodePoints(24),
    schemaPattern_19.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof Schema_String.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(11),
    isMaxCodePoints(20),
    schemaPattern_20.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof Schema_String.Type;

export const RouteTableId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(21),
    schemaPattern_21.annotate({ identifier: "RouteTableId" }),
  ),
);

export type RouteTableId = typeof Schema_String.Type;

export const FileSystemType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("WINDOWS"),
    Literal("LUSTRE"),
    Literal("ONTAP"),
    Literal("OPENZFS"),
  ]).annotate({ identifier: "FileSystemType" }),
);

export type FileSystemType = "WINDOWS" | "LUSTRE" | "ONTAP" | "OPENZFS";

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SSD"),
    Literal("HDD"),
    Literal("INTELLIGENT_TIERING"),
  ]).annotate({ identifier: "StorageType" }),
);

export type StorageType = "SSD" | "HDD" | "INTELLIGENT_TIERING";

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IPV4"), Literal("DUAL")]).annotate({
    identifier: "NetworkType",
  }),
);

export type NetworkType = "IPV4" | "DUAL";

export const DirectoryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_22.annotate({ identifier: "DirectoryId" }),
  ),
);

export type DirectoryId = typeof Schema_String.Type;

export const ActiveDirectoryErrorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DOMAIN_NOT_FOUND"),
    Literal("INCOMPATIBLE_DOMAIN_MODE"),
    Literal("WRONG_VPC"),
    Literal("INVALID_NETWORK_TYPE"),
    Literal("INVALID_DOMAIN_STAGE"),
  ]).annotate({ identifier: "ActiveDirectoryErrorType" }),
);

export type ActiveDirectoryErrorType =
  | "DOMAIN_NOT_FOUND"
  | "INCOMPATIBLE_DOMAIN_MODE"
  | "WRONG_VPC"
  | "INVALID_NETWORK_TYPE"
  | "INVALID_DOMAIN_STAGE";

export const SnapmirrorPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "SnapmirrorPolicyName" }),
  ),
);

export type SnapmirrorPolicyName = typeof Schema_String.Type;

export const SnapmirrorPolicySnapshotCopyMode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("COPY_ALL_SOURCE_SNAPSHOTS"),
      Literal("COPY_LATEST_SOURCE_SNAPSHOT"),
      Literal("NO_CREATE_SNAPSHOT_ON_SOURCE"),
    ]).annotate({ identifier: "SnapmirrorPolicySnapshotCopyMode" }),
  );

export type SnapmirrorPolicySnapshotCopyMode =
  | "COPY_ALL_SOURCE_SNAPSHOTS"
  | "COPY_LATEST_SOURCE_SNAPSHOT"
  | "NO_CREATE_SNAPSHOT_ON_SOURCE";

export const SnapmirrorTransferScheduleName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_23.annotate({
        identifier: "SnapmirrorTransferScheduleName",
      }),
    ),
);

export type SnapmirrorTransferScheduleName = typeof Schema_String.Type;

export const SnapmirrorPolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_24.annotate({ identifier: "SnapmirrorPolicyId" }),
  ),
);

export type SnapmirrorPolicyId = typeof Schema_String.Type;

export const SnapshotName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(203),
    schemaPattern_25.annotate({ identifier: "SnapshotName" }),
  ),
);

export type SnapshotName = typeof Schema_String.Type;

export const SnapshotPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "SnapshotPolicyName" }),
  ),
);

export type SnapshotPolicyName = typeof Schema_String.Type;

export const StorageVirtualMachineName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(47),
    schemaPattern_26.annotate({ identifier: "StorageVirtualMachineName" }),
  ),
);

export type StorageVirtualMachineName = typeof Schema_String.Type;

export const AdminPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(8),
    isMaxCodePoints(50),
    schemaPattern_27.annotate({ identifier: "AdminPassword" }),
  ),
);

export type AdminPassword = typeof Schema_String.Type;

export const StorageVirtualMachineRootVolumeSecurityStyle =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("UNIX"), Literal("NTFS"), Literal("MIXED")]).annotate({
      identifier: "StorageVirtualMachineRootVolumeSecurityStyle",
    }),
  );

export type StorageVirtualMachineRootVolumeSecurityStyle =
  | "UNIX"
  | "NTFS"
  | "MIXED";

export const PeerSvmName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(47),
    schemaPattern_26.annotate({ identifier: "PeerSvmName" }),
  ),
);

export type PeerSvmName = typeof Schema_String.Type;

export const StorageVirtualMachinePeerApplication =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("SNAPMIRROR"),
      Literal("FILE_COPY"),
      Literal("LUN_COPY"),
      Literal("FLEXCACHE"),
    ]).annotate({ identifier: "StorageVirtualMachinePeerApplication" }),
  );

export type StorageVirtualMachinePeerApplication =
  | "SNAPMIRROR"
  | "FILE_COPY"
  | "LUN_COPY"
  | "FLEXCACHE";

export const PeerSvmAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(41),
    schemaPattern_28.annotate({ identifier: "PeerSvmAlias" }),
  ),
);

export type PeerSvmAlias = typeof Schema_String.Type;

export const VolumeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ONTAP"), Literal("OPENZFS")]).annotate({
    identifier: "VolumeType",
  }),
);

export type VolumeType = "ONTAP" | "OPENZFS";

export const VolumeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(203),
    schemaPattern_29.annotate({ identifier: "VolumeName" }),
  ),
);

export type VolumeName = typeof Schema_String.Type;

export const BackupLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("CREATING"),
    Literal("TRANSFERRING"),
    Literal("DELETED"),
    Literal("FAILED"),
    Literal("PENDING"),
    Literal("COPYING"),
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

export const ClusterPeerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_30.annotate({ identifier: "ClusterPeerId" }),
  ),
);

export type ClusterPeerId = typeof Schema_String.Type;

export const ClusterPeerLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("DELETING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ClusterPeerLifecycle" }),
);

export type ClusterPeerLifecycle =
  | "CREATING"
  | "CREATED"
  | "DELETING"
  | "FAILED";

export const DataRepositoryAssociationId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(13),
      isMaxCodePoints(23),
      schemaPattern_31.annotate({ identifier: "DataRepositoryAssociationId" }),
    ),
);

export type DataRepositoryAssociationId = typeof Schema_String.Type;

export const DataRepositoryLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("AVAILABLE"),
    Literal("MISCONFIGURED"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("FAILED"),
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
  Schema_String.check(
    isMinCodePoints(11),
    isMaxCodePoints(21),
    schemaPattern_32.annotate({ identifier: "FileCacheId" }),
  ),
);

export type FileCacheId = typeof Schema_String.Type;

export const FileCacheLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("UPDATING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "FileCacheLifecycle" }),
);

export type FileCacheLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "DELETING"
  | "UPDATING"
  | "FAILED";

export const FileSystemLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("CREATING"),
    Literal("FAILED"),
    Literal("DELETING"),
    Literal("MISCONFIGURED"),
    Literal("UPDATING"),
    Literal("MISCONFIGURED_UNAVAILABLE"),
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

export const SnapmirrorPolicyLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("DELETING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "SnapmirrorPolicyLifecycle" }),
);

export type SnapmirrorPolicyLifecycle =
  | "CREATING"
  | "CREATED"
  | "DELETING"
  | "FAILED";

export const SnapmirrorRelationshipId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_33.annotate({ identifier: "SnapmirrorRelationshipId" }),
  ),
);

export type SnapmirrorRelationshipId = typeof Schema_String.Type;

export const SnapmirrorRelationshipLifecycle = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CREATING"),
      Literal("CREATED"),
      Literal("DELETING"),
      Literal("FAILED"),
    ]).annotate({ identifier: "SnapmirrorRelationshipLifecycle" }),
);

export type SnapmirrorRelationshipLifecycle =
  | "CREATING"
  | "CREATED"
  | "DELETING"
  | "FAILED";

export const SnapshotId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(11),
    isMaxCodePoints(28),
    schemaPattern_34.annotate({ identifier: "SnapshotId" }),
  ),
);

export type SnapshotId = typeof Schema_String.Type;

export const SnapshotLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("AVAILABLE"),
    Literal("FAILED"),
  ]).annotate({ identifier: "SnapshotLifecycle" }),
);

export type SnapshotLifecycle =
  | "PENDING"
  | "CREATING"
  | "DELETING"
  | "AVAILABLE"
  | "FAILED";

export const SnapshotPolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(29),
    isMaxCodePoints(29),
    schemaPattern_35.annotate({ identifier: "SnapshotPolicyId" }),
  ),
);

export type SnapshotPolicyId = typeof Schema_String.Type;

export const SnapshotPolicyLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("DELETING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "SnapshotPolicyLifecycle" }),
);

export type SnapshotPolicyLifecycle =
  | "CREATING"
  | "CREATED"
  | "DELETING"
  | "FAILED";

export const StorageVirtualMachineLifecycle = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CREATED"),
      Literal("CREATING"),
      Literal("DELETING"),
      Literal("FAILED"),
      Literal("MISCONFIGURED"),
      Literal("PENDING"),
    ]).annotate({ identifier: "StorageVirtualMachineLifecycle" }),
);

export type StorageVirtualMachineLifecycle =
  | "CREATED"
  | "CREATING"
  | "DELETING"
  | "FAILED"
  | "MISCONFIGURED"
  | "PENDING";

export const StorageVirtualMachinePeerId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_36.annotate({ identifier: "StorageVirtualMachinePeerId" }),
    ),
);

export type StorageVirtualMachinePeerId = typeof Schema_String.Type;

export const StorageVirtualMachinePeerLifecycle =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("CREATING"),
      Literal("CREATED"),
      Literal("DELETING"),
      Literal("FAILED"),
    ]).annotate({ identifier: "StorageVirtualMachinePeerLifecycle" }),
  );

export type StorageVirtualMachinePeerLifecycle =
  | "CREATING"
  | "CREATED"
  | "DELETING"
  | "FAILED";

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_37.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const VerboseFlag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(5),
    schemaPattern_38.annotate({ identifier: "VerboseFlag" }),
  ),
);

export type VerboseFlag = typeof Schema_String.Type;

export const S3AccessPointAttachmentLifecycle =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("AVAILABLE"),
      Literal("CREATING"),
      Literal("DELETING"),
      Literal("UPDATING"),
      Literal("FAILED"),
      Literal("MISCONFIGURED"),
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
  Union([
    Literal("DELETE_INTERMEDIATE_SNAPSHOTS"),
    Literal("DELETE_CLONED_VOLUMES"),
  ]).annotate({ identifier: "RestoreOpenZFSVolumeOption" }),
);

export type RestoreOpenZFSVolumeOption =
  | "DELETE_INTERMEDIATE_SNAPSHOTS"
  | "DELETE_CLONED_VOLUMES";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_39.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const UpdatableSnapmirrorRelationshipState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("SNAPMIRRORED"),
      Literal("PAUSED"),
      Literal("BROKEN_OFF"),
    ]).annotate({ identifier: "UpdatableSnapmirrorRelationshipState" }),
  );

export type UpdatableSnapmirrorRelationshipState =
  | "SNAPMIRRORED"
  | "PAUSED"
  | "BROKEN_OFF";

export const StorageVirtualMachinePeerUpdateState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PEERED"),
      Literal("REJECTED"),
      Literal("SUSPENDED"),
    ]).annotate({ identifier: "StorageVirtualMachinePeerUpdateState" }),
  );

export type StorageVirtualMachinePeerUpdateState =
  | "PEERED"
  | "REJECTED"
  | "SUSPENDED";

export const AliasLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("CREATE_FAILED"),
    Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "AliasLifecycle" }),
);

export type AliasLifecycle =
  | "AVAILABLE"
  | "CREATING"
  | "DELETING"
  | "CREATE_FAILED"
  | "DELETE_FAILED";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_39.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const BackupType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AUTOMATIC"),
    Literal("USER_INITIATED"),
    Literal("AWS_BACKUP"),
  ]).annotate({ identifier: "BackupType" }),
);

export type BackupType = "AUTOMATIC" | "USER_INITIATED" | "AWS_BACKUP";

export const AWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_40.annotate({ identifier: "AWSAccountId" }),
  ),
);

export type AWSAccountId = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FILE_SYSTEM"), Literal("VOLUME")]).annotate({
    identifier: "ResourceType",
  }),
);

export type ResourceType = "FILE_SYSTEM" | "VOLUME";

export const AdministrativeActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FILE_SYSTEM_UPDATE"),
    Literal("STORAGE_OPTIMIZATION"),
    Literal("FILE_SYSTEM_ALIAS_ASSOCIATION"),
    Literal("FILE_SYSTEM_ALIAS_DISASSOCIATION"),
    Literal("VOLUME_UPDATE"),
    Literal("SNAPSHOT_UPDATE"),
    Literal("RELEASE_NFS_V3_LOCKS"),
    Literal("VOLUME_RESTORE"),
    Literal("THROUGHPUT_OPTIMIZATION"),
    Literal("IOPS_OPTIMIZATION"),
    Literal("STORAGE_TYPE_OPTIMIZATION"),
    Literal("MISCONFIGURED_STATE_RECOVERY"),
    Literal("VOLUME_UPDATE_WITH_SNAPSHOT"),
    Literal("VOLUME_INITIALIZE_WITH_SNAPSHOT"),
    Literal("DOWNLOAD_DATA_FROM_BACKUP"),
    Literal("VOLUME_CLONE_SPLIT"),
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
  | "DOWNLOAD_DATA_FROM_BACKUP"
  | "VOLUME_CLONE_SPLIT";

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FAILED"),
    Literal("IN_PROGRESS"),
    Literal("PENDING"),
    Literal("COMPLETED"),
    Literal("UPDATED_OPTIMIZING"),
    Literal("OPTIMIZING"),
    Literal("PAUSED"),
    Literal("CANCELLED"),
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
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200000).annotate({ identifier: "AccessPointPolicy" }),
  ),
);

export type AccessPointPolicy = typeof Schema_String.Type;

export const ClusterPeerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ClusterPeerStatus" }),
  ),
);

export type ClusterPeerStatus = typeof Schema_String.Type;

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(36),
    schemaPattern_41.annotate({ identifier: "UUID" }),
  ),
);

export type UUID = typeof Schema_String.Type;

export const ReportFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("REPORT_CSV_20191124").annotate({ identifier: "ReportFormat" }),
);

export type ReportFormat = "REPORT_CSV_20191124";

export const ReportScope = /* @__PURE__ */ initializeSchema(() =>
  Literal("FAILED_FILES_ONLY").annotate({ identifier: "ReportScope" }),
);

export type ReportScope = "FAILED_FILES_ONLY";

export const DataRepositoryTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    SucceededCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    FailedCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReleasedCapacity: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "DataRepositoryTaskStatus" }),
);

export type DataRepositoryTaskStatus = {
  readonly TotalCount?: typeof Schema_Number.Type;
  readonly SucceededCount?: typeof Schema_Number.Type;
  readonly FailedCount?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly ReleasedCapacity?: typeof Schema_Number.Type;
};

export const FileCacheLustreDeploymentType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("CACHE_1").annotate({
      identifier: "FileCacheLustreDeploymentType",
    }),
);

export type FileCacheLustreDeploymentType = "CACHE_1";

export const WeeklyTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(7),
    schemaPattern_42.annotate({ identifier: "WeeklyTime" }),
  ),
);

export type WeeklyTime = typeof Schema_String.Type;

export const FileCacheLustreMetadataConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageCapacity: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    }).annotate({ identifier: "FileCacheLustreMetadataConfiguration" }),
  );

export type FileCacheLustreMetadataConfiguration = {
  readonly StorageCapacity: typeof Schema_Number.Type;
};

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(21),
    schemaPattern_43.annotate({ identifier: "VpcId" }),
  ),
);

export type VpcId = typeof Schema_String.Type;

export const NetworkInterfaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(21),
    schemaPattern_44.annotate({ identifier: "NetworkInterfaceId" }),
  ),
);

export type NetworkInterfaceId = typeof Schema_String.Type;

export const DNSName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(275),
    schemaPattern_45.annotate({ identifier: "DNSName" }),
  ),
);

export type DNSName = typeof Schema_String.Type;

export const WindowsDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MULTI_AZ_1"),
    Literal("SINGLE_AZ_1"),
    Literal("SINGLE_AZ_2"),
  ]).annotate({ identifier: "WindowsDeploymentType" }),
);

export type WindowsDeploymentType =
  | "MULTI_AZ_1"
  | "SINGLE_AZ_1"
  | "SINGLE_AZ_2";

export const DailyTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(5),
    schemaPattern_46.annotate({ identifier: "DailyTime" }),
  ),
);

export type DailyTime = typeof Schema_String.Type;

export const LustreDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SCRATCH_1"),
    Literal("SCRATCH_2"),
    Literal("PERSISTENT_1"),
    Literal("PERSISTENT_2"),
  ]).annotate({ identifier: "LustreDeploymentType" }),
);

export type LustreDeploymentType =
  | "SCRATCH_1"
  | "SCRATCH_2"
  | "PERSISTENT_1"
  | "PERSISTENT_2";

export const AutoImportPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NONE"),
    Literal("NEW"),
    Literal("NEW_CHANGED"),
    Literal("NEW_CHANGED_DELETED"),
  ]).annotate({ identifier: "AutoImportPolicyType" }),
);

export type AutoImportPolicyType =
  | "NONE"
  | "NEW"
  | "NEW_CHANGED"
  | "NEW_CHANGED_DELETED";

export const DriveCacheType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("READ")]).annotate({
    identifier: "DriveCacheType",
  }),
);

export type DriveCacheType = "NONE" | "READ";

export const DataCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("LZ4")]).annotate({
    identifier: "DataCompressionType",
  }),
);

export type DataCompressionType = "NONE" | "LZ4";

export const OntapDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MULTI_AZ_1"),
    Literal("SINGLE_AZ_1"),
    Literal("SINGLE_AZ_2"),
    Literal("MULTI_AZ_2"),
    Literal("SINGLE_AZ_3"),
    Literal("MULTI_AZ_3"),
  ]).annotate({ identifier: "OntapDeploymentType" }),
);

export type OntapDeploymentType =
  | "MULTI_AZ_1"
  | "SINGLE_AZ_1"
  | "SINGLE_AZ_2"
  | "MULTI_AZ_2"
  | "SINGLE_AZ_3"
  | "MULTI_AZ_3";

export const IpAddressRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(9),
    isMaxCodePoints(17),
    schemaPattern_47.annotate({ identifier: "IpAddressRange" }),
  ),
);

export type IpAddressRange = typeof Schema_String.Type;

export const Ipv6AddressRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(43),
    schemaPattern_48.annotate({ identifier: "Ipv6AddressRange" }),
  ),
);

export type Ipv6AddressRange = typeof Schema_String.Type;

export const OpenZFSDeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SINGLE_AZ_1"),
    Literal("SINGLE_AZ_2"),
    Literal("SINGLE_AZ_HA_1"),
    Literal("SINGLE_AZ_HA_2"),
    Literal("MULTI_AZ_1"),
  ]).annotate({ identifier: "OpenZFSDeploymentType" }),
);

export type OpenZFSDeploymentType =
  | "SINGLE_AZ_1"
  | "SINGLE_AZ_2"
  | "SINGLE_AZ_HA_1"
  | "SINGLE_AZ_HA_2"
  | "MULTI_AZ_1";

export const SnapmirrorLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(31).annotate({ identifier: "SnapmirrorLabel" }),
  ),
);

export type SnapmirrorLabel = typeof Schema_String.Type;

export const SnapmirrorPolicyCreationScheduleName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_49.annotate({
        identifier: "SnapmirrorPolicyCreationScheduleName",
      }),
    ),
  );

export type SnapmirrorPolicyCreationScheduleName = typeof Schema_String.Type;

export const SnapmirrorPolicyScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FILESYSTEM"), Literal("SVM")]).annotate({
    identifier: "SnapmirrorPolicyScope",
  }),
);

export type SnapmirrorPolicyScope = "FILESYSTEM" | "SVM";

export const SnapmirrorPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_50.annotate({ identifier: "SnapmirrorPath" }),
  ),
);

export type SnapmirrorPath = typeof Schema_String.Type;

export const SnapmirrorRelationshipState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("UNINITIALIZED"),
      Literal("TRANSFERRING"),
      Literal("SNAPMIRRORED"),
      Literal("PAUSED"),
      Literal("BROKEN_OFF"),
    ]).annotate({ identifier: "SnapmirrorRelationshipState" }),
);

export type SnapmirrorRelationshipState =
  | "UNINITIALIZED"
  | "TRANSFERRING"
  | "SNAPMIRRORED"
  | "PAUSED"
  | "BROKEN_OFF";

export const SnapmirrorUnhealthyReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "SnapmirrorUnhealthyReason" }),
  ),
);

export type SnapmirrorUnhealthyReason = typeof Schema_String.Type;

export const SnapshotType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ONTAP"), Literal("OPENZFS")]).annotate({
    identifier: "SnapshotType",
  }),
);

export type SnapshotType = "ONTAP" | "OPENZFS";

export const SnapshotPolicyScheduleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "SnapshotPolicyScheduleName" }),
  ),
);

export type SnapshotPolicyScheduleName = typeof Schema_String.Type;

export const SnapshotPolicySchedulePrefix = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255).annotate({
        identifier: "SnapshotPolicySchedulePrefix",
      }),
    ),
);

export type SnapshotPolicySchedulePrefix = typeof Schema_String.Type;

export const SnapshotPolicyScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FILESYSTEM"), Literal("SVM")]).annotate({
    identifier: "SnapshotPolicyScope",
  }),
);

export type SnapshotPolicyScope = "FILESYSTEM" | "SVM";

export const NetBiosAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(15),
    schemaPattern_51.annotate({ identifier: "NetBiosAlias" }),
  ),
);

export type NetBiosAlias = typeof Schema_String.Type;

export const StorageVirtualMachineSubtype = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("DEFAULT"),
      Literal("DP_DESTINATION"),
      Literal("SYNC_DESTINATION"),
      Literal("SYNC_SOURCE"),
    ]).annotate({ identifier: "StorageVirtualMachineSubtype" }),
);

export type StorageVirtualMachineSubtype =
  | "DEFAULT"
  | "DP_DESTINATION"
  | "SYNC_DESTINATION"
  | "SYNC_SOURCE";

export const StorageVirtualMachinePeerState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PEERED"),
      Literal("REJECTED"),
      Literal("SUSPENDED"),
      Literal("INITIATED"),
      Literal("PENDING"),
      Literal("INITIALIZING"),
    ]).annotate({ identifier: "StorageVirtualMachinePeerState" }),
);

export type StorageVirtualMachinePeerState =
  | "PEERED"
  | "REJECTED"
  | "SUSPENDED"
  | "INITIATED"
  | "PENDING"
  | "INITIALIZING";

export const JunctionPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_51.annotate({ identifier: "JunctionPath" }),
  ),
);

export type JunctionPath = typeof Schema_String.Type;

export const SecurityStyle = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("UNIX"), Literal("NTFS"), Literal("MIXED")]).annotate({
    identifier: "SecurityStyle",
  }),
);

export type SecurityStyle = "UNIX" | "NTFS" | "MIXED";

export const InputOntapVolumeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RW"), Literal("DP")]).annotate({
    identifier: "InputOntapVolumeType",
  }),
);

export type InputOntapVolumeType = "RW" | "DP";

export const VolumeStyle = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FLEXVOL"), Literal("FLEXGROUP")]).annotate({
    identifier: "VolumeStyle",
  }),
);

export type VolumeStyle = "FLEXVOL" | "FLEXGROUP";

export const OpenZFSDataCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("ZSTD"), Literal("LZ4")]).annotate({
    identifier: "OpenZFSDataCompressionType",
  }),
);

export type OpenZFSDataCompressionType = "NONE" | "ZSTD" | "LZ4";

export const DeleteFileSystemOpenZFSOption = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("DELETE_CHILD_VOLUMES_AND_SNAPSHOTS").annotate({
      identifier: "DeleteFileSystemOpenZFSOption",
    }),
);

export type DeleteFileSystemOpenZFSOption =
  "DELETE_CHILD_VOLUMES_AND_SNAPSHOTS";

export const DeleteOpenZFSVolumeOption = /* @__PURE__ */ initializeSchema(() =>
  Literal("DELETE_CHILD_VOLUMES_AND_SNAPSHOTS").annotate({
    identifier: "DeleteOpenZFSVolumeOption",
  }),
);

export type DeleteOpenZFSVolumeOption = "DELETE_CHILD_VOLUMES_AND_SNAPSHOTS";

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("file-system-id"),
    Literal("backup-type"),
    Literal("file-system-type"),
    Literal("volume-id"),
    Literal("data-repository-type"),
    Literal("file-cache-id"),
    Literal("file-cache-type"),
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
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_52.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof Schema_String.Type;

export const ClusterPeerFilterName = /* @__PURE__ */ initializeSchema(() =>
  Literal("file-system-id").annotate({ identifier: "ClusterPeerFilterName" }),
);

export type ClusterPeerFilterName = "file-system-id";

export const ClusterPeerFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_52.annotate({ identifier: "ClusterPeerFilterValue" }),
  ),
);

export type ClusterPeerFilterValue = typeof Schema_String.Type;

export const DataRepositoryTaskFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("file-system-id"),
      Literal("task-lifecycle"),
      Literal("data-repository-association-id"),
      Literal("file-cache-id"),
    ]).annotate({ identifier: "DataRepositoryTaskFilterName" }),
);

export type DataRepositoryTaskFilterName =
  | "file-system-id"
  | "task-lifecycle"
  | "data-repository-association-id"
  | "file-cache-id";

export const DataRepositoryTaskFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_52.annotate({
        identifier: "DataRepositoryTaskFilterValue",
      }),
    ),
);

export type DataRepositoryTaskFilterValue = typeof Schema_String.Type;

export const S3AccessPointAttachmentsFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("file-system-id"),
      Literal("volume-id"),
      Literal("type"),
    ]).annotate({ identifier: "S3AccessPointAttachmentsFilterName" }),
  );

export type S3AccessPointAttachmentsFilterName =
  | "file-system-id"
  | "volume-id"
  | "type";

export const S3AccessPointAttachmentsFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_52.annotate({
        identifier: "S3AccessPointAttachmentsFilterValue",
      }),
    ),
  );

export type S3AccessPointAttachmentsFilterValue = typeof Schema_String.Type;

export const SnapmirrorPolicyFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("file-system-id"),
    Literal("storage-virtual-machine-id"),
  ]).annotate({ identifier: "SnapmirrorPolicyFilterName" }),
);

export type SnapmirrorPolicyFilterName =
  | "file-system-id"
  | "storage-virtual-machine-id";

export const SnapmirrorPolicyFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_52.annotate({ identifier: "SnapmirrorPolicyFilterValue" }),
    ),
);

export type SnapmirrorPolicyFilterValue = typeof Schema_String.Type;

export const SnapmirrorRelationshipFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("file-system-id"),
      Literal("destination-volume-id"),
    ]).annotate({ identifier: "SnapmirrorRelationshipFilterName" }),
  );

export type SnapmirrorRelationshipFilterName =
  | "file-system-id"
  | "destination-volume-id";

export const SnapmirrorRelationshipFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_52.annotate({
        identifier: "SnapmirrorRelationshipFilterValue",
      }),
    ),
  );

export type SnapmirrorRelationshipFilterValue = typeof Schema_String.Type;

export const SnapshotPolicyFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("file-system-id"),
    Literal("storage-virtual-machine-id"),
  ]).annotate({ identifier: "SnapshotPolicyFilterName" }),
);

export type SnapshotPolicyFilterName =
  | "file-system-id"
  | "storage-virtual-machine-id";

export const SnapshotPolicyFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_52.annotate({ identifier: "SnapshotPolicyFilterValue" }),
  ),
);

export type SnapshotPolicyFilterValue = typeof Schema_String.Type;

export const SnapshotFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("file-system-id"), Literal("volume-id")]).annotate({
    identifier: "SnapshotFilterName",
  }),
);

export type SnapshotFilterName = "file-system-id" | "volume-id";

export const SnapshotFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_52.annotate({ identifier: "SnapshotFilterValue" }),
  ),
);

export type SnapshotFilterValue = typeof Schema_String.Type;

export const StorageVirtualMachinePeerFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("file-system-id"),
      Literal("storage-virtual-machine-id"),
    ]).annotate({ identifier: "StorageVirtualMachinePeerFilterName" }),
  );

export type StorageVirtualMachinePeerFilterName =
  | "file-system-id"
  | "storage-virtual-machine-id";

export const StorageVirtualMachinePeerFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_52.annotate({
        identifier: "StorageVirtualMachinePeerFilterValue",
      }),
    ),
  );

export type StorageVirtualMachinePeerFilterValue = typeof Schema_String.Type;

export const StorageVirtualMachineFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("file-system-id").annotate({
      identifier: "StorageVirtualMachineFilterName",
    }),
);

export type StorageVirtualMachineFilterName = "file-system-id";

export const StorageVirtualMachineFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_52.annotate({
        identifier: "StorageVirtualMachineFilterValue",
      }),
    ),
  );

export type StorageVirtualMachineFilterValue = typeof Schema_String.Type;

export const VolumeFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("file-system-id"),
    Literal("storage-virtual-machine-id"),
  ]).annotate({ identifier: "VolumeFilterName" }),
);

export type VolumeFilterName = "file-system-id" | "storage-virtual-machine-id";

export const VolumeFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_52.annotate({ identifier: "VolumeFilterValue" }),
  ),
);

export type VolumeFilterValue = typeof Schema_String.Type;

export const ActiveDirectoryFullyQualifiedName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_51.annotate({
        identifier: "ActiveDirectoryFullyQualifiedName",
      }),
    ),
  );

export type ActiveDirectoryFullyQualifiedName = typeof Schema_String.Type;

export const OpenZFSFileSystemUserType = /* @__PURE__ */ initializeSchema(() =>
  Literal("POSIX").annotate({ identifier: "OpenZFSFileSystemUserType" }),
);

export type OpenZFSFileSystemUserType = "POSIX";

export const OpenZFSPosixFileSystemUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Uid: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Gid: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    SecondaryGids: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ).check(isMinLength(0), isMaxLength(15)),
    ),
  }).annotate({ identifier: "OpenZFSPosixFileSystemUser" }),
);

export type OpenZFSPosixFileSystemUser = {
  readonly Uid: typeof Schema_Number.Type;
  readonly Gid: typeof Schema_Number.Type;
  readonly SecondaryGids?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const OntapFileSystemUserType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("UNIX"), Literal("WINDOWS")]).annotate({
    identifier: "OntapFileSystemUserType",
  }),
);

export type OntapFileSystemUserType = "UNIX" | "WINDOWS";

export const GeneralARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    isMaxCodePoints(1024),
    schemaPattern_53.annotate({ identifier: "GeneralARN" }),
  ),
);

export type GeneralARN = typeof Schema_String.Type;

export const S3AccessPointAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_54.annotate({ identifier: "S3AccessPointAlias" }),
  ),
);

export type S3AccessPointAlias = typeof Schema_String.Type;

export const ClusterPeerAuthenticationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64).annotate({
        identifier: "ClusterPeerAuthenticationState",
      }),
    ),
);

export type ClusterPeerAuthenticationState = typeof Schema_String.Type;

export const ClusterPeerAuthenticationInUse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64).annotate({
        identifier: "ClusterPeerAuthenticationInUse",
      }),
    ),
);

export type ClusterPeerAuthenticationInUse = typeof Schema_String.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NEW"), Literal("CHANGED"), Literal("DELETED")]).annotate({
    identifier: "EventType",
  }),
);

export type EventType = "NEW" | "CHANGED" | "DELETED";

export const NfsVersion = /* @__PURE__ */ initializeSchema(() =>
  Literal("NFS3").annotate({ identifier: "NfsVersion" }),
);

export type NfsVersion = "NFS3";

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Literal("DAYS").annotate({ identifier: "Unit" }),
);

export type Unit = "DAYS";

export const LustreFileSystemMountName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8),
    schemaPattern_55.annotate({ identifier: "LustreFileSystemMountName" }),
  ),
);

export type LustreFileSystemMountName = typeof Schema_String.Type;

export const OrganizationalUnitDistinguishedName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2000),
      schemaPattern_56.annotate({
        identifier: "OrganizationalUnitDistinguishedName",
      }),
    ),
  );

export type OrganizationalUnitDistinguishedName = typeof Schema_String.Type;

export const FileSystemAdministratorsGroupName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_57.annotate({
        identifier: "FileSystemAdministratorsGroupName",
      }),
    ),
  );

export type FileSystemAdministratorsGroupName = typeof Schema_String.Type;

export const DirectoryUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_57.annotate({ identifier: "DirectoryUserName" }),
  ),
);

export type DirectoryUserName = typeof Schema_String.Type;

export const DirectoryPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_58.annotate({ identifier: "DirectoryPassword" }),
  ),
);

export type DirectoryPassword = typeof Schema_String.Type;

export const WindowsAccessAuditLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISABLED"),
    Literal("SUCCESS_ONLY"),
    Literal("FAILURE_ONLY"),
    Literal("SUCCESS_AND_FAILURE"),
  ]).annotate({ identifier: "WindowsAccessAuditLogLevel" }),
);

export type WindowsAccessAuditLogLevel =
  | "DISABLED"
  | "SUCCESS_ONLY"
  | "FAILURE_ONLY"
  | "SUCCESS_AND_FAILURE";

export const DiskIopsConfigurationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AUTOMATIC"), Literal("USER_PROVISIONED")]).annotate({
    identifier: "DiskIopsConfigurationMode",
  }),
);

export type DiskIopsConfigurationMode = "AUTOMATIC" | "USER_PROVISIONED";

export const LustreAccessAuditLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISABLED"),
    Literal("WARN_ONLY"),
    Literal("ERROR_ONLY"),
    Literal("WARN_ERROR"),
  ]).annotate({ identifier: "LustreAccessAuditLogLevel" }),
);

export type LustreAccessAuditLogLevel =
  | "DISABLED"
  | "WARN_ONLY"
  | "ERROR_ONLY"
  | "WARN_ERROR";

export const LustreRootSquash = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(21),
    schemaPattern_59.annotate({ identifier: "LustreRootSquash" }),
  ),
);

export type LustreRootSquash = typeof Schema_String.Type;

export const LustreNoSquashNid = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(11),
    isMaxCodePoints(43),
    schemaPattern_60.annotate({ identifier: "LustreNoSquashNid" }),
  ),
);

export type LustreNoSquashNid = typeof Schema_String.Type;

export const MetadataConfigurationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AUTOMATIC"), Literal("USER_PROVISIONED")]).annotate({
    identifier: "MetadataConfigurationMode",
  }),
);

export type MetadataConfigurationMode = "AUTOMATIC" | "USER_PROVISIONED";

export const LustreReadCacheSizingMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NO_CACHE"),
    Literal("USER_PROVISIONED"),
    Literal("PROPORTIONAL_TO_THROUGHPUT_CAPACITY"),
  ]).annotate({ identifier: "LustreReadCacheSizingMode" }),
);

export type LustreReadCacheSizingMode =
  | "NO_CACHE"
  | "USER_PROVISIONED"
  | "PROPORTIONAL_TO_THROUGHPUT_CAPACITY";

export const OpenZFSReadCacheSizingMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NO_CACHE"),
    Literal("USER_PROVISIONED"),
    Literal("PROPORTIONAL_TO_THROUGHPUT_CAPACITY"),
  ]).annotate({ identifier: "OpenZFSReadCacheSizingMode" }),
);

export type OpenZFSReadCacheSizingMode =
  | "NO_CACHE"
  | "USER_PROVISIONED"
  | "PROPORTIONAL_TO_THROUGHPUT_CAPACITY";

export const FileSystemMaintenanceOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("PATCHING"), Literal("BACKING_UP")]).annotate({
      identifier: "FileSystemMaintenanceOperation",
    }),
);

export type FileSystemMaintenanceOperation = "PATCHING" | "BACKING_UP";

export const SnapmirrorExportedSnapshotName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(255).annotate({
        identifier: "SnapmirrorExportedSnapshotName",
      }),
    ),
);

export type SnapmirrorExportedSnapshotName = typeof Schema_String.Type;

export const SnapmirrorTransferStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64).annotate({ identifier: "SnapmirrorTransferStatus" }),
  ),
);

export type SnapmirrorTransferStatus = typeof Schema_String.Type;

export const SnapmirrorTransferType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64).annotate({ identifier: "SnapmirrorTransferType" }),
  ),
);

export type SnapmirrorTransferType = typeof Schema_String.Type;

export const SnapmirrorTransferDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64).annotate({ identifier: "SnapmirrorTransferDuration" }),
  ),
);

export type SnapmirrorTransferDuration = typeof Schema_String.Type;

export const SnapshotPolicyRetentionPeriodType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("SECONDS"),
      Literal("MINUTES"),
      Literal("HOURS"),
      Literal("DAYS"),
      Literal("MONTHS"),
      Literal("YEARS"),
      Literal("INFINITE"),
    ]).annotate({ identifier: "SnapshotPolicyRetentionPeriodType" }),
  );

export type SnapshotPolicyRetentionPeriodType =
  | "SECONDS"
  | "MINUTES"
  | "HOURS"
  | "DAYS"
  | "MONTHS"
  | "YEARS"
  | "INFINITE";

export const TieringPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SNAPSHOT_ONLY"),
    Literal("AUTO"),
    Literal("ALL"),
    Literal("NONE"),
  ]).annotate({ identifier: "TieringPolicyName" }),
);

export type TieringPolicyName = "SNAPSHOT_ONLY" | "AUTO" | "ALL" | "NONE";

export const PrivilegedDelete = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISABLED"),
    Literal("ENABLED"),
    Literal("PERMANENTLY_DISABLED"),
  ]).annotate({ identifier: "PrivilegedDelete" }),
);

export type PrivilegedDelete = "DISABLED" | "ENABLED" | "PERMANENTLY_DISABLED";

export const SnaplockType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLIANCE"), Literal("ENTERPRISE")]).annotate({
    identifier: "SnaplockType",
  }),
);

export type SnaplockType = "COMPLIANCE" | "ENTERPRISE";

export const Aggregate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(6),
    schemaPattern_61.annotate({ identifier: "Aggregate" }),
  ),
);

export type Aggregate = typeof Schema_String.Type;

export const OpenZFSQuotaType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USER"), Literal("GROUP")]).annotate({
    identifier: "OpenZFSQuotaType",
  }),
);

export type OpenZFSQuotaType = "USER" | "GROUP";

export const FlexCacheEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("ORIGIN"), Literal("CACHE")]).annotate({
    identifier: "FlexCacheEndpointType",
  }),
);

export type FlexCacheEndpointType = "NONE" | "ORIGIN" | "CACHE";

export const OntapVolumeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RW"), Literal("DP"), Literal("LS")]).annotate({
    identifier: "OntapVolumeType",
  }),
);

export type OntapVolumeType = "RW" | "DP" | "LS";

export const VolumePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_62.annotate({ identifier: "VolumePath" }),
  ),
);

export type VolumePath = typeof Schema_String.Type;

export const CloneSplitAction = /* @__PURE__ */ initializeSchema(() =>
  Literal("START").annotate({ identifier: "CloneSplitAction" }),
);

export type CloneSplitAction = "START";

export const OntapFileSystemUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_57.annotate({ identifier: "OntapFileSystemUserName" }),
  ),
);

export type OntapFileSystemUserName = typeof Schema_String.Type;

export const AutocommitPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MINUTES"),
    Literal("HOURS"),
    Literal("DAYS"),
    Literal("MONTHS"),
    Literal("YEARS"),
    Literal("NONE"),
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
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_63.annotate({ identifier: "OpenZFSClients" }),
  ),
);

export type OpenZFSClients = typeof Schema_String.Type;

export const OpenZFSNfsExportOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_63.annotate({ identifier: "OpenZFSNfsExportOption" }),
  ),
);

export type OpenZFSNfsExportOption = typeof Schema_String.Type;

export const RetentionPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SECONDS"),
    Literal("MINUTES"),
    Literal("HOURS"),
    Literal("DAYS"),
    Literal("MONTHS"),
    Literal("YEARS"),
    Literal("INFINITE"),
    Literal("UNSPECIFIED"),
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
    Struct({
      FileSystemId: FileSystemId,
      ClientRequestToken: optionalKey(ClientRequestToken),
    }),
  );

export type ReleaseFileSystemNfsV3LocksRequest = {
  readonly FileSystemId: FileSystemId;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const StartMisconfiguredStateRecoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      FileSystemId: FileSystemId,
    }),
  );

export type StartMisconfiguredStateRecoveryRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId: FileSystemId;
};

export const AssociateFileSystemAliasesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      FileSystemId: FileSystemId,
      Aliases: Schema_Array(AlternateDNSName).check(
        isMinLength(0),
        isMaxLength(50),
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
  Struct({
    Message: optionalKey(ErrorMessage),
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

export const StorageVirtualMachineNotFound = BadRequest;

export type StorageVirtualMachineNotFound = {
  readonly Message?: ErrorMessage;
};

export const MissingVolumeConfiguration = BadRequest;

export type MissingVolumeConfiguration = {
  readonly Message?: ErrorMessage;
};

export const BackupRestoring = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
    FileSystemId: optionalKey(FileSystemId),
  }),
);

export type BackupRestoring = {
  readonly Message?: ErrorMessage;
  readonly FileSystemId?: FileSystemId;
};

export const ClusterPeerNotFound = BadRequest;

export type ClusterPeerNotFound = {
  readonly Message?: ErrorMessage;
};

export const DataRepositoryAssociationNotFound = BadRequest;

export type DataRepositoryAssociationNotFound = {
  readonly Message?: ErrorMessage;
};

export const FileCacheNotFound = BadRequest;

export type FileCacheNotFound = {
  readonly Message?: ErrorMessage;
};

export const SnapmirrorPolicyNotFound = BadRequest;

export type SnapmirrorPolicyNotFound = {
  readonly Message?: ErrorMessage;
};

export const SnapmirrorRelationshipNotFound = BadRequest;

export type SnapmirrorRelationshipNotFound = {
  readonly Message?: ErrorMessage;
};

export const SnapshotNotFound = BadRequest;

export type SnapshotNotFound = {
  readonly Message?: ErrorMessage;
};

export const SnapshotPolicyNotFound = BadRequest;

export type SnapshotPolicyNotFound = {
  readonly Message?: ErrorMessage;
};

export const StorageVirtualMachinePeerNotFound = BadRequest;

export type StorageVirtualMachinePeerNotFound = {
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
  Struct({
    Message: optionalKey(ErrorMessage),
  }).annotate({ identifier: "BackupFailureDetails" }),
);

export type BackupFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const AdministrativeActionFailureDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(ErrorMessage),
    }).annotate({ identifier: "AdministrativeActionFailureDetails" }),
  );

export type AdministrativeActionFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const DataRepositoryFailureDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(ErrorMessage),
    }).annotate({ identifier: "DataRepositoryFailureDetails" }),
);

export type DataRepositoryFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const DataRepositoryTaskFailureDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(ErrorMessage),
    }).annotate({ identifier: "DataRepositoryTaskFailureDetails" }),
  );

export type DataRepositoryTaskFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const FileCacheFailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
  }).annotate({ identifier: "FileCacheFailureDetails" }),
);

export type FileCacheFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const FileSystemFailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
  }).annotate({ identifier: "FileSystemFailureDetails" }),
);

export type FileSystemFailureDetails = {
  readonly Message?: ErrorMessage;
};

export const CancelDataRepositoryTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TaskId: TaskId,
    }),
);

export type CancelDataRepositoryTaskRequest = {
  readonly TaskId: TaskId;
};

export const CancelDataRepositoryTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Lifecycle: optionalKey(DataRepositoryTaskLifecycle),
      TaskId: optionalKey(TaskId),
    }),
  );

export type CancelDataRepositoryTaskResponse = {
  readonly Lifecycle?: DataRepositoryTaskLifecycle;
  readonly TaskId?: TaskId;
};

export const IncompatibleParameterError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Parameter: Parameter,
    Message: optionalKey(ErrorMessage),
  }),
);

export type IncompatibleParameterError = {
  readonly Parameter: Parameter;
  readonly Message?: ErrorMessage;
};

export const ServiceLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: ServiceLimit,
    Message: optionalKey(ErrorMessage),
  }),
);

export type ServiceLimitExceeded = {
  readonly Limit: ServiceLimit;
  readonly Message?: ErrorMessage;
};

export const SourceBackupUnavailable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
    BackupId: optionalKey(BackupId),
  }),
);

export type SourceBackupUnavailable = {
  readonly Message?: ErrorMessage;
  readonly BackupId?: BackupId;
};

export const DeleteBackupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupId: BackupId,
    ClientRequestToken: optionalKey(ClientRequestToken),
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

export const CreateSnapmirrorDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VolumeId: VolumeId,
    }).annotate({ identifier: "CreateSnapmirrorDestination" }),
);

export type CreateSnapmirrorDestination = {
  readonly VolumeId: VolumeId;
};

export const NotServiceResourceError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
    Message: optionalKey(ErrorMessage),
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
    Struct({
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
    Struct({
      SnapshotARN: optionalKey(ResourceARN),
      CopyStrategy: optionalKey(OpenZFSCopyStrategy),
    }).annotate({ identifier: "OpenZFSOriginSnapshotConfiguration" }),
  );

export type OpenZFSOriginSnapshotConfiguration = {
  readonly SnapshotARN?: ResourceARN;
  readonly CopyStrategy?: OpenZFSCopyStrategy;
};

export const CopySnapshotAndUpdateVolumeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      VolumeId: VolumeId,
      SourceSnapshotARN: ResourceARN,
      CopyStrategy: optionalKey(OpenZFSCopyStrategy),
      Options: optionalKey(Schema_Array(UpdateOpenZFSVolumeOption)),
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
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      Name: S3AccessPointAttachmentName,
    }),
  );

export type DetachAndDeleteS3AccessPointRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Name: S3AccessPointAttachmentName;
};

export const InvalidAccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(ErrorCode),
    Message: optionalKey(ErrorMessage),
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

export const OntapError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
    Code: optionalKey(ErrorCode),
  }).annotate({ identifier: "OntapError" }),
);

export type OntapError = {
  readonly Message?: ErrorMessage;
  readonly Code?: ErrorCode;
};

export const DeleteStorageVirtualMachineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      StorageVirtualMachineId: StorageVirtualMachineId,
    }),
  );

export type DeleteStorageVirtualMachineRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly StorageVirtualMachineId: StorageVirtualMachineId;
};

export const InvalidNetworkSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
    InvalidSubnetId: optionalKey(SubnetId),
    InvalidSecurityGroupId: optionalKey(SecurityGroupId),
    InvalidRouteTableId: optionalKey(RouteTableId),
  }),
);

export type InvalidNetworkSettings = {
  readonly Message?: ErrorMessage;
  readonly InvalidSubnetId?: SubnetId;
  readonly InvalidSecurityGroupId?: SecurityGroupId;
  readonly InvalidRouteTableId?: RouteTableId;
};

export const ActiveDirectoryError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActiveDirectoryId: DirectoryId,
    Type: optionalKey(ActiveDirectoryErrorType),
    Message: optionalKey(ErrorMessage),
  }),
);

export type ActiveDirectoryError = {
  readonly ActiveDirectoryId: DirectoryId;
  readonly Type?: ActiveDirectoryErrorType;
  readonly Message?: ErrorMessage;
};

export const DeleteSnapmirrorPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      SnapmirrorPolicyId: SnapmirrorPolicyId,
    }),
);

export type DeleteSnapmirrorPolicyRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SnapmirrorPolicyId: SnapmirrorPolicyId;
};

export const SnapmirrorRelationshipPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyId: optionalKey(SnapmirrorPolicyId),
      PolicyName: optionalKey(SnapmirrorPolicyName),
    }).annotate({ identifier: "SnapmirrorRelationshipPolicy" }),
);

export type SnapmirrorRelationshipPolicy = {
  readonly PolicyId?: SnapmirrorPolicyId;
  readonly PolicyName?: SnapmirrorPolicyName;
};

export const DeleteBackupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupId: optionalKey(BackupId),
    Lifecycle: optionalKey(BackupLifecycle),
  }),
);

export type DeleteBackupResponse = {
  readonly BackupId?: BackupId;
  readonly Lifecycle?: BackupLifecycle;
};

export const DeleteClusterPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    ClusterPeerId: ClusterPeerId,
  }),
);

export type DeleteClusterPeerRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly ClusterPeerId: ClusterPeerId;
};

export const UpdateClusterPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    ClusterPeerId: ClusterPeerId,
    PeerClusterName: optionalKey(PeerClusterName),
    PeerAddresses: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(1), isMaxLength(288)),
    ),
  }),
);

export type UpdateClusterPeerRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly ClusterPeerId: ClusterPeerId;
  readonly PeerClusterName?: PeerClusterName;
  readonly PeerAddresses?: ReadonlyArray<IpAddress>;
};

export const DeleteClusterPeerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterPeerId: optionalKey(ClusterPeerId),
    Lifecycle: optionalKey(ClusterPeerLifecycle),
  }),
);

export type DeleteClusterPeerResponse = {
  readonly ClusterPeerId?: ClusterPeerId;
  readonly Lifecycle?: ClusterPeerLifecycle;
};

export const DeleteDataRepositoryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationId: DataRepositoryAssociationId,
      ClientRequestToken: optionalKey(ClientRequestToken),
      DeleteDataInFileSystem: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteDataRepositoryAssociationRequest = {
  readonly AssociationId: DataRepositoryAssociationId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly DeleteDataInFileSystem?: typeof Schema_Boolean.Type;
};

export const DeleteDataRepositoryAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationId: optionalKey(DataRepositoryAssociationId),
      Lifecycle: optionalKey(DataRepositoryLifecycle),
      DeleteDataInFileSystem: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteDataRepositoryAssociationResponse = {
  readonly AssociationId?: DataRepositoryAssociationId;
  readonly Lifecycle?: DataRepositoryLifecycle;
  readonly DeleteDataInFileSystem?: typeof Schema_Boolean.Type;
};

export const DeleteFileCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileCacheId: FileCacheId,
    ClientRequestToken: optionalKey(ClientRequestToken),
  }),
);

export type DeleteFileCacheRequest = {
  readonly FileCacheId: FileCacheId;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const DeleteFileCacheResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileCacheId: optionalKey(FileCacheId),
    Lifecycle: optionalKey(FileCacheLifecycle),
  }),
);

export type DeleteFileCacheResponse = {
  readonly FileCacheId?: FileCacheId;
  readonly Lifecycle?: FileCacheLifecycle;
};

export const DeleteSnapmirrorPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapmirrorPolicyId: optionalKey(SnapmirrorPolicyId),
      Lifecycle: optionalKey(SnapmirrorPolicyLifecycle),
    }),
);

export type DeleteSnapmirrorPolicyResponse = {
  readonly SnapmirrorPolicyId?: SnapmirrorPolicyId;
  readonly Lifecycle?: SnapmirrorPolicyLifecycle;
};

export const DeleteSnapmirrorRelationshipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      SnapmirrorRelationshipId: SnapmirrorRelationshipId,
    }),
  );

export type DeleteSnapmirrorRelationshipRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SnapmirrorRelationshipId: SnapmirrorRelationshipId;
};

export const DeleteSnapmirrorRelationshipResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapmirrorRelationshipId: optionalKey(SnapmirrorRelationshipId),
      Lifecycle: optionalKey(SnapmirrorRelationshipLifecycle),
    }),
  );

export type DeleteSnapmirrorRelationshipResponse = {
  readonly SnapmirrorRelationshipId?: SnapmirrorRelationshipId;
  readonly Lifecycle?: SnapmirrorRelationshipLifecycle;
};

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    SnapshotId: SnapshotId,
  }),
);

export type DeleteSnapshotRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SnapshotId: SnapshotId;
};

export const CreateCloneConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParentVolumeId: VolumeId,
    SnapshotId: optionalKey(SnapshotId),
  }).annotate({ identifier: "CreateCloneConfiguration" }),
);

export type CreateCloneConfiguration = {
  readonly ParentVolumeId: VolumeId;
  readonly SnapshotId?: SnapshotId;
};

export const CloneConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParentVolumeId: optionalKey(VolumeId),
    SnapshotId: optionalKey(SnapshotId),
  }).annotate({ identifier: "CloneConfiguration" }),
);

export type CloneConfiguration = {
  readonly ParentVolumeId?: VolumeId;
  readonly SnapshotId?: SnapshotId;
};

export const DeleteSnapshotResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotId: optionalKey(SnapshotId),
    Lifecycle: optionalKey(SnapshotLifecycle),
  }),
);

export type DeleteSnapshotResponse = {
  readonly SnapshotId?: SnapshotId;
  readonly Lifecycle?: SnapshotLifecycle;
};

export const DeleteSnapshotPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      SnapshotPolicyId: SnapshotPolicyId,
    }),
);

export type DeleteSnapshotPolicyRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SnapshotPolicyId: SnapshotPolicyId;
};

export const UpdateSnapshotPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      SnapshotPolicyId: SnapshotPolicyId,
      Enabled: optionalKey(Schema_Boolean),
    }),
);

export type UpdateSnapshotPolicyRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SnapshotPolicyId: SnapshotPolicyId;
  readonly Enabled?: typeof Schema_Boolean.Type;
};

export const DeleteSnapshotPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotPolicyId: optionalKey(SnapshotPolicyId),
      Lifecycle: optionalKey(SnapshotPolicyLifecycle),
    }),
);

export type DeleteSnapshotPolicyResponse = {
  readonly SnapshotPolicyId?: SnapshotPolicyId;
  readonly Lifecycle?: SnapshotPolicyLifecycle;
};

export const DeleteStorageVirtualMachineResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageVirtualMachineId: optionalKey(StorageVirtualMachineId),
      Lifecycle: optionalKey(StorageVirtualMachineLifecycle),
    }),
  );

export type DeleteStorageVirtualMachineResponse = {
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly Lifecycle?: StorageVirtualMachineLifecycle;
};

export const DeleteStorageVirtualMachinePeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      StorageVirtualMachinePeerId: StorageVirtualMachinePeerId,
    }),
  );

export type DeleteStorageVirtualMachinePeerRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly StorageVirtualMachinePeerId: StorageVirtualMachinePeerId;
};

export const DeleteStorageVirtualMachinePeerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageVirtualMachinePeerId: optionalKey(StorageVirtualMachinePeerId),
      Lifecycle: optionalKey(StorageVirtualMachinePeerLifecycle),
    }),
  );

export type DeleteStorageVirtualMachinePeerResponse = {
  readonly StorageVirtualMachinePeerId?: StorageVirtualMachinePeerId;
  readonly Lifecycle?: StorageVirtualMachinePeerLifecycle;
};

export const DescribeFileCachesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileCacheIds: optionalKey(
      Schema_Array(FileCacheId).check(isMinLength(0), isMaxLength(50)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeFileCachesRequest = {
  readonly FileCacheIds?: ReadonlyArray<FileCacheId>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeFileSystemAliasesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      FileSystemId: FileSystemId,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeFileSystemAliasesRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId: FileSystemId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeFileSystemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemIds: optionalKey(
      Schema_Array(FileSystemId).check(isMinLength(0), isMaxLength(50)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeFileSystemsRequest = {
  readonly FileSystemIds?: ReadonlyArray<FileSystemId>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceARN: ResourceARN;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeSharedVpcConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnableFsxRouteTableUpdatesFromParticipantAccounts:
        optionalKey(VerboseFlag),
    }),
  );

export type DescribeSharedVpcConfigurationResponse = {
  readonly EnableFsxRouteTableUpdatesFromParticipantAccounts?: VerboseFlag;
};

export const UpdateSharedVpcConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnableFsxRouteTableUpdatesFromParticipantAccounts:
        optionalKey(VerboseFlag),
      ClientRequestToken: optionalKey(ClientRequestToken),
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
    Struct({
      Lifecycle: optionalKey(S3AccessPointAttachmentLifecycle),
      Name: optionalKey(S3AccessPointAttachmentName),
    }),
  );

export type DetachAndDeleteS3AccessPointResponse = {
  readonly Lifecycle?: S3AccessPointAttachmentLifecycle;
  readonly Name?: S3AccessPointAttachmentName;
};

export const RestoreVolumeFromSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      VolumeId: VolumeId,
      SnapshotId: SnapshotId,
      Options: optionalKey(
        Schema_Array(RestoreOpenZFSVolumeOption).check(
          isMinLength(0),
          isMaxLength(2),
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
  Struct({
    ResourceARN: ResourceARN,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: ResourceARN;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const UpdateSnapmirrorRelationshipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      SnapmirrorRelationshipId: SnapmirrorRelationshipId,
      PolicyId: optionalKey(SnapmirrorPolicyId),
      TransferSchedule: optionalKey(SnapmirrorTransferScheduleName),
      ThrottleInKbps: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      State: optionalKey(UpdatableSnapmirrorRelationshipState),
    }),
  );

export type UpdateSnapmirrorRelationshipRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SnapmirrorRelationshipId: SnapmirrorRelationshipId;
  readonly PolicyId?: SnapmirrorPolicyId;
  readonly TransferSchedule?: SnapmirrorTransferScheduleName;
  readonly ThrottleInKbps?: typeof Schema_Number.Type;
  readonly State?: UpdatableSnapmirrorRelationshipState;
};

export const UpdateStorageVirtualMachinePeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      StorageVirtualMachinePeerId: StorageVirtualMachinePeerId,
      Applications: optionalKey(
        Schema_Array(StorageVirtualMachinePeerApplication).check(
          isMinLength(1),
          isMaxLength(4),
        ),
      ),
      PeerSvmAlias: optionalKey(PeerSvmAlias),
      State: optionalKey(StorageVirtualMachinePeerUpdateState),
    }),
  );

export type UpdateStorageVirtualMachinePeerRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly StorageVirtualMachinePeerId: StorageVirtualMachinePeerId;
  readonly Applications?: ReadonlyArray<StorageVirtualMachinePeerApplication>;
  readonly PeerSvmAlias?: PeerSvmAlias;
  readonly State?: StorageVirtualMachinePeerUpdateState;
};

export const Alias = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(AlternateDNSName),
    Lifecycle: optionalKey(AliasLifecycle),
  }).annotate({ identifier: "Alias" }),
);

export type Alias = {
  readonly Name?: AlternateDNSName;
  readonly Lifecycle?: AliasLifecycle;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const CompletionReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    Path: optionalKey(ArchivePath),
    Format: optionalKey(ReportFormat),
    Scope: optionalKey(ReportScope),
  }).annotate({ identifier: "CompletionReport" }),
);

export type CompletionReport = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly Path?: ArchivePath;
  readonly Format?: ReportFormat;
  readonly Scope?: ReportScope;
};

export const UpdateFileCacheLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
    }).annotate({ identifier: "UpdateFileCacheLustreConfiguration" }),
  );

export type UpdateFileCacheLustreConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
};

export const CreateFileCacheLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PerUnitStorageThroughput: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(12).annotate({
          expected: "a value greater than or equal to 12",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      DeploymentType: FileCacheLustreDeploymentType,
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      MetadataConfiguration: FileCacheLustreMetadataConfiguration,
    }).annotate({ identifier: "CreateFileCacheLustreConfiguration" }),
  );

export type CreateFileCacheLustreConfiguration = {
  readonly PerUnitStorageThroughput: typeof Schema_Number.Type;
  readonly DeploymentType: FileCacheLustreDeploymentType;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly MetadataConfiguration: FileCacheLustreMetadataConfiguration;
};

export const S3AccessPointVpcConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcId: optionalKey(VpcId),
    }).annotate({ identifier: "S3AccessPointVpcConfiguration" }),
);

export type S3AccessPointVpcConfiguration = {
  readonly VpcId?: VpcId;
};

export const SvmEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DNSName: optionalKey(DNSName),
    IpAddresses: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(1), isMaxLength(24)),
    ),
    Ipv6Addresses: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(1), isMaxLength(24)),
    ),
  }).annotate({ identifier: "SvmEndpoint" }),
);

export type SvmEndpoint = {
  readonly DNSName?: DNSName;
  readonly IpAddresses?: ReadonlyArray<IpAddress>;
  readonly Ipv6Addresses?: ReadonlyArray<IpAddress>;
};

export const FileSystemEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DNSName: optionalKey(DNSName),
    IpAddresses: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(1), isMaxLength(24)),
    ),
    Ipv6Addresses: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(1), isMaxLength(24)),
    ),
  }).annotate({ identifier: "FileSystemEndpoint" }),
);

export type FileSystemEndpoint = {
  readonly DNSName?: DNSName;
  readonly IpAddresses?: ReadonlyArray<IpAddress>;
  readonly Ipv6Addresses?: ReadonlyArray<IpAddress>;
};

export const CreateOntapSnapshotConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapmirrorLabel: optionalKey(SnapmirrorLabel),
      ExpiryTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SnaplockExpiryTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "CreateOntapSnapshotConfiguration" }),
  );

export type CreateOntapSnapshotConfiguration = {
  readonly SnapmirrorLabel?: SnapmirrorLabel;
  readonly ExpiryTime?: typeof Schema_Number.Type;
  readonly SnaplockExpiryTime?: typeof Schema_Number.Type;
};

export const UpdateOntapSnapshotConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapmirrorLabel: optionalKey(SnapmirrorLabel),
      ExpiryTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SnaplockExpiryTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "UpdateOntapSnapshotConfiguration" }),
  );

export type UpdateOntapSnapshotConfiguration = {
  readonly SnapmirrorLabel?: SnapmirrorLabel;
  readonly ExpiryTime?: typeof Schema_Number.Type;
  readonly SnaplockExpiryTime?: typeof Schema_Number.Type;
};

export const OntapSnapshotConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SizeInMegabytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SnapmirrorLabel: optionalKey(SnapmirrorLabel),
    ExpiryTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SnaplockExpiryTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UUID: optionalKey(UUID),
  }).annotate({ identifier: "OntapSnapshotConfiguration" }),
);

export type OntapSnapshotConfiguration = {
  readonly SizeInMegabytes?: typeof Schema_Number.Type;
  readonly SnapmirrorLabel?: SnapmirrorLabel;
  readonly ExpiryTime?: typeof Schema_Number.Type;
  readonly SnaplockExpiryTime?: typeof Schema_Number.Type;
  readonly UUID?: UUID;
};

export const SnapmirrorPolicyRetentionRule = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Label: SnapmirrorLabel,
      Count: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1019).annotate({
          expected: "a value less than or equal to 1019",
        }),
      ),
      CreationSchedule: optionalKey(SnapmirrorPolicyCreationScheduleName),
    }).annotate({ identifier: "SnapmirrorPolicyRetentionRule" }),
);

export type SnapmirrorPolicyRetentionRule = {
  readonly Label: SnapmirrorLabel;
  readonly Count: typeof Schema_Number.Type;
  readonly CreationSchedule?: SnapmirrorPolicyCreationScheduleName;
};

export const CreateSnapmirrorSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: SnapmirrorPath,
  }).annotate({ identifier: "CreateSnapmirrorSource" }),
);

export type CreateSnapmirrorSource = {
  readonly Path: SnapmirrorPath;
};

export const SnapmirrorSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: optionalKey(SnapmirrorPath),
  }).annotate({ identifier: "SnapmirrorSource" }),
);

export type SnapmirrorSource = {
  readonly Path?: SnapmirrorPath;
};

export const SnapmirrorDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: optionalKey(SnapmirrorPath),
    VolumeId: optionalKey(VolumeId),
  }).annotate({ identifier: "SnapmirrorDestination" }),
);

export type SnapmirrorDestination = {
  readonly Path?: SnapmirrorPath;
  readonly VolumeId?: VolumeId;
};

export const DeleteVolumeOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Options: optionalKey(
        Schema_Array(DeleteOpenZFSVolumeOption).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
    }).annotate({ identifier: "DeleteVolumeOpenZFSConfiguration" }),
  );

export type DeleteVolumeOpenZFSConfiguration = {
  readonly Options?: ReadonlyArray<DeleteOpenZFSVolumeOption>;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(FilterName),
    Values: optionalKey(
      Schema_Array(FilterValue).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly Name?: FilterName;
  readonly Values?: ReadonlyArray<FilterValue>;
};

export const ClusterPeerFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(ClusterPeerFilterName),
    Values: optionalKey(
      Schema_Array(ClusterPeerFilterValue).check(
        isMinLength(0),
        isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "ClusterPeerFilter" }),
);

export type ClusterPeerFilter = {
  readonly Name?: ClusterPeerFilterName;
  readonly Values?: ReadonlyArray<ClusterPeerFilterValue>;
};

export const DataRepositoryTaskFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(DataRepositoryTaskFilterName),
    Values: optionalKey(
      Schema_Array(DataRepositoryTaskFilterValue).check(
        isMinLength(0),
        isMaxLength(20),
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
    Struct({
      Name: optionalKey(S3AccessPointAttachmentsFilterName),
      Values: optionalKey(
        Schema_Array(S3AccessPointAttachmentsFilterValue).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    }).annotate({ identifier: "S3AccessPointAttachmentsFilter" }),
);

export type S3AccessPointAttachmentsFilter = {
  readonly Name?: S3AccessPointAttachmentsFilterName;
  readonly Values?: ReadonlyArray<S3AccessPointAttachmentsFilterValue>;
};

export const SnapmirrorPolicyFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(SnapmirrorPolicyFilterName),
    Values: optionalKey(
      Schema_Array(SnapmirrorPolicyFilterValue).check(
        isMinLength(0),
        isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "SnapmirrorPolicyFilter" }),
);

export type SnapmirrorPolicyFilter = {
  readonly Name?: SnapmirrorPolicyFilterName;
  readonly Values?: ReadonlyArray<SnapmirrorPolicyFilterValue>;
};

export const SnapmirrorRelationshipFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(SnapmirrorRelationshipFilterName),
      Values: optionalKey(
        Schema_Array(SnapmirrorRelationshipFilterValue).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    }).annotate({ identifier: "SnapmirrorRelationshipFilter" }),
);

export type SnapmirrorRelationshipFilter = {
  readonly Name?: SnapmirrorRelationshipFilterName;
  readonly Values?: ReadonlyArray<SnapmirrorRelationshipFilterValue>;
};

export const SnapshotPolicyFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(SnapshotPolicyFilterName),
    Values: optionalKey(
      Schema_Array(SnapshotPolicyFilterValue).check(
        isMinLength(0),
        isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "SnapshotPolicyFilter" }),
);

export type SnapshotPolicyFilter = {
  readonly Name?: SnapshotPolicyFilterName;
  readonly Values?: ReadonlyArray<SnapshotPolicyFilterValue>;
};

export const SnapshotFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(SnapshotFilterName),
    Values: optionalKey(
      Schema_Array(SnapshotFilterValue).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "SnapshotFilter" }),
);

export type SnapshotFilter = {
  readonly Name?: SnapshotFilterName;
  readonly Values?: ReadonlyArray<SnapshotFilterValue>;
};

export const StorageVirtualMachinePeerFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(StorageVirtualMachinePeerFilterName),
      Values: optionalKey(
        Schema_Array(StorageVirtualMachinePeerFilterValue).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    }).annotate({ identifier: "StorageVirtualMachinePeerFilter" }),
);

export type StorageVirtualMachinePeerFilter = {
  readonly Name?: StorageVirtualMachinePeerFilterName;
  readonly Values?: ReadonlyArray<StorageVirtualMachinePeerFilterValue>;
};

export const StorageVirtualMachineFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(StorageVirtualMachineFilterName),
      Values: optionalKey(
        Schema_Array(StorageVirtualMachineFilterValue).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    }).annotate({ identifier: "StorageVirtualMachineFilter" }),
);

export type StorageVirtualMachineFilter = {
  readonly Name?: StorageVirtualMachineFilterName;
  readonly Values?: ReadonlyArray<StorageVirtualMachineFilterValue>;
};

export const VolumeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(VolumeFilterName),
    Values: optionalKey(
      Schema_Array(VolumeFilterValue).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "VolumeFilter" }),
);

export type VolumeFilter = {
  readonly Name?: VolumeFilterName;
  readonly Values?: ReadonlyArray<VolumeFilterValue>;
};

export const ActiveDirectoryBackupAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: optionalKey(ActiveDirectoryFullyQualifiedName),
      ActiveDirectoryId: optionalKey(DirectoryId),
      ResourceARN: optionalKey(ResourceARN),
    }).annotate({ identifier: "ActiveDirectoryBackupAttributes" }),
);

export type ActiveDirectoryBackupAttributes = {
  readonly DomainName?: ActiveDirectoryFullyQualifiedName;
  readonly ActiveDirectoryId?: DirectoryId;
  readonly ResourceARN?: ResourceARN;
};

export const OpenZFSFileSystemIdentity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: OpenZFSFileSystemUserType,
    PosixUser: optionalKey(OpenZFSPosixFileSystemUser),
  }).annotate({ identifier: "OpenZFSFileSystemIdentity" }),
);

export type OpenZFSFileSystemIdentity = {
  readonly Type: OpenZFSFileSystemUserType;
  readonly PosixUser?: OpenZFSPosixFileSystemUser;
};

export const WindowsFsrmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FsrmServiceEnabled: Schema_Boolean,
    EventLogDestination: optionalKey(GeneralARN),
  }).annotate({ identifier: "WindowsFsrmConfiguration" }),
);

export type WindowsFsrmConfiguration = {
  readonly FsrmServiceEnabled: typeof Schema_Boolean.Type;
  readonly EventLogDestination?: GeneralARN;
};

export const ClusterPeerAuthenticationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      State: optionalKey(ClusterPeerAuthenticationState),
      InUse: optionalKey(ClusterPeerAuthenticationInUse),
    }).annotate({ identifier: "ClusterPeerAuthenticationStatus" }),
);

export type ClusterPeerAuthenticationStatus = {
  readonly State?: ClusterPeerAuthenticationState;
  readonly InUse?: ClusterPeerAuthenticationInUse;
};

export const AutoImportPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Events: optionalKey(
      Schema_Array(EventType).check(isMinLength(0), isMaxLength(3)),
    ),
  }).annotate({ identifier: "AutoImportPolicy" }),
);

export type AutoImportPolicy = {
  readonly Events?: ReadonlyArray<EventType>;
};

export const AutoExportPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Events: optionalKey(
      Schema_Array(EventType).check(isMinLength(0), isMaxLength(3)),
    ),
  }).annotate({ identifier: "AutoExportPolicy" }),
);

export type AutoExportPolicy = {
  readonly Events?: ReadonlyArray<EventType>;
};

export const FileCacheNFSConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Version: NfsVersion,
    DnsIps: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(0), isMaxLength(10)),
    ),
  }).annotate({ identifier: "FileCacheNFSConfiguration" }),
);

export type FileCacheNFSConfiguration = {
  readonly Version: NfsVersion;
  readonly DnsIps?: ReadonlyArray<IpAddress>;
};

export const DurationSinceLastAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Unit: optionalKey(Unit),
    Value: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "DurationSinceLastAccess" }),
);

export type DurationSinceLastAccess = {
  readonly Unit?: Unit;
  readonly Value?: typeof Schema_Number.Type;
};

export const SelfManagedActiveDirectoryAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: optionalKey(ActiveDirectoryFullyQualifiedName),
      OrganizationalUnitDistinguishedName: optionalKey(
        OrganizationalUnitDistinguishedName,
      ),
      FileSystemAdministratorsGroup: optionalKey(
        FileSystemAdministratorsGroupName,
      ),
      UserName: optionalKey(DirectoryUserName),
      DnsIps: optionalKey(
        Schema_Array(IpAddress).check(isMinLength(1), isMaxLength(3)),
      ),
      DomainJoinServiceAccountSecret: optionalKey(CustomerSecretsManagerARN),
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

export const SelfManagedActiveDirectoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: ActiveDirectoryFullyQualifiedName,
      OrganizationalUnitDistinguishedName: optionalKey(
        OrganizationalUnitDistinguishedName,
      ),
      FileSystemAdministratorsGroup: optionalKey(
        FileSystemAdministratorsGroupName,
      ),
      UserName: optionalKey(DirectoryUserName),
      Password: optionalKey(DirectoryPassword),
      DnsIps: Schema_Array(IpAddress).check(isMinLength(1), isMaxLength(3)),
      DomainJoinServiceAccountSecret: optionalKey(CustomerSecretsManagerARN),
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
    Struct({
      UserName: optionalKey(DirectoryUserName),
      Password: optionalKey(DirectoryPassword),
      DnsIps: optionalKey(
        Schema_Array(IpAddress).check(isMinLength(1), isMaxLength(3)),
      ),
      DomainName: optionalKey(ActiveDirectoryFullyQualifiedName),
      OrganizationalUnitDistinguishedName: optionalKey(
        OrganizationalUnitDistinguishedName,
      ),
      FileSystemAdministratorsGroup: optionalKey(
        FileSystemAdministratorsGroupName,
      ),
      DomainJoinServiceAccountSecret: optionalKey(CustomerSecretsManagerARN),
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

export const WindowsAuditLogCreateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileAccessAuditLogLevel: WindowsAccessAuditLogLevel,
      FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel,
      AuditLogDestination: optionalKey(GeneralARN),
    }).annotate({ identifier: "WindowsAuditLogCreateConfiguration" }),
  );

export type WindowsAuditLogCreateConfiguration = {
  readonly FileAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly AuditLogDestination?: GeneralARN;
};

export const WindowsAuditLogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FileAccessAuditLogLevel: WindowsAccessAuditLogLevel,
      FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel,
      AuditLogDestination: optionalKey(GeneralARN),
    }).annotate({ identifier: "WindowsAuditLogConfiguration" }),
);

export type WindowsAuditLogConfiguration = {
  readonly FileAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly FileShareAccessAuditLogLevel: WindowsAccessAuditLogLevel;
  readonly AuditLogDestination?: GeneralARN;
};

export const DiskIopsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: optionalKey(DiskIopsConfigurationMode),
    Iops: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  }).annotate({ identifier: "DiskIopsConfiguration" }),
);

export type DiskIopsConfiguration = {
  readonly Mode?: DiskIopsConfigurationMode;
  readonly Iops?: typeof Schema_Number.Type;
};

export const LustreLogCreateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Level: LustreAccessAuditLogLevel,
      Destination: optionalKey(GeneralARN),
    }).annotate({ identifier: "LustreLogCreateConfiguration" }),
);

export type LustreLogCreateConfiguration = {
  readonly Level: LustreAccessAuditLogLevel;
  readonly Destination?: GeneralARN;
};

export const LustreLogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Level: LustreAccessAuditLogLevel,
    Destination: optionalKey(GeneralARN),
  }).annotate({ identifier: "LustreLogConfiguration" }),
);

export type LustreLogConfiguration = {
  readonly Level: LustreAccessAuditLogLevel;
  readonly Destination?: GeneralARN;
};

export const LustreRootSquashConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RootSquash: optionalKey(LustreRootSquash),
      NoSquashNids: optionalKey(
        Schema_Array(LustreNoSquashNid).check(isMinLength(0), isMaxLength(64)),
      ),
    }).annotate({ identifier: "LustreRootSquashConfiguration" }),
);

export type LustreRootSquashConfiguration = {
  readonly RootSquash?: LustreRootSquash;
  readonly NoSquashNids?: ReadonlyArray<LustreNoSquashNid>;
};

export const CreateFileSystemLustreMetadataConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Iops: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1500).annotate({
            expected: "a value greater than or equal to 1500",
          }),
          isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
      Mode: MetadataConfigurationMode,
    }).annotate({ identifier: "CreateFileSystemLustreMetadataConfiguration" }),
  );

export type CreateFileSystemLustreMetadataConfiguration = {
  readonly Iops?: typeof Schema_Number.Type;
  readonly Mode: MetadataConfigurationMode;
};

export const UpdateFileSystemLustreMetadataConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Iops: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1500).annotate({
            expected: "a value greater than or equal to 1500",
          }),
          isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
      Mode: optionalKey(MetadataConfigurationMode),
    }).annotate({ identifier: "UpdateFileSystemLustreMetadataConfiguration" }),
  );

export type UpdateFileSystemLustreMetadataConfiguration = {
  readonly Iops?: typeof Schema_Number.Type;
  readonly Mode?: MetadataConfigurationMode;
};

export const FileSystemLustreMetadataConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Iops: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1500).annotate({
            expected: "a value greater than or equal to 1500",
          }),
          isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
      Mode: MetadataConfigurationMode,
    }).annotate({ identifier: "FileSystemLustreMetadataConfiguration" }),
  );

export type FileSystemLustreMetadataConfiguration = {
  readonly Iops?: typeof Schema_Number.Type;
  readonly Mode: MetadataConfigurationMode;
};

export const LustreReadCacheConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SizingMode: optionalKey(LustreReadCacheSizingMode),
      SizeGiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    }).annotate({ identifier: "LustreReadCacheConfiguration" }),
);

export type LustreReadCacheConfiguration = {
  readonly SizingMode?: LustreReadCacheSizingMode;
  readonly SizeGiB?: typeof Schema_Number.Type;
};

export const OpenZFSReadCacheConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SizingMode: optionalKey(OpenZFSReadCacheSizingMode),
      SizeGiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    }).annotate({ identifier: "OpenZFSReadCacheConfiguration" }),
);

export type OpenZFSReadCacheConfiguration = {
  readonly SizingMode?: OpenZFSReadCacheSizingMode;
  readonly SizeGiB?: typeof Schema_Number.Type;
};

export const SnapmirrorExportedSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotId: optionalKey(SnapshotId),
    SnapshotName: optionalKey(SnapmirrorExportedSnapshotName),
  }).annotate({ identifier: "SnapmirrorExportedSnapshot" }),
);

export type SnapmirrorExportedSnapshot = {
  readonly SnapshotId?: SnapshotId;
  readonly SnapshotName?: SnapmirrorExportedSnapshotName;
};

export const SnapmirrorTransferState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: optionalKey(SnapmirrorTransferStatus),
    Type: optionalKey(SnapmirrorTransferType),
    BytesTransferred: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Duration: optionalKey(SnapmirrorTransferDuration),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SnapmirrorTransferState" }),
);

export type SnapmirrorTransferState = {
  readonly State?: SnapmirrorTransferStatus;
  readonly Type?: SnapmirrorTransferType;
  readonly BytesTransferred?: typeof Schema_Number.Type;
  readonly Duration?: SnapmirrorTransferDuration;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const SnapshotPolicyRetentionPeriod = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: SnapshotPolicyRetentionPeriodType,
      Value: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    }).annotate({ identifier: "SnapshotPolicyRetentionPeriod" }),
);

export type SnapshotPolicyRetentionPeriod = {
  readonly Type: SnapshotPolicyRetentionPeriodType;
  readonly Value?: typeof Schema_Number.Type;
};

export const TieringPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoolingPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(183).annotate({
          expected: "a value less than or equal to 183",
        }),
      ),
    ),
    Name: optionalKey(TieringPolicyName),
  }).annotate({ identifier: "TieringPolicy" }),
);

export type TieringPolicy = {
  readonly CoolingPeriod?: typeof Schema_Number.Type;
  readonly Name?: TieringPolicyName;
};

export const CreateAggregateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Aggregates: optionalKey(
        Schema_Array(Aggregate).check(isMinLength(0), isMaxLength(6)),
      ),
      ConstituentsPerAggregate: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    }).annotate({ identifier: "CreateAggregateConfiguration" }),
);

export type CreateAggregateConfiguration = {
  readonly Aggregates?: ReadonlyArray<Aggregate>;
  readonly ConstituentsPerAggregate?: typeof Schema_Number.Type;
};

export const AggregateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Aggregates: optionalKey(
      Schema_Array(Aggregate).check(isMinLength(0), isMaxLength(6)),
    ),
    TotalConstituents: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }).annotate({ identifier: "AggregateConfiguration" }),
);

export type AggregateConfiguration = {
  readonly Aggregates?: ReadonlyArray<Aggregate>;
  readonly TotalConstituents?: typeof Schema_Number.Type;
};

export const OpenZFSUserOrGroupQuota = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: OpenZFSQuotaType,
    Id: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    StorageCapacityQuotaGiB: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }).annotate({ identifier: "OpenZFSUserOrGroupQuota" }),
);

export type OpenZFSUserOrGroupQuota = {
  readonly Type: OpenZFSQuotaType;
  readonly Id: typeof Schema_Number.Type;
  readonly StorageCapacityQuotaGiB: typeof Schema_Number.Type;
};

export const UpdateCloneConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SplitAction: optionalKey(CloneSplitAction),
  }).annotate({ identifier: "UpdateCloneConfiguration" }),
);

export type UpdateCloneConfiguration = {
  readonly SplitAction?: CloneSplitAction;
};

export const OntapUnixFileSystemUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: OntapFileSystemUserName,
  }).annotate({ identifier: "OntapUnixFileSystemUser" }),
);

export type OntapUnixFileSystemUser = {
  readonly Name: OntapFileSystemUserName;
};

export const OntapWindowsFileSystemUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: OntapFileSystemUserName,
  }).annotate({ identifier: "OntapWindowsFileSystemUser" }),
);

export type OntapWindowsFileSystemUser = {
  readonly Name: OntapFileSystemUserName;
};

export const AutocommitPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: AutocommitPeriodType,
    Value: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "AutocommitPeriod" }),
);

export type AutocommitPeriod = {
  readonly Type: AutocommitPeriodType;
  readonly Value?: typeof Schema_Number.Type;
};

export const OpenZFSClientConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Clients: OpenZFSClients,
    Options: Schema_Array(OpenZFSNfsExportOption).check(
      isMinLength(1),
      isMaxLength(20),
    ),
  }).annotate({ identifier: "OpenZFSClientConfiguration" }),
);

export type OpenZFSClientConfiguration = {
  readonly Clients: OpenZFSClients;
  readonly Options: ReadonlyArray<OpenZFSNfsExportOption>;
};

export const RetentionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: RetentionPeriodType,
    Value: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "RetentionPeriod" }),
);

export type RetentionPeriod = {
  readonly Type: RetentionPeriodType;
  readonly Value?: typeof Schema_Number.Type;
};

export const DataRepositoryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Lifecycle: optionalKey(DataRepositoryLifecycle),
      ImportPath: optionalKey(ArchivePath),
      ExportPath: optionalKey(ArchivePath),
      ImportedFileChunkSize: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(512000).annotate({
            expected: "a value less than or equal to 512000",
          }),
        ),
      ),
      AutoImportPolicy: optionalKey(AutoImportPolicyType),
      FailureDetails: optionalKey(DataRepositoryFailureDetails),
    }).annotate({ identifier: "DataRepositoryConfiguration" }),
);

export type DataRepositoryConfiguration = {
  readonly Lifecycle?: DataRepositoryLifecycle;
  readonly ImportPath?: ArchivePath;
  readonly ExportPath?: ArchivePath;
  readonly ImportedFileChunkSize?: typeof Schema_Number.Type;
  readonly AutoImportPolicy?: AutoImportPolicyType;
  readonly FailureDetails?: DataRepositoryFailureDetails;
};

export const LifecycleTransitionReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
    OntapError: optionalKey(OntapError),
  }).annotate({ identifier: "LifecycleTransitionReason" }),
);

export type LifecycleTransitionReason = {
  readonly Message?: ErrorMessage;
  readonly OntapError?: OntapError;
};

export const AssociateFileSystemAliasesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Aliases: optionalKey(
        Schema_Array(Alias).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type AssociateFileSystemAliasesResponse = {
  readonly Aliases?: ReadonlyArray<Alias>;
};

export const DescribeFileSystemAliasesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Aliases: optionalKey(
        Schema_Array(Alias).check(isMinLength(0), isMaxLength(50)),
      ),
      NextToken: optionalKey(NextToken),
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
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    SourceBackupId: SourceBackupId,
    SourceRegion: optionalKey(Region),
    KmsKeyId: optionalKey(KmsKeyId),
    CopyTags: optionalKey(Schema_Boolean),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
  }),
);

export type CopyBackupRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SourceBackupId: SourceBackupId;
  readonly SourceRegion?: Region;
  readonly KmsKeyId?: KmsKeyId;
  readonly CopyTags?: typeof Schema_Boolean.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateBackupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: optionalKey(FileSystemId),
    ClientRequestToken: optionalKey(ClientRequestToken),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    VolumeId: optionalKey(VolumeId),
  }),
);

export type CreateBackupRequest = {
  readonly FileSystemId?: FileSystemId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly VolumeId?: VolumeId;
};

export const CreateClusterPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    FileSystemId: FileSystemId,
    PeerAddresses: Schema_Array(IpAddress).check(
      isMinLength(1),
      isMaxLength(288),
    ),
    PassphraseSecretArn: CustomerSecretsManagerARN,
    PeerClusterName: optionalKey(PeerClusterName),
    AllowedSvmMode: AllowedSvmMode,
    AllowedSvmIds: optionalKey(
      Schema_Array(StorageVirtualMachineId).check(
        isMinLength(0),
        isMaxLength(24),
      ),
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
  }),
);

export type CreateClusterPeerRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId: FileSystemId;
  readonly PeerAddresses: ReadonlyArray<IpAddress>;
  readonly PassphraseSecretArn: CustomerSecretsManagerARN;
  readonly PeerClusterName?: PeerClusterName;
  readonly AllowedSvmMode: AllowedSvmMode;
  readonly AllowedSvmIds?: ReadonlyArray<StorageVirtualMachineId>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateStorageVirtualMachinePeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      StorageVirtualMachineId: StorageVirtualMachineId,
      PeerSvmName: PeerSvmName,
      PeerClusterName: optionalKey(PeerClusterName),
      Applications: Schema_Array(StorageVirtualMachinePeerApplication).check(
        isMinLength(1),
        isMaxLength(4),
      ),
      PeerSvmAlias: optionalKey(PeerSvmAlias),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }),
  );

export type CreateStorageVirtualMachinePeerRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly StorageVirtualMachineId: StorageVirtualMachineId;
  readonly PeerSvmName: PeerSvmName;
  readonly PeerClusterName?: PeerClusterName;
  readonly Applications: ReadonlyArray<StorageVirtualMachinePeerApplication>;
  readonly PeerSvmAlias?: PeerSvmAlias;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NextToken?: NextToken;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: ResourceARN;
  readonly Tags: ReadonlyArray<Tag>;
};

export const DeleteFileSystemWindowsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SkipFinalBackup: optionalKey(Schema_Boolean),
      FinalBackupTags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }).annotate({ identifier: "DeleteFileSystemWindowsConfiguration" }),
  );

export type DeleteFileSystemWindowsConfiguration = {
  readonly SkipFinalBackup?: typeof Schema_Boolean.Type;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteFileSystemLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SkipFinalBackup: optionalKey(Schema_Boolean),
      FinalBackupTags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }).annotate({ identifier: "DeleteFileSystemLustreConfiguration" }),
  );

export type DeleteFileSystemLustreConfiguration = {
  readonly SkipFinalBackup?: typeof Schema_Boolean.Type;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteFileSystemOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SkipFinalBackup: optionalKey(Schema_Boolean),
      FinalBackupTags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      Options: optionalKey(
        Schema_Array(DeleteFileSystemOpenZFSOption).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
    }).annotate({ identifier: "DeleteFileSystemOpenZFSConfiguration" }),
  );

export type DeleteFileSystemOpenZFSConfiguration = {
  readonly SkipFinalBackup?: typeof Schema_Boolean.Type;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
  readonly Options?: ReadonlyArray<DeleteFileSystemOpenZFSOption>;
};

export const DeleteFileSystemWindowsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FinalBackupId: optionalKey(BackupId),
      FinalBackupTags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }).annotate({ identifier: "DeleteFileSystemWindowsResponse" }),
);

export type DeleteFileSystemWindowsResponse = {
  readonly FinalBackupId?: BackupId;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteFileSystemLustreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FinalBackupId: optionalKey(BackupId),
      FinalBackupTags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }).annotate({ identifier: "DeleteFileSystemLustreResponse" }),
);

export type DeleteFileSystemLustreResponse = {
  readonly FinalBackupId?: BackupId;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteFileSystemOpenZFSResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FinalBackupId: optionalKey(BackupId),
      FinalBackupTags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }).annotate({ identifier: "DeleteFileSystemOpenZFSResponse" }),
);

export type DeleteFileSystemOpenZFSResponse = {
  readonly FinalBackupId?: BackupId;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const DeleteVolumeOntapConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SkipFinalBackup: optionalKey(Schema_Boolean),
      FinalBackupTags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      BypassSnaplockEnterpriseRetention: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DeleteVolumeOntapConfiguration" }),
);

export type DeleteVolumeOntapConfiguration = {
  readonly SkipFinalBackup?: typeof Schema_Boolean.Type;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
  readonly BypassSnaplockEnterpriseRetention?: typeof Schema_Boolean.Type;
};

export const DeleteVolumeOntapResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FinalBackupId: optionalKey(BackupId),
    FinalBackupTags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
    ),
  }).annotate({ identifier: "DeleteVolumeOntapResponse" }),
);

export type DeleteVolumeOntapResponse = {
  readonly FinalBackupId?: BackupId;
  readonly FinalBackupTags?: ReadonlyArray<Tag>;
};

export const UpdateFileCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileCacheId: FileCacheId,
    ClientRequestToken: optionalKey(ClientRequestToken),
    LustreConfiguration: optionalKey(UpdateFileCacheLustreConfiguration),
  }),
);

export type UpdateFileCacheRequest = {
  readonly FileCacheId: FileCacheId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly LustreConfiguration?: UpdateFileCacheLustreConfiguration;
};

export const CreateAndAttachS3AccessPointS3Configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcConfiguration: optionalKey(S3AccessPointVpcConfiguration),
      Policy: optionalKey(AccessPointPolicy),
    }).annotate({ identifier: "CreateAndAttachS3AccessPointS3Configuration" }),
  );

export type CreateAndAttachS3AccessPointS3Configuration = {
  readonly VpcConfiguration?: S3AccessPointVpcConfiguration;
  readonly Policy?: AccessPointPolicy;
};

export const S3AccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(GeneralARN),
    Alias: optionalKey(S3AccessPointAlias),
    VpcConfiguration: optionalKey(S3AccessPointVpcConfiguration),
  }).annotate({ identifier: "S3AccessPoint" }),
);

export type S3AccessPoint = {
  readonly ResourceARN?: GeneralARN;
  readonly Alias?: S3AccessPointAlias;
  readonly VpcConfiguration?: S3AccessPointVpcConfiguration;
};

export const SvmEndpoints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Iscsi: optionalKey(SvmEndpoint),
    Management: optionalKey(SvmEndpoint),
    Nfs: optionalKey(SvmEndpoint),
    Smb: optionalKey(SvmEndpoint),
  }).annotate({ identifier: "SvmEndpoints" }),
);

export type SvmEndpoints = {
  readonly Iscsi?: SvmEndpoint;
  readonly Management?: SvmEndpoint;
  readonly Nfs?: SvmEndpoint;
  readonly Smb?: SvmEndpoint;
};

export const FileSystemEndpoints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Intercluster: optionalKey(FileSystemEndpoint),
    Management: optionalKey(FileSystemEndpoint),
  }).annotate({ identifier: "FileSystemEndpoints" }),
);

export type FileSystemEndpoints = {
  readonly Intercluster?: FileSystemEndpoint;
  readonly Management?: FileSystemEndpoint;
};

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    Name: SnapshotName,
    VolumeId: VolumeId,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    OntapConfiguration: optionalKey(CreateOntapSnapshotConfiguration),
  }),
);

export type CreateSnapshotRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Name: SnapshotName;
  readonly VolumeId: VolumeId;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly OntapConfiguration?: CreateOntapSnapshotConfiguration;
};

export const UpdateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    Name: optionalKey(SnapshotName),
    SnapshotId: SnapshotId,
    OntapConfiguration: optionalKey(UpdateOntapSnapshotConfiguration),
  }),
);

export type UpdateSnapshotRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Name?: SnapshotName;
  readonly SnapshotId: SnapshotId;
  readonly OntapConfiguration?: UpdateOntapSnapshotConfiguration;
};

export const CreateSnapmirrorPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      FileSystemId: optionalKey(FileSystemId),
      StorageVirtualMachineId: optionalKey(StorageVirtualMachineId),
      Name: SnapmirrorPolicyName,
      SnapshotCopyMode: optionalKey(SnapmirrorPolicySnapshotCopyMode),
      RetentionRules: optionalKey(
        Schema_Array(SnapmirrorPolicyRetentionRule).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      TransferSchedule: optionalKey(SnapmirrorTransferScheduleName),
      NetworkCompressionEnabled: optionalKey(Schema_Boolean),
      ThrottleInKbps: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }),
);

export type CreateSnapmirrorPolicyRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId?: FileSystemId;
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly Name: SnapmirrorPolicyName;
  readonly SnapshotCopyMode?: SnapmirrorPolicySnapshotCopyMode;
  readonly RetentionRules?: ReadonlyArray<SnapmirrorPolicyRetentionRule>;
  readonly TransferSchedule?: SnapmirrorTransferScheduleName;
  readonly NetworkCompressionEnabled?: typeof Schema_Boolean.Type;
  readonly ThrottleInKbps?: typeof Schema_Number.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateSnapmirrorPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      SnapmirrorPolicyId: SnapmirrorPolicyId,
      RetentionRules: optionalKey(
        Schema_Array(SnapmirrorPolicyRetentionRule).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      TransferSchedule: optionalKey(SnapmirrorTransferScheduleName),
      NetworkCompressionEnabled: optionalKey(Schema_Boolean),
      ThrottleInKbps: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type UpdateSnapmirrorPolicyRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly SnapmirrorPolicyId: SnapmirrorPolicyId;
  readonly RetentionRules?: ReadonlyArray<SnapmirrorPolicyRetentionRule>;
  readonly TransferSchedule?: SnapmirrorTransferScheduleName;
  readonly NetworkCompressionEnabled?: typeof Schema_Boolean.Type;
  readonly ThrottleInKbps?: typeof Schema_Number.Type;
};

export const CreateSnapmirrorRelationshipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      Source: CreateSnapmirrorSource,
      Destination: CreateSnapmirrorDestination,
      PolicyId: optionalKey(SnapmirrorPolicyId),
      TransferSchedule: optionalKey(SnapmirrorTransferScheduleName),
      ThrottleInKbps: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }),
  );

export type CreateSnapmirrorRelationshipRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Source: CreateSnapmirrorSource;
  readonly Destination: CreateSnapmirrorDestination;
  readonly PolicyId?: SnapmirrorPolicyId;
  readonly TransferSchedule?: SnapmirrorTransferScheduleName;
  readonly ThrottleInKbps?: typeof Schema_Number.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const DescribeBackupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupIds: optionalKey(
      Schema_Array(BackupId).check(isMinLength(0), isMaxLength(50)),
    ),
    Filters: optionalKey(
      Schema_Array(Filter).check(isMinLength(0), isMaxLength(10)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeBackupsRequest = {
  readonly BackupIds?: ReadonlyArray<BackupId>;
  readonly Filters?: ReadonlyArray<Filter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeDataRepositoryAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationIds: optionalKey(
        Schema_Array(DataRepositoryAssociationId).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      Filters: optionalKey(
        Schema_Array(Filter).check(isMinLength(0), isMaxLength(10)),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeDataRepositoryAssociationsRequest = {
  readonly AssociationIds?: ReadonlyArray<DataRepositoryAssociationId>;
  readonly Filters?: ReadonlyArray<Filter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeClusterPeersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterPeerIds: optionalKey(
        Schema_Array(ClusterPeerId).check(isMinLength(0), isMaxLength(50)),
      ),
      Filters: optionalKey(
        Schema_Array(ClusterPeerFilter).check(isMinLength(0), isMaxLength(1)),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeClusterPeersRequest = {
  readonly ClusterPeerIds?: ReadonlyArray<ClusterPeerId>;
  readonly Filters?: ReadonlyArray<ClusterPeerFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeDataRepositoryTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskIds: optionalKey(
        Schema_Array(TaskId).check(isMinLength(0), isMaxLength(50)),
      ),
      Filters: optionalKey(
        Schema_Array(DataRepositoryTaskFilter).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeDataRepositoryTasksRequest = {
  readonly TaskIds?: ReadonlyArray<TaskId>;
  readonly Filters?: ReadonlyArray<DataRepositoryTaskFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeS3AccessPointAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Names: optionalKey(
        Schema_Array(S3AccessPointAttachmentName).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      Filters: optionalKey(
        Schema_Array(S3AccessPointAttachmentsFilter).check(
          isMinLength(0),
          isMaxLength(2),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeS3AccessPointAttachmentsRequest = {
  readonly Names?: ReadonlyArray<S3AccessPointAttachmentName>;
  readonly Filters?: ReadonlyArray<S3AccessPointAttachmentsFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeSnapmirrorPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapmirrorPolicyIds: optionalKey(
        Schema_Array(SnapmirrorPolicyId).check(isMinLength(0), isMaxLength(50)),
      ),
      Filters: optionalKey(
        Schema_Array(SnapmirrorPolicyFilter).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeSnapmirrorPoliciesRequest = {
  readonly SnapmirrorPolicyIds?: ReadonlyArray<SnapmirrorPolicyId>;
  readonly Filters?: ReadonlyArray<SnapmirrorPolicyFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeSnapmirrorRelationshipsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapmirrorRelationshipIds: optionalKey(
        Schema_Array(SnapmirrorRelationshipId).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      Filters: optionalKey(
        Schema_Array(SnapmirrorRelationshipFilter).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeSnapmirrorRelationshipsRequest = {
  readonly SnapmirrorRelationshipIds?: ReadonlyArray<SnapmirrorRelationshipId>;
  readonly Filters?: ReadonlyArray<SnapmirrorRelationshipFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeSnapshotPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotPolicyIds: optionalKey(
        Schema_Array(SnapshotPolicyId).check(isMinLength(0), isMaxLength(50)),
      ),
      Filters: optionalKey(
        Schema_Array(SnapshotPolicyFilter).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeSnapshotPoliciesRequest = {
  readonly SnapshotPolicyIds?: ReadonlyArray<SnapshotPolicyId>;
  readonly Filters?: ReadonlyArray<SnapshotPolicyFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotIds: optionalKey(
      Schema_Array(SnapshotId).check(isMinLength(0), isMaxLength(50)),
    ),
    Filters: optionalKey(
      Schema_Array(SnapshotFilter).check(isMinLength(0), isMaxLength(2)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
    IncludeShared: optionalKey(Schema_Boolean),
  }),
);

export type DescribeSnapshotsRequest = {
  readonly SnapshotIds?: ReadonlyArray<SnapshotId>;
  readonly Filters?: ReadonlyArray<SnapshotFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly IncludeShared?: typeof Schema_Boolean.Type;
};

export const DescribeStorageVirtualMachinePeersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageVirtualMachinePeerIds: optionalKey(
        Schema_Array(StorageVirtualMachinePeerId).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      Filters: optionalKey(
        Schema_Array(StorageVirtualMachinePeerFilter).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeStorageVirtualMachinePeersRequest = {
  readonly StorageVirtualMachinePeerIds?: ReadonlyArray<StorageVirtualMachinePeerId>;
  readonly Filters?: ReadonlyArray<StorageVirtualMachinePeerFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeStorageVirtualMachinesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageVirtualMachineIds: optionalKey(
        Schema_Array(StorageVirtualMachineId).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      Filters: optionalKey(
        Schema_Array(StorageVirtualMachineFilter).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeStorageVirtualMachinesRequest = {
  readonly StorageVirtualMachineIds?: ReadonlyArray<StorageVirtualMachineId>;
  readonly Filters?: ReadonlyArray<StorageVirtualMachineFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const DescribeVolumesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeIds: optionalKey(
      Schema_Array(VolumeId).check(isMinLength(0), isMaxLength(50)),
    ),
    Filters: optionalKey(
      Schema_Array(VolumeFilter).check(isMinLength(0), isMaxLength(2)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeVolumesRequest = {
  readonly VolumeIds?: ReadonlyArray<VolumeId>;
  readonly Filters?: ReadonlyArray<VolumeFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const CreateAndAttachS3AccessPointOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      VolumeId: optionalKey(VolumeId),
      FileSystemIdentity: optionalKey(OpenZFSFileSystemIdentity),
    }).annotate({ identifier: "S3AccessPointOpenZFSConfiguration" }),
  );

export type S3AccessPointOpenZFSConfiguration = {
  readonly VolumeId?: VolumeId;
  readonly FileSystemIdentity?: OpenZFSFileSystemIdentity;
};

export const S3DataRepositoryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutoImportPolicy: optionalKey(AutoImportPolicy),
      AutoExportPolicy: optionalKey(AutoExportPolicy),
    }).annotate({ identifier: "S3DataRepositoryConfiguration" }),
);

export type S3DataRepositoryConfiguration = {
  readonly AutoImportPolicy?: AutoImportPolicy;
  readonly AutoExportPolicy?: AutoExportPolicy;
};

export const NFSDataRepositoryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Version: NfsVersion,
      DnsIps: optionalKey(
        Schema_Array(IpAddress).check(isMinLength(0), isMaxLength(10)),
      ),
      AutoExportPolicy: optionalKey(AutoExportPolicy),
    }).annotate({ identifier: "NFSDataRepositoryConfiguration" }),
);

export type NFSDataRepositoryConfiguration = {
  readonly Version: NfsVersion;
  readonly DnsIps?: ReadonlyArray<IpAddress>;
  readonly AutoExportPolicy?: AutoExportPolicy;
};

export const FileCacheDataRepositoryAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileCachePath: Namespace,
      DataRepositoryPath: ArchivePath,
      DataRepositorySubdirectories: optionalKey(
        Schema_Array(Namespace).check(isMinLength(0), isMaxLength(500)),
      ),
      NFS: optionalKey(FileCacheNFSConfiguration),
    }).annotate({ identifier: "FileCacheDataRepositoryAssociation" }),
  );

export type FileCacheDataRepositoryAssociation = {
  readonly FileCachePath: Namespace;
  readonly DataRepositoryPath: ArchivePath;
  readonly DataRepositorySubdirectories?: ReadonlyArray<Namespace>;
  readonly NFS?: FileCacheNFSConfiguration;
};

export const ReleaseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DurationSinceLastAccess: optionalKey(DurationSinceLastAccess),
  }).annotate({ identifier: "ReleaseConfiguration" }),
);

export type ReleaseConfiguration = {
  readonly DurationSinceLastAccess?: DurationSinceLastAccess;
};

export const SvmActiveDirectoryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NetBiosName: optionalKey(NetBiosAlias),
      SelfManagedActiveDirectoryConfiguration: optionalKey(
        SelfManagedActiveDirectoryAttributes,
      ),
    }).annotate({ identifier: "SvmActiveDirectoryConfiguration" }),
);

export type SvmActiveDirectoryConfiguration = {
  readonly NetBiosName?: NetBiosAlias;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryAttributes;
};

export const CreateSvmActiveDirectoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetBiosName: NetBiosAlias,
      SelfManagedActiveDirectoryConfiguration: optionalKey(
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
    Struct({
      SelfManagedActiveDirectoryConfiguration: optionalKey(
        SelfManagedActiveDirectoryConfigurationUpdates,
      ),
      NetBiosName: optionalKey(NetBiosAlias),
    }).annotate({ identifier: "UpdateSvmActiveDirectoryConfiguration" }),
  );

export type UpdateSvmActiveDirectoryConfiguration = {
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfigurationUpdates;
  readonly NetBiosName?: NetBiosAlias;
};

export const CreateFileSystemWindowsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ActiveDirectoryId: optionalKey(DirectoryId),
      SelfManagedActiveDirectoryConfiguration: optionalKey(
        SelfManagedActiveDirectoryConfiguration,
      ),
      DeploymentType: optionalKey(WindowsDeploymentType),
      PreferredSubnetId: optionalKey(SubnetId),
      ThroughputCapacity: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: optionalKey(Schema_Boolean),
      Aliases: optionalKey(
        Schema_Array(AlternateDNSName).check(isMinLength(0), isMaxLength(50)),
      ),
      AuditLogConfiguration: optionalKey(WindowsAuditLogCreateConfiguration),
      DiskIopsConfiguration: optionalKey(DiskIopsConfiguration),
      FsrmConfiguration: optionalKey(WindowsFsrmConfiguration),
    }).annotate({ identifier: "CreateFileSystemWindowsConfiguration" }),
  );

export type CreateFileSystemWindowsConfiguration = {
  readonly ActiveDirectoryId?: DirectoryId;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfiguration;
  readonly DeploymentType?: WindowsDeploymentType;
  readonly PreferredSubnetId?: SubnetId;
  readonly ThroughputCapacity: typeof Schema_Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly Aliases?: ReadonlyArray<AlternateDNSName>;
  readonly AuditLogConfiguration?: WindowsAuditLogCreateConfiguration;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly FsrmConfiguration?: WindowsFsrmConfiguration;
};

export const CreateFileSystemOntapConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      DeploymentType: OntapDeploymentType,
      EndpointIpAddressRange: optionalKey(IpAddressRange),
      FsxAdminPassword: optionalKey(AdminPassword),
      DiskIopsConfiguration: optionalKey(DiskIopsConfiguration),
      PreferredSubnetId: optionalKey(SubnetId),
      RouteTableIds: optionalKey(
        Schema_Array(RouteTableId).check(isMinLength(0), isMaxLength(50)),
      ),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      HAPairs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
      ThroughputCapacityPerHAPair: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      EndpointIpv6AddressRange: optionalKey(Ipv6AddressRange),
    }).annotate({ identifier: "CreateFileSystemOntapConfiguration" }),
  );

export type CreateFileSystemOntapConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly DeploymentType: OntapDeploymentType;
  readonly EndpointIpAddressRange?: IpAddressRange;
  readonly FsxAdminPassword?: AdminPassword;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly PreferredSubnetId?: SubnetId;
  readonly RouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly HAPairs?: typeof Schema_Number.Type;
  readonly ThroughputCapacityPerHAPair?: typeof Schema_Number.Type;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
};

export const UpdateFileSystemWindowsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      SelfManagedActiveDirectoryConfiguration: optionalKey(
        SelfManagedActiveDirectoryConfigurationUpdates,
      ),
      AuditLogConfiguration: optionalKey(WindowsAuditLogCreateConfiguration),
      DiskIopsConfiguration: optionalKey(DiskIopsConfiguration),
      FsrmConfiguration: optionalKey(WindowsFsrmConfiguration),
    }).annotate({ identifier: "UpdateFileSystemWindowsConfiguration" }),
  );

export type UpdateFileSystemWindowsConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryConfigurationUpdates;
  readonly AuditLogConfiguration?: WindowsAuditLogCreateConfiguration;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly FsrmConfiguration?: WindowsFsrmConfiguration;
};

export const UpdateFileSystemOntapConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      FsxAdminPassword: optionalKey(AdminPassword),
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      DiskIopsConfiguration: optionalKey(DiskIopsConfiguration),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      AddRouteTableIds: optionalKey(
        Schema_Array(RouteTableId).check(isMinLength(0), isMaxLength(50)),
      ),
      RemoveRouteTableIds: optionalKey(
        Schema_Array(RouteTableId).check(isMinLength(0), isMaxLength(50)),
      ),
      ThroughputCapacityPerHAPair: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      HAPairs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
      EndpointIpv6AddressRange: optionalKey(Ipv6AddressRange),
    }).annotate({ identifier: "UpdateFileSystemOntapConfiguration" }),
  );

export type UpdateFileSystemOntapConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly FsxAdminPassword?: AdminPassword;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
  readonly AddRouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly RemoveRouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly ThroughputCapacityPerHAPair?: typeof Schema_Number.Type;
  readonly HAPairs?: typeof Schema_Number.Type;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
};

export const WindowsFileSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ActiveDirectoryId: optionalKey(DirectoryId),
      SelfManagedActiveDirectoryConfiguration: optionalKey(
        SelfManagedActiveDirectoryAttributes,
      ),
      DeploymentType: optionalKey(WindowsDeploymentType),
      RemoteAdministrationEndpoint: optionalKey(DNSName),
      PreferredSubnetId: optionalKey(SubnetId),
      PreferredFileServerIp: optionalKey(IpAddress),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      MaintenanceOperationsInProgress: optionalKey(
        Schema_Array(FileSystemMaintenanceOperation).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: optionalKey(Schema_Boolean),
      Aliases: optionalKey(
        Schema_Array(Alias).check(isMinLength(0), isMaxLength(50)),
      ),
      AuditLogConfiguration: optionalKey(WindowsAuditLogConfiguration),
      DiskIopsConfiguration: optionalKey(DiskIopsConfiguration),
      PreferredFileServerIpv6: optionalKey(IpAddress),
      FsrmConfiguration: optionalKey(WindowsFsrmConfiguration),
    }).annotate({ identifier: "WindowsFileSystemConfiguration" }),
);

export type WindowsFileSystemConfiguration = {
  readonly ActiveDirectoryId?: DirectoryId;
  readonly SelfManagedActiveDirectoryConfiguration?: SelfManagedActiveDirectoryAttributes;
  readonly DeploymentType?: WindowsDeploymentType;
  readonly RemoteAdministrationEndpoint?: DNSName;
  readonly PreferredSubnetId?: SubnetId;
  readonly PreferredFileServerIp?: IpAddress;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
  readonly MaintenanceOperationsInProgress?: ReadonlyArray<FileSystemMaintenanceOperation>;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly Aliases?: ReadonlyArray<Alias>;
  readonly AuditLogConfiguration?: WindowsAuditLogConfiguration;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly PreferredFileServerIpv6?: IpAddress;
  readonly FsrmConfiguration?: WindowsFsrmConfiguration;
};

export const FileCacheLustreConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PerUnitStorageThroughput: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(12).annotate({
            expected: "a value greater than or equal to 12",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DeploymentType: optionalKey(FileCacheLustreDeploymentType),
      MountName: optionalKey(LustreFileSystemMountName),
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      MetadataConfiguration: optionalKey(FileCacheLustreMetadataConfiguration),
      LogConfiguration: optionalKey(LustreLogConfiguration),
    }).annotate({ identifier: "FileCacheLustreConfiguration" }),
);

export type FileCacheLustreConfiguration = {
  readonly PerUnitStorageThroughput?: typeof Schema_Number.Type;
  readonly DeploymentType?: FileCacheLustreDeploymentType;
  readonly MountName?: LustreFileSystemMountName;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly MetadataConfiguration?: FileCacheLustreMetadataConfiguration;
  readonly LogConfiguration?: LustreLogConfiguration;
};

export const CreateFileSystemLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      ImportPath: optionalKey(ArchivePath),
      ExportPath: optionalKey(ArchivePath),
      ImportedFileChunkSize: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(512000).annotate({
            expected: "a value less than or equal to 512000",
          }),
        ),
      ),
      DeploymentType: optionalKey(LustreDeploymentType),
      AutoImportPolicy: optionalKey(AutoImportPolicyType),
      PerUnitStorageThroughput: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(12).annotate({
            expected: "a value greater than or equal to 12",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: optionalKey(Schema_Boolean),
      DriveCacheType: optionalKey(DriveCacheType),
      DataCompressionType: optionalKey(DataCompressionType),
      EfaEnabled: optionalKey(Schema_Boolean),
      LogConfiguration: optionalKey(LustreLogCreateConfiguration),
      RootSquashConfiguration: optionalKey(LustreRootSquashConfiguration),
      MetadataConfiguration: optionalKey(
        CreateFileSystemLustreMetadataConfiguration,
      ),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(4000).annotate({
            expected: "a value greater than or equal to 4000",
          }),
          isLessThanOrEqualTo(2000000).annotate({
            expected: "a value less than or equal to 2000000",
          }),
        ),
      ),
      DataReadCacheConfiguration: optionalKey(LustreReadCacheConfiguration),
    }).annotate({ identifier: "CreateFileSystemLustreConfiguration" }),
  );

export type CreateFileSystemLustreConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly ImportPath?: ArchivePath;
  readonly ExportPath?: ArchivePath;
  readonly ImportedFileChunkSize?: typeof Schema_Number.Type;
  readonly DeploymentType?: LustreDeploymentType;
  readonly AutoImportPolicy?: AutoImportPolicyType;
  readonly PerUnitStorageThroughput?: typeof Schema_Number.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly DriveCacheType?: DriveCacheType;
  readonly DataCompressionType?: DataCompressionType;
  readonly EfaEnabled?: typeof Schema_Boolean.Type;
  readonly LogConfiguration?: LustreLogCreateConfiguration;
  readonly RootSquashConfiguration?: LustreRootSquashConfiguration;
  readonly MetadataConfiguration?: CreateFileSystemLustreMetadataConfiguration;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
  readonly DataReadCacheConfiguration?: LustreReadCacheConfiguration;
};

export const UpdateFileSystemLustreConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      AutoImportPolicy: optionalKey(AutoImportPolicyType),
      DataCompressionType: optionalKey(DataCompressionType),
      LogConfiguration: optionalKey(LustreLogCreateConfiguration),
      RootSquashConfiguration: optionalKey(LustreRootSquashConfiguration),
      PerUnitStorageThroughput: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(12).annotate({
            expected: "a value greater than or equal to 12",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      MetadataConfiguration: optionalKey(
        UpdateFileSystemLustreMetadataConfiguration,
      ),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(4000).annotate({
            expected: "a value greater than or equal to 4000",
          }),
          isLessThanOrEqualTo(2000000).annotate({
            expected: "a value less than or equal to 2000000",
          }),
        ),
      ),
      DataReadCacheConfiguration: optionalKey(LustreReadCacheConfiguration),
    }).annotate({ identifier: "UpdateFileSystemLustreConfiguration" }),
  );

export type UpdateFileSystemLustreConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly AutoImportPolicy?: AutoImportPolicyType;
  readonly DataCompressionType?: DataCompressionType;
  readonly LogConfiguration?: LustreLogCreateConfiguration;
  readonly RootSquashConfiguration?: LustreRootSquashConfiguration;
  readonly PerUnitStorageThroughput?: typeof Schema_Number.Type;
  readonly MetadataConfiguration?: UpdateFileSystemLustreMetadataConfiguration;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
  readonly DataReadCacheConfiguration?: LustreReadCacheConfiguration;
};

export const UpdateFileSystemOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: optionalKey(Schema_Boolean),
      CopyTagsToVolumes: optionalKey(Schema_Boolean),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      DiskIopsConfiguration: optionalKey(DiskIopsConfiguration),
      AddRouteTableIds: optionalKey(
        Schema_Array(RouteTableId).check(isMinLength(0), isMaxLength(50)),
      ),
      RemoveRouteTableIds: optionalKey(
        Schema_Array(RouteTableId).check(isMinLength(0), isMaxLength(50)),
      ),
      ReadCacheConfiguration: optionalKey(OpenZFSReadCacheConfiguration),
      EndpointIpv6AddressRange: optionalKey(Ipv6AddressRange),
    }).annotate({ identifier: "UpdateFileSystemOpenZFSConfiguration" }),
  );

export type UpdateFileSystemOpenZFSConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly CopyTagsToVolumes?: typeof Schema_Boolean.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly AddRouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly RemoveRouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly ReadCacheConfiguration?: OpenZFSReadCacheConfiguration;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
};

export const OpenZFSFileSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: optionalKey(Schema_Boolean),
      CopyTagsToVolumes: optionalKey(Schema_Boolean),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      DeploymentType: optionalKey(OpenZFSDeploymentType),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      DiskIopsConfiguration: optionalKey(DiskIopsConfiguration),
      RootVolumeId: optionalKey(VolumeId),
      PreferredSubnetId: optionalKey(SubnetId),
      EndpointIpAddressRange: optionalKey(IpAddressRange),
      EndpointIpv6AddressRange: optionalKey(Ipv6AddressRange),
      RouteTableIds: optionalKey(
        Schema_Array(RouteTableId).check(isMinLength(0), isMaxLength(50)),
      ),
      EndpointIpAddress: optionalKey(IpAddress),
      EndpointIpv6Address: optionalKey(IpAddress),
      ReadCacheConfiguration: optionalKey(OpenZFSReadCacheConfiguration),
    }).annotate({ identifier: "OpenZFSFileSystemConfiguration" }),
);

export type OpenZFSFileSystemConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly CopyTagsToVolumes?: typeof Schema_Boolean.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly DeploymentType?: OpenZFSDeploymentType;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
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

export const SnapshotPolicySchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: SnapshotPolicyScheduleName,
    Count: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1023).annotate({
        expected: "a value less than or equal to 1023",
      }),
    ),
    Prefix: optionalKey(SnapshotPolicySchedulePrefix),
    SnapmirrorLabel: optionalKey(SnapmirrorLabel),
    RetentionPeriod: optionalKey(SnapshotPolicyRetentionPeriod),
  }).annotate({ identifier: "SnapshotPolicySchedule" }),
);

export type SnapshotPolicySchedule = {
  readonly Name: SnapshotPolicyScheduleName;
  readonly Count: typeof Schema_Number.Type;
  readonly Prefix?: SnapshotPolicySchedulePrefix;
  readonly SnapmirrorLabel?: SnapmirrorLabel;
  readonly RetentionPeriod?: SnapshotPolicyRetentionPeriod;
};

export const OntapFileSystemIdentity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: OntapFileSystemUserType,
    UnixUser: optionalKey(OntapUnixFileSystemUser),
    WindowsUser: optionalKey(OntapWindowsFileSystemUser),
  }).annotate({ identifier: "OntapFileSystemIdentity" }),
);

export type OntapFileSystemIdentity = {
  readonly Type: OntapFileSystemUserType;
  readonly UnixUser?: OntapUnixFileSystemUser;
  readonly WindowsUser?: OntapWindowsFileSystemUser;
};

export const OpenZFSNfsExport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientConfigurations: Schema_Array(OpenZFSClientConfiguration).check(
      isMinLength(0),
      isMaxLength(25),
    ),
  }).annotate({ identifier: "OpenZFSNfsExport" }),
);

export type OpenZFSNfsExport = {
  readonly ClientConfigurations: ReadonlyArray<OpenZFSClientConfiguration>;
};

export const SnaplockRetentionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      DataRepositoryConfiguration: optionalKey(DataRepositoryConfiguration),
      DeploymentType: optionalKey(LustreDeploymentType),
      PerUnitStorageThroughput: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(12).annotate({
            expected: "a value greater than or equal to 12",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      MountName: optionalKey(LustreFileSystemMountName),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: optionalKey(Schema_Boolean),
      DriveCacheType: optionalKey(DriveCacheType),
      DataCompressionType: optionalKey(DataCompressionType),
      LogConfiguration: optionalKey(LustreLogConfiguration),
      RootSquashConfiguration: optionalKey(LustreRootSquashConfiguration),
      MetadataConfiguration: optionalKey(FileSystemLustreMetadataConfiguration),
      EfaEnabled: optionalKey(Schema_Boolean),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(4000).annotate({
            expected: "a value greater than or equal to 4000",
          }),
          isLessThanOrEqualTo(2000000).annotate({
            expected: "a value less than or equal to 2000000",
          }),
        ),
      ),
      DataReadCacheConfiguration: optionalKey(LustreReadCacheConfiguration),
    }).annotate({ identifier: "LustreFileSystemConfiguration" }),
);

export type LustreFileSystemConfiguration = {
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly DataRepositoryConfiguration?: DataRepositoryConfiguration;
  readonly DeploymentType?: LustreDeploymentType;
  readonly PerUnitStorageThroughput?: typeof Schema_Number.Type;
  readonly MountName?: LustreFileSystemMountName;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly DriveCacheType?: DriveCacheType;
  readonly DataCompressionType?: DataCompressionType;
  readonly LogConfiguration?: LustreLogConfiguration;
  readonly RootSquashConfiguration?: LustreRootSquashConfiguration;
  readonly MetadataConfiguration?: FileSystemLustreMetadataConfiguration;
  readonly EfaEnabled?: typeof Schema_Boolean.Type;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
  readonly DataReadCacheConfiguration?: LustreReadCacheConfiguration;
};

export const ClusterPeer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
    ClusterPeerId: optionalKey(ClusterPeerId),
    FileSystemId: optionalKey(FileSystemId),
    Lifecycle: optionalKey(ClusterPeerLifecycle),
    LifecycleTransitionReason: optionalKey(LifecycleTransitionReason),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    PeerAddresses: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(1), isMaxLength(288)),
    ),
    PeerClusterName: optionalKey(PeerClusterName),
    PassphraseSecretArn: optionalKey(CustomerSecretsManagerARN),
    AllowedSvmMode: optionalKey(AllowedSvmMode),
    AllowedSvmIds: optionalKey(
      Schema_Array(StorageVirtualMachineId).check(
        isMinLength(0),
        isMaxLength(24),
      ),
    ),
    Status: optionalKey(ClusterPeerStatus),
    UUID: optionalKey(UUID),
    AuthenticationStatus: optionalKey(ClusterPeerAuthenticationStatus),
  }).annotate({ identifier: "ClusterPeer" }),
);

export type ClusterPeer = {
  readonly ResourceARN?: ResourceARN;
  readonly ClusterPeerId?: ClusterPeerId;
  readonly FileSystemId?: FileSystemId;
  readonly Lifecycle?: ClusterPeerLifecycle;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly PeerAddresses?: ReadonlyArray<IpAddress>;
  readonly PeerClusterName?: PeerClusterName;
  readonly PassphraseSecretArn?: CustomerSecretsManagerARN;
  readonly AllowedSvmMode?: AllowedSvmMode;
  readonly AllowedSvmIds?: ReadonlyArray<StorageVirtualMachineId>;
  readonly Status?: ClusterPeerStatus;
  readonly UUID?: UUID;
  readonly AuthenticationStatus?: ClusterPeerAuthenticationStatus;
};

export const SnapmirrorPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
    SnapmirrorPolicyId: optionalKey(SnapmirrorPolicyId),
    FileSystemId: optionalKey(FileSystemId),
    StorageVirtualMachineId: optionalKey(StorageVirtualMachineId),
    Name: optionalKey(SnapmirrorPolicyName),
    SnapshotCopyMode: optionalKey(SnapmirrorPolicySnapshotCopyMode),
    RetentionRules: optionalKey(
      Schema_Array(SnapmirrorPolicyRetentionRule).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    TransferSchedule: optionalKey(SnapmirrorTransferScheduleName),
    NetworkCompressionEnabled: optionalKey(Schema_Boolean),
    ThrottleInKbps: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Scope: optionalKey(SnapmirrorPolicyScope),
    Lifecycle: optionalKey(SnapmirrorPolicyLifecycle),
    UUID: optionalKey(UUID),
    LifecycleTransitionReason: optionalKey(LifecycleTransitionReason),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
  }).annotate({ identifier: "SnapmirrorPolicy" }),
);

export type SnapmirrorPolicy = {
  readonly ResourceARN?: ResourceARN;
  readonly SnapmirrorPolicyId?: SnapmirrorPolicyId;
  readonly FileSystemId?: FileSystemId;
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly Name?: SnapmirrorPolicyName;
  readonly SnapshotCopyMode?: SnapmirrorPolicySnapshotCopyMode;
  readonly RetentionRules?: ReadonlyArray<SnapmirrorPolicyRetentionRule>;
  readonly TransferSchedule?: SnapmirrorTransferScheduleName;
  readonly NetworkCompressionEnabled?: typeof Schema_Boolean.Type;
  readonly ThrottleInKbps?: typeof Schema_Number.Type;
  readonly Scope?: SnapmirrorPolicyScope;
  readonly Lifecycle?: SnapmirrorPolicyLifecycle;
  readonly UUID?: UUID;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const SnapmirrorRelationship = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
    SnapmirrorRelationshipId: optionalKey(SnapmirrorRelationshipId),
    FileSystemId: optionalKey(FileSystemId),
    Lifecycle: optionalKey(SnapmirrorRelationshipLifecycle),
    LifecycleTransitionReason: optionalKey(LifecycleTransitionReason),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    Source: optionalKey(SnapmirrorSource),
    Destination: optionalKey(SnapmirrorDestination),
    SnapmirrorPolicy: optionalKey(SnapmirrorRelationshipPolicy),
    TransferSchedule: optionalKey(SnapmirrorTransferScheduleName),
    ThrottleInKbps: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    State: optionalKey(SnapmirrorRelationshipState),
    Healthy: optionalKey(Schema_Boolean),
    UnhealthyReason: optionalKey(SnapmirrorUnhealthyReason),
    LagTimeInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ExportedSnapshot: optionalKey(SnapmirrorExportedSnapshot),
    TransferState: optionalKey(SnapmirrorTransferState),
    UUID: optionalKey(UUID),
  }).annotate({ identifier: "SnapmirrorRelationship" }),
);

export type SnapmirrorRelationship = {
  readonly ResourceARN?: ResourceARN;
  readonly SnapmirrorRelationshipId?: SnapmirrorRelationshipId;
  readonly FileSystemId?: FileSystemId;
  readonly Lifecycle?: SnapmirrorRelationshipLifecycle;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Source?: SnapmirrorSource;
  readonly Destination?: SnapmirrorDestination;
  readonly SnapmirrorPolicy?: SnapmirrorRelationshipPolicy;
  readonly TransferSchedule?: SnapmirrorTransferScheduleName;
  readonly ThrottleInKbps?: typeof Schema_Number.Type;
  readonly State?: SnapmirrorRelationshipState;
  readonly Healthy?: typeof Schema_Boolean.Type;
  readonly UnhealthyReason?: SnapmirrorUnhealthyReason;
  readonly LagTimeInMinutes?: typeof Schema_Number.Type;
  readonly ExportedSnapshot?: SnapmirrorExportedSnapshot;
  readonly TransferState?: SnapmirrorTransferState;
  readonly UUID?: UUID;
};

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
    SnapshotId: optionalKey(SnapshotId),
    Name: optionalKey(SnapshotName),
    VolumeId: optionalKey(VolumeId),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Lifecycle: optionalKey(SnapshotLifecycle),
    SnapshotType: optionalKey(SnapshotType),
    LifecycleTransitionReason: optionalKey(LifecycleTransitionReason),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    AdministrativeActions: optionalKey(
      Schema_Array(
        suspend((): Codec<AdministrativeAction> => AdministrativeAction),
      ).check(isMinLength(0), isMaxLength(50)),
    ),
    OntapConfiguration: optionalKey(OntapSnapshotConfiguration),
  }).annotate({ identifier: "Snapshot" }),
);

export type Snapshot = {
  readonly ResourceARN?: ResourceARN;
  readonly SnapshotId?: SnapshotId;
  readonly Name?: SnapshotName;
  readonly VolumeId?: VolumeId;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly Lifecycle?: SnapshotLifecycle;
  readonly SnapshotType?: SnapshotType;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AdministrativeActions?: ReadonlyArray<AdministrativeAction>;
  readonly OntapConfiguration?: OntapSnapshotConfiguration;
};

export const StorageVirtualMachinePeer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
    StorageVirtualMachinePeerId: optionalKey(StorageVirtualMachinePeerId),
    StorageVirtualMachineId: optionalKey(StorageVirtualMachineId),
    FileSystemId: optionalKey(FileSystemId),
    Lifecycle: optionalKey(StorageVirtualMachinePeerLifecycle),
    LifecycleTransitionReason: optionalKey(LifecycleTransitionReason),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    PeerSvmName: optionalKey(PeerSvmName),
    PeerSvmAlias: optionalKey(PeerSvmAlias),
    PeerClusterName: optionalKey(PeerClusterName),
    Applications: optionalKey(
      Schema_Array(StorageVirtualMachinePeerApplication).check(
        isMinLength(1),
        isMaxLength(4),
      ),
    ),
    State: optionalKey(StorageVirtualMachinePeerState),
    UUID: optionalKey(UUID),
  }).annotate({ identifier: "StorageVirtualMachinePeer" }),
);

export type StorageVirtualMachinePeer = {
  readonly ResourceARN?: ResourceARN;
  readonly StorageVirtualMachinePeerId?: StorageVirtualMachinePeerId;
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly FileSystemId?: FileSystemId;
  readonly Lifecycle?: StorageVirtualMachinePeerLifecycle;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly PeerSvmName?: PeerSvmName;
  readonly PeerSvmAlias?: PeerSvmAlias;
  readonly PeerClusterName?: PeerClusterName;
  readonly Applications?: ReadonlyArray<StorageVirtualMachinePeerApplication>;
  readonly State?: StorageVirtualMachinePeerState;
  readonly UUID?: UUID;
};

export const DeleteFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: FileSystemId,
    ClientRequestToken: optionalKey(ClientRequestToken),
    WindowsConfiguration: optionalKey(DeleteFileSystemWindowsConfiguration),
    LustreConfiguration: optionalKey(DeleteFileSystemLustreConfiguration),
    OpenZFSConfiguration: optionalKey(DeleteFileSystemOpenZFSConfiguration),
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
  Struct({
    FileSystemId: optionalKey(FileSystemId),
    Lifecycle: optionalKey(FileSystemLifecycle),
    WindowsResponse: optionalKey(DeleteFileSystemWindowsResponse),
    LustreResponse: optionalKey(DeleteFileSystemLustreResponse),
    OpenZFSResponse: optionalKey(DeleteFileSystemOpenZFSResponse),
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
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    VolumeId: VolumeId,
    OntapConfiguration: optionalKey(DeleteVolumeOntapConfiguration),
    OpenZFSConfiguration: optionalKey(DeleteVolumeOpenZFSConfiguration),
  }),
);

export type DeleteVolumeRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly VolumeId: VolumeId;
  readonly OntapConfiguration?: DeleteVolumeOntapConfiguration;
  readonly OpenZFSConfiguration?: DeleteVolumeOpenZFSConfiguration;
};

export const DeleteVolumeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeId: optionalKey(VolumeId),
    Lifecycle: optionalKey(VolumeLifecycle),
    OntapResponse: optionalKey(DeleteVolumeOntapResponse),
  }),
);

export type DeleteVolumeResponse = {
  readonly VolumeId?: VolumeId;
  readonly Lifecycle?: VolumeLifecycle;
  readonly OntapResponse?: DeleteVolumeOntapResponse;
};

export const OntapFileSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      DeploymentType: optionalKey(OntapDeploymentType),
      EndpointIpAddressRange: optionalKey(IpAddressRange),
      Endpoints: optionalKey(FileSystemEndpoints),
      DiskIopsConfiguration: optionalKey(DiskIopsConfiguration),
      PreferredSubnetId: optionalKey(SubnetId),
      RouteTableIds: optionalKey(
        Schema_Array(RouteTableId).check(isMinLength(0), isMaxLength(50)),
      ),
      ThroughputCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      FsxAdminPassword: optionalKey(AdminPassword),
      HAPairs: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
      ThroughputCapacityPerHAPair: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      EndpointIpv6AddressRange: optionalKey(Ipv6AddressRange),
    }).annotate({ identifier: "OntapFileSystemConfiguration" }),
);

export type OntapFileSystemConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly DeploymentType?: OntapDeploymentType;
  readonly EndpointIpAddressRange?: IpAddressRange;
  readonly Endpoints?: FileSystemEndpoints;
  readonly DiskIopsConfiguration?: DiskIopsConfiguration;
  readonly PreferredSubnetId?: SubnetId;
  readonly RouteTableIds?: ReadonlyArray<RouteTableId>;
  readonly ThroughputCapacity?: typeof Schema_Number.Type;
  readonly WeeklyMaintenanceStartTime?: WeeklyTime;
  readonly FsxAdminPassword?: AdminPassword;
  readonly HAPairs?: typeof Schema_Number.Type;
  readonly ThroughputCapacityPerHAPair?: typeof Schema_Number.Type;
  readonly EndpointIpv6AddressRange?: Ipv6AddressRange;
};

export const CreateDataRepositoryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileSystemId: FileSystemId,
      FileSystemPath: optionalKey(Namespace),
      DataRepositoryPath: ArchivePath,
      BatchImportMetaDataOnCreate: optionalKey(Schema_Boolean),
      ImportedFileChunkSize: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(512000).annotate({
            expected: "a value less than or equal to 512000",
          }),
        ),
      ),
      S3: optionalKey(S3DataRepositoryConfiguration),
      ClientRequestToken: optionalKey(ClientRequestToken),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }),
  );

export type CreateDataRepositoryAssociationRequest = {
  readonly FileSystemId: FileSystemId;
  readonly FileSystemPath?: Namespace;
  readonly DataRepositoryPath: ArchivePath;
  readonly BatchImportMetaDataOnCreate?: typeof Schema_Boolean.Type;
  readonly ImportedFileChunkSize?: typeof Schema_Number.Type;
  readonly S3?: S3DataRepositoryConfiguration;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateDataRepositoryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationId: DataRepositoryAssociationId,
      ClientRequestToken: optionalKey(ClientRequestToken),
      ImportedFileChunkSize: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(512000).annotate({
            expected: "a value less than or equal to 512000",
          }),
        ),
      ),
      S3: optionalKey(S3DataRepositoryConfiguration),
    }),
  );

export type UpdateDataRepositoryAssociationRequest = {
  readonly AssociationId: DataRepositoryAssociationId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly ImportedFileChunkSize?: typeof Schema_Number.Type;
  readonly S3?: S3DataRepositoryConfiguration;
};

export const DataRepositoryAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: optionalKey(DataRepositoryAssociationId),
    ResourceARN: optionalKey(ResourceARN),
    FileSystemId: optionalKey(FileSystemId),
    Lifecycle: optionalKey(DataRepositoryLifecycle),
    FailureDetails: optionalKey(DataRepositoryFailureDetails),
    FileSystemPath: optionalKey(Namespace),
    DataRepositoryPath: optionalKey(ArchivePath),
    BatchImportMetaDataOnCreate: optionalKey(Schema_Boolean),
    ImportedFileChunkSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(512000).annotate({
          expected: "a value less than or equal to 512000",
        }),
      ),
    ),
    S3: optionalKey(S3DataRepositoryConfiguration),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FileCacheId: optionalKey(FileCacheId),
    FileCachePath: optionalKey(Namespace),
    DataRepositorySubdirectories: optionalKey(
      Schema_Array(Namespace).check(isMinLength(0), isMaxLength(500)),
    ),
    NFS: optionalKey(NFSDataRepositoryConfiguration),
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
  readonly BatchImportMetaDataOnCreate?: typeof Schema_Boolean.Type;
  readonly ImportedFileChunkSize?: typeof Schema_Number.Type;
  readonly S3?: S3DataRepositoryConfiguration;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly FileCacheId?: FileCacheId;
  readonly FileCachePath?: Namespace;
  readonly DataRepositorySubdirectories?: ReadonlyArray<Namespace>;
  readonly NFS?: NFSDataRepositoryConfiguration;
};

export const CreateFileCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    FileCacheType: FileCacheType,
    FileCacheTypeVersion: FileSystemTypeVersion,
    StorageCapacity: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    SubnetIds: Schema_Array(SubnetId).check(isMinLength(0), isMaxLength(50)),
    SecurityGroupIds: optionalKey(
      Schema_Array(SecurityGroupId).check(isMinLength(0), isMaxLength(50)),
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    CopyTagsToDataRepositoryAssociations: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(KmsKeyId),
    LustreConfiguration: optionalKey(CreateFileCacheLustreConfiguration),
    DataRepositoryAssociations: optionalKey(
      Schema_Array(FileCacheDataRepositoryAssociation).check(
        isMinLength(0),
        isMaxLength(8),
      ),
    ),
  }),
);

export type CreateFileCacheRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileCacheType: FileCacheType;
  readonly FileCacheTypeVersion: FileSystemTypeVersion;
  readonly StorageCapacity: typeof Schema_Number.Type;
  readonly SubnetIds: ReadonlyArray<SubnetId>;
  readonly SecurityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CopyTagsToDataRepositoryAssociations?: typeof Schema_Boolean.Type;
  readonly KmsKeyId?: KmsKeyId;
  readonly LustreConfiguration?: CreateFileCacheLustreConfiguration;
  readonly DataRepositoryAssociations?: ReadonlyArray<FileCacheDataRepositoryAssociation>;
};

export const CreateDataRepositoryTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: DataRepositoryTaskType,
      Paths: optionalKey(
        Schema_Array(DataRepositoryTaskPath).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      FileSystemId: FileSystemId,
      Report: CompletionReport,
      ClientRequestToken: optionalKey(ClientRequestToken),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      CapacityToRelease: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      ReleaseConfiguration: optionalKey(ReleaseConfiguration),
    }),
);

export type CreateDataRepositoryTaskRequest = {
  readonly Type: DataRepositoryTaskType;
  readonly Paths?: ReadonlyArray<DataRepositoryTaskPath>;
  readonly FileSystemId: FileSystemId;
  readonly Report: CompletionReport;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CapacityToRelease?: typeof Schema_Number.Type;
  readonly ReleaseConfiguration?: ReleaseConfiguration;
};

export const DataRepositoryTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskId: TaskId,
    Lifecycle: DataRepositoryTaskLifecycle,
    Type: DataRepositoryTaskType,
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResourceARN: optionalKey(ResourceARN),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    FileSystemId: optionalKey(FileSystemId),
    Paths: optionalKey(
      Schema_Array(DataRepositoryTaskPath).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    FailureDetails: optionalKey(DataRepositoryTaskFailureDetails),
    Status: optionalKey(DataRepositoryTaskStatus),
    Report: optionalKey(CompletionReport),
    CapacityToRelease: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    FileCacheId: optionalKey(FileCacheId),
    ReleaseConfiguration: optionalKey(ReleaseConfiguration),
  }).annotate({ identifier: "DataRepositoryTask" }),
);

export type DataRepositoryTask = {
  readonly TaskId: TaskId;
  readonly Lifecycle: DataRepositoryTaskLifecycle;
  readonly Type: DataRepositoryTaskType;
  readonly CreationTime: typeof Schema_Number.Type;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly ResourceARN?: ResourceARN;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly FileSystemId?: FileSystemId;
  readonly Paths?: ReadonlyArray<DataRepositoryTaskPath>;
  readonly FailureDetails?: DataRepositoryTaskFailureDetails;
  readonly Status?: DataRepositoryTaskStatus;
  readonly Report?: CompletionReport;
  readonly CapacityToRelease?: typeof Schema_Number.Type;
  readonly FileCacheId?: FileCacheId;
  readonly ReleaseConfiguration?: ReleaseConfiguration;
};

export const StorageVirtualMachine = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActiveDirectoryConfiguration: optionalKey(SvmActiveDirectoryConfiguration),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Endpoints: optionalKey(SvmEndpoints),
    FileSystemId: optionalKey(FileSystemId),
    Lifecycle: optionalKey(StorageVirtualMachineLifecycle),
    Name: optionalKey(StorageVirtualMachineName),
    ResourceARN: optionalKey(ResourceARN),
    StorageVirtualMachineId: optionalKey(StorageVirtualMachineId),
    Subtype: optionalKey(StorageVirtualMachineSubtype),
    UUID: optionalKey(UUID),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    LifecycleTransitionReason: optionalKey(LifecycleTransitionReason),
    RootVolumeSecurityStyle: optionalKey(
      StorageVirtualMachineRootVolumeSecurityStyle,
    ),
  }).annotate({ identifier: "StorageVirtualMachine" }),
);

export type StorageVirtualMachine = {
  readonly ActiveDirectoryConfiguration?: SvmActiveDirectoryConfiguration;
  readonly CreationTime?: typeof Schema_Number.Type;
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

export const CreateStorageVirtualMachineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ActiveDirectoryConfiguration: optionalKey(
        CreateSvmActiveDirectoryConfiguration,
      ),
      ClientRequestToken: optionalKey(ClientRequestToken),
      FileSystemId: FileSystemId,
      Name: StorageVirtualMachineName,
      SvmAdminPassword: optionalKey(AdminPassword),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      RootVolumeSecurityStyle: optionalKey(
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
    Struct({
      ActiveDirectoryConfiguration: optionalKey(
        UpdateSvmActiveDirectoryConfiguration,
      ),
      ClientRequestToken: optionalKey(ClientRequestToken),
      StorageVirtualMachineId: StorageVirtualMachineId,
      SvmAdminPassword: optionalKey(AdminPassword),
    }),
  );

export type UpdateStorageVirtualMachineRequest = {
  readonly ActiveDirectoryConfiguration?: UpdateSvmActiveDirectoryConfiguration;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly StorageVirtualMachineId: StorageVirtualMachineId;
  readonly SvmAdminPassword?: AdminPassword;
};

export const FileCacheCreating = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OwnerId: optionalKey(AWSAccountId),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FileCacheId: optionalKey(FileCacheId),
    FileCacheType: optionalKey(FileCacheType),
    FileCacheTypeVersion: optionalKey(FileSystemTypeVersion),
    Lifecycle: optionalKey(FileCacheLifecycle),
    FailureDetails: optionalKey(FileCacheFailureDetails),
    StorageCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    VpcId: optionalKey(VpcId),
    SubnetIds: optionalKey(
      Schema_Array(SubnetId).check(isMinLength(0), isMaxLength(50)),
    ),
    NetworkInterfaceIds: optionalKey(
      Schema_Array(NetworkInterfaceId).check(isMinLength(0), isMaxLength(50)),
    ),
    DNSName: optionalKey(DNSName),
    KmsKeyId: optionalKey(KmsKeyId),
    ResourceARN: optionalKey(ResourceARN),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    CopyTagsToDataRepositoryAssociations: optionalKey(Schema_Boolean),
    LustreConfiguration: optionalKey(FileCacheLustreConfiguration),
    DataRepositoryAssociationIds: optionalKey(
      Schema_Array(DataRepositoryAssociationId).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "FileCacheCreating" }),
);

export type FileCacheCreating = {
  readonly OwnerId?: AWSAccountId;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly FileCacheId?: FileCacheId;
  readonly FileCacheType?: FileCacheType;
  readonly FileCacheTypeVersion?: FileSystemTypeVersion;
  readonly Lifecycle?: FileCacheLifecycle;
  readonly FailureDetails?: FileCacheFailureDetails;
  readonly StorageCapacity?: typeof Schema_Number.Type;
  readonly VpcId?: VpcId;
  readonly SubnetIds?: ReadonlyArray<SubnetId>;
  readonly NetworkInterfaceIds?: ReadonlyArray<NetworkInterfaceId>;
  readonly DNSName?: DNSName;
  readonly KmsKeyId?: KmsKeyId;
  readonly ResourceARN?: ResourceARN;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CopyTagsToDataRepositoryAssociations?: typeof Schema_Boolean.Type;
  readonly LustreConfiguration?: FileCacheLustreConfiguration;
  readonly DataRepositoryAssociationIds?: ReadonlyArray<DataRepositoryAssociationId>;
};

export const FileCache = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OwnerId: optionalKey(AWSAccountId),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FileCacheId: optionalKey(FileCacheId),
    FileCacheType: optionalKey(FileCacheType),
    FileCacheTypeVersion: optionalKey(FileSystemTypeVersion),
    Lifecycle: optionalKey(FileCacheLifecycle),
    FailureDetails: optionalKey(FileCacheFailureDetails),
    StorageCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    VpcId: optionalKey(VpcId),
    SubnetIds: optionalKey(
      Schema_Array(SubnetId).check(isMinLength(0), isMaxLength(50)),
    ),
    NetworkInterfaceIds: optionalKey(
      Schema_Array(NetworkInterfaceId).check(isMinLength(0), isMaxLength(50)),
    ),
    DNSName: optionalKey(DNSName),
    KmsKeyId: optionalKey(KmsKeyId),
    ResourceARN: optionalKey(ResourceARN),
    LustreConfiguration: optionalKey(FileCacheLustreConfiguration),
    DataRepositoryAssociationIds: optionalKey(
      Schema_Array(DataRepositoryAssociationId).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "FileCache" }),
);

export type FileCache = {
  readonly OwnerId?: AWSAccountId;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly FileCacheId?: FileCacheId;
  readonly FileCacheType?: FileCacheType;
  readonly FileCacheTypeVersion?: FileSystemTypeVersion;
  readonly Lifecycle?: FileCacheLifecycle;
  readonly FailureDetails?: FileCacheFailureDetails;
  readonly StorageCapacity?: typeof Schema_Number.Type;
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
  Struct({
    FileSystemId: FileSystemId,
    ClientRequestToken: optionalKey(ClientRequestToken),
    StorageCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    WindowsConfiguration: optionalKey(UpdateFileSystemWindowsConfiguration),
    LustreConfiguration: optionalKey(UpdateFileSystemLustreConfiguration),
    OntapConfiguration: optionalKey(UpdateFileSystemOntapConfiguration),
    OpenZFSConfiguration: optionalKey(UpdateFileSystemOpenZFSConfiguration),
    StorageType: optionalKey(StorageType),
    FileSystemTypeVersion: optionalKey(FileSystemTypeVersion),
    NetworkType: optionalKey(NetworkType),
  }),
);

export type UpdateFileSystemRequest = {
  readonly FileSystemId: FileSystemId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly StorageCapacity?: typeof Schema_Number.Type;
  readonly WindowsConfiguration?: UpdateFileSystemWindowsConfiguration;
  readonly LustreConfiguration?: UpdateFileSystemLustreConfiguration;
  readonly OntapConfiguration?: UpdateFileSystemOntapConfiguration;
  readonly OpenZFSConfiguration?: UpdateFileSystemOpenZFSConfiguration;
  readonly StorageType?: StorageType;
  readonly FileSystemTypeVersion?: FileSystemTypeVersion;
  readonly NetworkType?: NetworkType;
};

export const CreateSnapshotPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      FileSystemId: optionalKey(FileSystemId),
      StorageVirtualMachineId: optionalKey(StorageVirtualMachineId),
      Name: SnapshotPolicyName,
      Enabled: optionalKey(Schema_Boolean),
      Schedules: Schema_Array(SnapshotPolicySchedule).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    }),
);

export type CreateSnapshotPolicyRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemId?: FileSystemId;
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly Name: SnapshotPolicyName;
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly Schedules: ReadonlyArray<SnapshotPolicySchedule>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const SnapshotPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
    SnapshotPolicyId: optionalKey(SnapshotPolicyId),
    FileSystemId: optionalKey(FileSystemId),
    StorageVirtualMachineId: optionalKey(StorageVirtualMachineId),
    Name: optionalKey(SnapshotPolicyName),
    Enabled: optionalKey(Schema_Boolean),
    Schedules: optionalKey(
      Schema_Array(SnapshotPolicySchedule).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    ),
    Scope: optionalKey(SnapshotPolicyScope),
    Lifecycle: optionalKey(SnapshotPolicyLifecycle),
    UUID: optionalKey(UUID),
    LifecycleTransitionReason: optionalKey(LifecycleTransitionReason),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
  }).annotate({ identifier: "SnapshotPolicy" }),
);

export type SnapshotPolicy = {
  readonly ResourceARN?: ResourceARN;
  readonly SnapshotPolicyId?: SnapshotPolicyId;
  readonly FileSystemId?: FileSystemId;
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly Name?: SnapshotPolicyName;
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly Schedules?: ReadonlyArray<SnapshotPolicySchedule>;
  readonly Scope?: SnapshotPolicyScope;
  readonly Lifecycle?: SnapshotPolicyLifecycle;
  readonly UUID?: UUID;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateAndAttachS3AccessPointOntapConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      VolumeId: optionalKey(VolumeId),
      FileSystemIdentity: optionalKey(OntapFileSystemIdentity),
    }).annotate({ identifier: "S3AccessPointOntapConfiguration" }),
);

export type S3AccessPointOntapConfiguration = {
  readonly VolumeId?: VolumeId;
  readonly FileSystemIdentity?: OntapFileSystemIdentity;
};

export const CreateOpenZFSVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ParentVolumeId: VolumeId,
      StorageCapacityReservationGiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageCapacityQuotaGiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      RecordSizeKiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
      DataCompressionType: optionalKey(OpenZFSDataCompressionType),
      CopyTagsToSnapshots: optionalKey(Schema_Boolean),
      OriginSnapshot: optionalKey(CreateOpenZFSOriginSnapshotConfiguration),
      ReadOnly: optionalKey(Schema_Boolean),
      NfsExports: optionalKey(
        Schema_Array(OpenZFSNfsExport).check(isMinLength(0), isMaxLength(1)),
      ),
      UserAndGroupQuotas: optionalKey(
        Schema_Array(OpenZFSUserOrGroupQuota).check(
          isMinLength(0),
          isMaxLength(500),
        ),
      ),
    }).annotate({ identifier: "CreateOpenZFSVolumeConfiguration" }),
  );

export type CreateOpenZFSVolumeConfiguration = {
  readonly ParentVolumeId: VolumeId;
  readonly StorageCapacityReservationGiB?: typeof Schema_Number.Type;
  readonly StorageCapacityQuotaGiB?: typeof Schema_Number.Type;
  readonly RecordSizeKiB?: typeof Schema_Number.Type;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly CopyTagsToSnapshots?: typeof Schema_Boolean.Type;
  readonly OriginSnapshot?: CreateOpenZFSOriginSnapshotConfiguration;
  readonly ReadOnly?: typeof Schema_Boolean.Type;
  readonly NfsExports?: ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: ReadonlyArray<OpenZFSUserOrGroupQuota>;
};

export const UpdateOpenZFSVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageCapacityReservationGiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageCapacityQuotaGiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      RecordSizeKiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
      DataCompressionType: optionalKey(OpenZFSDataCompressionType),
      NfsExports: optionalKey(
        Schema_Array(OpenZFSNfsExport).check(isMinLength(0), isMaxLength(1)),
      ),
      UserAndGroupQuotas: optionalKey(
        Schema_Array(OpenZFSUserOrGroupQuota).check(
          isMinLength(0),
          isMaxLength(500),
        ),
      ),
      ReadOnly: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "UpdateOpenZFSVolumeConfiguration" }),
  );

export type UpdateOpenZFSVolumeConfiguration = {
  readonly StorageCapacityReservationGiB?: typeof Schema_Number.Type;
  readonly StorageCapacityQuotaGiB?: typeof Schema_Number.Type;
  readonly RecordSizeKiB?: typeof Schema_Number.Type;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly NfsExports?: ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: ReadonlyArray<OpenZFSUserOrGroupQuota>;
  readonly ReadOnly?: typeof Schema_Boolean.Type;
};

export const OpenZFSCreateRootVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecordSizeKiB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
      DataCompressionType: optionalKey(OpenZFSDataCompressionType),
      NfsExports: optionalKey(
        Schema_Array(OpenZFSNfsExport).check(isMinLength(0), isMaxLength(1)),
      ),
      UserAndGroupQuotas: optionalKey(
        Schema_Array(OpenZFSUserOrGroupQuota).check(
          isMinLength(0),
          isMaxLength(500),
        ),
      ),
      CopyTagsToSnapshots: optionalKey(Schema_Boolean),
      ReadOnly: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "OpenZFSCreateRootVolumeConfiguration" }),
  );

export type OpenZFSCreateRootVolumeConfiguration = {
  readonly RecordSizeKiB?: typeof Schema_Number.Type;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly NfsExports?: ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: ReadonlyArray<OpenZFSUserOrGroupQuota>;
  readonly CopyTagsToSnapshots?: typeof Schema_Boolean.Type;
  readonly ReadOnly?: typeof Schema_Boolean.Type;
};

export const OpenZFSVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParentVolumeId: optionalKey(VolumeId),
    VolumePath: optionalKey(VolumePath),
    StorageCapacityReservationGiB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    StorageCapacityQuotaGiB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    RecordSizeKiB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
    DataCompressionType: optionalKey(OpenZFSDataCompressionType),
    CopyTagsToSnapshots: optionalKey(Schema_Boolean),
    OriginSnapshot: optionalKey(OpenZFSOriginSnapshotConfiguration),
    ReadOnly: optionalKey(Schema_Boolean),
    NfsExports: optionalKey(
      Schema_Array(OpenZFSNfsExport).check(isMinLength(0), isMaxLength(1)),
    ),
    UserAndGroupQuotas: optionalKey(
      Schema_Array(OpenZFSUserOrGroupQuota).check(
        isMinLength(0),
        isMaxLength(500),
      ),
    ),
    RestoreToSnapshot: optionalKey(SnapshotId),
    DeleteIntermediateSnaphots: optionalKey(Schema_Boolean),
    DeleteClonedVolumes: optionalKey(Schema_Boolean),
    DeleteIntermediateData: optionalKey(Schema_Boolean),
    SourceSnapshotARN: optionalKey(ResourceARN),
    DestinationSnapshot: optionalKey(SnapshotId),
    CopyStrategy: optionalKey(OpenZFSCopyStrategy),
  }).annotate({ identifier: "OpenZFSVolumeConfiguration" }),
);

export type OpenZFSVolumeConfiguration = {
  readonly ParentVolumeId?: VolumeId;
  readonly VolumePath?: VolumePath;
  readonly StorageCapacityReservationGiB?: typeof Schema_Number.Type;
  readonly StorageCapacityQuotaGiB?: typeof Schema_Number.Type;
  readonly RecordSizeKiB?: typeof Schema_Number.Type;
  readonly DataCompressionType?: OpenZFSDataCompressionType;
  readonly CopyTagsToSnapshots?: typeof Schema_Boolean.Type;
  readonly OriginSnapshot?: OpenZFSOriginSnapshotConfiguration;
  readonly ReadOnly?: typeof Schema_Boolean.Type;
  readonly NfsExports?: ReadonlyArray<OpenZFSNfsExport>;
  readonly UserAndGroupQuotas?: ReadonlyArray<OpenZFSUserOrGroupQuota>;
  readonly RestoreToSnapshot?: SnapshotId;
  readonly DeleteIntermediateSnaphots?: typeof Schema_Boolean.Type;
  readonly DeleteClonedVolumes?: typeof Schema_Boolean.Type;
  readonly DeleteIntermediateData?: typeof Schema_Boolean.Type;
  readonly SourceSnapshotARN?: ResourceARN;
  readonly DestinationSnapshot?: SnapshotId;
  readonly CopyStrategy?: OpenZFSCopyStrategy;
};

export const CreateSnaplockConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AuditLogVolume: optionalKey(Schema_Boolean),
      AutocommitPeriod: optionalKey(AutocommitPeriod),
      PrivilegedDelete: optionalKey(PrivilegedDelete),
      RetentionPeriod: optionalKey(SnaplockRetentionPeriod),
      SnaplockType: SnaplockType,
      VolumeAppendModeEnabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "CreateSnaplockConfiguration" }),
);

export type CreateSnaplockConfiguration = {
  readonly AuditLogVolume?: typeof Schema_Boolean.Type;
  readonly AutocommitPeriod?: AutocommitPeriod;
  readonly PrivilegedDelete?: PrivilegedDelete;
  readonly RetentionPeriod?: SnaplockRetentionPeriod;
  readonly SnaplockType: SnaplockType;
  readonly VolumeAppendModeEnabled?: typeof Schema_Boolean.Type;
};

export const UpdateSnaplockConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AuditLogVolume: optionalKey(Schema_Boolean),
      AutocommitPeriod: optionalKey(AutocommitPeriod),
      PrivilegedDelete: optionalKey(PrivilegedDelete),
      RetentionPeriod: optionalKey(SnaplockRetentionPeriod),
      VolumeAppendModeEnabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "UpdateSnaplockConfiguration" }),
);

export type UpdateSnaplockConfiguration = {
  readonly AuditLogVolume?: typeof Schema_Boolean.Type;
  readonly AutocommitPeriod?: AutocommitPeriod;
  readonly PrivilegedDelete?: PrivilegedDelete;
  readonly RetentionPeriod?: SnaplockRetentionPeriod;
  readonly VolumeAppendModeEnabled?: typeof Schema_Boolean.Type;
};

export const SnaplockConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AuditLogVolume: optionalKey(Schema_Boolean),
    AutocommitPeriod: optionalKey(AutocommitPeriod),
    PrivilegedDelete: optionalKey(PrivilegedDelete),
    RetentionPeriod: optionalKey(SnaplockRetentionPeriod),
    SnaplockType: optionalKey(SnaplockType),
    VolumeAppendModeEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SnaplockConfiguration" }),
);

export type SnaplockConfiguration = {
  readonly AuditLogVolume?: typeof Schema_Boolean.Type;
  readonly AutocommitPeriod?: AutocommitPeriod;
  readonly PrivilegedDelete?: PrivilegedDelete;
  readonly RetentionPeriod?: SnaplockRetentionPeriod;
  readonly SnaplockType?: SnaplockType;
  readonly VolumeAppendModeEnabled?: typeof Schema_Boolean.Type;
};

export const CreateClusterPeerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterPeer: optionalKey(ClusterPeer),
  }),
);

export type CreateClusterPeerResponse = {
  readonly ClusterPeer?: ClusterPeer;
};

export const DescribeClusterPeersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterPeers: optionalKey(
        Schema_Array(ClusterPeer).check(isMinLength(0), isMaxLength(50)),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeClusterPeersResponse = {
  readonly ClusterPeers?: ReadonlyArray<ClusterPeer>;
  readonly NextToken?: NextToken;
};

export const UpdateClusterPeerResponse = CreateClusterPeerResponse;

export type UpdateClusterPeerResponse = {
  readonly ClusterPeer?: ClusterPeer;
};

export const CreateSnapmirrorPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapmirrorPolicy: optionalKey(SnapmirrorPolicy),
    }),
);

export type CreateSnapmirrorPolicyResponse = {
  readonly SnapmirrorPolicy?: SnapmirrorPolicy;
};

export const DescribeSnapmirrorPoliciesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapmirrorPolicies: optionalKey(
        Schema_Array(SnapmirrorPolicy).check(isMinLength(0), isMaxLength(50)),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeSnapmirrorPoliciesResponse = {
  readonly SnapmirrorPolicies?: ReadonlyArray<SnapmirrorPolicy>;
  readonly NextToken?: NextToken;
};

export const UpdateSnapmirrorPolicyResponse = CreateSnapmirrorPolicyResponse;

export type UpdateSnapmirrorPolicyResponse = {
  readonly SnapmirrorPolicy?: SnapmirrorPolicy;
};

export const CreateSnapmirrorRelationshipResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapmirrorRelationship: optionalKey(SnapmirrorRelationship),
    }),
  );

export type CreateSnapmirrorRelationshipResponse = {
  readonly SnapmirrorRelationship?: SnapmirrorRelationship;
};

export const DescribeSnapmirrorRelationshipsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapmirrorRelationships: optionalKey(
        Schema_Array(SnapmirrorRelationship).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeSnapmirrorRelationshipsResponse = {
  readonly SnapmirrorRelationships?: ReadonlyArray<SnapmirrorRelationship>;
  readonly NextToken?: NextToken;
};

export const UpdateSnapmirrorRelationshipResponse =
  CreateSnapmirrorRelationshipResponse;

export type UpdateSnapmirrorRelationshipResponse = {
  readonly SnapmirrorRelationship?: SnapmirrorRelationship;
};

export const CreateSnapshotResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Snapshot: optionalKey(Snapshot),
  }),
);

export type CreateSnapshotResponse = {
  readonly Snapshot?: Snapshot;
};

export const DescribeSnapshotsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Snapshots: optionalKey(
      Schema_Array(Snapshot).check(isMinLength(0), isMaxLength(50)),
    ),
    NextToken: optionalKey(NextToken),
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

export const CreateStorageVirtualMachinePeerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageVirtualMachinePeer: optionalKey(StorageVirtualMachinePeer),
    }),
  );

export type CreateStorageVirtualMachinePeerResponse = {
  readonly StorageVirtualMachinePeer?: StorageVirtualMachinePeer;
};

export const DescribeStorageVirtualMachinePeersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageVirtualMachinePeers: optionalKey(
        Schema_Array(StorageVirtualMachinePeer).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeStorageVirtualMachinePeersResponse = {
  readonly StorageVirtualMachinePeers?: ReadonlyArray<StorageVirtualMachinePeer>;
  readonly NextToken?: NextToken;
};

export const UpdateStorageVirtualMachinePeerResponse =
  CreateStorageVirtualMachinePeerResponse;

export type UpdateStorageVirtualMachinePeerResponse = {
  readonly StorageVirtualMachinePeer?: StorageVirtualMachinePeer;
};

export const CreateDataRepositoryAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Association: optionalKey(DataRepositoryAssociation),
    }),
  );

export type CreateDataRepositoryAssociationResponse = {
  readonly Association?: DataRepositoryAssociation;
};

export const DescribeDataRepositoryAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Associations: optionalKey(
        Schema_Array(DataRepositoryAssociation).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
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
    Struct({
      DataRepositoryTask: optionalKey(DataRepositoryTask),
    }),
  );

export type CreateDataRepositoryTaskResponse = {
  readonly DataRepositoryTask?: DataRepositoryTask;
};

export const DescribeDataRepositoryTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataRepositoryTasks: optionalKey(
        Schema_Array(DataRepositoryTask).check(isMinLength(0), isMaxLength(50)),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeDataRepositoryTasksResponse = {
  readonly DataRepositoryTasks?: ReadonlyArray<DataRepositoryTask>;
  readonly NextToken?: NextToken;
};

export const CreateStorageVirtualMachineResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageVirtualMachine: optionalKey(StorageVirtualMachine),
    }),
  );

export type CreateStorageVirtualMachineResponse = {
  readonly StorageVirtualMachine?: StorageVirtualMachine;
};

export const DescribeStorageVirtualMachinesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageVirtualMachines: optionalKey(
        Schema_Array(StorageVirtualMachine).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      NextToken: optionalKey(NextToken),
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
  Struct({
    FileCache: optionalKey(FileCacheCreating),
  }),
);

export type CreateFileCacheResponse = {
  readonly FileCache?: FileCacheCreating;
};

export const DescribeFileCachesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileCaches: optionalKey(
      Schema_Array(FileCache).check(isMinLength(0), isMaxLength(50)),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeFileCachesResponse = {
  readonly FileCaches?: ReadonlyArray<FileCache>;
  readonly NextToken?: NextToken;
};

export const UpdateFileCacheResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileCache: optionalKey(FileCache),
  }),
);

export type UpdateFileCacheResponse = {
  readonly FileCache?: FileCache;
};

export const CreateSnapshotPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotPolicy: optionalKey(SnapshotPolicy),
    }),
);

export type CreateSnapshotPolicyResponse = {
  readonly SnapshotPolicy?: SnapshotPolicy;
};

export const DescribeSnapshotPoliciesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotPolicies: optionalKey(
        Schema_Array(SnapshotPolicy).check(isMinLength(0), isMaxLength(50)),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeSnapshotPoliciesResponse = {
  readonly SnapshotPolicies?: ReadonlyArray<SnapshotPolicy>;
  readonly NextToken?: NextToken;
};

export const UpdateSnapshotPolicyResponse = CreateSnapshotPolicyResponse;

export type UpdateSnapshotPolicyResponse = {
  readonly SnapshotPolicy?: SnapshotPolicy;
};

export const CreateAndAttachS3AccessPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      Name: S3AccessPointAttachmentName,
      Type: S3AccessPointAttachmentType,
      OpenZFSConfiguration: optionalKey(
        CreateAndAttachS3AccessPointOpenZFSConfiguration,
      ),
      OntapConfiguration: optionalKey(
        CreateAndAttachS3AccessPointOntapConfiguration,
      ),
      S3AccessPoint: optionalKey(CreateAndAttachS3AccessPointS3Configuration),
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
  Struct({
    Lifecycle: optionalKey(S3AccessPointAttachmentLifecycle),
    LifecycleTransitionReason: optionalKey(LifecycleTransitionReason),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: optionalKey(S3AccessPointAttachmentName),
    Type: optionalKey(S3AccessPointAttachmentType),
    OpenZFSConfiguration: optionalKey(S3AccessPointOpenZFSConfiguration),
    OntapConfiguration: optionalKey(S3AccessPointOntapConfiguration),
    S3AccessPoint: optionalKey(S3AccessPoint),
  }).annotate({ identifier: "S3AccessPointAttachment" }),
);

export type S3AccessPointAttachment = {
  readonly Lifecycle?: S3AccessPointAttachmentLifecycle;
  readonly LifecycleTransitionReason?: LifecycleTransitionReason;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly Name?: S3AccessPointAttachmentName;
  readonly Type?: S3AccessPointAttachmentType;
  readonly OpenZFSConfiguration?: S3AccessPointOpenZFSConfiguration;
  readonly OntapConfiguration?: S3AccessPointOntapConfiguration;
  readonly S3AccessPoint?: S3AccessPoint;
};

export const CreateFileSystemOpenZFSConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomaticBackupRetentionDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      CopyTagsToBackups: optionalKey(Schema_Boolean),
      CopyTagsToVolumes: optionalKey(Schema_Boolean),
      DailyAutomaticBackupStartTime: optionalKey(DailyTime),
      DeploymentType: OpenZFSDeploymentType,
      ThroughputCapacity: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(8).annotate({
          expected: "a value greater than or equal to 8",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
      WeeklyMaintenanceStartTime: optionalKey(WeeklyTime),
      DiskIopsConfiguration: optionalKey(DiskIopsConfiguration),
      RootVolumeConfiguration: optionalKey(
        OpenZFSCreateRootVolumeConfiguration,
      ),
      PreferredSubnetId: optionalKey(SubnetId),
      EndpointIpAddressRange: optionalKey(IpAddressRange),
      EndpointIpv6AddressRange: optionalKey(Ipv6AddressRange),
      RouteTableIds: optionalKey(
        Schema_Array(RouteTableId).check(isMinLength(0), isMaxLength(50)),
      ),
      ReadCacheConfiguration: optionalKey(OpenZFSReadCacheConfiguration),
    }).annotate({ identifier: "CreateFileSystemOpenZFSConfiguration" }),
  );

export type CreateFileSystemOpenZFSConfiguration = {
  readonly AutomaticBackupRetentionDays?: typeof Schema_Number.Type;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly CopyTagsToVolumes?: typeof Schema_Boolean.Type;
  readonly DailyAutomaticBackupStartTime?: DailyTime;
  readonly DeploymentType: OpenZFSDeploymentType;
  readonly ThroughputCapacity: typeof Schema_Number.Type;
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
    Struct({
      JunctionPath: optionalKey(JunctionPath),
      SecurityStyle: optionalKey(SecurityStyle),
      SizeInMegabytes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageEfficiencyEnabled: optionalKey(Schema_Boolean),
      StorageVirtualMachineId: StorageVirtualMachineId,
      TieringPolicy: optionalKey(TieringPolicy),
      OntapVolumeType: optionalKey(InputOntapVolumeType),
      SnapshotPolicy: optionalKey(SnapshotPolicyName),
      CopyTagsToBackups: optionalKey(Schema_Boolean),
      SnaplockConfiguration: optionalKey(CreateSnaplockConfiguration),
      VolumeStyle: optionalKey(VolumeStyle),
      AggregateConfiguration: optionalKey(CreateAggregateConfiguration),
      SizeInBytes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(22517998000000000).annotate({
            expected: "a value less than or equal to 22517998000000000",
          }),
        ),
      ),
      CloneConfiguration: optionalKey(CreateCloneConfiguration),
    }).annotate({ identifier: "CreateOntapVolumeConfiguration" }),
);

export type CreateOntapVolumeConfiguration = {
  readonly JunctionPath?: JunctionPath;
  readonly SecurityStyle?: SecurityStyle;
  readonly SizeInMegabytes?: typeof Schema_Number.Type;
  readonly StorageEfficiencyEnabled?: typeof Schema_Boolean.Type;
  readonly StorageVirtualMachineId: StorageVirtualMachineId;
  readonly TieringPolicy?: TieringPolicy;
  readonly OntapVolumeType?: InputOntapVolumeType;
  readonly SnapshotPolicy?: SnapshotPolicyName;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly SnaplockConfiguration?: CreateSnaplockConfiguration;
  readonly VolumeStyle?: VolumeStyle;
  readonly AggregateConfiguration?: CreateAggregateConfiguration;
  readonly SizeInBytes?: typeof Schema_Number.Type;
  readonly CloneConfiguration?: CreateCloneConfiguration;
};

export const UpdateOntapVolumeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JunctionPath: optionalKey(JunctionPath),
      SecurityStyle: optionalKey(SecurityStyle),
      SizeInMegabytes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageEfficiencyEnabled: optionalKey(Schema_Boolean),
      TieringPolicy: optionalKey(TieringPolicy),
      SnapshotPolicy: optionalKey(SnapshotPolicyName),
      CopyTagsToBackups: optionalKey(Schema_Boolean),
      SnaplockConfiguration: optionalKey(UpdateSnaplockConfiguration),
      SizeInBytes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(22517998000000000).annotate({
            expected: "a value less than or equal to 22517998000000000",
          }),
        ),
      ),
      CloneConfiguration: optionalKey(UpdateCloneConfiguration),
    }).annotate({ identifier: "UpdateOntapVolumeConfiguration" }),
);

export type UpdateOntapVolumeConfiguration = {
  readonly JunctionPath?: JunctionPath;
  readonly SecurityStyle?: SecurityStyle;
  readonly SizeInMegabytes?: typeof Schema_Number.Type;
  readonly StorageEfficiencyEnabled?: typeof Schema_Boolean.Type;
  readonly TieringPolicy?: TieringPolicy;
  readonly SnapshotPolicy?: SnapshotPolicyName;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly SnaplockConfiguration?: UpdateSnaplockConfiguration;
  readonly SizeInBytes?: typeof Schema_Number.Type;
  readonly CloneConfiguration?: UpdateCloneConfiguration;
};

export const OntapVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlexCacheEndpointType: optionalKey(FlexCacheEndpointType),
    JunctionPath: optionalKey(JunctionPath),
    SecurityStyle: optionalKey(SecurityStyle),
    SizeInMegabytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    StorageEfficiencyEnabled: optionalKey(Schema_Boolean),
    StorageVirtualMachineId: optionalKey(StorageVirtualMachineId),
    StorageVirtualMachineRoot: optionalKey(Schema_Boolean),
    TieringPolicy: optionalKey(TieringPolicy),
    UUID: optionalKey(UUID),
    OntapVolumeType: optionalKey(OntapVolumeType),
    SnapshotPolicy: optionalKey(SnapshotPolicyName),
    CopyTagsToBackups: optionalKey(Schema_Boolean),
    SnaplockConfiguration: optionalKey(SnaplockConfiguration),
    VolumeStyle: optionalKey(VolumeStyle),
    AggregateConfiguration: optionalKey(AggregateConfiguration),
    SizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(22517998000000000).annotate({
          expected: "a value less than or equal to 22517998000000000",
        }),
      ),
    ),
    CloneConfiguration: optionalKey(CloneConfiguration),
  }).annotate({ identifier: "OntapVolumeConfiguration" }),
);

export type OntapVolumeConfiguration = {
  readonly FlexCacheEndpointType?: FlexCacheEndpointType;
  readonly JunctionPath?: JunctionPath;
  readonly SecurityStyle?: SecurityStyle;
  readonly SizeInMegabytes?: typeof Schema_Number.Type;
  readonly StorageEfficiencyEnabled?: typeof Schema_Boolean.Type;
  readonly StorageVirtualMachineId?: StorageVirtualMachineId;
  readonly StorageVirtualMachineRoot?: typeof Schema_Boolean.Type;
  readonly TieringPolicy?: TieringPolicy;
  readonly UUID?: UUID;
  readonly OntapVolumeType?: OntapVolumeType;
  readonly SnapshotPolicy?: SnapshotPolicyName;
  readonly CopyTagsToBackups?: typeof Schema_Boolean.Type;
  readonly SnaplockConfiguration?: SnaplockConfiguration;
  readonly VolumeStyle?: VolumeStyle;
  readonly AggregateConfiguration?: AggregateConfiguration;
  readonly SizeInBytes?: typeof Schema_Number.Type;
  readonly CloneConfiguration?: CloneConfiguration;
};

export const CreateAndAttachS3AccessPointResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3AccessPointAttachment: optionalKey(S3AccessPointAttachment),
    }),
  );

export type CreateAndAttachS3AccessPointResponse = {
  readonly S3AccessPointAttachment?: S3AccessPointAttachment;
};

export const DescribeS3AccessPointAttachmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3AccessPointAttachments: optionalKey(
        Schema_Array(S3AccessPointAttachment).check(
          isMinLength(0),
          isMaxLength(1000),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeS3AccessPointAttachmentsResponse = {
  readonly S3AccessPointAttachments?: ReadonlyArray<S3AccessPointAttachment>;
  readonly NextToken?: NextToken;
};

export const CreateFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    FileSystemType: FileSystemType,
    StorageCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    StorageType: optionalKey(StorageType),
    SubnetIds: Schema_Array(SubnetId).check(isMinLength(0), isMaxLength(50)),
    SecurityGroupIds: optionalKey(
      Schema_Array(SecurityGroupId).check(isMinLength(0), isMaxLength(50)),
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    KmsKeyId: optionalKey(KmsKeyId),
    WindowsConfiguration: optionalKey(CreateFileSystemWindowsConfiguration),
    LustreConfiguration: optionalKey(CreateFileSystemLustreConfiguration),
    OntapConfiguration: optionalKey(CreateFileSystemOntapConfiguration),
    FileSystemTypeVersion: optionalKey(FileSystemTypeVersion),
    OpenZFSConfiguration: optionalKey(CreateFileSystemOpenZFSConfiguration),
    NetworkType: optionalKey(NetworkType),
  }),
);

export type CreateFileSystemRequest = {
  readonly ClientRequestToken?: ClientRequestToken;
  readonly FileSystemType: FileSystemType;
  readonly StorageCapacity?: typeof Schema_Number.Type;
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
    Struct({
      BackupId: BackupId,
      ClientRequestToken: optionalKey(ClientRequestToken),
      SubnetIds: Schema_Array(SubnetId).check(isMinLength(0), isMaxLength(50)),
      SecurityGroupIds: optionalKey(
        Schema_Array(SecurityGroupId).check(isMinLength(0), isMaxLength(50)),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      WindowsConfiguration: optionalKey(CreateFileSystemWindowsConfiguration),
      LustreConfiguration: optionalKey(CreateFileSystemLustreConfiguration),
      StorageType: optionalKey(StorageType),
      KmsKeyId: optionalKey(KmsKeyId),
      FileSystemTypeVersion: optionalKey(FileSystemTypeVersion),
      OpenZFSConfiguration: optionalKey(CreateFileSystemOpenZFSConfiguration),
      StorageCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      NetworkType: optionalKey(NetworkType),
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
  readonly StorageCapacity?: typeof Schema_Number.Type;
  readonly NetworkType?: NetworkType;
};

export const CreateVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    VolumeType: VolumeType,
    Name: VolumeName,
    OntapConfiguration: optionalKey(CreateOntapVolumeConfiguration),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    OpenZFSConfiguration: optionalKey(CreateOpenZFSVolumeConfiguration),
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
    Struct({
      BackupId: BackupId,
      ClientRequestToken: optionalKey(ClientRequestToken),
      Name: VolumeName,
      OntapConfiguration: optionalKey(CreateOntapVolumeConfiguration),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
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
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    VolumeId: VolumeId,
    OntapConfiguration: optionalKey(UpdateOntapVolumeConfiguration),
    Name: optionalKey(VolumeName),
    OpenZFSConfiguration: optionalKey(UpdateOpenZFSVolumeConfiguration),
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
  Struct({
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FileSystemId: optionalKey(FileSystemId),
    Lifecycle: optionalKey(VolumeLifecycle),
    Name: optionalKey(VolumeName),
    OntapConfiguration: optionalKey(OntapVolumeConfiguration),
    ResourceARN: optionalKey(ResourceARN),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    VolumeId: optionalKey(VolumeId),
    VolumeType: optionalKey(VolumeType),
    LifecycleTransitionReason: optionalKey(LifecycleTransitionReason),
    AdministrativeActions: optionalKey(
      Schema_Array(
        suspend((): Codec<AdministrativeAction> => AdministrativeAction),
      ).check(isMinLength(0), isMaxLength(50)),
    ),
    OpenZFSConfiguration: optionalKey(OpenZFSVolumeConfiguration),
  }).annotate({ identifier: "Volume" }),
);

export type Volume = {
  readonly CreationTime?: typeof Schema_Number.Type;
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
  Struct({
    Volume: optionalKey(Volume),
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
  Struct({
    Volumes: optionalKey(
      Schema_Array(Volume).check(isMinLength(0), isMaxLength(50)),
    ),
    NextToken: optionalKey(NextToken),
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

export const AdministrativeAction: Codec<AdministrativeAction> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AdministrativeActionType: optionalKey(AdministrativeActionType),
      ProgressPercent: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      RequestTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: optionalKey(Status),
      TargetFileSystemValues: optionalKey(
        suspend((): Codec<FileSystem> => FileSystem),
      ),
      FailureDetails: optionalKey(AdministrativeActionFailureDetails),
      TargetVolumeValues: optionalKey(Volume),
      TargetSnapshotValues: optionalKey(Snapshot),
      TotalTransferBytes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      RemainingTransferBytes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Message: optionalKey(ErrorMessage),
    }).annotate({ identifier: "AdministrativeAction" }),
  );

export type AdministrativeAction = {
  readonly AdministrativeActionType?: AdministrativeActionType;
  readonly ProgressPercent?: typeof Schema_Number.Type;
  readonly RequestTime?: typeof Schema_Number.Type;
  readonly Status?: Status;
  readonly TargetFileSystemValues?: FileSystem;
  readonly FailureDetails?: AdministrativeActionFailureDetails;
  readonly TargetVolumeValues?: Volume;
  readonly TargetSnapshotValues?: Snapshot;
  readonly TotalTransferBytes?: typeof Schema_Number.Type;
  readonly RemainingTransferBytes?: typeof Schema_Number.Type;
  readonly Message?: ErrorMessage;
};

export const CopySnapshotAndUpdateVolumeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VolumeId: optionalKey(VolumeId),
      Lifecycle: optionalKey(VolumeLifecycle),
      AdministrativeActions: optionalKey(
        Schema_Array(AdministrativeAction).check(
          isMinLength(0),
          isMaxLength(50),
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

export const FileSystem: Codec<FileSystem> = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OwnerId: optionalKey(AWSAccountId),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FileSystemId: optionalKey(FileSystemId),
      FileSystemType: optionalKey(FileSystemType),
      Lifecycle: optionalKey(FileSystemLifecycle),
      FailureDetails: optionalKey(FileSystemFailureDetails),
      StorageCapacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      StorageType: optionalKey(StorageType),
      VpcId: optionalKey(VpcId),
      SubnetIds: optionalKey(
        Schema_Array(SubnetId).check(isMinLength(0), isMaxLength(50)),
      ),
      NetworkInterfaceIds: optionalKey(
        Schema_Array(NetworkInterfaceId).check(isMinLength(0), isMaxLength(50)),
      ),
      DNSName: optionalKey(DNSName),
      KmsKeyId: optionalKey(KmsKeyId),
      ResourceARN: optionalKey(ResourceARN),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      WindowsConfiguration: optionalKey(WindowsFileSystemConfiguration),
      LustreConfiguration: optionalKey(LustreFileSystemConfiguration),
      AdministrativeActions: optionalKey(
        Schema_Array(AdministrativeAction).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      OntapConfiguration: optionalKey(OntapFileSystemConfiguration),
      FileSystemTypeVersion: optionalKey(FileSystemTypeVersion),
      OpenZFSConfiguration: optionalKey(OpenZFSFileSystemConfiguration),
      NetworkType: optionalKey(NetworkType),
    }).annotate({ identifier: "FileSystem" }),
);

export type FileSystem = {
  readonly OwnerId?: AWSAccountId;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly FileSystemId?: FileSystemId;
  readonly FileSystemType?: FileSystemType;
  readonly Lifecycle?: FileSystemLifecycle;
  readonly FailureDetails?: FileSystemFailureDetails;
  readonly StorageCapacity?: typeof Schema_Number.Type;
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
  Struct({
    FileSystem: optionalKey(FileSystem),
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
    Struct({
      FileSystems: optionalKey(
        Schema_Array(FileSystem).check(isMinLength(0), isMaxLength(50)),
      ),
      NextToken: optionalKey(NextToken),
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
  Struct({
    BackupId: BackupId,
    Lifecycle: BackupLifecycle,
    FailureDetails: optionalKey(BackupFailureDetails),
    Type: BackupType,
    ProgressPercent: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    KmsKeyId: optionalKey(KmsKeyId),
    ResourceARN: optionalKey(ResourceARN),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1), isMaxLength(50))),
    FileSystem: FileSystem,
    DirectoryInformation: optionalKey(ActiveDirectoryBackupAttributes),
    OwnerId: optionalKey(AWSAccountId),
    SourceBackupId: optionalKey(BackupId),
    SourceBackupRegion: optionalKey(Region),
    ResourceType: optionalKey(ResourceType),
    Volume: optionalKey(Volume),
    SizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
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
  readonly ProgressPercent?: typeof Schema_Number.Type;
  readonly CreationTime: typeof Schema_Number.Type;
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
  readonly SizeInBytes?: typeof Schema_Number.Type;
};

export const CopyBackupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Backup: optionalKey(Backup),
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
  Struct({
    Backups: optionalKey(
      Schema_Array(Backup).check(isMinLength(0), isMaxLength(50)),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeBackupsResponse = {
  readonly Backups?: ReadonlyArray<Backup>;
  readonly NextToken?: NextToken;
};
