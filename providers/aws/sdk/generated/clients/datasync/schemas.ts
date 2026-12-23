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
  Literal,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z0-9]{5}(-[A-Z0-9]{5}){4}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/subnet-[a-f0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}\\/[a-z0-9](-?[a-z0-9]){2,62}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\p{C}]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:storage-virtual-machine\\/fs-[0-9a-f]+\\/svm-[0-9a-f]{17,}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{0,104}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[_.A-Za-z0-9][-_.A-Za-z0-9]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]+$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\.\\(\\)\\$\\p{Zs}]+$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:[a-z\\-0-9]*:[0-9]{12}:accesspoint[/:][a-zA-Z0-9\\-.]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]+:[0-9]{12}:outpost[/:][a-zA-Z0-9\\-]{1,63}[/:]accesspoint[/:][a-zA-Z0-9\\-]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:::[a-zA-Z0-9.\\-_]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}|([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):logs:[a-z\\-0-9]+:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[\\-a-z]{0,}:ec2:[a-z\\-0-9]*:[0-9]{12}:network-interface\\/eni-[0-9a-f]+$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(((agent|task|location)\\/(agent|task|loc)-[a-z0-9]{17}(\\/execution\\/exec-[a-f0-9]{17})?)|(system\\/storage-system-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(\\/job\\/discovery-job-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?))$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$)|(^$)$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$)|(^$)$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252})?$", "u"),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z\\-0-9]+:[0-9]{12}:secret:.*|)$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):kms:[a-z\\-0-9]+:[0-9]{12}:key\\/.*|)$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@_/-]+|)$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9 _\\*\\?,\\|\\^\\-\\/#\\s\\(\\)\\+]*$",
      "u",
    ),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\s.,'?!:;\\/=|<>()-]*$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z_ \\-:\\*\\.\\\\/\\?-]*$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9-]{4,28}[a-z0-9]$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?!gcp-)[a-z][a-z0-9-]{2,30}[a-z0-9]$", "u"),
  ),
);

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    errorCode: optionalKey(Schema_String),
    datasyncErrorCode: optionalKey(Schema_String),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const InternalException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    errorCode: optionalKey(Schema_String),
  }),
);

export type InternalException = typeof InternalException.Type;

export const TaskExecutionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "TaskExecutionArn" }),
  ),
);

export type TaskExecutionArn = typeof TaskExecutionArn.Type;

export const ActivationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(29),
    schemaPattern_2.annotate({ identifier: "ActivationKey" }),
  ),
);

export type ActivationKey = typeof ActivationKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_4.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof VpcEndpointId.Type;

export const Ec2SubnetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "Ec2SubnetArn" }),
  ),
);

export type Ec2SubnetArn = typeof Ec2SubnetArn.Type;

export const Ec2SecurityGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "Ec2SecurityGroupArn" }),
  ),
);

export type Ec2SecurityGroupArn = typeof Ec2SecurityGroupArn.Type;

export const AgentArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "AgentArn" }),
  ),
);

export type AgentArn = typeof AgentArn.Type;

export const AzureBlobContainerUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(325),
    schemaPattern_8.annotate({ identifier: "AzureBlobContainerUrl" }),
  ),
);

export type AzureBlobContainerUrl = typeof AzureBlobContainerUrl.Type;

export const AzureBlobAuthenticationType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("SAS"), Literal("NONE"), Literal("OIDC")]).annotate({
      identifier: "AzureBlobAuthenticationType",
    }),
);

export type AzureBlobAuthenticationType =
  typeof AzureBlobAuthenticationType.Type;

export const AzureBlobType = /* @__PURE__ */ initializeSchema(() =>
  Literal("BLOCK").annotate({ identifier: "AzureBlobType" }),
);

export type AzureBlobType = typeof AzureBlobType.Type;

export const AzureAccessTier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HOT"), Literal("COOL"), Literal("ARCHIVE")]).annotate({
    identifier: "AzureAccessTier",
  }),
);

export type AzureAccessTier = typeof AzureAccessTier.Type;

export const AzureBlobSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_9.annotate({ identifier: "AzureBlobSubdirectory" }),
  ),
);

export type AzureBlobSubdirectory = typeof AzureBlobSubdirectory.Type;

export const LocationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "LocationArn" }),
  ),
);

export type LocationArn = typeof LocationArn.Type;

export const EfsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_11.annotate({ identifier: "EfsSubdirectory" }),
  ),
);

export type EfsSubdirectory = typeof EfsSubdirectory.Type;

export const EfsFilesystemArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "EfsFilesystemArn" }),
  ),
);

export type EfsFilesystemArn = typeof EfsFilesystemArn.Type;

export const EfsAccessPointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_13.annotate({ identifier: "EfsAccessPointArn" }),
  ),
);

export type EfsAccessPointArn = typeof EfsAccessPointArn.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_14.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const EfsInTransitEncryption = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("TLS1_2")]).annotate({
    identifier: "EfsInTransitEncryption",
  }),
);

export type EfsInTransitEncryption = typeof EfsInTransitEncryption.Type;

export const FsxFilesystemArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_15.annotate({ identifier: "FsxFilesystemArn" }),
  ),
);

export type FsxFilesystemArn = typeof FsxFilesystemArn.Type;

export const FsxLustreSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_16.annotate({ identifier: "FsxLustreSubdirectory" }),
  ),
);

export type FsxLustreSubdirectory = typeof FsxLustreSubdirectory.Type;

export const StorageVirtualMachineArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(162),
    schemaPattern_17.annotate({ identifier: "StorageVirtualMachineArn" }),
  ),
);

export type StorageVirtualMachineArn = typeof StorageVirtualMachineArn.Type;

export const FsxOntapSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_18.annotate({ identifier: "FsxOntapSubdirectory" }),
  ),
);

export type FsxOntapSubdirectory = typeof FsxOntapSubdirectory.Type;

export const FsxOpenZfsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_19.annotate({ identifier: "FsxOpenZfsSubdirectory" }),
  ),
);

export type FsxOpenZfsSubdirectory = typeof FsxOpenZfsSubdirectory.Type;

export const FsxWindowsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_16.annotate({ identifier: "FsxWindowsSubdirectory" }),
  ),
);

export type FsxWindowsSubdirectory = typeof FsxWindowsSubdirectory.Type;

export const SmbUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(104),
    schemaPattern_20.annotate({ identifier: "SmbUser" }),
  ),
);

export type SmbUser = typeof SmbUser.Type;

export const SmbDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(253),
    schemaPattern_21.annotate({ identifier: "SmbDomain" }),
  ),
);

export type SmbDomain = typeof SmbDomain.Type;

export const SmbPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(104),
    schemaPattern_22.annotate({ identifier: "SmbPassword" }),
  ),
);

export type SmbPassword = typeof SmbPassword.Type;

export const HdfsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_16.annotate({ identifier: "HdfsSubdirectory" }),
  ),
);

export type HdfsSubdirectory = typeof HdfsSubdirectory.Type;

export const KmsKeyProviderUri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_23.annotate({ identifier: "KmsKeyProviderUri" }),
  ),
);

export type KmsKeyProviderUri = typeof KmsKeyProviderUri.Type;

export const HdfsAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SIMPLE"), Literal("KERBEROS")]).annotate({
    identifier: "HdfsAuthenticationType",
  }),
);

export type HdfsAuthenticationType = typeof HdfsAuthenticationType.Type;

export const HdfsUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_24.annotate({ identifier: "HdfsUser" }),
  ),
);

export type HdfsUser = typeof HdfsUser.Type;

export const KerberosPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_25.annotate({ identifier: "KerberosPrincipal" }),
  ),
);

export type KerberosPrincipal = typeof KerberosPrincipal.Type;

export const KerberosKeytabFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(65536).annotate({ identifier: "KerberosKeytabFile" }),
  ),
);

export type KerberosKeytabFile = typeof KerberosKeytabFile.Type;

export const KerberosKrb5ConfFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(131072).annotate({ identifier: "KerberosKrb5ConfFile" }),
  ),
);

export type KerberosKrb5ConfFile = typeof KerberosKrb5ConfFile.Type;

export const NfsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_26.annotate({ identifier: "NfsSubdirectory" }),
  ),
);

export type NfsSubdirectory = typeof NfsSubdirectory.Type;

export const ServerHostname = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_27.annotate({ identifier: "ServerHostname" }),
  ),
);

export type ServerHostname = typeof ServerHostname.Type;

export const ObjectStorageServerProtocol = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("HTTPS"), Literal("HTTP")]).annotate({
      identifier: "ObjectStorageServerProtocol",
    }),
);

export type ObjectStorageServerProtocol =
  typeof ObjectStorageServerProtocol.Type;

export const S3Subdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_11.annotate({ identifier: "S3Subdirectory" }),
  ),
);

