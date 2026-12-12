// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^d-[0-9a-f]{10}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[d]-[0-9a-f]{10}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^e-[0-9a-f]{10}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp('^[^\\\\/:*?"<>|.]+[^\\\\/:*?"<>|]*$', "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!D-|d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+[.]?$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=^.{8,64}$)((?=.*\\d)(?=.*[A-Z])(?=.*[a-z])|(?=.*\\d)(?=.*[^A-Za-z0-9\\s])(?=.*[a-z])|(?=.*[^A-Za-z0-9\\s])(?=.*[A-Z])(?=.*[a-z])|(?=.*\\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\\s]))^",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:secretsmanager:[a-z0-9-]+:\\d{12}:secret:[a-zA-Z0-9/_+=.@-]+-[a-zA-Z0-9]{6}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^da-[0-9a-f]{18}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-._/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s-[0-9a-f]{10}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Nd}]|[!-/:-@\\[-`{-~]| )+$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^t-[0-9a-f]{10}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^c-[0-9a-f]{10}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^dc-[0-9a-f]{10}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/([1-9]|[1-2][0-9]|3[0-2]))$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4})|(([0-9a-fA-F]{1,4}:){1,7}:)|(([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4})|(([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2})|(([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3})|(([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4})|(([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5})|([0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))|(:((:[0-9a-fA-F]{1,4}){1,7}|:)))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      '^(?!.*\\\\|.*"|.*\\/|.*\\[|.*\\]|.*:|.*;|.*\\||.*=|.*,|.*\\+|.*\\*|.*\\?|.*<|.*>|.*@).*$',
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\d{12})$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(vpc-[0-9a-f]{8}|vpc-[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[&\\w+-.@]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(sg-[0-9a-f]{8}|sg-[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(i-[0-9a-f]{8}|i-[0-9a-f]{17}|mi-[0-9a-f]{8}|mi-[0-9a-f]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-/. _]*$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https?|ftp|file|ldaps?):\\/\\/[-a-zA-Z0-9+&@#/%?=~_|!:,.;()]*[-a-zA-Z0-9+&@#/%=~_|()]$",
      "u",
    ),
  ),
);

export const GetDirectoryLimitsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetDirectoryLimitsRequest = typeof GetDirectoryLimitsRequest.Type;

export const DirectoryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "DirectoryId" })),
);

export type DirectoryId = typeof DirectoryId.Type;

export const RequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "RequestId" })),
);

export type RequestId = typeof RequestId.Type;

export const RegionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(32).annotate({ identifier: "RegionName" }),
  ),
);

export type RegionName = typeof RegionName.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "ResourceId" })),
);

export type ResourceId = typeof ResourceId.Type;

export const SchemaExtensionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_4.annotate({ identifier: "SchemaExtensionId" }),
  ),
);

export type SchemaExtensionId = typeof SchemaExtensionId.Type;

export const DirectoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "DirectoryName" }),
  ),
);

export type DirectoryName = typeof DirectoryName.Type;

export const DirectoryShortName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_6.annotate({ identifier: "DirectoryShortName" }),
  ),
);

export type DirectoryShortName = typeof DirectoryShortName.Type;

export const ConnectPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ConnectPassword" }),
  ),
);

export type ConnectPassword = typeof ConnectPassword.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const DirectorySize = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Small"), Schema_Literal("Large")]).annotate({
    identifier: "DirectorySize",
  }),
);

export type DirectorySize = typeof DirectorySize.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Dual-stack"),
    Schema_Literal("IPv4"),
    Schema_Literal("IPv6"),
  ]).annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const AliasName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(62),
    schemaPattern_8.annotate({ identifier: "AliasName" }),
  ),
);

export type AliasName = typeof AliasName.Type;

export const ComputerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(15).annotate({ identifier: "ComputerName" }),
  ),
);

export type ComputerName = typeof ComputerName.Type;

export const ComputerPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "ComputerPassword" }),
  ),
);

export type ComputerPassword = typeof ComputerPassword.Type;

export const OrganizationalUnitDN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000).annotate({
      identifier: "OrganizationalUnitDN",
    }),
  ),
);

export type OrganizationalUnitDN = typeof OrganizationalUnitDN.Type;

export const RemoteDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "RemoteDomainName" }),
  ),
);

export type RemoteDomainName = typeof RemoteDomainName.Type;

export const IpAddr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "IpAddr" })),
);

export type IpAddr = typeof IpAddr.Type;

export const Ipv6Addr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_12.annotate({ identifier: "Ipv6Addr" })),
);

export type Ipv6Addr = typeof Ipv6Addr.Type;

export const Password = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_13.annotate({ identifier: "Password" }),
  ),
);

export type Password = typeof Password.Type;

export const SecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_14.annotate({ identifier: "SecretArn" })),
);

export type SecretArn = typeof SecretArn.Type;

export const AssessmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "AssessmentId" }),
  ),
);

export type AssessmentId = typeof AssessmentId.Type;

export const LogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_16.annotate({ identifier: "LogGroupName" }),
  ),
);

export type LogGroupName = typeof LogGroupName.Type;

export const DirectoryEdition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Enterprise"),
    Schema_Literal("Standard"),
    Schema_Literal("Hybrid"),
  ]).annotate({ identifier: "DirectoryEdition" }),
);

export type DirectoryEdition = typeof DirectoryEdition.Type;

export const SnapshotName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "SnapshotName" }),
  ),
);

export type SnapshotName = typeof SnapshotName.Type;

export const SnapshotId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_17.annotate({ identifier: "SnapshotId" })),
);

export type SnapshotId = typeof SnapshotId.Type;

export const TrustPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_18.annotate({ identifier: "TrustPassword" }),
  ),
);

export type TrustPassword = typeof TrustPassword.Type;

export const TrustDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("One-Way: Outgoing"),
    Schema_Literal("One-Way: Incoming"),
    Schema_Literal("Two-Way"),
  ]).annotate({ identifier: "TrustDirection" }),
);

export type TrustDirection = typeof TrustDirection.Type;

export const TrustType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Forest"), Schema_Literal("External")]).annotate(
    { identifier: "TrustType" },
  ),
);

export type TrustType = typeof TrustType.Type;

export const SelectiveAuth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Enabled"),
    Schema_Literal("Disabled"),
  ]).annotate({ identifier: "SelectiveAuth" }),
);

export type SelectiveAuth = typeof SelectiveAuth.Type;

export const TrustId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_19.annotate({ identifier: "TrustId" })),
);

export type TrustId = typeof TrustId.Type;

export const CertificateId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_20.annotate({ identifier: "CertificateId" }),
  ),
);

export type CertificateId = typeof CertificateId.Type;

export const TopicName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_21.annotate({ identifier: "TopicName" }),
  ),
);

export type TopicName = typeof TopicName.Type;

export const PcaConnectorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_22.annotate({ identifier: "PcaConnectorArn" }),
  ),
);

export type PcaConnectorArn = typeof PcaConnectorArn.Type;

export const CaEnrollmentPolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InProgress"),
    Schema_Literal("Success"),
    Schema_Literal("Failed"),
    Schema_Literal("Disabling"),
    Schema_Literal("Disabled"),
    Schema_Literal("Impaired"),
  ]).annotate({ identifier: "CaEnrollmentPolicyStatus" }),
);

export type CaEnrollmentPolicyStatus = typeof CaEnrollmentPolicyStatus.Type;

export const ClientAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SmartCard"),
    Schema_Literal("SmartCardOrPassword"),
  ]).annotate({ identifier: "ClientAuthenticationType" }),
);

export type ClientAuthenticationType = typeof ClientAuthenticationType.Type;

export const DataAccessStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Disabled"),
    Schema_Literal("Disabling"),
    Schema_Literal("Enabled"),
    Schema_Literal("Enabling"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "DataAccessStatus" }),
);

export type DataAccessStatus = typeof DataAccessStatus.Type;

export const DomainControllerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_23.annotate({ identifier: "DomainControllerId" }),
  ),
);

export type DomainControllerId = typeof DomainControllerId.Type;

export const HybridUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SelfManagedInstances"),
    Schema_Literal("HybridAdministratorAccount"),
  ]).annotate({ identifier: "HybridUpdateType" }),
);

export type HybridUpdateType = typeof HybridUpdateType.Type;

export const LDAPSType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("Client").annotate({ identifier: "LDAPSType" }),
);

export type LDAPSType = typeof LDAPSType.Type;

export const DirectoryConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("Requested"),
      Schema_Literal("Updating"),
      Schema_Literal("Updated"),
      Schema_Literal("Failed"),
      Schema_Literal("Default"),
    ]).annotate({ identifier: "DirectoryConfigurationStatus" }),
);

export type DirectoryConfigurationStatus =
  typeof DirectoryConfigurationStatus.Type;

export const UpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OS"),
    Schema_Literal("NETWORK"),
    Schema_Literal("SIZE"),
  ]).annotate({ identifier: "UpdateType" }),
);

