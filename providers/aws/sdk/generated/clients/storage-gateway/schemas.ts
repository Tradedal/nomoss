// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\w[\\w\\.\\- ]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[-\\.;a-z0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):storagegateway:[a-z\\-0-9]+:[0-9]+:gateway\\/(.+)\\/volume\\/vol-(\\S+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^snap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws(|-cn|-us-gov|-iso[A-Za-z0-9_-]*|-eusc)):iam::([0-9]+):role\\/(\\S+)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?:(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(?:\\/(?:[0-9]|[1-2][0-9]|3[0-2]))?$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})(?:\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9]))?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp('^\\{[\\w\\s:\\{\\}\\[\\]"]*\\}$', "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Z0-9]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Z]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-z:.-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(:(\\d+))?$|^(?:\\[(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})\\]:\\d+$|^(?:(?:(?:[A-Fa-f0-9]{1,4}:){6}|(?=(?:[A-Fa-f0-9]{0,4}:){0,6}(?:[0-9]{1,3}\\.){3}[0-9]{1,3}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){0,5}|:)(?:(?::[0-9A-Fa-f]{1,4}){1,5}:|:)|::(?:[A-Fa-f0-9]{1,4}:){5})(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}|(?=(?:[A-Fa-f0-9]{0,4}:){0,7}[A-Fa-f0-9]{0,4}(?![:.\\w]))(?:(?:[0-9A-Fa-f]{1,4}:){1,7}|:)(?:(:[0-9A-Fa-f]{1,4}){1,7}|:)|(?:[A-Fa-f0-9]{1,4}:){7}:|:(:[A-Fa-f0-9]{1,4}){7})$)$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\\.(?!$)|$)){4}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-7]{4}$", "u")),
);

export const EvictFilesFailingUploadOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NotificationId: Schema.optionalKey(Schema.String),
    }),
);

export type EvictFilesFailingUploadOutput =
  typeof EvictFilesFailingUploadOutput.Type;

export const ActivationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "ActivationKey",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type ActivationKey = typeof ActivationKey.Type;

export const GatewayName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern.annotate({ identifier: "GatewayName" }),
  ),
);

export type GatewayName = typeof GatewayName.Type;

export const GatewayTimezone = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(10).annotate({
      identifier: "GatewayTimezone",
      expected: "a string with at most 10 code points",
    }),
  ),
);

export type GatewayTimezone = typeof GatewayTimezone.Type;

export const RegionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(25).annotate({
      identifier: "RegionId",
      expected: "a string with at most 25 code points",
    }),
  ),
);

export type RegionId = typeof RegionId.Type;

export const GatewayType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(20).annotate({
      identifier: "GatewayType",
      expected: "a string with at most 20 code points",
    }),
  ),
);

export type GatewayType = typeof GatewayType.Type;

export const TapeDriveType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "TapeDriveType",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type TapeDriveType = typeof TapeDriveType.Type;

export const MediumChangerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "MediumChangerType",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type MediumChangerType = typeof MediumChangerType.Type;

export const GatewayARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "GatewayARN",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type GatewayARN = typeof GatewayARN.Type;

export const DiskId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(300).annotate({
      identifier: "DiskId",
      expected: "a string with at most 300 code points",
    }),
  ),
);

export type DiskId = typeof DiskId.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "ResourceARN",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const TapeARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
    schemaPattern_2.annotate({ identifier: "TapeARN" }),
  ),
);

export type TapeARN = typeof TapeARN.Type;

export const PoolId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "PoolId",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type PoolId = typeof PoolId.Type;

export const DomainUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_3.annotate({ identifier: "DomainUserName" }),
  ),
);

export type DomainUserName = typeof DomainUserName.Type;

export const DomainUserPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_4.annotate({ identifier: "DomainUserPassword" }),
  ),
);

export type DomainUserPassword = typeof DomainUserPassword.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "ClientToken",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const FileSystemLocationARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(8).annotate({
      expected: "a string with at least 8 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "FileSystemLocationARN",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type FileSystemLocationARN = typeof FileSystemLocationARN.Type;

export const AuditDestinationARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "AuditDestinationARN",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type AuditDestinationARN = typeof AuditDestinationARN.Type;

export const CacheAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CacheStaleTimeoutInSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "CacheAttributes" }),
);

export type CacheAttributes = typeof CacheAttributes.Type;

export const FileSystemAssociationARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "FileSystemAssociationARN",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type FileSystemAssociationARN = typeof FileSystemAssociationARN.Type;

export const TargetName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_5.annotate({ identifier: "TargetName" }),
  ),
);

export type TargetName = typeof TargetName.Type;

export const VolumeARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
    schemaPattern_6.annotate({ identifier: "VolumeARN" }),
  ),
);

export type VolumeARN = typeof VolumeARN.Type;

export const TargetARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(800).annotate({
      identifier: "TargetARN",
      expected: "a string with at most 800 code points",
    }),
  ),
);

export type TargetARN = typeof TargetARN.Type;

export const CacheReportARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "CacheReportARN",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type CacheReportARN = typeof CacheReportARN.Type;

export const SnapshotId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_7.annotate({ identifier: "SnapshotId" })),
);

export type SnapshotId = typeof SnapshotId.Type;

export const KMSKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_8.annotate({ identifier: "KMSKey" }),
  ),
);

export type KMSKey = typeof KMSKey.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SseS3"),
    Schema.Literal("SseKms"),
    Schema.Literal("DsseKms"),
  ]).annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_9.annotate({ identifier: "Role" }),
  ),
);

export type Role = typeof Role.Type;

export const LocationARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(16).annotate({
      expected: "a string with at least 16 code points",
    }),
    Schema.isMaxCodePoints(1400).annotate({
      identifier: "LocationARN",
      expected: "a string with at most 1400 code points",
    }),
  ),
);

export type LocationARN = typeof LocationARN.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "StorageClass",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type StorageClass = typeof StorageClass.Type;

export const ObjectACL = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("private"),
    Schema.Literal("public-read"),
    Schema.Literal("public-read-write"),
    Schema.Literal("authenticated-read"),
    Schema.Literal("bucket-owner-read"),
    Schema.Literal("bucket-owner-full-control"),
    Schema.Literal("aws-exec-read"),
  ]).annotate({ identifier: "ObjectACL" }),
);

export type ObjectACL = typeof ObjectACL.Type;

export const Ipv4OrIpv6AddressCIDR = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_10.annotate({ identifier: "Ipv4OrIpv6AddressCIDR" }),
  ),
);

export type Ipv4OrIpv6AddressCIDR = typeof Ipv4OrIpv6AddressCIDR.Type;

export const Squash = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(15).annotate({
      identifier: "Squash",
      expected: "a string with at most 15 code points",
    }),
  ),
);

export type Squash = typeof Squash.Type;

export const FileShareName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "FileShareName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type FileShareName = typeof FileShareName.Type;

export const NotificationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_11.annotate({ identifier: "NotificationPolicy" }),
  ),
);

export type NotificationPolicy = typeof NotificationPolicy.Type;

export const DNSHostName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_12.annotate({ identifier: "DNSHostName" }),
  ),
);

export type DNSHostName = typeof DNSHostName.Type;

export const FileShareARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "FileShareARN",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type FileShareARN = typeof FileShareARN.Type;

export const UserListUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "UserListUser",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type UserListUser = typeof UserListUser.Type;

export const Authentication = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(15).annotate({
      identifier: "Authentication",
      expected: "a string with at most 15 code points",
    }),
  ),
);

export type Authentication = typeof Authentication.Type;

export const CaseSensitivity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ClientSpecified"),
    Schema.Literal("CaseSensitive"),
  ]).annotate({ identifier: "CaseSensitivity" }),
);

export type CaseSensitivity = typeof CaseSensitivity.Type;

export const SnapshotDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "SnapshotDescription",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type SnapshotDescription = typeof SnapshotDescription.Type;

export const PoolName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern.annotate({ identifier: "PoolName" }),
  ),
);

export type PoolName = typeof PoolName.Type;

export const TapeStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DEEP_ARCHIVE"),
    Schema.Literal("GLACIER"),
  ]).annotate({ identifier: "TapeStorageClass" }),
);

export type TapeStorageClass = typeof TapeStorageClass.Type;

export const RetentionLockType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLIANCE"),
    Schema.Literal("GOVERNANCE"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "RetentionLockType" }),
);

export type RetentionLockType = typeof RetentionLockType.Type;

export const PoolARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "PoolARN",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type PoolARN = typeof PoolARN.Type;

export const TapeBarcode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
    schemaPattern_13.annotate({ identifier: "TapeBarcode" }),
  ),
);

export type TapeBarcode = typeof TapeBarcode.Type;

export const TapeBarcodePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4).annotate({
      expected: "a string with at most 4 code points",
    }),
    schemaPattern_14.annotate({ identifier: "TapeBarcodePrefix" }),
  ),
);

export type TapeBarcodePrefix = typeof TapeBarcodePrefix.Type;

export const BandwidthType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(25).annotate({
      identifier: "BandwidthType",
      expected: "a string with at most 25 code points",
    }),
  ),
);

export type BandwidthType = typeof BandwidthType.Type;

export const IqnName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_15.annotate({ identifier: "IqnName" }),
  ),
);

export type IqnName = typeof IqnName.Type;

export const AvailabilityMonitorTestStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("COMPLETE"),
      Schema.Literal("FAILED"),
      Schema.Literal("PENDING"),
    ]).annotate({ identifier: "AvailabilityMonitorTestStatus" }),
);

export type AvailabilityMonitorTestStatus =
  typeof AvailabilityMonitorTestStatus.Type;