export type S3Subdirectory = typeof S3Subdirectory.Type;

export const ObjectStorageBucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_28.annotate({ identifier: "ObjectStorageBucketName" }),
  ),
);

export type ObjectStorageBucketName = typeof ObjectStorageBucketName.Type;

export const ObjectStorageAccessKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(200),
    schemaPattern_29.annotate({ identifier: "ObjectStorageAccessKey" }),
  ),
);

export type ObjectStorageAccessKey = typeof ObjectStorageAccessKey.Type;

export const ObjectStorageSecretKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(200),
    schemaPattern_29.annotate({ identifier: "ObjectStorageSecretKey" }),
  ),
);

export type ObjectStorageSecretKey = typeof ObjectStorageSecretKey.Type;

export const ObjectStorageCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(32768).annotate({ identifier: "ObjectStorageCertificate" }),
  ),
);

export type ObjectStorageCertificate = typeof ObjectStorageCertificate.Type;

export const S3BucketArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(268),
    schemaPattern_30.annotate({ identifier: "S3BucketArn" }),
  ),
);

export type S3BucketArn = typeof S3BucketArn.Type;

export const S3StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STANDARD"),
    Literal("STANDARD_IA"),
    Literal("ONEZONE_IA"),
    Literal("INTELLIGENT_TIERING"),
    Literal("GLACIER"),
    Literal("DEEP_ARCHIVE"),
    Literal("OUTPOSTS"),
    Literal("GLACIER_INSTANT_RETRIEVAL"),
  ]).annotate({ identifier: "S3StorageClass" }),
);

export type S3StorageClass = typeof S3StorageClass.Type;

export const SmbSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_16.annotate({ identifier: "SmbSubdirectory" }),
  ),
);

export type SmbSubdirectory = typeof SmbSubdirectory.Type;

export const SmbAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NTLM"), Literal("KERBEROS")]).annotate({
    identifier: "SmbAuthenticationType",
  }),
);

export type SmbAuthenticationType = typeof SmbAuthenticationType.Type;

export const ServerIpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(39),
    schemaPattern_31.annotate({ identifier: "ServerIpAddress" }),
  ),
);

export type ServerIpAddress = typeof ServerIpAddress.Type;

export const LogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(562),
    schemaPattern_32.annotate({ identifier: "LogGroupArn" }),
  ),
);

export type LogGroupArn = typeof LogGroupArn.Type;

export const TaskMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BASIC"), Literal("ENHANCED")]).annotate({
    identifier: "TaskMode",
  }),
);

export type TaskMode = typeof TaskMode.Type;

export const TaskArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_33.annotate({ identifier: "TaskArn" }),
  ),
);

export type TaskArn = typeof TaskArn.Type;

export const AgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ONLINE"), Literal("OFFLINE")]).annotate({
    identifier: "AgentStatus",
  }),
);

export type AgentStatus = typeof AgentStatus.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PUBLIC"),
    Literal("PRIVATE_LINK"),
    Literal("FIPS"),
    Literal("FIPS_PRIVATE_LINK"),
  ]).annotate({ identifier: "EndpointType" }),
);

export type EndpointType = typeof EndpointType.Type;

export const LocationUri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4360),
    schemaPattern_34.annotate({ identifier: "LocationUri" }),
  ),
);

export type LocationUri = typeof LocationUri.Type;

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("CREATING"),
    Literal("QUEUED"),
    Literal("RUNNING"),
    Literal("UNAVAILABLE"),
  ]).annotate({ identifier: "TaskStatus" }),
);

export type TaskStatus = typeof TaskStatus.Type;

export const NetworkInterfaceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_35.annotate({ identifier: "NetworkInterfaceArn" }),
  ),
);

export type NetworkInterfaceArn = typeof NetworkInterfaceArn.Type;

export const TaskExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("CANCELLING"),
    Literal("LAUNCHING"),
    Literal("PREPARING"),
    Literal("TRANSFERRING"),
    Literal("VERIFYING"),
    Literal("SUCCESS"),
    Literal("ERROR"),
  ]).annotate({ identifier: "TaskExecutionStatus" }),
);

export type TaskExecutionStatus = typeof TaskExecutionStatus.Type;

export const TaskExecutionFilesListedDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AtSource: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      AtDestinationForDelete: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "TaskExecutionFilesListedDetail" }),
);

export type TaskExecutionFilesListedDetail =
  typeof TaskExecutionFilesListedDetail.Type;

export const TaskExecutionFilesFailedDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Prepare: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Transfer: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Verify: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Delete: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "TaskExecutionFilesFailedDetail" }),
);

export type TaskExecutionFilesFailedDetail =
  typeof TaskExecutionFilesFailedDetail.Type;

export const TaskExecutionFoldersListedDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AtSource: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      AtDestinationForDelete: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "TaskExecutionFoldersListedDetail" }),
  );

export type TaskExecutionFoldersListedDetail =
  typeof TaskExecutionFoldersListedDetail.Type;

export const TaskExecutionFoldersFailedDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      List: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Prepare: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Transfer: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Verify: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Delete: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "TaskExecutionFoldersFailedDetail" }),
  );

export type TaskExecutionFoldersFailedDetail =
  typeof TaskExecutionFoldersFailedDetail.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(65535),
    schemaPattern_36.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_37.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof TaggableResourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_38.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const UpdatedEfsAccessPointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_39.annotate({ identifier: "UpdatedEfsAccessPointArn" }),
  ),
);

export type UpdatedEfsAccessPointArn = typeof UpdatedEfsAccessPointArn.Type;

export const UpdatedEfsIamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_40.annotate({ identifier: "UpdatedEfsIamRoleArn" }),
  ),
);

export type UpdatedEfsIamRoleArn = typeof UpdatedEfsIamRoleArn.Type;

export const UpdateSmbDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(253),
    schemaPattern_41.annotate({ identifier: "UpdateSmbDomain" }),
  ),
);

export type UpdateSmbDomain = typeof UpdateSmbDomain.Type;

export const AzureBlobSasToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_25.annotate({ identifier: "AzureBlobSasToken" }),
  ),
);

export type AzureBlobSasToken = typeof AzureBlobSasToken.Type;

export const SecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_42.annotate({ identifier: "SecretArn" }),
  ),
);

export type SecretArn = typeof SecretArn.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_43.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const IamRoleArnOrEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_44.annotate({ identifier: "IamRoleArnOrEmptyString" }),
  ),
);

export type IamRoleArnOrEmptyString = typeof IamRoleArnOrEmptyString.Type;

export const HdfsServerHostname = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_45.annotate({ identifier: "HdfsServerHostname" }),
  ),
);

export type HdfsServerHostname = typeof HdfsServerHostname.Type;

export const HdfsRpcProtection = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISABLED"),
    Literal("AUTHENTICATION"),
    Literal("INTEGRITY"),
    Literal("PRIVACY"),
  ]).annotate({ identifier: "HdfsRpcProtection" }),
);

export type HdfsRpcProtection = typeof HdfsRpcProtection.Type;

export const HdfsDataTransferProtection = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISABLED"),
    Literal("AUTHENTICATION"),
    Literal("INTEGRITY"),
    Literal("PRIVACY"),
  ]).annotate({ identifier: "HdfsDataTransferProtection" }),
);

export type HdfsDataTransferProtection = typeof HdfsDataTransferProtection.Type;

export const NfsVersion = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AUTOMATIC"),
    Literal("NFS3"),
    Literal("NFS4_0"),
    Literal("NFS4_1"),
    Literal("NFS4_2"),
  ]).annotate({ identifier: "NfsVersion" }),
);

export type NfsVersion = typeof NfsVersion.Type;

export const SmbVersion = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AUTOMATIC"),
    Literal("SMB2"),
    Literal("SMB3"),
    Literal("SMB1"),
    Literal("SMB2_0"),
  ]).annotate({ identifier: "SmbVersion" }),
);

export type SmbVersion = typeof SmbVersion.Type;

export const VerifyMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("POINT_IN_TIME_CONSISTENT"),
    Literal("ONLY_FILES_TRANSFERRED"),
    Literal("NONE"),
  ]).annotate({ identifier: "VerifyMode" }),
);

export type VerifyMode = typeof VerifyMode.Type;

export const OverwriteMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALWAYS"), Literal("NEVER")]).annotate({
    identifier: "OverwriteMode",
  }),
);

export type OverwriteMode = typeof OverwriteMode.Type;

export const Atime = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("BEST_EFFORT")]).annotate({
    identifier: "Atime",
  }),
);

export type Atime = typeof Atime.Type;

export const Mtime = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("PRESERVE")]).annotate({
    identifier: "Mtime",
  }),
);

export type Mtime = typeof Mtime.Type;

