// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}\\/execution\\/exec-[0-9a-f]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[A-Z0-9]{5}(-[A-Z0-9]{5}){4}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/subnet-[a-f0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}\\/[a-z0-9](-?[a-z0-9]){2,62}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\p{C}]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:storage-virtual-machine\\/fs-[0-9a-f]+\\/svm-[0-9a-f]{17,}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\x22\\x5B\\x5D/\\\\:;|=,+*?\\x3C\\x3E]{1,104}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.{0,104}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[_.A-Za-z0-9][-_.A-Za-z0-9]*$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]+$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-:]*[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\.\\(\\)\\$\\p{Zs}]+$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:[a-z\\-0-9]*:[0-9]{12}:accesspoint[/:][a-zA-Z0-9\\-.]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]+:[0-9]{12}:outpost[/:][a-zA-Z0-9\\-]{1,63}[/:]accesspoint[/:][a-zA-Z0-9\\-]{1,63}$|^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:::[a-zA-Z0-9.\\-_]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}|([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):logs:[a-z\\-0-9]+:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:task\\/task-[0-9a-f]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[\\-a-z]{0,}:ec2:[a-z\\-0-9]*:[0-9]{12}:network-interface\\/eni-[0-9a-f]+$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(((agent|task|location)\\/(agent|task|loc)-[a-z0-9]{17}(\\/execution\\/exec-[a-f0-9]{17})?)|(system\\/storage-system-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(\\/job\\/discovery-job-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?))$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$)|(^$)$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$)|(^$)$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252})?$", "u"),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z\\-0-9]+:[0-9]{12}:secret:.*|)$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):kms:[a-z\\-0-9]+:[0-9]{12}:key\\/.*|)$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@_/-]+|)$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9 _\\*\\?,\\|\\^\\-\\/#\\s\\(\\)\\+]*$",
      "u",
    ),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\s.,'?!:;\\/=|<>()-]*$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9a-zA-Z_ \\-:\\*\\.\\\\/\\?-]*$", "u"),
  ),
);

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    errorCode: Schema.optionalKey(Schema.String),
    datasyncErrorCode: Schema.optionalKey(Schema.String),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const InternalException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    errorCode: Schema.optionalKey(Schema.String),
  }),
);

export type InternalException = typeof InternalException.Type;

export const TaskExecutionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "TaskExecutionArn" }),
  ),
);

export type TaskExecutionArn = typeof TaskExecutionArn.Type;

export const ActivationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(29).annotate({
      expected: "a string with at most 29 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ActivationKey" }),
  ),
);

export type ActivationKey = typeof ActivationKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_4.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof VpcEndpointId.Type;

export const Ec2SubnetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_5.annotate({ identifier: "Ec2SubnetArn" }),
  ),
);

export type Ec2SubnetArn = typeof Ec2SubnetArn.Type;

export const Ec2SecurityGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_6.annotate({ identifier: "Ec2SecurityGroupArn" }),
  ),
);

export type Ec2SecurityGroupArn = typeof Ec2SecurityGroupArn.Type;

export const AgentArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_7.annotate({ identifier: "AgentArn" }),
  ),
);

export type AgentArn = typeof AgentArn.Type;

export const AzureBlobContainerUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(325).annotate({
      expected: "a string with at most 325 code points",
    }),
    schemaPattern_8.annotate({ identifier: "AzureBlobContainerUrl" }),
  ),
);

export type AzureBlobContainerUrl = typeof AzureBlobContainerUrl.Type;

export const AzureBlobAuthenticationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("SAS"), Schema.Literal("NONE")]).annotate({
      identifier: "AzureBlobAuthenticationType",
    }),
);

export type AzureBlobAuthenticationType =
  typeof AzureBlobAuthenticationType.Type;

export const AzureBlobType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("BLOCK").annotate({ identifier: "AzureBlobType" }),
);

export type AzureBlobType = typeof AzureBlobType.Type;

export const AzureAccessTier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("HOT"),
    Schema.Literal("COOL"),
    Schema.Literal("ARCHIVE"),
  ]).annotate({ identifier: "AzureAccessTier" }),
);

export type AzureAccessTier = typeof AzureAccessTier.Type;

export const AzureBlobSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_9.annotate({ identifier: "AzureBlobSubdirectory" }),
  ),
);

export type AzureBlobSubdirectory = typeof AzureBlobSubdirectory.Type;

export const LocationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_10.annotate({ identifier: "LocationArn" }),
  ),
);

export type LocationArn = typeof LocationArn.Type;

export const EfsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_11.annotate({ identifier: "EfsSubdirectory" }),
  ),
);

export type EfsSubdirectory = typeof EfsSubdirectory.Type;

export const EfsFilesystemArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_12.annotate({ identifier: "EfsFilesystemArn" }),
  ),
);

export type EfsFilesystemArn = typeof EfsFilesystemArn.Type;

export const EfsAccessPointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_13.annotate({ identifier: "EfsAccessPointArn" }),
  ),
);

export type EfsAccessPointArn = typeof EfsAccessPointArn.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_14.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const EfsInTransitEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("TLS1_2")]).annotate({
    identifier: "EfsInTransitEncryption",
  }),
);

export type EfsInTransitEncryption = typeof EfsInTransitEncryption.Type;

export const FsxFilesystemArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_15.annotate({ identifier: "FsxFilesystemArn" }),
  ),
);

export type FsxFilesystemArn = typeof FsxFilesystemArn.Type;

export const FsxLustreSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_16.annotate({ identifier: "FsxLustreSubdirectory" }),
  ),
);

export type FsxLustreSubdirectory = typeof FsxLustreSubdirectory.Type;

export const StorageVirtualMachineArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(162).annotate({
      expected: "a string with at most 162 code points",
    }),
    schemaPattern_17.annotate({ identifier: "StorageVirtualMachineArn" }),
  ),
);

export type StorageVirtualMachineArn = typeof StorageVirtualMachineArn.Type;

export const FsxOntapSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_18.annotate({ identifier: "FsxOntapSubdirectory" }),
  ),
);

export type FsxOntapSubdirectory = typeof FsxOntapSubdirectory.Type;

export const FsxOpenZfsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_19.annotate({ identifier: "FsxOpenZfsSubdirectory" }),
  ),
);

export type FsxOpenZfsSubdirectory = typeof FsxOpenZfsSubdirectory.Type;

export const FsxWindowsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_16.annotate({ identifier: "FsxWindowsSubdirectory" }),
  ),
);

export type FsxWindowsSubdirectory = typeof FsxWindowsSubdirectory.Type;

export const SmbUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(104).annotate({
      expected: "a string with at most 104 code points",
    }),
    schemaPattern_20.annotate({ identifier: "SmbUser" }),
  ),
);

export type SmbUser = typeof SmbUser.Type;

export const SmbDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(253).annotate({
      expected: "a string with at most 253 code points",
    }),
    schemaPattern_21.annotate({ identifier: "SmbDomain" }),
  ),
);

export type SmbDomain = typeof SmbDomain.Type;

export const SmbPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(104).annotate({
      expected: "a string with at most 104 code points",
    }),
    schemaPattern_22.annotate({ identifier: "SmbPassword" }),
  ),
);

export type SmbPassword = typeof SmbPassword.Type;

export const HdfsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_16.annotate({ identifier: "HdfsSubdirectory" }),
  ),
);

export type HdfsSubdirectory = typeof HdfsSubdirectory.Type;

export const KmsKeyProviderUri = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_23.annotate({ identifier: "KmsKeyProviderUri" }),
  ),
);

export type KmsKeyProviderUri = typeof KmsKeyProviderUri.Type;

export const HdfsAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("SIMPLE"), Schema.Literal("KERBEROS")]).annotate(
    { identifier: "HdfsAuthenticationType" },
  ),
);

export type HdfsAuthenticationType = typeof HdfsAuthenticationType.Type;

export const HdfsUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_24.annotate({ identifier: "HdfsUser" }),
  ),
);

export type HdfsUser = typeof HdfsUser.Type;

export const KerberosPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_25.annotate({ identifier: "KerberosPrincipal" }),
  ),
);

export type KerberosPrincipal = typeof KerberosPrincipal.Type;

export const KerberosKeytabFile = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(65536).annotate({
      identifier: "KerberosKeytabFile",
      expected: "a string with at most 65536 code points",
    }),
  ),
);

export type KerberosKeytabFile = typeof KerberosKeytabFile.Type;

