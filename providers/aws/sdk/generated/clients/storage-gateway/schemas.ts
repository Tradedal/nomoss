// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w[\\w\\.\\- ]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-\\.;a-z0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(?:\\/(?:[0-9]|[1-2][0-9]|3[0-2]))?$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})(?:\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9]))?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp('^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$', "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z0-9]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z:.-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(:(\\d+))?$|^(?:\\[(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})\\]:\\d+$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})$)$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\\.(?!$)|$)){4}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-7]{4}$", "u")),
);

export const EvictFilesFailingUploadOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotificationId: optionalKey(Schema_String),
    }),
);

export type EvictFilesFailingUploadOutput =
  typeof EvictFilesFailingUploadOutput.Type;

export const ActivationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "ActivationKey" }),
  ),
);

export type ActivationKey = typeof ActivationKey.Type;

export const GatewayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "GatewayName" }),
  ),
);

export type GatewayName = typeof GatewayName.Type;

export const GatewayTimezone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(10).annotate({ identifier: "GatewayTimezone" }),
  ),
);

export type GatewayTimezone = typeof GatewayTimezone.Type;

export const RegionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25).annotate({ identifier: "RegionId" }),
  ),
);

export type RegionId = typeof RegionId.Type;

export const GatewayType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(20).annotate({ identifier: "GatewayType" }),
  ),
);

export type GatewayType = typeof GatewayType.Type;

export const TapeDriveType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(50).annotate({ identifier: "TapeDriveType" }),
  ),
);

export type TapeDriveType = typeof TapeDriveType.Type;

export const MediumChangerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(50).annotate({ identifier: "MediumChangerType" }),
  ),
);

export type MediumChangerType = typeof MediumChangerType.Type;

export const GatewayARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(500).annotate({ identifier: "GatewayARN" }),
  ),
);

export type GatewayARN = typeof GatewayARN.Type;

export const DiskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "DiskId" }),
  ),
);

export type DiskId = typeof DiskId.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(500).annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const TapeARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(500),
    schemaPattern_2.annotate({ identifier: "TapeARN" }),
  ),
);

export type TapeARN = typeof TapeARN.Type;

export const PoolId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "PoolId" }),
  ),
);

export type PoolId = typeof PoolId.Type;

export const DomainUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_3.annotate({ identifier: "DomainUserName" }),
  ),
);

export type DomainUserName = typeof DomainUserName.Type;

export const DomainUserPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "DomainUserPassword" }),
  ),
);

export type DomainUserPassword = typeof DomainUserPassword.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(100).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const FileSystemLocationARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    isMaxCodePoints(512).annotate({ identifier: "FileSystemLocationARN" }),
  ),
);

export type FileSystemLocationARN = typeof FileSystemLocationARN.Type;

export const AuditDestinationARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "AuditDestinationARN" }),
  ),
);

export type AuditDestinationARN = typeof AuditDestinationARN.Type;

export const CacheAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CacheStaleTimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "CacheAttributes" }),
);

export type CacheAttributes = typeof CacheAttributes.Type;

export const FileSystemAssociationARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(500).annotate({ identifier: "FileSystemAssociationARN" }),
  ),
);

export type FileSystemAssociationARN = typeof FileSystemAssociationARN.Type;

export const TargetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_5.annotate({ identifier: "TargetName" }),
  ),
);

export type TargetName = typeof TargetName.Type;

export const VolumeARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(500),
    schemaPattern_6.annotate({ identifier: "VolumeARN" }),
  ),
);

export type VolumeARN = typeof VolumeARN.Type;

export const TargetARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(800).annotate({ identifier: "TargetARN" }),
  ),
);

export type TargetARN = typeof TargetARN.Type;

export const CacheReportARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(500).annotate({ identifier: "CacheReportARN" }),
  ),
);

export type CacheReportARN = typeof CacheReportARN.Type;

export const SnapshotId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "SnapshotId" })),
);

export type SnapshotId = typeof SnapshotId.Type;

export const KMSKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(2048),
    schemaPattern_8.annotate({ identifier: "KMSKey" }),
  ),
);

export type KMSKey = typeof KMSKey.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SseS3"), Literal("SseKms"), Literal("DsseKms")]).annotate({
    identifier: "EncryptionType",
  }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_9.annotate({ identifier: "Role" }),
  ),
);

export type Role = typeof Role.Type;

export const LocationARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(1400).annotate({ identifier: "LocationARN" }),
  ),
);

export type LocationARN = typeof LocationARN.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(50).annotate({ identifier: "StorageClass" }),
  ),
);

export type StorageClass = typeof StorageClass.Type;

export const ObjectACL = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("private"),
    Literal("public-read"),
    Literal("public-read-write"),
    Literal("authenticated-read"),
    Literal("bucket-owner-read"),
    Literal("bucket-owner-full-control"),
    Literal("aws-exec-read"),
  ]).annotate({ identifier: "ObjectACL" }),
);

export type ObjectACL = typeof ObjectACL.Type;

export const Ipv4OrIpv6AddressCIDR = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_10.annotate({ identifier: "Ipv4OrIpv6AddressCIDR" }),
  ),
);

export type Ipv4OrIpv6AddressCIDR = typeof Ipv4OrIpv6AddressCIDR.Type;

export const Squash = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(15).annotate({ identifier: "Squash" }),
  ),
);

export type Squash = typeof Squash.Type;

export const FileShareName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "FileShareName" }),
  ),
);

export type FileShareName = typeof FileShareName.Type;

export const NotificationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(100),
    schemaPattern_11.annotate({ identifier: "NotificationPolicy" }),
  ),
);

export type NotificationPolicy = typeof NotificationPolicy.Type;

export const DNSHostName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_12.annotate({ identifier: "DNSHostName" }),
  ),
);

export type DNSHostName = typeof DNSHostName.Type;

export const FileShareARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(500).annotate({ identifier: "FileShareARN" }),
  ),
);

export type FileShareARN = typeof FileShareARN.Type;

export const UserListUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "UserListUser" }),
  ),
);

export type UserListUser = typeof UserListUser.Type;

export const Authentication = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(15).annotate({ identifier: "Authentication" }),
  ),
);

export type Authentication = typeof Authentication.Type;

export const CaseSensitivity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ClientSpecified"), Literal("CaseSensitive")]).annotate({
    identifier: "CaseSensitivity",
  }),
);

export type CaseSensitivity = typeof CaseSensitivity.Type;

export const SnapshotDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "SnapshotDescription" }),
  ),
);

export type SnapshotDescription = typeof SnapshotDescription.Type;

export const PoolName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "PoolName" }),
  ),
);

export type PoolName = typeof PoolName.Type;

export const TapeStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DEEP_ARCHIVE"), Literal("GLACIER")]).annotate({
    identifier: "TapeStorageClass",
  }),
);

export type TapeStorageClass = typeof TapeStorageClass.Type;

export const RetentionLockType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLIANCE"),
    Literal("GOVERNANCE"),
    Literal("NONE"),
  ]).annotate({ identifier: "RetentionLockType" }),
);

export type RetentionLockType = typeof RetentionLockType.Type;

export const PoolARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(500).annotate({ identifier: "PoolARN" }),
  ),
);

export type PoolARN = typeof PoolARN.Type;

export const TapeBarcode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(16),
    schemaPattern_13.annotate({ identifier: "TapeBarcode" }),
  ),
);

export type TapeBarcode = typeof TapeBarcode.Type;

export const TapeBarcodePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4),
    schemaPattern_14.annotate({ identifier: "TapeBarcodePrefix" }),
  ),
);

export type TapeBarcodePrefix = typeof TapeBarcodePrefix.Type;

export const BandwidthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(25).annotate({ identifier: "BandwidthType" }),
  ),
);

export type BandwidthType = typeof BandwidthType.Type;

export const IqnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_15.annotate({ identifier: "IqnName" }),
  ),
);

export type IqnName = typeof IqnName.Type;

export const AvailabilityMonitorTestStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("COMPLETE"),
      Literal("FAILED"),
      Literal("PENDING"),
    ]).annotate({ identifier: "AvailabilityMonitorTestStatus" }),
);

export type AvailabilityMonitorTestStatus =
  typeof AvailabilityMonitorTestStatus.Type;

export const BandwidthRateLimitInterval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartHourOfDay: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    StartMinuteOfHour: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
    EndHourOfDay: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    EndMinuteOfHour: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
    DaysOfWeek: Schema_Array(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ).check(isMinLength(1), isMaxLength(7)),
    AverageUploadRateLimitInBitsPerSec: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(51200).annotate({
          expected: "a value greater than or equal to 51200",
        }),
      ),
    ),
    AverageDownloadRateLimitInBitsPerSec: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(102400).annotate({
          expected: "a value greater than or equal to 102400",
        }),
      ),
    ),
  }).annotate({ identifier: "BandwidthRateLimitInterval" }),
);

export type BandwidthRateLimitInterval = typeof BandwidthRateLimitInterval.Type;

export const GatewayId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(30).annotate({ identifier: "GatewayId" }),
  ),
);

export type GatewayId = typeof GatewayId.Type;

export const GatewayState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(25).annotate({ identifier: "GatewayState" }),
  ),
);

export type GatewayState = typeof GatewayState.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ipv4Address: optionalKey(Schema_String),
    MacAddress: optionalKey(Schema_String),
    Ipv6Address: optionalKey(Schema_String),
  }).annotate({ identifier: "NetworkInterface", format: "password" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const NextUpdateAvailabilityDate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25).annotate({ identifier: "NextUpdateAvailabilityDate" }),
  ),
);

export type NextUpdateAvailabilityDate = typeof NextUpdateAvailabilityDate.Type;

export const LastSoftwareUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25).annotate({ identifier: "LastSoftwareUpdate" }),
  ),
);

export type LastSoftwareUpdate = typeof LastSoftwareUpdate.Type;

export const CloudWatchLogGroupARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(562).annotate({ identifier: "CloudWatchLogGroupARN" }),
  ),
);

export type CloudWatchLogGroupARN = typeof CloudWatchLogGroupARN.Type;

export const HostEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VMWARE"),
    Literal("HYPER-V"),
    Literal("EC2"),
    Literal("KVM"),
    Literal("OTHER"),
    Literal("SNOWBALL"),
  ]).annotate({ identifier: "HostEnvironment" }),
);

export type HostEnvironment = typeof HostEnvironment.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(8).annotate({ identifier: "EndpointType" }),
  ),
);

export type EndpointType = typeof EndpointType.Type;

export const SoftwareUpdatesEndDate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25).annotate({ identifier: "SoftwareUpdatesEndDate" }),
  ),
);

export type SoftwareUpdatesEndDate = typeof SoftwareUpdatesEndDate.Type;

export const DeprecationDate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25).annotate({ identifier: "DeprecationDate" }),
  ),
);

export type DeprecationDate = typeof DeprecationDate.Type;

export const GatewayCapacity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Small"), Literal("Medium"), Literal("Large")]).annotate({
    identifier: "GatewayCapacity",
  }),
);