export const BandwidthRateLimitInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StartHourOfDay: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    StartMinuteOfHour: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
    EndHourOfDay: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    EndMinuteOfHour: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
    DaysOfWeek: Schema.Array(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(7).annotate({
        expected: "a value with a length of at most 7",
      }),
    ),
    AverageUploadRateLimitInBitsPerSec: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(51200).annotate({
          expected: "a value greater than or equal to 51200",
        }),
      ),
    ),
    AverageDownloadRateLimitInBitsPerSec: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(102400).annotate({
          expected: "a value greater than or equal to 102400",
        }),
      ),
    ),
  }).annotate({ identifier: "BandwidthRateLimitInterval" }),
);

export type BandwidthRateLimitInterval = typeof BandwidthRateLimitInterval.Type;

export const GatewayId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      identifier: "GatewayId",
      expected: "a string with at most 30 code points",
    }),
  ),
);

export type GatewayId = typeof GatewayId.Type;

export const GatewayState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(25).annotate({
      identifier: "GatewayState",
      expected: "a string with at most 25 code points",
    }),
  ),
);

export type GatewayState = typeof GatewayState.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Ipv4Address: Schema.optionalKey(Schema.String),
    MacAddress: Schema.optionalKey(Schema.String),
    Ipv6Address: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "NetworkInterface", format: "password" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const NextUpdateAvailabilityDate = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(25).annotate({
      identifier: "NextUpdateAvailabilityDate",
      expected: "a string with at most 25 code points",
    }),
  ),
);

export type NextUpdateAvailabilityDate = typeof NextUpdateAvailabilityDate.Type;

export const LastSoftwareUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(25).annotate({
      identifier: "LastSoftwareUpdate",
      expected: "a string with at most 25 code points",
    }),
  ),
);

export type LastSoftwareUpdate = typeof LastSoftwareUpdate.Type;

export const CloudWatchLogGroupARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(562).annotate({
      identifier: "CloudWatchLogGroupARN",
      expected: "a string with at most 562 code points",
    }),
  ),
);

export type CloudWatchLogGroupARN = typeof CloudWatchLogGroupARN.Type;

export const HostEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("VMWARE"),
    Schema.Literal("HYPER-V"),
    Schema.Literal("EC2"),
    Schema.Literal("KVM"),
    Schema.Literal("OTHER"),
    Schema.Literal("SNOWBALL"),
  ]).annotate({ identifier: "HostEnvironment" }),
);

export type HostEnvironment = typeof HostEnvironment.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      expected: "a string with at least 4 code points",
    }),
    Schema.isMaxCodePoints(8).annotate({
      identifier: "EndpointType",
      expected: "a string with at most 8 code points",
    }),
  ),
);

export type EndpointType = typeof EndpointType.Type;

export const SoftwareUpdatesEndDate = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(25).annotate({
      identifier: "SoftwareUpdatesEndDate",
      expected: "a string with at most 25 code points",
    }),
  ),
);

export type SoftwareUpdatesEndDate = typeof SoftwareUpdatesEndDate.Type;

export const DeprecationDate = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(25).annotate({
      identifier: "DeprecationDate",
      expected: "a string with at most 25 code points",
    }),
  ),
);

export type DeprecationDate = typeof DeprecationDate.Type;

export const GatewayCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Small"),
    Schema.Literal("Medium"),
    Schema.Literal("Large"),
  ]).annotate({ identifier: "GatewayCapacity" }),
);

export type GatewayCapacity = typeof GatewayCapacity.Type;

export const HostEnvironmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "HostEnvironmentId",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type HostEnvironmentId = typeof HostEnvironmentId.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_16.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const ActiveDirectoryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCESS_DENIED"),
    Schema.Literal("DETACHED"),
    Schema.Literal("JOINED"),
    Schema.Literal("JOINING"),
    Schema.Literal("NETWORK_ERROR"),
    Schema.Literal("TIMEOUT"),
    Schema.Literal("UNKNOWN_ERROR"),
    Schema.Literal("INSUFFICIENT_PERMISSIONS"),
  ]).annotate({ identifier: "ActiveDirectoryStatus" }),
);

export type ActiveDirectoryStatus = typeof ActiveDirectoryStatus.Type;

export const SMBSecurityStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ClientSpecified"),
    Schema.Literal("MandatorySigning"),
    Schema.Literal("MandatoryEncryption"),
    Schema.Literal("MandatoryEncryptionNoAes128"),
  ]).annotate({ identifier: "SMBSecurityStrategy" }),
);

export type SMBSecurityStrategy = typeof SMBSecurityStrategy.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "Description",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type Description = typeof Description.Type;

export const Marker = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2000).annotate({
      identifier: "Marker",
      expected: "a string with at most 2000 code points",
    }),
  ),
);

export type Marker = typeof Marker.Type;

export const VTLDeviceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "VTLDeviceARN",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type VTLDeviceARN = typeof VTLDeviceARN.Type;

export const OrganizationalUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "OrganizationalUnit",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type OrganizationalUnit = typeof OrganizationalUnit.Type;

export const Host = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_17.annotate({ identifier: "Host" }),
  ),
);

export type Host = typeof Host.Type;

export const Initiator = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "Initiator",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type Initiator = typeof Initiator.Type;

export const NotificationId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "NotificationId",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type NotificationId = typeof NotificationId.Type;

export const Folder = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "Folder",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type Folder = typeof Folder.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_18.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LocalConsolePassword = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "LocalConsolePassword" }),
  ),
);

export type LocalConsolePassword = typeof LocalConsolePassword.Type;

export const SMBGuestPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "SMBGuestPassword" }),
  ),
);

export type SMBGuestPassword = typeof SMBGuestPassword.Type;

export const ChapSecret = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "ChapSecret",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type ChapSecret = typeof ChapSecret.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "DeviceType",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type DeviceType = typeof DeviceType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ActivationKeyExpired"),
    Schema.Literal("ActivationKeyInvalid"),
    Schema.Literal("ActivationKeyNotFound"),
    Schema.Literal("GatewayInternalError"),
    Schema.Literal("GatewayNotConnected"),
    Schema.Literal("GatewayNotFound"),
    Schema.Literal("GatewayProxyNetworkConnectionBusy"),
    Schema.Literal("AuthenticationFailure"),
    Schema.Literal("BandwidthThrottleScheduleNotFound"),
    Schema.Literal("Blocked"),
    Schema.Literal("CannotExportSnapshot"),
    Schema.Literal("ChapCredentialNotFound"),
    Schema.Literal("DiskAlreadyAllocated"),
    Schema.Literal("DiskDoesNotExist"),
    Schema.Literal("DiskSizeGreaterThanVolumeMaxSize"),
    Schema.Literal("DiskSizeLessThanVolumeSize"),
    Schema.Literal("DiskSizeNotGigAligned"),
    Schema.Literal("DuplicateCertificateInfo"),
    Schema.Literal("DuplicateSchedule"),
    Schema.Literal("EndpointNotFound"),
    Schema.Literal("IAMNotSupported"),
    Schema.Literal("InitiatorInvalid"),
    Schema.Literal("InitiatorNotFound"),
    Schema.Literal("InternalError"),
    Schema.Literal("InvalidGateway"),
    Schema.Literal("InvalidEndpoint"),
    Schema.Literal("InvalidParameters"),
    Schema.Literal("InvalidSchedule"),
    Schema.Literal("LocalStorageLimitExceeded"),
    Schema.Literal("LunAlreadyAllocated "),
    Schema.Literal("LunInvalid"),
    Schema.Literal("JoinDomainInProgress"),
    Schema.Literal("MaximumContentLengthExceeded"),
    Schema.Literal("MaximumTapeCartridgeCountExceeded"),
    Schema.Literal("MaximumVolumeCountExceeded"),
    Schema.Literal("NetworkConfigurationChanged"),
    Schema.Literal("NoDisksAvailable"),
    Schema.Literal("NotImplemented"),
    Schema.Literal("NotSupported"),
    Schema.Literal("OperationAborted"),
    Schema.Literal("OutdatedGateway"),
    Schema.Literal("ParametersNotImplemented"),
    Schema.Literal("RegionInvalid"),
    Schema.Literal("RequestTimeout"),
    Schema.Literal("ServiceUnavailable"),
    Schema.Literal("SnapshotDeleted"),
    Schema.Literal("SnapshotIdInvalid"),
    Schema.Literal("SnapshotInProgress"),
    Schema.Literal("SnapshotNotFound"),
    Schema.Literal("SnapshotScheduleNotFound"),
    Schema.Literal("StagingAreaFull"),
    Schema.Literal("StorageFailure"),
    Schema.Literal("TapeCartridgeNotFound"),
    Schema.Literal("TargetAlreadyExists"),
    Schema.Literal("TargetInvalid"),
    Schema.Literal("TargetNotFound"),
    Schema.Literal("UnauthorizedOperation"),
    Schema.Literal("VolumeAlreadyExists"),
    Schema.Literal("VolumeIdInvalid"),
    Schema.Literal("VolumeInUse"),
    Schema.Literal("VolumeNotFound"),
    Schema.Literal("VolumeNotReady"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "errorDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const IPV4Address = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
    Schema.isMaxCodePoints(15).annotate({
      expected: "a string with at most 15 code points",
    }),
    schemaPattern_19.annotate({ identifier: "IPV4Address" }),
  ),
);

export type IPV4Address = typeof IPV4Address.Type;

export const PermissionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4).annotate({
      expected: "a string with at most 4 code points",
    }),
    schemaPattern_20.annotate({ identifier: "PermissionMode" }),
  ),
);

export type PermissionMode = typeof PermissionMode.Type;

export const CacheReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("COMPLETED"),
    Schema.Literal("CANCELED"),
    Schema.Literal("FAILED"),
    Schema.Literal("ERROR"),
  ]).annotate({ identifier: "CacheReportStatus" }),
);

export type CacheReportStatus = typeof CacheReportStatus.Type;

export const CacheReportName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "CacheReportName",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type CacheReportName = typeof CacheReportName.Type;

export const VolumeId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      identifier: "VolumeId",
      expected: "a string with at most 30 code points",
    }),
  ),
);

export type VolumeId = typeof VolumeId.Type;