export const KerberosKrb5ConfFile = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(131072).annotate({
      identifier: "KerberosKrb5ConfFile",
      expected: "a string with at most 131072 code points",
    }),
  ),
);

export type KerberosKrb5ConfFile = typeof KerberosKrb5ConfFile.Type;

export const NfsSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_26.annotate({ identifier: "NfsSubdirectory" }),
  ),
);

export type NfsSubdirectory = typeof NfsSubdirectory.Type;

export const ServerHostname = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_27.annotate({ identifier: "ServerHostname" }),
  ),
);

export type ServerHostname = typeof ServerHostname.Type;

export const ObjectStorageServerProtocol = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("HTTPS"), Schema.Literal("HTTP")]).annotate({
      identifier: "ObjectStorageServerProtocol",
    }),
);

export type ObjectStorageServerProtocol =
  typeof ObjectStorageServerProtocol.Type;

export const S3Subdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_11.annotate({ identifier: "S3Subdirectory" }),
  ),
);

export type S3Subdirectory = typeof S3Subdirectory.Type;

export const ObjectStorageBucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_28.annotate({ identifier: "ObjectStorageBucketName" }),
  ),
);

export type ObjectStorageBucketName = typeof ObjectStorageBucketName.Type;

export const ObjectStorageAccessKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_29.annotate({ identifier: "ObjectStorageAccessKey" }),
  ),
);

export type ObjectStorageAccessKey = typeof ObjectStorageAccessKey.Type;

export const ObjectStorageSecretKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_29.annotate({ identifier: "ObjectStorageSecretKey" }),
  ),
);

export type ObjectStorageSecretKey = typeof ObjectStorageSecretKey.Type;

export const ObjectStorageCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(32768).annotate({
      identifier: "ObjectStorageCertificate",
      expected: "a string with at most 32768 code points",
    }),
  ),
);

export type ObjectStorageCertificate = typeof ObjectStorageCertificate.Type;

export const S3BucketArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(268).annotate({
      expected: "a string with at most 268 code points",
    }),
    schemaPattern_30.annotate({ identifier: "S3BucketArn" }),
  ),
);

export type S3BucketArn = typeof S3BucketArn.Type;

export const S3StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("STANDARD_IA"),
    Schema.Literal("ONEZONE_IA"),
    Schema.Literal("INTELLIGENT_TIERING"),
    Schema.Literal("GLACIER"),
    Schema.Literal("DEEP_ARCHIVE"),
    Schema.Literal("OUTPOSTS"),
    Schema.Literal("GLACIER_INSTANT_RETRIEVAL"),
  ]).annotate({ identifier: "S3StorageClass" }),
);

export type S3StorageClass = typeof S3StorageClass.Type;

export const SmbSubdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_16.annotate({ identifier: "SmbSubdirectory" }),
  ),
);

export type SmbSubdirectory = typeof SmbSubdirectory.Type;

export const SmbAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NTLM"), Schema.Literal("KERBEROS")]).annotate({
    identifier: "SmbAuthenticationType",
  }),
);

export type SmbAuthenticationType = typeof SmbAuthenticationType.Type;

export const ServerIpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
    Schema.isMaxCodePoints(39).annotate({
      expected: "a string with at most 39 code points",
    }),
    schemaPattern_31.annotate({ identifier: "ServerIpAddress" }),
  ),
);

export type ServerIpAddress = typeof ServerIpAddress.Type;

export const LogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(562).annotate({
      expected: "a string with at most 562 code points",
    }),
    schemaPattern_32.annotate({ identifier: "LogGroupArn" }),
  ),
);

export type LogGroupArn = typeof LogGroupArn.Type;

export const TaskMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("BASIC"), Schema.Literal("ENHANCED")]).annotate({
    identifier: "TaskMode",
  }),
);

export type TaskMode = typeof TaskMode.Type;

export const TaskArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_33.annotate({ identifier: "TaskArn" }),
  ),
);

export type TaskArn = typeof TaskArn.Type;

export const AgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ONLINE"), Schema.Literal("OFFLINE")]).annotate({
    identifier: "AgentStatus",
  }),
);

export type AgentStatus = typeof AgentStatus.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PUBLIC"),
    Schema.Literal("PRIVATE_LINK"),
    Schema.Literal("FIPS"),
    Schema.Literal("FIPS_PRIVATE_LINK"),
  ]).annotate({ identifier: "EndpointType" }),
);

export type EndpointType = typeof EndpointType.Type;

export const LocationUri = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4360).annotate({
      expected: "a string with at most 4360 code points",
    }),
    schemaPattern_34.annotate({ identifier: "LocationUri" }),
  ),
);

export type LocationUri = typeof LocationUri.Type;

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AVAILABLE"),
    Schema.Literal("CREATING"),
    Schema.Literal("QUEUED"),
    Schema.Literal("RUNNING"),
    Schema.Literal("UNAVAILABLE"),
  ]).annotate({ identifier: "TaskStatus" }),
);

export type TaskStatus = typeof TaskStatus.Type;

export const NetworkInterfaceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_35.annotate({ identifier: "NetworkInterfaceArn" }),
  ),
);

export type NetworkInterfaceArn = typeof NetworkInterfaceArn.Type;

export const TaskExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("QUEUED"),
    Schema.Literal("CANCELLING"),
    Schema.Literal("LAUNCHING"),
    Schema.Literal("PREPARING"),
    Schema.Literal("TRANSFERRING"),
    Schema.Literal("VERIFYING"),
    Schema.Literal("SUCCESS"),
    Schema.Literal("ERROR"),
  ]).annotate({ identifier: "TaskExecutionStatus" }),
);

export type TaskExecutionStatus = typeof TaskExecutionStatus.Type;

export const TaskExecutionFilesListedDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AtSource: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      AtDestinationForDelete: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "TaskExecutionFilesListedDetail" }),
);

export type TaskExecutionFilesListedDetail =
  typeof TaskExecutionFilesListedDetail.Type;

export const TaskExecutionFilesFailedDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Prepare: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Transfer: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Verify: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Delete: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "TaskExecutionFilesFailedDetail" }),
);

export type TaskExecutionFilesFailedDetail =
  typeof TaskExecutionFilesFailedDetail.Type;

export const TaskExecutionFoldersListedDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AtSource: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      AtDestinationForDelete: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "TaskExecutionFoldersListedDetail" }),
  );

export type TaskExecutionFoldersListedDetail =
  typeof TaskExecutionFoldersListedDetail.Type;

export const TaskExecutionFoldersFailedDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      List: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Prepare: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Transfer: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Verify: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Delete: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "TaskExecutionFoldersFailedDetail" }),
  );

export type TaskExecutionFoldersFailedDetail =
  typeof TaskExecutionFoldersFailedDetail.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(65535).annotate({
      expected: "a string with at most 65535 code points",
    }),
    schemaPattern_36.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_37.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof TaggableResourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_38.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const UpdatedEfsAccessPointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_39.annotate({ identifier: "UpdatedEfsAccessPointArn" }),
  ),
);

export type UpdatedEfsAccessPointArn = typeof UpdatedEfsAccessPointArn.Type;

export const UpdatedEfsIamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_40.annotate({ identifier: "UpdatedEfsIamRoleArn" }),
  ),
);

export type UpdatedEfsIamRoleArn = typeof UpdatedEfsIamRoleArn.Type;

export const UpdateSmbDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(253).annotate({
      expected: "a string with at most 253 code points",
    }),
    schemaPattern_41.annotate({ identifier: "UpdateSmbDomain" }),
  ),
);

export type UpdateSmbDomain = typeof UpdateSmbDomain.Type;

export const AzureBlobSasToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_25.annotate({ identifier: "AzureBlobSasToken" }),
  ),
);

export type AzureBlobSasToken = typeof AzureBlobSasToken.Type;

export const SecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_42.annotate({ identifier: "SecretArn" }),
  ),
);

export type SecretArn = typeof SecretArn.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_43.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const IamRoleArnOrEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_44.annotate({ identifier: "IamRoleArnOrEmptyString" }),
  ),
);

export type IamRoleArnOrEmptyString = typeof IamRoleArnOrEmptyString.Type;

export const HdfsServerHostname = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_45.annotate({ identifier: "HdfsServerHostname" }),
  ),
);

export type HdfsServerHostname = typeof HdfsServerHostname.Type;

export const HdfsRpcProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DISABLED"),
    Schema.Literal("AUTHENTICATION"),
    Schema.Literal("INTEGRITY"),
    Schema.Literal("PRIVACY"),
  ]).annotate({ identifier: "HdfsRpcProtection" }),
);

