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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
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
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-cn|-iso-b|-iso|-us-gov)?:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.\\\\-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,100}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(^(?!aws:).[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9().\\-/_]{3,128}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((\\w*)\\s*(\\w*)\\s*,\\s*(\\w*)\\s*,\\s*\\*?(\\w*)\\s*,\\s*\\*?(\\w*)\\s*,\\s*\\*?\\d*\\s*,\\s*\\*?\\d*\\s*,\\s*[0-1]\\s*,\\s*[0-1]\\s*)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ami-[a-z0-9]{8,17}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^wsi-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.() -]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-@./#&+\\w\\s]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\-\\s]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z\\.\\-]*(?<!\\.)$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9-]+(\\.[a-z0-9-]+)+\\.(small|medium|large|xlarge|\\d+xlarge|metal)$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,99}$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_. -]{0,99}$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-cn|-iso-b|-iso|-us-gov)?:s3:::[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_:/.-]{0,200}$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+(\\.[0-9]+){1,2}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(\\*|https?:\\/\\/[^\\s,;]+)$", "u"),
  ),
);

export const ConcurrentModificationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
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

export const ResourceAlreadyExistsException = ConcurrentModificationException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const ResourceNotAvailableException = ConcurrentModificationException;

export type ResourceNotAvailableException =
  typeof ResourceNotAvailableException.Type;

export const InvalidRoleException = ConcurrentModificationException;

export type InvalidRoleException = typeof InvalidRoleException.Type;

export const RequestLimitExceededException = ConcurrentModificationException;

export type RequestLimitExceededException =
  typeof RequestLimitExceededException.Type;

export const EntitlementAlreadyExistsException =
  ConcurrentModificationException;

export type EntitlementAlreadyExistsException =
  typeof EntitlementAlreadyExistsException.Type;

export const DryRunOperationException = ConcurrentModificationException;

export type DryRunOperationException = typeof DryRunOperationException.Type;

export const CreateUsageReportSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type CreateUsageReportSubscriptionRequest =
  typeof CreateUsageReportSubscriptionRequest.Type;

export const ResourceInUseException = ConcurrentModificationException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const DeleteDirectoryConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryName: Schema_String,
    }),
);

export type DeleteDirectoryConfigRequest =
  typeof DeleteDirectoryConfigRequest.Type;

export const DeleteUsageReportSubscriptionRequest =
  CreateUsageReportSubscriptionRequest;

export type DeleteUsageReportSubscriptionRequest =
  typeof DeleteUsageReportSubscriptionRequest.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "Arn" })),
);

export type Arn = typeof Arn.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "Name" })),
);

export type Name = typeof Name.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(Schema_isMinLength(1).annotate({ identifier: "String" })),
);

export type String1 = typeof String1.Type;

export const RegionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32).annotate({ identifier: "RegionName" }),
  ),
);

export type RegionName = typeof RegionName.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100).annotate({ identifier: "DisplayName" }),
  ),
);

export type DisplayName = typeof DisplayName.Type;

export const PackagingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOM"),
    Schema_Literal("APPSTREAM2"),
  ]).annotate({ identifier: "PackagingType" }),
);

export type PackagingType = typeof PackagingType.Type;

export const AppBlockBuilderPlatformType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("WINDOWS_SERVER_2019").annotate({
      identifier: "AppBlockBuilderPlatformType",
    }),
);

export type AppBlockBuilderPlatformType =
  typeof AppBlockBuilderPlatformType.Type;

export const PlatformType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("WINDOWS"),
    Schema_Literal("WINDOWS_SERVER_2016"),
    Schema_Literal("WINDOWS_SERVER_2019"),
    Schema_Literal("WINDOWS_SERVER_2022"),
    Schema_Literal("WINDOWS_SERVER_2025"),
    Schema_Literal("WINDOWS_11"),
    Schema_Literal("AMAZON_LINUX2"),
    Schema_Literal("RHEL8"),
    Schema_Literal("ROCKY_LINUX8"),
    Schema_Literal("UBUNTU_PRO_2404"),
  ]).annotate({ identifier: "PlatformType" }),
);

export type PlatformType = typeof PlatformType.Type;

export const OrganizationalUnitDistinguishedName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2000).annotate({
        identifier: "OrganizationalUnitDistinguishedName",
      }),
    ),
  );

export type OrganizationalUnitDistinguishedName =
  typeof OrganizationalUnitDistinguishedName.Type;

export const AppVisibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALL"), Schema_Literal("ASSOCIATED")]).annotate({
    identifier: "AppVisibility",
  }),
);

export type AppVisibility = typeof AppVisibility.Type;

export const AmiName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "AmiName" })),
);

export type AmiName = typeof AmiName.Type;

export const FleetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALWAYS_ON"),
    Schema_Literal("ON_DEMAND"),
    Schema_Literal("ELASTIC"),
  ]).annotate({ identifier: "FleetType" }),
);

export type FleetType = typeof FleetType.Type;

export const ComputeCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DesiredInstances: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DesiredSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ComputeCapacity" }),
);

export type ComputeCapacity = typeof ComputeCapacity.Type;

export const StreamView = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("APP"), Schema_Literal("DESKTOP")]).annotate({
    identifier: "StreamView",
  }),
);

export type StreamView = typeof StreamView.Type;

export const UsbDeviceFilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100),
    schemaPattern_5.annotate({ identifier: "UsbDeviceFilterString" }),
  ),
);

export type UsbDeviceFilterString = typeof UsbDeviceFilterString.Type;

export const VolumeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeSizeInGb: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "VolumeConfig" }),
);

export type VolumeConfig = typeof VolumeConfig.Type;

export const AppstreamAgentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({
      identifier: "AppstreamAgentVersion",
    }),
  ),
);

export type AppstreamAgentVersion = typeof AppstreamAgentVersion.Type;

export const PhotonAmiId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "PhotonAmiId" })),
);

export type PhotonAmiId = typeof PhotonAmiId.Type;

export const WorkspaceImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(67),
    schemaPattern_7.annotate({ identifier: "WorkspaceImageId" }),
  ),
);

export type WorkspaceImageId = typeof WorkspaceImageId.Type;

export const ImageImportDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "ImageImportDescription" }),
  ),
);

export type ImageImportDescription = typeof ImageImportDescription.Type;

export const ImageImportDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100),
    schemaPattern_8.annotate({ identifier: "ImageImportDisplayName" }),
  ),
);

export type ImageImportDisplayName = typeof ImageImportDisplayName.Type;

export const AgentSoftwareVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CURRENT_LATEST"),
    Schema_Literal("ALWAYS_LATEST"),
  ]).annotate({ identifier: "AgentSoftwareVersion" }),
);

export type AgentSoftwareVersion = typeof AgentSoftwareVersion.Type;

export const RedirectURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "RedirectURL" }),
  ),
);

export type RedirectURL = typeof RedirectURL.Type;

export const FeedbackURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "FeedbackURL" }),
  ),
);

export type FeedbackURL = typeof FeedbackURL.Type;

export const EmbedHostDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "EmbedHostDomain" }),
  ),
);

export type EmbedHostDomain = typeof EmbedHostDomain.Type;

export const StorageConnectorAuthentication = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("FORCE_REAUTHENTICATION"),
      Schema_Literal("REUSE_CREDENTIALS"),
    ]).annotate({ identifier: "StorageConnectorAuthentication" }),
);

export type StorageConnectorAuthentication =
  typeof StorageConnectorAuthentication.Type;

export const StreamingUrlUserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(32),
    schemaPattern_10.annotate({ identifier: "StreamingUrlUserId" }),
  ),
);

export type StreamingUrlUserId = typeof StreamingUrlUserId.Type;

export const ThemeTitleText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300),
    schemaPattern_11.annotate({ identifier: "ThemeTitleText" }),
  ),
);

export type ThemeTitleText = typeof ThemeTitleText.Type;

export const ThemeStyling = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LIGHT_BLUE"),
    Schema_Literal("BLUE"),
    Schema_Literal("PINK"),
    Schema_Literal("RED"),
  ]).annotate({ identifier: "ThemeStyling" }),
);

export type ThemeStyling = typeof ThemeStyling.Type;

export const UsageReportSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("DAILY").annotate({ identifier: "UsageReportSchedule" }),
);

export type UsageReportSchedule = typeof UsageReportSchedule.Type;

export const Username = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "Username" }),
  ),
);

export type Username = typeof Username.Type;

export const MessageAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SUPPRESS"), Schema_Literal("RESEND")]).annotate(
    { identifier: "MessageAction" },
  ),
);

export type MessageAction = typeof MessageAction.Type;

export const UserAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_13.annotate({ identifier: "UserAttributeValue" }),
  ),
);

export type UserAttributeValue = typeof UserAttributeValue.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("API"),
    Schema_Literal("SAML"),
    Schema_Literal("USERPOOL"),
    Schema_Literal("AWS_AD"),
  ]).annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const AwsAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_14.annotate({ identifier: "AwsAccountId" }),
  ),
);

export type AwsAccountId = typeof AwsAccountId.Type;

export const VisibilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PUBLIC"),
    Schema_Literal("PRIVATE"),
    Schema_Literal("SHARED"),
  ]).annotate({ identifier: "VisibilityType" }),
);

export type VisibilityType = typeof VisibilityType.Type;

export const UserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(128).annotate({ identifier: "UserId" }),
  ),
);

export type UserId = typeof UserId.Type;

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_15.annotate({ identifier: "UUID" })),
);

export type UUID = typeof UUID.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const AppBlockBuilderAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IAM_ROLE_ARN"),
    Schema_Literal("ACCESS_ENDPOINTS"),
    Schema_Literal("VPC_CONFIGURATION_SECURITY_GROUP_IDS"),
  ]).annotate({ identifier: "AppBlockBuilderAttribute" }),
);

export type AppBlockBuilderAttribute = typeof AppBlockBuilderAttribute.Type;

export const ApplicationAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LAUNCH_PARAMETERS"),
    Schema_Literal("WORKING_DIRECTORY"),
  ]).annotate({ identifier: "ApplicationAttribute" }),
);

export type ApplicationAttribute = typeof ApplicationAttribute.Type;