export const Uid = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NONE"),
    Literal("INT_VALUE"),
    Literal("NAME"),
    Literal("BOTH"),
  ]).annotate({ identifier: "Uid" }),
);

export type Uid = typeof Uid.Type;

export const Gid = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NONE"),
    Literal("INT_VALUE"),
    Literal("NAME"),
    Literal("BOTH"),
  ]).annotate({ identifier: "Gid" }),
);

export type Gid = typeof Gid.Type;

export const PreserveDeletedFiles = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PRESERVE"), Literal("REMOVE")]).annotate({
    identifier: "PreserveDeletedFiles",
  }),
);

export type PreserveDeletedFiles = typeof PreserveDeletedFiles.Type;

export const PreserveDevices = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("PRESERVE")]).annotate({
    identifier: "PreserveDevices",
  }),
);

export type PreserveDevices = typeof PreserveDevices.Type;

export const PosixPermissions = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("PRESERVE")]).annotate({
    identifier: "PosixPermissions",
  }),
);

export type PosixPermissions = typeof PosixPermissions.Type;

export const TaskQueueing = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "TaskQueueing",
  }),
);

export type TaskQueueing = typeof TaskQueueing.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OFF"), Literal("BASIC"), Literal("TRANSFER")]).annotate({
    identifier: "LogLevel",
  }),
);

export type LogLevel = typeof LogLevel.Type;

export const TransferMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CHANGED"), Literal("ALL")]).annotate({
    identifier: "TransferMode",
  }),
);

export type TransferMode = typeof TransferMode.Type;

export const SmbSecurityDescriptorCopyFlags = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("NONE"),
      Literal("OWNER_DACL"),
      Literal("OWNER_DACL_SACL"),
    ]).annotate({ identifier: "SmbSecurityDescriptorCopyFlags" }),
);

export type SmbSecurityDescriptorCopyFlags =
  typeof SmbSecurityDescriptorCopyFlags.Type;

export const ObjectTags = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PRESERVE"), Literal("NONE")]).annotate({
    identifier: "ObjectTags",
  }),
);

export type ObjectTags = typeof ObjectTags.Type;

export const ObjectMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PRESERVE"), Literal("NONE")]).annotate({
    identifier: "ObjectMetadata",
  }),
);

export type ObjectMetadata = typeof ObjectMetadata.Type;

export const FilterType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SIMPLE_PATTERN").annotate({ identifier: "FilterType" }),
);

export type FilterType = typeof FilterType.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(102400),
    schemaPattern_46.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const ScheduleExpressionCron = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_47.annotate({ identifier: "ScheduleExpressionCron" }),
  ),
);

export type ScheduleExpressionCron = typeof ScheduleExpressionCron.Type;

export const ScheduleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ScheduleStatus",
  }),
);

export type ScheduleStatus = typeof ScheduleStatus.Type;

export const ManifestAction = /* @__PURE__ */ initializeSchema(() =>
  Literal("TRANSFER").annotate({ identifier: "ManifestAction" }),
);

export type ManifestAction = typeof ManifestAction.Type;

export const ManifestFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("CSV").annotate({ identifier: "ManifestFormat" }),
);

export type ManifestFormat = typeof ManifestFormat.Type;

export const ReportOutputType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUMMARY_ONLY"), Literal("STANDARD")]).annotate({
    identifier: "ReportOutputType",
  }),
);

export type ReportOutputType = typeof ReportOutputType.Type;

export const ReportLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ERRORS_ONLY"), Literal("SUCCESSES_AND_ERRORS")]).annotate({
    identifier: "ReportLevel",
  }),
);

export type ReportLevel = typeof ReportLevel.Type;

export const ObjectVersionIds = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INCLUDE"), Literal("NONE")]).annotate({
    identifier: "ObjectVersionIds",
  }),
);

export type ObjectVersionIds = typeof ObjectVersionIds.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(15),
    schemaPattern_48.annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const AgentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "AgentVersion" }),
  ),
);

export type AgentVersion = typeof AgentVersion.Type;

export const ScheduleDisabledReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8192),
    schemaPattern_49.annotate({ identifier: "ScheduleDisabledReason" }),
  ),
);

export type ScheduleDisabledReason = typeof ScheduleDisabledReason.Type;

export const ScheduleDisabledBy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USER"), Literal("SERVICE")]).annotate({
    identifier: "ScheduleDisabledBy",
  }),
);

export type ScheduleDisabledBy = typeof ScheduleDisabledBy.Type;

export const PhaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING"), Literal("SUCCESS"), Literal("ERROR")]).annotate({
    identifier: "PhaseStatus",
  }),
);

export type PhaseStatus = typeof PhaseStatus.Type;

export const LocationFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LocationUri"),
    Literal("LocationType"),
    Literal("CreationTime"),
  ]).annotate({ identifier: "LocationFilterName" }),
);

export type LocationFilterName = typeof LocationFilterName.Type;

export const FilterAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_50.annotate({ identifier: "FilterAttributeValue" }),
  ),
);

export type FilterAttributeValue = typeof FilterAttributeValue.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Equals"),
    Literal("NotEquals"),
    Literal("In"),
    Literal("LessThanOrEqual"),
    Literal("LessThan"),
    Literal("GreaterThanOrEqual"),
    Literal("GreaterThan"),
    Literal("Contains"),
    Literal("NotContains"),
    Literal("BeginsWith"),
  ]).annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const TaskFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LocationId"), Literal("CreationTime")]).annotate({
    identifier: "TaskFilterName",
  }),
);

export type TaskFilterName = typeof TaskFilterName.Type;

export const AzureGuidString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_51.annotate({ identifier: "AzureGuidString" }),
  ),
);

export type AzureGuidString = typeof AzureGuidString.Type;

export const ProjectNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(30),
    schemaPattern_52.annotate({ identifier: "ProjectNameString" }),
  ),
);

export type ProjectNameString = typeof ProjectNameString.Type;

export const ProjectNumberString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20),
    schemaPattern_53.annotate({ identifier: "ProjectNumberString" }),
  ),
);

export type ProjectNumberString = typeof ProjectNumberString.Type;

export const GoogleIdentityFederationResourceString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(32),
      schemaPattern_54.annotate({
        identifier: "GoogleIdentityFederationResourceString",
      }),
    ),
  );

export type GoogleIdentityFederationResourceString =
  typeof GoogleIdentityFederationResourceString.Type;

export const S3ObjectVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_25.annotate({ identifier: "S3ObjectVersionId" }),
  ),
);

export type S3ObjectVersionId = typeof S3ObjectVersionId.Type;

export const CancelTaskExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskExecutionArn: TaskExecutionArn,
  }),
);

export type CancelTaskExecutionRequest = typeof CancelTaskExecutionRequest.Type;

export const DescribeTaskExecutionRequest = CancelTaskExecutionRequest;

export type DescribeTaskExecutionRequest =
  typeof DescribeTaskExecutionRequest.Type;

export const StartTaskExecutionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskExecutionArn: optionalKey(TaskExecutionArn),
  }),
);

export type StartTaskExecutionResponse = typeof StartTaskExecutionResponse.Type;

export const Ec2Config = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetArn: Ec2SubnetArn,
    SecurityGroupArns: Schema_Array(Ec2SecurityGroupArn).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "Ec2Config" }),
);

export type Ec2Config = typeof Ec2Config.Type;

export const CreateAgentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentArn: optionalKey(AgentArn),
  }),
);

export type CreateAgentResponse = typeof CreateAgentResponse.Type;

export const DeleteAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentArn: AgentArn,
  }),
);

export type DeleteAgentRequest = typeof DeleteAgentRequest.Type;

export const DescribeAgentRequest = DeleteAgentRequest;

export type DescribeAgentRequest = typeof DescribeAgentRequest.Type;

export const UpdateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentArn: AgentArn,
    Name: optionalKey(TagValue),
  }),
);

export type UpdateAgentRequest = typeof UpdateAgentRequest.Type;

export const OnPremConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentArns: Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
  }).annotate({ identifier: "OnPremConfig" }),
);

export type OnPremConfig = typeof OnPremConfig.Type;

export const CreateLocationAzureBlobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: optionalKey(LocationArn),
    }),
);

export type CreateLocationAzureBlobResponse =
  typeof CreateLocationAzureBlobResponse.Type;

export const CreateLocationEfsResponse = CreateLocationAzureBlobResponse;

export type CreateLocationEfsResponse = typeof CreateLocationEfsResponse.Type;

export const CreateLocationFsxLustreResponse = CreateLocationAzureBlobResponse;

export type CreateLocationFsxLustreResponse =
  typeof CreateLocationFsxLustreResponse.Type;

export const CreateLocationFsxOntapResponse = CreateLocationAzureBlobResponse;