export type HdfsRpcProtection = typeof HdfsRpcProtection.Type;

export const HdfsDataTransferProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DISABLED"),
    Schema.Literal("AUTHENTICATION"),
    Schema.Literal("INTEGRITY"),
    Schema.Literal("PRIVACY"),
  ]).annotate({ identifier: "HdfsDataTransferProtection" }),
);

export type HdfsDataTransferProtection = typeof HdfsDataTransferProtection.Type;

export const NfsVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AUTOMATIC"),
    Schema.Literal("NFS3"),
    Schema.Literal("NFS4_0"),
    Schema.Literal("NFS4_1"),
    Schema.Literal("NFS4_2"),
  ]).annotate({ identifier: "NfsVersion" }),
);

export type NfsVersion = typeof NfsVersion.Type;

export const SmbVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AUTOMATIC"),
    Schema.Literal("SMB2"),
    Schema.Literal("SMB3"),
    Schema.Literal("SMB1"),
    Schema.Literal("SMB2_0"),
  ]).annotate({ identifier: "SmbVersion" }),
);

export type SmbVersion = typeof SmbVersion.Type;

export const VerifyMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("POINT_IN_TIME_CONSISTENT"),
    Schema.Literal("ONLY_FILES_TRANSFERRED"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "VerifyMode" }),
);

export type VerifyMode = typeof VerifyMode.Type;

export const OverwriteMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ALWAYS"), Schema.Literal("NEVER")]).annotate({
    identifier: "OverwriteMode",
  }),
);

export type OverwriteMode = typeof OverwriteMode.Type;

export const Atime = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("BEST_EFFORT"),
  ]).annotate({ identifier: "Atime" }),
);

export type Atime = typeof Atime.Type;

export const Mtime = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("PRESERVE")]).annotate({
    identifier: "Mtime",
  }),
);

export type Mtime = typeof Mtime.Type;

export const Uid = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("INT_VALUE"),
    Schema.Literal("NAME"),
    Schema.Literal("BOTH"),
  ]).annotate({ identifier: "Uid" }),
);

export type Uid = typeof Uid.Type;

export const Gid = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("INT_VALUE"),
    Schema.Literal("NAME"),
    Schema.Literal("BOTH"),
  ]).annotate({ identifier: "Gid" }),
);

export type Gid = typeof Gid.Type;

export const PreserveDeletedFiles = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("PRESERVE"), Schema.Literal("REMOVE")]).annotate(
    { identifier: "PreserveDeletedFiles" },
  ),
);

export type PreserveDeletedFiles = typeof PreserveDeletedFiles.Type;

export const PreserveDevices = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("PRESERVE")]).annotate({
    identifier: "PreserveDevices",
  }),
);

export type PreserveDevices = typeof PreserveDevices.Type;

export const PosixPermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("PRESERVE")]).annotate({
    identifier: "PosixPermissions",
  }),
);

export type PosixPermissions = typeof PosixPermissions.Type;

export const TaskQueueing = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "TaskQueueing" }),
);

export type TaskQueueing = typeof TaskQueueing.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OFF"),
    Schema.Literal("BASIC"),
    Schema.Literal("TRANSFER"),
  ]).annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const TransferMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("CHANGED"), Schema.Literal("ALL")]).annotate({
    identifier: "TransferMode",
  }),
);

export type TransferMode = typeof TransferMode.Type;

export const SmbSecurityDescriptorCopyFlags = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("NONE"),
      Schema.Literal("OWNER_DACL"),
      Schema.Literal("OWNER_DACL_SACL"),
    ]).annotate({ identifier: "SmbSecurityDescriptorCopyFlags" }),
);

export type SmbSecurityDescriptorCopyFlags =
  typeof SmbSecurityDescriptorCopyFlags.Type;

export const ObjectTags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("PRESERVE"), Schema.Literal("NONE")]).annotate({
    identifier: "ObjectTags",
  }),
);

export type ObjectTags = typeof ObjectTags.Type;

export const ObjectMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("PRESERVE"), Schema.Literal("NONE")]).annotate({
    identifier: "ObjectMetadata",
  }),
);

export type ObjectMetadata = typeof ObjectMetadata.Type;

export const FilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("SIMPLE_PATTERN").annotate({ identifier: "FilterType" }),
);

export type FilterType = typeof FilterType.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(102400).annotate({
      expected: "a string with at most 102400 code points",
    }),
    schemaPattern_46.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const ScheduleExpressionCron = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_47.annotate({ identifier: "ScheduleExpressionCron" }),
  ),
);

export type ScheduleExpressionCron = typeof ScheduleExpressionCron.Type;

export const ScheduleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "ScheduleStatus" }),
);

export type ScheduleStatus = typeof ScheduleStatus.Type;

export const ManifestAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TRANSFER").annotate({ identifier: "ManifestAction" }),
);

export type ManifestAction = typeof ManifestAction.Type;

export const ManifestFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("CSV").annotate({ identifier: "ManifestFormat" }),
);

export type ManifestFormat = typeof ManifestFormat.Type;

export const ReportOutputType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUMMARY_ONLY"),
    Schema.Literal("STANDARD"),
  ]).annotate({ identifier: "ReportOutputType" }),
);

export type ReportOutputType = typeof ReportOutputType.Type;

export const ReportLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ERRORS_ONLY"),
    Schema.Literal("SUCCESSES_AND_ERRORS"),
  ]).annotate({ identifier: "ReportLevel" }),
);

export type ReportLevel = typeof ReportLevel.Type;

export const ObjectVersionIds = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("INCLUDE"), Schema.Literal("NONE")]).annotate({
    identifier: "ObjectVersionIds",
  }),
);

export type ObjectVersionIds = typeof ObjectVersionIds.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
    Schema.isMaxCodePoints(15).annotate({
      expected: "a string with at most 15 code points",
    }),
    schemaPattern_48.annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const AgentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_3.annotate({ identifier: "AgentVersion" }),
  ),
);

export type AgentVersion = typeof AgentVersion.Type;

export const ScheduleDisabledReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      expected: "a string with at most 8192 code points",
    }),
    schemaPattern_49.annotate({ identifier: "ScheduleDisabledReason" }),
  ),
);

export type ScheduleDisabledReason = typeof ScheduleDisabledReason.Type;

export const ScheduleDisabledBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("USER"), Schema.Literal("SERVICE")]).annotate({
    identifier: "ScheduleDisabledBy",
  }),
);

export type ScheduleDisabledBy = typeof ScheduleDisabledBy.Type;

export const PhaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING"),
    Schema.Literal("SUCCESS"),
    Schema.Literal("ERROR"),
  ]).annotate({ identifier: "PhaseStatus" }),
);

export type PhaseStatus = typeof PhaseStatus.Type;

export const LocationFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LocationUri"),
    Schema.Literal("LocationType"),
    Schema.Literal("CreationTime"),
  ]).annotate({ identifier: "LocationFilterName" }),
);

export type LocationFilterName = typeof LocationFilterName.Type;

export const FilterAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_50.annotate({ identifier: "FilterAttributeValue" }),
  ),
);

export type FilterAttributeValue = typeof FilterAttributeValue.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Equals"),
    Schema.Literal("NotEquals"),
    Schema.Literal("In"),
    Schema.Literal("LessThanOrEqual"),
    Schema.Literal("LessThan"),
    Schema.Literal("GreaterThanOrEqual"),
    Schema.Literal("GreaterThan"),
    Schema.Literal("Contains"),
    Schema.Literal("NotContains"),
    Schema.Literal("BeginsWith"),
  ]).annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const TaskFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LocationId"),
    Schema.Literal("CreationTime"),
  ]).annotate({ identifier: "TaskFilterName" }),
);

export type TaskFilterName = typeof TaskFilterName.Type;

export const S3ObjectVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_25.annotate({ identifier: "S3ObjectVersionId" }),
  ),
);

export type S3ObjectVersionId = typeof S3ObjectVersionId.Type;

export const CancelTaskExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskExecutionArn: TaskExecutionArn,
  }),
);

export type CancelTaskExecutionRequest = typeof CancelTaskExecutionRequest.Type;

export const DescribeTaskExecutionRequest = CancelTaskExecutionRequest;

export type DescribeTaskExecutionRequest =
  typeof DescribeTaskExecutionRequest.Type;

export const StartTaskExecutionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskExecutionArn: Schema.optionalKey(TaskExecutionArn),
  }),
);

