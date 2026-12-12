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
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^m-[0-9a-f]{32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._%+@-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7e]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]+\\.[a-zA-Z-]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[^\\x00-\\x1F\\x7F\\x3C\\x3E\\x5C]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F\\x3C\\x3E\\x5C]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^d-[0-9a-f]{10}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!d-)([\\da-zA-Z]+)([-][\\da-zA-Z]+)*$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kms:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\w\\-.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z0-9-]{2,})?$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^r-[0-9a-f]{32}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iam:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:logs:[a-z\\-0-9]*:[0-9]{12}:log-group:([\\.\\-_/#A-Za-z0-9]+):\\*$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9.-]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9!_.*'()/-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:workmail:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^d-[0-9a-f]{10}$|^[0-9a-f]{8}\\\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\\\b[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\S\\s]*|[a-zA-Z0-9/+=]{1,1024}$", "u"),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\/([0-9]|[12][0-9]|3[0-2])$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\d\\s\\S\\-!?=,.;:'_]+$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^https?:\\/\\/[A-Za-z0-9.-]+(:[0-9]+)?\\/", "u"),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:lambda:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9\\-_\\.]+(:(\\$LATEST|[a-zA-Z0-9\\-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^/\\\\]*$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Fa-f0-9-]+$", "u")),
);

export const DescribeInboundDmarcSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enforced: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type DescribeInboundDmarcSettingsResponse =
  typeof DescribeInboundDmarcSettingsResponse.Type;

export const GetMailboxDetailsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MailboxQuota: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MailboxSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type GetMailboxDetailsResponse = typeof GetMailboxDetailsResponse.Type;

export const OrganizationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(34),
    Schema_isMaxCodePoints(34),
    schemaPattern.annotate({ identifier: "OrganizationId" }),
  ),
);

export type OrganizationId = typeof OrganizationId.Type;

export const EntityIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "EntityIdentifier" }),
  ),
);

export type EntityIdentifier = typeof EntityIdentifier.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof String1.Type;

export const ImpersonationRoleId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ImpersonationRoleId" }),
  ),
);

export type ImpersonationRoleId = typeof ImpersonationRoleId.Type;

export const ImpersonationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "ImpersonationToken" }),
  ),
);

export type ImpersonationToken = typeof ImpersonationToken.Type;

export const IdempotencyClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "IdempotencyClientToken" }),
  ),
);

export type IdempotencyClientToken = typeof IdempotencyClientToken.Type;

export const MailboxExportJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_5.annotate({ identifier: "MailboxExportJobId" }),
  ),
);

export type MailboxExportJobId = typeof MailboxExportJobId.Type;

export const WorkMailIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(256).annotate({ identifier: "WorkMailIdentifier" }),
  ),
);

export type WorkMailIdentifier = typeof WorkMailIdentifier.Type;

export const EmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(254),
    schemaPattern_6.annotate({ identifier: "EmailAddress" }),
  ),
);

export type EmailAddress = typeof EmailAddress.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(255),
    schemaPattern_7.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const GroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "GroupName" }),
  ),
);

export type GroupName = typeof GroupName.Type;

export const IdentityCenterApplicationName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_9.annotate({ identifier: "IdentityCenterApplicationName" }),
    ),
);

export type IdentityCenterApplicationName =
  typeof IdentityCenterApplicationName.Type;

export const InstanceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(1124),
    schemaPattern_10.annotate({ identifier: "InstanceArn" }),
  ),
);

export type InstanceArn = typeof InstanceArn.Type;

export const ApplicationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(1224),
    schemaPattern_11.annotate({ identifier: "ApplicationArn" }),
  ),
);

export type ApplicationArn = typeof ApplicationArn.Type;

export const ImpersonationRoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_12.annotate({ identifier: "ImpersonationRoleName" }),
  ),
);

export type ImpersonationRoleName = typeof ImpersonationRoleName.Type;

export const ImpersonationRoleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FULL_ACCESS"),
    Schema_Literal("READ_ONLY"),
  ]).annotate({ identifier: "ImpersonationRoleType" }),
);

export type ImpersonationRoleType = typeof ImpersonationRoleType.Type;

export const ImpersonationRoleDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_13.annotate({ identifier: "ImpersonationRoleDescription" }),
    ),
);

export type ImpersonationRoleDescription =
  typeof ImpersonationRoleDescription.Type;

export const MobileDeviceAccessRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_14.annotate({ identifier: "MobileDeviceAccessRuleName" }),
  ),
);

export type MobileDeviceAccessRuleName = typeof MobileDeviceAccessRuleName.Type;

export const MobileDeviceAccessRuleDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_14.annotate({
        identifier: "MobileDeviceAccessRuleDescription",
      }),
    ),
  );

export type MobileDeviceAccessRuleDescription =
  typeof MobileDeviceAccessRuleDescription.Type;

export const MobileDeviceAccessRuleEffect = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("ALLOW"), Schema_Literal("DENY")]).annotate({
      identifier: "MobileDeviceAccessRuleEffect",
    }),
);

export type MobileDeviceAccessRuleEffect =
  typeof MobileDeviceAccessRuleEffect.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "DeviceType" }),
  ),
);

export type DeviceType = typeof DeviceType.Type;

export const DeviceModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "DeviceModel" }),
  ),
);

export type DeviceModel = typeof DeviceModel.Type;

export const DeviceOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "DeviceOperatingSystem" }),
  ),
);

export type DeviceOperatingSystem = typeof DeviceOperatingSystem.Type;

export const DeviceUserAgent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "DeviceUserAgent" }),
  ),
);

export type DeviceUserAgent = typeof DeviceUserAgent.Type;

export const MobileDeviceAccessRuleId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "MobileDeviceAccessRuleId" }),
  ),
);

export type MobileDeviceAccessRuleId = typeof MobileDeviceAccessRuleId.Type;

export const DirectoryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_15.annotate({ identifier: "DirectoryId" }),
  ),
);

export type DirectoryId = typeof DirectoryId.Type;

export const OrganizationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(62),
    schemaPattern_16.annotate({ identifier: "OrganizationName" }),
  ),
);

export type OrganizationName = typeof OrganizationName.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_17.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20),
    schemaPattern_18.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ROOM"), Schema_Literal("EQUIPMENT")]).annotate({
    identifier: "ResourceType",
  }),
);

export type ResourceType = typeof ResourceType.Type;

export const ResourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ResourceDescription" }),
  ),
);

export type ResourceDescription = typeof ResourceDescription.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(34),
    Schema_isMaxCodePoints(34),
    schemaPattern_19.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_18.annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof UserName.Type;

export const UserAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "UserAttribute" }),
  ),
);

export type UserAttribute = typeof UserAttribute.Type;

export const Password = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "Password" }),
  ),
);

export type Password = typeof Password.Type;

export const UserRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("USER"),
    Schema_Literal("RESOURCE"),
    Schema_Literal("SYSTEM_USER"),
    Schema_Literal("REMOTE_USER"),
  ]).annotate({ identifier: "UserRole" }),
);

export type UserRole = typeof UserRole.Type;

export const IdentityProviderUserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(47),
    schemaPattern_20.annotate({ identifier: "IdentityProviderUserId" }),
  ),
);

export type IdentityProviderUserId = typeof IdentityProviderUserId.Type;

export const AccessControlRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "AccessControlRuleName" }),
  ),
);

export type AccessControlRuleName = typeof AccessControlRuleName.Type;

export const DeviceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_21.annotate({ identifier: "DeviceId" }),
  ),
);

export type DeviceId = typeof DeviceId.Type;

export const PersonalAccessTokenId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "PersonalAccessTokenId" }),
  ),
);

export type PersonalAccessTokenId = typeof PersonalAccessTokenId.Type;

export const ShortString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ShortString" }),
  ),
);

export type ShortString = typeof ShortString.Type;

export const WorkMailDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(209),
    schemaPattern_7.annotate({ identifier: "WorkMailDomainName" }),
  ),
);

export type WorkMailDomainName = typeof WorkMailDomainName.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_22.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const LogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(47),
    Schema_isMaxCodePoints(562),
    schemaPattern_23.annotate({ identifier: "LogGroupArn" }),
  ),
);

export type LogGroupArn = typeof LogGroupArn.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GROUP"),
    Schema_Literal("USER"),
    Schema_Literal("RESOURCE"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const EntityState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "EntityState" }),
);

export type EntityState = typeof EntityState.Type;

export const IdentityProviderAuthenticationMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("IDENTITY_PROVIDER_ONLY"),
      Schema_Literal("IDENTITY_PROVIDER_AND_DIRECTORY"),
    ]).annotate({ identifier: "IdentityProviderAuthenticationMode" }),
  );

export type IdentityProviderAuthenticationMode =
  typeof IdentityProviderAuthenticationMode.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1023),
    schemaPattern_24.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_25.annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof S3BucketName.Type;

export const S3ObjectKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1023),
    schemaPattern_26.annotate({ identifier: "S3ObjectKey" }),
  ),
);

export type S3ObjectKey = typeof S3ObjectKey.Type;

export const MailboxExportJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RUNNING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("CANCELLED"),
  ]).annotate({ identifier: "MailboxExportJobState" }),
);

export type MailboxExportJobState = typeof MailboxExportJobState.Type;

export const MailboxExportErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_24.annotate({ identifier: "MailboxExportErrorInfo" }),
  ),
);

export type MailboxExportErrorInfo = typeof MailboxExportErrorInfo.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_27.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const BookingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoAcceptRequests: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    AutoDeclineRecurringRequests: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    AutoDeclineConflictingRequests: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "BookingOptions" }),
);

export type BookingOptions = typeof BookingOptions.Type;

export const IdentityProviderIdentityStoreId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_28.annotate({
        identifier: "IdentityProviderIdentityStoreId",
      }),
    ),
);

export type IdentityProviderIdentityStoreId =
  typeof IdentityProviderIdentityStoreId.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(15),
    schemaPattern_29.annotate({ identifier: "IpAddress" }),
  ),
);

export type IpAddress = typeof IpAddress.Type;

export const AccessControlRuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_30.annotate({ identifier: "AccessControlRuleAction" }),
  ),
);

export type AccessControlRuleAction = typeof AccessControlRuleAction.Type;

export const AccessControlRuleEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALLOW"), Schema_Literal("DENY")]).annotate({
    identifier: "AccessControlRuleEffect",
  }),
);

export type AccessControlRuleEffect = typeof AccessControlRuleEffect.Type;

export const AccessEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALLOW"), Schema_Literal("DENY")]).annotate({
    identifier: "AccessEffect",
  }),
);

export type AccessEffect = typeof AccessEffect.Type;

export const DnsRecordVerificationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PENDING"),
      Schema_Literal("VERIFIED"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "DnsRecordVerificationStatus" }),
);

export type DnsRecordVerificationStatus =
  typeof DnsRecordVerificationStatus.Type;

export const PersonalAccessTokenName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_12.annotate({ identifier: "PersonalAccessTokenName" }),
  ),
);

export type PersonalAccessTokenName = typeof PersonalAccessTokenName.Type;

export const PersonalAccessTokenScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "PersonalAccessTokenScope" }),
  ),
);

export type PersonalAccessTokenScope = typeof PersonalAccessTokenScope.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_31.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const AccessControlRuleDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_8.annotate({ identifier: "AccessControlRuleDescription" }),
    ),
);

export type AccessControlRuleDescription =
  typeof AccessControlRuleDescription.Type;

export const IpRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(18),
    schemaPattern_32.annotate({ identifier: "IpRange" }),
  ),
);

export type IpRange = typeof IpRange.Type;

export const PermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FULL_ACCESS"),
    Schema_Literal("SEND_AS"),
    Schema_Literal("SEND_ON_BEHALF"),
  ]).annotate({ identifier: "PermissionType" }),
);

export type PermissionType = typeof PermissionType.Type;

export const PolicyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_33.annotate({ identifier: "PolicyDescription" }),
  ),
);

export type PolicyDescription = typeof PolicyDescription.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const NewResourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64).annotate({
      identifier: "NewResourceDescription",
    }),
  ),
);

export type NewResourceDescription = typeof NewResourceDescription.Type;

export const IdentityProviderUserIdForUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(47),
      schemaPattern_34.annotate({
        identifier: "IdentityProviderUserIdForUpdate",
      }),
    ),
);

export type IdentityProviderUserIdForUpdate =
  typeof IdentityProviderUserIdForUpdate.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_35.annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Url.Type;

export const ExternalUserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "ExternalUserName" }),
  ),
);

export type ExternalUserName = typeof ExternalUserName.Type;

export const LambdaArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(49),
    Schema_isMaxCodePoints(256),
    schemaPattern_36.annotate({ identifier: "LambdaArn" }),
  ),
);

export type LambdaArn = typeof LambdaArn.Type;

export const ImpersonationRuleId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ImpersonationRuleId" }),
  ),
);

export type ImpersonationRuleId = typeof ImpersonationRuleId.Type;

export const ImpersonationRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_12.annotate({ identifier: "ImpersonationRuleName" }),
  ),
);

export type ImpersonationRuleName = typeof ImpersonationRuleName.Type;

export const ImpersonationRuleDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_13.annotate({ identifier: "ImpersonationRuleDescription" }),
    ),
);

export type ImpersonationRuleDescription =
  typeof ImpersonationRuleDescription.Type;

export const HostedZoneId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_37.annotate({ identifier: "HostedZoneId" }),
  ),
);

export type HostedZoneId = typeof HostedZoneId.Type;

export const PersonalAccessTokenConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ACTIVE"),
      Schema_Literal("INACTIVE"),
    ]).annotate({ identifier: "PersonalAccessTokenConfigurationStatus" }),
  );

export type PersonalAccessTokenConfigurationStatus =
  typeof PersonalAccessTokenConfigurationStatus.Type;

export const FolderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INBOX"),
    Schema_Literal("DELETED_ITEMS"),
    Schema_Literal("SENT_ITEMS"),
    Schema_Literal("DRAFTS"),
    Schema_Literal("JUNK_EMAIL"),
  ]).annotate({ identifier: "FolderName" }),
);

export type FolderName = typeof FolderName.Type;

export const RetentionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("DELETE"),
    Schema_Literal("PERMANENTLY_DELETE"),
  ]).annotate({ identifier: "RetentionAction" }),
);

export type RetentionAction = typeof RetentionAction.Type;

export const AvailabilityProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("EWS"), Schema_Literal("LAMBDA")]).annotate({
    identifier: "AvailabilityProviderType",
  }),
);

export type AvailabilityProviderType = typeof AvailabilityProviderType.Type;

export const MemberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("GROUP"), Schema_Literal("USER")]).annotate({
    identifier: "MemberType",
  }),
);

export type MemberType = typeof MemberType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const IdentityProviderUserIdPrefix = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(47),
      schemaPattern_38.annotate({ identifier: "IdentityProviderUserIdPrefix" }),
    ),
);

export type IdentityProviderUserIdPrefix =
  typeof IdentityProviderUserIdPrefix.Type;

export const CreateOrganizationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: Schema_optionalKey(OrganizationId),
  }),
);

export type CreateOrganizationResponse = typeof CreateOrganizationResponse.Type;

export const DeleteEmailMonitoringConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
    }),
  );

export type DeleteEmailMonitoringConfigurationRequest =
  typeof DeleteEmailMonitoringConfigurationRequest.Type;

export const DeleteIdentityProviderConfigurationRequest =
  DeleteEmailMonitoringConfigurationRequest;

export type DeleteIdentityProviderConfigurationRequest =
  typeof DeleteIdentityProviderConfigurationRequest.Type;

export const DescribeEmailMonitoringConfigurationRequest =
  DeleteEmailMonitoringConfigurationRequest;

export type DescribeEmailMonitoringConfigurationRequest =
  typeof DescribeEmailMonitoringConfigurationRequest.Type;

export const DescribeIdentityProviderConfigurationRequest =
  DeleteEmailMonitoringConfigurationRequest;

export type DescribeIdentityProviderConfigurationRequest =
  typeof DescribeIdentityProviderConfigurationRequest.Type;

export const DescribeInboundDmarcSettingsRequest =
  DeleteEmailMonitoringConfigurationRequest;

export type DescribeInboundDmarcSettingsRequest =
  typeof DescribeInboundDmarcSettingsRequest.Type;

export const DescribeOrganizationRequest =
  DeleteEmailMonitoringConfigurationRequest;

export type DescribeOrganizationRequest =
  typeof DescribeOrganizationRequest.Type;

export const GetDefaultRetentionPolicyRequest =
  DeleteEmailMonitoringConfigurationRequest;