export const FleetAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VPC_CONFIGURATION"),
    Schema_Literal("VPC_CONFIGURATION_SECURITY_GROUP_IDS"),
    Schema_Literal("DOMAIN_JOIN_INFO"),
    Schema_Literal("IAM_ROLE_ARN"),
    Schema_Literal("USB_DEVICE_FILTER_STRINGS"),
    Schema_Literal("SESSION_SCRIPT_S3_LOCATION"),
    Schema_Literal("MAX_SESSIONS_PER_INSTANCE"),
    Schema_Literal("VOLUME_CONFIGURATION"),
  ]).annotate({ identifier: "FleetAttribute" }),
);

export type FleetAttribute = typeof FleetAttribute.Type;

export const ImagePermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowFleet: Schema_optionalKey(Schema_Boolean),
    allowImageBuilder: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ImagePermissions" }),
);

export type ImagePermissions = typeof ImagePermissions.Type;

export const StackAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STORAGE_CONNECTORS"),
    Schema_Literal("STORAGE_CONNECTOR_HOMEFOLDERS"),
    Schema_Literal("STORAGE_CONNECTOR_GOOGLE_DRIVE"),
    Schema_Literal("STORAGE_CONNECTOR_ONE_DRIVE"),
    Schema_Literal("REDIRECT_URL"),
    Schema_Literal("FEEDBACK_URL"),
    Schema_Literal("THEME_NAME"),
    Schema_Literal("USER_SETTINGS"),
    Schema_Literal("EMBED_HOST_DOMAINS"),
    Schema_Literal("IAM_ROLE_ARN"),
    Schema_Literal("ACCESS_ENDPOINTS"),
    Schema_Literal("STREAMING_EXPERIENCE_SETTINGS"),
    Schema_Literal("CONTENT_REDIRECTION"),
    Schema_Literal("AGENT_ACCESS_CONFIG"),
    Schema_Literal("STORAGE_CONNECTOR_AUTHENTICATION"),
  ]).annotate({ identifier: "StackAttribute" }),
);

export type StackAttribute = typeof StackAttribute.Type;

export const ThemeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "ThemeState" }),
);

export type ThemeState = typeof ThemeState.Type;

export const ThemeAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("FOOTER_LINKS").annotate({ identifier: "ThemeAttribute" }),
);

export type ThemeAttribute = typeof ThemeAttribute.Type;

export const UserStackAssociationErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("STACK_NOT_FOUND"),
      Schema_Literal("USER_NAME_NOT_FOUND"),
      Schema_Literal("DIRECTORY_NOT_FOUND"),
      Schema_Literal("INTERNAL_ERROR"),
    ]).annotate({ identifier: "UserStackAssociationErrorCode" }),
);

export type UserStackAssociationErrorCode =
  typeof UserStackAssociationErrorCode.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_16.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_17.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AppBlockState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("INACTIVE"), Schema_Literal("ACTIVE")]).annotate(
    { identifier: "AppBlockState" },
  ),
);

export type AppBlockState = typeof AppBlockState.Type;

export const AccessEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("STREAMING").annotate({ identifier: "AccessEndpointType" }),
);

export type AccessEndpointType = typeof AccessEndpointType.Type;

export const AppBlockBuilderState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "AppBlockBuilderState" }),
);

export type AppBlockBuilderState = typeof AppBlockBuilderState.Type;

export const AccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1).annotate({ identifier: "AccountName" }),
  ),
);

export type AccountName = typeof AccountName.Type;

export const AccountPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(127).annotate({ identifier: "AccountPassword" }),
  ),
);

export type AccountPassword = typeof AccountPassword.Type;

export const CertificateBasedAuthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("ENABLED"),
    Schema_Literal("ENABLED_NO_DIRECTORY_LOGIN_FALLBACK"),
  ]).annotate({ identifier: "CertificateBasedAuthStatus" }),
);

export type CertificateBasedAuthStatus = typeof CertificateBasedAuthStatus.Type;

export const ExportImageTaskState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EXPORTING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("TIMED_OUT"),
  ]).annotate({ identifier: "ExportImageTaskState" }),
);

export type ExportImageTaskState = typeof ExportImageTaskState.Type;

export const ComputeCapacityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Desired: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    Running: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    InUse: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Available: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DesiredUserSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    AvailableUserSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ActiveUserSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ActualUserSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Draining: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DrainModeActiveUserSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DrainModeUnusedUserSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ComputeCapacityStatus" }),
);

export type ComputeCapacityStatus = typeof ComputeCapacityStatus.Type;

export const FleetState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "FleetState" }),
);

export type FleetState = typeof FleetState.Type;

export const ImageBuilderState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("UPDATING_AGENT"),
    Schema_Literal("RUNNING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
    Schema_Literal("REBOOTING"),
    Schema_Literal("SNAPSHOTTING"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
    Schema_Literal("UPDATING"),
    Schema_Literal("PENDING_QUALIFICATION"),
    Schema_Literal("PENDING_SYNCING_APPS"),
    Schema_Literal("SYNCING_APPS"),
    Schema_Literal("PENDING_IMAGE_IMPORT"),
  ]).annotate({ identifier: "ImageBuilderState" }),
);

export type ImageBuilderState = typeof ImageBuilderState.Type;

export const LatestAppstreamAgentVersion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("TRUE"), Schema_Literal("FALSE")]).annotate({
      identifier: "LatestAppstreamAgentVersion",
    }),
);

export type LatestAppstreamAgentVersion =
  typeof LatestAppstreamAgentVersion.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_18.annotate({ identifier: "InstanceType" }),
  ),
);

export type InstanceType = typeof InstanceType.Type;

export const AppName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100),
    schemaPattern_19.annotate({ identifier: "AppName" }),
  ),
);

export type AppName = typeof AppName.Type;

export const AppDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100),
    schemaPattern_20.annotate({ identifier: "AppDisplayName" }),
  ),
);

export type AppDisplayName = typeof AppDisplayName.Type;

export const FilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32767).annotate({ identifier: "FilePath" }),
  ),
);

export type FilePath = typeof FilePath.Type;

export const LaunchParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_21.annotate({ identifier: "LaunchParameters" }),
  ),
);

export type LaunchParameters = typeof LaunchParameters.Type;

export const ImageState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("FAILED"),
    Schema_Literal("COPYING"),
    Schema_Literal("DELETING"),
    Schema_Literal("CREATING"),
    Schema_Literal("IMPORTING"),
    Schema_Literal("VALIDATING"),
  ]).annotate({ identifier: "ImageState" }),
);

export type ImageState = typeof ImageState.Type;

export const DynamicAppProvidersEnabled = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "DynamicAppProvidersEnabled" }),
);

export type DynamicAppProvidersEnabled = typeof DynamicAppProvidersEnabled.Type;

export const ImageSharedWithOthers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TRUE"), Schema_Literal("FALSE")]).annotate({
    identifier: "ImageSharedWithOthers",
  }),
);

export type ImageSharedWithOthers = typeof ImageSharedWithOthers.Type;

export const ImageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOM"),
    Schema_Literal("NATIVE"),
    Schema_Literal("BYOL"),
  ]).annotate({ identifier: "ImageType" }),
);

export type ImageType = typeof ImageType.Type;

export const StorageConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HOMEFOLDERS"),
    Schema_Literal("GOOGLE_DRIVE"),
    Schema_Literal("ONE_DRIVE"),
  ]).annotate({ identifier: "StorageConnectorType" }),
);

export type StorageConnectorType = typeof StorageConnectorType.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ResourceIdentifier" }),
  ),
);

export type ResourceIdentifier = typeof ResourceIdentifier.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "Domain" }),
  ),
);

export type Domain = typeof Domain.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CLIPBOARD_COPY_FROM_LOCAL_DEVICE"),
    Schema_Literal("CLIPBOARD_COPY_TO_LOCAL_DEVICE"),
    Schema_Literal("FILE_UPLOAD"),
    Schema_Literal("FILE_DOWNLOAD"),
    Schema_Literal("PRINTING_TO_LOCAL_DEVICE"),
    Schema_Literal("DOMAIN_PASSWORD_SIGNIN"),
    Schema_Literal("DOMAIN_SMART_CARD_SIGNIN"),
    Schema_Literal("AUTO_TIME_ZONE_REDIRECTION"),
  ]).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const SettingsGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100).annotate({ identifier: "SettingsGroup" }),
  ),
);

export type SettingsGroup = typeof SettingsGroup.Type;

export const PreferredProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TCP"), Schema_Literal("UDP")]).annotate({
    identifier: "PreferredProtocol",
  }),
);

export type PreferredProtocol = typeof PreferredProtocol.Type;

export const S3BucketArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_22.annotate({ identifier: "S3BucketArn" })),
);

export type S3BucketArn = typeof S3BucketArn.Type;

export const ScreenResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("W_1280xH_720").annotate({ identifier: "ScreenResolution" }),
);

export type ScreenResolution = typeof ScreenResolution.Type;

export const ScreenImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PNG"), Schema_Literal("JPEG")]).annotate({
    identifier: "ScreenImageFormat",
  }),
);

export type ScreenImageFormat = typeof ScreenImageFormat.Type;

export const UserControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VIEW_ONLY"),
    Schema_Literal("VIEW_STOP"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "UserControlMode" }),
);

export type UserControlMode = typeof UserControlMode.Type;

export const ThemeFooterLinkDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300),
    schemaPattern_11.annotate({ identifier: "ThemeFooterLinkDisplayName" }),
  ),
);

export type ThemeFooterLinkDisplayName = typeof ThemeFooterLinkDisplayName.Type;

export const ThemeFooterLinkURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "ThemeFooterLinkURL" }),
  ),
);

export type ThemeFooterLinkURL = typeof ThemeFooterLinkURL.Type;

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("PENDING"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "SessionState" }),
);

export type SessionState = typeof SessionState.Type;

export const SessionConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONNECTED"),
    Schema_Literal("NOT_CONNECTED"),
  ]).annotate({ identifier: "SessionConnectionState" }),
);

export type SessionConnectionState = typeof SessionConnectionState.Type;

export const InstanceDrainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("DRAINING"),
    Schema_Literal("NOT_APPLICABLE"),
  ]).annotate({ identifier: "InstanceDrainStatus" }),
);

export type InstanceDrainStatus = typeof InstanceDrainStatus.Type;

export const SoftwareDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STAGED_FOR_INSTALLATION"),
    Schema_Literal("PENDING_INSTALLATION"),
    Schema_Literal("INSTALLED"),
    Schema_Literal("STAGED_FOR_UNINSTALLATION"),
    Schema_Literal("PENDING_UNINSTALLATION"),
    Schema_Literal("FAILED_TO_INSTALL"),
    Schema_Literal("FAILED_TO_UNINSTALL"),
  ]).annotate({ identifier: "SoftwareDeploymentStatus" }),
);

