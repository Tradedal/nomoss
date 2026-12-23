// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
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
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-cn|-iso-b|-iso|-us-gov)?:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:app-block\\/[A-Za-z0-9][A-Za-z0-9_.-]{0,100}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,100}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-cn|-iso-b|-iso|-us-gov)?:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.\\\\-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(^(?!aws:).[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9().\\-/_]{3,128}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((\\w*)\\s*(\\w*)\\s*,\\s*(\\w*)\\s*,\\s*\\*?(\\w*)\\s*,\\s*\\*?(\\w*)\\s*,\\s*\\*?\\d*\\s*,\\s*\\*?\\d*\\s*,\\s*[0-1]\\s*,\\s*[0-1]\\s*)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ami-[a-z0-9]{8,17}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsi-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.() -]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-@./#&+\\w\\s]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\-\\s]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z\\.\\-]*(?<!\\.)$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-cn|-iso-b|-iso|-us-gov)?:s3:::[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9-]+(\\.[a-z0-9-]+)+\\.(small|medium|large|xlarge|\\d+xlarge|metal)$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,99}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_. -]{0,99}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}0-9_](?:[\\p{L}0-9._ ()+-]*[\\p{L}0-9._()+-])?(?<!\\.[eE][xX][eE])\\.[eE][xX][eE]$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-cn|-iso-b|-iso|-us-gov)?:kms:[a-z0-9\\-]+:\\d{12}:key\\/[A-Za-z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_:/.-]{0,200}$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+(\\.[0-9]+){1,2}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((https?|ftp|sftp):\\/\\/|mailto:)[^\\s,;<>]+$",
      "u",
    ),
  ),
);

export const ConcurrentModificationException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
    }),
);

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const InvalidParameterCombinationException =
  ConcurrentModificationException;

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationException.Type;

export const LimitExceededException = ConcurrentModificationException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const OperationNotPermittedException = ConcurrentModificationException;

export type OperationNotPermittedException =
  typeof OperationNotPermittedException.Type;

export const ResourceNotFoundException = ConcurrentModificationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const EntitlementNotFoundException = ConcurrentModificationException;

export type EntitlementNotFoundException =
  typeof EntitlementNotFoundException.Type;

export const IncompatibleImageException = ConcurrentModificationException;

export type IncompatibleImageException = typeof IncompatibleImageException.Type;

export const InvalidAccountStatusException = ConcurrentModificationException;

export type InvalidAccountStatusException =
  typeof InvalidAccountStatusException.Type;

export const RequestLimitExceededException = ConcurrentModificationException;

export type RequestLimitExceededException =
  typeof RequestLimitExceededException.Type;

export const ResourceAlreadyExistsException = ConcurrentModificationException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const ResourceNotAvailableException = ConcurrentModificationException;

export type ResourceNotAvailableException =
  typeof ResourceNotAvailableException.Type;

export const InvalidRoleException = ConcurrentModificationException;

export type InvalidRoleException = typeof InvalidRoleException.Type;

export const CreateAppBlockBuilderStreamingURLResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StreamingURL: optionalKey(Schema_String.annotate({ format: "password" })),
      Expires: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type CreateAppBlockBuilderStreamingURLResult =
  typeof CreateAppBlockBuilderStreamingURLResult.Type;

export const EntitlementAlreadyExistsException =
  ConcurrentModificationException;

export type EntitlementAlreadyExistsException =
  typeof EntitlementAlreadyExistsException.Type;

export const CreateImageBuilderStreamingURLResult =
  CreateAppBlockBuilderStreamingURLResult;

export type CreateImageBuilderStreamingURLResult =
  typeof CreateImageBuilderStreamingURLResult.Type;

export const DryRunOperationException = ConcurrentModificationException;

export type DryRunOperationException = typeof DryRunOperationException.Type;

export const CreateStreamingURLResult = CreateAppBlockBuilderStreamingURLResult;

export type CreateStreamingURLResult = typeof CreateStreamingURLResult.Type;

export const CreateUsageReportSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type CreateUsageReportSubscriptionRequest =
  typeof CreateUsageReportSubscriptionRequest.Type;

export const ResourceInUseException = ConcurrentModificationException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const DeleteDirectoryConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DirectoryName: Schema_String,
    }),
);

export type DeleteDirectoryConfigRequest =
  typeof DeleteDirectoryConfigRequest.Type;

export const DeleteUsageReportSubscriptionRequest =
  CreateUsageReportSubscriptionRequest;

export type DeleteUsageReportSubscriptionRequest =
  typeof DeleteUsageReportSubscriptionRequest.Type;

export const AppBlockArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "AppBlockArn" })),
);

export type AppBlockArn = typeof AppBlockArn.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "Name" })),
);

export type Name = typeof Name.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "Arn" })),
);

export type Arn = typeof Arn.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "String" })),
);

export type String1 = typeof String1.Type;

export const RegionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32).annotate({ identifier: "RegionName" }),
  ),
);

export type RegionName = typeof RegionName.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "DisplayName" }),
  ),
);

export type DisplayName = typeof DisplayName.Type;

export const PackagingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CUSTOM"), Literal("APPSTREAM2")]).annotate({
    identifier: "PackagingType",
  }),
);

export type PackagingType = typeof PackagingType.Type;

export const AppBlockBuilderPlatformType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("WINDOWS_SERVER_2019").annotate({
      identifier: "AppBlockBuilderPlatformType",
    }),
);

export type AppBlockBuilderPlatformType =
  typeof AppBlockBuilderPlatformType.Type;

export const PlatformType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("WINDOWS"),
    Literal("WINDOWS_SERVER_2016"),
    Literal("WINDOWS_SERVER_2019"),
    Literal("WINDOWS_SERVER_2022"),
    Literal("WINDOWS_SERVER_2025"),
    Literal("WINDOWS_11"),
    Literal("AMAZON_LINUX2"),
    Literal("RHEL8"),
    Literal("ROCKY_LINUX8"),
    Literal("UBUNTU_PRO_2404"),
  ]).annotate({ identifier: "PlatformType" }),
);

export type PlatformType = typeof PlatformType.Type;

export const OrganizationalUnitDistinguishedName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2000).annotate({
        identifier: "OrganizationalUnitDistinguishedName",
      }),
    ),
  );

export type OrganizationalUnitDistinguishedName =
  typeof OrganizationalUnitDistinguishedName.Type;

export const AppVisibility = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL"), Literal("ASSOCIATED")]).annotate({
    identifier: "AppVisibility",
  }),
);

export type AppVisibility = typeof AppVisibility.Type;

export const AmiName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "AmiName" })),
);

export type AmiName = typeof AmiName.Type;

export const FleetType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALWAYS_ON"),
    Literal("ON_DEMAND"),
    Literal("ELASTIC"),
  ]).annotate({ identifier: "FleetType" }),
);

export type FleetType = typeof FleetType.Type;

export const ComputeCapacity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DesiredInstances: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DesiredSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ComputeCapacity" }),
);

export type ComputeCapacity = typeof ComputeCapacity.Type;

export const StreamView = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("APP"), Literal("DESKTOP")]).annotate({
    identifier: "StreamView",
  }),
);

export type StreamView = typeof StreamView.Type;

export const UsbDeviceFilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100),
    schemaPattern_6.annotate({ identifier: "UsbDeviceFilterString" }),
  ),
);

export type UsbDeviceFilterString = typeof UsbDeviceFilterString.Type;

export const VolumeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeSizeInGb: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "VolumeConfig" }),
);

export type VolumeConfig = typeof VolumeConfig.Type;

export const AppstreamAgentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "AppstreamAgentVersion" }),
  ),
);

export type AppstreamAgentVersion = typeof AppstreamAgentVersion.Type;

export const PhotonAmiId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "PhotonAmiId" })),
);

export type PhotonAmiId = typeof PhotonAmiId.Type;

export const WorkspaceImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(67),
    schemaPattern_8.annotate({ identifier: "WorkspaceImageId" }),
  ),
);

export type WorkspaceImageId = typeof WorkspaceImageId.Type;

export const ImageImportDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "ImageImportDescription" }),
  ),
);

export type ImageImportDescription = typeof ImageImportDescription.Type;

export const ImageImportDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100),
    schemaPattern_9.annotate({ identifier: "ImageImportDisplayName" }),
  ),
);

export type ImageImportDisplayName = typeof ImageImportDisplayName.Type;

export const AgentSoftwareVersion = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CURRENT_LATEST"), Literal("ALWAYS_LATEST")]).annotate({
    identifier: "AgentSoftwareVersion",
  }),
);

export type AgentSoftwareVersion = typeof AgentSoftwareVersion.Type;

export const RedirectURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000).annotate({ identifier: "RedirectURL" }),
  ),
);

export type RedirectURL = typeof RedirectURL.Type;

export const FeedbackURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000).annotate({ identifier: "FeedbackURL" }),
  ),
);

export type FeedbackURL = typeof FeedbackURL.Type;

export const EmbedHostDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "EmbedHostDomain" }),
  ),
);

export type EmbedHostDomain = typeof EmbedHostDomain.Type;

export const StorageConnectorAuthentication = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("FORCE_REAUTHENTICATION"),
      Literal("REUSE_CREDENTIALS"),
    ]).annotate({ identifier: "StorageConnectorAuthentication" }),
);

export type StorageConnectorAuthentication =
  typeof StorageConnectorAuthentication.Type;

export const StreamingUrlUserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(32),
    schemaPattern_11.annotate({ identifier: "StreamingUrlUserId" }),
  ),
);

export type StreamingUrlUserId = typeof StreamingUrlUserId.Type;

export const ThemeTitleText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300),
    schemaPattern_12.annotate({ identifier: "ThemeTitleText" }),
  ),
);

export type ThemeTitleText = typeof ThemeTitleText.Type;

export const ThemeStyling = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LIGHT_BLUE"),
    Literal("BLUE"),
    Literal("PINK"),
    Literal("RED"),
  ]).annotate({ identifier: "ThemeStyling" }),
);

export type ThemeStyling = typeof ThemeStyling.Type;

export const UsageReportSchedule = /* @__PURE__ */ initializeSchema(() =>
  Literal("DAILY").annotate({ identifier: "UsageReportSchedule" }),
);

export type UsageReportSchedule = typeof UsageReportSchedule.Type;

export const Username = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_13.annotate({ identifier: "Username" }),
  ),
);

export type Username = typeof Username.Type;

export const MessageAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUPPRESS"), Literal("RESEND")]).annotate({
    identifier: "MessageAction",
  }),
);

export type MessageAction = typeof MessageAction.Type;

export const UserAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_14.annotate({ identifier: "UserAttributeValue" }),
  ),
);

export type UserAttributeValue = typeof UserAttributeValue.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("API"),
    Literal("SAML"),
    Literal("USERPOOL"),
    Literal("AWS_AD"),
  ]).annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const AwsAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "AwsAccountId" }),
  ),
);

export type AwsAccountId = typeof AwsAccountId.Type;

export const VisibilityType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUBLIC"), Literal("PRIVATE"), Literal("SHARED")]).annotate({
    identifier: "VisibilityType",
  }),
);

export type VisibilityType = typeof VisibilityType.Type;

export const UserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(128).annotate({ identifier: "UserId" }),
  ),
);

export type UserId = typeof UserId.Type;

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_16.annotate({ identifier: "UUID" })),
);