export type GetDefaultRetentionPolicyRequest =
  typeof GetDefaultRetentionPolicyRequest.Type;

export const ListAccessControlRulesRequest =
  DeleteEmailMonitoringConfigurationRequest;

export type ListAccessControlRulesRequest =
  typeof ListAccessControlRulesRequest.Type;

export const ListMobileDeviceAccessRulesRequest =
  DeleteEmailMonitoringConfigurationRequest;

export type ListMobileDeviceAccessRulesRequest =
  typeof ListMobileDeviceAccessRulesRequest.Type;

export const PutInboundDmarcSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      Enforced: Schema_Boolean,
    }),
);

export type PutInboundDmarcSettingsRequest =
  typeof PutInboundDmarcSettingsRequest.Type;

export const AssociateDelegateToResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      ResourceId: EntityIdentifier,
      EntityId: EntityIdentifier,
    }),
  );

export type AssociateDelegateToResourceRequest =
  typeof AssociateDelegateToResourceRequest.Type;

export const AssociateMemberToGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      GroupId: EntityIdentifier,
      MemberId: EntityIdentifier,
    }),
);

export type AssociateMemberToGroupRequest =
  typeof AssociateMemberToGroupRequest.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    GroupId: EntityIdentifier,
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DeleteMailboxPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      EntityId: EntityIdentifier,
      GranteeId: EntityIdentifier,
    }),
);

export type DeleteMailboxPermissionsRequest =
  typeof DeleteMailboxPermissionsRequest.Type;

export const DeleteResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    ResourceId: EntityIdentifier,
  }),
);

export type DeleteResourceRequest = typeof DeleteResourceRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    UserId: EntityIdentifier,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DeregisterFromWorkMailRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      EntityId: EntityIdentifier,
    }),
);

export type DeregisterFromWorkMailRequest =
  typeof DeregisterFromWorkMailRequest.Type;

export const DescribeGroupRequest = DeleteGroupRequest;

export type DescribeGroupRequest = typeof DescribeGroupRequest.Type;

export const DescribeResourceRequest = DeleteResourceRequest;

export type DescribeResourceRequest = typeof DescribeResourceRequest.Type;

export const DescribeUserRequest = DeleteUserRequest;

export type DescribeUserRequest = typeof DescribeUserRequest.Type;

export const DisassociateDelegateFromResourceRequest =
  AssociateDelegateToResourceRequest;

export type DisassociateDelegateFromResourceRequest =
  typeof DisassociateDelegateFromResourceRequest.Type;

export const DisassociateMemberFromGroupRequest = AssociateMemberToGroupRequest;

export type DisassociateMemberFromGroupRequest =
  typeof DisassociateMemberFromGroupRequest.Type;

export const GetMailboxDetailsRequest = DeleteUserRequest;

export type GetMailboxDetailsRequest = typeof GetMailboxDetailsRequest.Type;

export const UpdateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    GroupId: EntityIdentifier,
    HiddenFromGlobalAddressList: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateMailboxQuotaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    UserId: EntityIdentifier,
    MailboxQuota: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type UpdateMailboxQuotaRequest = typeof UpdateMailboxQuotaRequest.Type;

export const EntityNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(String1),
  }),
);

export type EntityNotFoundException = typeof EntityNotFoundException.Type;

export const EntityStateException = EntityNotFoundException;

export type EntityStateException = typeof EntityStateException.Type;

export const InvalidParameterException = EntityNotFoundException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const OrganizationNotFoundException = EntityNotFoundException;

export type OrganizationNotFoundException =
  typeof OrganizationNotFoundException.Type;

export const OrganizationStateException = EntityNotFoundException;

export type OrganizationStateException = typeof OrganizationStateException.Type;

export const UnsupportedOperationException = EntityNotFoundException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const DirectoryServiceAuthenticationFailedException =
  EntityNotFoundException;

export type DirectoryServiceAuthenticationFailedException =
  typeof DirectoryServiceAuthenticationFailedException.Type;

export const DirectoryUnavailableException = EntityNotFoundException;

export type DirectoryUnavailableException =
  typeof DirectoryUnavailableException.Type;

export const ResourceNotFoundException = EntityNotFoundException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const EmailAddressInUseException = EntityNotFoundException;

export type EmailAddressInUseException = typeof EmailAddressInUseException.Type;

export const LimitExceededException = EntityNotFoundException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const MailDomainNotFoundException = EntityNotFoundException;

export type MailDomainNotFoundException =
  typeof MailDomainNotFoundException.Type;

export const MailDomainStateException = EntityNotFoundException;

export type MailDomainStateException = typeof MailDomainStateException.Type;

export const NameAvailabilityException = EntityNotFoundException;

export type NameAvailabilityException = typeof NameAvailabilityException.Type;

export const ReservedNameException = EntityNotFoundException;

export type ReservedNameException = typeof ReservedNameException.Type;

export const DirectoryInUseException = EntityNotFoundException;

export type DirectoryInUseException = typeof DirectoryInUseException.Type;

export const InvalidPasswordException = EntityNotFoundException;

export type InvalidPasswordException = typeof InvalidPasswordException.Type;

export const DeleteOrganizationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: Schema_optionalKey(OrganizationId),
    State: Schema_optionalKey(String1),
  }),
);

export type DeleteOrganizationResponse = typeof DeleteOrganizationResponse.Type;

export const InvalidCustomSesConfigurationException = EntityNotFoundException;

export type InvalidCustomSesConfigurationException =
  typeof InvalidCustomSesConfigurationException.Type;

export const MailDomainInUseException = EntityNotFoundException;

export type MailDomainInUseException = typeof MailDomainInUseException.Type;

export const EntityAlreadyRegisteredException = EntityNotFoundException;

export type EntityAlreadyRegisteredException =
  typeof EntityAlreadyRegisteredException.Type;

export const TooManyTagsException = EntityNotFoundException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const TestAvailabilityConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TestPassed: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      FailureReason: Schema_optionalKey(String1),
    }),
  );

export type TestAvailabilityConfigurationResponse =
  typeof TestAvailabilityConfigurationResponse.Type;

export const InvalidConfigurationException = EntityNotFoundException;

export type InvalidConfigurationException =
  typeof InvalidConfigurationException.Type;

export const DnsRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(String1),
    Hostname: Schema_optionalKey(String1),
    Value: Schema_optionalKey(String1),
  }).annotate({ identifier: "DnsRecord" }),
);

export type DnsRecord = typeof DnsRecord.Type;

export const ListGroupsForEntityFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupNamePrefix: Schema_optionalKey(String1),
  }).annotate({ identifier: "ListGroupsForEntityFilters" }),
);

export type ListGroupsForEntityFilters = typeof ListGroupsForEntityFilters.Type;

export const AssumeImpersonationRoleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      ImpersonationRoleId: ImpersonationRoleId,
    }),
);

export type AssumeImpersonationRoleRequest =
  typeof AssumeImpersonationRoleRequest.Type;

export const CreateImpersonationRoleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ImpersonationRoleId: Schema_optionalKey(ImpersonationRoleId),
    }),
);

export type CreateImpersonationRoleResponse =
  typeof CreateImpersonationRoleResponse.Type;

export const DeleteImpersonationRoleRequest = AssumeImpersonationRoleRequest;

export type DeleteImpersonationRoleRequest =
  typeof DeleteImpersonationRoleRequest.Type;

export const GetImpersonationRoleRequest = AssumeImpersonationRoleRequest;

export type GetImpersonationRoleRequest =
  typeof GetImpersonationRoleRequest.Type;

export const GetImpersonationRoleEffectRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      ImpersonationRoleId: ImpersonationRoleId,
      TargetUser: EntityIdentifier,
    }),
  );

export type GetImpersonationRoleEffectRequest =
  typeof GetImpersonationRoleEffectRequest.Type;

export const AssumeImpersonationRoleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Token: Schema_optionalKey(ImpersonationToken),
      ExpiresIn: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
);

export type AssumeImpersonationRoleResponse =
  typeof AssumeImpersonationRoleResponse.Type;

export const DeleteOrganizationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(IdempotencyClientToken),
    OrganizationId: OrganizationId,
    DeleteDirectory: Schema_Boolean.annotate({ default: false }),
    ForceDelete: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeleteIdentityCenterApplication: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteOrganizationRequest = typeof DeleteOrganizationRequest.Type;