export type StartTaskExecutionResponse = typeof StartTaskExecutionResponse.Type;

export const Ec2Config = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubnetArn: Ec2SubnetArn,
    SecurityGroupArns: Schema.Array(Ec2SecurityGroupArn).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "Ec2Config" }),
);

export type Ec2Config = typeof Ec2Config.Type;

export const CreateAgentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AgentArn: Schema.optionalKey(AgentArn),
  }),
);

export type CreateAgentResponse = typeof CreateAgentResponse.Type;

export const DeleteAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AgentArn: AgentArn,
  }),
);

export type DeleteAgentRequest = typeof DeleteAgentRequest.Type;

export const DescribeAgentRequest = DeleteAgentRequest;

export type DescribeAgentRequest = typeof DescribeAgentRequest.Type;

export const UpdateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AgentArn: AgentArn,
    Name: Schema.optionalKey(TagValue),
  }),
);

export type UpdateAgentRequest = typeof UpdateAgentRequest.Type;

export const OnPremConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AgentArns: Schema.Array(AgentArn).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(8).annotate({
        expected: "a value with a length of at most 8",
      }),
    ),
  }).annotate({ identifier: "OnPremConfig" }),
);

export type OnPremConfig = typeof OnPremConfig.Type;

export const CreateLocationAzureBlobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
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
  Schema.Struct({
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
  Schema.Struct({
    BucketAccessRoleArn: IamRoleArn,
  }).annotate({ identifier: "S3Config" }),
);

export type S3Config = typeof S3Config.Type;

export const ReportDestinationS3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subdirectory: Schema.optionalKey(S3Subdirectory),
    S3BucketArn: S3BucketArn,
    BucketAccessRoleArn: IamRoleArn,
  }).annotate({ identifier: "ReportDestinationS3" }),
);

export type ReportDestinationS3 = typeof ReportDestinationS3.Type;

export const UpdateLocationFsxLustreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: LocationArn,
      Subdirectory: Schema.optionalKey(SmbSubdirectory),
    }),
);

export type UpdateLocationFsxLustreRequest =
  typeof UpdateLocationFsxLustreRequest.Type;

export const CreateTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskArn: Schema.optionalKey(TaskArn),
  }),
);

export type CreateTaskResponse = typeof CreateTaskResponse.Type;

export const DeleteTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskArn: TaskArn,
  }),
);

export type DeleteTaskRequest = typeof DeleteTaskRequest.Type;

export const DescribeTaskRequest = DeleteTaskRequest;

export type DescribeTaskRequest = typeof DescribeTaskRequest.Type;

export const DescribeLocationFsxLustreResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      SecurityGroupArns: Schema.optionalKey(
        Schema.Array(Ec2SecurityGroupArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type DescribeLocationFsxLustreResponse =
  typeof DescribeLocationFsxLustreResponse.Type;

export const LocationListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocationArn: Schema.optionalKey(LocationArn),
    LocationUri: Schema.optionalKey(LocationUri),
  }).annotate({ identifier: "LocationListEntry" }),
);

export type LocationListEntry = typeof LocationListEntry.Type;

export const TaskListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskArn: Schema.optionalKey(TaskArn),
    Status: Schema.optionalKey(TaskStatus),
    Name: Schema.optionalKey(TagValue),
    TaskMode: Schema.optionalKey(TaskMode),
  }).annotate({ identifier: "TaskListEntry" }),
);

export type TaskListEntry = typeof TaskListEntry.Type;

export const TaskExecutionListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskExecutionArn: Schema.optionalKey(TaskExecutionArn),
    Status: Schema.optionalKey(TaskExecutionStatus),
    TaskMode: Schema.optionalKey(TaskMode),
  }).annotate({ identifier: "TaskExecutionListEntry" }),
);

export type TaskExecutionListEntry = typeof TaskExecutionListEntry.Type;

export const ListAgentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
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
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListAgentsRequest = typeof ListAgentsRequest.Type;

export const ListTaskExecutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskArn: Schema.optionalKey(TaskArn),
    MaxResults: Schema.optionalKey(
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
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListTaskExecutionsRequest = typeof ListTaskExecutionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: TaggableResourceArn,
    MaxResults: Schema.optionalKey(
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
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: TaggableResourceArn,
    Keys: Schema.Array(TagKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "TagListEntry" }),
);

export type TagListEntry = typeof TagListEntry.Type;

export const UpdateLocationEfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocationArn: LocationArn,
    Subdirectory: Schema.optionalKey(EfsSubdirectory),
    AccessPointArn: Schema.optionalKey(UpdatedEfsAccessPointArn),
    FileSystemAccessRoleArn: Schema.optionalKey(UpdatedEfsIamRoleArn),
    InTransitEncryption: Schema.optionalKey(EfsInTransitEncryption),
  }),
);

export type UpdateLocationEfsRequest = typeof UpdateLocationEfsRequest.Type;

export const AzureBlobSasConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Token: AzureBlobSasToken,
  }).annotate({ identifier: "AzureBlobSasConfiguration" }),
);

export type AzureBlobSasConfiguration = typeof AzureBlobSasConfiguration.Type;

export const ManagedSecretConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretArn: Schema.optionalKey(SecretArn),
  }).annotate({ identifier: "ManagedSecretConfig" }),
);

export type ManagedSecretConfig = typeof ManagedSecretConfig.Type;

export const CmkSecretConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretArn: Schema.optionalKey(SecretArn),
    KmsKeyArn: Schema.optionalKey(KmsKeyArn),
  }).annotate({ identifier: "CmkSecretConfig" }),
);

export type CmkSecretConfig = typeof CmkSecretConfig.Type;

export const CustomSecretConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretArn: Schema.optionalKey(SecretArn),
    SecretAccessRoleArn: Schema.optionalKey(IamRoleArnOrEmptyString),
  }).annotate({ identifier: "CustomSecretConfig" }),
);

export type CustomSecretConfig = typeof CustomSecretConfig.Type;

export const HdfsNameNode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Hostname: HdfsServerHostname,
    Port: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(65536).annotate({
        expected: "a value less than or equal to 65536",
      }),
    ),
  }).annotate({ identifier: "HdfsNameNode" }),
);

export type HdfsNameNode = typeof HdfsNameNode.Type;

export const QopConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RpcProtection: Schema.optionalKey(HdfsRpcProtection),
    DataTransferProtection: Schema.optionalKey(HdfsDataTransferProtection),
  }).annotate({ identifier: "QopConfiguration" }),
);

export type QopConfiguration = typeof QopConfiguration.Type;

export const NfsMountOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Version: Schema.optionalKey(NfsVersion),
  }).annotate({ identifier: "NfsMountOptions" }),
);

export type NfsMountOptions = typeof NfsMountOptions.Type;

export const SmbMountOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Version: Schema.optionalKey(SmbVersion),
  }).annotate({ identifier: "SmbMountOptions" }),
);

export type SmbMountOptions = typeof SmbMountOptions.Type;

export const Options = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VerifyMode: Schema.optionalKey(VerifyMode),
    OverwriteMode: Schema.optionalKey(OverwriteMode),
    Atime: Schema.optionalKey(Atime),
    Mtime: Schema.optionalKey(Mtime),
    Uid: Schema.optionalKey(Uid),
    Gid: Schema.optionalKey(Gid),
    PreserveDeletedFiles: Schema.optionalKey(PreserveDeletedFiles),
    PreserveDevices: Schema.optionalKey(PreserveDevices),
    PosixPermissions: Schema.optionalKey(PosixPermissions),
    BytesPerSecond: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ),
    ),
    TaskQueueing: Schema.optionalKey(TaskQueueing),
    LogLevel: Schema.optionalKey(LogLevel),
    TransferMode: Schema.optionalKey(TransferMode),
    SecurityDescriptorCopyFlags: Schema.optionalKey(
      SmbSecurityDescriptorCopyFlags,
    ),
    ObjectTags: Schema.optionalKey(ObjectTags),
    ObjectMetadata: Schema.optionalKey(ObjectMetadata),
  }).annotate({ identifier: "Options" }),
);

export type Options = typeof Options.Type;

export const FilterRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FilterType: Schema.optionalKey(FilterType),
    Value: Schema.optionalKey(FilterValue),
  }).annotate({ identifier: "FilterRule" }),
);

export type FilterRule = typeof FilterRule.Type;

export const TaskSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ScheduleExpression: ScheduleExpressionCron,
    Status: Schema.optionalKey(ScheduleStatus),
  }).annotate({ identifier: "TaskSchedule" }),
);