export type UpdateType = typeof UpdateType.Type;

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    schemaPattern_24.annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof UserName.Type;

export const DirectoryLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudOnlyDirectoriesLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CloudOnlyDirectoriesCurrentCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CloudOnlyDirectoriesLimitReached: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CloudOnlyMicrosoftADLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CloudOnlyMicrosoftADCurrentCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CloudOnlyMicrosoftADLimitReached: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ConnectedDirectoriesLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ConnectedDirectoriesCurrentCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ConnectedDirectoriesLimitReached: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "DirectoryLimits" }),
);

export type DirectoryLimits = typeof DirectoryLimits.Type;

export const SnapshotLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ManualSnapshotsLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ManualSnapshotsCurrentCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ManualSnapshotsLimitReached: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "SnapshotLimits" }),
);

export type SnapshotLimits = typeof SnapshotLimits.Type;

export const CertificateData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192).annotate({ identifier: "CertificateData" }),
  ),
);

export type CertificateData = typeof CertificateData.Type;

export const CertificateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ClientCertAuth"),
    Schema_Literal("ClientLDAPS"),
  ]).annotate({ identifier: "CertificateType" }),
);

export type CertificateType = typeof CertificateType.Type;

export const CidrIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_25.annotate({ identifier: "CidrIp" })),
);

export type CidrIp = typeof CidrIp.Type;

export const CidrIpv6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_26.annotate({ identifier: "CidrIpv6" })),
);

export type CidrIpv6 = typeof CidrIpv6.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_27.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const CustomerUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_28.annotate({ identifier: "CustomerUserName" }),
  ),
);

export type CustomerUserName = typeof CustomerUserName.Type;

export const UserPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(127).annotate({ identifier: "UserPassword" }),
  ),
);

export type UserPassword = typeof UserPassword.Type;

export const Notes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "Notes" }),
  ),
);

export type Notes = typeof Notes.Type;

export const ShareMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ORGANIZATIONS"),
    Schema_Literal("HANDSHAKE"),
  ]).annotate({ identifier: "ShareMethod" }),
);

export type ShareMethod = typeof ShareMethod.Type;

export const LdifContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(500000).annotate({ identifier: "LdifContent" }),
  ),
);

export type LdifContent = typeof LdifContent.Type;

export const CustomerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_29.annotate({ identifier: "CustomerId" })),
);

export type CustomerId = typeof CustomerId.Type;

export const ShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Shared"),
    Schema_Literal("PendingAcceptance"),
    Schema_Literal("Rejected"),
    Schema_Literal("Rejecting"),
    Schema_Literal("RejectFailed"),
    Schema_Literal("Sharing"),
    Schema_Literal("ShareFailed"),
    Schema_Literal("Deleted"),
    Schema_Literal("Deleting"),
  ]).annotate({ identifier: "ShareStatus" }),
);

export type ShareStatus = typeof ShareStatus.Type;

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_30.annotate({ identifier: "VpcId" })),
);

export type VpcId = typeof VpcId.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_31.annotate({ identifier: "SubnetId" })),
);

export type SubnetId = typeof SubnetId.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_27.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "AttributeName" }),
  ),
);

export type AttributeName = typeof AttributeName.Type;

export const SID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_32.annotate({ identifier: "SID" }),
  ),
);

export type SID = typeof SID.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_33.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof SecurityGroupId.Type;

export const AssessmentInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_34.annotate({ identifier: "AssessmentInstanceId" }),
  ),
);

export type AssessmentInstanceId = typeof AssessmentInstanceId.Type;

export const AssessmentValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Category: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    StatusCode: Schema_optionalKey(Schema_String),
    StatusReason: Schema_optionalKey(Schema_String),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AssessmentValidation" }),
);

export type AssessmentValidation = typeof AssessmentValidation.Type;

export const CertificateState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Registering"),
    Schema_Literal("Registered"),
    Schema_Literal("RegisterFailed"),
    Schema_Literal("Deregistering"),
    Schema_Literal("Deregistered"),
    Schema_Literal("DeregisterFailed"),
  ]).annotate({ identifier: "CertificateState" }),
);

export type CertificateState = typeof CertificateState.Type;

export const ClientAuthenticationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Enabled"),
    Schema_Literal("Disabled"),
  ]).annotate({ identifier: "ClientAuthenticationStatus" }),
);

export type ClientAuthenticationStatus = typeof ClientAuthenticationStatus.Type;

export const ReplicationScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("Domain").annotate({ identifier: "ReplicationScope" }),
);

export type ReplicationScope = typeof ReplicationScope.Type;

export const AccessUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "AccessUrl" }),
  ),
);

export type AccessUrl = typeof AccessUrl.Type;

export const DirectoryStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Requested"),
    Schema_Literal("Creating"),
    Schema_Literal("Created"),
    Schema_Literal("Active"),
    Schema_Literal("Inoperable"),
    Schema_Literal("Impaired"),
    Schema_Literal("Restoring"),
    Schema_Literal("RestoreFailed"),
    Schema_Literal("Deleting"),
    Schema_Literal("Deleted"),
    Schema_Literal("Failed"),
    Schema_Literal("Updating"),
  ]).annotate({ identifier: "DirectoryStage" }),
);

export type DirectoryStage = typeof DirectoryStage.Type;

export const DirectoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SimpleAD"),
    Schema_Literal("ADConnector"),
    Schema_Literal("MicrosoftAD"),
    Schema_Literal("SharedMicrosoftAD"),
  ]).annotate({ identifier: "DirectoryType" }),
);

export type DirectoryType = typeof DirectoryType.Type;

export const RadiusStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Creating"),
    Schema_Literal("Completed"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "RadiusStatus" }),
);

export type RadiusStatus = typeof RadiusStatus.Type;

export const OSVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVER_2012"),
    Schema_Literal("SERVER_2019"),
  ]).annotate({ identifier: "OSVersion" }),
);

export type OSVersion = typeof OSVersion.Type;

export const DomainControllerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Creating"),
    Schema_Literal("Active"),
    Schema_Literal("Impaired"),
    Schema_Literal("Restoring"),
    Schema_Literal("Deleting"),
    Schema_Literal("Deleted"),
    Schema_Literal("Failed"),
    Schema_Literal("Updating"),
  ]).annotate({ identifier: "DomainControllerStatus" }),
);

export type DomainControllerStatus = typeof DomainControllerStatus.Type;

export const TopicStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Registered"),
    Schema_Literal("Topic not found"),
    Schema_Literal("Failed"),
    Schema_Literal("Deleted"),
  ]).annotate({ identifier: "TopicStatus" }),
);

export type TopicStatus = typeof TopicStatus.Type;

export const LDAPSStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Enabling"),
    Schema_Literal("Enabled"),
    Schema_Literal("EnableFailed"),
    Schema_Literal("Disabled"),
  ]).annotate({ identifier: "LDAPSStatus" }),
);

export type LDAPSStatus = typeof LDAPSStatus.Type;

export const RegionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Primary"),
    Schema_Literal("Additional"),
  ]).annotate({ identifier: "RegionType" }),
);

export type RegionType = typeof RegionType.Type;

export const DirectoryConfigurationSettingName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_35.annotate({
        identifier: "DirectoryConfigurationSettingName",
      }),
    ),
  );

export type DirectoryConfigurationSettingName =
  typeof DirectoryConfigurationSettingName.Type;

export const DirectoryConfigurationSettingValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_36.annotate({
        identifier: "DirectoryConfigurationSettingValue",
      }),
    ),
  );

export type DirectoryConfigurationSettingValue =
  typeof DirectoryConfigurationSettingValue.Type;

export const SnapshotType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Auto"), Schema_Literal("Manual")]).annotate({
    identifier: "SnapshotType",
  }),
);

export type SnapshotType = typeof SnapshotType.Type;

export const SnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Creating"),
    Schema_Literal("Completed"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "SnapshotStatus" }),
);

export type SnapshotStatus = typeof SnapshotStatus.Type;

export const TrustState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Creating"),
    Schema_Literal("Created"),
    Schema_Literal("Verifying"),
    Schema_Literal("VerifyFailed"),
    Schema_Literal("Verified"),
    Schema_Literal("Updating"),
    Schema_Literal("UpdateFailed"),
    Schema_Literal("Updated"),
    Schema_Literal("Deleting"),
    Schema_Literal("Deleted"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "TrustState" }),
);

export type TrustState = typeof TrustState.Type;

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Updated"),
    Schema_Literal("Updating"),
    Schema_Literal("UpdateFailed"),
  ]).annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = typeof UpdateStatus.Type;

export const Server = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Server" }),
  ),
);

export type Server = typeof Server.Type;

export const RadiusSharedSecret = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(512),
    schemaPattern_18.annotate({ identifier: "RadiusSharedSecret" }),
  ),
);