export const CancelMailboxExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientToken: IdempotencyClientToken,
      JobId: MailboxExportJobId,
      OrganizationId: OrganizationId,
    }),
);

export type CancelMailboxExportJobRequest =
  typeof CancelMailboxExportJobRequest.Type;

export const DescribeMailboxExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: MailboxExportJobId,
      OrganizationId: OrganizationId,
    }),
);

export type DescribeMailboxExportJobRequest =
  typeof DescribeMailboxExportJobRequest.Type;

export const StartMailboxExportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(MailboxExportJobId),
    }),
);

export type StartMailboxExportJobResponse =
  typeof StartMailboxExportJobResponse.Type;

export const CreateGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: Schema_optionalKey(WorkMailIdentifier),
  }),
);

export type CreateGroupResponse = typeof CreateGroupResponse.Type;

export const CreateUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_optionalKey(WorkMailIdentifier),
  }),
);

export type CreateUserResponse = typeof CreateUserResponse.Type;

export const CreateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    EntityId: WorkMailIdentifier,
    Alias: EmailAddress,
  }),
);

export type CreateAliasRequest = typeof CreateAliasRequest.Type;

export const DeleteAliasRequest = CreateAliasRequest;

export type DeleteAliasRequest = typeof DeleteAliasRequest.Type;

export const DescribeEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    Email: EmailAddress,
  }),
);

export type DescribeEntityRequest = typeof DescribeEntityRequest.Type;

export const RegisterToWorkMailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    EntityId: EntityIdentifier,
    Email: EmailAddress,
  }),
);

export type RegisterToWorkMailRequest = typeof RegisterToWorkMailRequest.Type;

export const UpdatePrimaryEmailAddressRequest = RegisterToWorkMailRequest;

export type UpdatePrimaryEmailAddressRequest =
  typeof UpdatePrimaryEmailAddressRequest.Type;

export const DeleteAvailabilityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      DomainName: DomainName,
    }),
  );

export type DeleteAvailabilityConfigurationRequest =
  typeof DeleteAvailabilityConfigurationRequest.Type;

export const MailDomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_optionalKey(DomainName),
    DefaultDomain: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "MailDomainSummary" }),
);

export type MailDomainSummary = typeof MailDomainSummary.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    Name: GroupName,
    HiddenFromGlobalAddressList: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const GroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: Schema_optionalKey(WorkMailIdentifier),
    GroupName: Schema_optionalKey(GroupName),
  }).annotate({ identifier: "GroupIdentifier" }),
);

export type GroupIdentifier = typeof GroupIdentifier.Type;

export const CreateIdentityCenterApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: IdentityCenterApplicationName,
      InstanceArn: InstanceArn,
      ClientToken: Schema_optionalKey(IdempotencyClientToken),
    }),
  );

export type CreateIdentityCenterApplicationRequest =
  typeof CreateIdentityCenterApplicationRequest.Type;

export const CreateIdentityCenterApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationArn: Schema_optionalKey(ApplicationArn),
    }),
  );

export type CreateIdentityCenterApplicationResponse =
  typeof CreateIdentityCenterApplicationResponse.Type;

export const DeleteIdentityCenterApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationArn: ApplicationArn,
    }),
  );

export type DeleteIdentityCenterApplicationRequest =
  typeof DeleteIdentityCenterApplicationRequest.Type;

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceArn: InstanceArn,
      ApplicationArn: ApplicationArn,
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration =
  typeof IdentityCenterConfiguration.Type;

export const ImpersonationRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImpersonationRoleId: Schema_optionalKey(ImpersonationRoleId),
    Name: Schema_optionalKey(ImpersonationRoleName),
    Type: Schema_optionalKey(ImpersonationRoleType),
    DateCreated: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DateModified: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ImpersonationRole" }),
);

export type ImpersonationRole = typeof ImpersonationRole.Type;

export const CreateMobileDeviceAccessRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      ClientToken: Schema_optionalKey(IdempotencyClientToken),
      Name: MobileDeviceAccessRuleName,
      Description: Schema_optionalKey(MobileDeviceAccessRuleDescription),
      Effect: MobileDeviceAccessRuleEffect,
      DeviceTypes: Schema_optionalKey(
        Schema_Array(DeviceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      NotDeviceTypes: Schema_optionalKey(
        Schema_Array(DeviceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      DeviceModels: Schema_optionalKey(
        Schema_Array(DeviceModel).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      NotDeviceModels: Schema_optionalKey(
        Schema_Array(DeviceModel).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      DeviceOperatingSystems: Schema_optionalKey(
        Schema_Array(DeviceOperatingSystem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      NotDeviceOperatingSystems: Schema_optionalKey(
        Schema_Array(DeviceOperatingSystem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      DeviceUserAgents: Schema_optionalKey(
        Schema_Array(DeviceUserAgent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      NotDeviceUserAgents: Schema_optionalKey(
        Schema_Array(DeviceUserAgent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type CreateMobileDeviceAccessRuleRequest =
  typeof CreateMobileDeviceAccessRuleRequest.Type;

export const GetMobileDeviceAccessEffectRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      DeviceType: Schema_optionalKey(DeviceType),
      DeviceModel: Schema_optionalKey(DeviceModel),
      DeviceOperatingSystem: Schema_optionalKey(DeviceOperatingSystem),
      DeviceUserAgent: Schema_optionalKey(DeviceUserAgent),
    }),
  );

export type GetMobileDeviceAccessEffectRequest =
  typeof GetMobileDeviceAccessEffectRequest.Type;

export const CreateMobileDeviceAccessRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MobileDeviceAccessRuleId: Schema_optionalKey(MobileDeviceAccessRuleId),
    }),
  );

export type CreateMobileDeviceAccessRuleResponse =
  typeof CreateMobileDeviceAccessRuleResponse.Type;

export const DeleteMobileDeviceAccessRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      MobileDeviceAccessRuleId: MobileDeviceAccessRuleId,
    }),
  );

export type DeleteMobileDeviceAccessRuleRequest =
  typeof DeleteMobileDeviceAccessRuleRequest.Type;

export const UpdateMobileDeviceAccessRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      MobileDeviceAccessRuleId: MobileDeviceAccessRuleId,
      Name: MobileDeviceAccessRuleName,
      Description: Schema_optionalKey(MobileDeviceAccessRuleDescription),
      Effect: MobileDeviceAccessRuleEffect,
      DeviceTypes: Schema_optionalKey(
        Schema_Array(DeviceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      NotDeviceTypes: Schema_optionalKey(
        Schema_Array(DeviceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      DeviceModels: Schema_optionalKey(
        Schema_Array(DeviceModel).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      NotDeviceModels: Schema_optionalKey(
        Schema_Array(DeviceModel).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      DeviceOperatingSystems: Schema_optionalKey(
        Schema_Array(DeviceOperatingSystem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      NotDeviceOperatingSystems: Schema_optionalKey(
        Schema_Array(DeviceOperatingSystem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      DeviceUserAgents: Schema_optionalKey(
        Schema_Array(DeviceUserAgent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      NotDeviceUserAgents: Schema_optionalKey(
        Schema_Array(DeviceUserAgent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type UpdateMobileDeviceAccessRuleRequest =
  typeof UpdateMobileDeviceAccessRuleRequest.Type;

export const MobileDeviceAccessMatchedRule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MobileDeviceAccessRuleId: Schema_optionalKey(MobileDeviceAccessRuleId),
      Name: Schema_optionalKey(MobileDeviceAccessRuleName),
    }).annotate({ identifier: "MobileDeviceAccessMatchedRule" }),
);

export type MobileDeviceAccessMatchedRule =
  typeof MobileDeviceAccessMatchedRule.Type;

export const MobileDeviceAccessRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MobileDeviceAccessRuleId: Schema_optionalKey(MobileDeviceAccessRuleId),
    Name: Schema_optionalKey(MobileDeviceAccessRuleName),
    Description: Schema_optionalKey(MobileDeviceAccessRuleDescription),
    Effect: Schema_optionalKey(MobileDeviceAccessRuleEffect),
    DeviceTypes: Schema_optionalKey(
      Schema_Array(DeviceType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    NotDeviceTypes: Schema_optionalKey(
      Schema_Array(DeviceType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    DeviceModels: Schema_optionalKey(
      Schema_Array(DeviceModel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    NotDeviceModels: Schema_optionalKey(
      Schema_Array(DeviceModel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    DeviceOperatingSystems: Schema_optionalKey(
      Schema_Array(DeviceOperatingSystem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    NotDeviceOperatingSystems: Schema_optionalKey(
      Schema_Array(DeviceOperatingSystem).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    DeviceUserAgents: Schema_optionalKey(
      Schema_Array(DeviceUserAgent).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    NotDeviceUserAgents: Schema_optionalKey(
      Schema_Array(DeviceUserAgent).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    DateCreated: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DateModified: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MobileDeviceAccessRule" }),
);

export type MobileDeviceAccessRule = typeof MobileDeviceAccessRule.Type;

export const OrganizationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: Schema_optionalKey(OrganizationId),
    Alias: Schema_optionalKey(OrganizationName),
    DefaultMailDomain: Schema_optionalKey(DomainName),
    ErrorMessage: Schema_optionalKey(String1),
    State: Schema_optionalKey(String1),
  }).annotate({ identifier: "OrganizationSummary" }),
);

export type OrganizationSummary = typeof OrganizationSummary.Type;

export const CreateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    Name: ResourceName,
    Type: ResourceType,
    Description: Schema_optionalKey(ResourceDescription),
    HiddenFromGlobalAddressList: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type CreateResourceRequest = typeof CreateResourceRequest.Type;

export const CreateResourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_optionalKey(ResourceId),
  }),
);

export type CreateResourceResponse = typeof CreateResourceResponse.Type;

export const ResetPasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    UserId: WorkMailIdentifier,
    Password: Password,
  }),
);

export type ResetPasswordRequest = typeof ResetPasswordRequest.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    Name: UserName,
    DisplayName: UserAttribute,
    Password: Schema_optionalKey(Password),
    Role: Schema_optionalKey(UserRole),
    FirstName: Schema_optionalKey(UserAttribute),
    LastName: Schema_optionalKey(UserAttribute),
    HiddenFromGlobalAddressList: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    IdentityProviderUserId: Schema_optionalKey(IdentityProviderUserId),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const DeleteAccessControlRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      Name: AccessControlRuleName,
    }),
);

export type DeleteAccessControlRuleRequest =
  typeof DeleteAccessControlRuleRequest.Type;

export const DeleteMobileDeviceAccessOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      UserId: EntityIdentifier,
      DeviceId: DeviceId,
    }),
  );

export type DeleteMobileDeviceAccessOverrideRequest =
  typeof DeleteMobileDeviceAccessOverrideRequest.Type;

export const GetMobileDeviceAccessOverrideRequest =
  DeleteMobileDeviceAccessOverrideRequest;

export type GetMobileDeviceAccessOverrideRequest =
  typeof GetMobileDeviceAccessOverrideRequest.Type;

export const GetMobileDeviceAccessOverrideResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserId: Schema_optionalKey(WorkMailIdentifier),
      DeviceId: Schema_optionalKey(DeviceId),
      Effect: Schema_optionalKey(MobileDeviceAccessRuleEffect),
      Description: Schema_optionalKey(MobileDeviceAccessRuleDescription),
      DateCreated: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DateModified: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetMobileDeviceAccessOverrideResponse =
  typeof GetMobileDeviceAccessOverrideResponse.Type;

export const PutMobileDeviceAccessOverrideRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      UserId: EntityIdentifier,
      DeviceId: DeviceId,
      Effect: MobileDeviceAccessRuleEffect,
      Description: Schema_optionalKey(MobileDeviceAccessRuleDescription),
    }),
  );

export type PutMobileDeviceAccessOverrideRequest =
  typeof PutMobileDeviceAccessOverrideRequest.Type;

export const MobileDeviceAccessOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_optionalKey(WorkMailIdentifier),
    DeviceId: Schema_optionalKey(DeviceId),
    Effect: Schema_optionalKey(MobileDeviceAccessRuleEffect),
    Description: Schema_optionalKey(MobileDeviceAccessRuleDescription),
    DateCreated: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DateModified: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MobileDeviceAccessOverride" }),
);

export type MobileDeviceAccessOverride = typeof MobileDeviceAccessOverride.Type;

export const DeletePersonalAccessTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      PersonalAccessTokenId: PersonalAccessTokenId,
    }),
  );

export type DeletePersonalAccessTokenRequest =
  typeof DeletePersonalAccessTokenRequest.Type;

export const GetPersonalAccessTokenMetadataRequest =
  DeletePersonalAccessTokenRequest;

export type GetPersonalAccessTokenMetadataRequest =
  typeof GetPersonalAccessTokenMetadataRequest.Type;

export const DeleteRetentionPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      Id: ShortString,
    }),
);

export type DeleteRetentionPolicyRequest =
  typeof DeleteRetentionPolicyRequest.Type;

export const DeregisterMailDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      DomainName: WorkMailDomainName,
    }),
);

export type DeregisterMailDomainRequest =
  typeof DeregisterMailDomainRequest.Type;

export const GetMailDomainRequest = DeregisterMailDomainRequest;

export type GetMailDomainRequest = typeof GetMailDomainRequest.Type;

export const RegisterMailDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(IdempotencyClientToken),
    OrganizationId: OrganizationId,
    DomainName: WorkMailDomainName,
  }),
);

export type RegisterMailDomainRequest = typeof RegisterMailDomainRequest.Type;

export const UpdateDefaultMailDomainRequest = DeregisterMailDomainRequest;

export type UpdateDefaultMailDomainRequest =
  typeof UpdateDefaultMailDomainRequest.Type;

export const DescribeEmailMonitoringConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleArn: Schema_optionalKey(RoleArn),
      LogGroupArn: Schema_optionalKey(LogGroupArn),
    }),
  );

export type DescribeEmailMonitoringConfigurationResponse =
  typeof DescribeEmailMonitoringConfigurationResponse.Type;

export const PutEmailMonitoringConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      RoleArn: Schema_optionalKey(RoleArn),
      LogGroupArn: LogGroupArn,
    }),
  );

export type PutEmailMonitoringConfigurationRequest =
  typeof PutEmailMonitoringConfigurationRequest.Type;

export const DescribeEntityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(WorkMailIdentifier),
    Name: Schema_optionalKey(String1),
    Type: Schema_optionalKey(EntityType),
  }),
);

export type DescribeEntityResponse = typeof DescribeEntityResponse.Type;

export const DescribeGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: Schema_optionalKey(WorkMailIdentifier),
    Name: Schema_optionalKey(GroupName),
    Email: Schema_optionalKey(EmailAddress),
    State: Schema_optionalKey(EntityState),
    EnabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    HiddenFromGlobalAddressList: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DescribeGroupResponse = typeof DescribeGroupResponse.Type;

export const ListGroupsFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(String1),
    PrimaryEmailPrefix: Schema_optionalKey(String1),
    State: Schema_optionalKey(EntityState),
  }).annotate({ identifier: "ListGroupsFilters" }),
);

export type ListGroupsFilters = typeof ListGroupsFilters.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(WorkMailIdentifier),
    Email: Schema_optionalKey(EmailAddress),
    Name: Schema_optionalKey(GroupName),
    State: Schema_optionalKey(EntityState),
    EnabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const ListResourcesFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(String1),
    PrimaryEmailPrefix: Schema_optionalKey(String1),
    State: Schema_optionalKey(EntityState),
  }).annotate({ identifier: "ListResourcesFilters" }),
);

export type ListResourcesFilters = typeof ListResourcesFilters.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(WorkMailIdentifier),
    Email: Schema_optionalKey(EmailAddress),
    Name: Schema_optionalKey(ResourceName),
    Type: Schema_optionalKey(ResourceType),
    State: Schema_optionalKey(EntityState),
    EnabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(ResourceDescription),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const StartMailboxExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientToken: IdempotencyClientToken,
      OrganizationId: OrganizationId,
      EntityId: EntityIdentifier,
      Description: Schema_optionalKey(Description),
      RoleArn: RoleArn,
      KmsKeyArn: KmsKeyArn,
      S3BucketName: S3BucketName,
      S3Prefix: S3ObjectKey,
    }),
);

export type StartMailboxExportJobRequest =
  typeof StartMailboxExportJobRequest.Type;

export const MailboxExportJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_optionalKey(MailboxExportJobId),
    EntityId: Schema_optionalKey(WorkMailIdentifier),
    Description: Schema_optionalKey(Description),
    S3BucketName: Schema_optionalKey(S3BucketName),
    S3Path: Schema_optionalKey(S3ObjectKey),
    EstimatedProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    State: Schema_optionalKey(MailboxExportJobState),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MailboxExportJob" }),
);