export type GatewayCapacity = typeof GatewayCapacity.Type;

export const HostEnvironmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "HostEnvironmentId" }),
  ),
);

export type HostEnvironmentId = typeof HostEnvironmentId.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_16.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const ActiveDirectoryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCESS_DENIED"),
    Literal("DETACHED"),
    Literal("JOINED"),
    Literal("JOINING"),
    Literal("NETWORK_ERROR"),
    Literal("TIMEOUT"),
    Literal("UNKNOWN_ERROR"),
    Literal("INSUFFICIENT_PERMISSIONS"),
  ]).annotate({ identifier: "ActiveDirectoryStatus" }),
);

export type ActiveDirectoryStatus = typeof ActiveDirectoryStatus.Type;

export const SMBSecurityStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ClientSpecified"),
    Literal("MandatorySigning"),
    Literal("MandatoryEncryption"),
    Literal("MandatoryEncryptionNoAes128"),
  ]).annotate({ identifier: "SMBSecurityStrategy" }),
);

export type SMBSecurityStrategy = typeof SMBSecurityStrategy.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const Marker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2000).annotate({ identifier: "Marker" }),
  ),
);

export type Marker = typeof Marker.Type;

export const VTLDeviceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(500).annotate({ identifier: "VTLDeviceARN" }),
  ),
);

export type VTLDeviceARN = typeof VTLDeviceARN.Type;

export const OrganizationalUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "OrganizationalUnit" }),
  ),
);

export type OrganizationalUnit = typeof OrganizationalUnit.Type;

export const Host = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(1024),
    schemaPattern_17.annotate({ identifier: "Host" }),
  ),
);

export type Host = typeof Host.Type;

export const Initiator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "Initiator" }),
  ),
);

export type Initiator = typeof Initiator.Type;

export const NotificationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "NotificationId" }),
  ),
);

export type NotificationId = typeof NotificationId.Type;

export const Folder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "Folder" }),
  ),
);

export type Folder = typeof Folder.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_18.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LocalConsolePassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(6),
    isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "LocalConsolePassword" }),
  ),
);

export type LocalConsolePassword = typeof LocalConsolePassword.Type;

export const SMBGuestPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(6),
    isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "SMBGuestPassword" }),
  ),
);

export type SMBGuestPassword = typeof SMBGuestPassword.Type;

export const ChapSecret = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "ChapSecret" }),
  ),
);

export type ChapSecret = typeof ChapSecret.Type;

export const TargetSoftwareVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(32),
    schemaPattern_19.annotate({ identifier: "TargetSoftwareVersion" }),
  ),
);

export type TargetSoftwareVersion = typeof TargetSoftwareVersion.Type;

export const LdapTransport = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LDAP"), Literal("LDAPS")]).annotate({
    identifier: "LdapTransport",
  }),
);

export type LdapTransport = typeof LdapTransport.Type;

export const LdapsCaCertificateBundle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(32768).annotate({ identifier: "LdapsCaCertificateBundle" }),
  ),
);

export type LdapsCaCertificateBundle = typeof LdapsCaCertificateBundle.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(50).annotate({ identifier: "DeviceType" }),
  ),
);

export type DeviceType = typeof DeviceType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ActivationKeyExpired"),
    Literal("ActivationKeyInvalid"),
    Literal("ActivationKeyNotFound"),
    Literal("GatewayInternalError"),
    Literal("GatewayNotConnected"),
    Literal("GatewayNotFound"),
    Literal("GatewayProxyNetworkConnectionBusy"),
    Literal("AuthenticationFailure"),
    Literal("BandwidthThrottleScheduleNotFound"),
    Literal("Blocked"),
    Literal("CannotExportSnapshot"),
    Literal("ChapCredentialNotFound"),
    Literal("DiskAlreadyAllocated"),
    Literal("DiskDoesNotExist"),
    Literal("DiskSizeGreaterThanVolumeMaxSize"),
    Literal("DiskSizeLessThanVolumeSize"),
    Literal("DiskSizeNotGigAligned"),
    Literal("DuplicateCertificateInfo"),
    Literal("DuplicateSchedule"),
    Literal("EndpointNotFound"),
    Literal("IAMNotSupported"),
    Literal("InitiatorInvalid"),
    Literal("InitiatorNotFound"),
    Literal("InternalError"),
    Literal("InvalidGateway"),
    Literal("InvalidEndpoint"),
    Literal("InvalidParameters"),
    Literal("InvalidSchedule"),
    Literal("LocalStorageLimitExceeded"),
    Literal("LunAlreadyAllocated "),
    Literal("LunInvalid"),
    Literal("JoinDomainInProgress"),
    Literal("LdapsCertificateExpired"),
    Literal("LdapsCertificateInvalid"),
    Literal("LdapsCertificateNotFound"),
    Literal("MaximumContentLengthExceeded"),
    Literal("MaximumTapeCartridgeCountExceeded"),
    Literal("MaximumVolumeCountExceeded"),
    Literal("NetworkConfigurationChanged"),
    Literal("NoDisksAvailable"),
    Literal("NotImplemented"),
    Literal("NotSupported"),
    Literal("OperationAborted"),
    Literal("OutdatedGateway"),
    Literal("ParametersNotImplemented"),
    Literal("RegionInvalid"),
    Literal("RequestTimeout"),
    Literal("ServiceUnavailable"),
    Literal("SnapshotDeleted"),
    Literal("SnapshotIdInvalid"),
    Literal("SnapshotInProgress"),
    Literal("SnapshotNotFound"),
    Literal("SnapshotScheduleNotFound"),
    Literal("StagingAreaFull"),
    Literal("StorageFailure"),
    Literal("TapeCartridgeNotFound"),
    Literal("TargetAlreadyExists"),
    Literal("TargetInvalid"),
    Literal("TargetNotFound"),
    Literal("UnauthorizedOperation"),
    Literal("VolumeAlreadyExists"),
    Literal("VolumeIdInvalid"),
    Literal("VolumeInUse"),
    Literal("VolumeNotFound"),
    Literal("VolumeNotReady"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "errorDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const IPV4Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(15),
    schemaPattern_20.annotate({ identifier: "IPV4Address" }),
  ),
);

export type IPV4Address = typeof IPV4Address.Type;

export const PermissionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4),
    schemaPattern_21.annotate({ identifier: "PermissionMode" }),
  ),
);

export type PermissionMode = typeof PermissionMode.Type;

export const CacheReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("CANCELED"),
    Literal("FAILED"),
    Literal("ERROR"),
  ]).annotate({ identifier: "CacheReportStatus" }),
);

export type CacheReportStatus = typeof CacheReportStatus.Type;

export const CacheReportName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "CacheReportName" }),
  ),
);

export type CacheReportName = typeof CacheReportName.Type;

export const VolumeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(30).annotate({ identifier: "VolumeId" }),
  ),
);

export type VolumeId = typeof VolumeId.Type;

export const VolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(100).annotate({ identifier: "VolumeType" }),
  ),
);

export type VolumeType = typeof VolumeType.Type;

export const VolumeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(50).annotate({ identifier: "VolumeStatus" }),
  ),
);

export type VolumeStatus = typeof VolumeStatus.Type;

export const VolumeAttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(50).annotate({ identifier: "VolumeAttachmentStatus" }),
  ),
);

export type VolumeAttachmentStatus = typeof VolumeAttachmentStatus.Type;

export const FileSystemAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(50).annotate({
        identifier: "FileSystemAssociationStatus",
      }),
    ),
);

export type FileSystemAssociationStatus =
  typeof FileSystemAssociationStatus.Type;

export const FileSystemAssociationStatusDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ErrorCode: optionalKey(Schema_String),
    }).annotate({ identifier: "FileSystemAssociationStatusDetail" }),
  );

export type FileSystemAssociationStatusDetail =
  typeof FileSystemAssociationStatusDetail.Type;

export const AutomaticUpdatePolicy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL_VERSIONS"), Literal("EMERGENCY_VERSIONS_ONLY")]).annotate(
    { identifier: "AutomaticUpdatePolicy" },
  ),
);

export type AutomaticUpdatePolicy = typeof AutomaticUpdatePolicy.Type;

export const FileShareId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(30).annotate({ identifier: "FileShareId" }),
  ),
);

export type FileShareId = typeof FileShareId.Type;

export const FileShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(50).annotate({ identifier: "FileShareStatus" }),
  ),
);

export type FileShareStatus = typeof FileShareStatus.Type;

export const FileShareType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NFS"), Literal("SMB")]).annotate({
    identifier: "FileShareType",
  }),
);

export type FileShareType = typeof FileShareType.Type;

export const FileSystemAssociationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(30).annotate({ identifier: "FileSystemAssociationId" }),
  ),
);

export type FileSystemAssociationId = typeof FileSystemAssociationId.Type;

export const GatewayOperationalState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(25).annotate({ identifier: "GatewayOperationalState" }),
  ),
);

export type GatewayOperationalState = typeof GatewayOperationalState.Type;

export const DiskAllocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(100).annotate({ identifier: "DiskAllocationType" }),
  ),
);

export type DiskAllocationType = typeof DiskAllocationType.Type;

export const DiskAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "DiskAttribute" }),
  ),
);

export type DiskAttribute = typeof DiskAttribute.Type;

export const PoolStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("DELETED")]).annotate({
    identifier: "PoolStatus",
  }),
);

export type PoolStatus = typeof PoolStatus.Type;

export const CacheReportFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("UploadState"), Literal("UploadFailureReason")]).annotate({
    identifier: "CacheReportFilterName",
  }),
);

export type CacheReportFilterName = typeof CacheReportFilterName.Type;

export const CacheReportFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25).annotate({ identifier: "CacheReportFilterValue" }),
  ),
);

export type CacheReportFilterValue = typeof CacheReportFilterValue.Type;

export const SMBLdapsCertificateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "SMBLdapsCertificateName" }),
  ),
);

export type SMBLdapsCertificateName = typeof SMBLdapsCertificateName.Type;

export const ActivateGatewayOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
  }),
);

export type ActivateGatewayOutput = typeof ActivateGatewayOutput.Type;

export const AddCacheOutput = ActivateGatewayOutput;

export type AddCacheOutput = typeof AddCacheOutput.Type;

export const AddUploadBufferOutput = ActivateGatewayOutput;

export type AddUploadBufferOutput = typeof AddUploadBufferOutput.Type;

export const AddWorkingStorageOutput = ActivateGatewayOutput;

export type AddWorkingStorageOutput = typeof AddWorkingStorageOutput.Type;

export const DeleteAutomaticTapeCreationPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayARN: GatewayARN,
    }),
  );

export type DeleteAutomaticTapeCreationPolicyInput =
  typeof DeleteAutomaticTapeCreationPolicyInput.Type;

export const DeleteAutomaticTapeCreationPolicyOutput = ActivateGatewayOutput;

export type DeleteAutomaticTapeCreationPolicyOutput =
  typeof DeleteAutomaticTapeCreationPolicyOutput.Type;