export type UUID = typeof UUID.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const AppBlockBuilderAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IAM_ROLE_ARN"),
    Literal("ACCESS_ENDPOINTS"),
    Literal("VPC_CONFIGURATION_SECURITY_GROUP_IDS"),
  ]).annotate({ identifier: "AppBlockBuilderAttribute" }),
);

export type AppBlockBuilderAttribute = typeof AppBlockBuilderAttribute.Type;

export const ApplicationAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LAUNCH_PARAMETERS"), Literal("WORKING_DIRECTORY")]).annotate({
    identifier: "ApplicationAttribute",
  }),
);

export type ApplicationAttribute = typeof ApplicationAttribute.Type;

export const FleetAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VPC_CONFIGURATION"),
    Literal("VPC_CONFIGURATION_SECURITY_GROUP_IDS"),
    Literal("DOMAIN_JOIN_INFO"),
    Literal("IAM_ROLE_ARN"),
    Literal("USB_DEVICE_FILTER_STRINGS"),
    Literal("SESSION_SCRIPT_S3_LOCATION"),
    Literal("MAX_SESSIONS_PER_INSTANCE"),
    Literal("VOLUME_CONFIGURATION"),
  ]).annotate({ identifier: "FleetAttribute" }),
);

export type FleetAttribute = typeof FleetAttribute.Type;

export const ImageBuilderAttribute = /* @__PURE__ */ initializeSchema(() =>
  Literal("AGENT_ACCESS_CONFIG").annotate({
    identifier: "ImageBuilderAttribute",
  }),
);

export type ImageBuilderAttribute = typeof ImageBuilderAttribute.Type;

export const ImagePermissions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowFleet: optionalKey(Schema_Boolean),
    allowImageBuilder: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ImagePermissions" }),
);

export type ImagePermissions = typeof ImagePermissions.Type;

export const StackAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STORAGE_CONNECTORS"),
    Literal("STORAGE_CONNECTOR_HOMEFOLDERS"),
    Literal("STORAGE_CONNECTOR_GOOGLE_DRIVE"),
    Literal("STORAGE_CONNECTOR_ONE_DRIVE"),
    Literal("REDIRECT_URL"),
    Literal("FEEDBACK_URL"),
    Literal("THEME_NAME"),
    Literal("USER_SETTINGS"),
    Literal("EMBED_HOST_DOMAINS"),
    Literal("IAM_ROLE_ARN"),
    Literal("ACCESS_ENDPOINTS"),
    Literal("STREAMING_EXPERIENCE_SETTINGS"),
    Literal("CONTENT_REDIRECTION"),
    Literal("WEB_AUTHN_REDIRECTION"),
    Literal("AGENT_ACCESS_CONFIG"),
    Literal("AGENT_ACCESS_CONFIG_KMS_KEY_ARN"),
    Literal("STORAGE_CONNECTOR_AUTHENTICATION"),
    Literal("NETWORK_OPTIMIZER_CONFIGURATION"),
  ]).annotate({ identifier: "StackAttribute" }),
);

export type StackAttribute = typeof StackAttribute.Type;

export const ThemeState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ThemeState",
  }),
);

export type ThemeState = typeof ThemeState.Type;

export const ThemeAttribute = /* @__PURE__ */ initializeSchema(() =>
  Literal("FOOTER_LINKS").annotate({ identifier: "ThemeAttribute" }),
);

export type ThemeAttribute = typeof ThemeAttribute.Type;

export const UserStackAssociationErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("STACK_NOT_FOUND"),
      Literal("USER_NAME_NOT_FOUND"),
      Literal("DIRECTORY_NOT_FOUND"),
      Literal("INTERNAL_ERROR"),
    ]).annotate({ identifier: "UserStackAssociationErrorCode" }),
);

export type UserStackAssociationErrorCode =
  typeof UserStackAssociationErrorCode.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_17.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_18.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AppBlockState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INACTIVE"), Literal("ACTIVE")]).annotate({
    identifier: "AppBlockState",
  }),
);

export type AppBlockState = typeof AppBlockState.Type;

export const AccessEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Literal("STREAMING").annotate({ identifier: "AccessEndpointType" }),
);

export type AccessEndpointType = typeof AccessEndpointType.Type;

export const AppBlockBuilderState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STARTING"),
    Literal("RUNNING"),
    Literal("STOPPING"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "AppBlockBuilderState" }),
);

export type AppBlockBuilderState = typeof AppBlockBuilderState.Type;

export const AccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1).annotate({ identifier: "AccountName" }),
  ),
);

export type AccountName = typeof AccountName.Type;

export const AccountPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(127).annotate({ identifier: "AccountPassword" }),
  ),
);

export type AccountPassword = typeof AccountPassword.Type;

export const CertificateBasedAuthStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISABLED"),
    Literal("ENABLED"),
    Literal("ENABLED_NO_DIRECTORY_LOGIN_FALLBACK"),
  ]).annotate({ identifier: "CertificateBasedAuthStatus" }),
);

export type CertificateBasedAuthStatus = typeof CertificateBasedAuthStatus.Type;

export const ExportImageTaskState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EXPORTING"),
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("TIMED_OUT"),
  ]).annotate({ identifier: "ExportImageTaskState" }),
);

export type ExportImageTaskState = typeof ExportImageTaskState.Type;

export const ComputeCapacityStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Desired: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    Running: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    InUse: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Available: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DesiredUserSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    AvailableUserSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ActiveUserSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ActualUserSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Draining: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DrainModeActiveUserSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DrainModeUnusedUserSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ComputeCapacityStatus" }),
);

export type ComputeCapacityStatus = typeof ComputeCapacityStatus.Type;

export const FleetState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STARTING"),
    Literal("RUNNING"),
    Literal("STOPPING"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "FleetState" }),
);

export type FleetState = typeof FleetState.Type;

export const S3BucketArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_19.annotate({ identifier: "S3BucketArn" })),
);

export type S3BucketArn = typeof S3BucketArn.Type;

export const ScreenResolution = /* @__PURE__ */ initializeSchema(() =>
  Literal("W_1280xH_720").annotate({ identifier: "ScreenResolution" }),
);

export type ScreenResolution = typeof ScreenResolution.Type;

export const ScreenImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PNG"), Literal("JPEG")]).annotate({
    identifier: "ScreenImageFormat",
  }),
);

export type ScreenImageFormat = typeof ScreenImageFormat.Type;

export const UserControlMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VIEW_ONLY"),
    Literal("VIEW_STOP"),
    Literal("DISABLED"),
  ]).annotate({ identifier: "UserControlMode" }),
);

export type UserControlMode = typeof UserControlMode.Type;

export const ImageBuilderState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("UPDATING_AGENT"),
    Literal("RUNNING"),
    Literal("STOPPING"),
    Literal("STOPPED"),
    Literal("REBOOTING"),
    Literal("SNAPSHOTTING"),
    Literal("DELETING"),
    Literal("FAILED"),
    Literal("UPDATING"),
    Literal("PENDING_QUALIFICATION"),
    Literal("PENDING_SYNCING_APPS"),
    Literal("SYNCING_APPS"),
    Literal("PENDING_IMAGE_IMPORT"),
  ]).annotate({ identifier: "ImageBuilderState" }),
);

export type ImageBuilderState = typeof ImageBuilderState.Type;

export const LatestAppstreamAgentVersion = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("TRUE"), Literal("FALSE")]).annotate({
      identifier: "LatestAppstreamAgentVersion",
    }),
);

export type LatestAppstreamAgentVersion =
  typeof LatestAppstreamAgentVersion.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_20.annotate({ identifier: "InstanceType" }),
  ),
);

export type InstanceType = typeof InstanceType.Type;

export const AppName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100),
    schemaPattern_21.annotate({ identifier: "AppName" }),
  ),
);

export type AppName = typeof AppName.Type;

export const AppDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100),
    schemaPattern_22.annotate({ identifier: "AppDisplayName" }),
  ),
);

export type AppDisplayName = typeof AppDisplayName.Type;

export const FilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(32767).annotate({ identifier: "FilePath" }),
  ),
);

export type FilePath = typeof FilePath.Type;

export const LaunchParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_23.annotate({ identifier: "LaunchParameters" }),
  ),
);

export type LaunchParameters = typeof LaunchParameters.Type;

export const ImageState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("AVAILABLE"),
    Literal("FAILED"),
    Literal("COPYING"),
    Literal("DELETING"),
    Literal("CREATING"),
    Literal("IMPORTING"),
    Literal("VALIDATING"),
  ]).annotate({ identifier: "ImageState" }),
);

export type ImageState = typeof ImageState.Type;

export const DynamicAppProvidersEnabled = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "DynamicAppProvidersEnabled",
  }),
);

export type DynamicAppProvidersEnabled = typeof DynamicAppProvidersEnabled.Type;

export const ImageSharedWithOthers = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TRUE"), Literal("FALSE")]).annotate({
    identifier: "ImageSharedWithOthers",
  }),
);

export type ImageSharedWithOthers = typeof ImageSharedWithOthers.Type;

export const ImageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CUSTOM"), Literal("NATIVE"), Literal("BYOL")]).annotate({
    identifier: "ImageType",
  }),
);

export type ImageType = typeof ImageType.Type;

export const StorageConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HOMEFOLDERS"),
    Literal("GOOGLE_DRIVE"),
    Literal("ONE_DRIVE"),
  ]).annotate({ identifier: "StorageConnectorType" }),
);

export type StorageConnectorType = typeof StorageConnectorType.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ResourceIdentifier" }),
  ),
);

export type ResourceIdentifier = typeof ResourceIdentifier.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "Domain" }),
  ),
);

export type Domain = typeof Domain.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CLIPBOARD_COPY_FROM_LOCAL_DEVICE"),
    Literal("CLIPBOARD_COPY_TO_LOCAL_DEVICE"),
    Literal("FILE_UPLOAD"),
    Literal("FILE_DOWNLOAD"),
    Literal("PRINTING_TO_LOCAL_DEVICE"),
    Literal("DOMAIN_PASSWORD_SIGNIN"),
    Literal("DOMAIN_SMART_CARD_SIGNIN"),
    Literal("AUTO_TIME_ZONE_REDIRECTION"),
    Literal("SMART_CARD_REDIRECTION"),
  ]).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "Permission",
  }),
);

export type Permission = typeof Permission.Type;

export const SettingsGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "SettingsGroup" }),
  ),
);

export type SettingsGroup = typeof SettingsGroup.Type;

export const PreferredProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TCP"), Literal("UDP")]).annotate({
    identifier: "PreferredProtocol",
  }),
);

export type PreferredProtocol = typeof PreferredProtocol.Type;

export const ProcessImageName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(260),
    schemaPattern_24.annotate({ identifier: "ProcessImageName" }),
  ),
);

export type ProcessImageName = typeof ProcessImageName.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_25.annotate({ identifier: "KmsKeyArn" })),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const NetworkOptimizerStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "NetworkOptimizerStatus",
  }),
);

export type NetworkOptimizerStatus = typeof NetworkOptimizerStatus.Type;

export const ThemeFooterLinkDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300),
    schemaPattern_12.annotate({ identifier: "ThemeFooterLinkDisplayName" }),
  ),
);

export type ThemeFooterLinkDisplayName = typeof ThemeFooterLinkDisplayName.Type;