export type MailboxExportJob = typeof MailboxExportJob.Type;

export const DescribeMailboxExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EntityId: Schema_optionalKey(WorkMailIdentifier),
      Description: Schema_optionalKey(Description),
      RoleArn: Schema_optionalKey(RoleArn),
      KmsKeyArn: Schema_optionalKey(KmsKeyArn),
      S3BucketName: Schema_optionalKey(S3BucketName),
      S3Prefix: Schema_optionalKey(S3ObjectKey),
      S3Path: Schema_optionalKey(S3ObjectKey),
      EstimatedProgress: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      State: Schema_optionalKey(MailboxExportJobState),
      ErrorInfo: Schema_optionalKey(MailboxExportErrorInfo),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeMailboxExportJobResponse =
  typeof DescribeMailboxExportJobResponse.Type;

export const DescribeOrganizationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: Schema_optionalKey(OrganizationId),
      Alias: Schema_optionalKey(OrganizationName),
      State: Schema_optionalKey(String1),
      DirectoryId: Schema_optionalKey(String1),
      DirectoryType: Schema_optionalKey(String1),
      DefaultMailDomain: Schema_optionalKey(String1),
      CompletedDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ErrorMessage: Schema_optionalKey(String1),
      ARN: Schema_optionalKey(AmazonResourceName),
      MigrationAdmin: Schema_optionalKey(WorkMailIdentifier),
      InteroperabilityEnabled: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type DescribeOrganizationResponse =
  typeof DescribeOrganizationResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const DescribeResourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_optionalKey(ResourceId),
    Email: Schema_optionalKey(EmailAddress),
    Name: Schema_optionalKey(ResourceName),
    Type: Schema_optionalKey(ResourceType),
    BookingOptions: Schema_optionalKey(BookingOptions),
    State: Schema_optionalKey(EntityState),
    EnabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(ResourceDescription),
    HiddenFromGlobalAddressList: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DescribeResourceResponse = typeof DescribeResourceResponse.Type;

export const DescribeUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_optionalKey(WorkMailIdentifier),
    Name: Schema_optionalKey(UserName),
    Email: Schema_optionalKey(EmailAddress),
    DisplayName: Schema_optionalKey(UserAttribute),
    State: Schema_optionalKey(EntityState),
    UserRole: Schema_optionalKey(UserRole),
    EnabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MailboxProvisionedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MailboxDeprovisionedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FirstName: Schema_optionalKey(UserAttribute),
    LastName: Schema_optionalKey(UserAttribute),
    HiddenFromGlobalAddressList: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Initials: Schema_optionalKey(UserAttribute),
    Telephone: Schema_optionalKey(UserAttribute),
    Street: Schema_optionalKey(UserAttribute),
    JobTitle: Schema_optionalKey(UserAttribute),
    City: Schema_optionalKey(UserAttribute),
    Company: Schema_optionalKey(UserAttribute),
    ZipCode: Schema_optionalKey(UserAttribute),
    Department: Schema_optionalKey(UserAttribute),
    Country: Schema_optionalKey(UserAttribute),
    Office: Schema_optionalKey(UserAttribute),
    IdentityProviderUserId: Schema_optionalKey(IdentityProviderUserId),
    IdentityProviderIdentityStoreId: Schema_optionalKey(
      IdentityProviderIdentityStoreId,
    ),
  }),
);

export type DescribeUserResponse = typeof DescribeUserResponse.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(WorkMailIdentifier),
    Email: Schema_optionalKey(EmailAddress),
    Name: Schema_optionalKey(UserName),
    DisplayName: Schema_optionalKey(String1),
    State: Schema_optionalKey(EntityState),
    UserRole: Schema_optionalKey(UserRole),
    EnabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IdentityProviderUserId: Schema_optionalKey(IdentityProviderUserId),
    IdentityProviderIdentityStoreId: Schema_optionalKey(
      IdentityProviderIdentityStoreId,
    ),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const GetAccessControlEffectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      IpAddress: IpAddress,
      Action: AccessControlRuleAction,
      UserId: Schema_optionalKey(WorkMailIdentifier),
      ImpersonationRoleId: Schema_optionalKey(ImpersonationRoleId),
    }),
);

export type GetAccessControlEffectRequest =
  typeof GetAccessControlEffectRequest.Type;

export const GetAccessControlEffectResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Effect: Schema_optionalKey(AccessControlRuleEffect),
      MatchedRules: Schema_optionalKey(
        Schema_Array(AccessControlRuleName).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    }),
);

export type GetAccessControlEffectResponse =
  typeof GetAccessControlEffectResponse.Type;

export const GetPersonalAccessTokenMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PersonalAccessTokenId: Schema_optionalKey(PersonalAccessTokenId),
      UserId: Schema_optionalKey(WorkMailIdentifier),
      Name: Schema_optionalKey(PersonalAccessTokenName),
      DateCreated: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DateLastUsed: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExpiresTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Scopes: Schema_optionalKey(
        Schema_Array(PersonalAccessTokenScope).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type GetPersonalAccessTokenMetadataResponse =
  typeof GetPersonalAccessTokenMetadataResponse.Type;

export const PersonalAccessTokenSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PersonalAccessTokenId: Schema_optionalKey(PersonalAccessTokenId),
    UserId: Schema_optionalKey(WorkMailIdentifier),
    Name: Schema_optionalKey(PersonalAccessTokenName),
    DateCreated: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DateLastUsed: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpiresTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Scopes: Schema_optionalKey(
      Schema_Array(PersonalAccessTokenScope).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "PersonalAccessTokenSummary" }),
);

export type PersonalAccessTokenSummary = typeof PersonalAccessTokenSummary.Type;

export const ListAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    EntityId: WorkMailIdentifier,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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

export type ListAliasesRequest = typeof ListAliasesRequest.Type;