export type SoftwareDeploymentStatus = typeof SoftwareDeploymentStatus.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "FilterName" })),
);

export type FilterName = typeof FilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_23.annotate({ identifier: "FilterValue" })),
);

export type FilterValue = typeof FilterValue.Type;

export const FleetErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IAM_SERVICE_ROLE_MISSING_ENI_DESCRIBE_ACTION"),
    Schema_Literal("IAM_SERVICE_ROLE_MISSING_ENI_CREATE_ACTION"),
    Schema_Literal("IAM_SERVICE_ROLE_MISSING_ENI_DELETE_ACTION"),
    Schema_Literal("NETWORK_INTERFACE_LIMIT_EXCEEDED"),
    Schema_Literal("INTERNAL_SERVICE_ERROR"),
    Schema_Literal("IAM_SERVICE_ROLE_IS_MISSING"),
    Schema_Literal("MACHINE_ROLE_IS_MISSING"),
    Schema_Literal("STS_DISABLED_IN_REGION"),
    Schema_Literal("SUBNET_HAS_INSUFFICIENT_IP_ADDRESSES"),
    Schema_Literal("IAM_SERVICE_ROLE_MISSING_DESCRIBE_SUBNET_ACTION"),
    Schema_Literal("SUBNET_NOT_FOUND"),
    Schema_Literal("IMAGE_NOT_FOUND"),
    Schema_Literal("INVALID_SUBNET_CONFIGURATION"),
    Schema_Literal("SECURITY_GROUPS_NOT_FOUND"),
    Schema_Literal("IGW_NOT_ATTACHED"),
    Schema_Literal("IAM_SERVICE_ROLE_MISSING_DESCRIBE_SECURITY_GROUPS_ACTION"),
    Schema_Literal("FLEET_STOPPED"),
    Schema_Literal("FLEET_INSTANCE_PROVISIONING_FAILURE"),
    Schema_Literal("DOMAIN_JOIN_ERROR_FILE_NOT_FOUND"),
    Schema_Literal("DOMAIN_JOIN_ERROR_ACCESS_DENIED"),
    Schema_Literal("DOMAIN_JOIN_ERROR_LOGON_FAILURE"),
    Schema_Literal("DOMAIN_JOIN_ERROR_INVALID_PARAMETER"),
    Schema_Literal("DOMAIN_JOIN_ERROR_MORE_DATA"),
    Schema_Literal("DOMAIN_JOIN_ERROR_NO_SUCH_DOMAIN"),
    Schema_Literal("DOMAIN_JOIN_ERROR_NOT_SUPPORTED"),
    Schema_Literal("DOMAIN_JOIN_NERR_INVALID_WORKGROUP_NAME"),
    Schema_Literal("DOMAIN_JOIN_NERR_WORKSTATION_NOT_STARTED"),
    Schema_Literal("DOMAIN_JOIN_ERROR_DS_MACHINE_ACCOUNT_QUOTA_EXCEEDED"),
    Schema_Literal("DOMAIN_JOIN_NERR_PASSWORD_EXPIRED"),
    Schema_Literal("DOMAIN_JOIN_INTERNAL_SERVICE_ERROR"),
    Schema_Literal("VALIDATION_ERROR"),
  ]).annotate({ identifier: "FleetErrorCode" }),
);

export type FleetErrorCode = typeof FleetErrorCode.Type;

export const AppBlockBuilderStateChangeReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("INTERNAL_ERROR").annotate({
      identifier: "AppBlockBuilderStateChangeReasonCode",
    }),
  );

export type AppBlockBuilderStateChangeReasonCode =
  typeof AppBlockBuilderStateChangeReasonCode.Type;

export const ImageBuilderStateChangeReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("INTERNAL_ERROR"),
      Schema_Literal("IMAGE_UNAVAILABLE"),
    ]).annotate({ identifier: "ImageBuilderStateChangeReasonCode" }),
  );

export type ImageBuilderStateChangeReasonCode =
  typeof ImageBuilderStateChangeReasonCode.Type;

export const ImageStateChangeReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INTERNAL_ERROR"),
    Schema_Literal("IMAGE_BUILDER_NOT_AVAILABLE"),
    Schema_Literal("IMAGE_COPY_FAILURE"),
    Schema_Literal("IMAGE_UPDATE_FAILURE"),
    Schema_Literal("IMAGE_IMPORT_FAILURE"),
  ]).annotate({ identifier: "ImageStateChangeReasonCode" }),
);

export type ImageStateChangeReasonCode = typeof ImageStateChangeReasonCode.Type;

export const NvidiaGridDriverVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_24.annotate({ identifier: "NvidiaGridDriverVersion" }),
  ),
);

export type NvidiaGridDriverVersion = typeof NvidiaGridDriverVersion.Type;

export const UrlPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_25.annotate({ identifier: "UrlPattern" }),
  ),
);

export type UrlPattern = typeof UrlPattern.Type;

export const AgentAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMPUTER_VISION"),
    Schema_Literal("COMPUTER_INPUT"),
    Schema_Literal("FORWARD_MCP_TOOLS"),
  ]).annotate({ identifier: "AgentAction" }),
);

export type AgentAction = typeof AgentAction.Type;

export const StackErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STORAGE_CONNECTOR_ERROR"),
    Schema_Literal("INTERNAL_SERVICE_ERROR"),
  ]).annotate({ identifier: "StackErrorCode" }),
);

export type StackErrorCode = typeof StackErrorCode.Type;

export const UsageReportExecutionErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("RESOURCE_NOT_FOUND"),
      Schema_Literal("ACCESS_DENIED"),
      Schema_Literal("INTERNAL_SERVICE_ERROR"),
    ]).annotate({ identifier: "UsageReportExecutionErrorCode" }),
);

export type UsageReportExecutionErrorCode =
  typeof UsageReportExecutionErrorCode.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const AssociateAppBlockBuilderAppBlockRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppBlockArn: Arn,
      AppBlockBuilderName: Name,
    }),
  );

export type AssociateAppBlockBuilderAppBlockRequest =
  typeof AssociateAppBlockBuilderAppBlockRequest.Type;

export const AssociateApplicationFleetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetName: Name,
      ApplicationArn: Arn,
    }),
  );

export type AssociateApplicationFleetRequest =
  typeof AssociateApplicationFleetRequest.Type;

export const CopyImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationImageName: Schema_optionalKey(Name),
  }),
);

export type CopyImageResponse = typeof CopyImageResponse.Type;

export const CreateAppBlockBuilderStreamingURLRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppBlockBuilderName: Name,
      Validity: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
  );

export type CreateAppBlockBuilderStreamingURLRequest =
  typeof CreateAppBlockBuilderStreamingURLRequest.Type;

export const DeleteAppBlockRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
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

export const DisassociateApplicationFleetRequest =
  AssociateApplicationFleetRequest;

export type DisassociateApplicationFleetRequest =
  typeof DisassociateApplicationFleetRequest.Type;

export const StartAppBlockBuilderRequest = DeleteAppBlockRequest;

export type StartAppBlockBuilderRequest =
  typeof StartAppBlockBuilderRequest.Type;

export const StartSoftwareDeploymentToImageBuilderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageBuilderName: Name,
      RetryFailedDeployments: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type StartSoftwareDeploymentToImageBuilderRequest =
  typeof StartSoftwareDeploymentToImageBuilderRequest.Type;

export const StopAppBlockBuilderRequest = DeleteAppBlockRequest;

export type StopAppBlockBuilderRequest = typeof StopAppBlockBuilderRequest.Type;

export const AppBlockBuilderAppBlockAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppBlockArn: Arn,
      AppBlockBuilderName: Name,
    }).annotate({ identifier: "AppBlockBuilderAppBlockAssociation" }),
  );

export type AppBlockBuilderAppBlockAssociation =
  typeof AppBlockBuilderAppBlockAssociation.Type;

export const AssociateApplicationToEntitlementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StackName: Name,
      EntitlementName: Name,
      ApplicationIdentifier: String1,
    }),
  );

export type AssociateApplicationToEntitlementRequest =
  typeof AssociateApplicationToEntitlementRequest.Type;

export const AssociateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetName: String1,
    StackName: String1,
  }),
);

export type AssociateFleetRequest = typeof AssociateFleetRequest.Type;

export const AssociateSoftwareToImageBuilderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageBuilderName: Name,
      SoftwareNames: Schema_Array(String1),
    }),
  );

export type AssociateSoftwareToImageBuilderRequest =
  typeof AssociateSoftwareToImageBuilderRequest.Type;

export const CreateAppBlockBuilderStreamingURLResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamingURL: Schema_optionalKey(String1),
      Expires: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type CreateAppBlockBuilderStreamingURLResult =
  typeof CreateAppBlockBuilderStreamingURLResult.Type;

export const CreateImageBuilderStreamingURLRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: String1,
      Validity: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
  );

export type CreateImageBuilderStreamingURLRequest =
  typeof CreateImageBuilderStreamingURLRequest.Type;

export const CreateImageBuilderStreamingURLResult =
  CreateAppBlockBuilderStreamingURLResult;

export type CreateImageBuilderStreamingURLResult =
  typeof CreateImageBuilderStreamingURLResult.Type;

export const CreateStreamingURLResult = CreateAppBlockBuilderStreamingURLResult;

export type CreateStreamingURLResult = typeof CreateStreamingURLResult.Type;

export const DeleteFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: String1,
  }),
);

export type DeleteFleetRequest = typeof DeleteFleetRequest.Type;

export const DeleteStackRequest = DeleteFleetRequest;

export type DeleteStackRequest = typeof DeleteStackRequest.Type;

export const DescribeAppBlockBuilderAppBlockAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppBlockArn: Schema_optionalKey(Arn),
      AppBlockBuilderName: Schema_optionalKey(Name),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type DescribeAppBlockBuilderAppBlockAssociationsRequest =
  typeof DescribeAppBlockBuilderAppBlockAssociationsRequest.Type;

export const DescribeAppBlockBuildersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Names: Schema_optionalKey(Schema_Array(String1)),
      NextToken: Schema_optionalKey(String1),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type DescribeAppBlockBuildersRequest =
  typeof DescribeAppBlockBuildersRequest.Type;