export const DeleteBandwidthRateLimitOutput = ActivateGatewayOutput;

export type DeleteBandwidthRateLimitOutput =
  typeof DeleteBandwidthRateLimitOutput.Type;

export const DeleteGatewayInput = DeleteAutomaticTapeCreationPolicyInput;

export type DeleteGatewayInput = typeof DeleteGatewayInput.Type;

export const DeleteGatewayOutput = ActivateGatewayOutput;

export type DeleteGatewayOutput = typeof DeleteGatewayOutput.Type;

export const DescribeAvailabilityMonitorTestInput =
  DeleteAutomaticTapeCreationPolicyInput;

export type DescribeAvailabilityMonitorTestInput =
  typeof DescribeAvailabilityMonitorTestInput.Type;

export const DescribeBandwidthRateLimitInput =
  DeleteAutomaticTapeCreationPolicyInput;

export type DescribeBandwidthRateLimitInput =
  typeof DescribeBandwidthRateLimitInput.Type;

export const DescribeBandwidthRateLimitOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      AverageUploadRateLimitInBitsPerSec: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(51200).annotate({
            expected: "a value greater than or equal to 51200",
          }),
        ),
      ),
      AverageDownloadRateLimitInBitsPerSec: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(102400).annotate({
            expected: "a value greater than or equal to 102400",
          }),
        ),
      ),
    }),
  );

export type DescribeBandwidthRateLimitOutput =
  typeof DescribeBandwidthRateLimitOutput.Type;

export const DescribeBandwidthRateLimitScheduleInput =
  DeleteAutomaticTapeCreationPolicyInput;

export type DescribeBandwidthRateLimitScheduleInput =
  typeof DescribeBandwidthRateLimitScheduleInput.Type;

export const DescribeCacheInput = DeleteAutomaticTapeCreationPolicyInput;

export type DescribeCacheInput = typeof DescribeCacheInput.Type;

export const DescribeGatewayInformationInput =
  DeleteAutomaticTapeCreationPolicyInput;

export type DescribeGatewayInformationInput =
  typeof DescribeGatewayInformationInput.Type;

export const DescribeMaintenanceStartTimeInput =
  DeleteAutomaticTapeCreationPolicyInput;

export type DescribeMaintenanceStartTimeInput =
  typeof DescribeMaintenanceStartTimeInput.Type;

export const DescribeSMBSettingsInput = DeleteAutomaticTapeCreationPolicyInput;

export type DescribeSMBSettingsInput = typeof DescribeSMBSettingsInput.Type;

export const DescribeUploadBufferInput = DeleteAutomaticTapeCreationPolicyInput;

export type DescribeUploadBufferInput = typeof DescribeUploadBufferInput.Type;

export const DescribeWorkingStorageInput =
  DeleteAutomaticTapeCreationPolicyInput;

export type DescribeWorkingStorageInput =
  typeof DescribeWorkingStorageInput.Type;

export const DisableGatewayInput = DeleteAutomaticTapeCreationPolicyInput;

export type DisableGatewayInput = typeof DisableGatewayInput.Type;

export const DisableGatewayOutput = ActivateGatewayOutput;

export type DisableGatewayOutput = typeof DisableGatewayOutput.Type;

export const ListAutomaticTapeCreationPoliciesInput = ActivateGatewayOutput;

export type ListAutomaticTapeCreationPoliciesInput =
  typeof ListAutomaticTapeCreationPoliciesInput.Type;

export const ListLocalDisksInput = DeleteAutomaticTapeCreationPolicyInput;

export type ListLocalDisksInput = typeof ListLocalDisksInput.Type;

export const ListVolumeRecoveryPointsInput =
  DeleteAutomaticTapeCreationPolicyInput;

export type ListVolumeRecoveryPointsInput =
  typeof ListVolumeRecoveryPointsInput.Type;

export const ResetCacheInput = DeleteAutomaticTapeCreationPolicyInput;

export type ResetCacheInput = typeof ResetCacheInput.Type;

export const ResetCacheOutput = ActivateGatewayOutput;

export type ResetCacheOutput = typeof ResetCacheOutput.Type;

export const SetLocalConsolePasswordOutput = ActivateGatewayOutput;

export type SetLocalConsolePasswordOutput =
  typeof SetLocalConsolePasswordOutput.Type;

export const SetSMBGuestPasswordOutput = ActivateGatewayOutput;

export type SetSMBGuestPasswordOutput = typeof SetSMBGuestPasswordOutput.Type;

export const ShutdownGatewayInput = DeleteAutomaticTapeCreationPolicyInput;

export type ShutdownGatewayInput = typeof ShutdownGatewayInput.Type;

export const ShutdownGatewayOutput = ActivateGatewayOutput;

export type ShutdownGatewayOutput = typeof ShutdownGatewayOutput.Type;

export const StartAvailabilityMonitorTestInput =
  DeleteAutomaticTapeCreationPolicyInput;

export type StartAvailabilityMonitorTestInput =
  typeof StartAvailabilityMonitorTestInput.Type;

export const StartAvailabilityMonitorTestOutput = ActivateGatewayOutput;

export type StartAvailabilityMonitorTestOutput =
  typeof StartAvailabilityMonitorTestOutput.Type;

export const StartGatewayInput = DeleteAutomaticTapeCreationPolicyInput;

export type StartGatewayInput = typeof StartGatewayInput.Type;

export const StartGatewayOutput = ActivateGatewayOutput;

export type StartGatewayOutput = typeof StartGatewayOutput.Type;

export const UpdateAutomaticTapeCreationPolicyOutput = ActivateGatewayOutput;

export type UpdateAutomaticTapeCreationPolicyOutput =
  typeof UpdateAutomaticTapeCreationPolicyOutput.Type;

export const UpdateBandwidthRateLimitInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      AverageUploadRateLimitInBitsPerSec: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(51200).annotate({
            expected: "a value greater than or equal to 51200",
          }),
        ),
      ),
      AverageDownloadRateLimitInBitsPerSec: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(102400).annotate({
            expected: "a value greater than or equal to 102400",
          }),
        ),
      ),
    }),
);

export type UpdateBandwidthRateLimitInput =
  typeof UpdateBandwidthRateLimitInput.Type;

export const UpdateBandwidthRateLimitOutput = ActivateGatewayOutput;

export type UpdateBandwidthRateLimitOutput =
  typeof UpdateBandwidthRateLimitOutput.Type;

export const UpdateBandwidthRateLimitScheduleOutput = ActivateGatewayOutput;

export type UpdateBandwidthRateLimitScheduleOutput =
  typeof UpdateBandwidthRateLimitScheduleOutput.Type;

export const UpdateGatewayInformationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      GatewayName: optionalKey(Schema_String),
    }),
);

export type UpdateGatewayInformationOutput =
  typeof UpdateGatewayInformationOutput.Type;

export const UpdateMaintenanceStartTimeOutput = ActivateGatewayOutput;

export type UpdateMaintenanceStartTimeOutput =
  typeof UpdateMaintenanceStartTimeOutput.Type;

export const UpdateSMBFileShareVisibilityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayARN: GatewayARN,
      FileSharesVisible: Schema_Boolean,
    }),
  );

export type UpdateSMBFileShareVisibilityInput =
  typeof UpdateSMBFileShareVisibilityInput.Type;

export const UpdateSMBFileShareVisibilityOutput = ActivateGatewayOutput;

export type UpdateSMBFileShareVisibilityOutput =
  typeof UpdateSMBFileShareVisibilityOutput.Type;

export const UpdateSMBLdapsSettingsOutput = ActivateGatewayOutput;

export type UpdateSMBLdapsSettingsOutput =
  typeof UpdateSMBLdapsSettingsOutput.Type;

export const UpdateSMBLocalGroupsOutput = ActivateGatewayOutput;

export type UpdateSMBLocalGroupsOutput = typeof UpdateSMBLocalGroupsOutput.Type;

export const UpdateSMBSecurityStrategyOutput = ActivateGatewayOutput;

export type UpdateSMBSecurityStrategyOutput =
  typeof UpdateSMBSecurityStrategyOutput.Type;

export const AddCacheInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    DiskIds: Schema_Array(DiskId),
  }),
);

export type AddCacheInput = typeof AddCacheInput.Type;

export const AddUploadBufferInput = AddCacheInput;

export type AddUploadBufferInput = typeof AddUploadBufferInput.Type;

export const AddWorkingStorageInput = AddCacheInput;

export type AddWorkingStorageInput = typeof AddWorkingStorageInput.Type;

export const DescribeCacheOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
    DiskIds: optionalKey(Schema_Array(DiskId)),
    CacheAllocatedInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    CacheUsedPercentage: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    CacheDirtyPercentage: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    CacheHitPercentage: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    CacheMissPercentage: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }),
);

export type DescribeCacheOutput = typeof DescribeCacheOutput.Type;

export const DescribeUploadBufferOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
    DiskIds: optionalKey(Schema_Array(DiskId)),
    UploadBufferUsedInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    UploadBufferAllocatedInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }),
);

export type DescribeUploadBufferOutput = typeof DescribeUploadBufferOutput.Type;

export const DescribeWorkingStorageOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      DiskIds: optionalKey(Schema_Array(DiskId)),
      WorkingStorageUsedInBytes: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      WorkingStorageAllocatedInBytes: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
    }),
);

export type DescribeWorkingStorageOutput =
  typeof DescribeWorkingStorageOutput.Type;

export const AddTagsToResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
  }),
);

export type AddTagsToResourceOutput = typeof AddTagsToResourceOutput.Type;

export const RemoveTagsFromResourceOutput = AddTagsToResourceOutput;

export type RemoveTagsFromResourceOutput =
  typeof RemoveTagsFromResourceOutput.Type;

export const AssignTapePoolOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARN: optionalKey(TapeARN),
  }),
);

export type AssignTapePoolOutput = typeof AssignTapePoolOutput.Type;

export const CancelArchivalInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    TapeARN: TapeARN,
  }),
);

export type CancelArchivalInput = typeof CancelArchivalInput.Type;

export const CancelArchivalOutput = AssignTapePoolOutput;

export type CancelArchivalOutput = typeof CancelArchivalOutput.Type;

export const CancelRetrievalInput = CancelArchivalInput;

export type CancelRetrievalInput = typeof CancelRetrievalInput.Type;

export const CancelRetrievalOutput = AssignTapePoolOutput;

export type CancelRetrievalOutput = typeof CancelRetrievalOutput.Type;

export const CreateTapeWithBarcodeOutput = AssignTapePoolOutput;

export type CreateTapeWithBarcodeOutput =
  typeof CreateTapeWithBarcodeOutput.Type;

export const CreateTapesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARNs: optionalKey(Schema_Array(TapeARN)),
  }),
);

export type CreateTapesOutput = typeof CreateTapesOutput.Type;

export const DeleteTapeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    TapeARN: TapeARN,
    BypassGovernanceRetention: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteTapeInput = typeof DeleteTapeInput.Type;