export type TaskSchedule = typeof TaskSchedule.Type;

export const ReportOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReportLevel: Schema.optionalKey(ReportLevel),
  }).annotate({ identifier: "ReportOverride" }),
);

export type ReportOverride = typeof ReportOverride.Type;

export const PrivateLinkConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcEndpointId: Schema.optionalKey(VpcEndpointId),
    PrivateLinkEndpoint: Schema.optionalKey(Endpoint),
    SubnetArns: Schema.optionalKey(
      Schema.Array(Ec2SubnetArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    SecurityGroupArns: Schema.optionalKey(
      Schema.Array(Ec2SecurityGroupArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }).annotate({ identifier: "PrivateLinkConfig" }),
);

export type PrivateLinkConfig = typeof PrivateLinkConfig.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Version: Schema.optionalKey(AgentVersion),
  }).annotate({ identifier: "Platform" }),
);

export type Platform = typeof Platform.Type;

export const TaskScheduleDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StatusUpdateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DisabledReason: Schema.optionalKey(ScheduleDisabledReason),
    DisabledBy: Schema.optionalKey(ScheduleDisabledBy),
  }).annotate({ identifier: "TaskScheduleDetails" }),
);

export type TaskScheduleDetails = typeof TaskScheduleDetails.Type;

export const TaskExecutionResultDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PrepareDuration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PrepareStatus: Schema.optionalKey(PhaseStatus),
    TotalDuration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TransferDuration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TransferStatus: Schema.optionalKey(PhaseStatus),
    VerifyDuration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    VerifyStatus: Schema.optionalKey(PhaseStatus),
    ErrorCode: Schema.optionalKey(Schema.String),
    ErrorDetail: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TaskExecutionResultDetail" }),
);

export type TaskExecutionResultDetail = typeof TaskExecutionResultDetail.Type;

export const ReportResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: Schema.optionalKey(PhaseStatus),
    ErrorCode: Schema.optionalKey(Schema.String),
    ErrorDetail: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ReportResult" }),
);

export type ReportResult = typeof ReportResult.Type;

export const LocationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: LocationFilterName,
    Values: Schema.Array(FilterAttributeValue),
    Operator: Operator,
  }).annotate({ identifier: "LocationFilter" }),
);

export type LocationFilter = typeof LocationFilter.Type;

export const TaskFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: TaskFilterName,
    Values: Schema.Array(FilterAttributeValue),
    Operator: Operator,
  }).annotate({ identifier: "TaskFilter" }),
);

export type TaskFilter = typeof TaskFilter.Type;

export const S3ManifestConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ManifestObjectPath: S3Subdirectory,
    BucketAccessRoleArn: IamRoleArn,
    S3BucketArn: S3BucketArn,
    ManifestObjectVersionId: Schema.optionalKey(S3ObjectVersionId),
  }).annotate({ identifier: "S3ManifestConfig" }),
);

export type S3ManifestConfig = typeof S3ManifestConfig.Type;

export const DescribeLocationEfsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      Ec2Config: Schema.optionalKey(Ec2Config),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AccessPointArn: Schema.optionalKey(EfsAccessPointArn),
      FileSystemAccessRoleArn: Schema.optionalKey(IamRoleArn),
      InTransitEncryption: Schema.optionalKey(EfsInTransitEncryption),
    }),
);

export type DescribeLocationEfsResponse =
  typeof DescribeLocationEfsResponse.Type;

export const DescribeLocationS3Response = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocationArn: Schema.optionalKey(LocationArn),
    LocationUri: Schema.optionalKey(LocationUri),
    S3StorageClass: Schema.optionalKey(S3StorageClass),
    S3Config: Schema.optionalKey(S3Config),
    AgentArns: Schema.optionalKey(
      Schema.Array(AgentArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type DescribeLocationS3Response = typeof DescribeLocationS3Response.Type;

export const UpdateLocationS3Request = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocationArn: LocationArn,
    Subdirectory: Schema.optionalKey(S3Subdirectory),
    S3StorageClass: Schema.optionalKey(S3StorageClass),
    S3Config: Schema.optionalKey(S3Config),
  }),
);

export type UpdateLocationS3Request = typeof UpdateLocationS3Request.Type;

export const ReportDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3: Schema.optionalKey(ReportDestinationS3),
  }).annotate({ identifier: "ReportDestination" }),
);

export type ReportDestination = typeof ReportDestination.Type;