export const DescribeAppBlocksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arns: Schema_optionalKey(Schema_Array(Arn)),
    NextToken: Schema_optionalKey(String1),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type DescribeAppBlocksRequest = typeof DescribeAppBlocksRequest.Type;

export const DescribeAppLicenseUsageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BillingPeriod: String1,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type DescribeAppLicenseUsageRequest =
  typeof DescribeAppLicenseUsageRequest.Type;

export const DescribeApplicationFleetAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetName: Schema_optionalKey(Name),
      ApplicationArn: Schema_optionalKey(Arn),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type DescribeApplicationFleetAssociationsRequest =
  typeof DescribeApplicationFleetAssociationsRequest.Type;

export const DescribeApplicationsRequest = DescribeAppBlocksRequest;

export type DescribeApplicationsRequest =
  typeof DescribeApplicationsRequest.Type;

export const DescribeDirectoryConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryNames: Schema_optionalKey(Schema_Array(Schema_String)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type DescribeDirectoryConfigsRequest =
  typeof DescribeDirectoryConfigsRequest.Type;

export const DescribeEntitlementsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(Name),
      StackName: Name,
      NextToken: Schema_optionalKey(String1),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type DescribeEntitlementsRequest =
  typeof DescribeEntitlementsRequest.Type;

export const DescribeFleetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Names: Schema_optionalKey(Schema_Array(String1)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeFleetsRequest = typeof DescribeFleetsRequest.Type;

export const DescribeImageBuildersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Names: Schema_optionalKey(Schema_Array(String1)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type DescribeImageBuildersRequest =
  typeof DescribeImageBuildersRequest.Type;

export const DescribeSoftwareAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssociatedResource: Arn,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type DescribeSoftwareAssociationsRequest =
  typeof DescribeSoftwareAssociationsRequest.Type;

export const DescribeStacksRequest = DescribeFleetsRequest;

export type DescribeStacksRequest = typeof DescribeStacksRequest.Type;

export const DescribeUsageReportSubscriptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(String1),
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
    Schema_Struct({
      SessionId: String1,
    }),
);

export type DrainSessionInstanceRequest =
  typeof DrainSessionInstanceRequest.Type;

export const ExpireSessionRequest = DrainSessionInstanceRequest;

export type ExpireSessionRequest = typeof ExpireSessionRequest.Type;

export const ListAssociatedFleetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StackName: String1,
      NextToken: Schema_optionalKey(String1),
    }),
);

export type ListAssociatedFleetsRequest =
  typeof ListAssociatedFleetsRequest.Type;

export const ListAssociatedFleetsResult = DescribeFleetsRequest;

export type ListAssociatedFleetsResult = typeof ListAssociatedFleetsResult.Type;

export const ListAssociatedStacksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetName: String1,
      NextToken: Schema_optionalKey(String1),
    }),
);

export type ListAssociatedStacksRequest =
  typeof ListAssociatedStacksRequest.Type;

export const ListAssociatedStacksResult = DescribeFleetsRequest;

export type ListAssociatedStacksResult = typeof ListAssociatedStacksResult.Type;

export const ListEntitledApplicationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StackName: Name,
      EntitlementName: Name,
      NextToken: Schema_optionalKey(String1),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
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
    Schema_Struct({
      FleetName: String1,
      ApplicationArn: Arn,
    }).annotate({ identifier: "ApplicationFleetAssociation" }),
);

export type ApplicationFleetAssociation =
  typeof ApplicationFleetAssociation.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_optionalKey(Schema_Array(String1)),
    SecurityGroupIds: Schema_optionalKey(
      Schema_Array(String1).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const EntitlementAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: String1,
    Value: String1,
  }).annotate({ identifier: "EntitlementAttribute" }),
);

export type EntitlementAttribute = typeof EntitlementAttribute.Type;

export const EntitledApplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationIdentifier: String1,
  }).annotate({ identifier: "EntitledApplication" }),
);

export type EntitledApplication = typeof EntitledApplication.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(String1),
    ErrorMessage: Schema_optionalKey(String1),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, String1).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "Metadata",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type Metadata = typeof Metadata.Type;

export const NetworkAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EniPrivateIpAddress: Schema_optionalKey(String1),
    EniIpv6Addresses: Schema_optionalKey(Schema_Array(String1)),
    EniId: Schema_optionalKey(String1),
  }).annotate({ identifier: "NetworkAccessConfiguration" }),
);

export type NetworkAccessConfiguration = typeof NetworkAccessConfiguration.Type;

export const CopyImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceImageName: Name,
    DestinationImageName: Name,
    DestinationRegion: RegionName,
    DestinationImageDescription: Schema_optionalKey(Description),
  }),
);

export type CopyImageRequest = typeof CopyImageRequest.Type;

export const DomainJoinInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryName: Schema_optionalKey(Schema_String),
    OrganizationalUnitDistinguishedName: Schema_optionalKey(
      OrganizationalUnitDistinguishedName,
    ),
  }).annotate({ identifier: "DomainJoinInfo" }),
);

export type DomainJoinInfo = typeof DomainJoinInfo.Type;

export const StartImageBuilderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: String1,
    AppstreamAgentVersion: Schema_optionalKey(AppstreamAgentVersion),
  }),
);

export type StartImageBuilderRequest = typeof StartImageBuilderRequest.Type;

export const CreateStreamingURLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StackName: String1,
    FleetName: String1,
    UserId: StreamingUrlUserId,
    ApplicationId: Schema_optionalKey(String1),
    Validity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    SessionContext: Schema_optionalKey(String1),
  }),
);

export type CreateStreamingURLRequest = typeof CreateStreamingURLRequest.Type;

export const CreateUsageReportSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3BucketName: Schema_optionalKey(String1),
      Schedule: Schema_optionalKey(UsageReportSchedule),
    }),
  );

export type CreateUsageReportSubscriptionResult =
  typeof CreateUsageReportSubscriptionResult.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: Username,
    MessageAction: Schema_optionalKey(MessageAction),
    FirstName: Schema_optionalKey(UserAttributeValue),
    LastName: Schema_optionalKey(UserAttributeValue),
    AuthenticationType: AuthenticationType,
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: Username,
    AuthenticationType: AuthenticationType,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DescribeUserStackAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StackName: Schema_optionalKey(String1),
      UserName: Schema_optionalKey(Username),
      AuthenticationType: Schema_optionalKey(AuthenticationType),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type DescribeUserStackAssociationsRequest =
  typeof DescribeUserStackAssociationsRequest.Type;

export const DescribeUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationType: AuthenticationType,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeUsersRequest = typeof DescribeUsersRequest.Type;

export const DisableUserRequest = DeleteUserRequest;

export type DisableUserRequest = typeof DisableUserRequest.Type;

export const EnableUserRequest = DeleteUserRequest;

export type EnableUserRequest = typeof EnableUserRequest.Type;

export const UserStackAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StackName: String1,
    UserName: Username,
    AuthenticationType: AuthenticationType,
    SendEmailNotification: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "UserStackAssociation" }),
);

export type UserStackAssociation = typeof UserStackAssociation.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Arn),
    UserName: Schema_optionalKey(Username),
    Enabled: Schema_optionalKey(Schema_Boolean),
    Status: Schema_optionalKey(String1),
    FirstName: Schema_optionalKey(UserAttributeValue),
    LastName: Schema_optionalKey(UserAttributeValue),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuthenticationType: AuthenticationType,
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const DeleteImagePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Name,
      SharedAccountId: AwsAccountId,
    }),
);

export type DeleteImagePermissionsRequest =
  typeof DeleteImagePermissionsRequest.Type;

export const DescribeImagePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Name,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      SharedAwsAccountIds: Schema_optionalKey(
        Schema_Array(AwsAccountId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type DescribeImagePermissionsRequest =
  typeof DescribeImagePermissionsRequest.Type;

export const AdminAppLicenseUsageRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    Names: Schema_optionalKey(Schema_Array(String1)),
    Arns: Schema_optionalKey(Schema_Array(Arn)),
    Type: Schema_optionalKey(VisibilityType),
    NextToken: Schema_optionalKey(String1),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type DescribeImagesRequest = typeof DescribeImagesRequest.Type;

export const DescribeSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StackName: Name,
    FleetName: Name,
    UserId: Schema_optionalKey(UserId),
    NextToken: Schema_optionalKey(String1),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    AuthenticationType: Schema_optionalKey(AuthenticationType),
    InstanceId: Schema_optionalKey(String1),
  }),
);

export type DescribeSessionsRequest = typeof DescribeSessionsRequest.Type;

export const GetExportImageTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskId: Schema_optionalKey(UUID),
  }),
);

export type GetExportImageTaskRequest = typeof GetExportImageTaskRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateImagePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Name,
      SharedAccountId: AwsAccountId,
      ImagePermissions: ImagePermissions,
    }),
);

export type UpdateImagePermissionsRequest =
  typeof UpdateImagePermissionsRequest.Type;

export const SharedImagePermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sharedAccountId: AwsAccountId,
    imagePermissions: ImagePermissions,
  }).annotate({ identifier: "SharedImagePermissions" }),
);

export type SharedImagePermissions = typeof SharedImagePermissions.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: S3Bucket,
    S3Key: Schema_optionalKey(S3Key),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const AccessEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointType: AccessEndpointType,
    VpceId: Schema_optionalKey(String1),
  }).annotate({ identifier: "AccessEndpoint" }),
);

export type AccessEndpoint = typeof AccessEndpoint.Type;

export const ServiceAccountCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountName: AccountName,
    AccountPassword: AccountPassword,
  }).annotate({ identifier: "ServiceAccountCredentials" }),
);

export type ServiceAccountCredentials = typeof ServiceAccountCredentials.Type;

export const CertificateBasedAuthProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(CertificateBasedAuthStatus),
      CertificateAuthorityArn: Schema_optionalKey(Arn),
    }).annotate({ identifier: "CertificateBasedAuthProperties" }),
);

export type CertificateBasedAuthProperties =
  typeof CertificateBasedAuthProperties.Type;

export const RuntimeValidationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IntendedInstanceType: Schema_optionalKey(InstanceType),
  }).annotate({ identifier: "RuntimeValidationConfig" }),
);

export type RuntimeValidationConfig = typeof RuntimeValidationConfig.Type;