export type RadiusSharedSecret = typeof RadiusSharedSecret.Type;

export const RadiusAuthenticationProtocol = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PAP"),
      Schema_Literal("CHAP"),
      Schema_Literal("MS-CHAPv1"),
      Schema_Literal("MS-CHAPv2"),
    ]).annotate({ identifier: "RadiusAuthenticationProtocol" }),
);

export type RadiusAuthenticationProtocol =
  typeof RadiusAuthenticationProtocol.Type;

export const RadiusDisplayLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "RadiusDisplayLabel" }),
  ),
);

export type RadiusDisplayLabel = typeof RadiusDisplayLabel.Type;

export const IpRouteStatusMsg = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Adding"),
    Schema_Literal("Added"),
    Schema_Literal("Removing"),
    Schema_Literal("Removed"),
    Schema_Literal("AddFailed"),
    Schema_Literal("RemoveFailed"),
  ]).annotate({ identifier: "IpRouteStatusMsg" }),
);

export type IpRouteStatusMsg = typeof IpRouteStatusMsg.Type;

export const SchemaExtensionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Initializing"),
    Schema_Literal("CreatingSnapshot"),
    Schema_Literal("UpdatingSchema"),
    Schema_Literal("Replicating"),
    Schema_Literal("CancelInProgress"),
    Schema_Literal("RollbackInProgress"),
    Schema_Literal("Cancelled"),
    Schema_Literal("Failed"),
    Schema_Literal("Completed"),
  ]).annotate({ identifier: "SchemaExtensionStatus" }),
);

export type SchemaExtensionStatus = typeof SchemaExtensionStatus.Type;

export const OCSPUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_37.annotate({ identifier: "OCSPUrl" }),
  ),
);

export type OCSPUrl = typeof OCSPUrl.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "TargetId" }),
  ),
);

export type TargetId = typeof TargetId.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ACCOUNT").annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const AcceptSharedDirectoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SharedDirectoryId: DirectoryId,
    }),
);

export type AcceptSharedDirectoryRequest =
  typeof AcceptSharedDirectoryRequest.Type;

export const ConnectDirectoryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
  }),
);

export type ConnectDirectoryResult = typeof ConnectDirectoryResult.Type;

export const CreateDirectoryResult = ConnectDirectoryResult;

export type CreateDirectoryResult = typeof CreateDirectoryResult.Type;

export const CreateHybridADResult = ConnectDirectoryResult;

export type CreateHybridADResult = typeof CreateHybridADResult.Type;

export const CreateMicrosoftADResult = ConnectDirectoryResult;

export type CreateMicrosoftADResult = typeof CreateMicrosoftADResult.Type;

export const DeleteDirectoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
  }),
);

export type DeleteDirectoryRequest = typeof DeleteDirectoryRequest.Type;

export const DeleteDirectoryResult = ConnectDirectoryResult;

export type DeleteDirectoryResult = typeof DeleteDirectoryResult.Type;

export const DeleteLogSubscriptionRequest = DeleteDirectoryRequest;

export type DeleteLogSubscriptionRequest =
  typeof DeleteLogSubscriptionRequest.Type;

export const DescribeCAEnrollmentPolicyRequest = DeleteDirectoryRequest;

export type DescribeCAEnrollmentPolicyRequest =
  typeof DescribeCAEnrollmentPolicyRequest.Type;

export const DescribeDirectoriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryIds: Schema_optionalKey(Schema_Array(DirectoryId)),
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type DescribeDirectoriesRequest = typeof DescribeDirectoriesRequest.Type;

export const DescribeDirectoryDataAccessRequest = DeleteDirectoryRequest;

export type DescribeDirectoryDataAccessRequest =
  typeof DescribeDirectoryDataAccessRequest.Type;

export const DescribeSharedDirectoriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OwnerDirectoryId: DirectoryId,
      SharedDirectoryIds: Schema_optionalKey(Schema_Array(DirectoryId)),
      NextToken: Schema_optionalKey(Schema_String),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  );

export type DescribeSharedDirectoriesRequest =
  typeof DescribeSharedDirectoriesRequest.Type;

export const DisableCAEnrollmentPolicyRequest = DeleteDirectoryRequest;

export type DisableCAEnrollmentPolicyRequest =
  typeof DisableCAEnrollmentPolicyRequest.Type;

export const DisableDirectoryDataAccessRequest = DeleteDirectoryRequest;

export type DisableDirectoryDataAccessRequest =
  typeof DisableDirectoryDataAccessRequest.Type;

export const DisableRadiusRequest = DeleteDirectoryRequest;

export type DisableRadiusRequest = typeof DisableRadiusRequest.Type;

export const EnableDirectoryDataAccessRequest = DeleteDirectoryRequest;

export type EnableDirectoryDataAccessRequest =
  typeof EnableDirectoryDataAccessRequest.Type;

export const GetSnapshotLimitsRequest = DeleteDirectoryRequest;

export type GetSnapshotLimitsRequest = typeof GetSnapshotLimitsRequest.Type;

export const ListADAssessmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListADAssessmentsRequest = typeof ListADAssessmentsRequest.Type;

export const ListCertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type ListCertificatesRequest = typeof ListCertificatesRequest.Type;

export const ListIpRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type ListIpRoutesRequest = typeof ListIpRoutesRequest.Type;

export const ListLogSubscriptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(DirectoryId),
      NextToken: Schema_optionalKey(Schema_String),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type ListLogSubscriptionsRequest =
  typeof ListLogSubscriptionsRequest.Type;

export const ListSchemaExtensionsRequest = ListIpRoutesRequest;

export type ListSchemaExtensionsRequest =
  typeof ListSchemaExtensionsRequest.Type;

export const RejectSharedDirectoryRequest = AcceptSharedDirectoryRequest;

export type RejectSharedDirectoryRequest =
  typeof RejectSharedDirectoryRequest.Type;

export const RejectSharedDirectoryResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SharedDirectoryId: Schema_optionalKey(DirectoryId),
    }),
);

export type RejectSharedDirectoryResult =
  typeof RejectSharedDirectoryResult.Type;

export const RemoveRegionRequest = DeleteDirectoryRequest;

export type RemoveRegionRequest = typeof RemoveRegionRequest.Type;

export const ShareDirectoryResult = RejectSharedDirectoryResult;

export type ShareDirectoryResult = typeof ShareDirectoryResult.Type;

export const UnshareDirectoryResult = RejectSharedDirectoryResult;

export type UnshareDirectoryResult = typeof UnshareDirectoryResult.Type;

export const UpdateNumberOfDomainControllersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      DesiredNumber: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
    }),
  );

export type UpdateNumberOfDomainControllersRequest =
  typeof UpdateNumberOfDomainControllersRequest.Type;

export const UpdateSettingsResult = ConnectDirectoryResult;

export type UpdateSettingsResult = typeof UpdateSettingsResult.Type;

export const ClientException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    RequestId: Schema_optionalKey(RequestId),
  }),
);

export type ClientException = typeof ClientException.Type;

export const DirectoryAlreadySharedException = ClientException;

export type DirectoryAlreadySharedException =
  typeof DirectoryAlreadySharedException.Type;

export const EntityDoesNotExistException = ClientException;

export type EntityDoesNotExistException =
  typeof EntityDoesNotExistException.Type;

export const InvalidParameterException = ClientException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const ServiceException = ClientException;

export type ServiceException = typeof ServiceException.Type;

export const DirectoryUnavailableException = ClientException;

export type DirectoryUnavailableException =
  typeof DirectoryUnavailableException.Type;

export const EntityAlreadyExistsException = ClientException;

export type EntityAlreadyExistsException =
  typeof EntityAlreadyExistsException.Type;

export const IpRouteLimitExceededException = ClientException;

export type IpRouteLimitExceededException =
  typeof IpRouteLimitExceededException.Type;

export const AccessDeniedException = ClientException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DirectoryAlreadyInRegionException = ClientException;

export type DirectoryAlreadyInRegionException =
  typeof DirectoryAlreadyInRegionException.Type;

export const DirectoryDoesNotExistException = ClientException;

export type DirectoryDoesNotExistException =
  typeof DirectoryDoesNotExistException.Type;

export const RegionLimitExceededException = ClientException;

export type RegionLimitExceededException =
  typeof RegionLimitExceededException.Type;

export const UnsupportedOperationException = ClientException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const TagLimitExceededException = ClientException;

export type TagLimitExceededException = typeof TagLimitExceededException.Type;

export const DirectoryLimitExceededException = ClientException;

export type DirectoryLimitExceededException =
  typeof DirectoryLimitExceededException.Type;

export const AuthenticationFailedException = ClientException;

export type AuthenticationFailedException =
  typeof AuthenticationFailedException.Type;

export const ADAssessmentLimitExceededException = ClientException;