export const DeleteTapeOutput = AssignTapePoolOutput;

export type DeleteTapeOutput = typeof DeleteTapeOutput.Type;

export const DeleteTapeArchiveInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARN: TapeARN,
    BypassGovernanceRetention: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteTapeArchiveInput = typeof DeleteTapeArchiveInput.Type;

export const DeleteTapeArchiveOutput = AssignTapePoolOutput;

export type DeleteTapeArchiveOutput = typeof DeleteTapeArchiveOutput.Type;

export const RetrieveTapeArchiveInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARN: TapeARN,
    GatewayARN: GatewayARN,
  }),
);

export type RetrieveTapeArchiveInput = typeof RetrieveTapeArchiveInput.Type;

export const RetrieveTapeArchiveOutput = AssignTapePoolOutput;

export type RetrieveTapeArchiveOutput = typeof RetrieveTapeArchiveOutput.Type;

export const RetrieveTapeRecoveryPointInput = RetrieveTapeArchiveInput;

export type RetrieveTapeRecoveryPointInput =
  typeof RetrieveTapeRecoveryPointInput.Type;

export const RetrieveTapeRecoveryPointOutput = AssignTapePoolOutput;

export type RetrieveTapeRecoveryPointOutput =
  typeof RetrieveTapeRecoveryPointOutput.Type;

export const TapeRecoveryPointInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARN: optionalKey(TapeARN),
    TapeRecoveryPointTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TapeSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TapeStatus: optionalKey(Schema_String),
  }).annotate({ identifier: "TapeRecoveryPointInfo" }),
);

export type TapeRecoveryPointInfo = typeof TapeRecoveryPointInfo.Type;

export const AssignTapePoolInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARN: TapeARN,
    PoolId: PoolId,
    BypassGovernanceRetention: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type AssignTapePoolInput = typeof AssignTapePoolInput.Type;

export const AssociateFileSystemOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemAssociationARN: optionalKey(FileSystemAssociationARN),
  }),
);

export type AssociateFileSystemOutput = typeof AssociateFileSystemOutput.Type;

export const DescribeFileSystemAssociationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileSystemAssociationARNList: Schema_Array(
        FileSystemAssociationARN,
      ).check(isMinLength(1), isMaxLength(10)),
    }),
  );

export type DescribeFileSystemAssociationsInput =
  typeof DescribeFileSystemAssociationsInput.Type;

export const DisassociateFileSystemInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FileSystemAssociationARN: FileSystemAssociationARN,
      ForceDelete: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type DisassociateFileSystemInput =
  typeof DisassociateFileSystemInput.Type;

export const DisassociateFileSystemOutput = AssociateFileSystemOutput;

export type DisassociateFileSystemOutput =
  typeof DisassociateFileSystemOutput.Type;

export const UpdateFileSystemAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileSystemAssociationARN: FileSystemAssociationARN,
      UserName: optionalKey(DomainUserName),
      Password: optionalKey(DomainUserPassword),
      AuditDestinationARN: optionalKey(AuditDestinationARN),
      CacheAttributes: optionalKey(CacheAttributes),
    }),
  );

export type UpdateFileSystemAssociationInput =
  typeof UpdateFileSystemAssociationInput.Type;

export const UpdateFileSystemAssociationOutput = AssociateFileSystemOutput;

export type UpdateFileSystemAssociationOutput =
  typeof UpdateFileSystemAssociationOutput.Type;

export const AttachVolumeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    TargetName: optionalKey(TargetName),
    VolumeARN: VolumeARN,
    NetworkInterfaceId: Schema_String,
    DiskId: optionalKey(DiskId),
  }),
);

export type AttachVolumeInput = typeof AttachVolumeInput.Type;

export const DeleteSnapshotScheduleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VolumeARN: VolumeARN,
    }),
);

export type DeleteSnapshotScheduleInput =
  typeof DeleteSnapshotScheduleInput.Type;

export const DeleteSnapshotScheduleOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VolumeARN: optionalKey(VolumeARN),
    }),
);

export type DeleteSnapshotScheduleOutput =
  typeof DeleteSnapshotScheduleOutput.Type;

export const DeleteVolumeInput = DeleteSnapshotScheduleInput;

export type DeleteVolumeInput = typeof DeleteVolumeInput.Type;

export const DeleteVolumeOutput = DeleteSnapshotScheduleOutput;

export type DeleteVolumeOutput = typeof DeleteVolumeOutput.Type;

export const DescribeCachediSCSIVolumesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VolumeARNs: Schema_Array(VolumeARN),
    }),
);

export type DescribeCachediSCSIVolumesInput =
  typeof DescribeCachediSCSIVolumesInput.Type;

export const DescribeSnapshotScheduleInput = DeleteSnapshotScheduleInput;

export type DescribeSnapshotScheduleInput =
  typeof DescribeSnapshotScheduleInput.Type;

export const DescribeStorediSCSIVolumesInput = DescribeCachediSCSIVolumesInput;

export type DescribeStorediSCSIVolumesInput =
  typeof DescribeStorediSCSIVolumesInput.Type;

export const DetachVolumeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeARN: VolumeARN,
    ForceDetach: optionalKey(Schema_Boolean),
  }),
);

export type DetachVolumeInput = typeof DetachVolumeInput.Type;

export const DetachVolumeOutput = DeleteSnapshotScheduleOutput;

export type DetachVolumeOutput = typeof DetachVolumeOutput.Type;

export const ListVolumeInitiatorsInput = DeleteSnapshotScheduleInput;

export type ListVolumeInitiatorsInput = typeof ListVolumeInitiatorsInput.Type;

export const UpdateSnapshotScheduleOutput = DeleteSnapshotScheduleOutput;

export type UpdateSnapshotScheduleOutput =
  typeof UpdateSnapshotScheduleOutput.Type;

export const VolumeRecoveryPointInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeARN: optionalKey(VolumeARN),
    VolumeSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    VolumeUsageInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    VolumeRecoveryPointTime: optionalKey(Schema_String),
  }).annotate({ identifier: "VolumeRecoveryPointInfo" }),
);

export type VolumeRecoveryPointInfo = typeof VolumeRecoveryPointInfo.Type;

export const AttachVolumeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeARN: optionalKey(VolumeARN),
    TargetARN: optionalKey(TargetARN),
  }),
);

export type AttachVolumeOutput = typeof AttachVolumeOutput.Type;

export const CreateCachediSCSIVolumeOutput = AttachVolumeOutput;

export type CreateCachediSCSIVolumeOutput =
  typeof CreateCachediSCSIVolumeOutput.Type;

export const CreateStorediSCSIVolumeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VolumeARN: optionalKey(VolumeARN),
      VolumeSizeInBytes: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      TargetARN: optionalKey(TargetARN),
    }),
);

export type CreateStorediSCSIVolumeOutput =
  typeof CreateStorediSCSIVolumeOutput.Type;

export const DescribeChapCredentialsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TargetARN: TargetARN,
    }),
);

export type DescribeChapCredentialsInput =
  typeof DescribeChapCredentialsInput.Type;

export const VolumeiSCSIAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetARN: optionalKey(TargetARN),
    NetworkInterfaceId: optionalKey(Schema_String),
    NetworkInterfacePort: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    LunNumber: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ChapEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "VolumeiSCSIAttributes" }),
);

export type VolumeiSCSIAttributes = typeof VolumeiSCSIAttributes.Type;

export const DeviceiSCSIAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetARN: optionalKey(TargetARN),
    NetworkInterfaceId: optionalKey(Schema_String),
    NetworkInterfacePort: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    ChapEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "DeviceiSCSIAttributes" }),
);

export type DeviceiSCSIAttributes = typeof DeviceiSCSIAttributes.Type;

export const CancelCacheReportInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CacheReportARN: CacheReportARN,
  }),
);

export type CancelCacheReportInput = typeof CancelCacheReportInput.Type;

export const CancelCacheReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CacheReportARN: optionalKey(CacheReportARN),
  }),
);

export type CancelCacheReportOutput = typeof CancelCacheReportOutput.Type;

export const DeleteCacheReportInput = CancelCacheReportInput;

export type DeleteCacheReportInput = typeof DeleteCacheReportInput.Type;

export const DeleteCacheReportOutput = CancelCacheReportOutput;

export type DeleteCacheReportOutput = typeof DeleteCacheReportOutput.Type;

export const DescribeCacheReportInput = CancelCacheReportInput;

export type DescribeCacheReportInput = typeof DescribeCacheReportInput.Type;

export const StartCacheReportOutput = CancelCacheReportOutput;

export type StartCacheReportOutput = typeof StartCacheReportOutput.Type;

export const CreateSnapshotOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeARN: optionalKey(VolumeARN),
    SnapshotId: optionalKey(SnapshotId),
  }),
);

export type CreateSnapshotOutput = typeof CreateSnapshotOutput.Type;

export const CreateSnapshotFromVolumeRecoveryPointOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotId: optionalKey(SnapshotId),
      VolumeARN: optionalKey(VolumeARN),
      VolumeRecoveryPointTime: optionalKey(Schema_String),
    }),
  );

export type CreateSnapshotFromVolumeRecoveryPointOutput =
  typeof CreateSnapshotFromVolumeRecoveryPointOutput.Type;

export const CreateNFSFileShareOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARN: optionalKey(FileShareARN),
  }),
);

export type CreateNFSFileShareOutput = typeof CreateNFSFileShareOutput.Type;

export const CreateSMBFileShareOutput = CreateNFSFileShareOutput;

export type CreateSMBFileShareOutput = typeof CreateSMBFileShareOutput.Type;

export const DeleteFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARN: FileShareARN,
    ForceDelete: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteFileShareInput = typeof DeleteFileShareInput.Type;

export const DeleteFileShareOutput = CreateNFSFileShareOutput;

export type DeleteFileShareOutput = typeof DeleteFileShareOutput.Type;

export const DescribeNFSFileSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARNList: Schema_Array(FileShareARN).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }),
);

export type DescribeNFSFileSharesInput = typeof DescribeNFSFileSharesInput.Type;

export const DescribeSMBFileSharesInput = DescribeNFSFileSharesInput;

export type DescribeSMBFileSharesInput = typeof DescribeSMBFileSharesInput.Type;

export const EvictFilesFailingUploadInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FileShareARN: FileShareARN,
      ForceRemove: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type EvictFilesFailingUploadInput =
  typeof EvictFilesFailingUploadInput.Type;

export const NotifyWhenUploadedInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARN: FileShareARN,
  }),
);

export type NotifyWhenUploadedInput = typeof NotifyWhenUploadedInput.Type;

export const UpdateNFSFileShareOutput = CreateNFSFileShareOutput;

export type UpdateNFSFileShareOutput = typeof UpdateNFSFileShareOutput.Type;

export const UpdateSMBFileShareOutput = CreateNFSFileShareOutput;

export type UpdateSMBFileShareOutput = typeof UpdateSMBFileShareOutput.Type;