export const ApplicationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: AppName,
    DisplayName: Schema_optionalKey(AppDisplayName),
    AbsoluteAppPath: FilePath,
    AbsoluteIconPath: Schema_optionalKey(FilePath),
    AbsoluteManifestPath: Schema_optionalKey(FilePath),
    WorkingDirectory: Schema_optionalKey(FilePath),
    LaunchParameters: Schema_optionalKey(LaunchParameters),
  }).annotate({ identifier: "ApplicationConfig", format: "password" }),
);

export type ApplicationConfig = typeof ApplicationConfig.Type;

export const StorageConnector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorType: StorageConnectorType,
    ResourceIdentifier: Schema_optionalKey(ResourceIdentifier),
    Domains: Schema_optionalKey(
      Schema_Array(Domain).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    DomainsRequireAdminConsent: Schema_optionalKey(
      Schema_Array(Domain).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "StorageConnector" }),
);

export type StorageConnector = typeof StorageConnector.Type;

export const UserSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Action,
    Permission: Permission,
    MaximumLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "UserSetting" }),
);

export type UserSetting = typeof UserSetting.Type;

export const ApplicationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
    SettingsGroup: Schema_optionalKey(SettingsGroup),
  }).annotate({ identifier: "ApplicationSettings" }),
);

export type ApplicationSettings = typeof ApplicationSettings.Type;

export const ApplicationSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_optionalKey(Schema_Boolean),
      SettingsGroup: Schema_optionalKey(SettingsGroup),
      S3BucketName: Schema_optionalKey(String1),
    }).annotate({ identifier: "ApplicationSettingsResponse" }),
);

export type ApplicationSettingsResponse =
  typeof ApplicationSettingsResponse.Type;

export const StreamingExperienceSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PreferredProtocol: Schema_optionalKey(PreferredProtocol),
    }).annotate({ identifier: "StreamingExperienceSettings" }),
);

export type StreamingExperienceSettings =
  typeof StreamingExperienceSettings.Type;

export const ThemeFooterLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisplayName: Schema_optionalKey(ThemeFooterLinkDisplayName),
    FooterLinkURL: Schema_optionalKey(ThemeFooterLinkURL),
  }).annotate({ identifier: "ThemeFooterLink" }),
);

export type ThemeFooterLink = typeof ThemeFooterLink.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: FilterName,
    Values: Schema_Array(FilterValue),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const ResourceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(FleetErrorCode),
    ErrorMessage: Schema_optionalKey(String1),
    ErrorTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ResourceError" }),
);

export type ResourceError = typeof ResourceError.Type;

export const FleetError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(FleetErrorCode),
    ErrorMessage: Schema_optionalKey(String1),
  }).annotate({ identifier: "FleetError" }),
);

export type FleetError = typeof FleetError.Type;

export const AppBlockBuilderStateChangeReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Code: Schema_optionalKey(AppBlockBuilderStateChangeReasonCode),
      Message: Schema_optionalKey(String1),
    }).annotate({ identifier: "AppBlockBuilderStateChangeReason" }),
  );

export type AppBlockBuilderStateChangeReason =
  typeof AppBlockBuilderStateChangeReason.Type;

export const ImageBuilderStateChangeReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Code: Schema_optionalKey(ImageBuilderStateChangeReasonCode),
      Message: Schema_optionalKey(String1),
    }).annotate({ identifier: "ImageBuilderStateChangeReason" }),
);

export type ImageBuilderStateChangeReason =
  typeof ImageBuilderStateChangeReason.Type;

export const ImageStateChangeReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(ImageStateChangeReasonCode),
    Message: Schema_optionalKey(String1),
  }).annotate({ identifier: "ImageStateChangeReason" }),
);

export type ImageStateChangeReason = typeof ImageStateChangeReason.Type;

export const ImageSoftwareMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nvidiaGridDriverVersion: Schema_optionalKey(NvidiaGridDriverVersion),
  }).annotate({ identifier: "ImageSoftwareMetadata" }),
);

export type ImageSoftwareMetadata = typeof ImageSoftwareMetadata.Type;

export const UrlRedirectionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
    AllowedUrls: Schema_optionalKey(
      Schema_Array(UrlPattern).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    DeniedUrls: Schema_optionalKey(
      Schema_Array(UrlPattern).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "UrlRedirectionConfig" }),
);

export type UrlRedirectionConfig = typeof UrlRedirectionConfig.Type;

export const AgentAccessSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AgentAction: AgentAction,
    Permission: Permission,
  }).annotate({ identifier: "AgentAccessSetting" }),
);

export type AgentAccessSetting = typeof AgentAccessSetting.Type;

export const StackError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(StackErrorCode),
    ErrorMessage: Schema_optionalKey(String1),
  }).annotate({ identifier: "StackError" }),
);

export type StackError = typeof StackError.Type;

export const LastReportGenerationExecutionError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ErrorCode: Schema_optionalKey(UsageReportExecutionErrorCode),
      ErrorMessage: Schema_optionalKey(String1),
    }).annotate({ identifier: "LastReportGenerationExecutionError" }),
  );

export type LastReportGenerationExecutionError =
  typeof LastReportGenerationExecutionError.Type;

export const AssociateAppBlockBuilderAppBlockResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppBlockBuilderAppBlockAssociation: Schema_optionalKey(
        AppBlockBuilderAppBlockAssociation,
      ),
    }),
  );

export type AssociateAppBlockBuilderAppBlockResult =
  typeof AssociateAppBlockBuilderAppBlockResult.Type;

export const DescribeAppBlockBuilderAppBlockAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppBlockBuilderAppBlockAssociations: Schema_optionalKey(
        Schema_Array(AppBlockBuilderAppBlockAssociation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type DescribeAppBlockBuilderAppBlockAssociationsResult =
  typeof DescribeAppBlockBuilderAppBlockAssociationsResult.Type;

export const AssociateApplicationFleetResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationFleetAssociation: Schema_optionalKey(
        ApplicationFleetAssociation,
      ),
    }),
);

export type AssociateApplicationFleetResult =
  typeof AssociateApplicationFleetResult.Type;

export const DescribeApplicationFleetAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationFleetAssociations: Schema_optionalKey(
        Schema_Array(ApplicationFleetAssociation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type DescribeApplicationFleetAssociationsResult =
  typeof DescribeApplicationFleetAssociationsResult.Type;

export const CreateEntitlementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    StackName: Name,
    Description: Schema_optionalKey(Description),
    AppVisibility: AppVisibility,
    Attributes: Schema_Array(EntitlementAttribute).check(Schema_isMinLength(1)),
  }),
);

export type CreateEntitlementRequest = typeof CreateEntitlementRequest.Type;

export const UpdateEntitlementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    StackName: Name,
    Description: Schema_optionalKey(Description),
    AppVisibility: Schema_optionalKey(AppVisibility),
    Attributes: Schema_optionalKey(
      Schema_Array(EntitlementAttribute).check(Schema_isMinLength(1)),
    ),
  }),
);

export type UpdateEntitlementRequest = typeof UpdateEntitlementRequest.Type;

export const Entitlement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    StackName: Name,
    Description: Schema_optionalKey(Description),
    AppVisibility: AppVisibility,
    Attributes: Schema_Array(EntitlementAttribute).check(Schema_isMinLength(1)),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Entitlement" }),
);

export type Entitlement = typeof Entitlement.Type;

export const ListEntitledApplicationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntitledApplications: Schema_optionalKey(
        Schema_Array(EntitledApplication),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type ListEntitledApplicationsResult =
  typeof ListEntitledApplicationsResult.Type;

export const SoftwareAssociations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SoftwareName: Schema_optionalKey(String1),
    Status: Schema_optionalKey(SoftwareDeploymentStatus),
    DeploymentError: Schema_optionalKey(Schema_Array(ErrorDetails)),
  }).annotate({ identifier: "SoftwareAssociations" }),
);