export type ADAssessmentLimitExceededException =
  typeof ADAssessmentLimitExceededException.Type;

export const InsufficientPermissionsException = ClientException;

export type InsufficientPermissionsException =
  typeof InsufficientPermissionsException.Type;

export const SnapshotLimitExceededException = ClientException;

export type SnapshotLimitExceededException =
  typeof SnapshotLimitExceededException.Type;

export const CertificateDoesNotExistException = ClientException;

export type CertificateDoesNotExistException =
  typeof CertificateDoesNotExistException.Type;

export const CertificateInUseException = ClientException;

export type CertificateInUseException = typeof CertificateInUseException.Type;

export const InvalidNextTokenException = ClientException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const DisableAlreadyInProgressException = ClientException;

export type DisableAlreadyInProgressException =
  typeof DisableAlreadyInProgressException.Type;

export const InvalidClientAuthStatusException = ClientException;

export type InvalidClientAuthStatusException =
  typeof InvalidClientAuthStatusException.Type;

export const DirectoryInDesiredStateException = ClientException;

export type DirectoryInDesiredStateException =
  typeof DirectoryInDesiredStateException.Type;

export const InvalidLDAPSStatusException = ClientException;

export type InvalidLDAPSStatusException =
  typeof InvalidLDAPSStatusException.Type;

export const EnableAlreadyInProgressException = ClientException;

export type EnableAlreadyInProgressException =
  typeof EnableAlreadyInProgressException.Type;

export const NoAvailableCertificateException = ClientException;

export type NoAvailableCertificateException =
  typeof NoAvailableCertificateException.Type;

export const CertificateAlreadyExistsException = ClientException;

export type CertificateAlreadyExistsException =
  typeof CertificateAlreadyExistsException.Type;

export const CertificateLimitExceededException = ClientException;

export type CertificateLimitExceededException =
  typeof CertificateLimitExceededException.Type;

export const InvalidCertificateException = ClientException;

export type InvalidCertificateException =
  typeof InvalidCertificateException.Type;

export const InvalidPasswordException = ClientException;

export type InvalidPasswordException = typeof InvalidPasswordException.Type;

export const UserDoesNotExistException = ClientException;

export type UserDoesNotExistException = typeof UserDoesNotExistException.Type;

export const InvalidTargetException = ClientException;

export type InvalidTargetException = typeof InvalidTargetException.Type;

export const OrganizationsException = ClientException;

export type OrganizationsException = typeof OrganizationsException.Type;

export const ShareLimitExceededException = ClientException;

export type ShareLimitExceededException =
  typeof ShareLimitExceededException.Type;

export const DirectoryNotSharedException = ClientException;

export type DirectoryNotSharedException =
  typeof DirectoryNotSharedException.Type;

export const DomainControllerLimitExceededException = ClientException;

export type DomainControllerLimitExceededException =
  typeof DomainControllerLimitExceededException.Type;

export const IncompatibleSettingsException = ClientException;

export type IncompatibleSettingsException =
  typeof IncompatibleSettingsException.Type;

export const UnsupportedSettingsException = ClientException;

export type UnsupportedSettingsException =
  typeof UnsupportedSettingsException.Type;

export const DescribeRegionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    RegionName: Schema_optionalKey(RegionName),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeRegionsRequest = typeof DescribeRegionsRequest.Type;

export const RegionsInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrimaryRegion: Schema_optionalKey(RegionName),
    AdditionalRegions: Schema_optionalKey(Schema_Array(RegionName)),
  }).annotate({ identifier: "RegionsInfo" }),
);

export type RegionsInfo = typeof RegionsInfo.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: ResourceId,
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const CancelSchemaExtensionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      SchemaExtensionId: SchemaExtensionId,
    }),
);

export type CancelSchemaExtensionRequest =
  typeof CancelSchemaExtensionRequest.Type;

export const StartSchemaExtensionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaExtensionId: Schema_optionalKey(SchemaExtensionId),
  }),
);

export type StartSchemaExtensionResult = typeof StartSchemaExtensionResult.Type;

export const DirectorySizeUpdateSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectorySize: Schema_optionalKey(DirectorySize),
    }).annotate({ identifier: "DirectorySizeUpdateSettings" }),
);

export type DirectorySizeUpdateSettings =
  typeof DirectorySizeUpdateSettings.Type;

export const CreateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    Alias: AliasName,
  }),
);

export type CreateAliasRequest = typeof CreateAliasRequest.Type;

export const CreateAliasResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    Alias: Schema_optionalKey(AliasName),
  }),
);

export type CreateAliasResult = typeof CreateAliasResult.Type;

export const DeleteConditionalForwarderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      RemoteDomainName: RemoteDomainName,
    }),
  );

export type DeleteConditionalForwarderRequest =
  typeof DeleteConditionalForwarderRequest.Type;

export const DescribeConditionalForwardersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      RemoteDomainNames: Schema_optionalKey(Schema_Array(RemoteDomainName)),
    }),
  );

export type DescribeConditionalForwardersRequest =
  typeof DescribeConditionalForwardersRequest.Type;

export const CreateConditionalForwarderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      RemoteDomainName: RemoteDomainName,
      DnsIpAddrs: Schema_optionalKey(
        Schema_Array(IpAddr).annotate({ default: [] }),
      ),
      DnsIpv6Addrs: Schema_optionalKey(Schema_Array(Ipv6Addr)),
    }),
  );

export type CreateConditionalForwarderRequest =
  typeof CreateConditionalForwarderRequest.Type;

export const UpdateConditionalForwarderRequest =
  CreateConditionalForwarderRequest;

export type UpdateConditionalForwarderRequest =
  typeof UpdateConditionalForwarderRequest.Type;

export const NetworkUpdateSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkType: Schema_optionalKey(NetworkType),
    CustomerDnsIpsV6: Schema_optionalKey(Schema_Array(Ipv6Addr)),
  }).annotate({ identifier: "NetworkUpdateSettings" }),
);

export type NetworkUpdateSettings = typeof NetworkUpdateSettings.Type;

export const HybridAdministratorAccountUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecretArn: SecretArn,
    }).annotate({ identifier: "HybridAdministratorAccountUpdate" }),
  );

export type HybridAdministratorAccountUpdate =
  typeof HybridAdministratorAccountUpdate.Type;

export const DeleteADAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssessmentId: AssessmentId,
  }),
);

export type DeleteADAssessmentRequest = typeof DeleteADAssessmentRequest.Type;

export const DeleteADAssessmentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssessmentId: Schema_optionalKey(AssessmentId),
  }),
);

export type DeleteADAssessmentResult = typeof DeleteADAssessmentResult.Type;

export const DescribeADAssessmentRequest = DeleteADAssessmentRequest;

export type DescribeADAssessmentRequest =
  typeof DescribeADAssessmentRequest.Type;

export const StartADAssessmentResult = DeleteADAssessmentResult;

export type StartADAssessmentResult = typeof StartADAssessmentResult.Type;

export const UpdateHybridADResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    AssessmentId: Schema_optionalKey(AssessmentId),
  }),
);

export type UpdateHybridADResult = typeof UpdateHybridADResult.Type;

export const AssessmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssessmentId: Schema_optionalKey(AssessmentId),
    DirectoryId: Schema_optionalKey(DirectoryId),
    DnsName: Schema_optionalKey(DirectoryName),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(Schema_String),
    CustomerDnsIps: Schema_optionalKey(
      Schema_Array(IpAddr).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    ),
    ReportType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AssessmentSummary" }),
);

export type AssessmentSummary = typeof AssessmentSummary.Type;

export const CreateLogSubscriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      LogGroupName: LogGroupName,
    }),
);

export type CreateLogSubscriptionRequest =
  typeof CreateLogSubscriptionRequest.Type;

export const LogSubscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    LogGroupName: Schema_optionalKey(LogGroupName),
    SubscriptionCreatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LogSubscription" }),
);

export type LogSubscription = typeof LogSubscription.Type;

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    Name: Schema_optionalKey(SnapshotName),
  }),
);

export type CreateSnapshotRequest = typeof CreateSnapshotRequest.Type;

export const CreateSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotId: Schema_optionalKey(SnapshotId),
  }),
);

export type CreateSnapshotResult = typeof CreateSnapshotResult.Type;

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotId: SnapshotId,
  }),
);

export type DeleteSnapshotRequest = typeof DeleteSnapshotRequest.Type;

export const DeleteSnapshotResult = CreateSnapshotResult;

export type DeleteSnapshotResult = typeof DeleteSnapshotResult.Type;

export const DescribeSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    SnapshotIds: Schema_optionalKey(Schema_Array(SnapshotId)),
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type DescribeSnapshotsRequest = typeof DescribeSnapshotsRequest.Type;

export const RestoreFromSnapshotRequest = DeleteSnapshotRequest;

export type RestoreFromSnapshotRequest = typeof RestoreFromSnapshotRequest.Type;