export const ListAliasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Aliases: Schema_optionalKey(Schema_Array(EmailAddress)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAliasesResponse = typeof ListAliasesResponse.Type;

export const ListAvailabilityConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAvailabilityConfigurationsRequest =
  typeof ListAvailabilityConfigurationsRequest.Type;

export const ListGroupMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    GroupId: EntityIdentifier,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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

export type ListGroupMembersRequest = typeof ListGroupMembersRequest.Type;

export const ListImpersonationRolesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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

export type ListImpersonationRolesRequest =
  typeof ListImpersonationRolesRequest.Type;

export const ListMailDomainsRequest = ListAvailabilityConfigurationsRequest;

export type ListMailDomainsRequest = typeof ListMailDomainsRequest.Type;

export const ListMailboxExportJobsRequest = ListImpersonationRolesRequest;

export type ListMailboxExportJobsRequest =
  typeof ListMailboxExportJobsRequest.Type;

export const ListMailboxPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      EntityId: EntityIdentifier,
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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

export type ListMailboxPermissionsRequest =
  typeof ListMailboxPermissionsRequest.Type;

export const ListMobileDeviceAccessOverridesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      UserId: Schema_optionalKey(EntityIdentifier),
      DeviceId: Schema_optionalKey(DeviceId),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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

export type ListMobileDeviceAccessOverridesRequest =
  typeof ListMobileDeviceAccessOverridesRequest.Type;

export const ListOrganizationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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

export type ListOrganizationsRequest = typeof ListOrganizationsRequest.Type;

export const ListPersonalAccessTokensRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      UserId: Schema_optionalKey(EntityIdentifier),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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

export type ListPersonalAccessTokensRequest =
  typeof ListPersonalAccessTokensRequest.Type;

export const ListResourceDelegatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      ResourceId: EntityIdentifier,
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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

export type ListResourceDelegatesRequest =
  typeof ListResourceDelegatesRequest.Type;

export const PutAccessControlRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: AccessControlRuleName,
      Effect: AccessControlRuleEffect,
      Description: AccessControlRuleDescription,
      IpRanges: Schema_optionalKey(
        Schema_Array(IpRange).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1024),
        ),
      ),
      NotIpRanges: Schema_optionalKey(
        Schema_Array(IpRange).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1024),
        ),
      ),
      Actions: Schema_optionalKey(
        Schema_Array(AccessControlRuleAction).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      NotActions: Schema_optionalKey(
        Schema_Array(AccessControlRuleAction).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      UserIds: Schema_optionalKey(
        Schema_Array(WorkMailIdentifier).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      NotUserIds: Schema_optionalKey(
        Schema_Array(WorkMailIdentifier).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      OrganizationId: OrganizationId,
      ImpersonationRoleIds: Schema_optionalKey(
        Schema_Array(ImpersonationRoleId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      NotImpersonationRoleIds: Schema_optionalKey(
        Schema_Array(ImpersonationRoleId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    }),
);

export type PutAccessControlRuleRequest =
  typeof PutAccessControlRuleRequest.Type;

export const AccessControlRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(AccessControlRuleName),
    Effect: Schema_optionalKey(AccessControlRuleEffect),
    Description: Schema_optionalKey(AccessControlRuleDescription),
    IpRanges: Schema_optionalKey(
      Schema_Array(IpRange).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1024),
      ),
    ),
    NotIpRanges: Schema_optionalKey(
      Schema_Array(IpRange).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1024),
      ),
    ),
    Actions: Schema_optionalKey(
      Schema_Array(AccessControlRuleAction).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    NotActions: Schema_optionalKey(
      Schema_Array(AccessControlRuleAction).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    UserIds: Schema_optionalKey(
      Schema_Array(WorkMailIdentifier).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    NotUserIds: Schema_optionalKey(
      Schema_Array(WorkMailIdentifier).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    DateCreated: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DateModified: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImpersonationRoleIds: Schema_optionalKey(
      Schema_Array(ImpersonationRoleId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    NotImpersonationRoleIds: Schema_optionalKey(
      Schema_Array(ImpersonationRoleId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "AccessControlRule" }),
);

export type AccessControlRule = typeof AccessControlRule.Type;

export const PutMailboxPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      EntityId: EntityIdentifier,
      GranteeId: EntityIdentifier,
      PermissionValues: Schema_Array(PermissionType),
    }),
);

export type PutMailboxPermissionsRequest =
  typeof PutMailboxPermissionsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    ResourceId: EntityIdentifier,
    Name: Schema_optionalKey(ResourceName),
    BookingOptions: Schema_optionalKey(BookingOptions),
    Description: Schema_optionalKey(NewResourceDescription),
    Type: Schema_optionalKey(ResourceType),
    HiddenFromGlobalAddressList: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateResourceRequest = typeof UpdateResourceRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    UserId: EntityIdentifier,
    Role: Schema_optionalKey(UserRole),
    DisplayName: Schema_optionalKey(UserAttribute),
    FirstName: Schema_optionalKey(UserAttribute),
    LastName: Schema_optionalKey(UserAttribute),
    HiddenFromGlobalAddressList: Schema_optionalKey(Schema_Boolean),
    Initials: Schema_optionalKey(UserAttribute),
    Telephone: Schema_optionalKey(UserAttribute),
    Street: Schema_optionalKey(UserAttribute),
    JobTitle: Schema_optionalKey(UserAttribute),
    City: Schema_optionalKey(UserAttribute),
    Company: Schema_optionalKey(UserAttribute),
    ZipCode: Schema_optionalKey(UserAttribute),
    Department: Schema_optionalKey(UserAttribute),
    Country: Schema_optionalKey(UserAttribute),
    Office: Schema_optionalKey(UserAttribute),
    IdentityProviderUserId: Schema_optionalKey(IdentityProviderUserIdForUpdate),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const EwsAvailabilityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EwsEndpoint: Url,
    EwsUsername: ExternalUserName,
    EwsPassword: Password,
  }).annotate({ identifier: "EwsAvailabilityProvider" }),
);

export type EwsAvailabilityProvider = typeof EwsAvailabilityProvider.Type;

export const RedactedEwsAvailabilityProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EwsEndpoint: Schema_optionalKey(Url),
      EwsUsername: Schema_optionalKey(ExternalUserName),
    }).annotate({ identifier: "RedactedEwsAvailabilityProvider" }),
);

export type RedactedEwsAvailabilityProvider =
  typeof RedactedEwsAvailabilityProvider.Type;

export const LambdaAvailabilityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LambdaArn: LambdaArn,
  }).annotate({ identifier: "LambdaAvailabilityProvider" }),
);

export type LambdaAvailabilityProvider = typeof LambdaAvailabilityProvider.Type;

export const ImpersonationMatchedRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImpersonationRuleId: Schema_optionalKey(ImpersonationRuleId),
    Name: Schema_optionalKey(ImpersonationRuleName),
  }).annotate({ identifier: "ImpersonationMatchedRule" }),
);

export type ImpersonationMatchedRule = typeof ImpersonationMatchedRule.Type;

export const ImpersonationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImpersonationRuleId: ImpersonationRuleId,
    Name: Schema_optionalKey(ImpersonationRuleName),
    Description: Schema_optionalKey(ImpersonationRuleDescription),
    Effect: AccessEffect,
    TargetUsers: Schema_optionalKey(
      Schema_Array(EntityIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    NotTargetUsers: Schema_optionalKey(
      Schema_Array(EntityIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "ImpersonationRule" }),
);

export type ImpersonationRule = typeof ImpersonationRule.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    HostedZoneId: Schema_optionalKey(HostedZoneId),
  }).annotate({ identifier: "Domain" }),
);

export type Domain = typeof Domain.Type;

export const PersonalAccessTokenConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: PersonalAccessTokenConfigurationStatus,
      LifetimeInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(3653).annotate({
            expected: "a value less than or equal to 3653",
          }),
        ),
      ),
    }).annotate({ identifier: "PersonalAccessTokenConfiguration" }),
  );

export type PersonalAccessTokenConfiguration =
  typeof PersonalAccessTokenConfiguration.Type;

export const FolderConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: FolderName,
    Action: RetentionAction,
    Period: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(730).annotate({
          expected: "a value less than or equal to 730",
        }),
      ),
    ),
  }).annotate({ identifier: "FolderConfiguration" }),
);

export type FolderConfiguration = typeof FolderConfiguration.Type;

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(String1),
    Name: Schema_optionalKey(String1),
    Type: Schema_optionalKey(MemberType),
    State: Schema_optionalKey(EntityState),
    EnabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisabledDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Member" }),
);

export type Member = typeof Member.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GranteeId: WorkMailIdentifier,
    GranteeType: MemberType,
    PermissionValues: Schema_Array(PermissionType),
  }).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const Delegate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: String1,
    Type: MemberType,
  }).annotate({ identifier: "Delegate" }),
);

export type Delegate = typeof Delegate.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ListUsersFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UsernamePrefix: Schema_optionalKey(String1),
    DisplayNamePrefix: Schema_optionalKey(UserAttribute),
    PrimaryEmailPrefix: Schema_optionalKey(String1),
    State: Schema_optionalKey(EntityState),
    IdentityProviderUserIdPrefix: Schema_optionalKey(
      IdentityProviderUserIdPrefix,
    ),
  }).annotate({ identifier: "ListUsersFilters" }),
);

export type ListUsersFilters = typeof ListUsersFilters.Type;

export const GetMailDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Records: Schema_optionalKey(Schema_Array(DnsRecord)),
    IsTestDomain: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    IsDefault: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    OwnershipVerificationStatus: Schema_optionalKey(
      DnsRecordVerificationStatus,
    ),
    DkimVerificationStatus: Schema_optionalKey(DnsRecordVerificationStatus),
  }),
);

export type GetMailDomainResponse = typeof GetMailDomainResponse.Type;

export const ListGroupsForEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    EntityId: EntityIdentifier,
    Filters: Schema_optionalKey(ListGroupsForEntityFilters),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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

export type ListGroupsForEntityRequest = typeof ListGroupsForEntityRequest.Type;