export type SoftwareAssociations = typeof SoftwareAssociations.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: String1,
    UserId: UserId,
    StackName: String1,
    FleetName: String1,
    State: SessionState,
    ConnectionState: Schema_optionalKey(SessionConnectionState),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxExpirationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuthenticationType: Schema_optionalKey(AuthenticationType),
    NetworkAccessConfiguration: Schema_optionalKey(NetworkAccessConfiguration),
    InstanceId: Schema_optionalKey(String1),
    InstanceDrainStatus: Schema_optionalKey(InstanceDrainStatus),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const BatchAssociateUserStackRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UserStackAssociations: Schema_Array(UserStackAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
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
    Schema_Struct({
      UserStackAssociations: Schema_optionalKey(
        Schema_Array(UserStackAssociation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type DescribeUserStackAssociationsResult =
  typeof DescribeUserStackAssociationsResult.Type;

export const UserStackAssociationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserStackAssociation: Schema_optionalKey(UserStackAssociation),
    ErrorCode: Schema_optionalKey(UserStackAssociationErrorCode),
    ErrorMessage: Schema_optionalKey(String1),
  }).annotate({ identifier: "UserStackAssociationError" }),
);

export type UserStackAssociationError = typeof UserStackAssociationError.Type;

export const DescribeUsersResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Users: Schema_optionalKey(Schema_Array(User)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeUsersResult = typeof DescribeUsersResult.Type;

export const DescribeAppLicenseUsageResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppLicenseUsages: Schema_optionalKey(
        Schema_Array(AdminAppLicenseUsageRecord),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type DescribeAppLicenseUsageResult =
  typeof DescribeAppLicenseUsageResult.Type;

export const DescribeImagePermissionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(Name),
      SharedImagePermissionsList: Schema_optionalKey(
        Schema_Array(SharedImagePermissions),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type DescribeImagePermissionsResult =
  typeof DescribeImagePermissionsResult.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    DisplayName: Schema_optionalKey(DisplayName),
    Description: Schema_optionalKey(Description),
    IconS3Location: Schema_optionalKey(S3Location),
    LaunchPath: Schema_optionalKey(String1),
    WorkingDirectory: Schema_optionalKey(String1),
    LaunchParameters: Schema_optionalKey(String1),
    AppBlockArn: Schema_optionalKey(Arn),
    AttributesToDelete: Schema_optionalKey(
      Schema_Array(ApplicationAttribute).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const UpdateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageName: Schema_optionalKey(String1),
    ImageArn: Schema_optionalKey(Arn),
    Name: Schema_optionalKey(Name),
    InstanceType: Schema_optionalKey(String1),
    ComputeCapacity: Schema_optionalKey(ComputeCapacity),
    VpcConfig: Schema_optionalKey(VpcConfig),
    MaxUserDurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DisconnectTimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DeleteVpcConfig: Schema_optionalKey(Schema_Boolean),
    Description: Schema_optionalKey(Description),
    DisplayName: Schema_optionalKey(DisplayName),
    EnableDefaultInternetAccess: Schema_optionalKey(Schema_Boolean),
    DomainJoinInfo: Schema_optionalKey(DomainJoinInfo),
    IdleDisconnectTimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    AttributesToDelete: Schema_optionalKey(Schema_Array(FleetAttribute)),
    IamRoleArn: Schema_optionalKey(Arn),
    StreamView: Schema_optionalKey(StreamView),
    Platform: Schema_optionalKey(PlatformType),
    MaxConcurrentSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    UsbDeviceFilterStrings: Schema_optionalKey(
      Schema_Array(UsbDeviceFilterString),
    ),
    SessionScriptS3Location: Schema_optionalKey(S3Location),
    MaxSessionsPerInstance: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RootVolumeConfig: Schema_optionalKey(VolumeConfig),
    DisableIMDSV1: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateFleetRequest = typeof UpdateFleetRequest.Type;

export const ScriptDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScriptS3Location: S3Location,
    ExecutablePath: String1,
    ExecutableParameters: Schema_optionalKey(String1),
    TimeoutInSeconds: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
  }).annotate({ identifier: "ScriptDetails" }),
);

export type ScriptDetails = typeof ScriptDetails.Type;

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(String1),
    DisplayName: Schema_optionalKey(String1),
    IconURL: Schema_optionalKey(String1),
    LaunchPath: Schema_optionalKey(String1),
    LaunchParameters: Schema_optionalKey(String1),
    Enabled: Schema_optionalKey(Schema_Boolean),
    Metadata: Schema_optionalKey(Metadata),
    WorkingDirectory: Schema_optionalKey(String1),
    Description: Schema_optionalKey(String1),
    Arn: Schema_optionalKey(Arn),
    AppBlockArn: Schema_optionalKey(Arn),
    IconS3Location: Schema_optionalKey(S3Location),
    Platforms: Schema_optionalKey(
      Schema_Array(PlatformType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(4),
      ),
    ),
    InstanceFamilies: Schema_optionalKey(Schema_Array(String1)),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Application" }),
);

export type Application = typeof Application.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    DisplayName: Schema_optionalKey(DisplayName),
    Description: Schema_optionalKey(Description),
    IconS3Location: S3Location,
    LaunchPath: String1,
    WorkingDirectory: Schema_optionalKey(String1),
    LaunchParameters: Schema_optionalKey(String1),
    Platforms: Schema_Array(PlatformType).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(4),
    ),
    InstanceFamilies: Schema_Array(String1),
    AppBlockArn: Arn,
    Tags: Schema_optionalKey(Tags),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const CreateExportImageTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ImageName: Name,
      AmiName: AmiName,
      IamRoleArn: Arn,
      TagSpecifications: Schema_optionalKey(Tags),
      AmiDescription: Schema_optionalKey(Description),
    }),
);

export type CreateExportImageTaskRequest =
  typeof CreateExportImageTaskRequest.Type;

export const CreateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    ImageName: Schema_optionalKey(Name),
    ImageArn: Schema_optionalKey(Arn),
    InstanceType: String1,
    FleetType: Schema_optionalKey(FleetType),
    ComputeCapacity: Schema_optionalKey(ComputeCapacity),
    VpcConfig: Schema_optionalKey(VpcConfig),
    MaxUserDurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DisconnectTimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Description: Schema_optionalKey(Description),
    DisplayName: Schema_optionalKey(DisplayName),
    EnableDefaultInternetAccess: Schema_optionalKey(Schema_Boolean),
    DomainJoinInfo: Schema_optionalKey(DomainJoinInfo),
    Tags: Schema_optionalKey(Tags),
    IdleDisconnectTimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    IamRoleArn: Schema_optionalKey(Arn),
    StreamView: Schema_optionalKey(StreamView),
    Platform: Schema_optionalKey(PlatformType),
    MaxConcurrentSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    UsbDeviceFilterStrings: Schema_optionalKey(
      Schema_Array(UsbDeviceFilterString),
    ),
    SessionScriptS3Location: Schema_optionalKey(S3Location),
    MaxSessionsPerInstance: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RootVolumeConfig: Schema_optionalKey(VolumeConfig),
    DisableIMDSV1: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateFleetRequest = typeof CreateFleetRequest.Type;

export const CreateUpdatedImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    existingImageName: Name,
    newImageName: Name,
    newImageDescription: Schema_optionalKey(Description),
    newImageDisplayName: Schema_optionalKey(DisplayName),
    newImageTags: Schema_optionalKey(Tags),
    dryRun: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateUpdatedImageRequest = typeof CreateUpdatedImageRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(Tags),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ExportImageTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskId: UUID,
    ImageArn: Arn,
    AmiName: AmiName,
    CreatedDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    AmiDescription: Schema_optionalKey(Description),
    State: Schema_optionalKey(ExportImageTaskState),
    AmiId: Schema_optionalKey(PhotonAmiId),
    TagSpecifications: Schema_optionalKey(Tags),
    ErrorDetails: Schema_optionalKey(Schema_Array(ErrorDetails)),
  }).annotate({ identifier: "ExportImageTask" }),
);

export type ExportImageTask = typeof ExportImageTask.Type;

export const CreateAppBlockBuilderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Name,
      Description: Schema_optionalKey(Description),
      DisplayName: Schema_optionalKey(DisplayName),
      Tags: Schema_optionalKey(Tags),
      Platform: AppBlockBuilderPlatformType,
      InstanceType: String1,
      VpcConfig: VpcConfig,
      EnableDefaultInternetAccess: Schema_optionalKey(Schema_Boolean),
      IamRoleArn: Schema_optionalKey(Arn),
      AccessEndpoints: Schema_optionalKey(
        Schema_Array(AccessEndpoint).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
        ),
      ),
      DisableIMDSV1: Schema_optionalKey(Schema_Boolean),
    }),
);

export type CreateAppBlockBuilderRequest =
  typeof CreateAppBlockBuilderRequest.Type;

export const CreateImageBuilderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    ImageName: Schema_optionalKey(String1),
    ImageArn: Schema_optionalKey(Arn),
    InstanceType: String1,
    Description: Schema_optionalKey(Description),
    DisplayName: Schema_optionalKey(DisplayName),
    VpcConfig: Schema_optionalKey(VpcConfig),
    IamRoleArn: Schema_optionalKey(Arn),
    EnableDefaultInternetAccess: Schema_optionalKey(Schema_Boolean),
    DomainJoinInfo: Schema_optionalKey(DomainJoinInfo),
    AppstreamAgentVersion: Schema_optionalKey(AppstreamAgentVersion),
    Tags: Schema_optionalKey(Tags),
    AccessEndpoints: Schema_optionalKey(
      Schema_Array(AccessEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    RootVolumeConfig: Schema_optionalKey(VolumeConfig),
    SoftwaresToInstall: Schema_optionalKey(Schema_Array(String1)),
    SoftwaresToUninstall: Schema_optionalKey(Schema_Array(String1)),
    DisableIMDSV1: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateImageBuilderRequest = typeof CreateImageBuilderRequest.Type;

export const UpdateAppBlockBuilderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Name,
      Description: Schema_optionalKey(Description),
      DisplayName: Schema_optionalKey(DisplayName),
      Platform: Schema_optionalKey(PlatformType),
      InstanceType: Schema_optionalKey(String1),
      VpcConfig: Schema_optionalKey(VpcConfig),
      EnableDefaultInternetAccess: Schema_optionalKey(Schema_Boolean),
      IamRoleArn: Schema_optionalKey(Arn),
      AccessEndpoints: Schema_optionalKey(
        Schema_Array(AccessEndpoint).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
        ),
      ),
      AttributesToDelete: Schema_optionalKey(
        Schema_Array(AppBlockBuilderAttribute),
      ),
      DisableIMDSV1: Schema_optionalKey(Schema_Boolean),
    }),
);

export type UpdateAppBlockBuilderRequest =
  typeof UpdateAppBlockBuilderRequest.Type;

export const CreateDirectoryConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryName: Schema_String,
      OrganizationalUnitDistinguishedNames: Schema_Array(
        OrganizationalUnitDistinguishedName,
      ),
      ServiceAccountCredentials: Schema_optionalKey(ServiceAccountCredentials),
      CertificateBasedAuthProperties: Schema_optionalKey(
        CertificateBasedAuthProperties,
      ),
    }),
);

export type CreateDirectoryConfigRequest =
  typeof CreateDirectoryConfigRequest.Type;

export const UpdateDirectoryConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryName: Schema_String,
      OrganizationalUnitDistinguishedNames: Schema_optionalKey(
        Schema_Array(OrganizationalUnitDistinguishedName),
      ),
      ServiceAccountCredentials: Schema_optionalKey(ServiceAccountCredentials),
      CertificateBasedAuthProperties: Schema_optionalKey(
        CertificateBasedAuthProperties,
      ),
    }),
);

export type UpdateDirectoryConfigRequest =
  typeof UpdateDirectoryConfigRequest.Type;

export const DirectoryConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryName: Schema_String,
    OrganizationalUnitDistinguishedNames: Schema_optionalKey(
      Schema_Array(OrganizationalUnitDistinguishedName),
    ),
    ServiceAccountCredentials: Schema_optionalKey(ServiceAccountCredentials),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CertificateBasedAuthProperties: Schema_optionalKey(
      CertificateBasedAuthProperties,
    ),
  }).annotate({ identifier: "DirectoryConfig" }),
);

export type DirectoryConfig = typeof DirectoryConfig.Type;

export const CreateImportedImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    SourceAmiId: Schema_optionalKey(PhotonAmiId),
    WorkspaceImageId: Schema_optionalKey(WorkspaceImageId),
    IamRoleArn: Schema_optionalKey(Arn),
    Description: Schema_optionalKey(ImageImportDescription),
    DisplayName: Schema_optionalKey(ImageImportDisplayName),
    Tags: Schema_optionalKey(Tags),
    RuntimeValidationConfig: Schema_optionalKey(RuntimeValidationConfig),
    AgentSoftwareVersion: Schema_optionalKey(AgentSoftwareVersion),
    AppCatalogConfig: Schema_optionalKey(
      Schema_Array(ApplicationConfig).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    DryRun: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateImportedImageRequest = typeof CreateImportedImageRequest.Type;

export const CreateThemeForStackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StackName: Name,
    FooterLinks: Schema_optionalKey(Schema_Array(ThemeFooterLink)),
    TitleText: ThemeTitleText,
    ThemeStyling: ThemeStyling,
    OrganizationLogoS3Location: S3Location,
    FaviconS3Location: S3Location,
  }),
);