export const CreateTrustRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    RemoteDomainName: RemoteDomainName,
    TrustPassword: TrustPassword,
    TrustDirection: TrustDirection,
    TrustType: Schema_optionalKey(TrustType),
    ConditionalForwarderIpAddrs: Schema_optionalKey(Schema_Array(IpAddr)),
    ConditionalForwarderIpv6Addrs: Schema_optionalKey(Schema_Array(Ipv6Addr)),
    SelectiveAuth: Schema_optionalKey(SelectiveAuth),
  }),
);

export type CreateTrustRequest = typeof CreateTrustRequest.Type;

export const CreateTrustResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrustId: Schema_optionalKey(TrustId),
  }),
);

export type CreateTrustResult = typeof CreateTrustResult.Type;

export const DeleteTrustRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrustId: TrustId,
    DeleteAssociatedConditionalForwarder: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteTrustRequest = typeof DeleteTrustRequest.Type;

export const DeleteTrustResult = CreateTrustResult;

export type DeleteTrustResult = typeof DeleteTrustResult.Type;

export const DescribeTrustsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    TrustIds: Schema_optionalKey(Schema_Array(TrustId)),
    NextToken: Schema_optionalKey(Schema_String),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type DescribeTrustsRequest = typeof DescribeTrustsRequest.Type;

export const UpdateTrustRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrustId: TrustId,
    SelectiveAuth: Schema_optionalKey(SelectiveAuth),
  }),
);

export type UpdateTrustRequest = typeof UpdateTrustRequest.Type;

export const UpdateTrustResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RequestId: Schema_optionalKey(RequestId),
    TrustId: Schema_optionalKey(TrustId),
  }),
);

export type UpdateTrustResult = typeof UpdateTrustResult.Type;

export const VerifyTrustRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrustId: TrustId,
  }),
);

export type VerifyTrustRequest = typeof VerifyTrustRequest.Type;

export const VerifyTrustResult = CreateTrustResult;

export type VerifyTrustResult = typeof VerifyTrustResult.Type;

export const DeregisterCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      CertificateId: CertificateId,
    }),
);

export type DeregisterCertificateRequest =
  typeof DeregisterCertificateRequest.Type;

export const DescribeCertificateRequest = DeregisterCertificateRequest;

export type DescribeCertificateRequest = typeof DescribeCertificateRequest.Type;

export const RegisterCertificateResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateId: Schema_optionalKey(CertificateId),
  }),
);

export type RegisterCertificateResult = typeof RegisterCertificateResult.Type;

export const DeregisterEventTopicRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      TopicName: TopicName,
    }),
);

export type DeregisterEventTopicRequest =
  typeof DeregisterEventTopicRequest.Type;

export const DescribeEventTopicsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    TopicNames: Schema_optionalKey(Schema_Array(TopicName)),
  }),
);

export type DescribeEventTopicsRequest = typeof DescribeEventTopicsRequest.Type;

export const RegisterEventTopicRequest = DeregisterEventTopicRequest;

export type RegisterEventTopicRequest = typeof RegisterEventTopicRequest.Type;

export const EnableCAEnrollmentPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      PcaConnectorArn: PcaConnectorArn,
    }),
);

export type EnableCAEnrollmentPolicyRequest =
  typeof EnableCAEnrollmentPolicyRequest.Type;

export const DescribeCAEnrollmentPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(DirectoryId),
      PcaConnectorArn: Schema_optionalKey(PcaConnectorArn),
      CaEnrollmentPolicyStatus: Schema_optionalKey(CaEnrollmentPolicyStatus),
      LastUpdatedDateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CaEnrollmentPolicyStatusReason: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeCAEnrollmentPolicyResult =
  typeof DescribeCAEnrollmentPolicyResult.Type;

export const DescribeClientAuthenticationSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      Type: Schema_optionalKey(ClientAuthenticationType),
      NextToken: Schema_optionalKey(Schema_String),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
  );

export type DescribeClientAuthenticationSettingsRequest =
  typeof DescribeClientAuthenticationSettingsRequest.Type;

export const DisableClientAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      Type: ClientAuthenticationType,
    }),
  );

export type DisableClientAuthenticationRequest =
  typeof DisableClientAuthenticationRequest.Type;

export const EnableClientAuthenticationRequest =
  DisableClientAuthenticationRequest;

export type EnableClientAuthenticationRequest =
  typeof EnableClientAuthenticationRequest.Type;

export const DescribeDirectoryDataAccessResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataAccessStatus: Schema_optionalKey(DataAccessStatus),
    }),
  );

export type DescribeDirectoryDataAccessResult =
  typeof DescribeDirectoryDataAccessResult.Type;

export const DescribeDomainControllersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      DomainControllerIds: Schema_optionalKey(Schema_Array(DomainControllerId)),
      NextToken: Schema_optionalKey(Schema_String),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  );

export type DescribeDomainControllersRequest =
  typeof DescribeDomainControllersRequest.Type;

export const DescribeHybridADUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      UpdateType: Schema_optionalKey(HybridUpdateType),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeHybridADUpdateRequest =
  typeof DescribeHybridADUpdateRequest.Type;

export const DescribeLDAPSSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      Type: Schema_optionalKey(LDAPSType),
      NextToken: Schema_optionalKey(Schema_String),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
);

export type DescribeLDAPSSettingsRequest =
  typeof DescribeLDAPSSettingsRequest.Type;

export const DisableLDAPSRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    Type: LDAPSType,
  }),
);

export type DisableLDAPSRequest = typeof DisableLDAPSRequest.Type;

export const EnableLDAPSRequest = DisableLDAPSRequest;

export type EnableLDAPSRequest = typeof EnableLDAPSRequest.Type;

export const DescribeSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    Status: Schema_optionalKey(DirectoryConfigurationStatus),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeSettingsRequest = typeof DescribeSettingsRequest.Type;

export const DirectoryConfigurationSettingRequestDetailedStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, DirectoryConfigurationStatus).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(32),
        ),
      ).annotate({
        identifier: "DirectoryConfigurationSettingRequestDetailedStatus",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type DirectoryConfigurationSettingRequestDetailedStatus =
  typeof DirectoryConfigurationSettingRequestDetailedStatus.Type;

export const DescribeUpdateDirectoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      UpdateType: UpdateType,
      RegionName: Schema_optionalKey(RegionName),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeUpdateDirectoryRequest =
  typeof DescribeUpdateDirectoryRequest.Type;

export const DisableSsoRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    UserName: Schema_optionalKey(UserName),
    Password: Schema_optionalKey(ConnectPassword),
  }),
);

export type DisableSsoRequest = typeof DisableSsoRequest.Type;

export const EnableSsoRequest = DisableSsoRequest;

export type EnableSsoRequest = typeof EnableSsoRequest.Type;

export const GetDirectoryLimitsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryLimits: Schema_optionalKey(DirectoryLimits),
  }),
);

export type GetDirectoryLimitsResult = typeof GetDirectoryLimitsResult.Type;

export const GetSnapshotLimitsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotLimits: Schema_optionalKey(SnapshotLimits),
  }),
);

export type GetSnapshotLimitsResult = typeof GetSnapshotLimitsResult.Type;

export const RemoveIpRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    CidrIps: Schema_optionalKey(Schema_Array(CidrIp).annotate({ default: [] })),
    CidrIpv6s: Schema_optionalKey(Schema_Array(CidrIpv6)),
  }),
);

export type RemoveIpRoutesRequest = typeof RemoveIpRoutesRequest.Type;

export const IpRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CidrIp: Schema_optionalKey(CidrIp),
    CidrIpv6: Schema_optionalKey(CidrIpv6),
    Description: Schema_optionalKey(Description),
  }).annotate({ identifier: "IpRoute" }),
);

export type IpRoute = typeof IpRoute.Type;

export const RemoveTagsFromResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceId: ResourceId,
      TagKeys: Schema_Array(TagKey),
    }),
);

export type RemoveTagsFromResourceRequest =
  typeof RemoveTagsFromResourceRequest.Type;

export const ResetUserPasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    UserName: CustomerUserName,
    NewPassword: UserPassword,
  }),
);

export type ResetUserPasswordRequest = typeof ResetUserPasswordRequest.Type;

export const StartSchemaExtensionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      CreateSnapshotBeforeSchemaExtension: Schema_Boolean.annotate({
        default: false,
      }),
      LdifContent: LdifContent,
      Description: Description,
    }),
);

export type StartSchemaExtensionRequest =
  typeof StartSchemaExtensionRequest.Type;

export const SharedDirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OwnerAccountId: Schema_optionalKey(CustomerId),
    OwnerDirectoryId: Schema_optionalKey(DirectoryId),
    ShareMethod: Schema_optionalKey(ShareMethod),
    SharedAccountId: Schema_optionalKey(CustomerId),
    SharedDirectoryId: Schema_optionalKey(DirectoryId),
    ShareStatus: Schema_optionalKey(ShareStatus),
    ShareNotes: Schema_optionalKey(Notes),
    CreatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SharedDirectory" }),
);