export const VolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "VolumeType",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type VolumeType = typeof VolumeType.Type;

export const VolumeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "VolumeStatus",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type VolumeStatus = typeof VolumeStatus.Type;

export const VolumeAttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "VolumeAttachmentStatus",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type VolumeAttachmentStatus = typeof VolumeAttachmentStatus.Type;

export const FileSystemAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(50).annotate({
        identifier: "FileSystemAssociationStatus",
        expected: "a string with at most 50 code points",
      }),
    ),
);

export type FileSystemAssociationStatus =
  typeof FileSystemAssociationStatus.Type;

export const FileSystemAssociationStatusDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ErrorCode: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "FileSystemAssociationStatusDetail" }),
  );

export type FileSystemAssociationStatusDetail =
  typeof FileSystemAssociationStatusDetail.Type;

export const AutomaticUpdatePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL_VERSIONS"),
    Schema.Literal("EMERGENCY_VERSIONS_ONLY"),
  ]).annotate({ identifier: "AutomaticUpdatePolicy" }),
);

export type AutomaticUpdatePolicy = typeof AutomaticUpdatePolicy.Type;

export const FileShareId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      identifier: "FileShareId",
      expected: "a string with at most 30 code points",
    }),
  ),
);

export type FileShareId = typeof FileShareId.Type;

export const FileShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "FileShareStatus",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type FileShareStatus = typeof FileShareStatus.Type;

export const FileShareType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NFS"), Schema.Literal("SMB")]).annotate({
    identifier: "FileShareType",
  }),
);

export type FileShareType = typeof FileShareType.Type;

export const FileSystemAssociationId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      identifier: "FileSystemAssociationId",
      expected: "a string with at most 30 code points",
    }),
  ),
);

export type FileSystemAssociationId = typeof FileSystemAssociationId.Type;

export const GatewayOperationalState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(25).annotate({
      identifier: "GatewayOperationalState",
      expected: "a string with at most 25 code points",
    }),
  ),
);

export type GatewayOperationalState = typeof GatewayOperationalState.Type;

export const DiskAllocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "DiskAllocationType",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type DiskAllocationType = typeof DiskAllocationType.Type;

export const DiskAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "DiskAttribute",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type DiskAttribute = typeof DiskAttribute.Type;

export const PoolStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("DELETED")]).annotate({
    identifier: "PoolStatus",
  }),
);

export type PoolStatus = typeof PoolStatus.Type;

export const CacheReportFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("UploadState"),
    Schema.Literal("UploadFailureReason"),
  ]).annotate({ identifier: "CacheReportFilterName" }),
);

export type CacheReportFilterName = typeof CacheReportFilterName.Type;

export const CacheReportFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(25).annotate({
      identifier: "CacheReportFilterValue",
      expected: "a string with at most 25 code points",
    }),
  ),
);

export type CacheReportFilterValue = typeof CacheReportFilterValue.Type;

export const ActivateGatewayOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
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
    Schema.Struct({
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
    Schema.Struct({
      GatewayARN: Schema.optionalKey(GatewayARN),
      AverageUploadRateLimitInBitsPerSec: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(51200).annotate({
            expected: "a value greater than or equal to 51200",
          }),
        ),
      ),
      AverageDownloadRateLimitInBitsPerSec: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(102400).annotate({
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
    Schema.Struct({
      GatewayARN: GatewayARN,
      AverageUploadRateLimitInBitsPerSec: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(51200).annotate({
            expected: "a value greater than or equal to 51200",
          }),
        ),
      ),
      AverageDownloadRateLimitInBitsPerSec: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(102400).annotate({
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
    Schema.Struct({
      GatewayARN: Schema.optionalKey(GatewayARN),
      GatewayName: Schema.optionalKey(Schema.String),
    }),
);

export type UpdateGatewayInformationOutput =
  typeof UpdateGatewayInformationOutput.Type;

export const UpdateGatewaySoftwareNowInput =
  DeleteAutomaticTapeCreationPolicyInput;

export type UpdateGatewaySoftwareNowInput =
  typeof UpdateGatewaySoftwareNowInput.Type;

export const UpdateGatewaySoftwareNowOutput = ActivateGatewayOutput;

export type UpdateGatewaySoftwareNowOutput =
  typeof UpdateGatewaySoftwareNowOutput.Type;

export const UpdateMaintenanceStartTimeOutput = ActivateGatewayOutput;

export type UpdateMaintenanceStartTimeOutput =
  typeof UpdateMaintenanceStartTimeOutput.Type;

export const UpdateSMBFileShareVisibilityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      FileSharesVisible: Schema.Boolean,
    }),
  );

export type UpdateSMBFileShareVisibilityInput =
  typeof UpdateSMBFileShareVisibilityInput.Type;

export const UpdateSMBFileShareVisibilityOutput = ActivateGatewayOutput;

export type UpdateSMBFileShareVisibilityOutput =
  typeof UpdateSMBFileShareVisibilityOutput.Type;

export const UpdateSMBLocalGroupsOutput = ActivateGatewayOutput;

export type UpdateSMBLocalGroupsOutput = typeof UpdateSMBLocalGroupsOutput.Type;

export const UpdateSMBSecurityStrategyOutput = ActivateGatewayOutput;

export type UpdateSMBSecurityStrategyOutput =
  typeof UpdateSMBSecurityStrategyOutput.Type;

export const AddCacheInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    DiskIds: Schema.Array(DiskId),
  }),
);

export type AddCacheInput = typeof AddCacheInput.Type;

export const AddUploadBufferInput = AddCacheInput;

export type AddUploadBufferInput = typeof AddUploadBufferInput.Type;

export const AddWorkingStorageInput = AddCacheInput;

export type AddWorkingStorageInput = typeof AddWorkingStorageInput.Type;

export const DescribeCacheOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
    DiskIds: Schema.optionalKey(Schema.Array(DiskId)),
    CacheAllocatedInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CacheUsedPercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CacheDirtyPercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CacheHitPercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CacheMissPercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type DescribeCacheOutput = typeof DescribeCacheOutput.Type;

export const DescribeUploadBufferOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
    DiskIds: Schema.optionalKey(Schema.Array(DiskId)),
    UploadBufferUsedInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    UploadBufferAllocatedInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }),
);

export type DescribeUploadBufferOutput = typeof DescribeUploadBufferOutput.Type;

export const DescribeWorkingStorageOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: Schema.optionalKey(GatewayARN),
      DiskIds: Schema.optionalKey(Schema.Array(DiskId)),
      WorkingStorageUsedInBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      WorkingStorageAllocatedInBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type DescribeWorkingStorageOutput =
  typeof DescribeWorkingStorageOutput.Type;

export const AddTagsToResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: Schema.optionalKey(ResourceARN),
  }),
);

export type AddTagsToResourceOutput = typeof AddTagsToResourceOutput.Type;

export const RemoveTagsFromResourceOutput = AddTagsToResourceOutput;

export type RemoveTagsFromResourceOutput =
  typeof RemoveTagsFromResourceOutput.Type;

export const AssignTapePoolOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeARN: Schema.optionalKey(TapeARN),
  }),
);

export type AssignTapePoolOutput = typeof AssignTapePoolOutput.Type;

export const CancelArchivalInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    TapeARNs: Schema.optionalKey(Schema.Array(TapeARN)),
  }),
);

export type CreateTapesOutput = typeof CreateTapesOutput.Type;

export const DeleteTapeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    TapeARN: TapeARN,
    BypassGovernanceRetention: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteTapeInput = typeof DeleteTapeInput.Type;

export const DeleteTapeOutput = AssignTapePoolOutput;

export type DeleteTapeOutput = typeof DeleteTapeOutput.Type;

export const DeleteTapeArchiveInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeARN: TapeARN,
    BypassGovernanceRetention: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteTapeArchiveInput = typeof DeleteTapeArchiveInput.Type;

export const DeleteTapeArchiveOutput = AssignTapePoolOutput;

export type DeleteTapeArchiveOutput = typeof DeleteTapeArchiveOutput.Type;

export const RetrieveTapeArchiveInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    TapeARN: Schema.optionalKey(TapeARN),
    TapeRecoveryPointTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TapeSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TapeStatus: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TapeRecoveryPointInfo" }),
);

export type TapeRecoveryPointInfo = typeof TapeRecoveryPointInfo.Type;

export const AssignTapePoolInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeARN: TapeARN,
    PoolId: PoolId,
    BypassGovernanceRetention: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type AssignTapePoolInput = typeof AssignTapePoolInput.Type;

export const AssociateFileSystemOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemAssociationARN: Schema.optionalKey(FileSystemAssociationARN),
  }),
);

export type AssociateFileSystemOutput = typeof AssociateFileSystemOutput.Type;

export const DescribeFileSystemAssociationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FileSystemAssociationARNList: Schema.Array(
        FileSystemAssociationARN,
      ).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    }),
  );

export type DescribeFileSystemAssociationsInput =
  typeof DescribeFileSystemAssociationsInput.Type;

export const DisassociateFileSystemInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FileSystemAssociationARN: FileSystemAssociationARN,
      ForceDelete: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
);

export type DisassociateFileSystemInput =
  typeof DisassociateFileSystemInput.Type;

export const DisassociateFileSystemOutput = AssociateFileSystemOutput;

export type DisassociateFileSystemOutput =
  typeof DisassociateFileSystemOutput.Type;

export const UpdateFileSystemAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FileSystemAssociationARN: FileSystemAssociationARN,
      UserName: Schema.optionalKey(DomainUserName),
      Password: Schema.optionalKey(DomainUserPassword),
      AuditDestinationARN: Schema.optionalKey(AuditDestinationARN),
      CacheAttributes: Schema.optionalKey(CacheAttributes),
    }),
  );

export type UpdateFileSystemAssociationInput =
  typeof UpdateFileSystemAssociationInput.Type;

export const UpdateFileSystemAssociationOutput = AssociateFileSystemOutput;