export const ThemeFooterLinkURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "ThemeFooterLinkURL" }),
  ),
);

export type ThemeFooterLinkURL = typeof ThemeFooterLinkURL.Type;

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("PENDING"), Literal("EXPIRED")]).annotate({
    identifier: "SessionState",
  }),
);

export type SessionState = typeof SessionState.Type;

export const SessionConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONNECTED"), Literal("NOT_CONNECTED")]).annotate({
    identifier: "SessionConnectionState",
  }),
);

export type SessionConnectionState = typeof SessionConnectionState.Type;

export const InstanceDrainStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("DRAINING"),
    Literal("NOT_APPLICABLE"),
  ]).annotate({ identifier: "InstanceDrainStatus" }),
);

export type InstanceDrainStatus = typeof InstanceDrainStatus.Type;

export const SoftwareDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STAGED_FOR_INSTALLATION"),
    Literal("PENDING_INSTALLATION"),
    Literal("INSTALLED"),
    Literal("STAGED_FOR_UNINSTALLATION"),
    Literal("PENDING_UNINSTALLATION"),
    Literal("FAILED_TO_INSTALL"),
    Literal("FAILED_TO_UNINSTALL"),
  ]).annotate({ identifier: "SoftwareDeploymentStatus" }),
);

export type SoftwareDeploymentStatus = typeof SoftwareDeploymentStatus.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "FilterName" })),
);

export type FilterName = typeof FilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_26.annotate({ identifier: "FilterValue" })),
);

export type FilterValue = typeof FilterValue.Type;

export const FleetErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IAM_SERVICE_ROLE_MISSING_ENI_DESCRIBE_ACTION"),
    Literal("IAM_SERVICE_ROLE_MISSING_ENI_CREATE_ACTION"),
    Literal("IAM_SERVICE_ROLE_MISSING_ENI_DELETE_ACTION"),
    Literal("NETWORK_INTERFACE_LIMIT_EXCEEDED"),
    Literal("INTERNAL_SERVICE_ERROR"),
    Literal("IAM_SERVICE_ROLE_IS_MISSING"),
    Literal("MACHINE_ROLE_IS_MISSING"),
    Literal("STS_DISABLED_IN_REGION"),
    Literal("SUBNET_HAS_INSUFFICIENT_IP_ADDRESSES"),
    Literal("IAM_SERVICE_ROLE_MISSING_DESCRIBE_SUBNET_ACTION"),
    Literal("SUBNET_NOT_FOUND"),
    Literal("IMAGE_NOT_FOUND"),
    Literal("INVALID_SUBNET_CONFIGURATION"),
    Literal("SECURITY_GROUPS_NOT_FOUND"),
    Literal("IGW_NOT_ATTACHED"),
    Literal("IAM_SERVICE_ROLE_MISSING_DESCRIBE_SECURITY_GROUPS_ACTION"),
    Literal("INSUFFICIENT_CAPACITY_ERROR_FLEET_AZ"),
    Literal("ON_DEMAND_FLEET_SESSION_RESERVATION_ERROR"),
    Literal("FLEET_STOPPED"),
    Literal("FLEET_INSTANCE_PROVISIONING_FAILURE"),
    Literal("DOMAIN_JOIN_ERROR_FILE_NOT_FOUND"),
    Literal("DOMAIN_JOIN_ERROR_ACCESS_DENIED"),
    Literal("DOMAIN_JOIN_ERROR_LOGON_FAILURE"),
    Literal("DOMAIN_JOIN_ERROR_INVALID_PARAMETER"),
    Literal("DOMAIN_JOIN_ERROR_MORE_DATA"),
    Literal("DOMAIN_JOIN_ERROR_NO_SUCH_DOMAIN"),
    Literal("DOMAIN_JOIN_ERROR_NOT_SUPPORTED"),
    Literal("DOMAIN_JOIN_NERR_INVALID_WORKGROUP_NAME"),
    Literal("DOMAIN_JOIN_NERR_WORKSTATION_NOT_STARTED"),
    Literal("DOMAIN_JOIN_ERROR_DS_MACHINE_ACCOUNT_QUOTA_EXCEEDED"),
    Literal("DOMAIN_JOIN_NERR_PASSWORD_EXPIRED"),
    Literal("DOMAIN_JOIN_INTERNAL_SERVICE_ERROR"),
    Literal("VALIDATION_ERROR"),
  ]).annotate({ identifier: "FleetErrorCode" }),
);

export type FleetErrorCode = typeof FleetErrorCode.Type;

export const AppBlockBuilderStateChangeReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("INTERNAL_ERROR").annotate({
      identifier: "AppBlockBuilderStateChangeReasonCode",
    }),
  );

export type AppBlockBuilderStateChangeReasonCode =
  typeof AppBlockBuilderStateChangeReasonCode.Type;

export const AgentAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPUTER_VISION"),
    Literal("COMPUTER_INPUT"),
    Literal("FORWARD_MCP_TOOLS"),
  ]).annotate({ identifier: "AgentAction" }),
);

export type AgentAction = typeof AgentAction.Type;

export const ImageBuilderStateChangeReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("INTERNAL_ERROR"), Literal("IMAGE_UNAVAILABLE")]).annotate({
      identifier: "ImageBuilderStateChangeReasonCode",
    }),
  );

export type ImageBuilderStateChangeReasonCode =
  typeof ImageBuilderStateChangeReasonCode.Type;

export const ImageStateChangeReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INTERNAL_ERROR"),
    Literal("IMAGE_BUILDER_NOT_AVAILABLE"),
    Literal("IMAGE_COPY_FAILURE"),
    Literal("IMAGE_UPDATE_FAILURE"),
    Literal("IMAGE_IMPORT_FAILURE"),
  ]).annotate({ identifier: "ImageStateChangeReasonCode" }),
);

export type ImageStateChangeReasonCode = typeof ImageStateChangeReasonCode.Type;

export const NvidiaGridDriverVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_27.annotate({ identifier: "NvidiaGridDriverVersion" }),
  ),
);

export type NvidiaGridDriverVersion = typeof NvidiaGridDriverVersion.Type;

export const UrlPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_28.annotate({ identifier: "UrlPattern" }),
  ),
);

export type UrlPattern = typeof UrlPattern.Type;

export const StackErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STORAGE_CONNECTOR_ERROR"),
    Literal("INTERNAL_SERVICE_ERROR"),
  ]).annotate({ identifier: "StackErrorCode" }),
);

export type StackErrorCode = typeof StackErrorCode.Type;

export const UsageReportExecutionErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("RESOURCE_NOT_FOUND"),
      Literal("ACCESS_DENIED"),
      Literal("INTERNAL_SERVICE_ERROR"),
    ]).annotate({ identifier: "UsageReportExecutionErrorCode" }),
);

export type UsageReportExecutionErrorCode =
  typeof UsageReportExecutionErrorCode.Type;

export const AssociateAppBlockBuilderAppBlockRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppBlockArn: AppBlockArn,
      AppBlockBuilderName: Name,
    }),
  );

export type AssociateAppBlockBuilderAppBlockRequest =
  typeof AssociateAppBlockBuilderAppBlockRequest.Type;

export const CopyImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationImageName: optionalKey(Name),
  }),
);

export type CopyImageResponse = typeof CopyImageResponse.Type;

export const CreateAppBlockBuilderStreamingURLRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppBlockBuilderName: Name,
      Validity: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
    }),
  );

export type CreateAppBlockBuilderStreamingURLRequest =
  typeof CreateAppBlockBuilderStreamingURLRequest.Type;

export const DeleteAppBlockRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
  }),
);

export type DeleteAppBlockRequest = typeof DeleteAppBlockRequest.Type;

export const DeleteAppBlockBuilderRequest = DeleteAppBlockRequest;

export type DeleteAppBlockBuilderRequest =
  typeof DeleteAppBlockBuilderRequest.Type;

export const DeleteApplicationRequest = DeleteAppBlockRequest;

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteEntitlementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    StackName: Name,
  }),
);

export type DeleteEntitlementRequest = typeof DeleteEntitlementRequest.Type;

export const DeleteImageRequest = DeleteAppBlockRequest;

export type DeleteImageRequest = typeof DeleteImageRequest.Type;

export const DeleteImageBuilderRequest = DeleteAppBlockRequest;

export type DeleteImageBuilderRequest = typeof DeleteImageBuilderRequest.Type;

export const DeleteThemeForStackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Name,
  }),
);

export type DeleteThemeForStackRequest = typeof DeleteThemeForStackRequest.Type;

export const DescribeThemeForStackRequest = DeleteThemeForStackRequest;

export type DescribeThemeForStackRequest =
  typeof DescribeThemeForStackRequest.Type;

export const DisassociateAppBlockBuilderAppBlockRequest =
  AssociateAppBlockBuilderAppBlockRequest;

export type DisassociateAppBlockBuilderAppBlockRequest =
  typeof DisassociateAppBlockBuilderAppBlockRequest.Type;

export const StartAppBlockBuilderRequest = DeleteAppBlockRequest;

export type StartAppBlockBuilderRequest =
  typeof StartAppBlockBuilderRequest.Type;

export const StartSoftwareDeploymentToImageBuilderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageBuilderName: Name,
      RetryFailedDeployments: optionalKey(Schema_Boolean),
    }),
  );

export type StartSoftwareDeploymentToImageBuilderRequest =
  typeof StartSoftwareDeploymentToImageBuilderRequest.Type;

export const StopAppBlockBuilderRequest = DeleteAppBlockRequest;

export type StopAppBlockBuilderRequest = typeof StopAppBlockBuilderRequest.Type;

export const AppBlockBuilderAppBlockAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppBlockArn: AppBlockArn,
      AppBlockBuilderName: Name,
    }).annotate({ identifier: "AppBlockBuilderAppBlockAssociation" }),
  );

export type AppBlockBuilderAppBlockAssociation =
  typeof AppBlockBuilderAppBlockAssociation.Type;

export const AssociateApplicationFleetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FleetName: Name,
      ApplicationArn: Arn,
    }),
  );

export type AssociateApplicationFleetRequest =
  typeof AssociateApplicationFleetRequest.Type;

export const DisassociateApplicationFleetRequest =
  AssociateApplicationFleetRequest;

export type DisassociateApplicationFleetRequest =
  typeof DisassociateApplicationFleetRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const AssociateApplicationToEntitlementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackName: Name,
      EntitlementName: Name,
      ApplicationIdentifier: String1,
    }),
  );

export type AssociateApplicationToEntitlementRequest =
  typeof AssociateApplicationToEntitlementRequest.Type;

export const AssociateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetName: String1,
    StackName: String1,
  }),
);

export type AssociateFleetRequest = typeof AssociateFleetRequest.Type;

export const AssociateSoftwareToImageBuilderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageBuilderName: Name,
      SoftwareNames: Schema_Array(String1),
    }),
  );

export type AssociateSoftwareToImageBuilderRequest =
  typeof AssociateSoftwareToImageBuilderRequest.Type;

export const CreateImageBuilderStreamingURLRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: String1,
      Validity: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
    }),
  );

export type CreateImageBuilderStreamingURLRequest =
  typeof CreateImageBuilderStreamingURLRequest.Type;

export const DeleteFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: String1,
  }),
);

export type DeleteFleetRequest = typeof DeleteFleetRequest.Type;