export type SharedDirectory = typeof SharedDirectory.Type;

export const DirectoryVpcSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcId: VpcId,
    SubnetIds: Schema_Array(SubnetId),
  }).annotate({ identifier: "DirectoryVpcSettings" }),
);

export type DirectoryVpcSettings = typeof DirectoryVpcSettings.Type;

export const DirectoryConnectSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcId: VpcId,
    SubnetIds: Schema_Array(SubnetId),
    CustomerDnsIps: Schema_optionalKey(
      Schema_Array(IpAddr).annotate({ default: [] }),
    ),
    CustomerDnsIpsV6: Schema_optionalKey(Schema_Array(Ipv6Addr)),
    CustomerUserName: UserName,
  }).annotate({ identifier: "DirectoryConnectSettings" }),
);

export type DirectoryConnectSettings = typeof DirectoryConnectSettings.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(AttributeName),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const DirectoryVpcSettingsDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VpcId: Schema_optionalKey(VpcId),
      SubnetIds: Schema_optionalKey(Schema_Array(SubnetId)),
      SecurityGroupId: Schema_optionalKey(SecurityGroupId),
      AvailabilityZones: Schema_optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "DirectoryVpcSettingsDescription" }),
);

export type DirectoryVpcSettingsDescription =
  typeof DirectoryVpcSettingsDescription.Type;

export const DirectoryConnectSettingsDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcId: Schema_optionalKey(VpcId),
      SubnetIds: Schema_optionalKey(Schema_Array(SubnetId)),
      CustomerUserName: Schema_optionalKey(UserName),
      SecurityGroupId: Schema_optionalKey(SecurityGroupId),
      AvailabilityZones: Schema_optionalKey(Schema_Array(Schema_String)),
      ConnectIps: Schema_optionalKey(Schema_Array(IpAddr)),
      ConnectIpsV6: Schema_optionalKey(Schema_Array(Ipv6Addr)),
    }).annotate({ identifier: "DirectoryConnectSettingsDescription" }),
  );

export type DirectoryConnectSettingsDescription =
  typeof DirectoryConnectSettingsDescription.Type;

export const Assessment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssessmentId: Schema_optionalKey(AssessmentId),
    DirectoryId: Schema_optionalKey(DirectoryId),
    DnsName: Schema_optionalKey(DirectoryName),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(Schema_String),
    StatusCode: Schema_optionalKey(Schema_String),
    StatusReason: Schema_optionalKey(Schema_String),
    CustomerDnsIps: Schema_optionalKey(
      Schema_Array(IpAddr).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    ),
    VpcId: Schema_optionalKey(VpcId),
    SubnetIds: Schema_optionalKey(Schema_Array(SubnetId)),
    SecurityGroupIds: Schema_optionalKey(
      Schema_Array(SecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    SelfManagedInstanceIds: Schema_optionalKey(
      Schema_Array(AssessmentInstanceId).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
    ),
    ReportType: Schema_optionalKey(Schema_String),
    Version: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Assessment" }),
);

export type Assessment = typeof Assessment.Type;

export const HybridCustomerInstancesSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CustomerDnsIps: Schema_Array(IpAddr).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
      InstanceIds: Schema_Array(AssessmentInstanceId).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
    }).annotate({ identifier: "HybridCustomerInstancesSettings" }),
);

export type HybridCustomerInstancesSettings =
  typeof HybridCustomerInstancesSettings.Type;

export const HybridSettingsDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SelfManagedDnsIpAddrs: Schema_optionalKey(Schema_Array(IpAddr)),
    SelfManagedInstanceIds: Schema_optionalKey(
      Schema_Array(AssessmentInstanceId).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
    ),
  }).annotate({ identifier: "HybridSettingsDescription" }),
);

export type HybridSettingsDescription = typeof HybridSettingsDescription.Type;

export const HybridUpdateValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceIds: Schema_optionalKey(
      Schema_Array(AssessmentInstanceId).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
    ),
    DnsIps: Schema_optionalKey(
      Schema_Array(IpAddr).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    ),
  }).annotate({ identifier: "HybridUpdateValue" }),
);

export type HybridUpdateValue = typeof HybridUpdateValue.Type;

export const AssessmentReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainControllerIp: Schema_optionalKey(IpAddr),
    Validations: Schema_optionalKey(Schema_Array(AssessmentValidation)),
  }).annotate({ identifier: "AssessmentReport" }),
);

export type AssessmentReport = typeof AssessmentReport.Type;

export const CertificateInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateId: Schema_optionalKey(CertificateId),
    CommonName: Schema_optionalKey(Schema_String),
    State: Schema_optionalKey(CertificateState),
    ExpiryDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Type: Schema_optionalKey(CertificateType),
  }).annotate({ identifier: "CertificateInfo" }),
);

export type CertificateInfo = typeof CertificateInfo.Type;

export const ClientAuthenticationSettingInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Type: Schema_optionalKey(ClientAuthenticationType),
      Status: Schema_optionalKey(ClientAuthenticationStatus),
      LastUpdatedDateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ClientAuthenticationSettingInfo" }),
);

export type ClientAuthenticationSettingInfo =
  typeof ClientAuthenticationSettingInfo.Type;

export const ConditionalForwarder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RemoteDomainName: Schema_optionalKey(RemoteDomainName),
    DnsIpAddrs: Schema_optionalKey(Schema_Array(IpAddr)),
    DnsIpv6Addrs: Schema_optionalKey(Schema_Array(Ipv6Addr)),
    ReplicationScope: Schema_optionalKey(ReplicationScope),
  }).annotate({ identifier: "ConditionalForwarder" }),
);

export type ConditionalForwarder = typeof ConditionalForwarder.Type;

export const OSUpdateSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OSVersion: Schema_optionalKey(OSVersion),
  }).annotate({ identifier: "OSUpdateSettings" }),
);

export type OSUpdateSettings = typeof OSUpdateSettings.Type;

export const DomainController = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    DomainControllerId: Schema_optionalKey(DomainControllerId),
    DnsIpAddr: Schema_optionalKey(IpAddr),
    DnsIpv6Addr: Schema_optionalKey(Ipv6Addr),
    VpcId: Schema_optionalKey(VpcId),
    SubnetId: Schema_optionalKey(SubnetId),
    AvailabilityZone: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(DomainControllerStatus),
    StatusReason: Schema_optionalKey(Schema_String),
    LaunchTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StatusLastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DomainController" }),
);

export type DomainController = typeof DomainController.Type;

export const EventTopic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    TopicName: Schema_optionalKey(TopicName),
    TopicArn: Schema_optionalKey(Schema_String),
    CreatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(TopicStatus),
  }).annotate({ identifier: "EventTopic" }),
);

export type EventTopic = typeof EventTopic.Type;

export const LDAPSSettingInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LDAPSStatus: Schema_optionalKey(LDAPSStatus),
    LDAPSStatusReason: Schema_optionalKey(Schema_String),
    LastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LDAPSSettingInfo" }),
);

export type LDAPSSettingInfo = typeof LDAPSSettingInfo.Type;

export const Setting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: DirectoryConfigurationSettingName,
    Value: DirectoryConfigurationSettingValue,
  }).annotate({ identifier: "Setting" }),
);

export type Setting = typeof Setting.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    SnapshotId: Schema_optionalKey(SnapshotId),
    Type: Schema_optionalKey(SnapshotType),
    Name: Schema_optionalKey(SnapshotName),
    Status: Schema_optionalKey(SnapshotStatus),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Snapshot" }),
);

export type Snapshot = typeof Snapshot.Type;

export const Trust = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    TrustId: Schema_optionalKey(TrustId),
    RemoteDomainName: Schema_optionalKey(RemoteDomainName),
    TrustType: Schema_optionalKey(TrustType),
    TrustDirection: Schema_optionalKey(TrustDirection),
    TrustState: Schema_optionalKey(TrustState),
    CreatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StateLastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TrustStateReason: Schema_optionalKey(Schema_String),
    SelectiveAuth: Schema_optionalKey(SelectiveAuth),
  }).annotate({ identifier: "Trust" }),
);

export type Trust = typeof Trust.Type;

export const RadiusSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RadiusServers: Schema_optionalKey(Schema_Array(Server)),
    RadiusServersIpv6: Schema_optionalKey(Schema_Array(Server)),
    RadiusPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1025).annotate({
          expected: "a value greater than or equal to 1025",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    RadiusTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    RadiusRetries: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    SharedSecret: Schema_optionalKey(RadiusSharedSecret),
    AuthenticationProtocol: Schema_optionalKey(RadiusAuthenticationProtocol),
    DisplayLabel: Schema_optionalKey(RadiusDisplayLabel),
    UseSameUsername: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "RadiusSettings" }),
);