export type UpdateFileSystemAssociationOutput =
  typeof UpdateFileSystemAssociationOutput.Type;

export const AttachVolumeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    TargetName: Schema.optionalKey(TargetName),
    VolumeARN: VolumeARN,
    NetworkInterfaceId: Schema.String,
    DiskId: Schema.optionalKey(DiskId),
  }),
);

export type AttachVolumeInput = typeof AttachVolumeInput.Type;

export const DeleteSnapshotScheduleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VolumeARN: VolumeARN,
    }),
);

export type DeleteSnapshotScheduleInput =
  typeof DeleteSnapshotScheduleInput.Type;

export const DeleteSnapshotScheduleOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VolumeARN: Schema.optionalKey(VolumeARN),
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
    Schema.Struct({
      VolumeARNs: Schema.Array(VolumeARN),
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
  Schema.Struct({
    VolumeARN: VolumeARN,
    ForceDetach: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    VolumeARN: Schema.optionalKey(VolumeARN),
    VolumeSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    VolumeUsageInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    VolumeRecoveryPointTime: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "VolumeRecoveryPointInfo" }),
);

export type VolumeRecoveryPointInfo = typeof VolumeRecoveryPointInfo.Type;

export const AttachVolumeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VolumeARN: Schema.optionalKey(VolumeARN),
    TargetARN: Schema.optionalKey(TargetARN),
  }),
);

export type AttachVolumeOutput = typeof AttachVolumeOutput.Type;

export const CreateCachediSCSIVolumeOutput = AttachVolumeOutput;

export type CreateCachediSCSIVolumeOutput =
  typeof CreateCachediSCSIVolumeOutput.Type;

export const CreateStorediSCSIVolumeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VolumeARN: Schema.optionalKey(VolumeARN),
      VolumeSizeInBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      TargetARN: Schema.optionalKey(TargetARN),
    }),
);

export type CreateStorediSCSIVolumeOutput =
  typeof CreateStorediSCSIVolumeOutput.Type;

export const DescribeChapCredentialsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TargetARN: TargetARN,
    }),
);

export type DescribeChapCredentialsInput =
  typeof DescribeChapCredentialsInput.Type;

export const VolumeiSCSIAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetARN: Schema.optionalKey(TargetARN),
    NetworkInterfaceId: Schema.optionalKey(Schema.String),
    NetworkInterfacePort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    LunNumber: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ChapEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "VolumeiSCSIAttributes" }),
);

export type VolumeiSCSIAttributes = typeof VolumeiSCSIAttributes.Type;

export const DeviceiSCSIAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetARN: Schema.optionalKey(TargetARN),
    NetworkInterfaceId: Schema.optionalKey(Schema.String),
    NetworkInterfacePort: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ChapEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "DeviceiSCSIAttributes" }),
);

export type DeviceiSCSIAttributes = typeof DeviceiSCSIAttributes.Type;

export const CancelCacheReportInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CacheReportARN: CacheReportARN,
  }),
);

export type CancelCacheReportInput = typeof CancelCacheReportInput.Type;

export const CancelCacheReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CacheReportARN: Schema.optionalKey(CacheReportARN),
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
  Schema.Struct({
    VolumeARN: Schema.optionalKey(VolumeARN),
    SnapshotId: Schema.optionalKey(SnapshotId),
  }),
);

export type CreateSnapshotOutput = typeof CreateSnapshotOutput.Type;

export const CreateSnapshotFromVolumeRecoveryPointOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SnapshotId: Schema.optionalKey(SnapshotId),
      VolumeARN: Schema.optionalKey(VolumeARN),
      VolumeRecoveryPointTime: Schema.optionalKey(Schema.String),
    }),
  );

export type CreateSnapshotFromVolumeRecoveryPointOutput =
  typeof CreateSnapshotFromVolumeRecoveryPointOutput.Type;

export const CreateNFSFileShareOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARN: Schema.optionalKey(FileShareARN),
  }),
);

export type CreateNFSFileShareOutput = typeof CreateNFSFileShareOutput.Type;

export const CreateSMBFileShareOutput = CreateNFSFileShareOutput;

export type CreateSMBFileShareOutput = typeof CreateSMBFileShareOutput.Type;

export const DeleteFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARN: FileShareARN,
    ForceDelete: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteFileShareInput = typeof DeleteFileShareInput.Type;

export const DeleteFileShareOutput = CreateNFSFileShareOutput;

export type DeleteFileShareOutput = typeof DeleteFileShareOutput.Type;

export const DescribeNFSFileSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARNList: Schema.Array(FileShareARN).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }),
);

export type DescribeNFSFileSharesInput = typeof DescribeNFSFileSharesInput.Type;

export const DescribeSMBFileSharesInput = DescribeNFSFileSharesInput;

export type DescribeSMBFileSharesInput = typeof DescribeSMBFileSharesInput.Type;

export const EvictFilesFailingUploadInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FileShareARN: FileShareARN,
      ForceRemove: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
);

export type EvictFilesFailingUploadInput =
  typeof EvictFilesFailingUploadInput.Type;

export const NotifyWhenUploadedInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARN: FileShareARN,
  }),
);

export type NotifyWhenUploadedInput = typeof NotifyWhenUploadedInput.Type;

export const UpdateNFSFileShareOutput = CreateNFSFileShareOutput;

export type UpdateNFSFileShareOutput = typeof UpdateNFSFileShareOutput.Type;

export const UpdateSMBFileShareOutput = CreateNFSFileShareOutput;

export type UpdateSMBFileShareOutput = typeof UpdateSMBFileShareOutput.Type;

export const SMBLocalGroups = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayAdmins: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }).annotate({ identifier: "SMBLocalGroups" }),
);

export type SMBLocalGroups = typeof SMBLocalGroups.Type;

export const UpdateSMBFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARN: FileShareARN,
    EncryptionType: Schema.optionalKey(EncryptionType),
    KMSEncrypted: Schema.optionalKey(Schema.Boolean),
    KMSKey: Schema.optionalKey(KMSKey),
    DefaultStorageClass: Schema.optionalKey(StorageClass),
    ObjectACL: Schema.optionalKey(ObjectACL),
    ReadOnly: Schema.optionalKey(Schema.Boolean),
    GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
    RequesterPays: Schema.optionalKey(Schema.Boolean),
    SMBACLEnabled: Schema.optionalKey(Schema.Boolean),
    AccessBasedEnumeration: Schema.optionalKey(Schema.Boolean),
    AdminUserList: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ValidUserList: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    InvalidUserList: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    AuditDestinationARN: Schema.optionalKey(AuditDestinationARN),
    CaseSensitivity: Schema.optionalKey(CaseSensitivity),
    FileShareName: Schema.optionalKey(FileShareName),
    CacheAttributes: Schema.optionalKey(CacheAttributes),
    NotificationPolicy: Schema.optionalKey(NotificationPolicy),
    OplocksEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateSMBFileShareInput = typeof UpdateSMBFileShareInput.Type;

export const CreateTapePoolOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolARN: Schema.optionalKey(PoolARN),
  }),
);

export type CreateTapePoolOutput = typeof CreateTapePoolOutput.Type;

export const DeleteTapePoolInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolARN: PoolARN,
  }),
);

export type DeleteTapePoolInput = typeof DeleteTapePoolInput.Type;

export const DeleteTapePoolOutput = CreateTapePoolOutput;

export type DeleteTapePoolOutput = typeof DeleteTapePoolOutput.Type;

export const TapeArchive = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeARN: Schema.optionalKey(TapeARN),
    TapeBarcode: Schema.optionalKey(TapeBarcode),
    TapeCreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TapeSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CompletionTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RetrievedTo: Schema.optionalKey(GatewayARN),
    TapeStatus: Schema.optionalKey(Schema.String),
    TapeUsedInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    KMSKey: Schema.optionalKey(KMSKey),
    PoolId: Schema.optionalKey(PoolId),
    Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    RetentionStartDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PoolEntryDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "TapeArchive" }),
);

export type TapeArchive = typeof TapeArchive.Type;

export const TapeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeARN: Schema.optionalKey(TapeARN),
    TapeBarcode: Schema.optionalKey(TapeBarcode),
    TapeSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TapeStatus: Schema.optionalKey(Schema.String),
    GatewayARN: Schema.optionalKey(GatewayARN),
    PoolId: Schema.optionalKey(PoolId),
    RetentionStartDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PoolEntryDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "TapeInfo" }),
);

export type TapeInfo = typeof TapeInfo.Type;

export const AutomaticTapeCreationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeBarcodePrefix: TapeBarcodePrefix,
    PoolId: PoolId,
    TapeSizeInBytes: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    MinimumNumTapes: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AutomaticTapeCreationRule" }),
);

export type AutomaticTapeCreationRule = typeof AutomaticTapeCreationRule.Type;

export const DeleteBandwidthRateLimitInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      BandwidthType: BandwidthType,
    }),
);

export type DeleteBandwidthRateLimitInput =
  typeof DeleteBandwidthRateLimitInput.Type;

export const DeleteChapCredentialsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetARN: TargetARN,
    InitiatorName: IqnName,
  }),
);

export type DeleteChapCredentialsInput = typeof DeleteChapCredentialsInput.Type;

export const DeleteChapCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TargetARN: Schema.optionalKey(TargetARN),
      InitiatorName: Schema.optionalKey(IqnName),
    }),
);

export type DeleteChapCredentialsOutput =
  typeof DeleteChapCredentialsOutput.Type;

export const UpdateChapCredentialsOutput = DeleteChapCredentialsOutput;

export type UpdateChapCredentialsOutput =
  typeof UpdateChapCredentialsOutput.Type;

export const DescribeAvailabilityMonitorTestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GatewayARN: Schema.optionalKey(GatewayARN),
      Status: Schema.optionalKey(AvailabilityMonitorTestStatus),
      StartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type DescribeAvailabilityMonitorTestOutput =
  typeof DescribeAvailabilityMonitorTestOutput.Type;

export const DescribeBandwidthRateLimitScheduleOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GatewayARN: Schema.optionalKey(GatewayARN),
      BandwidthRateLimitIntervals: Schema.optionalKey(
        Schema.Array(BandwidthRateLimitInterval).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
    }),
  );

export type DescribeBandwidthRateLimitScheduleOutput =
  typeof DescribeBandwidthRateLimitScheduleOutput.Type;

export const UpdateBandwidthRateLimitScheduleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      BandwidthRateLimitIntervals: Schema.Array(
        BandwidthRateLimitInterval,
      ).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    }),
  );

export type UpdateBandwidthRateLimitScheduleInput =
  typeof UpdateBandwidthRateLimitScheduleInput.Type;

export const UpdateGatewayInformationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      GatewayName: Schema.optionalKey(GatewayName),
      GatewayTimezone: Schema.optionalKey(GatewayTimezone),
      CloudWatchLogGroupARN: Schema.optionalKey(CloudWatchLogGroupARN),
      GatewayCapacity: Schema.optionalKey(GatewayCapacity),
    }),
);

export type UpdateGatewayInformationInput =
  typeof UpdateGatewayInformationInput.Type;

export const JoinDomainOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
    ActiveDirectoryStatus: Schema.optionalKey(ActiveDirectoryStatus),
  }),
);

export type JoinDomainOutput = typeof JoinDomainOutput.Type;

export const UpdateSMBSecurityStrategyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      SMBSecurityStrategy: SMBSecurityStrategy,
    }),
);

export type UpdateSMBSecurityStrategyInput =
  typeof UpdateSMBSecurityStrategyInput.Type;

export const DescribeTapeArchivesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeARNs: Schema.optionalKey(Schema.Array(TapeARN)),
    Marker: Schema.optionalKey(Marker),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type DescribeTapeArchivesInput = typeof DescribeTapeArchivesInput.Type;

export const DescribeTapeRecoveryPointsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      Marker: Schema.optionalKey(Marker),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
);

export type DescribeTapeRecoveryPointsInput =
  typeof DescribeTapeRecoveryPointsInput.Type;

export const DescribeTapesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    TapeARNs: Schema.optionalKey(Schema.Array(TapeARN)),
    Marker: Schema.optionalKey(Marker),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type DescribeTapesInput = typeof DescribeTapesInput.Type;

export const ListCacheReportsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.optionalKey(Marker),
  }),
);

export type ListCacheReportsInput = typeof ListCacheReportsInput.Type;

export const ListFileSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Marker: Schema.optionalKey(Marker),
  }),
);

export type ListFileSharesInput = typeof ListFileSharesInput.Type;

export const ListFileSystemAssociationsInput = ListFileSharesInput;

export type ListFileSystemAssociationsInput =
  typeof ListFileSystemAssociationsInput.Type;

export const ListGatewaysInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.optionalKey(Marker),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListGatewaysInput = typeof ListGatewaysInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceARN,
    Marker: Schema.optionalKey(Marker),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListTapePoolsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolARNs: Schema.optionalKey(Schema.Array(PoolARN)),
    Marker: Schema.optionalKey(Marker),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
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
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
    Marker: Schema.optionalKey(Marker),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListVolumesInput = typeof ListVolumesInput.Type;

export const DescribeVTLDevicesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    VTLDeviceARNs: Schema.optionalKey(Schema.Array(VTLDeviceARN)),
    Marker: Schema.optionalKey(Marker),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type DescribeVTLDevicesInput = typeof DescribeVTLDevicesInput.Type;

export const UpdateVTLDeviceTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VTLDeviceARN: Schema.optionalKey(VTLDeviceARN),
  }),
);

export type UpdateVTLDeviceTypeOutput = typeof UpdateVTLDeviceTypeOutput.Type;

export const Tape = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeARN: Schema.optionalKey(TapeARN),
    TapeBarcode: Schema.optionalKey(TapeBarcode),
    TapeCreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TapeSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TapeStatus: Schema.optionalKey(Schema.String),
    VTLDevice: Schema.optionalKey(VTLDeviceARN),
    Progress: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TapeUsedInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    KMSKey: Schema.optionalKey(KMSKey),
    PoolId: Schema.optionalKey(PoolId),
    Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    RetentionStartDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PoolEntryDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "Tape" }),
);

export type Tape = typeof Tape.Type;

export const JoinDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    DomainName: DomainName,
    OrganizationalUnit: Schema.optionalKey(OrganizationalUnit),
    DomainControllers: Schema.optionalKey(Schema.Array(Host)),
    TimeoutInSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(3600).annotate({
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
  Schema.Struct({
    Initiators: Schema.optionalKey(Schema.Array(Initiator)),
  }),
);

export type ListVolumeInitiatorsOutput = typeof ListVolumeInitiatorsOutput.Type;

export const NotifyWhenUploadedOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARN: Schema.optionalKey(FileShareARN),
    NotificationId: Schema.optionalKey(NotificationId),
  }),
);

export type NotifyWhenUploadedOutput = typeof NotifyWhenUploadedOutput.Type;

export const RefreshCacheOutput = NotifyWhenUploadedOutput;

export type RefreshCacheOutput = typeof RefreshCacheOutput.Type;

export const RefreshCacheInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARN: FileShareARN,
    FolderList: Schema.optionalKey(
      Schema.Array(Folder).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Recursive: Schema.optionalKey(Schema.Boolean),
  }),
);

export type RefreshCacheInput = typeof RefreshCacheInput.Type;

export const RemoveTagsFromResourceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceARN: ResourceARN,
      TagKeys: Schema.Array(TagKey),
    }),
);

export type RemoveTagsFromResourceInput =
  typeof RemoveTagsFromResourceInput.Type;

export const SetLocalConsolePasswordInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      LocalConsolePassword: LocalConsolePassword,
    }),
);

export type SetLocalConsolePasswordInput =
  typeof SetLocalConsolePasswordInput.Type;

export const SetSMBGuestPasswordInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    Password: SMBGuestPassword,
  }),
);

export type SetSMBGuestPasswordInput = typeof SetSMBGuestPasswordInput.Type;

export const UpdateChapCredentialsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetARN: TargetARN,
    SecretToAuthenticateInitiator: ChapSecret,
    InitiatorName: IqnName,
    SecretToAuthenticateTarget: Schema.optionalKey(ChapSecret),
  }),
);

export type UpdateChapCredentialsInput = typeof UpdateChapCredentialsInput.Type;

export const ChapInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetARN: Schema.optionalKey(TargetARN),
    SecretToAuthenticateInitiator: Schema.optionalKey(ChapSecret),
    InitiatorName: Schema.optionalKey(IqnName),
    SecretToAuthenticateTarget: Schema.optionalKey(ChapSecret),
  }).annotate({ identifier: "ChapInfo" }),
);

export type ChapInfo = typeof ChapInfo.Type;

export const UpdateVTLDeviceTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VTLDeviceARN: VTLDeviceARN,
    DeviceType: DeviceType,
  }),
);

export type UpdateVTLDeviceTypeInput = typeof UpdateVTLDeviceTypeInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const StorageGatewayError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    errorCode: Schema.optionalKey(ErrorCode),
    errorDetails: Schema.optionalKey(ErrorDetails),
  }).annotate({ identifier: "StorageGatewayError" }),
);

export type StorageGatewayError = typeof StorageGatewayError.Type;

export const EndpointNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IpAddresses: Schema.optionalKey(
        Schema.Array(IPV4Address).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    }).annotate({ identifier: "EndpointNetworkConfiguration" }),
);

export type EndpointNetworkConfiguration =
  typeof EndpointNetworkConfiguration.Type;

export const NFSFileShareDefaults = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileMode: Schema.optionalKey(PermissionMode),
    DirectoryMode: Schema.optionalKey(PermissionMode),
    GroupId: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(4294967294).annotate({
          expected: "a value less than or equal to 4294967294",
        }),
      ),
    ),
    OwnerId: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(4294967294).annotate({
          expected: "a value less than or equal to 4294967294",
        }),
      ),
    ),
  }).annotate({ identifier: "NFSFileShareDefaults" }),
);

export type NFSFileShareDefaults = typeof NFSFileShareDefaults.Type;

export const VolumeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VolumeARN: Schema.optionalKey(VolumeARN),
    VolumeId: Schema.optionalKey(VolumeId),
    GatewayARN: Schema.optionalKey(GatewayARN),
    GatewayId: Schema.optionalKey(GatewayId),
    VolumeType: Schema.optionalKey(VolumeType),
    VolumeSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    VolumeAttachmentStatus: Schema.optionalKey(VolumeAttachmentStatus),
  }).annotate({ identifier: "VolumeInfo" }),
);

export type VolumeInfo = typeof VolumeInfo.Type;

export const SoftwareUpdatePreferences = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutomaticUpdatePolicy: Schema.optionalKey(AutomaticUpdatePolicy),
  }).annotate({ identifier: "SoftwareUpdatePreferences" }),
);

export type SoftwareUpdatePreferences = typeof SoftwareUpdatePreferences.Type;

export const FileShareInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareType: Schema.optionalKey(FileShareType),
    FileShareARN: Schema.optionalKey(FileShareARN),
    FileShareId: Schema.optionalKey(FileShareId),
    FileShareStatus: Schema.optionalKey(FileShareStatus),
    GatewayARN: Schema.optionalKey(GatewayARN),
  }).annotate({ identifier: "FileShareInfo" }),
);

export type FileShareInfo = typeof FileShareInfo.Type;

export const FileSystemAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FileSystemAssociationId: Schema.optionalKey(FileSystemAssociationId),
      FileSystemAssociationARN: Schema.optionalKey(FileSystemAssociationARN),
      FileSystemAssociationStatus: Schema.optionalKey(
        FileSystemAssociationStatus,
      ),
      GatewayARN: Schema.optionalKey(GatewayARN),
    }).annotate({ identifier: "FileSystemAssociationSummary" }),
);