export const DeleteStackRequest = DeleteFleetRequest;

export type DeleteStackRequest = typeof DeleteStackRequest.Type;

export const DescribeAppBlockBuilderAppBlockAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppBlockArn: optionalKey(AppBlockArn),
      AppBlockBuilderName: optionalKey(Name),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeAppBlockBuilderAppBlockAssociationsRequest =
  typeof DescribeAppBlockBuilderAppBlockAssociationsRequest.Type;

export const DescribeAppBlockBuildersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Names: optionalKey(Schema_Array(String1)),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type DescribeAppBlockBuildersRequest =
  typeof DescribeAppBlockBuildersRequest.Type;

export const DescribeAppBlocksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arns: optionalKey(Schema_Array(Arn)),
    NextToken: optionalKey(String1),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type DescribeAppBlocksRequest = typeof DescribeAppBlocksRequest.Type;

export const DescribeAppLicenseUsageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BillingPeriod: String1,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type DescribeAppLicenseUsageRequest =
  typeof DescribeAppLicenseUsageRequest.Type;

export const DescribeApplicationFleetAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FleetName: optionalKey(Name),
      ApplicationArn: optionalKey(Arn),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeApplicationFleetAssociationsRequest =
  typeof DescribeApplicationFleetAssociationsRequest.Type;

export const DescribeApplicationsRequest = DescribeAppBlocksRequest;

export type DescribeApplicationsRequest =
  typeof DescribeApplicationsRequest.Type;

export const DescribeDirectoryConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DirectoryNames: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type DescribeDirectoryConfigsRequest =
  typeof DescribeDirectoryConfigsRequest.Type;

export const DescribeEntitlementsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(Name),
      StackName: Name,
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type DescribeEntitlementsRequest =
  typeof DescribeEntitlementsRequest.Type;

export const DescribeFleetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Names: optionalKey(Schema_Array(String1)),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeFleetsRequest = typeof DescribeFleetsRequest.Type;

export const DescribeImageBuildersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Names: optionalKey(Schema_Array(String1)),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type DescribeImageBuildersRequest =
  typeof DescribeImageBuildersRequest.Type;

export const DescribeSoftwareAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociatedResource: Arn,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeSoftwareAssociationsRequest =
  typeof DescribeSoftwareAssociationsRequest.Type;

export const DescribeStacksRequest = DescribeFleetsRequest;

export type DescribeStacksRequest = typeof DescribeStacksRequest.Type;

export const DescribeUsageReportSubscriptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeUsageReportSubscriptionsRequest =
  typeof DescribeUsageReportSubscriptionsRequest.Type;

export const DisassociateApplicationFromEntitlementRequest =
  AssociateApplicationToEntitlementRequest;

export type DisassociateApplicationFromEntitlementRequest =
  typeof DisassociateApplicationFromEntitlementRequest.Type;

export const DisassociateFleetRequest = AssociateFleetRequest;

export type DisassociateFleetRequest = typeof DisassociateFleetRequest.Type;

export const DisassociateSoftwareFromImageBuilderRequest =
  AssociateSoftwareToImageBuilderRequest;

export type DisassociateSoftwareFromImageBuilderRequest =
  typeof DisassociateSoftwareFromImageBuilderRequest.Type;

export const DrainSessionInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SessionId: String1,
    }),
);

export type DrainSessionInstanceRequest =
  typeof DrainSessionInstanceRequest.Type;

export const ExpireSessionRequest = DrainSessionInstanceRequest;

export type ExpireSessionRequest = typeof ExpireSessionRequest.Type;

export const ListAssociatedFleetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackName: String1,
      NextToken: optionalKey(String1),
    }),
);

export type ListAssociatedFleetsRequest =
  typeof ListAssociatedFleetsRequest.Type;

export const ListAssociatedFleetsResult = DescribeFleetsRequest;

export type ListAssociatedFleetsResult = typeof ListAssociatedFleetsResult.Type;

export const ListAssociatedStacksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetName: String1,
      NextToken: optionalKey(String1),
    }),
);

export type ListAssociatedStacksRequest =
  typeof ListAssociatedStacksRequest.Type;

export const ListAssociatedStacksResult = DescribeFleetsRequest;

export type ListAssociatedStacksResult = typeof ListAssociatedStacksResult.Type;

export const ListEntitledApplicationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackName: Name,
      EntitlementName: Name,
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type ListEntitledApplicationsRequest =
  typeof ListEntitledApplicationsRequest.Type;

export const StartFleetRequest = DeleteFleetRequest;

export type StartFleetRequest = typeof StartFleetRequest.Type;

export const StopFleetRequest = DeleteFleetRequest;

export type StopFleetRequest = typeof StopFleetRequest.Type;

export const StopImageBuilderRequest = DeleteFleetRequest;

export type StopImageBuilderRequest = typeof StopImageBuilderRequest.Type;

export const ApplicationFleetAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetName: String1,
      ApplicationArn: Arn,
    }).annotate({ identifier: "ApplicationFleetAssociation" }),
);

export type ApplicationFleetAssociation =
  typeof ApplicationFleetAssociation.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetIds: optionalKey(Schema_Array(String1)),
    SecurityGroupIds: optionalKey(
      Schema_Array(String1).check(isMinLength(0), isMaxLength(5)),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const EntitlementAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: String1,
    Value: String1,
  }).annotate({ identifier: "EntitlementAttribute" }),
);

export type EntitlementAttribute = typeof EntitlementAttribute.Type;

export const EntitledApplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationIdentifier: String1,
  }).annotate({ identifier: "EntitledApplication" }),
);

export type EntitledApplication = typeof EntitledApplication.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(String1),
    ErrorMessage: optionalKey(String1),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, String1).check(
    isPropertyNames(Schema_String.check(isMinLength(1))).annotate({
      identifier: "Metadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metadata = typeof Metadata.Type;

export const NetworkAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EniPrivateIpAddress: optionalKey(String1),
    EniIpv6Addresses: optionalKey(Schema_Array(String1)),
    EniId: optionalKey(String1),
  }).annotate({ identifier: "NetworkAccessConfiguration" }),
);

export type NetworkAccessConfiguration = typeof NetworkAccessConfiguration.Type;

export const CopyImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceImageName: Name,
    DestinationImageName: Name,
    DestinationRegion: RegionName,
    DestinationImageDescription: optionalKey(Description),
  }),
);

export type CopyImageRequest = typeof CopyImageRequest.Type;

export const DomainJoinInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DirectoryName: optionalKey(Schema_String),
    OrganizationalUnitDistinguishedName: optionalKey(
      OrganizationalUnitDistinguishedName,
    ),
  }).annotate({ identifier: "DomainJoinInfo" }),
);

export type DomainJoinInfo = typeof DomainJoinInfo.Type;

export const StartImageBuilderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: String1,
    AppstreamAgentVersion: optionalKey(AppstreamAgentVersion),
  }),
);

export type StartImageBuilderRequest = typeof StartImageBuilderRequest.Type;

export const CreateStreamingURLRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: String1,
    FleetName: String1,
    UserId: StreamingUrlUserId,
    ApplicationId: optionalKey(String1),
    Validity: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    SessionContext: optionalKey(String1),
  }),
);

export type CreateStreamingURLRequest = typeof CreateStreamingURLRequest.Type;

export const CreateUsageReportSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3BucketName: optionalKey(String1),
      Schedule: optionalKey(UsageReportSchedule),
    }),
  );

export type CreateUsageReportSubscriptionResult =
  typeof CreateUsageReportSubscriptionResult.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: Username,
    MessageAction: optionalKey(MessageAction),
    FirstName: optionalKey(UserAttributeValue),
    LastName: optionalKey(UserAttributeValue),
    AuthenticationType: AuthenticationType,
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: Username,
    AuthenticationType: AuthenticationType,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DescribeUserStackAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackName: optionalKey(String1),
      UserName: optionalKey(Username),
      AuthenticationType: optionalKey(AuthenticationType),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeUserStackAssociationsRequest =
  typeof DescribeUserStackAssociationsRequest.Type;

export const DescribeUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AuthenticationType: AuthenticationType,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeUsersRequest = typeof DescribeUsersRequest.Type;

export const DisableUserRequest = DeleteUserRequest;

export type DisableUserRequest = typeof DisableUserRequest.Type;

export const EnableUserRequest = DeleteUserRequest;

export type EnableUserRequest = typeof EnableUserRequest.Type;

export const UserStackAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: String1,
    UserName: Username,
    AuthenticationType: AuthenticationType,
    SendEmailNotification: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "UserStackAssociation" }),
);

export type UserStackAssociation = typeof UserStackAssociation.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(Arn),
    UserName: optionalKey(Username),
    Enabled: optionalKey(Schema_Boolean),
    Status: optionalKey(String1),
    FirstName: optionalKey(UserAttributeValue),
    LastName: optionalKey(UserAttributeValue),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuthenticationType: AuthenticationType,
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const DeleteImagePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Name,
      SharedAccountId: AwsAccountId,
    }),
);

export type DeleteImagePermissionsRequest =
  typeof DeleteImagePermissionsRequest.Type;

export const DescribeImagePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Name,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      SharedAwsAccountIds: optionalKey(
        Schema_Array(AwsAccountId).check(isMinLength(1), isMaxLength(5)),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type DescribeImagePermissionsRequest =
  typeof DescribeImagePermissionsRequest.Type;

export const AdminAppLicenseUsageRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserArn: String1,
    BillingPeriod: String1,
    OwnerAWSAccountId: AwsAccountId,
    SubscriptionFirstUsedDate: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    SubscriptionLastUsedDate: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    LicenseType: String1,
    UserId: String1,
  }).annotate({ identifier: "AdminAppLicenseUsageRecord" }),
);

export type AdminAppLicenseUsageRecord = typeof AdminAppLicenseUsageRecord.Type;

export const DescribeImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Names: optionalKey(Schema_Array(String1)),
    Arns: optionalKey(Schema_Array(Arn)),
    Type: optionalKey(VisibilityType),
    NextToken: optionalKey(String1),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type DescribeImagesRequest = typeof DescribeImagesRequest.Type;

export const DescribeSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Name,
    FleetName: Name,
    UserId: optionalKey(UserId),
    NextToken: optionalKey(String1),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    AuthenticationType: optionalKey(AuthenticationType),
    InstanceId: optionalKey(String1),
  }),
);

export type DescribeSessionsRequest = typeof DescribeSessionsRequest.Type;

export const GetExportImageTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskId: optionalKey(UUID),
  }),
);

export type GetExportImageTaskRequest = typeof GetExportImageTaskRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateImagePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Name,
      SharedAccountId: AwsAccountId,
      ImagePermissions: ImagePermissions,
    }),
);

export type UpdateImagePermissionsRequest =
  typeof UpdateImagePermissionsRequest.Type;

export const SharedImagePermissions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sharedAccountId: AwsAccountId,
    imagePermissions: ImagePermissions,
  }).annotate({ identifier: "SharedImagePermissions" }),
);

export type SharedImagePermissions = typeof SharedImagePermissions.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Bucket: S3Bucket,
    S3Key: optionalKey(S3Key),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const AccessEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointType: AccessEndpointType,
    VpceId: optionalKey(String1),
  }).annotate({ identifier: "AccessEndpoint" }),
);

export type AccessEndpoint = typeof AccessEndpoint.Type;