export type CreateLocationFsxOntapResponse =
  typeof CreateLocationFsxOntapResponse.Type;

export const CreateLocationFsxOpenZfsResponse = CreateLocationAzureBlobResponse;

export type CreateLocationFsxOpenZfsResponse =
  typeof CreateLocationFsxOpenZfsResponse.Type;

export const CreateLocationFsxWindowsResponse = CreateLocationAzureBlobResponse;

export type CreateLocationFsxWindowsResponse =
  typeof CreateLocationFsxWindowsResponse.Type;

export const CreateLocationHdfsResponse = CreateLocationAzureBlobResponse;

export type CreateLocationHdfsResponse = typeof CreateLocationHdfsResponse.Type;

export const CreateLocationNfsResponse = CreateLocationAzureBlobResponse;

export type CreateLocationNfsResponse = typeof CreateLocationNfsResponse.Type;

export const CreateLocationObjectStorageResponse =
  CreateLocationAzureBlobResponse;

export type CreateLocationObjectStorageResponse =
  typeof CreateLocationObjectStorageResponse.Type;

export const CreateLocationS3Response = CreateLocationAzureBlobResponse;

export type CreateLocationS3Response = typeof CreateLocationS3Response.Type;

export const CreateLocationSmbResponse = CreateLocationAzureBlobResponse;

export type CreateLocationSmbResponse = typeof CreateLocationSmbResponse.Type;

export const DeleteLocationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationArn: LocationArn,
  }),
);

export type DeleteLocationRequest = typeof DeleteLocationRequest.Type;

export const DescribeLocationAzureBlobRequest = DeleteLocationRequest;

export type DescribeLocationAzureBlobRequest =
  typeof DescribeLocationAzureBlobRequest.Type;

export const DescribeLocationEfsRequest = DeleteLocationRequest;

export type DescribeLocationEfsRequest = typeof DescribeLocationEfsRequest.Type;

export const DescribeLocationFsxLustreRequest = DeleteLocationRequest;

export type DescribeLocationFsxLustreRequest =
  typeof DescribeLocationFsxLustreRequest.Type;

export const DescribeLocationFsxOntapRequest = DeleteLocationRequest;

export type DescribeLocationFsxOntapRequest =
  typeof DescribeLocationFsxOntapRequest.Type;

export const DescribeLocationFsxOpenZfsRequest = DeleteLocationRequest;

export type DescribeLocationFsxOpenZfsRequest =
  typeof DescribeLocationFsxOpenZfsRequest.Type;

export const DescribeLocationFsxWindowsRequest = DeleteLocationRequest;

export type DescribeLocationFsxWindowsRequest =
  typeof DescribeLocationFsxWindowsRequest.Type;

export const DescribeLocationHdfsRequest = DeleteLocationRequest;

export type DescribeLocationHdfsRequest =
  typeof DescribeLocationHdfsRequest.Type;

export const DescribeLocationNfsRequest = DeleteLocationRequest;

export type DescribeLocationNfsRequest = typeof DescribeLocationNfsRequest.Type;

export const DescribeLocationObjectStorageRequest = DeleteLocationRequest;

export type DescribeLocationObjectStorageRequest =
  typeof DescribeLocationObjectStorageRequest.Type;

export const DescribeLocationS3Request = DeleteLocationRequest;

export type DescribeLocationS3Request = typeof DescribeLocationS3Request.Type;

export const DescribeLocationSmbRequest = DeleteLocationRequest;

export type DescribeLocationSmbRequest = typeof DescribeLocationSmbRequest.Type;

export const S3Config = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketAccessRoleArn: IamRoleArn,
  }).annotate({ identifier: "S3Config" }),
);

export type S3Config = typeof S3Config.Type;

export const ReportDestinationS3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subdirectory: optionalKey(S3Subdirectory),
    S3BucketArn: S3BucketArn,
    BucketAccessRoleArn: IamRoleArn,
  }).annotate({ identifier: "ReportDestinationS3" }),
);

export type ReportDestinationS3 = typeof ReportDestinationS3.Type;

export const UpdateLocationFsxLustreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: LocationArn,
      Subdirectory: optionalKey(SmbSubdirectory),
    }),
);

export type UpdateLocationFsxLustreRequest =
  typeof UpdateLocationFsxLustreRequest.Type;

export const CreateTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskArn: optionalKey(TaskArn),
  }),
);

export type CreateTaskResponse = typeof CreateTaskResponse.Type;

export const DeleteTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskArn: TaskArn,
  }),
);

export type DeleteTaskRequest = typeof DeleteTaskRequest.Type;

export const DescribeTaskRequest = DeleteTaskRequest;

export type DescribeTaskRequest = typeof DescribeTaskRequest.Type;

export const DescribeLocationFsxLustreResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      SecurityGroupArns: optionalKey(
        Schema_Array(Ec2SecurityGroupArn).check(isMinLength(1), isMaxLength(5)),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeLocationFsxLustreResponse =
  typeof DescribeLocationFsxLustreResponse.Type;

export const LocationListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationArn: optionalKey(LocationArn),
    LocationUri: optionalKey(LocationUri),
  }).annotate({ identifier: "LocationListEntry" }),
);

export type LocationListEntry = typeof LocationListEntry.Type;

export const TaskListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskArn: optionalKey(TaskArn),
    Status: optionalKey(TaskStatus),
    Name: optionalKey(TagValue),
    TaskMode: optionalKey(TaskMode),
  }).annotate({ identifier: "TaskListEntry" }),
);

export type TaskListEntry = typeof TaskListEntry.Type;

export const TaskExecutionListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskExecutionArn: optionalKey(TaskExecutionArn),
    Status: optionalKey(TaskExecutionStatus),
    TaskMode: optionalKey(TaskMode),
  }).annotate({ identifier: "TaskExecutionListEntry" }),
);

export type TaskExecutionListEntry = typeof TaskExecutionListEntry.Type;

export const ListAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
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
    NextToken: optionalKey(NextToken),
  }),
);

export type ListAgentsRequest = typeof ListAgentsRequest.Type;

export const ListTaskExecutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskArn: optionalKey(TaskArn),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTaskExecutionsRequest = typeof ListTaskExecutionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    MaxResults: optionalKey(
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
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    Keys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "TagListEntry" }),
);

export type TagListEntry = typeof TagListEntry.Type;

export const UpdateLocationEfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationArn: LocationArn,
    Subdirectory: optionalKey(EfsSubdirectory),
    AccessPointArn: optionalKey(UpdatedEfsAccessPointArn),
    FileSystemAccessRoleArn: optionalKey(UpdatedEfsIamRoleArn),
    InTransitEncryption: optionalKey(EfsInTransitEncryption),
  }),
);

export type UpdateLocationEfsRequest = typeof UpdateLocationEfsRequest.Type;

export const AzureBlobSasConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Token: AzureBlobSasToken,
  }).annotate({ identifier: "AzureBlobSasConfiguration" }),
);

export type AzureBlobSasConfiguration = typeof AzureBlobSasConfiguration.Type;

export const ManagedSecretConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretArn: optionalKey(SecretArn),
  }).annotate({ identifier: "ManagedSecretConfig" }),
);

export type ManagedSecretConfig = typeof ManagedSecretConfig.Type;

export const CmkSecretConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretArn: optionalKey(SecretArn),
    KmsKeyArn: optionalKey(KmsKeyArn),
  }).annotate({ identifier: "CmkSecretConfig" }),
);

export type CmkSecretConfig = typeof CmkSecretConfig.Type;

export const CustomSecretConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretArn: optionalKey(SecretArn),
    SecretAccessRoleArn: optionalKey(IamRoleArnOrEmptyString),
  }).annotate({ identifier: "CustomSecretConfig" }),
);

export type CustomSecretConfig = typeof CustomSecretConfig.Type;

export const HdfsNameNode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Hostname: HdfsServerHostname,
    Port: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65536).annotate({
        expected: "a value less than or equal to 65536",
      }),
    ),
  }).annotate({ identifier: "HdfsNameNode" }),
);

export type HdfsNameNode = typeof HdfsNameNode.Type;

export const QopConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RpcProtection: optionalKey(HdfsRpcProtection),
    DataTransferProtection: optionalKey(HdfsDataTransferProtection),
  }).annotate({ identifier: "QopConfiguration" }),
);

export type QopConfiguration = typeof QopConfiguration.Type;

export const NfsMountOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Version: optionalKey(NfsVersion),
  }).annotate({ identifier: "NfsMountOptions" }),
);

export type NfsMountOptions = typeof NfsMountOptions.Type;

export const SmbMountOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Version: optionalKey(SmbVersion),
  }).annotate({ identifier: "SmbMountOptions" }),
);

export type SmbMountOptions = typeof SmbMountOptions.Type;