export const SMBLocalGroups = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayAdmins: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
  }).annotate({ identifier: "SMBLocalGroups" }),
);

export type SMBLocalGroups = typeof SMBLocalGroups.Type;

export const UpdateSMBFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARN: FileShareARN,
    EncryptionType: optionalKey(EncryptionType),
    KMSEncrypted: optionalKey(Schema_Boolean),
    KMSKey: optionalKey(KMSKey),
    DefaultStorageClass: optionalKey(StorageClass),
    ObjectACL: optionalKey(ObjectACL),
    ReadOnly: optionalKey(Schema_Boolean),
    GuessMIMETypeEnabled: optionalKey(Schema_Boolean),
    RequesterPays: optionalKey(Schema_Boolean),
    SMBACLEnabled: optionalKey(Schema_Boolean),
    AccessBasedEnumeration: optionalKey(Schema_Boolean),
    AdminUserList: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
    ValidUserList: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
    InvalidUserList: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
    AuditDestinationARN: optionalKey(AuditDestinationARN),
    CaseSensitivity: optionalKey(CaseSensitivity),
    FileShareName: optionalKey(FileShareName),
    CacheAttributes: optionalKey(CacheAttributes),
    NotificationPolicy: optionalKey(NotificationPolicy),
    OplocksEnabled: optionalKey(Schema_Boolean),
  }),
);

export type UpdateSMBFileShareInput = typeof UpdateSMBFileShareInput.Type;

export const CreateTapePoolOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolARN: optionalKey(PoolARN),
  }),
);

export type CreateTapePoolOutput = typeof CreateTapePoolOutput.Type;

export const DeleteTapePoolInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolARN: PoolARN,
  }),
);

export type DeleteTapePoolInput = typeof DeleteTapePoolInput.Type;

export const DeleteTapePoolOutput = CreateTapePoolOutput;

export type DeleteTapePoolOutput = typeof DeleteTapePoolOutput.Type;

export const TapeArchive = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARN: optionalKey(TapeARN),
    TapeBarcode: optionalKey(TapeBarcode),
    TapeCreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TapeSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    CompletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RetrievedTo: optionalKey(GatewayARN),
    TapeStatus: optionalKey(Schema_String),
    TapeUsedInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    KMSKey: optionalKey(KMSKey),
    PoolId: optionalKey(PoolId),
    Worm: optionalKey(Schema_Boolean.annotate({ default: false })),
    RetentionStartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PoolEntryDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TapeArchive" }),
);

export type TapeArchive = typeof TapeArchive.Type;

export const TapeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARN: optionalKey(TapeARN),
    TapeBarcode: optionalKey(TapeBarcode),
    TapeSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TapeStatus: optionalKey(Schema_String),
    GatewayARN: optionalKey(GatewayARN),
    PoolId: optionalKey(PoolId),
    RetentionStartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PoolEntryDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TapeInfo" }),
);

export type TapeInfo = typeof TapeInfo.Type;

export const AutomaticTapeCreationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeBarcodePrefix: TapeBarcodePrefix,
    PoolId: PoolId,
    TapeSizeInBytes: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    MinimumNumTapes: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    Worm: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AutomaticTapeCreationRule" }),
);

export type AutomaticTapeCreationRule = typeof AutomaticTapeCreationRule.Type;

export const DeleteBandwidthRateLimitInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      BandwidthType: BandwidthType,
    }),
);

export type DeleteBandwidthRateLimitInput =
  typeof DeleteBandwidthRateLimitInput.Type;

export const DeleteChapCredentialsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetARN: TargetARN,
    InitiatorName: IqnName,
  }),
);

export type DeleteChapCredentialsInput = typeof DeleteChapCredentialsInput.Type;

export const DeleteChapCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TargetARN: optionalKey(TargetARN),
      InitiatorName: optionalKey(IqnName),
    }),
);

export type DeleteChapCredentialsOutput =
  typeof DeleteChapCredentialsOutput.Type;

export const UpdateChapCredentialsOutput = DeleteChapCredentialsOutput;

export type UpdateChapCredentialsOutput =
  typeof UpdateChapCredentialsOutput.Type;

export const DescribeAvailabilityMonitorTestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      Status: optionalKey(AvailabilityMonitorTestStatus),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeAvailabilityMonitorTestOutput =
  typeof DescribeAvailabilityMonitorTestOutput.Type;

export const DescribeBandwidthRateLimitScheduleOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      BandwidthRateLimitIntervals: optionalKey(
        Schema_Array(BandwidthRateLimitInterval).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    }),
  );

export type DescribeBandwidthRateLimitScheduleOutput =
  typeof DescribeBandwidthRateLimitScheduleOutput.Type;

export const UpdateBandwidthRateLimitScheduleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayARN: GatewayARN,
      BandwidthRateLimitIntervals: Schema_Array(
        BandwidthRateLimitInterval,
      ).check(isMinLength(0), isMaxLength(20)),
    }),
  );

export type UpdateBandwidthRateLimitScheduleInput =
  typeof UpdateBandwidthRateLimitScheduleInput.Type;

export const UpdateGatewayInformationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      GatewayName: optionalKey(GatewayName),
      GatewayTimezone: optionalKey(GatewayTimezone),
      CloudWatchLogGroupARN: optionalKey(CloudWatchLogGroupARN),
      GatewayCapacity: optionalKey(GatewayCapacity),
    }),
);

export type UpdateGatewayInformationInput =
  typeof UpdateGatewayInformationInput.Type;

export const JoinDomainOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
    ActiveDirectoryStatus: optionalKey(ActiveDirectoryStatus),
  }),
);

export type JoinDomainOutput = typeof JoinDomainOutput.Type;

export const UpdateSMBSecurityStrategyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      SMBSecurityStrategy: SMBSecurityStrategy,
    }),
);

export type UpdateSMBSecurityStrategyInput =
  typeof UpdateSMBSecurityStrategyInput.Type;

export const DescribeTapeArchivesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARNs: optionalKey(Schema_Array(TapeARN)),
    Marker: optionalKey(Marker),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type DescribeTapeArchivesInput = typeof DescribeTapeArchivesInput.Type;

export const DescribeTapeRecoveryPointsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      Marker: optionalKey(Marker),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
);

export type DescribeTapeRecoveryPointsInput =
  typeof DescribeTapeRecoveryPointsInput.Type;

export const DescribeTapesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    TapeARNs: optionalKey(Schema_Array(TapeARN)),
    Marker: optionalKey(Marker),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type DescribeTapesInput = typeof DescribeTapesInput.Type;

export const ListCacheReportsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Marker: optionalKey(Marker),
  }),
);

export type ListCacheReportsInput = typeof ListCacheReportsInput.Type;

export const ListFileSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Marker: optionalKey(Marker),
  }),
);

export type ListFileSharesInput = typeof ListFileSharesInput.Type;

export const ListFileSystemAssociationsInput = ListFileSharesInput;

export type ListFileSystemAssociationsInput =
  typeof ListFileSystemAssociationsInput.Type;

export const ListGatewaysInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Marker: optionalKey(Marker),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListGatewaysInput = typeof ListGatewaysInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
    Marker: optionalKey(Marker),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListTapePoolsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolARNs: optionalKey(Schema_Array(PoolARN)),
    Marker: optionalKey(Marker),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListTapePoolsInput = typeof ListTapePoolsInput.Type;

export const ListTapesInput = DescribeTapeArchivesInput;

export type ListTapesInput = typeof ListTapesInput.Type;

export const ListVolumesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
    Marker: optionalKey(Marker),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListVolumesInput = typeof ListVolumesInput.Type;

export const DescribeVTLDevicesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    VTLDeviceARNs: optionalKey(Schema_Array(VTLDeviceARN)),
    Marker: optionalKey(Marker),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type DescribeVTLDevicesInput = typeof DescribeVTLDevicesInput.Type;

export const UpdateVTLDeviceTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VTLDeviceARN: optionalKey(VTLDeviceARN),
  }),
);

export type UpdateVTLDeviceTypeOutput = typeof UpdateVTLDeviceTypeOutput.Type;

export const Tape = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeARN: optionalKey(TapeARN),
    TapeBarcode: optionalKey(TapeBarcode),
    TapeCreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TapeSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TapeStatus: optionalKey(Schema_String),
    VTLDevice: optionalKey(VTLDeviceARN),
    Progress: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TapeUsedInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    KMSKey: optionalKey(KMSKey),
    PoolId: optionalKey(PoolId),
    Worm: optionalKey(Schema_Boolean.annotate({ default: false })),
    RetentionStartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PoolEntryDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Tape" }),
);

export type Tape = typeof Tape.Type;

export const JoinDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    DomainName: DomainName,
    OrganizationalUnit: optionalKey(OrganizationalUnit),
    DomainControllers: optionalKey(Schema_Array(Host)),
    TimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
    UserName: DomainUserName,
    Password: DomainUserPassword,
  }),
);

export type JoinDomainInput = typeof JoinDomainInput.Type;

export const ListVolumeInitiatorsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Initiators: optionalKey(Schema_Array(Initiator)),
  }),
);

export type ListVolumeInitiatorsOutput = typeof ListVolumeInitiatorsOutput.Type;

export const NotifyWhenUploadedOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARN: optionalKey(FileShareARN),
    NotificationId: optionalKey(NotificationId),
  }),
);

export type NotifyWhenUploadedOutput = typeof NotifyWhenUploadedOutput.Type;

export const RefreshCacheOutput = NotifyWhenUploadedOutput;

export type RefreshCacheOutput = typeof RefreshCacheOutput.Type;

export const RefreshCacheInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARN: FileShareARN,
    FolderList: optionalKey(
      Schema_Array(Folder).check(isMinLength(1), isMaxLength(50)),
    ),
    Recursive: optionalKey(Schema_Boolean),
  }),
);

export type RefreshCacheInput = typeof RefreshCacheInput.Type;

export const RemoveTagsFromResourceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceARN: ResourceARN,
      TagKeys: Schema_Array(TagKey),
    }),
);

export type RemoveTagsFromResourceInput =
  typeof RemoveTagsFromResourceInput.Type;

export const SetLocalConsolePasswordInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      LocalConsolePassword: LocalConsolePassword,
    }),
);

export type SetLocalConsolePasswordInput =
  typeof SetLocalConsolePasswordInput.Type;

export const SetSMBGuestPasswordInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    Password: SMBGuestPassword,
  }),
);

export type SetSMBGuestPasswordInput = typeof SetSMBGuestPasswordInput.Type;

export const UpdateChapCredentialsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetARN: TargetARN,
    SecretToAuthenticateInitiator: ChapSecret,
    InitiatorName: IqnName,
    SecretToAuthenticateTarget: optionalKey(ChapSecret),
  }),
);

export type UpdateChapCredentialsInput = typeof UpdateChapCredentialsInput.Type;