export const ServiceAccountCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountName: AccountName,
    AccountPassword: AccountPassword,
  }).annotate({ identifier: "ServiceAccountCredentials" }),
);

export type ServiceAccountCredentials = typeof ServiceAccountCredentials.Type;

export const CertificateBasedAuthProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(CertificateBasedAuthStatus),
      CertificateAuthorityArn: optionalKey(Arn),
    }).annotate({ identifier: "CertificateBasedAuthProperties" }),
);

export type CertificateBasedAuthProperties =
  typeof CertificateBasedAuthProperties.Type;

export const RuntimeValidationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntendedInstanceType: optionalKey(InstanceType),
  }).annotate({ identifier: "RuntimeValidationConfig" }),
);

export type RuntimeValidationConfig = typeof RuntimeValidationConfig.Type;

export const ApplicationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: AppName,
    DisplayName: optionalKey(AppDisplayName),
    AbsoluteAppPath: FilePath,
    AbsoluteIconPath: optionalKey(FilePath),
    AbsoluteManifestPath: optionalKey(FilePath),
    WorkingDirectory: optionalKey(FilePath),
    LaunchParameters: optionalKey(LaunchParameters),
  }).annotate({ identifier: "ApplicationConfig", format: "password" }),
);

export type ApplicationConfig = typeof ApplicationConfig.Type;

export const StorageConnector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorType: StorageConnectorType,
    ResourceIdentifier: optionalKey(ResourceIdentifier),
    Domains: optionalKey(
      Schema_Array(Domain).check(isMinLength(0), isMaxLength(50)),
    ),
    DomainsRequireAdminConsent: optionalKey(
      Schema_Array(Domain).check(isMinLength(0), isMaxLength(50)),
    ),
  }).annotate({ identifier: "StorageConnector" }),
);

export type StorageConnector = typeof StorageConnector.Type;

export const UserSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: Action,
    Permission: Permission,
    MaximumLength: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "UserSetting" }),
);

export type UserSetting = typeof UserSetting.Type;

export const ApplicationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    SettingsGroup: optionalKey(SettingsGroup),
  }).annotate({ identifier: "ApplicationSettings" }),
);

export type ApplicationSettings = typeof ApplicationSettings.Type;

export const ApplicationSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(Schema_Boolean),
      SettingsGroup: optionalKey(SettingsGroup),
      S3BucketName: optionalKey(String1),
    }).annotate({ identifier: "ApplicationSettingsResponse" }),
);

export type ApplicationSettingsResponse =
  typeof ApplicationSettingsResponse.Type;

export const StreamingExperienceSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PreferredProtocol: optionalKey(PreferredProtocol),
    }).annotate({ identifier: "StreamingExperienceSettings" }),
);

export type StreamingExperienceSettings =
  typeof StreamingExperienceSettings.Type;

export const WebAuthnRedirection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    ProcessCompatibilityList: optionalKey(
      Schema_Array(ProcessImageName).check(isMinLength(1), isMaxLength(100)),
    ),
  }).annotate({ identifier: "WebAuthnRedirection" }),
);

export type WebAuthnRedirection = typeof WebAuthnRedirection.Type;

export const NetworkOptimizerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: NetworkOptimizerStatus,
    }).annotate({ identifier: "NetworkOptimizerConfiguration" }),
);

export type NetworkOptimizerConfiguration =
  typeof NetworkOptimizerConfiguration.Type;

export const ThemeFooterLink = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisplayName: optionalKey(ThemeFooterLinkDisplayName),
    FooterLinkURL: optionalKey(ThemeFooterLinkURL),
  }).annotate({ identifier: "ThemeFooterLink" }),
);

export type ThemeFooterLink = typeof ThemeFooterLink.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: FilterName,
    Values: Schema_Array(FilterValue),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const ResourceError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(FleetErrorCode),
    ErrorMessage: optionalKey(String1),
    ErrorTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ResourceError" }),
);

export type ResourceError = typeof ResourceError.Type;

export const FleetError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(FleetErrorCode),
    ErrorMessage: optionalKey(String1),
  }).annotate({ identifier: "FleetError" }),
);

export type FleetError = typeof FleetError.Type;

export const AppBlockBuilderStateChangeReason =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Code: optionalKey(AppBlockBuilderStateChangeReasonCode),
      Message: optionalKey(String1),
    }).annotate({ identifier: "AppBlockBuilderStateChangeReason" }),
  );

export type AppBlockBuilderStateChangeReason =
  typeof AppBlockBuilderStateChangeReason.Type;

export const AgentAccessSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentAction: AgentAction,
    Permission: Permission,
  }).annotate({ identifier: "AgentAccessSetting" }),
);

export type AgentAccessSetting = typeof AgentAccessSetting.Type;

export const ImageBuilderStateChangeReason = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Code: optionalKey(ImageBuilderStateChangeReasonCode),
      Message: optionalKey(String1),
    }).annotate({ identifier: "ImageBuilderStateChangeReason" }),
);

export type ImageBuilderStateChangeReason =
  typeof ImageBuilderStateChangeReason.Type;

export const ImageStateChangeReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(ImageStateChangeReasonCode),
    Message: optionalKey(String1),
  }).annotate({ identifier: "ImageStateChangeReason" }),
);

export type ImageStateChangeReason = typeof ImageStateChangeReason.Type;

export const ImageSoftwareMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nvidiaGridDriverVersion: optionalKey(NvidiaGridDriverVersion),
  }).annotate({ identifier: "ImageSoftwareMetadata" }),
);

export type ImageSoftwareMetadata = typeof ImageSoftwareMetadata.Type;

export const UrlRedirectionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    AllowedUrls: optionalKey(
      Schema_Array(UrlPattern).check(isMinLength(0), isMaxLength(100)),
    ),
    DeniedUrls: optionalKey(
      Schema_Array(UrlPattern).check(isMinLength(0), isMaxLength(100)),
    ),
  }).annotate({ identifier: "UrlRedirectionConfig" }),
);

export type UrlRedirectionConfig = typeof UrlRedirectionConfig.Type;

export const StackError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(StackErrorCode),
    ErrorMessage: optionalKey(String1),
  }).annotate({ identifier: "StackError" }),
);

export type StackError = typeof StackError.Type;

export const LastReportGenerationExecutionError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ErrorCode: optionalKey(UsageReportExecutionErrorCode),
      ErrorMessage: optionalKey(String1),
    }).annotate({ identifier: "LastReportGenerationExecutionError" }),
  );

export type LastReportGenerationExecutionError =
  typeof LastReportGenerationExecutionError.Type;

export const AssociateAppBlockBuilderAppBlockResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppBlockBuilderAppBlockAssociation: optionalKey(
        AppBlockBuilderAppBlockAssociation,
      ),
    }),
  );

export type AssociateAppBlockBuilderAppBlockResult =
  typeof AssociateAppBlockBuilderAppBlockResult.Type;

export const DescribeAppBlockBuilderAppBlockAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppBlockBuilderAppBlockAssociations: optionalKey(
        Schema_Array(AppBlockBuilderAppBlockAssociation).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeAppBlockBuilderAppBlockAssociationsResult =
  typeof DescribeAppBlockBuilderAppBlockAssociationsResult.Type;

export const AssociateApplicationFleetResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationFleetAssociation: optionalKey(ApplicationFleetAssociation),
    }),
);

export type AssociateApplicationFleetResult =
  typeof AssociateApplicationFleetResult.Type;

export const DescribeApplicationFleetAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationFleetAssociations: optionalKey(
        Schema_Array(ApplicationFleetAssociation).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeApplicationFleetAssociationsResult =
  typeof DescribeApplicationFleetAssociationsResult.Type;

export const CreateEntitlementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    StackName: Name,
    Description: optionalKey(Description),
    AppVisibility: AppVisibility,
    Attributes: Schema_Array(EntitlementAttribute).check(isMinLength(1)),
  }),
);

export type CreateEntitlementRequest = typeof CreateEntitlementRequest.Type;

export const UpdateEntitlementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    StackName: Name,
    Description: optionalKey(Description),
    AppVisibility: optionalKey(AppVisibility),
    Attributes: optionalKey(
      Schema_Array(EntitlementAttribute).check(isMinLength(1)),
    ),
  }),
);

export type UpdateEntitlementRequest = typeof UpdateEntitlementRequest.Type;

export const Entitlement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    StackName: Name,
    Description: optionalKey(Description),
    AppVisibility: AppVisibility,
    Attributes: Schema_Array(EntitlementAttribute).check(isMinLength(1)),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Entitlement" }),
);

export type Entitlement = typeof Entitlement.Type;

export const ListEntitledApplicationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntitledApplications: optionalKey(Schema_Array(EntitledApplication)),
      NextToken: optionalKey(String1),
    }),
);

export type ListEntitledApplicationsResult =
  typeof ListEntitledApplicationsResult.Type;

export const SoftwareAssociations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SoftwareName: optionalKey(String1),
    Status: optionalKey(SoftwareDeploymentStatus),
    DeploymentError: optionalKey(Schema_Array(ErrorDetails)),
  }).annotate({ identifier: "SoftwareAssociations" }),
);

export type SoftwareAssociations = typeof SoftwareAssociations.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: String1,
    UserId: UserId,
    StackName: String1,
    FleetName: String1,
    State: SessionState,
    ConnectionState: optionalKey(SessionConnectionState),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxExpirationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuthenticationType: optionalKey(AuthenticationType),
    NetworkAccessConfiguration: optionalKey(NetworkAccessConfiguration),
    InstanceId: optionalKey(String1),
    InstanceDrainStatus: optionalKey(InstanceDrainStatus),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const BatchAssociateUserStackRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserStackAssociations: Schema_Array(UserStackAssociation).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }),
);

export type BatchAssociateUserStackRequest =
  typeof BatchAssociateUserStackRequest.Type;

export const BatchDisassociateUserStackRequest = BatchAssociateUserStackRequest;

export type BatchDisassociateUserStackRequest =
  typeof BatchDisassociateUserStackRequest.Type;

export const DescribeUserStackAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserStackAssociations: optionalKey(
        Schema_Array(UserStackAssociation).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeUserStackAssociationsResult =
  typeof DescribeUserStackAssociationsResult.Type;

export const UserStackAssociationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserStackAssociation: optionalKey(UserStackAssociation),
    ErrorCode: optionalKey(UserStackAssociationErrorCode),
    ErrorMessage: optionalKey(String1),
  }).annotate({ identifier: "UserStackAssociationError" }),
);

export type UserStackAssociationError = typeof UserStackAssociationError.Type;

export const DescribeUsersResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Users: optionalKey(Schema_Array(User)),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeUsersResult = typeof DescribeUsersResult.Type;

export const DescribeAppLicenseUsageResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppLicenseUsages: optionalKey(Schema_Array(AdminAppLicenseUsageRecord)),
      NextToken: optionalKey(String1),
    }),
);

export type DescribeAppLicenseUsageResult =
  typeof DescribeAppLicenseUsageResult.Type;