export const Options = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VerifyMode: optionalKey(VerifyMode),
    OverwriteMode: optionalKey(OverwriteMode),
    Atime: optionalKey(Atime),
    Mtime: optionalKey(Mtime),
    Uid: optionalKey(Uid),
    Gid: optionalKey(Gid),
    PreserveDeletedFiles: optionalKey(PreserveDeletedFiles),
    PreserveDevices: optionalKey(PreserveDevices),
    PosixPermissions: optionalKey(PosixPermissions),
    BytesPerSecond: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ),
    ),
    TaskQueueing: optionalKey(TaskQueueing),
    LogLevel: optionalKey(LogLevel),
    TransferMode: optionalKey(TransferMode),
    SecurityDescriptorCopyFlags: optionalKey(SmbSecurityDescriptorCopyFlags),
    ObjectTags: optionalKey(ObjectTags),
    ObjectMetadata: optionalKey(ObjectMetadata),
  }).annotate({ identifier: "Options" }),
);

export type Options = typeof Options.Type;

export const FilterRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterType: optionalKey(FilterType),
    Value: optionalKey(FilterValue),
  }).annotate({ identifier: "FilterRule" }),
);

export type FilterRule = typeof FilterRule.Type;

export const TaskSchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScheduleExpression: ScheduleExpressionCron,
    Status: optionalKey(ScheduleStatus),
  }).annotate({ identifier: "TaskSchedule" }),
);

export type TaskSchedule = typeof TaskSchedule.Type;

export const ReportOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportLevel: optionalKey(ReportLevel),
  }).annotate({ identifier: "ReportOverride" }),
);

export type ReportOverride = typeof ReportOverride.Type;

export const PrivateLinkConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointId: optionalKey(VpcEndpointId),
    PrivateLinkEndpoint: optionalKey(Endpoint),
    SubnetArns: optionalKey(
      Schema_Array(Ec2SubnetArn).check(isMinLength(1), isMaxLength(1)),
    ),
    SecurityGroupArns: optionalKey(
      Schema_Array(Ec2SecurityGroupArn).check(isMinLength(1), isMaxLength(1)),
    ),
  }).annotate({ identifier: "PrivateLinkConfig" }),
);

export type PrivateLinkConfig = typeof PrivateLinkConfig.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Version: optionalKey(AgentVersion),
  }).annotate({ identifier: "Platform" }),
);

export type Platform = typeof Platform.Type;

export const TaskScheduleDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisabledReason: optionalKey(ScheduleDisabledReason),
    DisabledBy: optionalKey(ScheduleDisabledBy),
  }).annotate({ identifier: "TaskScheduleDetails" }),
);

export type TaskScheduleDetails = typeof TaskScheduleDetails.Type;

export const TaskExecutionResultDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrepareDuration: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PrepareStatus: optionalKey(PhaseStatus),
    TotalDuration: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TransferDuration: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TransferStatus: optionalKey(PhaseStatus),
    VerifyDuration: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    VerifyStatus: optionalKey(PhaseStatus),
    ErrorCode: optionalKey(Schema_String),
    ErrorDetail: optionalKey(Schema_String),
  }).annotate({ identifier: "TaskExecutionResultDetail" }),
);

export type TaskExecutionResultDetail = typeof TaskExecutionResultDetail.Type;

export const ReportResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(PhaseStatus),
    ErrorCode: optionalKey(Schema_String),
    ErrorDetail: optionalKey(Schema_String),
  }).annotate({ identifier: "ReportResult" }),
);

export type ReportResult = typeof ReportResult.Type;

export const LocationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: LocationFilterName,
    Values: Schema_Array(FilterAttributeValue),
    Operator: Operator,
  }).annotate({ identifier: "LocationFilter" }),
);

export type LocationFilter = typeof LocationFilter.Type;

export const TaskFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: TaskFilterName,
    Values: Schema_Array(FilterAttributeValue),
    Operator: Operator,
  }).annotate({ identifier: "TaskFilter" }),
);

export type TaskFilter = typeof TaskFilter.Type;

export const AzureOidcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantId: AzureGuidString,
    ClientId: AzureGuidString,
  }).annotate({ identifier: "AzureOidcConfig" }),
);

export type AzureOidcConfig = typeof AzureOidcConfig.Type;

export const GoogleOidcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectName: ProjectNameString,
    ProjectNumber: ProjectNumberString,
    IdentityPoolName: GoogleIdentityFederationResourceString,
    IdentityProviderName: GoogleIdentityFederationResourceString,
  }).annotate({ identifier: "GoogleOidcConfig" }),
);

export type GoogleOidcConfig = typeof GoogleOidcConfig.Type;

export const S3ManifestConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManifestObjectPath: S3Subdirectory,
    BucketAccessRoleArn: IamRoleArn,
    S3BucketArn: S3BucketArn,
    ManifestObjectVersionId: optionalKey(S3ObjectVersionId),
  }).annotate({ identifier: "S3ManifestConfig" }),
);

export type S3ManifestConfig = typeof S3ManifestConfig.Type;

export const DescribeLocationEfsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      Ec2Config: optionalKey(Ec2Config),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AccessPointArn: optionalKey(EfsAccessPointArn),
      FileSystemAccessRoleArn: optionalKey(IamRoleArn),
      InTransitEncryption: optionalKey(EfsInTransitEncryption),
    }),
);

export type DescribeLocationEfsResponse =
  typeof DescribeLocationEfsResponse.Type;

export const DescribeLocationS3Response = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationArn: optionalKey(LocationArn),
    LocationUri: optionalKey(LocationUri),
    S3StorageClass: optionalKey(S3StorageClass),
    S3Config: optionalKey(S3Config),
    AgentArns: optionalKey(
      Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribeLocationS3Response = typeof DescribeLocationS3Response.Type;

export const UpdateLocationS3Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationArn: LocationArn,
    Subdirectory: optionalKey(S3Subdirectory),
    S3StorageClass: optionalKey(S3StorageClass),
    S3Config: optionalKey(S3Config),
  }),
);

export type UpdateLocationS3Request = typeof UpdateLocationS3Request.Type;

export const ReportDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3: optionalKey(ReportDestinationS3),
  }).annotate({ identifier: "ReportDestination" }),
);

export type ReportDestination = typeof ReportDestination.Type;

export const ListLocationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Locations: optionalKey(Schema_Array(LocationListEntry)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListLocationsResponse = typeof ListLocationsResponse.Type;

export const ListTasksResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tasks: optionalKey(Schema_Array(TaskListEntry)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTasksResponse = typeof ListTasksResponse.Type;

export const ListTaskExecutionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskExecutions: optionalKey(Schema_Array(TaskExecutionListEntry)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTaskExecutionsResponse = typeof ListTaskExecutionsResponse.Type;

export const CreateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActivationKey: ActivationKey,
    AgentName: optionalKey(TagValue),
    Tags: optionalKey(
      Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
    ),
    VpcEndpointId: optionalKey(VpcEndpointId),
    SubnetArns: optionalKey(
      Schema_Array(Ec2SubnetArn).check(isMinLength(1), isMaxLength(1)),
    ),
    SecurityGroupArns: optionalKey(
      Schema_Array(Ec2SecurityGroupArn).check(isMinLength(1), isMaxLength(1)),
    ),
  }),
);

export type CreateAgentRequest = typeof CreateAgentRequest.Type;

export const CreateLocationEfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subdirectory: optionalKey(EfsSubdirectory),
    EfsFilesystemArn: EfsFilesystemArn,
    Ec2Config: Ec2Config,
    Tags: optionalKey(
      Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
    ),
    AccessPointArn: optionalKey(EfsAccessPointArn),
    FileSystemAccessRoleArn: optionalKey(IamRoleArn),
    InTransitEncryption: optionalKey(EfsInTransitEncryption),
  }),
);

export type CreateLocationEfsRequest = typeof CreateLocationEfsRequest.Type;

export const CreateLocationFsxLustreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FsxFilesystemArn: FsxFilesystemArn,
      SecurityGroupArns: Schema_Array(Ec2SecurityGroupArn).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      Subdirectory: optionalKey(FsxLustreSubdirectory),
      Tags: optionalKey(
        Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateLocationFsxLustreRequest =
  typeof CreateLocationFsxLustreRequest.Type;

export const CreateLocationS3Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subdirectory: optionalKey(S3Subdirectory),
    S3BucketArn: S3BucketArn,
    S3StorageClass: optionalKey(S3StorageClass),
    S3Config: S3Config,
    AgentArns: optionalKey(
      Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
    ),
    Tags: optionalKey(
      Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
    ),
  }),
);