export const ChapInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetARN: optionalKey(TargetARN),
    SecretToAuthenticateInitiator: optionalKey(ChapSecret),
    InitiatorName: optionalKey(IqnName),
    SecretToAuthenticateTarget: optionalKey(ChapSecret),
  }).annotate({ identifier: "ChapInfo" }),
);

export type ChapInfo = typeof ChapInfo.Type;

export const UpdateGatewaySoftwareNowInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      TargetSoftwareVersion: optionalKey(TargetSoftwareVersion),
    }),
);

export type UpdateGatewaySoftwareNowInput =
  typeof UpdateGatewaySoftwareNowInput.Type;

export const UpdateGatewaySoftwareNowOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      TargetSoftwareVersion: optionalKey(TargetSoftwareVersion),
    }),
);

export type UpdateGatewaySoftwareNowOutput =
  typeof UpdateGatewaySoftwareNowOutput.Type;

export const UpdateSMBLdapsSettingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      Transport: LdapTransport,
      LdapsCaCertificateBundle: optionalKey(LdapsCaCertificateBundle),
    }),
);

export type UpdateSMBLdapsSettingsInput =
  typeof UpdateSMBLdapsSettingsInput.Type;

export const UpdateVTLDeviceTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VTLDeviceARN: VTLDeviceARN,
    DeviceType: DeviceType,
  }),
);

export type UpdateVTLDeviceTypeInput = typeof UpdateVTLDeviceTypeInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const StorageGatewayError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: optionalKey(ErrorCode),
    errorDetails: optionalKey(ErrorDetails),
  }).annotate({ identifier: "StorageGatewayError" }),
);

export type StorageGatewayError = typeof StorageGatewayError.Type;

export const EndpointNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IpAddresses: optionalKey(
        Schema_Array(IPV4Address).check(isMinLength(0), isMaxLength(1)),
      ),
    }).annotate({ identifier: "EndpointNetworkConfiguration" }),
);

export type EndpointNetworkConfiguration =
  typeof EndpointNetworkConfiguration.Type;

export const NFSFileShareDefaults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileMode: optionalKey(PermissionMode),
    DirectoryMode: optionalKey(PermissionMode),
    GroupId: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(4294967294).annotate({
          expected: "a value less than or equal to 4294967294",
        }),
      ),
    ),
    OwnerId: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(4294967294).annotate({
          expected: "a value less than or equal to 4294967294",
        }),
      ),
    ),
  }).annotate({ identifier: "NFSFileShareDefaults" }),
);

export type NFSFileShareDefaults = typeof NFSFileShareDefaults.Type;

export const VolumeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeARN: optionalKey(VolumeARN),
    VolumeId: optionalKey(VolumeId),
    GatewayARN: optionalKey(GatewayARN),
    GatewayId: optionalKey(GatewayId),
    VolumeType: optionalKey(VolumeType),
    VolumeSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    VolumeAttachmentStatus: optionalKey(VolumeAttachmentStatus),
  }).annotate({ identifier: "VolumeInfo" }),
);

export type VolumeInfo = typeof VolumeInfo.Type;

export const SoftwareUpdatePreferences = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutomaticUpdatePolicy: optionalKey(AutomaticUpdatePolicy),
  }).annotate({ identifier: "SoftwareUpdatePreferences" }),
);

export type SoftwareUpdatePreferences = typeof SoftwareUpdatePreferences.Type;

export const FileShareInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareType: optionalKey(FileShareType),
    FileShareARN: optionalKey(FileShareARN),
    FileShareId: optionalKey(FileShareId),
    FileShareStatus: optionalKey(FileShareStatus),
    GatewayARN: optionalKey(GatewayARN),
  }).annotate({ identifier: "FileShareInfo" }),
);

export type FileShareInfo = typeof FileShareInfo.Type;

export const FileSystemAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FileSystemAssociationId: optionalKey(FileSystemAssociationId),
      FileSystemAssociationARN: optionalKey(FileSystemAssociationARN),
      FileSystemAssociationStatus: optionalKey(FileSystemAssociationStatus),
      GatewayARN: optionalKey(GatewayARN),
    }).annotate({ identifier: "FileSystemAssociationSummary" }),
);

export type FileSystemAssociationSummary =
  typeof FileSystemAssociationSummary.Type;

export const GatewayInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayId: optionalKey(GatewayId),
    GatewayARN: optionalKey(GatewayARN),
    GatewayType: optionalKey(GatewayType),
    GatewayOperationalState: optionalKey(GatewayOperationalState),
    GatewayName: optionalKey(Schema_String),
    Ec2InstanceId: optionalKey(Schema_String),
    Ec2InstanceRegion: optionalKey(Schema_String),
    HostEnvironment: optionalKey(HostEnvironment),
    HostEnvironmentId: optionalKey(HostEnvironmentId),
    DeprecationDate: optionalKey(DeprecationDate),
    SoftwareVersion: optionalKey(Schema_String),
  }).annotate({ identifier: "GatewayInfo" }),
);

export type GatewayInfo = typeof GatewayInfo.Type;

export const Disk = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DiskId: optionalKey(DiskId),
    DiskPath: optionalKey(Schema_String),
    DiskNode: optionalKey(Schema_String),
    DiskStatus: optionalKey(Schema_String),
    DiskSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    DiskAllocationType: optionalKey(DiskAllocationType),
    DiskAllocationResource: optionalKey(Schema_String),
    DiskAttributeList: optionalKey(
      Schema_Array(DiskAttribute).check(isMinLength(0), isMaxLength(10)),
    ),
  }).annotate({ identifier: "Disk" }),
);

export type Disk = typeof Disk.Type;

export const PoolInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolARN: optionalKey(PoolARN),
    PoolName: optionalKey(PoolName),
    StorageClass: optionalKey(TapeStorageClass),
    RetentionLockType: optionalKey(RetentionLockType),
    RetentionLockTimeInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
    ),
    PoolStatus: optionalKey(PoolStatus),
  }).annotate({ identifier: "PoolInfo" }),
);

export type PoolInfo = typeof PoolInfo.Type;

export const CacheReportFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: CacheReportFilterName,
    Values: Schema_Array(CacheReportFilterValue),
  }).annotate({ identifier: "CacheReportFilter" }),
);

export type CacheReportFilter = typeof CacheReportFilter.Type;

export const SMBLdapsCertificateInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CommonName: optionalKey(SMBLdapsCertificateName),
    Issuer: optionalKey(SMBLdapsCertificateName),
    ExpiresAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImportedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SMBLdapsCertificateInfo" }),
);

export type SMBLdapsCertificateInfo = typeof SMBLdapsCertificateInfo.Type;

export const DescribeTapeRecoveryPointsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      TapeRecoveryPointInfos: optionalKey(Schema_Array(TapeRecoveryPointInfo)),
      Marker: optionalKey(Marker),
    }),
  );

export type DescribeTapeRecoveryPointsOutput =
  typeof DescribeTapeRecoveryPointsOutput.Type;

export const ListVolumeRecoveryPointsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      VolumeRecoveryPointInfos: optionalKey(
        Schema_Array(VolumeRecoveryPointInfo),
      ),
    }),
);

export type ListVolumeRecoveryPointsOutput =
  typeof ListVolumeRecoveryPointsOutput.Type;

export const CachediSCSIVolume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeARN: optionalKey(VolumeARN),
    VolumeId: optionalKey(VolumeId),
    VolumeType: optionalKey(VolumeType),
    VolumeStatus: optionalKey(VolumeStatus),
    VolumeAttachmentStatus: optionalKey(VolumeAttachmentStatus),
    VolumeSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    VolumeProgress: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SourceSnapshotId: optionalKey(SnapshotId),
    VolumeiSCSIAttributes: optionalKey(VolumeiSCSIAttributes),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    VolumeUsedInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    KMSKey: optionalKey(KMSKey),
    TargetName: optionalKey(TargetName),
  }).annotate({ identifier: "CachediSCSIVolume" }),
);

export type CachediSCSIVolume = typeof CachediSCSIVolume.Type;

export const StorediSCSIVolume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeARN: optionalKey(VolumeARN),
    VolumeId: optionalKey(VolumeId),
    VolumeType: optionalKey(VolumeType),
    VolumeStatus: optionalKey(VolumeStatus),
    VolumeAttachmentStatus: optionalKey(VolumeAttachmentStatus),
    VolumeSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    VolumeProgress: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    VolumeDiskId: optionalKey(DiskId),
    SourceSnapshotId: optionalKey(SnapshotId),
    PreservedExistingData: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    VolumeiSCSIAttributes: optionalKey(VolumeiSCSIAttributes),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    VolumeUsedInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    KMSKey: optionalKey(KMSKey),
    TargetName: optionalKey(TargetName),
  }).annotate({ identifier: "StorediSCSIVolume" }),
);

export type StorediSCSIVolume = typeof StorediSCSIVolume.Type;

export const VTLDevice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VTLDeviceARN: optionalKey(VTLDeviceARN),
    VTLDeviceType: optionalKey(Schema_String),
    VTLDeviceVendor: optionalKey(Schema_String),
    VTLDeviceProductIdentifier: optionalKey(Schema_String),
    DeviceiSCSIAttributes: optionalKey(DeviceiSCSIAttributes),
  }).annotate({ identifier: "VTLDevice" }),
);

export type VTLDevice = typeof VTLDevice.Type;

export const UpdateSMBLocalGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    SMBLocalGroups: SMBLocalGroups,
  }),
);

export type UpdateSMBLocalGroupsInput = typeof UpdateSMBLocalGroupsInput.Type;

export const DescribeTapeArchivesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeArchives: optionalKey(Schema_Array(TapeArchive)),
    Marker: optionalKey(Marker),
  }),
);

export type DescribeTapeArchivesOutput = typeof DescribeTapeArchivesOutput.Type;

export const ListTapesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TapeInfos: optionalKey(Schema_Array(TapeInfo)),
    Marker: optionalKey(Marker),
  }),
);

export type ListTapesOutput = typeof ListTapesOutput.Type;

export const UpdateAutomaticTapeCreationPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomaticTapeCreationRules: Schema_Array(AutomaticTapeCreationRule).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      GatewayARN: GatewayARN,
    }),
  );

export type UpdateAutomaticTapeCreationPolicyInput =
  typeof UpdateAutomaticTapeCreationPolicyInput.Type;

export const AutomaticTapeCreationPolicyInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutomaticTapeCreationRules: optionalKey(
        Schema_Array(AutomaticTapeCreationRule).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      GatewayARN: optionalKey(GatewayARN),
    }).annotate({ identifier: "AutomaticTapeCreationPolicyInfo" }),
);

export type AutomaticTapeCreationPolicyInfo =
  typeof AutomaticTapeCreationPolicyInfo.Type;

export const DescribeTapesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tapes: optionalKey(Schema_Array(Tape)),
    Marker: optionalKey(Marker),
  }),
);

export type DescribeTapesOutput = typeof DescribeTapesOutput.Type;

export const DescribeChapCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChapCredentials: optionalKey(Schema_Array(ChapInfo)),
    }),
);