export const DescribeImagePermissionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(Name),
      SharedImagePermissionsList: optionalKey(
        Schema_Array(SharedImagePermissions),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type DescribeImagePermissionsResult =
  typeof DescribeImagePermissionsResult.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    DisplayName: optionalKey(DisplayName),
    Description: optionalKey(Description),
    IconS3Location: optionalKey(S3Location),
    LaunchPath: optionalKey(String1),
    WorkingDirectory: optionalKey(String1),
    LaunchParameters: optionalKey(String1),
    AppBlockArn: optionalKey(AppBlockArn),
    AttributesToDelete: optionalKey(
      Schema_Array(ApplicationAttribute).check(isMinLength(0), isMaxLength(2)),
    ),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const UpdateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageName: optionalKey(String1),
    ImageArn: optionalKey(Arn),
    Name: optionalKey(Name),
    InstanceType: optionalKey(String1),
    ComputeCapacity: optionalKey(ComputeCapacity),
    VpcConfig: optionalKey(VpcConfig),
    MaxUserDurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DisconnectTimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DeleteVpcConfig: optionalKey(Schema_Boolean),
    Description: optionalKey(Description),
    DisplayName: optionalKey(DisplayName),
    EnableDefaultInternetAccess: optionalKey(Schema_Boolean),
    DomainJoinInfo: optionalKey(DomainJoinInfo),
    IdleDisconnectTimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    AttributesToDelete: optionalKey(Schema_Array(FleetAttribute)),
    IamRoleArn: optionalKey(Arn),
    StreamView: optionalKey(StreamView),
    Platform: optionalKey(PlatformType),
    MaxConcurrentSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    UsbDeviceFilterStrings: optionalKey(Schema_Array(UsbDeviceFilterString)),
    SessionScriptS3Location: optionalKey(S3Location),
    MaxSessionsPerInstance: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DisableIMDSV1: optionalKey(Schema_Boolean),
    RootVolumeConfig: optionalKey(VolumeConfig),
  }),
);

export type UpdateFleetRequest = typeof UpdateFleetRequest.Type;

export const ScriptDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScriptS3Location: S3Location,
    ExecutablePath: String1,
    ExecutableParameters: optionalKey(String1),
    TimeoutInSeconds: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
  }).annotate({ identifier: "ScriptDetails" }),
);

export type ScriptDetails = typeof ScriptDetails.Type;

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(String1),
    DisplayName: optionalKey(String1),
    IconURL: optionalKey(String1),
    LaunchPath: optionalKey(String1),
    LaunchParameters: optionalKey(String1),
    Enabled: optionalKey(Schema_Boolean),
    Metadata: optionalKey(Metadata),
    WorkingDirectory: optionalKey(String1),
    Description: optionalKey(String1),
    Arn: optionalKey(Arn),
    AppBlockArn: optionalKey(AppBlockArn),
    IconS3Location: optionalKey(S3Location),
    Platforms: optionalKey(
      Schema_Array(PlatformType).check(isMinLength(0), isMaxLength(4)),
    ),
    InstanceFamilies: optionalKey(Schema_Array(String1)),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Application" }),
);

export type Application = typeof Application.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    DisplayName: optionalKey(DisplayName),
    Description: optionalKey(Description),
    IconS3Location: S3Location,
    LaunchPath: String1,
    WorkingDirectory: optionalKey(String1),
    LaunchParameters: optionalKey(String1),
    Platforms: Schema_Array(PlatformType).check(isMinLength(0), isMaxLength(4)),
    InstanceFamilies: Schema_Array(String1),
    AppBlockArn: AppBlockArn,
    Tags: optionalKey(Tags),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const CreateExportImageTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageName: Name,
      AmiName: AmiName,
      IamRoleArn: Arn,
      TagSpecifications: optionalKey(Tags),
      AmiDescription: optionalKey(Description),
    }),
);

export type CreateExportImageTaskRequest =
  typeof CreateExportImageTaskRequest.Type;

export const CreateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    ImageName: optionalKey(Name),
    ImageArn: optionalKey(Arn),
    InstanceType: String1,
    FleetType: optionalKey(FleetType),
    ComputeCapacity: optionalKey(ComputeCapacity),
    VpcConfig: optionalKey(VpcConfig),
    MaxUserDurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DisconnectTimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Description: optionalKey(Description),
    DisplayName: optionalKey(DisplayName),
    EnableDefaultInternetAccess: optionalKey(Schema_Boolean),
    DomainJoinInfo: optionalKey(DomainJoinInfo),
    Tags: optionalKey(Tags),
    IdleDisconnectTimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    IamRoleArn: optionalKey(Arn),
    StreamView: optionalKey(StreamView),
    Platform: optionalKey(PlatformType),
    MaxConcurrentSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    UsbDeviceFilterStrings: optionalKey(Schema_Array(UsbDeviceFilterString)),
    SessionScriptS3Location: optionalKey(S3Location),
    MaxSessionsPerInstance: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DisableIMDSV1: optionalKey(Schema_Boolean),
    RootVolumeConfig: optionalKey(VolumeConfig),
  }),
);

export type CreateFleetRequest = typeof CreateFleetRequest.Type;

export const CreateUpdatedImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    existingImageName: Name,
    newImageName: Name,
    newImageDescription: optionalKey(Description),
    newImageDisplayName: optionalKey(DisplayName),
    newImageTags: optionalKey(Tags),
    dryRun: optionalKey(Schema_Boolean),
  }),
);

export type CreateUpdatedImageRequest = typeof CreateUpdatedImageRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(Tags),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ExportImageTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskId: UUID,
    ImageArn: Arn,
    AmiName: AmiName,
    CreatedDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    AmiDescription: optionalKey(Description),
    State: optionalKey(ExportImageTaskState),
    AmiId: optionalKey(PhotonAmiId),
    TagSpecifications: optionalKey(Tags),
    ErrorDetails: optionalKey(Schema_Array(ErrorDetails)),
  }).annotate({ identifier: "ExportImageTask" }),
);

export type ExportImageTask = typeof ExportImageTask.Type;

export const CreateAppBlockBuilderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Name,
      Description: optionalKey(Description),
      DisplayName: optionalKey(DisplayName),
      Tags: optionalKey(Tags),
      Platform: AppBlockBuilderPlatformType,
      InstanceType: String1,
      VpcConfig: VpcConfig,
      EnableDefaultInternetAccess: optionalKey(Schema_Boolean),
      IamRoleArn: optionalKey(Arn),
      AccessEndpoints: optionalKey(
        Schema_Array(AccessEndpoint).check(isMinLength(1), isMaxLength(4)),
      ),
      DisableIMDSV1: optionalKey(Schema_Boolean),
    }),
);

export type CreateAppBlockBuilderRequest =
  typeof CreateAppBlockBuilderRequest.Type;

export const UpdateAppBlockBuilderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Name,
      Description: optionalKey(Description),
      DisplayName: optionalKey(DisplayName),
      Platform: optionalKey(PlatformType),
      InstanceType: optionalKey(String1),
      VpcConfig: optionalKey(VpcConfig),
      EnableDefaultInternetAccess: optionalKey(Schema_Boolean),
      IamRoleArn: optionalKey(Arn),
      AccessEndpoints: optionalKey(
        Schema_Array(AccessEndpoint).check(isMinLength(1), isMaxLength(4)),
      ),
      AttributesToDelete: optionalKey(Schema_Array(AppBlockBuilderAttribute)),
      DisableIMDSV1: optionalKey(Schema_Boolean),
    }),
);

export type UpdateAppBlockBuilderRequest =
  typeof UpdateAppBlockBuilderRequest.Type;

export const CreateDirectoryConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DirectoryName: Schema_String,
      OrganizationalUnitDistinguishedNames: Schema_Array(
        OrganizationalUnitDistinguishedName,
      ),
      ServiceAccountCredentials: optionalKey(ServiceAccountCredentials),
      CertificateBasedAuthProperties: optionalKey(
        CertificateBasedAuthProperties,
      ),
    }),
);

export type CreateDirectoryConfigRequest =
  typeof CreateDirectoryConfigRequest.Type;

export const UpdateDirectoryConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DirectoryName: Schema_String,
      OrganizationalUnitDistinguishedNames: optionalKey(
        Schema_Array(OrganizationalUnitDistinguishedName),
      ),
      ServiceAccountCredentials: optionalKey(ServiceAccountCredentials),
      CertificateBasedAuthProperties: optionalKey(
        CertificateBasedAuthProperties,
      ),
    }),
);

export type UpdateDirectoryConfigRequest =
  typeof UpdateDirectoryConfigRequest.Type;

export const DirectoryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DirectoryName: Schema_String,
    OrganizationalUnitDistinguishedNames: optionalKey(
      Schema_Array(OrganizationalUnitDistinguishedName),
    ),
    ServiceAccountCredentials: optionalKey(ServiceAccountCredentials),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CertificateBasedAuthProperties: optionalKey(CertificateBasedAuthProperties),
  }).annotate({ identifier: "DirectoryConfig" }),
);

export type DirectoryConfig = typeof DirectoryConfig.Type;

export const CreateImportedImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    SourceAmiId: optionalKey(PhotonAmiId),
    WorkspaceImageId: optionalKey(WorkspaceImageId),
    IamRoleArn: optionalKey(Arn),
    Description: optionalKey(ImageImportDescription),
    DisplayName: optionalKey(ImageImportDisplayName),
    Tags: optionalKey(Tags),
    RuntimeValidationConfig: optionalKey(RuntimeValidationConfig),
    AgentSoftwareVersion: optionalKey(AgentSoftwareVersion),
    AppCatalogConfig: optionalKey(
      Schema_Array(ApplicationConfig).check(isMinLength(0), isMaxLength(50)),
    ),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type CreateImportedImageRequest = typeof CreateImportedImageRequest.Type;

export const CreateThemeForStackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Name,
    FooterLinks: optionalKey(Schema_Array(ThemeFooterLink)),
    TitleText: ThemeTitleText,
    ThemeStyling: ThemeStyling,
    OrganizationLogoS3Location: S3Location,
    FaviconS3Location: S3Location,
  }),
);

export type CreateThemeForStackRequest = typeof CreateThemeForStackRequest.Type;

export const UpdateThemeForStackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Name,
    FooterLinks: optionalKey(Schema_Array(ThemeFooterLink)),
    TitleText: optionalKey(ThemeTitleText),
    ThemeStyling: optionalKey(ThemeStyling),
    OrganizationLogoS3Location: optionalKey(S3Location),
    FaviconS3Location: optionalKey(S3Location),
    State: optionalKey(ThemeState),
    AttributesToDelete: optionalKey(Schema_Array(ThemeAttribute)),
  }),
);

export type UpdateThemeForStackRequest = typeof UpdateThemeForStackRequest.Type;

export const Theme = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: optionalKey(Name),
    State: optionalKey(ThemeState),
    ThemeTitleText: optionalKey(ThemeTitleText),
    ThemeStyling: optionalKey(ThemeStyling),
    ThemeFooterLinks: optionalKey(Schema_Array(ThemeFooterLink)),
    ThemeOrganizationLogoURL: optionalKey(String1),
    ThemeFaviconURL: optionalKey(String1),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Theme" }),
);

export type Theme = typeof Theme.Type;

export const ListExportImageTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type ListExportImageTasksRequest =
  typeof ListExportImageTasksRequest.Type;