export type CreateLocationS3Request = typeof CreateLocationS3Request.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(55)),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateLocationFsxWindowsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Subdirectory: optionalKey(FsxWindowsSubdirectory),
      FsxFilesystemArn: FsxFilesystemArn,
      SecurityGroupArns: Schema_Array(Ec2SecurityGroupArn).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      Tags: optionalKey(
        Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
      ),
      User: SmbUser,
      Domain: optionalKey(SmbDomain),
      Password: optionalKey(SmbPassword),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
);

export type CreateLocationFsxWindowsRequest =
  typeof CreateLocationFsxWindowsRequest.Type;

export const DescribeLocationFsxWindowsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      SecurityGroupArns: optionalKey(
        Schema_Array(Ec2SecurityGroupArn).check(isMinLength(1), isMaxLength(5)),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      User: optionalKey(SmbUser),
      Domain: optionalKey(SmbDomain),
      ManagedSecretConfig: optionalKey(ManagedSecretConfig),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
  );

export type DescribeLocationFsxWindowsResponse =
  typeof DescribeLocationFsxWindowsResponse.Type;

export const UpdateLocationFsxWindowsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: LocationArn,
      Subdirectory: optionalKey(FsxWindowsSubdirectory),
      Domain: optionalKey(UpdateSmbDomain),
      User: optionalKey(SmbUser),
      Password: optionalKey(SmbPassword),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
);

export type UpdateLocationFsxWindowsRequest =
  typeof UpdateLocationFsxWindowsRequest.Type;

export const CreateLocationHdfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subdirectory: optionalKey(HdfsSubdirectory),
    NameNodes: Schema_Array(HdfsNameNode).check(isMinLength(1)),
    BlockSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1048576).annotate({
          expected: "a value greater than or equal to 1048576",
        }),
        isLessThanOrEqualTo(1073741824).annotate({
          expected: "a value less than or equal to 1073741824",
        }),
      ),
    ),
    ReplicationFactor: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(512).annotate({
          expected: "a value less than or equal to 512",
        }),
      ),
    ),
    KmsKeyProviderUri: optionalKey(KmsKeyProviderUri),
    QopConfiguration: optionalKey(QopConfiguration),
    AuthenticationType: HdfsAuthenticationType,
    SimpleUser: optionalKey(HdfsUser),
    KerberosPrincipal: optionalKey(KerberosPrincipal),
    KerberosKeytab: optionalKey(KerberosKeytabFile),
    KerberosKrb5Conf: optionalKey(KerberosKrb5ConfFile),
    AgentArns: Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
    Tags: optionalKey(
      Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
    ),
    CmkSecretConfig: optionalKey(CmkSecretConfig),
    CustomSecretConfig: optionalKey(CustomSecretConfig),
  }),
);

export type CreateLocationHdfsRequest = typeof CreateLocationHdfsRequest.Type;

export const DescribeLocationHdfsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      NameNodes: optionalKey(Schema_Array(HdfsNameNode).check(isMinLength(1))),
      BlockSize: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1048576).annotate({
            expected: "a value greater than or equal to 1048576",
          }),
          isLessThanOrEqualTo(1073741824).annotate({
            expected: "a value less than or equal to 1073741824",
          }),
        ),
      ),
      ReplicationFactor: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(512).annotate({
            expected: "a value less than or equal to 512",
          }),
        ),
      ),
      KmsKeyProviderUri: optionalKey(KmsKeyProviderUri),
      QopConfiguration: optionalKey(QopConfiguration),
      AuthenticationType: optionalKey(HdfsAuthenticationType),
      SimpleUser: optionalKey(HdfsUser),
      KerberosPrincipal: optionalKey(KerberosPrincipal),
      AgentArns: optionalKey(
        Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ManagedSecretConfig: optionalKey(ManagedSecretConfig),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
);

export type DescribeLocationHdfsResponse =
  typeof DescribeLocationHdfsResponse.Type;

export const UpdateLocationHdfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationArn: LocationArn,
    Subdirectory: optionalKey(HdfsSubdirectory),
    NameNodes: optionalKey(Schema_Array(HdfsNameNode).check(isMinLength(1))),
    BlockSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1048576).annotate({
          expected: "a value greater than or equal to 1048576",
        }),
        isLessThanOrEqualTo(1073741824).annotate({
          expected: "a value less than or equal to 1073741824",
        }),
      ),
    ),
    ReplicationFactor: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(512).annotate({
          expected: "a value less than or equal to 512",
        }),
      ),
    ),
    KmsKeyProviderUri: optionalKey(KmsKeyProviderUri),
    QopConfiguration: optionalKey(QopConfiguration),
    AuthenticationType: optionalKey(HdfsAuthenticationType),
    SimpleUser: optionalKey(HdfsUser),
    KerberosPrincipal: optionalKey(KerberosPrincipal),
    KerberosKeytab: optionalKey(KerberosKeytabFile),
    KerberosKrb5Conf: optionalKey(KerberosKrb5ConfFile),
    AgentArns: optionalKey(
      Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
    ),
    CmkSecretConfig: optionalKey(CmkSecretConfig),
    CustomSecretConfig: optionalKey(CustomSecretConfig),
  }),
);

export type UpdateLocationHdfsRequest = typeof UpdateLocationHdfsRequest.Type;

export const CreateLocationNfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subdirectory: NfsSubdirectory,
    ServerHostname: ServerHostname,
    OnPremConfig: OnPremConfig,
    MountOptions: optionalKey(NfsMountOptions),
    Tags: optionalKey(
      Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
    ),
  }),
);

export type CreateLocationNfsRequest = typeof CreateLocationNfsRequest.Type;

export const DescribeLocationNfsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      OnPremConfig: optionalKey(OnPremConfig),
      MountOptions: optionalKey(NfsMountOptions),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DescribeLocationNfsResponse =
  typeof DescribeLocationNfsResponse.Type;

export const UpdateLocationNfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationArn: LocationArn,
    Subdirectory: optionalKey(NfsSubdirectory),
    ServerHostname: optionalKey(ServerHostname),
    OnPremConfig: optionalKey(OnPremConfig),
    MountOptions: optionalKey(NfsMountOptions),
  }),
);

export type UpdateLocationNfsRequest = typeof UpdateLocationNfsRequest.Type;

export const FsxProtocolNfs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MountOptions: optionalKey(NfsMountOptions),
  }).annotate({ identifier: "FsxProtocolNfs" }),
);

export type FsxProtocolNfs = typeof FsxProtocolNfs.Type;

export const CreateLocationSmbRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subdirectory: SmbSubdirectory,
    ServerHostname: ServerHostname,
    User: optionalKey(SmbUser),
    Domain: optionalKey(SmbDomain),
    Password: optionalKey(SmbPassword),
    CmkSecretConfig: optionalKey(CmkSecretConfig),
    CustomSecretConfig: optionalKey(CustomSecretConfig),
    AgentArns: Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
    MountOptions: optionalKey(SmbMountOptions),
    Tags: optionalKey(
      Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
    ),
    AuthenticationType: optionalKey(SmbAuthenticationType),
    DnsIpAddresses: optionalKey(
      Schema_Array(ServerIpAddress).check(isMinLength(0), isMaxLength(2)),
    ),
    KerberosPrincipal: optionalKey(KerberosPrincipal),
    KerberosKeytab: optionalKey(KerberosKeytabFile),
    KerberosKrb5Conf: optionalKey(KerberosKrb5ConfFile),
  }),
);

export type CreateLocationSmbRequest = typeof CreateLocationSmbRequest.Type;

export const DescribeLocationSmbResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      AgentArns: optionalKey(
        Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
      ),
      User: optionalKey(SmbUser),
      Domain: optionalKey(SmbDomain),
      MountOptions: optionalKey(SmbMountOptions),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DnsIpAddresses: optionalKey(
        Schema_Array(ServerIpAddress).check(isMinLength(0), isMaxLength(2)),
      ),
      KerberosPrincipal: optionalKey(KerberosPrincipal),
      AuthenticationType: optionalKey(SmbAuthenticationType),
      ManagedSecretConfig: optionalKey(ManagedSecretConfig),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
);

export type DescribeLocationSmbResponse =
  typeof DescribeLocationSmbResponse.Type;

export const UpdateLocationSmbRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationArn: LocationArn,
    Subdirectory: optionalKey(SmbSubdirectory),
    ServerHostname: optionalKey(ServerHostname),
    User: optionalKey(SmbUser),
    Domain: optionalKey(SmbDomain),
    Password: optionalKey(SmbPassword),
    CmkSecretConfig: optionalKey(CmkSecretConfig),
    CustomSecretConfig: optionalKey(CustomSecretConfig),
    AgentArns: optionalKey(
      Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
    ),
    MountOptions: optionalKey(SmbMountOptions),
    AuthenticationType: optionalKey(SmbAuthenticationType),
    DnsIpAddresses: optionalKey(
      Schema_Array(ServerIpAddress).check(isMinLength(0), isMaxLength(2)),
    ),
    KerberosPrincipal: optionalKey(KerberosPrincipal),
    KerberosKeytab: optionalKey(KerberosKeytabFile),
    KerberosKrb5Conf: optionalKey(KerberosKrb5ConfFile),
  }),
);