export type CreateThemeForStackRequest = typeof CreateThemeForStackRequest.Type;

export const UpdateThemeForStackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StackName: Name,
    FooterLinks: Schema_optionalKey(Schema_Array(ThemeFooterLink)),
    TitleText: Schema_optionalKey(ThemeTitleText),
    ThemeStyling: Schema_optionalKey(ThemeStyling),
    OrganizationLogoS3Location: Schema_optionalKey(S3Location),
    FaviconS3Location: Schema_optionalKey(S3Location),
    State: Schema_optionalKey(ThemeState),
    AttributesToDelete: Schema_optionalKey(Schema_Array(ThemeAttribute)),
  }),
);

export type UpdateThemeForStackRequest = typeof UpdateThemeForStackRequest.Type;

export const Theme = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StackName: Schema_optionalKey(Name),
    State: Schema_optionalKey(ThemeState),
    ThemeTitleText: Schema_optionalKey(ThemeTitleText),
    ThemeStyling: Schema_optionalKey(ThemeStyling),
    ThemeFooterLinks: Schema_optionalKey(Schema_Array(ThemeFooterLink)),
    ThemeOrganizationLogoURL: Schema_optionalKey(String1),
    ThemeFaviconURL: Schema_optionalKey(String1),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Theme" }),
);

export type Theme = typeof Theme.Type;

export const ListExportImageTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type ListExportImageTasksRequest =
  typeof ListExportImageTasksRequest.Type;

export const Fleet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    Name: String1,
    DisplayName: Schema_optionalKey(String1),
    Description: Schema_optionalKey(String1),
    ImageName: Schema_optionalKey(String1),
    ImageArn: Schema_optionalKey(Arn),
    InstanceType: String1,
    FleetType: Schema_optionalKey(FleetType),
    ComputeCapacityStatus: ComputeCapacityStatus,
    MaxUserDurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DisconnectTimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    State: FleetState,
    VpcConfig: Schema_optionalKey(VpcConfig),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FleetErrors: Schema_optionalKey(Schema_Array(FleetError)),
    EnableDefaultInternetAccess: Schema_optionalKey(Schema_Boolean),
    DomainJoinInfo: Schema_optionalKey(DomainJoinInfo),
    IdleDisconnectTimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    IamRoleArn: Schema_optionalKey(Arn),
    StreamView: Schema_optionalKey(StreamView),
    Platform: Schema_optionalKey(PlatformType),
    MaxConcurrentSessions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    UsbDeviceFilterStrings: Schema_optionalKey(
      Schema_Array(UsbDeviceFilterString),
    ),
    SessionScriptS3Location: Schema_optionalKey(S3Location),
    MaxSessionsPerInstance: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RootVolumeConfig: Schema_optionalKey(VolumeConfig),
    DisableIMDSV1: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Fleet" }),
);

export type Fleet = typeof Fleet.Type;

export const AppBlockBuilder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    Name: String1,
    DisplayName: Schema_optionalKey(String1),
    Description: Schema_optionalKey(String1),
    Platform: AppBlockBuilderPlatformType,
    InstanceType: String1,
    EnableDefaultInternetAccess: Schema_optionalKey(Schema_Boolean),
    IamRoleArn: Schema_optionalKey(Arn),
    VpcConfig: VpcConfig,
    State: AppBlockBuilderState,
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AppBlockBuilderErrors: Schema_optionalKey(Schema_Array(ResourceError)),
    StateChangeReason: Schema_optionalKey(AppBlockBuilderStateChangeReason),
    AccessEndpoints: Schema_optionalKey(
      Schema_Array(AccessEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    DisableIMDSV1: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AppBlockBuilder" }),
);

export type AppBlockBuilder = typeof AppBlockBuilder.Type;

export const ImageBuilder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: String1,
    Arn: Schema_optionalKey(Arn),
    ImageArn: Schema_optionalKey(Arn),
    Description: Schema_optionalKey(String1),
    DisplayName: Schema_optionalKey(String1),
    VpcConfig: Schema_optionalKey(VpcConfig),
    InstanceType: Schema_optionalKey(String1),
    Platform: Schema_optionalKey(PlatformType),
    IamRoleArn: Schema_optionalKey(Arn),
    State: Schema_optionalKey(ImageBuilderState),
    StateChangeReason: Schema_optionalKey(ImageBuilderStateChangeReason),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EnableDefaultInternetAccess: Schema_optionalKey(Schema_Boolean),
    DomainJoinInfo: Schema_optionalKey(DomainJoinInfo),
    NetworkAccessConfiguration: Schema_optionalKey(NetworkAccessConfiguration),
    ImageBuilderErrors: Schema_optionalKey(Schema_Array(ResourceError)),
    AppstreamAgentVersion: Schema_optionalKey(AppstreamAgentVersion),
    AccessEndpoints: Schema_optionalKey(
      Schema_Array(AccessEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    RootVolumeConfig: Schema_optionalKey(VolumeConfig),
    LatestAppstreamAgentVersion: Schema_optionalKey(
      LatestAppstreamAgentVersion,
    ),
    DisableIMDSV1: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ImageBuilder" }),
);

export type ImageBuilder = typeof ImageBuilder.Type;

export const ContentRedirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostToClient: Schema_optionalKey(UrlRedirectionConfig),
  }).annotate({ identifier: "ContentRedirection" }),
);

export type ContentRedirection = typeof ContentRedirection.Type;

export const AgentAccessConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Settings: Schema_Array(AgentAccessSetting).check(Schema_isMinLength(1)),
    S3BucketArn: Schema_optionalKey(S3BucketArn),
    ScreenshotsUploadEnabled: Schema_optionalKey(Schema_Boolean),
    ScreenResolution: ScreenResolution,
    ScreenImageFormat: ScreenImageFormat,
    UserControlMode: Schema_optionalKey(UserControlMode),
  }).annotate({ identifier: "AgentAccessConfig" }),
);

export type AgentAccessConfig = typeof AgentAccessConfig.Type;

export const AgentAccessConfigForUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Settings: Schema_optionalKey(
      Schema_Array(AgentAccessSetting).check(Schema_isMinLength(1)),
    ),
    S3BucketArn: Schema_optionalKey(S3BucketArn),
    ScreenshotsUploadEnabled: Schema_optionalKey(Schema_Boolean),
    ScreenResolution: Schema_optionalKey(ScreenResolution),
    ScreenImageFormat: Schema_optionalKey(ScreenImageFormat),
    UserControlMode: Schema_optionalKey(UserControlMode),
  }).annotate({ identifier: "AgentAccessConfigForUpdate" }),
);

export type AgentAccessConfigForUpdate = typeof AgentAccessConfigForUpdate.Type;

export const UsageReportSubscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3BucketName: Schema_optionalKey(String1),
    Schedule: Schema_optionalKey(UsageReportSchedule),
    LastGeneratedReportDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubscriptionErrors: Schema_optionalKey(
      Schema_Array(LastReportGenerationExecutionError),
    ),
  }).annotate({ identifier: "UsageReportSubscription" }),
);

export type UsageReportSubscription = typeof UsageReportSubscription.Type;

export const CreateEntitlementResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entitlement: Schema_optionalKey(Entitlement),
  }),
);

export type CreateEntitlementResult = typeof CreateEntitlementResult.Type;

export const DescribeEntitlementsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entitlements: Schema_optionalKey(Schema_Array(Entitlement)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeEntitlementsResult = typeof DescribeEntitlementsResult.Type;

export const UpdateEntitlementResult = CreateEntitlementResult;

export type UpdateEntitlementResult = typeof UpdateEntitlementResult.Type;

export const DescribeSoftwareAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssociatedResource: Schema_optionalKey(Arn),
      SoftwareAssociations: Schema_optionalKey(
        Schema_Array(SoftwareAssociations),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type DescribeSoftwareAssociationsResult =
  typeof DescribeSoftwareAssociationsResult.Type;

export const DescribeSessionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sessions: Schema_optionalKey(Schema_Array(Session)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeSessionsResult = typeof DescribeSessionsResult.Type;

export const BatchAssociateUserStackResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      errors: Schema_optionalKey(Schema_Array(UserStackAssociationError)),
    }),
);

export type BatchAssociateUserStackResult =
  typeof BatchAssociateUserStackResult.Type;

export const BatchDisassociateUserStackResult = BatchAssociateUserStackResult;

export type BatchDisassociateUserStackResult =
  typeof BatchDisassociateUserStackResult.Type;

export const CreateAppBlockRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    Description: Schema_optionalKey(Description),
    DisplayName: Schema_optionalKey(DisplayName),
    SourceS3Location: S3Location,
    SetupScriptDetails: Schema_optionalKey(ScriptDetails),
    Tags: Schema_optionalKey(Tags),
    PostSetupScriptDetails: Schema_optionalKey(ScriptDetails),
    PackagingType: Schema_optionalKey(PackagingType),
  }),
);

export type CreateAppBlockRequest = typeof CreateAppBlockRequest.Type;

export const AppBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: String1,
    Arn: Arn,
    Description: Schema_optionalKey(String1),
    DisplayName: Schema_optionalKey(String1),
    SourceS3Location: Schema_optionalKey(S3Location),
    SetupScriptDetails: Schema_optionalKey(ScriptDetails),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PostSetupScriptDetails: Schema_optionalKey(ScriptDetails),
    PackagingType: Schema_optionalKey(PackagingType),
    State: Schema_optionalKey(AppBlockState),
    AppBlockErrors: Schema_optionalKey(Schema_Array(ErrorDetails)),
  }).annotate({ identifier: "AppBlock" }),
);

export type AppBlock = typeof AppBlock.Type;

export const CreateApplicationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Application: Schema_optionalKey(Application),
  }),
);

export type CreateApplicationResult = typeof CreateApplicationResult.Type;