export const ListLocationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Locations: Schema.optionalKey(Schema.Array(LocationListEntry)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListLocationsResponse = typeof ListLocationsResponse.Type;

export const ListTasksResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tasks: Schema.optionalKey(Schema.Array(TaskListEntry)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListTasksResponse = typeof ListTasksResponse.Type;

export const ListTaskExecutionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskExecutions: Schema.optionalKey(Schema.Array(TaskExecutionListEntry)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListTaskExecutionsResponse = typeof ListTaskExecutionsResponse.Type;

export const CreateAgentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActivationKey: ActivationKey,
    AgentName: Schema.optionalKey(TagValue),
    Tags: Schema.optionalKey(
      Schema.Array(TagListEntry).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    VpcEndpointId: Schema.optionalKey(VpcEndpointId),
    SubnetArns: Schema.optionalKey(
      Schema.Array(Ec2SubnetArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    SecurityGroupArns: Schema.optionalKey(
      Schema.Array(Ec2SecurityGroupArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }),
);

export type CreateAgentRequest = typeof CreateAgentRequest.Type;

export const CreateLocationEfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subdirectory: Schema.optionalKey(EfsSubdirectory),
    EfsFilesystemArn: EfsFilesystemArn,
    Ec2Config: Ec2Config,
    Tags: Schema.optionalKey(
      Schema.Array(TagListEntry).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    AccessPointArn: Schema.optionalKey(EfsAccessPointArn),
    FileSystemAccessRoleArn: Schema.optionalKey(IamRoleArn),
    InTransitEncryption: Schema.optionalKey(EfsInTransitEncryption),
  }),
);

export type CreateLocationEfsRequest = typeof CreateLocationEfsRequest.Type;

export const CreateLocationFsxLustreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FsxFilesystemArn: FsxFilesystemArn,
      SecurityGroupArns: Schema.Array(Ec2SecurityGroupArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
      Subdirectory: Schema.optionalKey(FsxLustreSubdirectory),
      Tags: Schema.optionalKey(
        Schema.Array(TagListEntry).check(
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

export type CreateLocationFsxLustreRequest =
  typeof CreateLocationFsxLustreRequest.Type;

export const CreateLocationS3Request = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subdirectory: Schema.optionalKey(S3Subdirectory),
    S3BucketArn: S3BucketArn,
    S3StorageClass: Schema.optionalKey(S3StorageClass),
    S3Config: S3Config,
    AgentArns: Schema.optionalKey(
      Schema.Array(AgentArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(TagListEntry).check(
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

export type CreateLocationS3Request = typeof CreateLocationS3Request.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(
        Schema.Array(TagListEntry).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(55).annotate({
            expected: "a value with a length of at most 55",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: TaggableResourceArn,
    Tags: Schema.Array(TagListEntry).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateLocationAzureBlobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ContainerUrl: AzureBlobContainerUrl,
      AuthenticationType: AzureBlobAuthenticationType,
      SasConfiguration: Schema.optionalKey(AzureBlobSasConfiguration),
      BlobType: Schema.optionalKey(AzureBlobType),
      AccessTier: Schema.optionalKey(AzureAccessTier),
      Subdirectory: Schema.optionalKey(AzureBlobSubdirectory),
      AgentArns: Schema.optionalKey(
        Schema.Array(AgentArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(8).annotate({
            expected: "a value with a length of at most 8",
          }),
        ),
      ),
      Tags: Schema.optionalKey(
        Schema.Array(TagListEntry).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
);

export type CreateLocationAzureBlobRequest =
  typeof CreateLocationAzureBlobRequest.Type;

export const CreateLocationFsxWindowsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Subdirectory: Schema.optionalKey(FsxWindowsSubdirectory),
      FsxFilesystemArn: FsxFilesystemArn,
      SecurityGroupArns: Schema.Array(Ec2SecurityGroupArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
      Tags: Schema.optionalKey(
        Schema.Array(TagListEntry).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      User: SmbUser,
      Domain: Schema.optionalKey(SmbDomain),
      Password: Schema.optionalKey(SmbPassword),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
);

export type CreateLocationFsxWindowsRequest =
  typeof CreateLocationFsxWindowsRequest.Type;

export const CreateLocationObjectStorageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ServerHostname: ServerHostname,
      ServerPort: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
      ServerProtocol: Schema.optionalKey(ObjectStorageServerProtocol),
      Subdirectory: Schema.optionalKey(S3Subdirectory),
      BucketName: ObjectStorageBucketName,
      AccessKey: Schema.optionalKey(ObjectStorageAccessKey),
      SecretKey: Schema.optionalKey(ObjectStorageSecretKey),
      AgentArns: Schema.optionalKey(
        Schema.Array(AgentArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(8).annotate({
            expected: "a value with a length of at most 8",
          }),
        ),
      ),
      Tags: Schema.optionalKey(
        Schema.Array(TagListEntry).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      ServerCertificate: Schema.optionalKey(ObjectStorageCertificate),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
  );

export type CreateLocationObjectStorageRequest =
  typeof CreateLocationObjectStorageRequest.Type;

export const DescribeLocationAzureBlobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      AuthenticationType: Schema.optionalKey(AzureBlobAuthenticationType),
      BlobType: Schema.optionalKey(AzureBlobType),
      AccessTier: Schema.optionalKey(AzureAccessTier),
      AgentArns: Schema.optionalKey(
        Schema.Array(AgentArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(8).annotate({
            expected: "a value with a length of at most 8",
          }),
        ),
      ),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
  );

export type DescribeLocationAzureBlobResponse =
  typeof DescribeLocationAzureBlobResponse.Type;

export const DescribeLocationFsxWindowsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      SecurityGroupArns: Schema.optionalKey(
        Schema.Array(Ec2SecurityGroupArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      User: Schema.optionalKey(SmbUser),
      Domain: Schema.optionalKey(SmbDomain),
      ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
  );

export type DescribeLocationFsxWindowsResponse =
  typeof DescribeLocationFsxWindowsResponse.Type;

export const DescribeLocationObjectStorageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      AccessKey: Schema.optionalKey(ObjectStorageAccessKey),
      ServerPort: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
      ServerProtocol: Schema.optionalKey(ObjectStorageServerProtocol),
      AgentArns: Schema.optionalKey(
        Schema.Array(AgentArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(8).annotate({
            expected: "a value with a length of at most 8",
          }),
        ),
      ),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ServerCertificate: Schema.optionalKey(ObjectStorageCertificate),
      ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
  );

export type DescribeLocationObjectStorageResponse =
  typeof DescribeLocationObjectStorageResponse.Type;

export const UpdateLocationAzureBlobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: LocationArn,
      Subdirectory: Schema.optionalKey(AzureBlobSubdirectory),
      AuthenticationType: Schema.optionalKey(AzureBlobAuthenticationType),
      SasConfiguration: Schema.optionalKey(AzureBlobSasConfiguration),
      BlobType: Schema.optionalKey(AzureBlobType),
      AccessTier: Schema.optionalKey(AzureAccessTier),
      AgentArns: Schema.optionalKey(
        Schema.Array(AgentArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(8).annotate({
            expected: "a value with a length of at most 8",
          }),
        ),
      ),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
);

export type UpdateLocationAzureBlobRequest =
  typeof UpdateLocationAzureBlobRequest.Type;

export const UpdateLocationFsxWindowsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: LocationArn,
      Subdirectory: Schema.optionalKey(FsxWindowsSubdirectory),
      Domain: Schema.optionalKey(UpdateSmbDomain),
      User: Schema.optionalKey(SmbUser),
      Password: Schema.optionalKey(SmbPassword),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
);

export type UpdateLocationFsxWindowsRequest =
  typeof UpdateLocationFsxWindowsRequest.Type;

export const UpdateLocationObjectStorageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocationArn: LocationArn,
      ServerPort: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
      ServerProtocol: Schema.optionalKey(ObjectStorageServerProtocol),
      Subdirectory: Schema.optionalKey(S3Subdirectory),
      ServerHostname: Schema.optionalKey(ServerHostname),
      AccessKey: Schema.optionalKey(ObjectStorageAccessKey),
      SecretKey: Schema.optionalKey(ObjectStorageSecretKey),
      AgentArns: Schema.optionalKey(
        Schema.Array(AgentArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(8).annotate({
            expected: "a value with a length of at most 8",
          }),
        ),
      ),
      ServerCertificate: Schema.optionalKey(ObjectStorageCertificate),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
  );

export type UpdateLocationObjectStorageRequest =
  typeof UpdateLocationObjectStorageRequest.Type;

export const CreateLocationHdfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subdirectory: Schema.optionalKey(HdfsSubdirectory),
    NameNodes: Schema.Array(HdfsNameNode).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    BlockSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1048576).annotate({
          expected: "a value greater than or equal to 1048576",
        }),
        Schema.isLessThanOrEqualTo(1073741824).annotate({
          expected: "a value less than or equal to 1073741824",
        }),
      ),
    ),
    ReplicationFactor: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(512).annotate({
          expected: "a value less than or equal to 512",
        }),
      ),
    ),
    KmsKeyProviderUri: Schema.optionalKey(KmsKeyProviderUri),
    QopConfiguration: Schema.optionalKey(QopConfiguration),
    AuthenticationType: HdfsAuthenticationType,
    SimpleUser: Schema.optionalKey(HdfsUser),
    KerberosPrincipal: Schema.optionalKey(KerberosPrincipal),
    KerberosKeytab: Schema.optionalKey(KerberosKeytabFile),
    KerberosKrb5Conf: Schema.optionalKey(KerberosKrb5ConfFile),
    AgentArns: Schema.Array(AgentArn).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(8).annotate({
        expected: "a value with a length of at most 8",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(TagListEntry).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
    CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
  }),
);

export type CreateLocationHdfsRequest = typeof CreateLocationHdfsRequest.Type;

export const DescribeLocationHdfsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      NameNodes: Schema.optionalKey(
        Schema.Array(HdfsNameNode).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      BlockSize: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1048576).annotate({
            expected: "a value greater than or equal to 1048576",
          }),
          Schema.isLessThanOrEqualTo(1073741824).annotate({
            expected: "a value less than or equal to 1073741824",
          }),
        ),
      ),
      ReplicationFactor: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(512).annotate({
            expected: "a value less than or equal to 512",
          }),
        ),
      ),
      KmsKeyProviderUri: Schema.optionalKey(KmsKeyProviderUri),
      QopConfiguration: Schema.optionalKey(QopConfiguration),
      AuthenticationType: Schema.optionalKey(HdfsAuthenticationType),
      SimpleUser: Schema.optionalKey(HdfsUser),
      KerberosPrincipal: Schema.optionalKey(KerberosPrincipal),
      AgentArns: Schema.optionalKey(
        Schema.Array(AgentArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(8).annotate({
            expected: "a value with a length of at most 8",
          }),
        ),
      ),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
);

export type DescribeLocationHdfsResponse =
  typeof DescribeLocationHdfsResponse.Type;

export const UpdateLocationHdfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocationArn: LocationArn,
    Subdirectory: Schema.optionalKey(HdfsSubdirectory),
    NameNodes: Schema.optionalKey(
      Schema.Array(HdfsNameNode).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    BlockSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1048576).annotate({
          expected: "a value greater than or equal to 1048576",
        }),
        Schema.isLessThanOrEqualTo(1073741824).annotate({
          expected: "a value less than or equal to 1073741824",
        }),
      ),
    ),
    ReplicationFactor: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(512).annotate({
          expected: "a value less than or equal to 512",
        }),
      ),
    ),
    KmsKeyProviderUri: Schema.optionalKey(KmsKeyProviderUri),
    QopConfiguration: Schema.optionalKey(QopConfiguration),
    AuthenticationType: Schema.optionalKey(HdfsAuthenticationType),
    SimpleUser: Schema.optionalKey(HdfsUser),
    KerberosPrincipal: Schema.optionalKey(KerberosPrincipal),
    KerberosKeytab: Schema.optionalKey(KerberosKeytabFile),
    KerberosKrb5Conf: Schema.optionalKey(KerberosKrb5ConfFile),
    AgentArns: Schema.optionalKey(
      Schema.Array(AgentArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
    CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
    CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
  }),
);

export type UpdateLocationHdfsRequest = typeof UpdateLocationHdfsRequest.Type;