export const ListMailDomainsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MailDomains: Schema_optionalKey(Schema_Array(MailDomainSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListMailDomainsResponse = typeof ListMailDomainsResponse.Type;

export const ListGroupsForEntityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Groups: Schema_optionalKey(Schema_Array(GroupIdentifier)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListGroupsForEntityResponse =
  typeof ListGroupsForEntityResponse.Type;

export const ListImpersonationRolesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Roles: Schema_optionalKey(
        Schema_Array(ImpersonationRole).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListImpersonationRolesResponse =
  typeof ListImpersonationRolesResponse.Type;

export const GetMobileDeviceAccessEffectResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Effect: Schema_optionalKey(MobileDeviceAccessRuleEffect),
      MatchedRules: Schema_optionalKey(
        Schema_Array(MobileDeviceAccessMatchedRule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type GetMobileDeviceAccessEffectResponse =
  typeof GetMobileDeviceAccessEffectResponse.Type;

export const ListMobileDeviceAccessRulesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Rules: Schema_optionalKey(
        Schema_Array(MobileDeviceAccessRule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type ListMobileDeviceAccessRulesResponse =
  typeof ListMobileDeviceAccessRulesResponse.Type;

export const ListOrganizationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationSummaries: Schema_optionalKey(
      Schema_Array(OrganizationSummary),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListOrganizationsResponse = typeof ListOrganizationsResponse.Type;

export const ListMobileDeviceAccessOverridesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Overrides: Schema_optionalKey(Schema_Array(MobileDeviceAccessOverride)),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListMobileDeviceAccessOverridesResponse =
  typeof ListMobileDeviceAccessOverridesResponse.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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
    Filters: Schema_optionalKey(ListGroupsFilters),
  }),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Groups: Schema_optionalKey(Schema_Array(Group)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListGroupsResponse = typeof ListGroupsResponse.Type;

export const ListResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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
    Filters: Schema_optionalKey(ListResourcesFilters),
  }),
);

export type ListResourcesRequest = typeof ListResourcesRequest.Type;

export const ListResourcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resources: Schema_optionalKey(Schema_Array(Resource)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListResourcesResponse = typeof ListResourcesResponse.Type;

export const ListMailboxExportJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Jobs: Schema_optionalKey(Schema_Array(MailboxExportJob)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListMailboxExportJobsResponse =
  typeof ListMailboxExportJobsResponse.Type;

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Users: Schema_optionalKey(Schema_Array(User)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const ListPersonalAccessTokensResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      PersonalAccessTokenSummaries: Schema_optionalKey(
        Schema_Array(PersonalAccessTokenSummary),
      ),
    }),
  );

export type ListPersonalAccessTokensResponse =
  typeof ListPersonalAccessTokensResponse.Type;

export const ListAccessControlRulesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Rules: Schema_optionalKey(
        Schema_Array(AccessControlRule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    }),
);

export type ListAccessControlRulesResponse =
  typeof ListAccessControlRulesResponse.Type;

export const CreateAvailabilityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(IdempotencyClientToken),
      OrganizationId: OrganizationId,
      DomainName: DomainName,
      EwsProvider: Schema_optionalKey(EwsAvailabilityProvider),
      LambdaProvider: Schema_optionalKey(LambdaAvailabilityProvider),
    }),
  );

export type CreateAvailabilityConfigurationRequest =
  typeof CreateAvailabilityConfigurationRequest.Type;

export const TestAvailabilityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      DomainName: Schema_optionalKey(DomainName),
      EwsProvider: Schema_optionalKey(EwsAvailabilityProvider),
      LambdaProvider: Schema_optionalKey(LambdaAvailabilityProvider),
    }),
  );

export type TestAvailabilityConfigurationRequest =
  typeof TestAvailabilityConfigurationRequest.Type;

export const UpdateAvailabilityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      DomainName: DomainName,
      EwsProvider: Schema_optionalKey(EwsAvailabilityProvider),
      LambdaProvider: Schema_optionalKey(LambdaAvailabilityProvider),
    }),
  );

export type UpdateAvailabilityConfigurationRequest =
  typeof UpdateAvailabilityConfigurationRequest.Type;

export const AvailabilityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_optionalKey(DomainName),
    ProviderType: Schema_optionalKey(AvailabilityProviderType),
    EwsProvider: Schema_optionalKey(RedactedEwsAvailabilityProvider),
    LambdaProvider: Schema_optionalKey(LambdaAvailabilityProvider),
    DateCreated: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DateModified: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AvailabilityConfiguration" }),
);

export type AvailabilityConfiguration = typeof AvailabilityConfiguration.Type;

export const GetImpersonationRoleEffectResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(ImpersonationRoleType),
      Effect: Schema_optionalKey(AccessEffect),
      MatchedRules: Schema_optionalKey(
        Schema_Array(ImpersonationMatchedRule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type GetImpersonationRoleEffectResponse =
  typeof GetImpersonationRoleEffectResponse.Type;

export const CreateImpersonationRoleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(IdempotencyClientToken),
      OrganizationId: OrganizationId,
      Name: ImpersonationRoleName,
      Type: ImpersonationRoleType,
      Description: Schema_optionalKey(ImpersonationRoleDescription),
      Rules: Schema_Array(ImpersonationRule).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    }),
);

export type CreateImpersonationRoleRequest =
  typeof CreateImpersonationRoleRequest.Type;

export const GetImpersonationRoleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ImpersonationRoleId: Schema_optionalKey(ImpersonationRoleId),
      Name: Schema_optionalKey(ImpersonationRoleName),
      Type: Schema_optionalKey(ImpersonationRoleType),
      Description: Schema_optionalKey(ImpersonationRoleDescription),
      Rules: Schema_optionalKey(
        Schema_Array(ImpersonationRule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      DateCreated: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DateModified: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type GetImpersonationRoleResponse =
  typeof GetImpersonationRoleResponse.Type;

export const UpdateImpersonationRoleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      ImpersonationRoleId: ImpersonationRoleId,
      Name: ImpersonationRoleName,
      Type: ImpersonationRoleType,
      Description: Schema_optionalKey(ImpersonationRoleDescription),
      Rules: Schema_Array(ImpersonationRule).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    }),
);

export type UpdateImpersonationRoleRequest =
  typeof UpdateImpersonationRoleRequest.Type;

export const CreateOrganizationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    Alias: OrganizationName,
    ClientToken: Schema_optionalKey(IdempotencyClientToken),
    Domains: Schema_optionalKey(
      Schema_Array(Domain).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
    ),
    KmsKeyArn: Schema_optionalKey(KmsKeyArn),
    EnableInteroperability: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type CreateOrganizationRequest = typeof CreateOrganizationRequest.Type;

export const DescribeIdentityProviderConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationMode: Schema_optionalKey(
        IdentityProviderAuthenticationMode,
      ),
      IdentityCenterConfiguration: Schema_optionalKey(
        IdentityCenterConfiguration,
      ),
      PersonalAccessTokenConfiguration: Schema_optionalKey(
        PersonalAccessTokenConfiguration,
      ),
    }),
  );

export type DescribeIdentityProviderConfigurationResponse =
  typeof DescribeIdentityProviderConfigurationResponse.Type;

export const PutIdentityProviderConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationId: OrganizationId,
      AuthenticationMode: IdentityProviderAuthenticationMode,
      IdentityCenterConfiguration: IdentityCenterConfiguration,
      PersonalAccessTokenConfiguration: PersonalAccessTokenConfiguration,
    }),
  );

export type PutIdentityProviderConfigurationRequest =
  typeof PutIdentityProviderConfigurationRequest.Type;

export const GetDefaultRetentionPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(ShortString),
      Name: Schema_optionalKey(ShortString),
      Description: Schema_optionalKey(String1),
      FolderConfigurations: Schema_optionalKey(
        Schema_Array(FolderConfiguration),
      ),
    }),
  );

export type GetDefaultRetentionPolicyResponse =
  typeof GetDefaultRetentionPolicyResponse.Type;

export const PutRetentionPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    Id: Schema_optionalKey(ShortString),
    Name: ShortString,
    Description: Schema_optionalKey(PolicyDescription),
    FolderConfigurations: Schema_Array(FolderConfiguration),
  }),
);

export type PutRetentionPolicyRequest = typeof PutRetentionPolicyRequest.Type;

export const ListGroupMembersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Members: Schema_optionalKey(Schema_Array(Member)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListGroupMembersResponse = typeof ListGroupMembersResponse.Type;

export const ListMailboxPermissionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Permissions: Schema_optionalKey(Schema_Array(Permission)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListMailboxPermissionsResponse =
  typeof ListMailboxPermissionsResponse.Type;

export const ListResourceDelegatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Delegates: Schema_optionalKey(Schema_Array(Delegate)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListResourceDelegatesResponse =
  typeof ListResourceDelegatesResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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
    Filters: Schema_optionalKey(ListUsersFilters),
  }),
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const ListAvailabilityConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AvailabilityConfigurations: Schema_optionalKey(
        Schema_Array(AvailabilityConfiguration),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAvailabilityConfigurationsResponse =
  typeof ListAvailabilityConfigurationsResponse.Type;