export type UpdateLocationSmbRequest = typeof UpdateLocationSmbRequest.Type;

export const FsxProtocolSmb = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Domain: optionalKey(SmbDomain),
    MountOptions: optionalKey(SmbMountOptions),
    Password: optionalKey(
      Schema_String.annotate({ format: "password", default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(104),
        schemaPattern_22,
      ),
    ),
    User: SmbUser,
    ManagedSecretConfig: optionalKey(ManagedSecretConfig),
    CmkSecretConfig: optionalKey(CmkSecretConfig),
    CustomSecretConfig: optionalKey(CustomSecretConfig),
  }).annotate({ identifier: "FsxProtocolSmb" }),
);

export type FsxProtocolSmb = typeof FsxProtocolSmb.Type;

export const FsxUpdateProtocolSmb = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Domain: optionalKey(UpdateSmbDomain),
    MountOptions: optionalKey(SmbMountOptions),
    Password: optionalKey(SmbPassword),
    User: optionalKey(SmbUser),
    CmkSecretConfig: optionalKey(CmkSecretConfig),
    CustomSecretConfig: optionalKey(CustomSecretConfig),
  }).annotate({ identifier: "FsxUpdateProtocolSmb" }),
);

export type FsxUpdateProtocolSmb = typeof FsxUpdateProtocolSmb.Type;

export const UpdateTaskExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskExecutionArn: TaskExecutionArn,
    Options: Options,
  }),
);

export type UpdateTaskExecutionRequest = typeof UpdateTaskExecutionRequest.Type;

export const ReportOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Transferred: optionalKey(ReportOverride),
    Verified: optionalKey(ReportOverride),
    Deleted: optionalKey(ReportOverride),
    Skipped: optionalKey(ReportOverride),
  }).annotate({ identifier: "ReportOverrides" }),
);

export type ReportOverrides = typeof ReportOverrides.Type;

export const DescribeAgentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentArn: optionalKey(AgentArn),
    Name: optionalKey(TagValue),
    Status: optionalKey(AgentStatus),
    LastConnectionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndpointType: optionalKey(EndpointType),
    PrivateLinkConfig: optionalKey(PrivateLinkConfig),
    Platform: optionalKey(Platform),
  }),
);

export type DescribeAgentResponse = typeof DescribeAgentResponse.Type;

export const AgentListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentArn: optionalKey(AgentArn),
    Name: optionalKey(TagValue),
    Status: optionalKey(AgentStatus),
    Platform: optionalKey(Platform),
  }).annotate({ identifier: "AgentListEntry" }),
);

export type AgentListEntry = typeof AgentListEntry.Type;

export const ListLocationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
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
    NextToken: optionalKey(NextToken),
    Filters: optionalKey(Schema_Array(LocationFilter)),
  }),
);

export type ListLocationsRequest = typeof ListLocationsRequest.Type;

export const ListTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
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
    NextToken: optionalKey(NextToken),
    Filters: optionalKey(Schema_Array(TaskFilter)),
  }),
);

export type ListTasksRequest = typeof ListTasksRequest.Type;

export const AzureFederatedIdentityConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AwsIamRole: optionalKey(IamRoleArn),
      AzureOidc: optionalKey(AzureOidcConfig),
    }).annotate({ identifier: "AzureFederatedIdentityConfig" }),
);

export type AzureFederatedIdentityConfig =
  typeof AzureFederatedIdentityConfig.Type;

export const ObjectStorageExternalIdentityConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GoogleOidc: optionalKey(GoogleOidcConfig),
    }).annotate({ identifier: "ObjectStorageExternalIdentityConfig" }),
  );

export type ObjectStorageExternalIdentityConfig =
  typeof ObjectStorageExternalIdentityConfig.Type;

export const SourceManifestConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3: S3ManifestConfig,
  }).annotate({ identifier: "SourceManifestConfig" }),
);

export type SourceManifestConfig = typeof SourceManifestConfig.Type;

export const FsxProtocol = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NFS: optionalKey(FsxProtocolNfs),
    SMB: optionalKey(FsxProtocolSmb),
  }).annotate({ identifier: "FsxProtocol" }),
);

export type FsxProtocol = typeof FsxProtocol.Type;

export const FsxUpdateProtocol = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NFS: optionalKey(FsxProtocolNfs),
    SMB: optionalKey(FsxUpdateProtocolSmb),
  }).annotate({ identifier: "FsxUpdateProtocol" }),
);

export type FsxUpdateProtocol = typeof FsxUpdateProtocol.Type;

export const TaskReportConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Destination: optionalKey(ReportDestination),
    OutputType: optionalKey(ReportOutputType),
    ReportLevel: optionalKey(ReportLevel),
    ObjectVersionIds: optionalKey(ObjectVersionIds),
    Overrides: optionalKey(ReportOverrides),
  }).annotate({ identifier: "TaskReportConfig" }),
);

export type TaskReportConfig = typeof TaskReportConfig.Type;

export const ListAgentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Agents: optionalKey(Schema_Array(AgentListEntry)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListAgentsResponse = typeof ListAgentsResponse.Type;

export const CreateLocationAzureBlobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContainerUrl: AzureBlobContainerUrl,
      AuthenticationType: AzureBlobAuthenticationType,
      SasConfiguration: optionalKey(AzureBlobSasConfiguration),
      FederatedIdentity: optionalKey(AzureFederatedIdentityConfig),
      BlobType: optionalKey(AzureBlobType),
      AccessTier: optionalKey(AzureAccessTier),
      Subdirectory: optionalKey(AzureBlobSubdirectory),
      AgentArns: optionalKey(
        Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
      ),
      Tags: optionalKey(
        Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
      ),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
);

export type CreateLocationAzureBlobRequest =
  typeof CreateLocationAzureBlobRequest.Type;

export const DescribeLocationAzureBlobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      AuthenticationType: optionalKey(AzureBlobAuthenticationType),
      FederatedIdentity: optionalKey(AzureFederatedIdentityConfig),
      BlobType: optionalKey(AzureBlobType),
      AccessTier: optionalKey(AzureAccessTier),
      AgentArns: optionalKey(
        Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ManagedSecretConfig: optionalKey(ManagedSecretConfig),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
  );

export type DescribeLocationAzureBlobResponse =
  typeof DescribeLocationAzureBlobResponse.Type;

export const UpdateLocationAzureBlobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: LocationArn,
      Subdirectory: optionalKey(AzureBlobSubdirectory),
      AuthenticationType: optionalKey(AzureBlobAuthenticationType),
      SasConfiguration: optionalKey(AzureBlobSasConfiguration),
      FederatedIdentity: optionalKey(AzureFederatedIdentityConfig),
      BlobType: optionalKey(AzureBlobType),
      AccessTier: optionalKey(AzureAccessTier),
      AgentArns: optionalKey(
        Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
      ),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
);

export type UpdateLocationAzureBlobRequest =
  typeof UpdateLocationAzureBlobRequest.Type;

export const ObjectStorageFederatedIdentityConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsIamRole: optionalKey(IamRoleArn),
      ExternalIdentity: optionalKey(ObjectStorageExternalIdentityConfig),
    }).annotate({ identifier: "ObjectStorageFederatedIdentityConfig" }),
  );

export type ObjectStorageFederatedIdentityConfig =
  typeof ObjectStorageFederatedIdentityConfig.Type;

export const ManifestConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: optionalKey(ManifestAction),
    Format: optionalKey(ManifestFormat),
    Source: optionalKey(SourceManifestConfig),
  }).annotate({ identifier: "ManifestConfig" }),
);

export type ManifestConfig = typeof ManifestConfig.Type;

export const CreateLocationFsxOntapRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Protocol: FsxProtocol,
      SecurityGroupArns: Schema_Array(Ec2SecurityGroupArn).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      StorageVirtualMachineArn: StorageVirtualMachineArn,
      Subdirectory: optionalKey(FsxOntapSubdirectory),
      Tags: optionalKey(
        Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateLocationFsxOntapRequest =
  typeof CreateLocationFsxOntapRequest.Type;

export const CreateLocationFsxOpenZfsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FsxFilesystemArn: FsxFilesystemArn,
      Protocol: FsxProtocol,
      SecurityGroupArns: Schema_Array(Ec2SecurityGroupArn).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      Subdirectory: optionalKey(FsxOpenZfsSubdirectory),
      Tags: optionalKey(
        Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateLocationFsxOpenZfsRequest =
  typeof CreateLocationFsxOpenZfsRequest.Type;

export const DescribeLocationFsxOntapResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      Protocol: optionalKey(FsxProtocol),
      SecurityGroupArns: optionalKey(
        Schema_Array(Ec2SecurityGroupArn).check(isMinLength(1), isMaxLength(5)),
      ),
      StorageVirtualMachineArn: optionalKey(StorageVirtualMachineArn),
      FsxFilesystemArn: optionalKey(FsxFilesystemArn),
    }),
  );