export type DescribeChapCredentialsOutput =
  typeof DescribeChapCredentialsOutput.Type;

export const ActivateGatewayInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActivationKey: ActivationKey,
    GatewayName: GatewayName,
    GatewayTimezone: GatewayTimezone,
    GatewayRegion: RegionId,
    GatewayType: optionalKey(GatewayType),
    TapeDriveType: optionalKey(TapeDriveType),
    MediumChangerType: optionalKey(MediumChangerType),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type ActivateGatewayInput = typeof ActivateGatewayInput.Type;

export const AddTagsToResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
    Tags: Schema_Array(Tag),
  }),
);

export type AddTagsToResourceInput = typeof AddTagsToResourceInput.Type;

export const CreateCachediSCSIVolumeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      VolumeSizeInBytes: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(isInt()),
      SnapshotId: optionalKey(SnapshotId),
      TargetName: TargetName,
      SourceVolumeARN: optionalKey(VolumeARN),
      NetworkInterfaceId: Schema_String,
      ClientToken: ClientToken,
      KMSEncrypted: optionalKey(Schema_Boolean),
      KMSKey: optionalKey(KMSKey),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateCachediSCSIVolumeInput =
  typeof CreateCachediSCSIVolumeInput.Type;

export const CreateSMBFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: ClientToken,
    GatewayARN: GatewayARN,
    EncryptionType: optionalKey(EncryptionType),
    KMSEncrypted: optionalKey(Schema_Boolean),
    KMSKey: optionalKey(KMSKey),
    Role: Role,
    LocationARN: LocationARN,
    DefaultStorageClass: optionalKey(StorageClass),
    ObjectACL: optionalKey(ObjectACL),
    ReadOnly: optionalKey(Schema_Boolean),
    GuessMIMETypeEnabled: optionalKey(Schema_Boolean),
    RequesterPays: optionalKey(Schema_Boolean),
    SMBACLEnabled: optionalKey(Schema_Boolean),
    AccessBasedEnumeration: optionalKey(Schema_Boolean),
    AdminUserList: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
    ValidUserList: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
    InvalidUserList: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
    AuditDestinationARN: optionalKey(AuditDestinationARN),
    Authentication: optionalKey(Authentication),
    CaseSensitivity: optionalKey(CaseSensitivity),
    Tags: optionalKey(Schema_Array(Tag)),
    FileShareName: optionalKey(FileShareName),
    CacheAttributes: optionalKey(CacheAttributes),
    NotificationPolicy: optionalKey(NotificationPolicy),
    VPCEndpointDNSName: optionalKey(DNSHostName),
    BucketRegion: optionalKey(RegionId),
    OplocksEnabled: optionalKey(Schema_Boolean),
  }),
);

export type CreateSMBFileShareInput = typeof CreateSMBFileShareInput.Type;

export const CreateSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeARN: VolumeARN,
    SnapshotDescription: SnapshotDescription,
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateSnapshotInput = typeof CreateSnapshotInput.Type;

export const CreateSnapshotFromVolumeRecoveryPointInput = CreateSnapshotInput;

export type CreateSnapshotFromVolumeRecoveryPointInput =
  typeof CreateSnapshotFromVolumeRecoveryPointInput.Type;

export const CreateStorediSCSIVolumeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      DiskId: DiskId,
      SnapshotId: optionalKey(SnapshotId),
      PreserveExistingData: Schema_Boolean.annotate({ default: false }),
      TargetName: TargetName,
      NetworkInterfaceId: Schema_String,
      KMSEncrypted: optionalKey(Schema_Boolean),
      KMSKey: optionalKey(KMSKey),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateStorediSCSIVolumeInput =
  typeof CreateStorediSCSIVolumeInput.Type;

export const CreateTapePoolInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolName: PoolName,
    StorageClass: TapeStorageClass,
    RetentionLockType: optionalKey(RetentionLockType),
    RetentionLockTimeInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
    ),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateTapePoolInput = typeof CreateTapePoolInput.Type;

export const CreateTapeWithBarcodeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    TapeSizeInBytes: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    TapeBarcode: TapeBarcode,
    KMSEncrypted: optionalKey(Schema_Boolean),
    KMSKey: optionalKey(KMSKey),
    PoolId: optionalKey(PoolId),
    Worm: optionalKey(Schema_Boolean.annotate({ default: false })),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateTapeWithBarcodeInput = typeof CreateTapeWithBarcodeInput.Type;

export const CreateTapesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: GatewayARN,
    TapeSizeInBytes: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ClientToken: ClientToken,
    NumTapesToCreate: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    TapeBarcodePrefix: TapeBarcodePrefix,
    KMSEncrypted: optionalKey(Schema_Boolean),
    KMSKey: optionalKey(KMSKey),
    PoolId: optionalKey(PoolId),
    Worm: optionalKey(Schema_Boolean.annotate({ default: false })),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateTapesInput = typeof CreateTapesInput.Type;

export const DescribeGatewayInformationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      GatewayId: optionalKey(GatewayId),
      GatewayName: optionalKey(Schema_String),
      GatewayTimezone: optionalKey(GatewayTimezone),
      GatewayState: optionalKey(GatewayState),
      GatewayNetworkInterfaces: optionalKey(Schema_Array(NetworkInterface)),
      GatewayType: optionalKey(GatewayType),
      NextUpdateAvailabilityDate: optionalKey(NextUpdateAvailabilityDate),
      LastSoftwareUpdate: optionalKey(LastSoftwareUpdate),
      Ec2InstanceId: optionalKey(Schema_String),
      Ec2InstanceRegion: optionalKey(Schema_String),
      Tags: optionalKey(Schema_Array(Tag)),
      VPCEndpoint: optionalKey(Schema_String),
      CloudWatchLogGroupARN: optionalKey(CloudWatchLogGroupARN),
      HostEnvironment: optionalKey(HostEnvironment),
      EndpointType: optionalKey(EndpointType),
      SoftwareUpdatesEndDate: optionalKey(SoftwareUpdatesEndDate),
      DeprecationDate: optionalKey(DeprecationDate),
      GatewayCapacity: optionalKey(GatewayCapacity),
      SupportedGatewayCapacities: optionalKey(Schema_Array(GatewayCapacity)),
      HostEnvironmentId: optionalKey(HostEnvironmentId),
      SoftwareVersion: optionalKey(Schema_String),
    }),
  );

export type DescribeGatewayInformationOutput =
  typeof DescribeGatewayInformationOutput.Type;

export const DescribeSnapshotScheduleOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VolumeARN: optionalKey(VolumeARN),
      StartAt: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      RecurrenceInHours: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      Description: optionalKey(Description),
      Timezone: optionalKey(GatewayTimezone),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type DescribeSnapshotScheduleOutput =
  typeof DescribeSnapshotScheduleOutput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceARN),
    Marker: optionalKey(Marker),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const UpdateSnapshotScheduleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VolumeARN: VolumeARN,
      StartAt: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
      RecurrenceInHours: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
      Description: optionalKey(Description),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type UpdateSnapshotScheduleInput =
  typeof UpdateSnapshotScheduleInput.Type;

export const SMBFileShareInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARN: optionalKey(FileShareARN),
    FileShareId: optionalKey(FileShareId),
    FileShareStatus: optionalKey(FileShareStatus),
    GatewayARN: optionalKey(GatewayARN),
    EncryptionType: optionalKey(EncryptionType),
    KMSEncrypted: optionalKey(Schema_Boolean.annotate({ default: false })),
    KMSKey: optionalKey(KMSKey),
    Path: optionalKey(Schema_String),
    Role: optionalKey(Role),
    LocationARN: optionalKey(LocationARN),
    DefaultStorageClass: optionalKey(StorageClass),
    ObjectACL: optionalKey(ObjectACL),
    ReadOnly: optionalKey(Schema_Boolean),
    GuessMIMETypeEnabled: optionalKey(Schema_Boolean),
    RequesterPays: optionalKey(Schema_Boolean),
    SMBACLEnabled: optionalKey(Schema_Boolean),
    AccessBasedEnumeration: optionalKey(Schema_Boolean),
    AdminUserList: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
    ValidUserList: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
    InvalidUserList: optionalKey(
      Schema_Array(UserListUser).check(isMinLength(0), isMaxLength(100)),
    ),
    AuditDestinationARN: optionalKey(AuditDestinationARN),
    Authentication: optionalKey(Authentication),
    CaseSensitivity: optionalKey(CaseSensitivity),
    Tags: optionalKey(Schema_Array(Tag)),
    FileShareName: optionalKey(FileShareName),
    CacheAttributes: optionalKey(CacheAttributes),
    NotificationPolicy: optionalKey(NotificationPolicy),
    VPCEndpointDNSName: optionalKey(DNSHostName),
    BucketRegion: optionalKey(RegionId),
    OplocksEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SMBFileShareInfo" }),
);

export type SMBFileShareInfo = typeof SMBFileShareInfo.Type;

export const InvalidGatewayRequestException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
      error: optionalKey(StorageGatewayError),
    }),
);

export type InvalidGatewayRequestException =
  typeof InvalidGatewayRequestException.Type;

export const InternalServerError = InvalidGatewayRequestException;

export type InternalServerError = typeof InternalServerError.Type;

export const ServiceUnavailableError = InvalidGatewayRequestException;

export type ServiceUnavailableError = typeof ServiceUnavailableError.Type;

export const AssociateFileSystemInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: DomainUserName,
    Password: DomainUserPassword,
    ClientToken: ClientToken,
    GatewayARN: GatewayARN,
    LocationARN: FileSystemLocationARN,
    Tags: optionalKey(Schema_Array(Tag)),
    AuditDestinationARN: optionalKey(AuditDestinationARN),
    CacheAttributes: optionalKey(CacheAttributes),
    EndpointNetworkConfiguration: optionalKey(EndpointNetworkConfiguration),
  }),
);

export type AssociateFileSystemInput = typeof AssociateFileSystemInput.Type;

export const FileSystemAssociationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemAssociationARN: optionalKey(FileSystemAssociationARN),
    LocationARN: optionalKey(FileSystemLocationARN),
    FileSystemAssociationStatus: optionalKey(FileSystemAssociationStatus),
    AuditDestinationARN: optionalKey(AuditDestinationARN),
    GatewayARN: optionalKey(GatewayARN),
    Tags: optionalKey(Schema_Array(Tag)),
    CacheAttributes: optionalKey(CacheAttributes),
    EndpointNetworkConfiguration: optionalKey(EndpointNetworkConfiguration),
    FileSystemAssociationStatusDetails: optionalKey(
      Schema_Array(FileSystemAssociationStatusDetail),
    ),
  }).annotate({ identifier: "FileSystemAssociationInfo" }),
);

export type FileSystemAssociationInfo = typeof FileSystemAssociationInfo.Type;