export const Fleet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Arn,
    Name: String1,
    DisplayName: optionalKey(String1),
    Description: optionalKey(String1),
    ImageName: optionalKey(String1),
    ImageArn: optionalKey(Arn),
    InstanceType: String1,
    FleetType: optionalKey(FleetType),
    ComputeCapacityStatus: ComputeCapacityStatus,
    MaxUserDurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DisconnectTimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    State: FleetState,
    VpcConfig: optionalKey(VpcConfig),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FleetErrors: optionalKey(Schema_Array(FleetError)),
    EnableDefaultInternetAccess: optionalKey(Schema_Boolean),
    DomainJoinInfo: optionalKey(DomainJoinInfo),
    IdleDisconnectTimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    IamRoleArn: optionalKey(Arn),
    StreamView: optionalKey(StreamView),
    Platform: optionalKey(PlatformType),
    MaxConcurrentSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    UsbDeviceFilterStrings: optionalKey(Schema_Array(UsbDeviceFilterString)),
    SessionScriptS3Location: optionalKey(S3Location),
    MaxSessionsPerInstance: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DisableIMDSV1: optionalKey(Schema_Boolean),
    RootVolumeConfig: optionalKey(VolumeConfig),
  }).annotate({ identifier: "Fleet" }),
);

export type Fleet = typeof Fleet.Type;

export const AppBlockBuilder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Arn,
    Name: String1,
    DisplayName: optionalKey(String1),
    Description: optionalKey(String1),
    Platform: AppBlockBuilderPlatformType,
    InstanceType: String1,
    EnableDefaultInternetAccess: optionalKey(Schema_Boolean),
    IamRoleArn: optionalKey(Arn),
    VpcConfig: VpcConfig,
    State: AppBlockBuilderState,
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AppBlockBuilderErrors: optionalKey(Schema_Array(ResourceError)),
    StateChangeReason: optionalKey(AppBlockBuilderStateChangeReason),
    AccessEndpoints: optionalKey(
      Schema_Array(AccessEndpoint).check(isMinLength(1), isMaxLength(4)),
    ),
    DisableIMDSV1: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AppBlockBuilder" }),
);

export type AppBlockBuilder = typeof AppBlockBuilder.Type;

export const ImageBuilderAgentAccessConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Settings: Schema_Array(AgentAccessSetting).check(isMinLength(1)),
      S3BucketArn: optionalKey(S3BucketArn),
      ScreenshotsUploadEnabled: optionalKey(Schema_Boolean),
      ScreenResolution: ScreenResolution,
      ScreenImageFormat: ScreenImageFormat,
      UserControlMode: optionalKey(UserControlMode),
    }).annotate({ identifier: "ImageBuilderAgentAccessConfig" }),
);

export type ImageBuilderAgentAccessConfig =
  typeof ImageBuilderAgentAccessConfig.Type;

export const AgentAccessConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Settings: Schema_Array(AgentAccessSetting).check(isMinLength(1)),
    S3BucketArn: optionalKey(S3BucketArn),
    ScreenshotsUploadEnabled: optionalKey(Schema_Boolean),
    ReplaySessionEnabled: optionalKey(Schema_Boolean),
    KmsKeyArn: optionalKey(KmsKeyArn),
    ScreenResolution: ScreenResolution,
    ScreenImageFormat: ScreenImageFormat,
    UserControlMode: optionalKey(UserControlMode),
  }).annotate({ identifier: "AgentAccessConfig" }),
);

export type AgentAccessConfig = typeof AgentAccessConfig.Type;

export const ImageBuilderAgentAccessConfigForUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Settings: optionalKey(
        Schema_Array(AgentAccessSetting).check(isMinLength(1)),
      ),
      S3BucketArn: optionalKey(S3BucketArn),
      ScreenshotsUploadEnabled: optionalKey(Schema_Boolean),
      ScreenResolution: optionalKey(ScreenResolution),
      ScreenImageFormat: optionalKey(ScreenImageFormat),
      UserControlMode: optionalKey(UserControlMode),
    }).annotate({ identifier: "ImageBuilderAgentAccessConfigForUpdate" }),
  );

export type ImageBuilderAgentAccessConfigForUpdate =
  typeof ImageBuilderAgentAccessConfigForUpdate.Type;

export const AgentAccessConfigForUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Settings: optionalKey(
      Schema_Array(AgentAccessSetting).check(isMinLength(1)),
    ),
    S3BucketArn: optionalKey(S3BucketArn),
    ScreenshotsUploadEnabled: optionalKey(Schema_Boolean),
    ReplaySessionEnabled: optionalKey(Schema_Boolean),
    KmsKeyArn: optionalKey(KmsKeyArn),
    ScreenResolution: optionalKey(ScreenResolution),
    ScreenImageFormat: optionalKey(ScreenImageFormat),
    UserControlMode: optionalKey(UserControlMode),
  }).annotate({ identifier: "AgentAccessConfigForUpdate" }),
);

export type AgentAccessConfigForUpdate = typeof AgentAccessConfigForUpdate.Type;

export const ContentRedirection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostToClient: optionalKey(UrlRedirectionConfig),
  }).annotate({ identifier: "ContentRedirection" }),
);

export type ContentRedirection = typeof ContentRedirection.Type;

export const UsageReportSubscription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketName: optionalKey(String1),
    Schedule: optionalKey(UsageReportSchedule),
    LastGeneratedReportDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubscriptionErrors: optionalKey(
      Schema_Array(LastReportGenerationExecutionError),
    ),
  }).annotate({ identifier: "UsageReportSubscription" }),
);

export type UsageReportSubscription = typeof UsageReportSubscription.Type;

export const CreateEntitlementResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entitlement: optionalKey(Entitlement),
  }),
);

export type CreateEntitlementResult = typeof CreateEntitlementResult.Type;

export const DescribeEntitlementsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entitlements: optionalKey(Schema_Array(Entitlement)),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeEntitlementsResult = typeof DescribeEntitlementsResult.Type;

export const UpdateEntitlementResult = CreateEntitlementResult;

export type UpdateEntitlementResult = typeof UpdateEntitlementResult.Type;

export const DescribeSoftwareAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociatedResource: optionalKey(Arn),
      SoftwareAssociations: optionalKey(Schema_Array(SoftwareAssociations)),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeSoftwareAssociationsResult =
  typeof DescribeSoftwareAssociationsResult.Type;

export const DescribeSessionsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sessions: optionalKey(Schema_Array(Session)),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeSessionsResult = typeof DescribeSessionsResult.Type;

export const BatchAssociateUserStackResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      errors: optionalKey(Schema_Array(UserStackAssociationError)),
    }),
);

export type BatchAssociateUserStackResult =
  typeof BatchAssociateUserStackResult.Type;

export const BatchDisassociateUserStackResult = BatchAssociateUserStackResult;

export type BatchDisassociateUserStackResult =
  typeof BatchDisassociateUserStackResult.Type;

export const CreateAppBlockRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    Description: optionalKey(Description),
    DisplayName: optionalKey(DisplayName),
    SourceS3Location: S3Location,
    SetupScriptDetails: optionalKey(ScriptDetails),
    Tags: optionalKey(Tags),
    PostSetupScriptDetails: optionalKey(ScriptDetails),
    PackagingType: optionalKey(PackagingType),
  }),
);

export type CreateAppBlockRequest = typeof CreateAppBlockRequest.Type;

export const AppBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: String1,
    Arn: Arn,
    Description: optionalKey(String1),
    DisplayName: optionalKey(String1),
    SourceS3Location: optionalKey(S3Location),
    SetupScriptDetails: optionalKey(ScriptDetails),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PostSetupScriptDetails: optionalKey(ScriptDetails),
    PackagingType: optionalKey(PackagingType),
    State: optionalKey(AppBlockState),
    AppBlockErrors: optionalKey(Schema_Array(ErrorDetails)),
  }).annotate({ identifier: "AppBlock" }),
);

export type AppBlock = typeof AppBlock.Type;

export const CreateApplicationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Application: optionalKey(Application),
  }),
);

export type CreateApplicationResult = typeof CreateApplicationResult.Type;

export const DescribeApplicationsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Applications: optionalKey(Schema_Array(Application)),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeApplicationsResult = typeof DescribeApplicationsResult.Type;

export const UpdateApplicationResult = CreateApplicationResult;

export type UpdateApplicationResult = typeof UpdateApplicationResult.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: String1,
    Arn: optionalKey(Arn),
    BaseImageArn: optionalKey(Arn),
    DisplayName: optionalKey(String1),
    State: optionalKey(ImageState),
    Visibility: optionalKey(VisibilityType),
    ImageBuilderSupported: optionalKey(Schema_Boolean),
    ImageBuilderName: optionalKey(String1),
    Platform: optionalKey(PlatformType),
    Description: optionalKey(String1),
    StateChangeReason: optionalKey(ImageStateChangeReason),
    Applications: optionalKey(Schema_Array(Application)),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PublicBaseImageReleasedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AppstreamAgentVersion: optionalKey(AppstreamAgentVersion),
    ImagePermissions: optionalKey(ImagePermissions),
    RootVolumeConfig: optionalKey(VolumeConfig),
    ImageErrors: optionalKey(Schema_Array(ResourceError)),
    LatestAppstreamAgentVersion: optionalKey(LatestAppstreamAgentVersion),
    SupportedInstanceFamilies: optionalKey(Schema_Array(String1)),
    DynamicAppProvidersEnabled: optionalKey(DynamicAppProvidersEnabled),
    ImageSharedWithOthers: optionalKey(ImageSharedWithOthers),
    ImageType: optionalKey(ImageType),
    ImageSoftwareMetadata: optionalKey(ImageSoftwareMetadata),
    ManagedSoftwareIncluded: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const CreateExportImageTaskResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExportImageTask: optionalKey(ExportImageTask),
    }),
);

export type CreateExportImageTaskResult =
  typeof CreateExportImageTaskResult.Type;

export const GetExportImageTaskResult = CreateExportImageTaskResult;

export type GetExportImageTaskResult = typeof GetExportImageTaskResult.Type;

export const ListExportImageTasksResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportImageTasks: optionalKey(Schema_Array(ExportImageTask)),
    NextToken: optionalKey(String1),
  }),
);

export type ListExportImageTasksResult = typeof ListExportImageTasksResult.Type;

export const CreateDirectoryConfigResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DirectoryConfig: optionalKey(DirectoryConfig),
    }),
);

export type CreateDirectoryConfigResult =
  typeof CreateDirectoryConfigResult.Type;

export const DescribeDirectoryConfigsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DirectoryConfigs: optionalKey(Schema_Array(DirectoryConfig)),
      NextToken: optionalKey(String1),
    }),
);

export type DescribeDirectoryConfigsResult =
  typeof DescribeDirectoryConfigsResult.Type;

export const UpdateDirectoryConfigResult = CreateDirectoryConfigResult;

export type UpdateDirectoryConfigResult =
  typeof UpdateDirectoryConfigResult.Type;

export const CreateThemeForStackResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Theme: optionalKey(Theme),
  }),
);

export type CreateThemeForStackResult = typeof CreateThemeForStackResult.Type;

export const DescribeThemeForStackResult = CreateThemeForStackResult;

export type DescribeThemeForStackResult =
  typeof DescribeThemeForStackResult.Type;

export const UpdateThemeForStackResult = CreateThemeForStackResult;

export type UpdateThemeForStackResult = typeof UpdateThemeForStackResult.Type;

export const CreateFleetResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Fleet: optionalKey(Fleet),
  }),
);

export type CreateFleetResult = typeof CreateFleetResult.Type;

export const DescribeFleetsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Fleets: optionalKey(Schema_Array(Fleet)),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeFleetsResult = typeof DescribeFleetsResult.Type;