export type FileSystemAssociationSummary =
  typeof FileSystemAssociationSummary.Type;

export const GatewayInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayId: Schema.optionalKey(GatewayId),
    GatewayARN: Schema.optionalKey(GatewayARN),
    GatewayType: Schema.optionalKey(GatewayType),
    GatewayOperationalState: Schema.optionalKey(GatewayOperationalState),
    GatewayName: Schema.optionalKey(Schema.String),
    Ec2InstanceId: Schema.optionalKey(Schema.String),
    Ec2InstanceRegion: Schema.optionalKey(Schema.String),
    HostEnvironment: Schema.optionalKey(HostEnvironment),
    HostEnvironmentId: Schema.optionalKey(HostEnvironmentId),
    DeprecationDate: Schema.optionalKey(DeprecationDate),
    SoftwareVersion: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "GatewayInfo" }),
);

export type GatewayInfo = typeof GatewayInfo.Type;

export const Disk = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DiskId: Schema.optionalKey(DiskId),
    DiskPath: Schema.optionalKey(Schema.String),
    DiskNode: Schema.optionalKey(Schema.String),
    DiskStatus: Schema.optionalKey(Schema.String),
    DiskSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    DiskAllocationType: Schema.optionalKey(DiskAllocationType),
    DiskAllocationResource: Schema.optionalKey(Schema.String),
    DiskAttributeList: Schema.optionalKey(
      Schema.Array(DiskAttribute).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "Disk" }),
);

export type Disk = typeof Disk.Type;

export const PoolInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolARN: Schema.optionalKey(PoolARN),
    PoolName: Schema.optionalKey(PoolName),
    StorageClass: Schema.optionalKey(TapeStorageClass),
    RetentionLockType: Schema.optionalKey(RetentionLockType),
    RetentionLockTimeInDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
    ),
    PoolStatus: Schema.optionalKey(PoolStatus),
  }).annotate({ identifier: "PoolInfo" }),
);

export type PoolInfo = typeof PoolInfo.Type;

export const CacheReportFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: CacheReportFilterName,
    Values: Schema.Array(CacheReportFilterValue),
  }).annotate({ identifier: "CacheReportFilter" }),
);

export type CacheReportFilter = typeof CacheReportFilter.Type;

export const DescribeTapeRecoveryPointsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GatewayARN: Schema.optionalKey(GatewayARN),
      TapeRecoveryPointInfos: Schema.optionalKey(
        Schema.Array(TapeRecoveryPointInfo),
      ),
      Marker: Schema.optionalKey(Marker),
    }),
  );

export type DescribeTapeRecoveryPointsOutput =
  typeof DescribeTapeRecoveryPointsOutput.Type;

export const ListVolumeRecoveryPointsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: Schema.optionalKey(GatewayARN),
      VolumeRecoveryPointInfos: Schema.optionalKey(
        Schema.Array(VolumeRecoveryPointInfo),
      ),
    }),
);

export type ListVolumeRecoveryPointsOutput =
  typeof ListVolumeRecoveryPointsOutput.Type;

export const CachediSCSIVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VolumeARN: Schema.optionalKey(VolumeARN),
    VolumeId: Schema.optionalKey(VolumeId),
    VolumeType: Schema.optionalKey(VolumeType),
    VolumeStatus: Schema.optionalKey(VolumeStatus),
    VolumeAttachmentStatus: Schema.optionalKey(VolumeAttachmentStatus),
    VolumeSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    VolumeProgress: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    SourceSnapshotId: Schema.optionalKey(SnapshotId),
    VolumeiSCSIAttributes: Schema.optionalKey(VolumeiSCSIAttributes),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    VolumeUsedInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    KMSKey: Schema.optionalKey(KMSKey),
    TargetName: Schema.optionalKey(TargetName),
  }).annotate({ identifier: "CachediSCSIVolume" }),
);

export type CachediSCSIVolume = typeof CachediSCSIVolume.Type;

export const StorediSCSIVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VolumeARN: Schema.optionalKey(VolumeARN),
    VolumeId: Schema.optionalKey(VolumeId),
    VolumeType: Schema.optionalKey(VolumeType),
    VolumeStatus: Schema.optionalKey(VolumeStatus),
    VolumeAttachmentStatus: Schema.optionalKey(VolumeAttachmentStatus),
    VolumeSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    VolumeProgress: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    VolumeDiskId: Schema.optionalKey(DiskId),
    SourceSnapshotId: Schema.optionalKey(SnapshotId),
    PreservedExistingData: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    VolumeiSCSIAttributes: Schema.optionalKey(VolumeiSCSIAttributes),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    VolumeUsedInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    KMSKey: Schema.optionalKey(KMSKey),
    TargetName: Schema.optionalKey(TargetName),
  }).annotate({ identifier: "StorediSCSIVolume" }),
);

export type StorediSCSIVolume = typeof StorediSCSIVolume.Type;

export const VTLDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VTLDeviceARN: Schema.optionalKey(VTLDeviceARN),
    VTLDeviceType: Schema.optionalKey(Schema.String),
    VTLDeviceVendor: Schema.optionalKey(Schema.String),
    VTLDeviceProductIdentifier: Schema.optionalKey(Schema.String),
    DeviceiSCSIAttributes: Schema.optionalKey(DeviceiSCSIAttributes),
  }).annotate({ identifier: "VTLDevice" }),
);

export type VTLDevice = typeof VTLDevice.Type;

export const DescribeSMBSettingsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
    DomainName: Schema.optionalKey(DomainName),
    ActiveDirectoryStatus: Schema.optionalKey(ActiveDirectoryStatus),
    SMBGuestPasswordSet: Schema.optionalKey(Schema.Boolean),
    SMBSecurityStrategy: Schema.optionalKey(SMBSecurityStrategy),
    FileSharesVisible: Schema.optionalKey(Schema.Boolean),
    SMBLocalGroups: Schema.optionalKey(SMBLocalGroups),
  }),
);

export type DescribeSMBSettingsOutput = typeof DescribeSMBSettingsOutput.Type;

export const UpdateSMBLocalGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    SMBLocalGroups: SMBLocalGroups,
  }),
);

export type UpdateSMBLocalGroupsInput = typeof UpdateSMBLocalGroupsInput.Type;

export const DescribeTapeArchivesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeArchives: Schema.optionalKey(Schema.Array(TapeArchive)),
    Marker: Schema.optionalKey(Marker),
  }),
);

export type DescribeTapeArchivesOutput = typeof DescribeTapeArchivesOutput.Type;

export const ListTapesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TapeInfos: Schema.optionalKey(Schema.Array(TapeInfo)),
    Marker: Schema.optionalKey(Marker),
  }),
);

export type ListTapesOutput = typeof ListTapesOutput.Type;

export const UpdateAutomaticTapeCreationPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutomaticTapeCreationRules: Schema.Array(AutomaticTapeCreationRule).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
      GatewayARN: GatewayARN,
    }),
  );

export type UpdateAutomaticTapeCreationPolicyInput =
  typeof UpdateAutomaticTapeCreationPolicyInput.Type;

export const AutomaticTapeCreationPolicyInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutomaticTapeCreationRules: Schema.optionalKey(
        Schema.Array(AutomaticTapeCreationRule).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      GatewayARN: Schema.optionalKey(GatewayARN),
    }).annotate({ identifier: "AutomaticTapeCreationPolicyInfo" }),
);

export type AutomaticTapeCreationPolicyInfo =
  typeof AutomaticTapeCreationPolicyInfo.Type;

export const DescribeTapesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tapes: Schema.optionalKey(Schema.Array(Tape)),
    Marker: Schema.optionalKey(Marker),
  }),
);

export type DescribeTapesOutput = typeof DescribeTapesOutput.Type;

export const DescribeChapCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ChapCredentials: Schema.optionalKey(Schema.Array(ChapInfo)),
    }),
);

export type DescribeChapCredentialsOutput =
  typeof DescribeChapCredentialsOutput.Type;

export const ActivateGatewayInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActivationKey: ActivationKey,
    GatewayName: GatewayName,
    GatewayTimezone: GatewayTimezone,
    GatewayRegion: RegionId,
    GatewayType: Schema.optionalKey(GatewayType),
    TapeDriveType: Schema.optionalKey(TapeDriveType),
    MediumChangerType: Schema.optionalKey(MediumChangerType),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type ActivateGatewayInput = typeof ActivateGatewayInput.Type;

export const AddTagsToResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceARN,
    Tags: Schema.Array(Tag),
  }),
);

export type AddTagsToResourceInput = typeof AddTagsToResourceInput.Type;

export const CreateCachediSCSIVolumeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      VolumeSizeInBytes: Schema.Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
      SnapshotId: Schema.optionalKey(SnapshotId),
      TargetName: TargetName,
      SourceVolumeARN: Schema.optionalKey(VolumeARN),
      NetworkInterfaceId: Schema.String,
      ClientToken: ClientToken,
      KMSEncrypted: Schema.optionalKey(Schema.Boolean),
      KMSKey: Schema.optionalKey(KMSKey),
      Tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
);

export type CreateCachediSCSIVolumeInput =
  typeof CreateCachediSCSIVolumeInput.Type;

export const CreateSMBFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientToken: ClientToken,
    GatewayARN: GatewayARN,
    EncryptionType: Schema.optionalKey(EncryptionType),
    KMSEncrypted: Schema.optionalKey(Schema.Boolean),
    KMSKey: Schema.optionalKey(KMSKey),
    Role: Role,
    LocationARN: LocationARN,
    DefaultStorageClass: Schema.optionalKey(StorageClass),
    ObjectACL: Schema.optionalKey(ObjectACL),
    ReadOnly: Schema.optionalKey(Schema.Boolean),
    GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
    RequesterPays: Schema.optionalKey(Schema.Boolean),
    SMBACLEnabled: Schema.optionalKey(Schema.Boolean),
    AccessBasedEnumeration: Schema.optionalKey(Schema.Boolean),
    AdminUserList: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ValidUserList: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    InvalidUserList: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    AuditDestinationARN: Schema.optionalKey(AuditDestinationARN),
    Authentication: Schema.optionalKey(Authentication),
    CaseSensitivity: Schema.optionalKey(CaseSensitivity),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    FileShareName: Schema.optionalKey(FileShareName),
    CacheAttributes: Schema.optionalKey(CacheAttributes),
    NotificationPolicy: Schema.optionalKey(NotificationPolicy),
    VPCEndpointDNSName: Schema.optionalKey(DNSHostName),
    BucketRegion: Schema.optionalKey(RegionId),
    OplocksEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateSMBFileShareInput = typeof CreateSMBFileShareInput.Type;