export type DescribeLocationFsxOntapResponse =
  typeof DescribeLocationFsxOntapResponse.Type;

export const DescribeLocationFsxOpenZfsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      SecurityGroupArns: optionalKey(
        Schema_Array(Ec2SecurityGroupArn).check(isMinLength(1), isMaxLength(5)),
      ),
      Protocol: optionalKey(FsxProtocol),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeLocationFsxOpenZfsResponse =
  typeof DescribeLocationFsxOpenZfsResponse.Type;

export const UpdateLocationFsxOpenZfsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: LocationArn,
      Protocol: optionalKey(FsxProtocol),
      Subdirectory: optionalKey(SmbSubdirectory),
    }),
);

export type UpdateLocationFsxOpenZfsRequest =
  typeof UpdateLocationFsxOpenZfsRequest.Type;

export const UpdateLocationFsxOntapRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocationArn: LocationArn,
      Protocol: optionalKey(FsxUpdateProtocol),
      Subdirectory: optionalKey(FsxOntapSubdirectory),
    }),
);

export type UpdateLocationFsxOntapRequest =
  typeof UpdateLocationFsxOntapRequest.Type;

export const CreateLocationObjectStorageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServerHostname: ServerHostname,
      ServerPort: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
      ServerProtocol: optionalKey(ObjectStorageServerProtocol),
      Subdirectory: optionalKey(S3Subdirectory),
      BucketName: ObjectStorageBucketName,
      AccessKey: optionalKey(ObjectStorageAccessKey),
      SecretKey: optionalKey(ObjectStorageSecretKey),
      FederatedIdentity: optionalKey(ObjectStorageFederatedIdentityConfig),
      AgentArns: optionalKey(
        Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
      ),
      Tags: optionalKey(
        Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
      ),
      ServerCertificate: optionalKey(ObjectStorageCertificate),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
  );

export type CreateLocationObjectStorageRequest =
  typeof CreateLocationObjectStorageRequest.Type;

export const DescribeLocationObjectStorageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocationArn: optionalKey(LocationArn),
      LocationUri: optionalKey(LocationUri),
      AccessKey: optionalKey(ObjectStorageAccessKey),
      FederatedIdentity: optionalKey(ObjectStorageFederatedIdentityConfig),
      ServerPort: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
      ServerProtocol: optionalKey(ObjectStorageServerProtocol),
      AgentArns: optionalKey(
        Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ServerCertificate: optionalKey(ObjectStorageCertificate),
      ManagedSecretConfig: optionalKey(ManagedSecretConfig),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
  );

export type DescribeLocationObjectStorageResponse =
  typeof DescribeLocationObjectStorageResponse.Type;

export const UpdateLocationObjectStorageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocationArn: LocationArn,
      ServerPort: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
      ServerProtocol: optionalKey(ObjectStorageServerProtocol),
      Subdirectory: optionalKey(S3Subdirectory),
      ServerHostname: optionalKey(ServerHostname),
      AccessKey: optionalKey(ObjectStorageAccessKey),
      SecretKey: optionalKey(ObjectStorageSecretKey),
      FederatedIdentity: optionalKey(ObjectStorageFederatedIdentityConfig),
      AgentArns: optionalKey(
        Schema_Array(AgentArn).check(isMinLength(1), isMaxLength(8)),
      ),
      ServerCertificate: optionalKey(ObjectStorageCertificate),
      CmkSecretConfig: optionalKey(CmkSecretConfig),
      CustomSecretConfig: optionalKey(CustomSecretConfig),
    }),
  );

export type UpdateLocationObjectStorageRequest =
  typeof UpdateLocationObjectStorageRequest.Type;

export const CreateTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceLocationArn: LocationArn,
    DestinationLocationArn: LocationArn,
    CloudWatchLogGroupArn: optionalKey(LogGroupArn),
    Name: optionalKey(TagValue),
    Options: optionalKey(Options),
    Excludes: optionalKey(
      Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
    ),
    Schedule: optionalKey(TaskSchedule),
    Tags: optionalKey(
      Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
    ),
    Includes: optionalKey(
      Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
    ),
    ManifestConfig: optionalKey(ManifestConfig),
    TaskReportConfig: optionalKey(TaskReportConfig),
    TaskMode: optionalKey(TaskMode),
  }),
);

export type CreateTaskRequest = typeof CreateTaskRequest.Type;

export const DescribeTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskArn: optionalKey(TaskArn),
    Status: optionalKey(TaskStatus),
    Name: optionalKey(TagValue),
    CurrentTaskExecutionArn: optionalKey(TaskExecutionArn),
    SourceLocationArn: optionalKey(LocationArn),
    DestinationLocationArn: optionalKey(LocationArn),
    CloudWatchLogGroupArn: optionalKey(LogGroupArn),
    SourceNetworkInterfaceArns: optionalKey(Schema_Array(NetworkInterfaceArn)),
    DestinationNetworkInterfaceArns: optionalKey(
      Schema_Array(NetworkInterfaceArn),
    ),
    Options: optionalKey(Options),
    Excludes: optionalKey(
      Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
    ),
    Schedule: optionalKey(TaskSchedule),
    ErrorCode: optionalKey(Schema_String),
    ErrorDetail: optionalKey(Schema_String),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Includes: optionalKey(
      Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
    ),
    ManifestConfig: optionalKey(ManifestConfig),
    TaskReportConfig: optionalKey(TaskReportConfig),
    ScheduleDetails: optionalKey(TaskScheduleDetails),
    TaskMode: optionalKey(TaskMode),
  }),
);

export type DescribeTaskResponse = typeof DescribeTaskResponse.Type;

export const DescribeTaskExecutionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TaskExecutionArn: optionalKey(TaskExecutionArn),
      Status: optionalKey(TaskExecutionStatus),
      Options: optionalKey(Options),
      Excludes: optionalKey(
        Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
      ),
      Includes: optionalKey(
        Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
      ),
      ManifestConfig: optionalKey(ManifestConfig),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EstimatedFilesToTransfer: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      EstimatedBytesToTransfer: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      FilesTransferred: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      BytesWritten: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      BytesTransferred: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      BytesCompressed: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      Result: optionalKey(TaskExecutionResultDetail),
      TaskReportConfig: optionalKey(TaskReportConfig),
      FilesDeleted: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      FilesSkipped: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      FilesVerified: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      ReportResult: optionalKey(ReportResult),
      EstimatedFilesToDelete: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      TaskMode: optionalKey(TaskMode),
      FilesPrepared: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      FilesListed: optionalKey(TaskExecutionFilesListedDetail),
      FilesFailed: optionalKey(TaskExecutionFilesFailedDetail),
      EstimatedFoldersToDelete: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      EstimatedFoldersToTransfer: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      FoldersSkipped: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      FoldersPrepared: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      FoldersTransferred: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      FoldersVerified: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      FoldersDeleted: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      FoldersListed: optionalKey(TaskExecutionFoldersListedDetail),
      FoldersFailed: optionalKey(TaskExecutionFoldersFailedDetail),
      LaunchTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DescribeTaskExecutionResponse =
  typeof DescribeTaskExecutionResponse.Type;

export const StartTaskExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskArn: TaskArn,
    OverrideOptions: optionalKey(Options),
    Includes: optionalKey(
      Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
    ),
    Excludes: optionalKey(
      Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
    ),
    ManifestConfig: optionalKey(ManifestConfig),
    TaskReportConfig: optionalKey(TaskReportConfig),
    Tags: optionalKey(
      Schema_Array(TagListEntry).check(isMinLength(0), isMaxLength(50)),
    ),
  }),
);

export type StartTaskExecutionRequest = typeof StartTaskExecutionRequest.Type;

export const UpdateTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskArn: TaskArn,
    Options: optionalKey(Options),
    Excludes: optionalKey(
      Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
    ),
    Schedule: optionalKey(TaskSchedule),
    Name: optionalKey(TagValue),
    CloudWatchLogGroupArn: optionalKey(LogGroupArn),
    Includes: optionalKey(
      Schema_Array(FilterRule).check(isMinLength(0), isMaxLength(1)),
    ),
    ManifestConfig: optionalKey(ManifestConfig),
    TaskReportConfig: optionalKey(TaskReportConfig),
  }),
);

export type UpdateTaskRequest = typeof UpdateTaskRequest.Type;