export const UpdateFleetResult = CreateFleetResult;

export type UpdateFleetResult = typeof UpdateFleetResult.Type;

export const CreateAppBlockBuilderResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppBlockBuilder: optionalKey(AppBlockBuilder),
    }),
);

export type CreateAppBlockBuilderResult =
  typeof CreateAppBlockBuilderResult.Type;

export const DescribeAppBlockBuildersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppBlockBuilders: optionalKey(Schema_Array(AppBlockBuilder)),
      NextToken: optionalKey(String1),
    }),
);

export type DescribeAppBlockBuildersResult =
  typeof DescribeAppBlockBuildersResult.Type;

export const StartAppBlockBuilderResult = CreateAppBlockBuilderResult;

export type StartAppBlockBuilderResult = typeof StartAppBlockBuilderResult.Type;

export const StopAppBlockBuilderResult = CreateAppBlockBuilderResult;

export type StopAppBlockBuilderResult = typeof StopAppBlockBuilderResult.Type;

export const UpdateAppBlockBuilderResult = CreateAppBlockBuilderResult;

export type UpdateAppBlockBuilderResult =
  typeof UpdateAppBlockBuilderResult.Type;

export const CreateImageBuilderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    ImageName: optionalKey(String1),
    ImageArn: optionalKey(Arn),
    InstanceType: String1,
    Description: optionalKey(Description),
    DisplayName: optionalKey(DisplayName),
    VpcConfig: optionalKey(VpcConfig),
    IamRoleArn: optionalKey(Arn),
    EnableDefaultInternetAccess: optionalKey(Schema_Boolean),
    DomainJoinInfo: optionalKey(DomainJoinInfo),
    AppstreamAgentVersion: optionalKey(AppstreamAgentVersion),
    Tags: optionalKey(Tags),
    AccessEndpoints: optionalKey(
      Schema_Array(AccessEndpoint).check(isMinLength(1), isMaxLength(4)),
    ),
    RootVolumeConfig: optionalKey(VolumeConfig),
    DisableIMDSV1: optionalKey(Schema_Boolean),
    SoftwaresToInstall: optionalKey(Schema_Array(String1)),
    SoftwaresToUninstall: optionalKey(Schema_Array(String1)),
    AgentAccessConfig: optionalKey(ImageBuilderAgentAccessConfig),
  }),
);

export type CreateImageBuilderRequest = typeof CreateImageBuilderRequest.Type;

export const ImageBuilder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: String1,
    Arn: optionalKey(Arn),
    ImageArn: optionalKey(Arn),
    Description: optionalKey(String1),
    DisplayName: optionalKey(String1),
    VpcConfig: optionalKey(VpcConfig),
    InstanceType: optionalKey(String1),
    Platform: optionalKey(PlatformType),
    IamRoleArn: optionalKey(Arn),
    State: optionalKey(ImageBuilderState),
    StateChangeReason: optionalKey(ImageBuilderStateChangeReason),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EnableDefaultInternetAccess: optionalKey(Schema_Boolean),
    DomainJoinInfo: optionalKey(DomainJoinInfo),
    NetworkAccessConfiguration: optionalKey(NetworkAccessConfiguration),
    ImageBuilderErrors: optionalKey(Schema_Array(ResourceError)),
    AppstreamAgentVersion: optionalKey(AppstreamAgentVersion),
    AccessEndpoints: optionalKey(
      Schema_Array(AccessEndpoint).check(isMinLength(1), isMaxLength(4)),
    ),
    RootVolumeConfig: optionalKey(VolumeConfig),
    DisableIMDSV1: optionalKey(Schema_Boolean),
    LatestAppstreamAgentVersion: optionalKey(LatestAppstreamAgentVersion),
    AgentAccessConfig: optionalKey(ImageBuilderAgentAccessConfig),
  }).annotate({ identifier: "ImageBuilder" }),
);

export type ImageBuilder = typeof ImageBuilder.Type;

export const UpdateImageBuilderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    Description: optionalKey(Description),
    DisplayName: optionalKey(DisplayName),
    AgentAccessConfig: optionalKey(ImageBuilderAgentAccessConfigForUpdate),
    AttributesToDelete: optionalKey(
      Schema_Array(ImageBuilderAttribute).check(isMinLength(0), isMaxLength(2)),
    ),
  }),
);

export type UpdateImageBuilderRequest = typeof UpdateImageBuilderRequest.Type;

export const CreateStackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    Description: optionalKey(Description),
    DisplayName: optionalKey(DisplayName),
    StorageConnectors: optionalKey(Schema_Array(StorageConnector)),
    RedirectURL: optionalKey(RedirectURL),
    FeedbackURL: optionalKey(FeedbackURL),
    UserSettings: optionalKey(Schema_Array(UserSetting).check(isMinLength(1))),
    ApplicationSettings: optionalKey(ApplicationSettings),
    Tags: optionalKey(Tags),
    AccessEndpoints: optionalKey(
      Schema_Array(AccessEndpoint).check(isMinLength(1), isMaxLength(4)),
    ),
    EmbedHostDomains: optionalKey(
      Schema_Array(EmbedHostDomain).check(isMinLength(1), isMaxLength(3000)),
    ),
    StreamingExperienceSettings: optionalKey(StreamingExperienceSettings),
    ContentRedirection: optionalKey(ContentRedirection),
    WebAuthnRedirection: optionalKey(WebAuthnRedirection),
    AgentAccessConfig: optionalKey(AgentAccessConfig),
    StorageConnectorAuthentication: optionalKey(StorageConnectorAuthentication),
    NetworkOptimizerConfiguration: optionalKey(NetworkOptimizerConfiguration),
  }),
);

export type CreateStackRequest = typeof CreateStackRequest.Type;

export const UpdateStackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisplayName: optionalKey(DisplayName),
    Description: optionalKey(Description),
    Name: String1,
    StorageConnectors: optionalKey(Schema_Array(StorageConnector)),
    DeleteStorageConnectors: optionalKey(Schema_Boolean),
    RedirectURL: optionalKey(RedirectURL),
    FeedbackURL: optionalKey(FeedbackURL),
    AttributesToDelete: optionalKey(Schema_Array(StackAttribute)),
    UserSettings: optionalKey(Schema_Array(UserSetting).check(isMinLength(1))),
    ApplicationSettings: optionalKey(ApplicationSettings),
    AccessEndpoints: optionalKey(
      Schema_Array(AccessEndpoint).check(isMinLength(1), isMaxLength(4)),
    ),
    EmbedHostDomains: optionalKey(
      Schema_Array(EmbedHostDomain).check(isMinLength(1), isMaxLength(3000)),
    ),
    StreamingExperienceSettings: optionalKey(StreamingExperienceSettings),
    ContentRedirection: optionalKey(ContentRedirection),
    WebAuthnRedirection: optionalKey(WebAuthnRedirection),
    AgentAccessConfig: optionalKey(AgentAccessConfigForUpdate),
    StorageConnectorAuthentication: optionalKey(StorageConnectorAuthentication),
    NetworkOptimizerConfiguration: optionalKey(NetworkOptimizerConfiguration),
  }),
);

export type UpdateStackRequest = typeof UpdateStackRequest.Type;

export const Stack = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(Arn),
    Name: String1,
    Description: optionalKey(String1),
    DisplayName: optionalKey(String1),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StorageConnectors: optionalKey(Schema_Array(StorageConnector)),
    RedirectURL: optionalKey(RedirectURL),
    FeedbackURL: optionalKey(FeedbackURL),
    StackErrors: optionalKey(Schema_Array(StackError)),
    UserSettings: optionalKey(Schema_Array(UserSetting).check(isMinLength(1))),
    ApplicationSettings: optionalKey(ApplicationSettingsResponse),
    AccessEndpoints: optionalKey(
      Schema_Array(AccessEndpoint).check(isMinLength(1), isMaxLength(4)),
    ),
    EmbedHostDomains: optionalKey(
      Schema_Array(EmbedHostDomain).check(isMinLength(1), isMaxLength(3000)),
    ),
    StreamingExperienceSettings: optionalKey(StreamingExperienceSettings),
    ContentRedirection: optionalKey(ContentRedirection),
    WebAuthnRedirection: optionalKey(WebAuthnRedirection),
    AgentAccessConfig: optionalKey(AgentAccessConfig),
    StorageConnectorAuthentication: optionalKey(StorageConnectorAuthentication),
    NetworkOptimizerConfiguration: optionalKey(NetworkOptimizerConfiguration),
  }).annotate({ identifier: "Stack" }),
);

export type Stack = typeof Stack.Type;

export const DescribeUsageReportSubscriptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UsageReportSubscriptions: optionalKey(
        Schema_Array(UsageReportSubscription),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type DescribeUsageReportSubscriptionsResult =
  typeof DescribeUsageReportSubscriptionsResult.Type;

export const CreateAppBlockResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppBlock: optionalKey(AppBlock),
  }),
);

export type CreateAppBlockResult = typeof CreateAppBlockResult.Type;

export const DescribeAppBlocksResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppBlocks: optionalKey(Schema_Array(AppBlock)),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeAppBlocksResult = typeof DescribeAppBlocksResult.Type;

export const CreateImportedImageResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Image: optionalKey(Image),
  }),
);

export type CreateImportedImageResult = typeof CreateImportedImageResult.Type;

export const CreateUpdatedImageResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: optionalKey(Image),
    canUpdateImage: optionalKey(Schema_Boolean),
  }),
);

export type CreateUpdatedImageResult = typeof CreateUpdatedImageResult.Type;

export const DeleteImageResult = CreateImportedImageResult;

export type DeleteImageResult = typeof DeleteImageResult.Type;

export const DescribeImagesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Images: optionalKey(Schema_Array(Image)),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeImagesResult = typeof DescribeImagesResult.Type;

export const CreateImageBuilderResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageBuilder: optionalKey(ImageBuilder),
  }),
);

export type CreateImageBuilderResult = typeof CreateImageBuilderResult.Type;

export const DeleteImageBuilderResult = CreateImageBuilderResult;

export type DeleteImageBuilderResult = typeof DeleteImageBuilderResult.Type;

export const DescribeImageBuildersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageBuilders: optionalKey(Schema_Array(ImageBuilder)),
      NextToken: optionalKey(String1),
    }),
);

export type DescribeImageBuildersResult =
  typeof DescribeImageBuildersResult.Type;

export const StartImageBuilderResult = CreateImageBuilderResult;

export type StartImageBuilderResult = typeof StartImageBuilderResult.Type;

export const StopImageBuilderResult = CreateImageBuilderResult;

export type StopImageBuilderResult = typeof StopImageBuilderResult.Type;

export const UpdateImageBuilderResult = CreateImageBuilderResult;

export type UpdateImageBuilderResult = typeof UpdateImageBuilderResult.Type;

export const CreateStackResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Stack: optionalKey(Stack),
  }),
);

export type CreateStackResult = typeof CreateStackResult.Type;

export const DescribeStacksResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Stacks: optionalKey(Schema_Array(Stack)),
    NextToken: optionalKey(String1),
  }),
);

export type DescribeStacksResult = typeof DescribeStacksResult.Type;

export const UpdateStackResult = CreateStackResult;

export type UpdateStackResult = typeof UpdateStackResult.Type;