export const CreateLocationNfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subdirectory: NfsSubdirectory,
    ServerHostname: ServerHostname,
    OnPremConfig: OnPremConfig,
    MountOptions: Schema.optionalKey(NfsMountOptions),
    Tags: Schema.optionalKey(
      Schema.Array(TagListEntry).check(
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

export type CreateLocationNfsRequest = typeof CreateLocationNfsRequest.Type;

export const DescribeLocationNfsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      OnPremConfig: Schema.optionalKey(OnPremConfig),
      MountOptions: Schema.optionalKey(NfsMountOptions),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type DescribeLocationNfsResponse =
  typeof DescribeLocationNfsResponse.Type;

export const UpdateLocationNfsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocationArn: LocationArn,
    Subdirectory: Schema.optionalKey(NfsSubdirectory),
    ServerHostname: Schema.optionalKey(ServerHostname),
    OnPremConfig: Schema.optionalKey(OnPremConfig),
    MountOptions: Schema.optionalKey(NfsMountOptions),
  }),
);

export type UpdateLocationNfsRequest = typeof UpdateLocationNfsRequest.Type;

export const FsxProtocolNfs = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MountOptions: Schema.optionalKey(NfsMountOptions),
  }).annotate({ identifier: "FsxProtocolNfs" }),
);

export type FsxProtocolNfs = typeof FsxProtocolNfs.Type;

export const CreateLocationSmbRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subdirectory: SmbSubdirectory,
    ServerHostname: ServerHostname,
    User: Schema.optionalKey(SmbUser),
    Domain: Schema.optionalKey(SmbDomain),
    Password: Schema.optionalKey(SmbPassword),
    CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
    CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    AgentArns: Schema.Array(AgentArn).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(8).annotate({
        expected: "a value with a length of at most 8",
      }),
    ),
    MountOptions: Schema.optionalKey(SmbMountOptions),
    Tags: Schema.optionalKey(
      Schema.Array(TagListEntry).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    AuthenticationType: Schema.optionalKey(SmbAuthenticationType),
    DnsIpAddresses: Schema.optionalKey(
      Schema.Array(ServerIpAddress).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    KerberosPrincipal: Schema.optionalKey(KerberosPrincipal),
    KerberosKeytab: Schema.optionalKey(KerberosKeytabFile),
    KerberosKrb5Conf: Schema.optionalKey(KerberosKrb5ConfFile),
  }),
);

export type CreateLocationSmbRequest = typeof CreateLocationSmbRequest.Type;

export const DescribeLocationSmbResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      AgentArns: Schema.optionalKey(
        Schema.Array(AgentArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(8).annotate({
            expected: "a value with a length of at most 8",
          }),
        ),
      ),
      User: Schema.optionalKey(SmbUser),
      Domain: Schema.optionalKey(SmbDomain),
      MountOptions: Schema.optionalKey(SmbMountOptions),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DnsIpAddresses: Schema.optionalKey(
        Schema.Array(ServerIpAddress).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
      KerberosPrincipal: Schema.optionalKey(KerberosPrincipal),
      AuthenticationType: Schema.optionalKey(SmbAuthenticationType),
      ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
      CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
      CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    }),
);

export type DescribeLocationSmbResponse =
  typeof DescribeLocationSmbResponse.Type;

export const UpdateLocationSmbRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocationArn: LocationArn,
    Subdirectory: Schema.optionalKey(SmbSubdirectory),
    ServerHostname: Schema.optionalKey(ServerHostname),
    User: Schema.optionalKey(SmbUser),
    Domain: Schema.optionalKey(SmbDomain),
    Password: Schema.optionalKey(SmbPassword),
    CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
    CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
    AgentArns: Schema.optionalKey(
      Schema.Array(AgentArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
    ),
    MountOptions: Schema.optionalKey(SmbMountOptions),
    AuthenticationType: Schema.optionalKey(SmbAuthenticationType),
    DnsIpAddresses: Schema.optionalKey(
      Schema.Array(ServerIpAddress).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    KerberosPrincipal: Schema.optionalKey(KerberosPrincipal),
    KerberosKeytab: Schema.optionalKey(KerberosKeytabFile),
    KerberosKrb5Conf: Schema.optionalKey(KerberosKrb5ConfFile),
  }),
);

export type UpdateLocationSmbRequest = typeof UpdateLocationSmbRequest.Type;

export const FsxProtocolSmb = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domain: Schema.optionalKey(SmbDomain),
    MountOptions: Schema.optionalKey(SmbMountOptions),
    Password: Schema.optionalKey(
      Schema.String.annotate({ format: "password", default: "" }).check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(104).annotate({
          expected: "a string with at most 104 code points",
        }),
        schemaPattern_22,
      ),
    ),
    User: SmbUser,
    ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
    CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
    CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
  }).annotate({ identifier: "FsxProtocolSmb" }),
);

export type FsxProtocolSmb = typeof FsxProtocolSmb.Type;

export const FsxUpdateProtocolSmb = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domain: Schema.optionalKey(UpdateSmbDomain),
    MountOptions: Schema.optionalKey(SmbMountOptions),
    Password: Schema.optionalKey(SmbPassword),
    User: Schema.optionalKey(SmbUser),
    CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
    CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
  }).annotate({ identifier: "FsxUpdateProtocolSmb" }),
);

export type FsxUpdateProtocolSmb = typeof FsxUpdateProtocolSmb.Type;

export const UpdateTaskExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskExecutionArn: TaskExecutionArn,
    Options: Options,
  }),
);

export type UpdateTaskExecutionRequest = typeof UpdateTaskExecutionRequest.Type;

export const ReportOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Transferred: Schema.optionalKey(ReportOverride),
    Verified: Schema.optionalKey(ReportOverride),
    Deleted: Schema.optionalKey(ReportOverride),
    Skipped: Schema.optionalKey(ReportOverride),
  }).annotate({ identifier: "ReportOverrides" }),
);

export type ReportOverrides = typeof ReportOverrides.Type;

export const DescribeAgentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AgentArn: Schema.optionalKey(AgentArn),
    Name: Schema.optionalKey(TagValue),
    Status: Schema.optionalKey(AgentStatus),
    LastConnectionTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndpointType: Schema.optionalKey(EndpointType),
    PrivateLinkConfig: Schema.optionalKey(PrivateLinkConfig),
    Platform: Schema.optionalKey(Platform),
  }),
);

export type DescribeAgentResponse = typeof DescribeAgentResponse.Type;

export const AgentListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AgentArn: Schema.optionalKey(AgentArn),
    Name: Schema.optionalKey(TagValue),
    Status: Schema.optionalKey(AgentStatus),
    Platform: Schema.optionalKey(Platform),
  }).annotate({ identifier: "AgentListEntry" }),
);

export type AgentListEntry = typeof AgentListEntry.Type;

export const ListLocationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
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
    NextToken: Schema.optionalKey(NextToken),
    Filters: Schema.optionalKey(Schema.Array(LocationFilter)),
  }),
);

export type ListLocationsRequest = typeof ListLocationsRequest.Type;

export const ListTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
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
    NextToken: Schema.optionalKey(NextToken),
    Filters: Schema.optionalKey(Schema.Array(TaskFilter)),
  }),
);

export type ListTasksRequest = typeof ListTasksRequest.Type;

export const SourceManifestConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3: S3ManifestConfig,
  }).annotate({ identifier: "SourceManifestConfig" }),
);

export type SourceManifestConfig = typeof SourceManifestConfig.Type;

export const FsxProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NFS: Schema.optionalKey(FsxProtocolNfs),
    SMB: Schema.optionalKey(FsxProtocolSmb),
  }).annotate({ identifier: "FsxProtocol" }),
);

export type FsxProtocol = typeof FsxProtocol.Type;

export const FsxUpdateProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NFS: Schema.optionalKey(FsxProtocolNfs),
    SMB: Schema.optionalKey(FsxUpdateProtocolSmb),
  }).annotate({ identifier: "FsxUpdateProtocol" }),
);

export type FsxUpdateProtocol = typeof FsxUpdateProtocol.Type;

export const TaskReportConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Destination: Schema.optionalKey(ReportDestination),
    OutputType: Schema.optionalKey(ReportOutputType),
    ReportLevel: Schema.optionalKey(ReportLevel),
    ObjectVersionIds: Schema.optionalKey(ObjectVersionIds),
    Overrides: Schema.optionalKey(ReportOverrides),
  }).annotate({ identifier: "TaskReportConfig" }),
);

export type TaskReportConfig = typeof TaskReportConfig.Type;