export const CreateSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VolumeARN: VolumeARN,
    SnapshotDescription: SnapshotDescription,
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type CreateSnapshotInput = typeof CreateSnapshotInput.Type;

export const CreateSnapshotFromVolumeRecoveryPointInput = CreateSnapshotInput;

export type CreateSnapshotFromVolumeRecoveryPointInput =
  typeof CreateSnapshotFromVolumeRecoveryPointInput.Type;

export const CreateStorediSCSIVolumeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      DiskId: DiskId,
      SnapshotId: Schema.optionalKey(SnapshotId),
      PreserveExistingData: Schema.Boolean.annotate({ default: false }),
      TargetName: TargetName,
      NetworkInterfaceId: Schema.String,
      KMSEncrypted: Schema.optionalKey(Schema.Boolean),
      KMSKey: Schema.optionalKey(KMSKey),
      Tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
);

export type CreateStorediSCSIVolumeInput =
  typeof CreateStorediSCSIVolumeInput.Type;

export const CreateTapePoolInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolName: PoolName,
    StorageClass: TapeStorageClass,
    RetentionLockType: Schema.optionalKey(RetentionLockType),
    RetentionLockTimeInDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
    ),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type CreateTapePoolInput = typeof CreateTapePoolInput.Type;

export const CreateTapeWithBarcodeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    TapeSizeInBytes: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    TapeBarcode: TapeBarcode,
    KMSEncrypted: Schema.optionalKey(Schema.Boolean),
    KMSKey: Schema.optionalKey(KMSKey),
    PoolId: Schema.optionalKey(PoolId),
    Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type CreateTapeWithBarcodeInput = typeof CreateTapeWithBarcodeInput.Type;

export const CreateTapesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: GatewayARN,
    TapeSizeInBytes: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    ClientToken: ClientToken,
    NumTapesToCreate: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    TapeBarcodePrefix: TapeBarcodePrefix,
    KMSEncrypted: Schema.optionalKey(Schema.Boolean),
    KMSKey: Schema.optionalKey(KMSKey),
    PoolId: Schema.optionalKey(PoolId),
    Worm: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type CreateTapesInput = typeof CreateTapesInput.Type;

export const DescribeGatewayInformationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GatewayARN: Schema.optionalKey(GatewayARN),
      GatewayId: Schema.optionalKey(GatewayId),
      GatewayName: Schema.optionalKey(Schema.String),
      GatewayTimezone: Schema.optionalKey(GatewayTimezone),
      GatewayState: Schema.optionalKey(GatewayState),
      GatewayNetworkInterfaces: Schema.optionalKey(
        Schema.Array(NetworkInterface),
      ),
      GatewayType: Schema.optionalKey(GatewayType),
      NextUpdateAvailabilityDate: Schema.optionalKey(
        NextUpdateAvailabilityDate,
      ),
      LastSoftwareUpdate: Schema.optionalKey(LastSoftwareUpdate),
      Ec2InstanceId: Schema.optionalKey(Schema.String),
      Ec2InstanceRegion: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(Schema.Array(Tag)),
      VPCEndpoint: Schema.optionalKey(Schema.String),
      CloudWatchLogGroupARN: Schema.optionalKey(CloudWatchLogGroupARN),
      HostEnvironment: Schema.optionalKey(HostEnvironment),
      EndpointType: Schema.optionalKey(EndpointType),
      SoftwareUpdatesEndDate: Schema.optionalKey(SoftwareUpdatesEndDate),
      DeprecationDate: Schema.optionalKey(DeprecationDate),
      GatewayCapacity: Schema.optionalKey(GatewayCapacity),
      SupportedGatewayCapacities: Schema.optionalKey(
        Schema.Array(GatewayCapacity),
      ),
      HostEnvironmentId: Schema.optionalKey(HostEnvironmentId),
      SoftwareVersion: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeGatewayInformationOutput =
  typeof DescribeGatewayInformationOutput.Type;

export const DescribeSnapshotScheduleOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VolumeARN: Schema.optionalKey(VolumeARN),
      StartAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      RecurrenceInHours: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      Description: Schema.optionalKey(Description),
      Timezone: Schema.optionalKey(GatewayTimezone),
      Tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
);

export type DescribeSnapshotScheduleOutput =
  typeof DescribeSnapshotScheduleOutput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: Schema.optionalKey(ResourceARN),
    Marker: Schema.optionalKey(Marker),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const UpdateSnapshotScheduleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VolumeARN: VolumeARN,
      StartAt: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
      RecurrenceInHours: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
      Description: Schema.optionalKey(Description),
      Tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
);

export type UpdateSnapshotScheduleInput =
  typeof UpdateSnapshotScheduleInput.Type;

export const SMBFileShareInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARN: Schema.optionalKey(FileShareARN),
    FileShareId: Schema.optionalKey(FileShareId),
    FileShareStatus: Schema.optionalKey(FileShareStatus),
    GatewayARN: Schema.optionalKey(GatewayARN),
    EncryptionType: Schema.optionalKey(EncryptionType),
    KMSEncrypted: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    KMSKey: Schema.optionalKey(KMSKey),
    Path: Schema.optionalKey(Schema.String),
    Role: Schema.optionalKey(Role),
    LocationARN: Schema.optionalKey(LocationARN),
    DefaultStorageClass: Schema.optionalKey(StorageClass),
    ObjectACL: Schema.optionalKey(ObjectACL),
    ReadOnly: Schema.optionalKey(Schema.Boolean),
    GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
    RequesterPays: Schema.optionalKey(Schema.Boolean),
    SMBACLEnabled: Schema.optionalKey(Schema.Boolean),
    AccessBasedEnumeration: Schema.optionalKey(Schema.Boolean),
    AdminUserList: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ValidUserList: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    InvalidUserList: Schema.optionalKey(
      Schema.Array(UserListUser).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    AuditDestinationARN: Schema.optionalKey(AuditDestinationARN),
    Authentication: Schema.optionalKey(Authentication),
    CaseSensitivity: Schema.optionalKey(CaseSensitivity),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    FileShareName: Schema.optionalKey(FileShareName),
    CacheAttributes: Schema.optionalKey(CacheAttributes),
    NotificationPolicy: Schema.optionalKey(NotificationPolicy),
    VPCEndpointDNSName: Schema.optionalKey(DNSHostName),
    BucketRegion: Schema.optionalKey(RegionId),
    OplocksEnabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "SMBFileShareInfo" }),
);

export type SMBFileShareInfo = typeof SMBFileShareInfo.Type;

export const InvalidGatewayRequestException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(StorageGatewayError),
    }),
);

export type InvalidGatewayRequestException =
  typeof InvalidGatewayRequestException.Type;

export const InternalServerError = InvalidGatewayRequestException;

export type InternalServerError = typeof InternalServerError.Type;

export const ServiceUnavailableError = InvalidGatewayRequestException;

export type ServiceUnavailableError = typeof ServiceUnavailableError.Type;

export const AssociateFileSystemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: DomainUserName,
    Password: DomainUserPassword,
    ClientToken: ClientToken,
    GatewayARN: GatewayARN,
    LocationARN: FileSystemLocationARN,
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    AuditDestinationARN: Schema.optionalKey(AuditDestinationARN),
    CacheAttributes: Schema.optionalKey(CacheAttributes),
    EndpointNetworkConfiguration: Schema.optionalKey(
      EndpointNetworkConfiguration,
    ),
  }),
);

export type AssociateFileSystemInput = typeof AssociateFileSystemInput.Type;

export const FileSystemAssociationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemAssociationARN: Schema.optionalKey(FileSystemAssociationARN),
    LocationARN: Schema.optionalKey(FileSystemLocationARN),
    FileSystemAssociationStatus: Schema.optionalKey(
      FileSystemAssociationStatus,
    ),
    AuditDestinationARN: Schema.optionalKey(AuditDestinationARN),
    GatewayARN: Schema.optionalKey(GatewayARN),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    CacheAttributes: Schema.optionalKey(CacheAttributes),
    EndpointNetworkConfiguration: Schema.optionalKey(
      EndpointNetworkConfiguration,
    ),
    FileSystemAssociationStatusDetails: Schema.optionalKey(
      Schema.Array(FileSystemAssociationStatusDetail),
    ),
  }).annotate({ identifier: "FileSystemAssociationInfo" }),
);

export type FileSystemAssociationInfo = typeof FileSystemAssociationInfo.Type;

export const CreateNFSFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientToken: ClientToken,
    NFSFileShareDefaults: Schema.optionalKey(NFSFileShareDefaults),
    GatewayARN: GatewayARN,
    EncryptionType: Schema.optionalKey(EncryptionType),
    KMSEncrypted: Schema.optionalKey(Schema.Boolean),
    KMSKey: Schema.optionalKey(KMSKey),
    Role: Role,
    LocationARN: LocationARN,
    DefaultStorageClass: Schema.optionalKey(StorageClass),
    ObjectACL: Schema.optionalKey(ObjectACL),
    ClientList: Schema.optionalKey(
      Schema.Array(Ipv4OrIpv6AddressCIDR).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    Squash: Schema.optionalKey(Squash),
    ReadOnly: Schema.optionalKey(Schema.Boolean),
    GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
    RequesterPays: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    FileShareName: Schema.optionalKey(FileShareName),
    CacheAttributes: Schema.optionalKey(CacheAttributes),
    NotificationPolicy: Schema.optionalKey(NotificationPolicy),
    VPCEndpointDNSName: Schema.optionalKey(DNSHostName),
    BucketRegion: Schema.optionalKey(RegionId),
    AuditDestinationARN: Schema.optionalKey(AuditDestinationARN),
  }),
);