export type RadiusSettings = typeof RadiusSettings.Type;

export const IpRouteInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    CidrIp: Schema_optionalKey(CidrIp),
    CidrIpv6: Schema_optionalKey(CidrIpv6),
    IpRouteStatusMsg: Schema_optionalKey(IpRouteStatusMsg),
    AddedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IpRouteStatusReason: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Description),
  }).annotate({ identifier: "IpRouteInfo" }),
);

export type IpRouteInfo = typeof IpRouteInfo.Type;

export const SchemaExtensionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    SchemaExtensionId: Schema_optionalKey(SchemaExtensionId),
    Description: Schema_optionalKey(Description),
    SchemaExtensionStatus: Schema_optionalKey(SchemaExtensionStatus),
    SchemaExtensionStatusReason: Schema_optionalKey(Schema_String),
    StartDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SchemaExtensionInfo" }),
);

export type SchemaExtensionInfo = typeof SchemaExtensionInfo.Type;

export const ClientCertAuthSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OCSPUrl: Schema_optionalKey(OCSPUrl),
  }).annotate({ identifier: "ClientCertAuthSettings" }),
);

export type ClientCertAuthSettings = typeof ClientCertAuthSettings.Type;

export const ShareTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: TargetId,
    Type: TargetType,
  }).annotate({ identifier: "ShareTarget" }),
);

export type ShareTarget = typeof ShareTarget.Type;

export const UnshareTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: TargetId,
    Type: TargetType,
  }).annotate({ identifier: "UnshareTarget" }),
);

export type UnshareTarget = typeof UnshareTarget.Type;

export const ListADAssessmentsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Assessments: Schema_optionalKey(Schema_Array(AssessmentSummary)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListADAssessmentsResult = typeof ListADAssessmentsResult.Type;

export const ListLogSubscriptionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogSubscriptions: Schema_optionalKey(Schema_Array(LogSubscription)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListLogSubscriptionsResult = typeof ListLogSubscriptionsResult.Type;

export const SettingEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(DirectoryConfigurationSettingName),
    AllowedValues: Schema_optionalKey(Schema_String),
    AppliedValue: Schema_optionalKey(DirectoryConfigurationSettingValue),
    RequestedValue: Schema_optionalKey(DirectoryConfigurationSettingValue),
    RequestStatus: Schema_optionalKey(DirectoryConfigurationStatus),
    RequestDetailedStatus: Schema_optionalKey(
      DirectoryConfigurationSettingRequestDetailedStatus,
    ),
    RequestStatusMessage: Schema_optionalKey(Schema_String),
    LastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastRequestedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SettingEntry" }),
);

export type SettingEntry = typeof SettingEntry.Type;

export const AddIpRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    IpRoutes: Schema_Array(IpRoute),
    UpdateSecurityGroupForDirectoryControllers: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type AddIpRoutesRequest = typeof AddIpRoutesRequest.Type;

export const AcceptSharedDirectoryResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SharedDirectory: Schema_optionalKey(SharedDirectory),
    }),
);

export type AcceptSharedDirectoryResult =
  typeof AcceptSharedDirectoryResult.Type;

export const DescribeSharedDirectoriesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SharedDirectories: Schema_optionalKey(Schema_Array(SharedDirectory)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeSharedDirectoriesResult =
  typeof DescribeSharedDirectoriesResult.Type;

export const AddRegionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    RegionName: RegionName,
    VPCSettings: DirectoryVpcSettings,
  }),
);

export type AddRegionRequest = typeof AddRegionRequest.Type;

export const RegionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    RegionName: Schema_optionalKey(RegionName),
    RegionType: Schema_optionalKey(RegionType),
    Status: Schema_optionalKey(DirectoryStage),
    VpcSettings: Schema_optionalKey(DirectoryVpcSettings),
    DesiredNumberOfDomainControllers: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
    ),
    LaunchTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StatusLastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RegionDescription" }),
);

export type RegionDescription = typeof RegionDescription.Type;

export const AssessmentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomerDnsIps: Schema_Array(IpAddr).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(2),
    ),
    DnsName: DirectoryName,
    VpcSettings: DirectoryVpcSettings,
    InstanceIds: Schema_Array(AssessmentInstanceId).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(2),
    ),
    SecurityGroupIds: Schema_optionalKey(
      Schema_Array(SecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "AssessmentConfiguration" }),
);

export type AssessmentConfiguration = typeof AssessmentConfiguration.Type;

export const AddTagsToResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: ResourceId,
    Tags: Schema_Array(Tag),
  }),
);

export type AddTagsToResourceRequest = typeof AddTagsToResourceRequest.Type;

export const ConnectDirectoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: DirectoryName,
    ShortName: Schema_optionalKey(DirectoryShortName),
    Password: ConnectPassword,
    Description: Schema_optionalKey(Description),
    Size: DirectorySize,
    ConnectSettings: DirectoryConnectSettings,
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    NetworkType: Schema_optionalKey(NetworkType),
  }),
);

export type ConnectDirectoryRequest = typeof ConnectDirectoryRequest.Type;

export const CreateDirectoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: DirectoryName,
    ShortName: Schema_optionalKey(DirectoryShortName),
    Password: Password,
    Description: Schema_optionalKey(Description),
    Size: DirectorySize,
    VpcSettings: Schema_optionalKey(DirectoryVpcSettings),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    NetworkType: Schema_optionalKey(NetworkType),
  }),
);

export type CreateDirectoryRequest = typeof CreateDirectoryRequest.Type;

export const CreateHybridADRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecretArn: SecretArn,
    AssessmentId: AssessmentId,
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateHybridADRequest = typeof CreateHybridADRequest.Type;

export const CreateMicrosoftADRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: DirectoryName,
    ShortName: Schema_optionalKey(DirectoryShortName),
    Password: Password,
    Description: Schema_optionalKey(Description),
    VpcSettings: DirectoryVpcSettings,
    Edition: Schema_optionalKey(DirectoryEdition),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    NetworkType: Schema_optionalKey(NetworkType),
  }),
);

export type CreateMicrosoftADRequest = typeof CreateMicrosoftADRequest.Type;

export const ListTagsForResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceResult = typeof ListTagsForResourceResult.Type;

export const CreateComputerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    ComputerName: ComputerName,
    Password: ComputerPassword,
    OrganizationalUnitDistinguishedName:
      Schema_optionalKey(OrganizationalUnitDN),
    ComputerAttributes: Schema_optionalKey(Schema_Array(Attribute)),
  }),
);

export type CreateComputerRequest = typeof CreateComputerRequest.Type;

export const Computer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputerId: Schema_optionalKey(SID),
    ComputerName: Schema_optionalKey(ComputerName),
    ComputerAttributes: Schema_optionalKey(Schema_Array(Attribute)),
  }).annotate({ identifier: "Computer" }),
);

export type Computer = typeof Computer.Type;

export const UpdateHybridADRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    HybridAdministratorAccountUpdate: Schema_optionalKey(
      HybridAdministratorAccountUpdate,
    ),
    SelfManagedInstancesSettings: Schema_optionalKey(
      HybridCustomerInstancesSettings,
    ),
  }),
);

export type UpdateHybridADRequest = typeof UpdateHybridADRequest.Type;

export const HybridUpdateInfoEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(UpdateStatus),
    StatusReason: Schema_optionalKey(Schema_String),
    InitiatedBy: Schema_optionalKey(Schema_String),
    NewValue: Schema_optionalKey(HybridUpdateValue),
    PreviousValue: Schema_optionalKey(HybridUpdateValue),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AssessmentId: Schema_optionalKey(AssessmentId),
  }).annotate({ identifier: "HybridUpdateInfoEntry" }),
);

export type HybridUpdateInfoEntry = typeof HybridUpdateInfoEntry.Type;

export const DescribeADAssessmentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Assessment: Schema_optionalKey(Assessment),
    AssessmentReports: Schema_optionalKey(Schema_Array(AssessmentReport)),
  }),
);

export type DescribeADAssessmentResult = typeof DescribeADAssessmentResult.Type;

export const ListCertificatesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    CertificatesInfo: Schema_optionalKey(Schema_Array(CertificateInfo)),
  }),
);

export type ListCertificatesResult = typeof ListCertificatesResult.Type;

export const DescribeClientAuthenticationSettingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientAuthenticationSettingsInfo: Schema_optionalKey(
        Schema_Array(ClientAuthenticationSettingInfo),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeClientAuthenticationSettingsResult =
  typeof DescribeClientAuthenticationSettingsResult.Type;

export const DescribeConditionalForwardersResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConditionalForwarders: Schema_optionalKey(
        Schema_Array(ConditionalForwarder),
      ),
    }),
  );

export type DescribeConditionalForwardersResult =
  typeof DescribeConditionalForwardersResult.Type;