export const DescribeApplicationsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Applications: Schema_optionalKey(Schema_Array(Application)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeApplicationsResult = typeof DescribeApplicationsResult.Type;

export const UpdateApplicationResult = CreateApplicationResult;

export type UpdateApplicationResult = typeof UpdateApplicationResult.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: String1,
    Arn: Schema_optionalKey(Arn),
    BaseImageArn: Schema_optionalKey(Arn),
    DisplayName: Schema_optionalKey(String1),
    State: Schema_optionalKey(ImageState),
    Visibility: Schema_optionalKey(VisibilityType),
    ImageBuilderSupported: Schema_optionalKey(Schema_Boolean),
    ImageBuilderName: Schema_optionalKey(String1),
    Platform: Schema_optionalKey(PlatformType),
    Description: Schema_optionalKey(String1),
    StateChangeReason: Schema_optionalKey(ImageStateChangeReason),
    Applications: Schema_optionalKey(Schema_Array(Application)),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PublicBaseImageReleasedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AppstreamAgentVersion: Schema_optionalKey(AppstreamAgentVersion),
    ImagePermissions: Schema_optionalKey(ImagePermissions),
    ImageErrors: Schema_optionalKey(Schema_Array(ResourceError)),
    LatestAppstreamAgentVersion: Schema_optionalKey(
      LatestAppstreamAgentVersion,
    ),
    SupportedInstanceFamilies: Schema_optionalKey(Schema_Array(String1)),
    DynamicAppProvidersEnabled: Schema_optionalKey(DynamicAppProvidersEnabled),
    ImageSharedWithOthers: Schema_optionalKey(ImageSharedWithOthers),
    ManagedSoftwareIncluded: Schema_optionalKey(Schema_Boolean),
    ImageType: Schema_optionalKey(ImageType),
    ImageSoftwareMetadata: Schema_optionalKey(ImageSoftwareMetadata),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const CreateExportImageTaskResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExportImageTask: Schema_optionalKey(ExportImageTask),
    }),
);

export type CreateExportImageTaskResult =
  typeof CreateExportImageTaskResult.Type;

export const GetExportImageTaskResult = CreateExportImageTaskResult;

export type GetExportImageTaskResult = typeof GetExportImageTaskResult.Type;

export const ListExportImageTasksResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportImageTasks: Schema_optionalKey(Schema_Array(ExportImageTask)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListExportImageTasksResult = typeof ListExportImageTasksResult.Type;

export const CreateDirectoryConfigResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryConfig: Schema_optionalKey(DirectoryConfig),
    }),
);

export type CreateDirectoryConfigResult =
  typeof CreateDirectoryConfigResult.Type;

export const DescribeDirectoryConfigsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryConfigs: Schema_optionalKey(Schema_Array(DirectoryConfig)),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type DescribeDirectoryConfigsResult =
  typeof DescribeDirectoryConfigsResult.Type;

export const UpdateDirectoryConfigResult = CreateDirectoryConfigResult;

export type UpdateDirectoryConfigResult =
  typeof UpdateDirectoryConfigResult.Type;

export const CreateThemeForStackResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Theme: Schema_optionalKey(Theme),
  }),
);

export type CreateThemeForStackResult = typeof CreateThemeForStackResult.Type;

export const DescribeThemeForStackResult = CreateThemeForStackResult;

export type DescribeThemeForStackResult =
  typeof DescribeThemeForStackResult.Type;

export const UpdateThemeForStackResult = CreateThemeForStackResult;

export type UpdateThemeForStackResult = typeof UpdateThemeForStackResult.Type;

export const CreateFleetResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Fleet: Schema_optionalKey(Fleet),
  }),
);

export type CreateFleetResult = typeof CreateFleetResult.Type;

export const DescribeFleetsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Fleets: Schema_optionalKey(Schema_Array(Fleet)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeFleetsResult = typeof DescribeFleetsResult.Type;

export const UpdateFleetResult = CreateFleetResult;

export type UpdateFleetResult = typeof UpdateFleetResult.Type;

export const CreateAppBlockBuilderResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppBlockBuilder: Schema_optionalKey(AppBlockBuilder),
    }),
);

export type CreateAppBlockBuilderResult =
  typeof CreateAppBlockBuilderResult.Type;

export const DescribeAppBlockBuildersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppBlockBuilders: Schema_optionalKey(Schema_Array(AppBlockBuilder)),
      NextToken: Schema_optionalKey(String1),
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

export const CreateImageBuilderResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageBuilder: Schema_optionalKey(ImageBuilder),
  }),
);

export type CreateImageBuilderResult = typeof CreateImageBuilderResult.Type;

export const DeleteImageBuilderResult = CreateImageBuilderResult;

export type DeleteImageBuilderResult = typeof DeleteImageBuilderResult.Type;

export const DescribeImageBuildersResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ImageBuilders: Schema_optionalKey(Schema_Array(ImageBuilder)),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type DescribeImageBuildersResult =
  typeof DescribeImageBuildersResult.Type;

export const StartImageBuilderResult = CreateImageBuilderResult;

export type StartImageBuilderResult = typeof StartImageBuilderResult.Type;

export const StopImageBuilderResult = CreateImageBuilderResult;

export type StopImageBuilderResult = typeof StopImageBuilderResult.Type;

export const CreateStackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    Description: Schema_optionalKey(Description),
    DisplayName: Schema_optionalKey(DisplayName),
    StorageConnectors: Schema_optionalKey(Schema_Array(StorageConnector)),
    RedirectURL: Schema_optionalKey(RedirectURL),
    FeedbackURL: Schema_optionalKey(FeedbackURL),
    UserSettings: Schema_optionalKey(
      Schema_Array(UserSetting).check(Schema_isMinLength(1)),
    ),
    ApplicationSettings: Schema_optionalKey(ApplicationSettings),
    Tags: Schema_optionalKey(Tags),
    AccessEndpoints: Schema_optionalKey(
      Schema_Array(AccessEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    EmbedHostDomains: Schema_optionalKey(
      Schema_Array(EmbedHostDomain).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    StreamingExperienceSettings: Schema_optionalKey(
      StreamingExperienceSettings,
    ),
    ContentRedirection: Schema_optionalKey(ContentRedirection),
    AgentAccessConfig: Schema_optionalKey(AgentAccessConfig),
    StorageConnectorAuthentication: Schema_optionalKey(
      StorageConnectorAuthentication,
    ),
  }),
);

export type CreateStackRequest = typeof CreateStackRequest.Type;

export const Stack = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Arn),
    Name: String1,
    Description: Schema_optionalKey(String1),
    DisplayName: Schema_optionalKey(String1),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StorageConnectors: Schema_optionalKey(Schema_Array(StorageConnector)),
    RedirectURL: Schema_optionalKey(RedirectURL),
    FeedbackURL: Schema_optionalKey(FeedbackURL),
    StackErrors: Schema_optionalKey(Schema_Array(StackError)),
    UserSettings: Schema_optionalKey(
      Schema_Array(UserSetting).check(Schema_isMinLength(1)),
    ),
    ApplicationSettings: Schema_optionalKey(ApplicationSettingsResponse),
    AccessEndpoints: Schema_optionalKey(
      Schema_Array(AccessEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    EmbedHostDomains: Schema_optionalKey(
      Schema_Array(EmbedHostDomain).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    StreamingExperienceSettings: Schema_optionalKey(
      StreamingExperienceSettings,
    ),
    ContentRedirection: Schema_optionalKey(ContentRedirection),
    AgentAccessConfig: Schema_optionalKey(AgentAccessConfig),
    StorageConnectorAuthentication: Schema_optionalKey(
      StorageConnectorAuthentication,
    ),
  }).annotate({ identifier: "Stack" }),
);

export type Stack = typeof Stack.Type;

export const UpdateStackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisplayName: Schema_optionalKey(DisplayName),
    Description: Schema_optionalKey(Description),
    Name: String1,
    StorageConnectors: Schema_optionalKey(Schema_Array(StorageConnector)),
    DeleteStorageConnectors: Schema_optionalKey(Schema_Boolean),
    RedirectURL: Schema_optionalKey(RedirectURL),
    FeedbackURL: Schema_optionalKey(FeedbackURL),
    AttributesToDelete: Schema_optionalKey(Schema_Array(StackAttribute)),
    UserSettings: Schema_optionalKey(
      Schema_Array(UserSetting).check(Schema_isMinLength(1)),
    ),
    ApplicationSettings: Schema_optionalKey(ApplicationSettings),
    AccessEndpoints: Schema_optionalKey(
      Schema_Array(AccessEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    EmbedHostDomains: Schema_optionalKey(
      Schema_Array(EmbedHostDomain).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    StreamingExperienceSettings: Schema_optionalKey(
      StreamingExperienceSettings,
    ),
    ContentRedirection: Schema_optionalKey(ContentRedirection),
    AgentAccessConfig: Schema_optionalKey(AgentAccessConfigForUpdate),
    StorageConnectorAuthentication: Schema_optionalKey(
      StorageConnectorAuthentication,
    ),
  }),
);

export type UpdateStackRequest = typeof UpdateStackRequest.Type;

export const DescribeUsageReportSubscriptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UsageReportSubscriptions: Schema_optionalKey(
        Schema_Array(UsageReportSubscription),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type DescribeUsageReportSubscriptionsResult =
  typeof DescribeUsageReportSubscriptionsResult.Type;

export const CreateAppBlockResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppBlock: Schema_optionalKey(AppBlock),
  }),
);

export type CreateAppBlockResult = typeof CreateAppBlockResult.Type;

export const DescribeAppBlocksResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppBlocks: Schema_optionalKey(Schema_Array(AppBlock)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeAppBlocksResult = typeof DescribeAppBlocksResult.Type;

export const CreateImportedImageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Image: Schema_optionalKey(Image),
  }),
);

export type CreateImportedImageResult = typeof CreateImportedImageResult.Type;

export const CreateUpdatedImageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    image: Schema_optionalKey(Image),
    canUpdateImage: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateUpdatedImageResult = typeof CreateUpdatedImageResult.Type;

export const DeleteImageResult = CreateImportedImageResult;

export type DeleteImageResult = typeof DeleteImageResult.Type;

export const DescribeImagesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Images: Schema_optionalKey(Schema_Array(Image)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeImagesResult = typeof DescribeImagesResult.Type;

export const CreateStackResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Stack: Schema_optionalKey(Stack),
  }),
);

export type CreateStackResult = typeof CreateStackResult.Type;

export const DescribeStacksResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Stacks: Schema_optionalKey(Schema_Array(Stack)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type DescribeStacksResult = typeof DescribeStacksResult.Type;

export const UpdateStackResult = CreateStackResult;

export type UpdateStackResult = typeof UpdateStackResult.Type;