export const ListAgentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Agents: Schema.optionalKey(Schema.Array(AgentListEntry)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListAgentsResponse = typeof ListAgentsResponse.Type;

export const ManifestConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Action: Schema.optionalKey(ManifestAction),
    Format: Schema.optionalKey(ManifestFormat),
    Source: Schema.optionalKey(SourceManifestConfig),
  }).annotate({ identifier: "ManifestConfig" }),
);

export type ManifestConfig = typeof ManifestConfig.Type;

export const CreateLocationFsxOntapRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Protocol: FsxProtocol,
      SecurityGroupArns: Schema.Array(Ec2SecurityGroupArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
      StorageVirtualMachineArn: StorageVirtualMachineArn,
      Subdirectory: Schema.optionalKey(FsxOntapSubdirectory),
      Tags: Schema.optionalKey(
        Schema.Array(TagListEntry).check(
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

export type CreateLocationFsxOntapRequest =
  typeof CreateLocationFsxOntapRequest.Type;

export const CreateLocationFsxOpenZfsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FsxFilesystemArn: FsxFilesystemArn,
      Protocol: FsxProtocol,
      SecurityGroupArns: Schema.Array(Ec2SecurityGroupArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
      Subdirectory: Schema.optionalKey(FsxOpenZfsSubdirectory),
      Tags: Schema.optionalKey(
        Schema.Array(TagListEntry).check(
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

export type CreateLocationFsxOpenZfsRequest =
  typeof CreateLocationFsxOpenZfsRequest.Type;

export const DescribeLocationFsxOntapResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      Protocol: Schema.optionalKey(FsxProtocol),
      SecurityGroupArns: Schema.optionalKey(
        Schema.Array(Ec2SecurityGroupArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      StorageVirtualMachineArn: Schema.optionalKey(StorageVirtualMachineArn),
      FsxFilesystemArn: Schema.optionalKey(FsxFilesystemArn),
    }),
  );

export type DescribeLocationFsxOntapResponse =
  typeof DescribeLocationFsxOntapResponse.Type;

export const DescribeLocationFsxOpenZfsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocationArn: Schema.optionalKey(LocationArn),
      LocationUri: Schema.optionalKey(LocationUri),
      SecurityGroupArns: Schema.optionalKey(
        Schema.Array(Ec2SecurityGroupArn).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      Protocol: Schema.optionalKey(FsxProtocol),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type DescribeLocationFsxOpenZfsResponse =
  typeof DescribeLocationFsxOpenZfsResponse.Type;

export const UpdateLocationFsxOpenZfsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: LocationArn,
      Protocol: Schema.optionalKey(FsxProtocol),
      Subdirectory: Schema.optionalKey(SmbSubdirectory),
    }),
);

export type UpdateLocationFsxOpenZfsRequest =
  typeof UpdateLocationFsxOpenZfsRequest.Type;

export const UpdateLocationFsxOntapRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LocationArn: LocationArn,
      Protocol: Schema.optionalKey(FsxUpdateProtocol),
      Subdirectory: Schema.optionalKey(FsxOntapSubdirectory),
    }),
);

export type UpdateLocationFsxOntapRequest =
  typeof UpdateLocationFsxOntapRequest.Type;

export const CreateTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceLocationArn: LocationArn,
    DestinationLocationArn: LocationArn,
    CloudWatchLogGroupArn: Schema.optionalKey(LogGroupArn),
    Name: Schema.optionalKey(TagValue),
    Options: Schema.optionalKey(Options),
    Excludes: Schema.optionalKey(
      Schema.Array(FilterRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    Schedule: Schema.optionalKey(TaskSchedule),
    Tags: Schema.optionalKey(
      Schema.Array(TagListEntry).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Includes: Schema.optionalKey(
      Schema.Array(FilterRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ManifestConfig: Schema.optionalKey(ManifestConfig),
    TaskReportConfig: Schema.optionalKey(TaskReportConfig),
    TaskMode: Schema.optionalKey(TaskMode),
  }),
);

export type CreateTaskRequest = typeof CreateTaskRequest.Type;

export const DescribeTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskArn: Schema.optionalKey(TaskArn),
    Status: Schema.optionalKey(TaskStatus),
    Name: Schema.optionalKey(TagValue),
    CurrentTaskExecutionArn: Schema.optionalKey(TaskExecutionArn),
    SourceLocationArn: Schema.optionalKey(LocationArn),
    DestinationLocationArn: Schema.optionalKey(LocationArn),
    CloudWatchLogGroupArn: Schema.optionalKey(LogGroupArn),
    SourceNetworkInterfaceArns: Schema.optionalKey(
      Schema.Array(NetworkInterfaceArn),
    ),
    DestinationNetworkInterfaceArns: Schema.optionalKey(
      Schema.Array(NetworkInterfaceArn),
    ),
    Options: Schema.optionalKey(Options),
    Excludes: Schema.optionalKey(
      Schema.Array(FilterRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    Schedule: Schema.optionalKey(TaskSchedule),
    ErrorCode: Schema.optionalKey(Schema.String),
    ErrorDetail: Schema.optionalKey(Schema.String),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Includes: Schema.optionalKey(
      Schema.Array(FilterRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ManifestConfig: Schema.optionalKey(ManifestConfig),
    TaskReportConfig: Schema.optionalKey(TaskReportConfig),
    ScheduleDetails: Schema.optionalKey(TaskScheduleDetails),
    TaskMode: Schema.optionalKey(TaskMode),
  }),
);

export type DescribeTaskResponse = typeof DescribeTaskResponse.Type;

export const DescribeTaskExecutionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TaskExecutionArn: Schema.optionalKey(TaskExecutionArn),
      Status: Schema.optionalKey(TaskExecutionStatus),
      Options: Schema.optionalKey(Options),
      Excludes: Schema.optionalKey(
        Schema.Array(FilterRule).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      Includes: Schema.optionalKey(
        Schema.Array(FilterRule).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      ManifestConfig: Schema.optionalKey(ManifestConfig),
      StartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EstimatedFilesToTransfer: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      EstimatedBytesToTransfer: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FilesTransferred: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      BytesWritten: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      BytesTransferred: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      BytesCompressed: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Result: Schema.optionalKey(TaskExecutionResultDetail),
      TaskReportConfig: Schema.optionalKey(TaskReportConfig),
      FilesDeleted: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FilesSkipped: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FilesVerified: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ReportResult: Schema.optionalKey(ReportResult),
      EstimatedFilesToDelete: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      TaskMode: Schema.optionalKey(TaskMode),
      FilesPrepared: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FilesListed: Schema.optionalKey(TaskExecutionFilesListedDetail),
      FilesFailed: Schema.optionalKey(TaskExecutionFilesFailedDetail),
      EstimatedFoldersToDelete: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      EstimatedFoldersToTransfer: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FoldersSkipped: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FoldersPrepared: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FoldersTransferred: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FoldersVerified: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FoldersDeleted: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FoldersListed: Schema.optionalKey(TaskExecutionFoldersListedDetail),
      FoldersFailed: Schema.optionalKey(TaskExecutionFoldersFailedDetail),
      LaunchTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type DescribeTaskExecutionResponse =
  typeof DescribeTaskExecutionResponse.Type;

export const StartTaskExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskArn: TaskArn,
    OverrideOptions: Schema.optionalKey(Options),
    Includes: Schema.optionalKey(
      Schema.Array(FilterRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    Excludes: Schema.optionalKey(
      Schema.Array(FilterRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ManifestConfig: Schema.optionalKey(ManifestConfig),
    TaskReportConfig: Schema.optionalKey(TaskReportConfig),
    Tags: Schema.optionalKey(
      Schema.Array(TagListEntry).check(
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

export type StartTaskExecutionRequest = typeof StartTaskExecutionRequest.Type;

export const UpdateTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskArn: TaskArn,
    Options: Schema.optionalKey(Options),
    Excludes: Schema.optionalKey(
      Schema.Array(FilterRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    Schedule: Schema.optionalKey(TaskSchedule),
    Name: Schema.optionalKey(TagValue),
    CloudWatchLogGroupArn: Schema.optionalKey(LogGroupArn),
    Includes: Schema.optionalKey(
      Schema.Array(FilterRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ManifestConfig: Schema.optionalKey(ManifestConfig),
    TaskReportConfig: Schema.optionalKey(TaskReportConfig),
  }),
);

export type UpdateTaskRequest = typeof UpdateTaskRequest.Type;