export const UpdateDirectorySetupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      UpdateType: UpdateType,
      OSUpdateSettings: Schema_optionalKey(OSUpdateSettings),
      DirectorySizeUpdateSettings: Schema_optionalKey(
        DirectorySizeUpdateSettings,
      ),
      NetworkUpdateSettings: Schema_optionalKey(NetworkUpdateSettings),
      CreateSnapshotBeforeUpdate: Schema_optionalKey(Schema_Boolean),
    }),
);

export type UpdateDirectorySetupRequest =
  typeof UpdateDirectorySetupRequest.Type;

export const UpdateValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OSUpdateSettings: Schema_optionalKey(OSUpdateSettings),
  }).annotate({ identifier: "UpdateValue" }),
);

export type UpdateValue = typeof UpdateValue.Type;

export const DescribeDomainControllersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainControllers: Schema_optionalKey(Schema_Array(DomainController)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeDomainControllersResult =
  typeof DescribeDomainControllersResult.Type;

export const DescribeEventTopicsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventTopics: Schema_optionalKey(Schema_Array(EventTopic)),
  }),
);

export type DescribeEventTopicsResult = typeof DescribeEventTopicsResult.Type;

export const DescribeLDAPSSettingsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LDAPSSettingsInfo: Schema_optionalKey(Schema_Array(LDAPSSettingInfo)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeLDAPSSettingsResult =
  typeof DescribeLDAPSSettingsResult.Type;

export const UpdateSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    Settings: Schema_Array(Setting),
  }),
);

export type UpdateSettingsRequest = typeof UpdateSettingsRequest.Type;

export const DescribeSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Snapshots: Schema_optionalKey(Schema_Array(Snapshot)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeSnapshotsResult = typeof DescribeSnapshotsResult.Type;

export const DescribeTrustsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Trusts: Schema_optionalKey(Schema_Array(Trust)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeTrustsResult = typeof DescribeTrustsResult.Type;

export const EnableRadiusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    RadiusSettings: RadiusSettings,
  }),
);

export type EnableRadiusRequest = typeof EnableRadiusRequest.Type;

export const UpdateRadiusRequest = EnableRadiusRequest;

export type UpdateRadiusRequest = typeof UpdateRadiusRequest.Type;

export const OwnerDirectoryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    AccountId: Schema_optionalKey(CustomerId),
    DnsIpAddrs: Schema_optionalKey(Schema_Array(IpAddr)),
    DnsIpv6Addrs: Schema_optionalKey(Schema_Array(Ipv6Addr)),
    VpcSettings: Schema_optionalKey(DirectoryVpcSettingsDescription),
    RadiusSettings: Schema_optionalKey(RadiusSettings),
    RadiusStatus: Schema_optionalKey(RadiusStatus),
    NetworkType: Schema_optionalKey(NetworkType),
  }).annotate({ identifier: "OwnerDirectoryDescription" }),
);

export type OwnerDirectoryDescription = typeof OwnerDirectoryDescription.Type;

export const ListIpRoutesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpRoutesInfo: Schema_optionalKey(Schema_Array(IpRouteInfo)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListIpRoutesResult = typeof ListIpRoutesResult.Type;

export const ListSchemaExtensionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaExtensionsInfo: Schema_optionalKey(Schema_Array(SchemaExtensionInfo)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListSchemaExtensionsResult = typeof ListSchemaExtensionsResult.Type;

export const RegisterCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    CertificateData: CertificateData,
    Type: Schema_optionalKey(CertificateType),
    ClientCertAuthSettings: Schema_optionalKey(ClientCertAuthSettings),
  }),
);

export type RegisterCertificateRequest = typeof RegisterCertificateRequest.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateId: Schema_optionalKey(CertificateId),
    State: Schema_optionalKey(CertificateState),
    StateReason: Schema_optionalKey(Schema_String),
    CommonName: Schema_optionalKey(Schema_String),
    RegisteredDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpiryDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Type: Schema_optionalKey(CertificateType),
    ClientCertAuthSettings: Schema_optionalKey(ClientCertAuthSettings),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = typeof Certificate.Type;

export const ShareDirectoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    ShareNotes: Schema_optionalKey(Notes),
    ShareTarget: ShareTarget,
    ShareMethod: ShareMethod,
  }),
);

export type ShareDirectoryRequest = typeof ShareDirectoryRequest.Type;

export const UnshareDirectoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    UnshareTarget: UnshareTarget,
  }),
);

export type UnshareDirectoryRequest = typeof UnshareDirectoryRequest.Type;

export const DescribeSettingsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    SettingEntries: Schema_optionalKey(Schema_Array(SettingEntry)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeSettingsResult = typeof DescribeSettingsResult.Type;

export const DescribeRegionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegionsDescription: Schema_optionalKey(Schema_Array(RegionDescription)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeRegionsResult = typeof DescribeRegionsResult.Type;

export const StartADAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssessmentConfiguration: Schema_optionalKey(AssessmentConfiguration),
    DirectoryId: Schema_optionalKey(DirectoryId),
  }),
);

export type StartADAssessmentRequest = typeof StartADAssessmentRequest.Type;

export const CreateComputerResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Computer: Schema_optionalKey(Computer),
  }),
);

export type CreateComputerResult = typeof CreateComputerResult.Type;

export const HybridUpdateActivities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SelfManagedInstances: Schema_optionalKey(
      Schema_Array(HybridUpdateInfoEntry),
    ),
    HybridAdministratorAccount: Schema_optionalKey(
      Schema_Array(HybridUpdateInfoEntry),
    ),
  }).annotate({ identifier: "HybridUpdateActivities" }),
);

export type HybridUpdateActivities = typeof HybridUpdateActivities.Type;

export const UpdateInfoEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_optionalKey(RegionName),
    Status: Schema_optionalKey(UpdateStatus),
    StatusReason: Schema_optionalKey(Schema_String),
    InitiatedBy: Schema_optionalKey(Schema_String),
    NewValue: Schema_optionalKey(UpdateValue),
    PreviousValue: Schema_optionalKey(UpdateValue),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "UpdateInfoEntry" }),
);

export type UpdateInfoEntry = typeof UpdateInfoEntry.Type;

export const DirectoryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    Name: Schema_optionalKey(DirectoryName),
    ShortName: Schema_optionalKey(DirectoryShortName),
    Size: Schema_optionalKey(DirectorySize),
    Edition: Schema_optionalKey(DirectoryEdition),
    Alias: Schema_optionalKey(AliasName),
    AccessUrl: Schema_optionalKey(AccessUrl),
    Description: Schema_optionalKey(Description),
    DnsIpAddrs: Schema_optionalKey(Schema_Array(IpAddr)),
    DnsIpv6Addrs: Schema_optionalKey(Schema_Array(Ipv6Addr)),
    Stage: Schema_optionalKey(DirectoryStage),
    ShareStatus: Schema_optionalKey(ShareStatus),
    ShareMethod: Schema_optionalKey(ShareMethod),
    ShareNotes: Schema_optionalKey(Notes),
    LaunchTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StageLastUpdatedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Type: Schema_optionalKey(DirectoryType),
    VpcSettings: Schema_optionalKey(DirectoryVpcSettingsDescription),
    ConnectSettings: Schema_optionalKey(DirectoryConnectSettingsDescription),
    RadiusSettings: Schema_optionalKey(RadiusSettings),
    RadiusStatus: Schema_optionalKey(RadiusStatus),
    StageReason: Schema_optionalKey(Schema_String),
    SsoEnabled: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    DesiredNumberOfDomainControllers: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
    ),
    OwnerDirectoryDescription: Schema_optionalKey(OwnerDirectoryDescription),
    RegionsInfo: Schema_optionalKey(RegionsInfo),
    OsVersion: Schema_optionalKey(OSVersion),
    HybridSettings: Schema_optionalKey(HybridSettingsDescription),
    NetworkType: Schema_optionalKey(NetworkType),
  }).annotate({ identifier: "DirectoryDescription" }),
);

export type DirectoryDescription = typeof DirectoryDescription.Type;

export const DescribeCertificateResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Certificate: Schema_optionalKey(Certificate),
  }),
);

export type DescribeCertificateResult = typeof DescribeCertificateResult.Type;

export const DescribeHybridADUpdateResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdateActivities: Schema_optionalKey(HybridUpdateActivities),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeHybridADUpdateResult =
  typeof DescribeHybridADUpdateResult.Type;

export const DescribeUpdateDirectoryResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdateActivities: Schema_optionalKey(Schema_Array(UpdateInfoEntry)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeUpdateDirectoryResult =
  typeof DescribeUpdateDirectoryResult.Type;

export const DescribeDirectoriesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryDescriptions: Schema_optionalKey(
      Schema_Array(DirectoryDescription),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeDirectoriesResult = typeof DescribeDirectoriesResult.Type;