export type CreateNFSFileShareInput = typeof CreateNFSFileShareInput.Type;

export const UpdateNFSFileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARN: FileShareARN,
    EncryptionType: Schema.optionalKey(EncryptionType),
    KMSEncrypted: Schema.optionalKey(Schema.Boolean),
    KMSKey: Schema.optionalKey(KMSKey),
    NFSFileShareDefaults: Schema.optionalKey(NFSFileShareDefaults),
    DefaultStorageClass: Schema.optionalKey(StorageClass),
    ObjectACL: Schema.optionalKey(ObjectACL),
    ClientList: Schema.optionalKey(
      Schema.Array(Ipv4OrIpv6AddressCIDR).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    Squash: Schema.optionalKey(Squash),
    ReadOnly: Schema.optionalKey(Schema.Boolean),
    GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
    RequesterPays: Schema.optionalKey(Schema.Boolean),
    FileShareName: Schema.optionalKey(FileShareName),
    CacheAttributes: Schema.optionalKey(CacheAttributes),
    NotificationPolicy: Schema.optionalKey(NotificationPolicy),
    AuditDestinationARN: Schema.optionalKey(AuditDestinationARN),
  }),
);

export type UpdateNFSFileShareInput = typeof UpdateNFSFileShareInput.Type;

export const NFSFileShareInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NFSFileShareDefaults: Schema.optionalKey(NFSFileShareDefaults),
    FileShareARN: Schema.optionalKey(FileShareARN),
    FileShareId: Schema.optionalKey(FileShareId),
    FileShareStatus: Schema.optionalKey(FileShareStatus),
    GatewayARN: Schema.optionalKey(GatewayARN),
    EncryptionType: Schema.optionalKey(EncryptionType),
    KMSEncrypted: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    KMSKey: Schema.optionalKey(KMSKey),
    Path: Schema.optionalKey(Schema.String),
    Role: Schema.optionalKey(Role),
    LocationARN: Schema.optionalKey(LocationARN),
    DefaultStorageClass: Schema.optionalKey(StorageClass),
    ObjectACL: Schema.optionalKey(ObjectACL),
    ClientList: Schema.optionalKey(
      Schema.Array(Ipv4OrIpv6AddressCIDR).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    Squash: Schema.optionalKey(Squash),
    ReadOnly: Schema.optionalKey(Schema.Boolean),
    GuessMIMETypeEnabled: Schema.optionalKey(Schema.Boolean),
    RequesterPays: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    FileShareName: Schema.optionalKey(FileShareName),
    CacheAttributes: Schema.optionalKey(CacheAttributes),
    NotificationPolicy: Schema.optionalKey(NotificationPolicy),
    VPCEndpointDNSName: Schema.optionalKey(DNSHostName),
    BucketRegion: Schema.optionalKey(RegionId),
    AuditDestinationARN: Schema.optionalKey(AuditDestinationARN),
  }).annotate({ identifier: "NFSFileShareInfo" }),
);

export type NFSFileShareInfo = typeof NFSFileShareInfo.Type;

export const ListVolumesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
    Marker: Schema.optionalKey(Marker),
    VolumeInfos: Schema.optionalKey(Schema.Array(VolumeInfo)),
  }),
);

export type ListVolumesOutput = typeof ListVolumesOutput.Type;

export const DescribeMaintenanceStartTimeOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GatewayARN: Schema.optionalKey(GatewayARN),
      HourOfDay: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      MinuteOfHour: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
      DayOfWeek: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      DayOfMonth: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(28).annotate({
            expected: "a value less than or equal to 28",
          }),
        ),
      ),
      Timezone: Schema.optionalKey(GatewayTimezone),
      SoftwareUpdatePreferences: Schema.optionalKey(SoftwareUpdatePreferences),
    }),
  );

export type DescribeMaintenanceStartTimeOutput =
  typeof DescribeMaintenanceStartTimeOutput.Type;

export const UpdateMaintenanceStartTimeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GatewayARN: GatewayARN,
      HourOfDay: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      MinuteOfHour: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
      DayOfWeek: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      DayOfMonth: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(28).annotate({
            expected: "a value less than or equal to 28",
          }),
        ),
      ),
      SoftwareUpdatePreferences: Schema.optionalKey(SoftwareUpdatePreferences),
    }),
);

export type UpdateMaintenanceStartTimeInput =
  typeof UpdateMaintenanceStartTimeInput.Type;

export const ListFileSharesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.optionalKey(Marker),
    NextMarker: Schema.optionalKey(Marker),
    FileShareInfoList: Schema.optionalKey(Schema.Array(FileShareInfo)),
  }),
);

export type ListFileSharesOutput = typeof ListFileSharesOutput.Type;

export const ListFileSystemAssociationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Marker),
      NextMarker: Schema.optionalKey(Marker),
      FileSystemAssociationSummaryList: Schema.optionalKey(
        Schema.Array(FileSystemAssociationSummary),
      ),
    }),
  );

export type ListFileSystemAssociationsOutput =
  typeof ListFileSystemAssociationsOutput.Type;

export const ListGatewaysOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Gateways: Schema.optionalKey(Schema.Array(GatewayInfo)),
    Marker: Schema.optionalKey(Marker),
  }),
);

export type ListGatewaysOutput = typeof ListGatewaysOutput.Type;

export const ListLocalDisksOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
    Disks: Schema.optionalKey(Schema.Array(Disk)),
  }),
);

export type ListLocalDisksOutput = typeof ListLocalDisksOutput.Type;

export const ListTapePoolsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolInfos: Schema.optionalKey(Schema.Array(PoolInfo)),
    Marker: Schema.optionalKey(Marker),
  }),
);

export type ListTapePoolsOutput = typeof ListTapePoolsOutput.Type;

export const StartCacheReportInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileShareARN: FileShareARN,
    Role: Role,
    LocationARN: LocationARN,
    BucketRegion: RegionId,
    VPCEndpointDNSName: Schema.optionalKey(DNSHostName),
    InclusionFilters: Schema.optionalKey(Schema.Array(CacheReportFilter)),
    ExclusionFilters: Schema.optionalKey(Schema.Array(CacheReportFilter)),
    ClientToken: ClientToken,
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type StartCacheReportInput = typeof StartCacheReportInput.Type;

export const CacheReportInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CacheReportARN: Schema.optionalKey(CacheReportARN),
    CacheReportStatus: Schema.optionalKey(CacheReportStatus),
    ReportCompletionPercent: Schema.optionalKey(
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
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Role: Schema.optionalKey(Role),
    FileShareARN: Schema.optionalKey(FileShareARN),
    LocationARN: Schema.optionalKey(LocationARN),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    InclusionFilters: Schema.optionalKey(Schema.Array(CacheReportFilter)),
    ExclusionFilters: Schema.optionalKey(Schema.Array(CacheReportFilter)),
    ReportName: Schema.optionalKey(CacheReportName),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }).annotate({ identifier: "CacheReportInfo" }),
);

export type CacheReportInfo = typeof CacheReportInfo.Type;

export const DescribeCachediSCSIVolumesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CachediSCSIVolumes: Schema.optionalKey(Schema.Array(CachediSCSIVolume)),
    }),
  );

export type DescribeCachediSCSIVolumesOutput =
  typeof DescribeCachediSCSIVolumesOutput.Type;

export const DescribeStorediSCSIVolumesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StorediSCSIVolumes: Schema.optionalKey(Schema.Array(StorediSCSIVolume)),
    }),
  );

export type DescribeStorediSCSIVolumesOutput =
  typeof DescribeStorediSCSIVolumesOutput.Type;

export const DescribeVTLDevicesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayARN: Schema.optionalKey(GatewayARN),
    VTLDevices: Schema.optionalKey(Schema.Array(VTLDevice)),
    Marker: Schema.optionalKey(Marker),
  }),
);

export type DescribeVTLDevicesOutput = typeof DescribeVTLDevicesOutput.Type;

export const ListAutomaticTapeCreationPoliciesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutomaticTapeCreationPolicyInfos: Schema.optionalKey(
        Schema.Array(AutomaticTapeCreationPolicyInfo),
      ),
    }),
  );

export type ListAutomaticTapeCreationPoliciesOutput =
  typeof ListAutomaticTapeCreationPoliciesOutput.Type;

export const DescribeSMBFileSharesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SMBFileShareInfoList: Schema.optionalKey(Schema.Array(SMBFileShareInfo)),
    }),
);

export type DescribeSMBFileSharesOutput =
  typeof DescribeSMBFileSharesOutput.Type;

export const DescribeFileSystemAssociationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FileSystemAssociationInfoList: Schema.optionalKey(
        Schema.Array(FileSystemAssociationInfo),
      ),
    }),
  );

export type DescribeFileSystemAssociationsOutput =
  typeof DescribeFileSystemAssociationsOutput.Type;

export const DescribeNFSFileSharesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NFSFileShareInfoList: Schema.optionalKey(Schema.Array(NFSFileShareInfo)),
    }),
);

export type DescribeNFSFileSharesOutput =
  typeof DescribeNFSFileSharesOutput.Type;

export const DescribeCacheReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CacheReportInfo: Schema.optionalKey(CacheReportInfo),
  }),
);

export type DescribeCacheReportOutput = typeof DescribeCacheReportOutput.Type;

export const ListCacheReportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CacheReportList: Schema.optionalKey(Schema.Array(CacheReportInfo)),
    Marker: Schema.optionalKey(Marker),
  }),
);

export type ListCacheReportsOutput = typeof ListCacheReportsOutput.Type;