export const CreateNFSFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: ClientToken,
    NFSFileShareDefaults: optionalKey(NFSFileShareDefaults),
    GatewayARN: GatewayARN,
    EncryptionType: optionalKey(EncryptionType),
    KMSEncrypted: optionalKey(Schema_Boolean),
    KMSKey: optionalKey(KMSKey),
    Role: Role,
    LocationARN: LocationARN,
    DefaultStorageClass: optionalKey(StorageClass),
    ObjectACL: optionalKey(ObjectACL),
    ClientList: optionalKey(
      Schema_Array(Ipv4OrIpv6AddressCIDR).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    Squash: optionalKey(Squash),
    ReadOnly: optionalKey(Schema_Boolean),
    GuessMIMETypeEnabled: optionalKey(Schema_Boolean),
    RequesterPays: optionalKey(Schema_Boolean),
    Tags: optionalKey(Schema_Array(Tag)),
    FileShareName: optionalKey(FileShareName),
    CacheAttributes: optionalKey(CacheAttributes),
    NotificationPolicy: optionalKey(NotificationPolicy),
    VPCEndpointDNSName: optionalKey(DNSHostName),
    BucketRegion: optionalKey(RegionId),
    AuditDestinationARN: optionalKey(AuditDestinationARN),
  }),
);

export type CreateNFSFileShareInput = typeof CreateNFSFileShareInput.Type;

export const UpdateNFSFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARN: FileShareARN,
    EncryptionType: optionalKey(EncryptionType),
    KMSEncrypted: optionalKey(Schema_Boolean),
    KMSKey: optionalKey(KMSKey),
    NFSFileShareDefaults: optionalKey(NFSFileShareDefaults),
    DefaultStorageClass: optionalKey(StorageClass),
    ObjectACL: optionalKey(ObjectACL),
    ClientList: optionalKey(
      Schema_Array(Ipv4OrIpv6AddressCIDR).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    Squash: optionalKey(Squash),
    ReadOnly: optionalKey(Schema_Boolean),
    GuessMIMETypeEnabled: optionalKey(Schema_Boolean),
    RequesterPays: optionalKey(Schema_Boolean),
    FileShareName: optionalKey(FileShareName),
    CacheAttributes: optionalKey(CacheAttributes),
    NotificationPolicy: optionalKey(NotificationPolicy),
    AuditDestinationARN: optionalKey(AuditDestinationARN),
  }),
);

export type UpdateNFSFileShareInput = typeof UpdateNFSFileShareInput.Type;

export const NFSFileShareInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NFSFileShareDefaults: optionalKey(NFSFileShareDefaults),
    FileShareARN: optionalKey(FileShareARN),
    FileShareId: optionalKey(FileShareId),
    FileShareStatus: optionalKey(FileShareStatus),
    GatewayARN: optionalKey(GatewayARN),
    EncryptionType: optionalKey(EncryptionType),
    KMSEncrypted: optionalKey(Schema_Boolean.annotate({ default: false })),
    KMSKey: optionalKey(KMSKey),
    Path: optionalKey(Schema_String),
    Role: optionalKey(Role),
    LocationARN: optionalKey(LocationARN),
    DefaultStorageClass: optionalKey(StorageClass),
    ObjectACL: optionalKey(ObjectACL),
    ClientList: optionalKey(
      Schema_Array(Ipv4OrIpv6AddressCIDR).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    Squash: optionalKey(Squash),
    ReadOnly: optionalKey(Schema_Boolean),
    GuessMIMETypeEnabled: optionalKey(Schema_Boolean),
    RequesterPays: optionalKey(Schema_Boolean),
    Tags: optionalKey(Schema_Array(Tag)),
    FileShareName: optionalKey(FileShareName),
    CacheAttributes: optionalKey(CacheAttributes),
    NotificationPolicy: optionalKey(NotificationPolicy),
    VPCEndpointDNSName: optionalKey(DNSHostName),
    BucketRegion: optionalKey(RegionId),
    AuditDestinationARN: optionalKey(AuditDestinationARN),
  }).annotate({ identifier: "NFSFileShareInfo" }),
);

export type NFSFileShareInfo = typeof NFSFileShareInfo.Type;

export const ListVolumesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
    Marker: optionalKey(Marker),
    VolumeInfos: optionalKey(Schema_Array(VolumeInfo)),
  }),
);

export type ListVolumesOutput = typeof ListVolumesOutput.Type;

export const DescribeMaintenanceStartTimeOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayARN: optionalKey(GatewayARN),
      HourOfDay: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      MinuteOfHour: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
      DayOfWeek: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      DayOfMonth: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(28).annotate({
            expected: "a value less than or equal to 28",
          }),
        ),
      ),
      Timezone: optionalKey(GatewayTimezone),
      SoftwareUpdatePreferences: optionalKey(SoftwareUpdatePreferences),
    }),
  );

export type DescribeMaintenanceStartTimeOutput =
  typeof DescribeMaintenanceStartTimeOutput.Type;

export const UpdateMaintenanceStartTimeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayARN: GatewayARN,
      HourOfDay: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      MinuteOfHour: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
      DayOfWeek: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      DayOfMonth: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(28).annotate({
            expected: "a value less than or equal to 28",
          }),
        ),
      ),
      SoftwareUpdatePreferences: optionalKey(SoftwareUpdatePreferences),
    }),
);

export type UpdateMaintenanceStartTimeInput =
  typeof UpdateMaintenanceStartTimeInput.Type;

export const ListFileSharesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Marker: optionalKey(Marker),
    NextMarker: optionalKey(Marker),
    FileShareInfoList: optionalKey(Schema_Array(FileShareInfo)),
  }),
);

export type ListFileSharesOutput = typeof ListFileSharesOutput.Type;

export const ListFileSystemAssociationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Marker: optionalKey(Marker),
      NextMarker: optionalKey(Marker),
      FileSystemAssociationSummaryList: optionalKey(
        Schema_Array(FileSystemAssociationSummary),
      ),
    }),
  );

export type ListFileSystemAssociationsOutput =
  typeof ListFileSystemAssociationsOutput.Type;

export const ListGatewaysOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Gateways: optionalKey(Schema_Array(GatewayInfo)),
    Marker: optionalKey(Marker),
  }),
);

export type ListGatewaysOutput = typeof ListGatewaysOutput.Type;

export const ListLocalDisksOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
    Disks: optionalKey(Schema_Array(Disk)),
  }),
);

export type ListLocalDisksOutput = typeof ListLocalDisksOutput.Type;

export const ListTapePoolsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolInfos: optionalKey(Schema_Array(PoolInfo)),
    Marker: optionalKey(Marker),
  }),
);

export type ListTapePoolsOutput = typeof ListTapePoolsOutput.Type;

export const StartCacheReportInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileShareARN: FileShareARN,
    Role: Role,
    LocationARN: LocationARN,
    BucketRegion: RegionId,
    VPCEndpointDNSName: optionalKey(DNSHostName),
    InclusionFilters: optionalKey(Schema_Array(CacheReportFilter)),
    ExclusionFilters: optionalKey(Schema_Array(CacheReportFilter)),
    ClientToken: ClientToken,
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type StartCacheReportInput = typeof StartCacheReportInput.Type;

export const CacheReportInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CacheReportARN: optionalKey(CacheReportARN),
    CacheReportStatus: optionalKey(CacheReportStatus),
    ReportCompletionPercent: optionalKey(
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
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Role: optionalKey(Role),
    FileShareARN: optionalKey(FileShareARN),
    LocationARN: optionalKey(LocationARN),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InclusionFilters: optionalKey(Schema_Array(CacheReportFilter)),
    ExclusionFilters: optionalKey(Schema_Array(CacheReportFilter)),
    ReportName: optionalKey(CacheReportName),
    Tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "CacheReportInfo" }),
);

export type CacheReportInfo = typeof CacheReportInfo.Type;

export const SMBLdapsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Transport: optionalKey(LdapTransport),
    Certificates: optionalKey(
      Schema_Array(SMBLdapsCertificateInfo).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "SMBLdapsSettings" }),
);

export type SMBLdapsSettings = typeof SMBLdapsSettings.Type;

export const DescribeCachediSCSIVolumesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CachediSCSIVolumes: optionalKey(Schema_Array(CachediSCSIVolume)),
    }),
  );

export type DescribeCachediSCSIVolumesOutput =
  typeof DescribeCachediSCSIVolumesOutput.Type;

export const DescribeStorediSCSIVolumesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorediSCSIVolumes: optionalKey(Schema_Array(StorediSCSIVolume)),
    }),
  );

export type DescribeStorediSCSIVolumesOutput =
  typeof DescribeStorediSCSIVolumesOutput.Type;

export const DescribeVTLDevicesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
    VTLDevices: optionalKey(Schema_Array(VTLDevice)),
    Marker: optionalKey(Marker),
  }),
);

export type DescribeVTLDevicesOutput = typeof DescribeVTLDevicesOutput.Type;

export const ListAutomaticTapeCreationPoliciesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomaticTapeCreationPolicyInfos: optionalKey(
        Schema_Array(AutomaticTapeCreationPolicyInfo),
      ),
    }),
  );

export type ListAutomaticTapeCreationPoliciesOutput =
  typeof ListAutomaticTapeCreationPoliciesOutput.Type;

export const DescribeSMBFileSharesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SMBFileShareInfoList: optionalKey(Schema_Array(SMBFileShareInfo)),
    }),
);

export type DescribeSMBFileSharesOutput =
  typeof DescribeSMBFileSharesOutput.Type;

export const DescribeFileSystemAssociationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileSystemAssociationInfoList: optionalKey(
        Schema_Array(FileSystemAssociationInfo),
      ),
    }),
  );

export type DescribeFileSystemAssociationsOutput =
  typeof DescribeFileSystemAssociationsOutput.Type;

export const DescribeNFSFileSharesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NFSFileShareInfoList: optionalKey(Schema_Array(NFSFileShareInfo)),
    }),
);

export type DescribeNFSFileSharesOutput =
  typeof DescribeNFSFileSharesOutput.Type;

export const DescribeCacheReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CacheReportInfo: optionalKey(CacheReportInfo),
  }),
);

export type DescribeCacheReportOutput = typeof DescribeCacheReportOutput.Type;

export const ListCacheReportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CacheReportList: optionalKey(Schema_Array(CacheReportInfo)),
    Marker: optionalKey(Marker),
  }),
);

export type ListCacheReportsOutput = typeof ListCacheReportsOutput.Type;

export const DescribeSMBSettingsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayARN: optionalKey(GatewayARN),
    DomainName: optionalKey(DomainName),
    ActiveDirectoryStatus: optionalKey(ActiveDirectoryStatus),
    SMBGuestPasswordSet: optionalKey(Schema_Boolean),
    SMBSecurityStrategy: optionalKey(SMBSecurityStrategy),
    FileSharesVisible: optionalKey(Schema_Boolean),
    SMBLocalGroups: optionalKey(SMBLocalGroups),
    SMBLdapsSettings: optionalKey(SMBLdapsSettings),
  }),
);

export type DescribeSMBSettingsOutput = typeof DescribeSMBSettingsOutput.Type;
