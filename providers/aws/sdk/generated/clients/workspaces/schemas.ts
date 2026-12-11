// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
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
  Json as Schema_Json,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^link-.{8,24}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^wsca-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(d-[0-9a-f]{8,63}$)|(wsd-[0-9a-z]{8,63}$)$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^wsipg-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ws-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^wsa-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_./()\\\\-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_./() -]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^wsi-[0-9a-z]{9,63}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-0-9a-z]{1,31}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(http|https):\\/\\/\\S+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[.0-9a-zA-Z\\-]{1,255}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^wsb-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\\.([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\\.0\\.0)(\\/(16$))$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}|AMAZON$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_.\\s-]{1,64}$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_()][a-zA-Z0-9_.()-]{1,63}$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^wspool-[0-9a-z]{9}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^ami-([a-f0-9]{8}|[a-f0-9]{17})$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(subnet-([0-9a-f]{8}|[0-9a-f]{17}))$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]{0,7}:[A-Za-z0-9][A-za-z0-9_/.-]{0,62}:[A-za-z0-9_/.-]{0,63}:[A-za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.\\\\-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|[0-9a-fA-F]{1,4}(?::[0-9a-fA-F]{1,4}){0,6}::[0-9a-fA-F]{1,4}$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_./()!*'-]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{2}_[A-Z]{2}$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^import-ami-([a-zA-Z0-9]{8}|[a-zA-Z0-9]{17})$", "u"),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):image\\/[a-z0-9-_]+\\/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?-_]{0,64}$", "u"),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(sg-([0-9a-f]{8}|[0-9a-f]{17}))$", "u"),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^i-[a-f0-9]{8}(?:[a-f0-9]{9})?$", "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_.-]+$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_0-9]+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,100}$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]{0,7}:secretsmanager:[A-za-z0-9_/.-]{0,63}:[A-za-z0-9_/.-]{0,63}:secret:[A-Za-z0-9][A-za-z0-9_/.-]{8,519}$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9]+[.-])+([a-zA-Z0-9])+$", "u"),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]{1,1000}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidParameterValuesException = AccessDeniedException;

export type InvalidParameterValuesException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidResourceStateException = AccessDeniedException;

export type InvalidResourceStateException = {
  readonly message?: typeof Schema_String.Type;
};

export const OperationNotSupportedException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
      reason: Schema_optionalKey(Schema_String),
    }),
);

export type OperationNotSupportedException = {
  readonly message?: typeof Schema_String.Type;
  readonly reason?: typeof Schema_String.Type;
};

export const ResourceAssociatedException = AccessDeniedException;

export type ResourceAssociatedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceLimitExceededException = AccessDeniedException;

export type ResourceLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ApplicationNotSupportedException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
  );

export type ApplicationNotSupportedException = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const ComputeNotCompatibleException = ApplicationNotSupportedException;

export type ComputeNotCompatibleException = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const IncompatibleApplicationsException =
  ApplicationNotSupportedException;

export type IncompatibleApplicationsException = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const OperatingSystemNotCompatibleException =
  ApplicationNotSupportedException;

export type OperatingSystemNotCompatibleException = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const ResourceAlreadyExistsException = AccessDeniedException;

export type ResourceAlreadyExistsException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceCreationFailedException = AccessDeniedException;

export type ResourceCreationFailedException = {
  readonly message?: typeof Schema_String.Type;
};

export const DescribeAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type DescribeAccountRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const OperationInProgressException = AccessDeniedException;

export type OperationInProgressException = {
  readonly message?: typeof Schema_String.Type;
};

export const ModifyAccountResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ModifyAccountResult = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidParameterCombinationException = AccessDeniedException;

export type InvalidParameterCombinationException = {
  readonly message?: typeof Schema_String.Type;
};

export const UnsupportedWorkspaceConfigurationException = AccessDeniedException;

export type UnsupportedWorkspaceConfigurationException = {
  readonly message?: typeof Schema_String.Type;
};

export const UnsupportedNetworkConfigurationException = AccessDeniedException;

export type UnsupportedNetworkConfigurationException = {
  readonly message?: typeof Schema_String.Type;
};

export const WorkspacesDefaultRoleNotFoundException = AccessDeniedException;

export type WorkspacesDefaultRoleNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const LinkId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "LinkId" })),
);

export type LinkId = typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "ClientToken" })),
);

export type ClientToken = typeof Schema_String.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof Schema_String.Type;

export const ConnectionAliasId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(13),
    Schema_isMaxCodePoints(68),
    schemaPattern_3.annotate({ identifier: "ConnectionAliasId" }),
  ),
);

export type ConnectionAliasId = typeof Schema_String.Type;

export const ConnectionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20),
    schemaPattern_4.annotate({ identifier: "ConnectionIdentifier" }),
  ),
);

export type ConnectionIdentifier = typeof Schema_String.Type;

export const DirectoryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(65),
    schemaPattern_5.annotate({ identifier: "DirectoryId" }),
  ),
);

export type DirectoryId = typeof Schema_String.Type;

export const IpGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "IpGroupId" })),
);

export type IpGroupId = typeof Schema_String.Type;

export const WorkspaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "WorkspaceId" })),
);

export type WorkspaceId = typeof Schema_String.Type;

export const WorkSpaceApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_8.annotate({ identifier: "WorkSpaceApplicationId" }),
  ),
);

export type WorkSpaceApplicationId = typeof Schema_String.Type;

export const IpRuleItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipRule: Schema_optionalKey(Schema_String),
    ruleDesc: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "IpRuleItem" }),
);

export type IpRuleItem = {
  readonly ipRule?: typeof Schema_String.Type;
  readonly ruleDesc?: typeof Schema_String.Type;
};

export const WorkspaceImageName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "WorkspaceImageName" }),
  ),
);

export type WorkspaceImageName = typeof Schema_String.Type;

export const WorkspaceImageDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "WorkspaceImageDescription" }),
  ),
);

export type WorkspaceImageDescription = typeof Schema_String.Type;

export const WorkspaceImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "WorkspaceImageId" }),
  ),
);

export type WorkspaceImageId = typeof Schema_String.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(31),
    schemaPattern_12.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Schema_String.Type;

export const AwsAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_13.annotate({ identifier: "AwsAccount" })),
);

export type AwsAccount = typeof Schema_String.Type;

export const AddInName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_14.annotate({ identifier: "AddInName" }),
  ),
);

export type AddInName = typeof Schema_String.Type;

export const AddInUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_15.annotate({ identifier: "AddInUrl" }),
  ),
);

export type AddInUrl = typeof Schema_String.Type;

export const AmazonUuid = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_16.annotate({ identifier: "AmazonUuid" }),
  ),
);

export type AmazonUuid = typeof Schema_String.Type;

export const ConnectionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_17.annotate({ identifier: "ConnectionString" }),
  ),
);

export type ConnectionString = typeof Schema_String.Type;

export const WorkspaceBundleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "WorkspaceBundleName" }),
  ),
);

export type WorkspaceBundleName = typeof Schema_String.Type;

export const WorkspaceBundleDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_10.annotate({ identifier: "WorkspaceBundleDescription" }),
  ),
);

export type WorkspaceBundleDescription = typeof Schema_String.Type;

export const WorkspaceImageState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("PENDING"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "WorkspaceImageState" }),
);

export type WorkspaceImageState = "AVAILABLE" | "PENDING" | "ERROR";

export const WorkspaceImageRequiredTenancy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DEFAULT"),
      Schema_Literal("DEDICATED"),
    ]).annotate({ identifier: "WorkspaceImageRequiredTenancy" }),
);

export type WorkspaceImageRequiredTenancy = "DEFAULT" | "DEDICATED";

export const WorkspacesPoolName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_18.annotate({ identifier: "WorkspacesPoolName" }),
  ),
);

export type WorkspacesPoolName = typeof Schema_String.Type;

export const UpdateDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_10.annotate({ identifier: "UpdateDescription" }),
  ),
);

export type UpdateDescription = typeof Schema_String.Type;

export const BundleId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_19.annotate({ identifier: "BundleId" })),
);

export type BundleId = typeof Schema_String.Type;

export const Capacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DesiredUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "Capacity" }),
);

export type Capacity = {
  readonly DesiredUserSessions: typeof Schema_Number.Type;
};

export const TimeoutSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisconnectTimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(36000).annotate({
          expected: "a value less than or equal to 36000",
        }),
      ),
    ),
    IdleDisconnectTimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(36000).annotate({
          expected: "a value less than or equal to 36000",
        }),
      ),
    ),
    MaxUserDurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(600).annotate({
          expected: "a value greater than or equal to 600",
        }),
        Schema_isLessThanOrEqualTo(432000).annotate({
          expected: "a value less than or equal to 432000",
        }),
      ),
    ),
  }).annotate({ identifier: "TimeoutSettings" }),
);

export type TimeoutSettings = {
  readonly DisconnectTimeoutInSeconds?: typeof Schema_Number.Type;
  readonly IdleDisconnectTimeoutInSeconds?: typeof Schema_Number.Type;
  readonly MaxUserDurationInSeconds?: typeof Schema_Number.Type;
};

export const PoolsRunningMode: Schema_Codec<PoolsRunningMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("AUTO_STOP"),
      Schema_Literal("ALWAYS_ON"),
    ]).annotate({ identifier: "PoolsRunningMode" }),
  );

export type PoolsRunningMode = "AUTO_STOP" | "ALWAYS_ON";

export const ClientDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DeviceTypeWindows"),
    Schema_Literal("DeviceTypeOsx"),
    Schema_Literal("DeviceTypeAndroid"),
    Schema_Literal("DeviceTypeIos"),
    Schema_Literal("DeviceTypeLinux"),
    Schema_Literal("DeviceTypeWeb"),
  ]).annotate({ identifier: "ClientDeviceType" }),
);

export type ClientDeviceType =
  | "DeviceTypeWindows"
  | "DeviceTypeOsx"
  | "DeviceTypeAndroid"
  | "DeviceTypeIos"
  | "DeviceTypeLinux"
  | "DeviceTypeWeb";

export const DedicatedTenancySupportResultEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ENABLED"),
      Schema_Literal("DISABLED"),
    ]).annotate({ identifier: "DedicatedTenancySupportResultEnum" }),
  );

export type DedicatedTenancySupportResultEnum = "ENABLED" | "DISABLED";

export const DedicatedTenancyManagementCidrRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_20.annotate({
        identifier: "DedicatedTenancyManagementCidrRange",
      }),
    ),
  );

export type DedicatedTenancyManagementCidrRange = typeof Schema_String.Type;

export const DedicatedTenancyAccountType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("SOURCE_ACCOUNT"),
      Schema_Literal("TARGET_ACCOUNT"),
    ]).annotate({ identifier: "DedicatedTenancyAccountType" }),
);

export type DedicatedTenancyAccountType = "SOURCE_ACCOUNT" | "TARGET_ACCOUNT";

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof Schema_String.Type;

export const ApplicationAssociatedResourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("WORKSPACE"),
      Schema_Literal("BUNDLE"),
      Schema_Literal("IMAGE"),
    ]).annotate({ identifier: "ApplicationAssociatedResourceType" }),
  );

export type ApplicationAssociatedResourceType =
  | "WORKSPACE"
  | "BUNDLE"
  | "IMAGE";

export const Compute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VALUE"),
    Schema_Literal("STANDARD"),
    Schema_Literal("PERFORMANCE"),
    Schema_Literal("POWER"),
    Schema_Literal("GRAPHICS"),
    Schema_Literal("POWERPRO"),
    Schema_Literal("GENERALPURPOSE_4XLARGE"),
    Schema_Literal("GENERALPURPOSE_8XLARGE"),
    Schema_Literal("GRAPHICSPRO"),
    Schema_Literal("GRAPHICS_G4DN"),
    Schema_Literal("GRAPHICSPRO_G4DN"),
    Schema_Literal("GRAPHICS_G6_XLARGE"),
    Schema_Literal("GRAPHICS_G6_2XLARGE"),
    Schema_Literal("GRAPHICS_G6_4XLARGE"),
    Schema_Literal("GRAPHICS_G6_8XLARGE"),
    Schema_Literal("GRAPHICS_G6_16XLARGE"),
    Schema_Literal("GRAPHICS_GR6_4XLARGE"),
    Schema_Literal("GRAPHICS_GR6_8XLARGE"),
    Schema_Literal("GRAPHICS_G6F_LARGE"),
    Schema_Literal("GRAPHICS_G6F_XLARGE"),
    Schema_Literal("GRAPHICS_G6F_2XLARGE"),
    Schema_Literal("GRAPHICS_G6F_4XLARGE"),
    Schema_Literal("GRAPHICS_GR6F_4XLARGE"),
    Schema_Literal("GRAPHICS_G7_2XLARGE"),
    Schema_Literal("GRAPHICS_G7_4XLARGE"),
    Schema_Literal("GRAPHICS_G7_8XLARGE"),
    Schema_Literal("GRAPHICS_G7_12XLARGE"),
  ]).annotate({ identifier: "Compute" }),
);

export type Compute =
  | "VALUE"
  | "STANDARD"
  | "PERFORMANCE"
  | "POWER"
  | "GRAPHICS"
  | "POWERPRO"
  | "GENERALPURPOSE_4XLARGE"
  | "GENERALPURPOSE_8XLARGE"
  | "GRAPHICSPRO"
  | "GRAPHICS_G4DN"
  | "GRAPHICSPRO_G4DN"
  | "GRAPHICS_G6_XLARGE"
  | "GRAPHICS_G6_2XLARGE"
  | "GRAPHICS_G6_4XLARGE"
  | "GRAPHICS_G6_8XLARGE"
  | "GRAPHICS_G6_16XLARGE"
  | "GRAPHICS_GR6_4XLARGE"
  | "GRAPHICS_GR6_8XLARGE"
  | "GRAPHICS_G6F_LARGE"
  | "GRAPHICS_G6F_XLARGE"
  | "GRAPHICS_G6F_2XLARGE"
  | "GRAPHICS_G6F_4XLARGE"
  | "GRAPHICS_GR6F_4XLARGE"
  | "GRAPHICS_G7_2XLARGE"
  | "GRAPHICS_G7_4XLARGE"
  | "GRAPHICS_G7_8XLARGE"
  | "GRAPHICS_G7_12XLARGE";

export const WorkSpaceApplicationLicenseType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("LICENSED"),
      Schema_Literal("UNLICENSED"),
    ]).annotate({ identifier: "WorkSpaceApplicationLicenseType" }),
);

export type WorkSpaceApplicationLicenseType = "LICENSED" | "UNLICENSED";

export const OperatingSystemName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AMAZON_LINUX_2"),
    Schema_Literal("UBUNTU_18_04"),
    Schema_Literal("UBUNTU_20_04"),
    Schema_Literal("UBUNTU_22_04"),
    Schema_Literal("UNKNOWN"),
    Schema_Literal("WINDOWS_10"),
    Schema_Literal("WINDOWS_11"),
    Schema_Literal("WINDOWS_7"),
    Schema_Literal("WINDOWS_SERVER_2016"),
    Schema_Literal("WINDOWS_SERVER_2019"),
    Schema_Literal("WINDOWS_SERVER_2022"),
    Schema_Literal("WINDOWS_SERVER_2025"),
    Schema_Literal("RHEL_8"),
    Schema_Literal("ROCKY_8"),
  ]).annotate({ identifier: "OperatingSystemName" }),
);

export type OperatingSystemName =
  | "AMAZON_LINUX_2"
  | "UBUNTU_18_04"
  | "UBUNTU_20_04"
  | "UBUNTU_22_04"
  | "UNKNOWN"
  | "WINDOWS_10"
  | "WINDOWS_11"
  | "WINDOWS_7"
  | "WINDOWS_SERVER_2016"
  | "WINDOWS_SERVER_2019"
  | "WINDOWS_SERVER_2022"
  | "WINDOWS_SERVER_2025"
  | "RHEL_8"
  | "ROCKY_8";

export const WorkSpaceApplicationOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_21.annotate({ identifier: "WorkSpaceApplicationOwner" }),
  ),
);

export type WorkSpaceApplicationOwner = typeof Schema_String.Type;

export const BundleAssociatedResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("APPLICATION").annotate({
      identifier: "BundleAssociatedResourceType",
    }),
);

export type BundleAssociatedResourceType = "APPLICATION";

export const InfrastructureConfigurationArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_22.annotate({
        identifier: "InfrastructureConfigurationArn",
      }),
    ),
);

export type InfrastructureConfigurationArn = typeof Schema_String.Type;

export const CustomWorkspaceImageImportState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PENDING"),
      Schema_Literal("IN_PROGRESS"),
      Schema_Literal("PROCESSING_SOURCE_IMAGE"),
      Schema_Literal("IMAGE_TESTING_START"),
      Schema_Literal("UPDATING_OPERATING_SYSTEM"),
      Schema_Literal("IMAGE_COMPATIBILITY_CHECKING"),
      Schema_Literal("IMAGE_TESTING_GENERALIZATION"),
      Schema_Literal("CREATING_TEST_INSTANCE"),
      Schema_Literal("INSTALLING_COMPONENTS"),
      Schema_Literal("GENERALIZING"),
      Schema_Literal("VALIDATING"),
      Schema_Literal("PUBLISHING"),
      Schema_Literal("COMPLETED"),
      Schema_Literal("ERROR"),
    ]).annotate({ identifier: "CustomWorkspaceImageImportState" }),
);

export type CustomWorkspaceImageImportState =
  | "PENDING"
  | "IN_PROGRESS"
  | "PROCESSING_SOURCE_IMAGE"
  | "IMAGE_TESTING_START"
  | "UPDATING_OPERATING_SYSTEM"
  | "IMAGE_COMPATIBILITY_CHECKING"
  | "IMAGE_TESTING_GENERALIZATION"
  | "CREATING_TEST_INSTANCE"
  | "INSTALLING_COMPONENTS"
  | "GENERALIZING"
  | "VALIDATING"
  | "PUBLISHING"
  | "COMPLETED"
  | "ERROR";

export const WorkflowStateMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000).annotate({
      identifier: "WorkflowStateMessage",
    }),
  ),
);

export type WorkflowStateMessage = typeof Schema_String.Type;

export const ImageAssociatedResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("APPLICATION").annotate({
      identifier: "ImageAssociatedResourceType",
    }),
);

export type ImageAssociatedResourceType = "APPLICATION";

export const WorkSpaceAssociatedResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("APPLICATION").annotate({
      identifier: "WorkSpaceAssociatedResourceType",
    }),
);

export type WorkSpaceAssociatedResourceType = "APPLICATION";

export const WorkspaceDirectoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_23.annotate({ identifier: "WorkspaceDirectoryName" }),
  ),
);

export type WorkspaceDirectoryName = typeof Schema_String.Type;

export const ImageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OWNED"), Schema_Literal("SHARED")]).annotate({
    identifier: "ImageType",
  }),
);

export type ImageType = "OWNED" | "SHARED";

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Snapshot" }),
);

export type Snapshot = {
  readonly SnapshotTime?: typeof Schema_Number.Type;
};

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63).annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof Schema_String.Type;

export const WorkspaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_24.annotate({ identifier: "WorkspaceName" }),
  ),
);

export type WorkspaceName = typeof Schema_String.Type;

export const WorkspacesPoolId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_25.annotate({ identifier: "WorkspacesPoolId" }),
  ),
);

export type WorkspacesPoolId = typeof Schema_String.Type;

export const WorkspacesPoolUserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(128).annotate({
      identifier: "WorkspacesPoolUserId",
    }),
  ),
);

export type WorkspacesPoolUserId = typeof Schema_String.Type;

export const ImageComputeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BASE"),
    Schema_Literal("GRAPHICS_G4DN"),
    Schema_Literal("GRAPHICS_G6"),
    Schema_Literal("GRAPHICS_G7"),
  ]).annotate({ identifier: "ImageComputeType" }),
);

export type ImageComputeType =
  | "BASE"
  | "GRAPHICS_G4DN"
  | "GRAPHICS_G6"
  | "GRAPHICS_G7";

export const CustomImageProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PCOIP"),
    Schema_Literal("DCV"),
    Schema_Literal("BYOP"),
  ]).annotate({ identifier: "CustomImageProtocol" }),
);

export type CustomImageProtocol = "PCOIP" | "DCV" | "BYOP";

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("WINDOWS").annotate({ identifier: "Platform" }),
);

export type Platform = "WINDOWS";

export const OSVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Windows_10"),
    Schema_Literal("Windows_11"),
  ]).annotate({ identifier: "OSVersion" }),
);

export type OSVersion = "Windows_10" | "Windows_11";

export const ImageValidationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOMER_MANAGED"),
    Schema_Literal("SERVICE_MANAGED"),
  ]).annotate({ identifier: "ImageValidationMode" }),
);

export type ImageValidationMode = "CUSTOMER_MANAGED" | "SERVICE_MANAGED";

export const Ec2ImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_26.annotate({ identifier: "Ec2ImageId" })),
);

export type Ec2ImageId = typeof Schema_String.Type;

export const WorkspaceImageIngestionProcess = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("BYOL_REGULAR"),
      Schema_Literal("BYOL_GRAPHICS"),
      Schema_Literal("BYOL_GRAPHICSPRO"),
      Schema_Literal("BYOL_GRAPHICS_G4DN"),
      Schema_Literal("BYOL_REGULAR_WSP"),
      Schema_Literal("BYOL_GRAPHICS_G4DN_WSP"),
      Schema_Literal("BYOL_REGULAR_BYOP"),
      Schema_Literal("BYOL_GRAPHICS_G4DN_BYOP"),
    ]).annotate({ identifier: "WorkspaceImageIngestionProcess" }),
);

export type WorkspaceImageIngestionProcess =
  | "BYOL_REGULAR"
  | "BYOL_GRAPHICS"
  | "BYOL_GRAPHICSPRO"
  | "BYOL_GRAPHICS_G4DN"
  | "BYOL_REGULAR_WSP"
  | "BYOL_GRAPHICS_G4DN_WSP"
  | "BYOL_REGULAR_BYOP"
  | "BYOL_GRAPHICS_G4DN_BYOP";

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Microsoft_Office_2016"),
    Schema_Literal("Microsoft_Office_2019"),
  ]).annotate({ identifier: "Application" }),
);

export type Application = "Microsoft_Office_2016" | "Microsoft_Office_2019";

export const AccountLinkStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LINKED"),
    Schema_Literal("LINKING_FAILED"),
    Schema_Literal("LINK_NOT_FOUND"),
    Schema_Literal("PENDING_ACCEPTANCE_BY_TARGET_ACCOUNT"),
    Schema_Literal("REJECTED"),
  ]).annotate({ identifier: "AccountLinkStatusEnum" }),
);

export type AccountLinkStatusEnum =
  | "LINKED"
  | "LINKING_FAILED"
  | "LINK_NOT_FOUND"
  | "PENDING_ACCEPTANCE_BY_TARGET_ACCOUNT"
  | "REJECTED";

export const ManagementCidrRangeConstraint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_27.annotate({
        identifier: "ManagementCidrRangeConstraint",
      }),
    ),
);

export type ManagementCidrRangeConstraint = typeof Schema_String.Type;

export const DedicatedTenancySupportEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("ENABLED").annotate({
      identifier: "DedicatedTenancySupportEnum",
    }),
);

export type DedicatedTenancySupportEnum = "ENABLED";

export const DeletableCertificateBasedAuthProperty =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal(
      "CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN",
    ).annotate({ identifier: "DeletableCertificateBasedAuthProperty" }),
  );

export type DeletableCertificateBasedAuthProperty =
  "CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN";

export const EndpointEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STANDARD_TLS"),
    Schema_Literal("FIPS_VALIDATED"),
  ]).annotate({ identifier: "EndpointEncryptionMode" }),
);

export type EndpointEncryptionMode = "STANDARD_TLS" | "FIPS_VALIDATED";

export const DeletableSamlProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SAML_PROPERTIES_USER_ACCESS_URL"),
    Schema_Literal("SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME"),
  ]).annotate({ identifier: "DeletableSamlProperty" }),
);

export type DeletableSamlProperty =
  | "SAML_PROPERTIES_USER_ACCESS_URL"
  | "SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME";

export const DataReplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NO_REPLICATION"),
    Schema_Literal("PRIMARY_AS_SOURCE"),
  ]).annotate({ identifier: "DataReplication" }),
);

export type DataReplication = "NO_REPLICATION" | "PRIMARY_AS_SOURCE";

export const TargetWorkspaceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("ADMIN_MAINTENANCE"),
  ]).annotate({ identifier: "TargetWorkspaceState" }),
);

export type TargetWorkspaceState = "AVAILABLE" | "ADMIN_MAINTENANCE";

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(15),
    Schema_isMaxCodePoints(24),
    schemaPattern_28.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof Schema_String.Type;

export const Tenancy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEDICATED"),
    Schema_Literal("SHARED"),
  ]).annotate({ identifier: "Tenancy" }),
);

export type Tenancy = "DEDICATED" | "SHARED";

export const WorkspaceDirectoryDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_29.annotate({
        identifier: "WorkspaceDirectoryDescription",
      }),
    ),
);

export type WorkspaceDirectoryDescription = typeof Schema_String.Type;

export const UserIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOMER_MANAGED"),
    Schema_Literal("AWS_DIRECTORY_SERVICE"),
    Schema_Literal("AWS_IAM_IDENTITY_CENTER"),
  ]).annotate({ identifier: "UserIdentityType" }),
);

export type UserIdentityType =
  | "CUSTOMER_MANAGED"
  | "AWS_DIRECTORY_SERVICE"
  | "AWS_IAM_IDENTITY_CENTER";

export const ARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_30.annotate({ identifier: "ARN" })),
);

export type ARN = typeof Schema_String.Type;

export const WorkspaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PERSONAL"), Schema_Literal("POOLS")]).annotate({
    identifier: "WorkspaceType",
  }),
);

export type WorkspaceType = "PERSONAL" | "POOLS";

export const WorkspaceDirectoryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGISTERING"),
    Schema_Literal("REGISTERED"),
    Schema_Literal("DEREGISTERING"),
    Schema_Literal("DEREGISTERED"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "WorkspaceDirectoryState" }),
);

export type WorkspaceDirectoryState =
  | "REGISTERING"
  | "REGISTERED"
  | "DEREGISTERING"
  | "DEREGISTERED"
  | "ERROR";

export const AssociationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_INSTALL"),
    Schema_Literal("PENDING_INSTALL_DEPLOYMENT"),
    Schema_Literal("PENDING_UNINSTALL"),
    Schema_Literal("PENDING_UNINSTALL_DEPLOYMENT"),
    Schema_Literal("INSTALLING"),
    Schema_Literal("UNINSTALLING"),
    Schema_Literal("ERROR"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("REMOVED"),
  ]).annotate({ identifier: "AssociationState" }),
);

export type AssociationState =
  | "PENDING_INSTALL"
  | "PENDING_INSTALL_DEPLOYMENT"
  | "PENDING_UNINSTALL"
  | "PENDING_UNINSTALL_DEPLOYMENT"
  | "INSTALLING"
  | "UNINSTALLING"
  | "ERROR"
  | "COMPLETED"
  | "REMOVED";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(127).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const WorkspaceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("IMPAIRED"),
    Schema_Literal("UNHEALTHY"),
    Schema_Literal("REBOOTING"),
    Schema_Literal("STARTING"),
    Schema_Literal("REBUILDING"),
    Schema_Literal("RESTORING"),
    Schema_Literal("MAINTENANCE"),
    Schema_Literal("ADMIN_MAINTENANCE"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("UPDATING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "WorkspaceState" }),
);

export type WorkspaceState =
  | "PENDING"
  | "AVAILABLE"
  | "IMPAIRED"
  | "UNHEALTHY"
  | "REBOOTING"
  | "STARTING"
  | "REBUILDING"
  | "RESTORING"
  | "MAINTENANCE"
  | "ADMIN_MAINTENANCE"
  | "TERMINATING"
  | "TERMINATED"
  | "SUSPENDED"
  | "UPDATING"
  | "STOPPING"
  | "STOPPED"
  | "ERROR";

export const WorkspaceBundleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("PENDING"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "WorkspaceBundleState" }),
);

export type WorkspaceBundleState = "AVAILABLE" | "PENDING" | "ERROR";

export const BundleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("REGULAR"), Schema_Literal("STANDBY")]).annotate(
    { identifier: "BundleType" },
  ),
);

export type BundleType = "REGULAR" | "STANDBY";

export const OperatingSystemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("WINDOWS"), Schema_Literal("LINUX")]).annotate({
    identifier: "OperatingSystemType",
  }),
);

export type OperatingSystemType = "WINDOWS" | "LINUX";

export const Ipv6Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_31.annotate({ identifier: "Ipv6Address" })),
);

export type Ipv6Address = typeof Schema_String.Type;

export const ApplicationSettingsStatusEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DISABLED"),
      Schema_Literal("ENABLED"),
    ]).annotate({ identifier: "ApplicationSettingsStatusEnum" }),
);

export type ApplicationSettingsStatusEnum = "DISABLED" | "ENABLED";

export const SettingsGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100),
    schemaPattern_32.annotate({ identifier: "SettingsGroup" }),
  ),
);

export type SettingsGroup = typeof Schema_String.Type;

export const CapacityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailableUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    DesiredUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ActualUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ActiveUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "CapacityStatus" }),
);

export type CapacityStatus = {
  readonly AvailableUserSessions: typeof Schema_Number.Type;
  readonly DesiredUserSessions: typeof Schema_Number.Type;
  readonly ActualUserSessions: typeof Schema_Number.Type;
  readonly ActiveUserSessions: typeof Schema_Number.Type;
};

export const WorkspacesPoolState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("STARTING"),
    Schema_Literal("STOPPED"),
    Schema_Literal("STOPPING"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "WorkspacesPoolState" }),
);

export type WorkspacesPoolState =
  | "CREATING"
  | "DELETING"
  | "RUNNING"
  | "STARTING"
  | "STOPPED"
  | "STOPPING"
  | "UPDATING";

export const DedicatedTenancyModificationStateEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PENDING"),
      Schema_Literal("COMPLETED"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "DedicatedTenancyModificationStateEnum" }),
  );

export type DedicatedTenancyModificationStateEnum =
  | "PENDING"
  | "COMPLETED"
  | "FAILED";

export const String2048 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "String2048" }),
  ),
);

export type String2048 = typeof Schema_String.Type;

export const WorkSpaceApplicationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ERROR"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("UNINSTALL_ONLY"),
  ]).annotate({ identifier: "WorkSpaceApplicationState" }),
);

export type WorkSpaceApplicationState =
  | "PENDING"
  | "ERROR"
  | "AVAILABLE"
  | "UNINSTALL_ONLY";

export const ClientUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_15.annotate({ identifier: "ClientUrl" }),
  ),
);

export type ClientUrl = typeof Schema_String.Type;

export const ClientEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(64),
    schemaPattern_33.annotate({ identifier: "ClientEmail" }),
  ),
);

export type ClientEmail = typeof Schema_String.Type;

export const ConnectionAliasState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("CREATED"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "ConnectionAliasState" }),
);

export type ConnectionAliasState = "CREATING" | "CREATED" | "DELETING";

export const Ec2ImportTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(19),
    Schema_isMaxCodePoints(28),
    schemaPattern_35.annotate({ identifier: "Ec2ImportTaskId" }),
  ),
);

export type Ec2ImportTaskId = typeof Schema_String.Type;

export const ImageBuildVersionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_36.annotate({ identifier: "ImageBuildVersionArn" }),
  ),
);

export type ImageBuildVersionArn = typeof Schema_String.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ErrorCode" }),
  ),
);

export type ErrorCode = typeof Schema_String.Type;

export const ImageErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ImageErrorMessage" }),
  ),
);

export type ImageErrorMessage = typeof Schema_String.Type;

export const DescribeWorkspaceDirectoriesFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("USER_IDENTITY_TYPE"),
      Schema_Literal("WORKSPACE_TYPE"),
    ]).annotate({ identifier: "DescribeWorkspaceDirectoriesFilterName" }),
  );

export type DescribeWorkspaceDirectoriesFilterName =
  | "USER_IDENTITY_TYPE"
  | "WORKSPACE_TYPE";

export const DescribeWorkspaceDirectoriesFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_37.annotate({
        identifier: "DescribeWorkspaceDirectoriesFilterValue",
      }),
    ),
  );

export type DescribeWorkspaceDirectoriesFilterValue = typeof Schema_String.Type;

export const RegistrationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20).annotate({ identifier: "RegistrationCode" }),
  ),
);

export type RegistrationCode = typeof Schema_String.Type;

export const WorkspaceDirectoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SIMPLE_AD"),
    Schema_Literal("AD_CONNECTOR"),
    Schema_Literal("CUSTOMER_MANAGED"),
    Schema_Literal("AWS_IAM_IDENTITY_CENTER"),
  ]).annotate({ identifier: "WorkspaceDirectoryType" }),
);

export type WorkspaceDirectoryType =
  | "SIMPLE_AD"
  | "AD_CONNECTOR"
  | "CUSTOMER_MANAGED"
  | "AWS_IAM_IDENTITY_CENTER";

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(11),
    Schema_isMaxCodePoints(20),
    schemaPattern_38.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof Schema_String.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONNECTED"),
    Schema_Literal("DISCONNECTED"),
    Schema_Literal("UNKNOWN"),
  ]).annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = "CONNECTED" | "DISCONNECTED" | "UNKNOWN";

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SAML").annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = "SAML";

export const SessionConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONNECTED"),
    Schema_Literal("NOT_CONNECTED"),
  ]).annotate({ identifier: "SessionConnectionState" }),
);

export type SessionConnectionState = "CONNECTED" | "NOT_CONNECTED";

export const SessionInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_39.annotate({ identifier: "SessionInstanceId" }),
  ),
);

export type SessionInstanceId = typeof Schema_String.Type;

export const DescribeWorkspacesPoolsFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("PoolName").annotate({
      identifier: "DescribeWorkspacesPoolsFilterName",
    }),
  );

export type DescribeWorkspacesPoolsFilterName = "PoolName";

export const DescribeWorkspacesPoolsFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_40.annotate({
        identifier: "DescribeWorkspacesPoolsFilterValue",
      }),
    ),
  );

export type DescribeWorkspacesPoolsFilterValue = typeof Schema_String.Type;

export const DescribeWorkspacesPoolsFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("EQUALS"),
      Schema_Literal("NOTEQUALS"),
      Schema_Literal("CONTAINS"),
      Schema_Literal("NOTCONTAINS"),
    ]).annotate({ identifier: "DescribeWorkspacesPoolsFilterOperator" }),
  );

export type DescribeWorkspacesPoolsFilterOperator =
  | "EQUALS"
  | "NOTEQUALS"
  | "CONTAINS"
  | "NOTCONTAINS";

export const DefaultLogo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1500000).annotate({ identifier: "DefaultLogo" }),
  ),
);

export type DefaultLogo = typeof Schema_String.Type;

export const IosLogo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(447000).annotate({ identifier: "IosLogo" }),
  ),
);

export type IosLogo = typeof Schema_String.Type;

export const Ios2XLogo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1770000).annotate({ identifier: "Ios2XLogo" }),
  ),
);

export type Ios2XLogo = typeof Schema_String.Type;

export const Ios3XLogo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1770000).annotate({ identifier: "Ios3XLogo" }),
  ),
);

export type Ios3XLogo = typeof Schema_String.Type;

export const CertificateBasedAuthStatusEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DISABLED"),
      Schema_Literal("ENABLED"),
    ]).annotate({ identifier: "CertificateBasedAuthStatusEnum" }),
);

export type CertificateBasedAuthStatusEnum = "DISABLED" | "ENABLED";

export const CertificateAuthorityArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(200),
    schemaPattern_41.annotate({ identifier: "CertificateAuthorityArn" }),
  ),
);

export type CertificateAuthorityArn = typeof Schema_String.Type;

export const ReconnectEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "ReconnectEnum" }),
);

export type ReconnectEnum = "ENABLED" | "DISABLED";

export const LogUploadEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "LogUploadEnum" }),
);

export type LogUploadEnum = "ENABLED" | "DISABLED";

export const ClientExperiencePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern_42.annotate({ identifier: "ClientExperiencePolicy" }),
  ),
);

export type ClientExperiencePolicy = typeof Schema_String.Type;

export const SamlStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("ENABLED"),
    Schema_Literal("ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK"),
  ]).annotate({ identifier: "SamlStatusEnum" }),
);

export type SamlStatusEnum =
  | "DISABLED"
  | "ENABLED"
  | "ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK";

export const SamlUserAccessUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(8),
    Schema_isMaxCodePoints(200),
    schemaPattern_15.annotate({ identifier: "SamlUserAccessUrl" }),
  ),
);

export type SamlUserAccessUrl = typeof Schema_String.Type;

export const StreamingExperiencePreferredProtocolEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("TCP"), Schema_Literal("UDP")]).annotate({
      identifier: "StreamingExperiencePreferredProtocolEnum",
    }),
  );

export type StreamingExperiencePreferredProtocolEnum = "TCP" | "UDP";

export const AccessPropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALLOW"), Schema_Literal("DENY")]).annotate({
    identifier: "AccessPropertyValue",
  }),
);

export type AccessPropertyValue = "ALLOW" | "DENY";

export const RunningMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTO_STOP"),
    Schema_Literal("ALWAYS_ON"),
    Schema_Literal("MANUAL"),
  ]).annotate({ identifier: "RunningMode" }),
);

export type RunningMode = "AUTO_STOP" | "ALWAYS_ON" | "MANUAL";

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PCOIP"), Schema_Literal("WSP")]).annotate({
    identifier: "Protocol",
  }),
);

export type Protocol = "PCOIP" | "WSP";

export const MicrosoftEntraConfigTenantId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_43.annotate({ identifier: "MicrosoftEntraConfigTenantId" }),
    ),
);

export type MicrosoftEntraConfigTenantId = typeof Schema_String.Type;

export const SecretsManagerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_44.annotate({ identifier: "SecretsManagerArn" }),
  ),
);

export type SecretsManagerArn = typeof Schema_String.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_45.annotate({ identifier: "DomainName" })),
);

export type DomainName = typeof Schema_String.Type;

export const AssociationErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ValidationError.InsufficientDiskSpace"),
    Schema_Literal("ValidationError.InsufficientMemory"),
    Schema_Literal("ValidationError.UnsupportedOperatingSystem"),
    Schema_Literal("DeploymentError.InternalServerError"),
    Schema_Literal("DeploymentError.WorkspaceUnreachable"),
    Schema_Literal("ValidationError.ApplicationOldVersionExists"),
  ]).annotate({ identifier: "AssociationErrorCode" }),
);

export type AssociationErrorCode =
  | "ValidationError.InsufficientDiskSpace"
  | "ValidationError.InsufficientMemory"
  | "ValidationError.UnsupportedOperatingSystem"
  | "DeploymentError.InternalServerError"
  | "DeploymentError.WorkspaceUnreachable"
  | "ValidationError.ApplicationOldVersionExists";

export const ModificationResourceEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ROOT_VOLUME"),
    Schema_Literal("USER_VOLUME"),
    Schema_Literal("COMPUTE_TYPE"),
    Schema_Literal("PROTOCOL"),
    Schema_Literal("NESTED_VIRTUALIZATION"),
  ]).annotate({ identifier: "ModificationResourceEnum" }),
);

export type ModificationResourceEnum =
  | "ROOT_VOLUME"
  | "USER_VOLUME"
  | "COMPUTE_TYPE"
  | "PROTOCOL"
  | "NESTED_VIRTUALIZATION";

export const ModificationStateEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UPDATE_INITIATED"),
    Schema_Literal("UPDATE_IN_PROGRESS"),
    Schema_Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "ModificationStateEnum" }),
);

export type ModificationStateEnum =
  | "UPDATE_INITIATED"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_FAILED";

export const StandbyWorkspaceRelationshipType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PRIMARY"),
      Schema_Literal("STANDBY"),
    ]).annotate({ identifier: "StandbyWorkspaceRelationshipType" }),
  );

export type StandbyWorkspaceRelationshipType = "PRIMARY" | "STANDBY";

export const WorkspacesPoolErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IAM_SERVICE_ROLE_IS_MISSING"),
    Schema_Literal("IAM_SERVICE_ROLE_MISSING_ENI_DESCRIBE_ACTION"),
    Schema_Literal("IAM_SERVICE_ROLE_MISSING_ENI_CREATE_ACTION"),
    Schema_Literal("IAM_SERVICE_ROLE_MISSING_ENI_DELETE_ACTION"),
    Schema_Literal("NETWORK_INTERFACE_LIMIT_EXCEEDED"),
    Schema_Literal("INTERNAL_SERVICE_ERROR"),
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
    Schema_Literal("WORKSPACES_POOL_STOPPED"),
    Schema_Literal("WORKSPACES_POOL_INSTANCE_PROVISIONING_FAILURE"),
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
    Schema_Literal("DOMAIN_JOIN_ERROR_SECRET_ACTION_PERMISSION_IS_MISSING"),
    Schema_Literal("DOMAIN_JOIN_ERROR_SECRET_DECRYPTION_FAILURE"),
    Schema_Literal("DOMAIN_JOIN_ERROR_SECRET_STATE_INVALID"),
    Schema_Literal("DOMAIN_JOIN_ERROR_SECRET_NOT_FOUND"),
    Schema_Literal("DOMAIN_JOIN_ERROR_SECRET_VALUE_KEY_NOT_FOUND"),
    Schema_Literal("DOMAIN_JOIN_ERROR_SECRET_INVALID"),
    Schema_Literal("BUNDLE_NOT_FOUND"),
    Schema_Literal("DIRECTORY_NOT_FOUND"),
    Schema_Literal("INSUFFICIENT_PERMISSIONS_ERROR"),
    Schema_Literal("DEFAULT_OU_IS_MISSING"),
  ]).annotate({ identifier: "WorkspacesPoolErrorCode" }),
);

export type WorkspacesPoolErrorCode =
  | "IAM_SERVICE_ROLE_IS_MISSING"
  | "IAM_SERVICE_ROLE_MISSING_ENI_DESCRIBE_ACTION"
  | "IAM_SERVICE_ROLE_MISSING_ENI_CREATE_ACTION"
  | "IAM_SERVICE_ROLE_MISSING_ENI_DELETE_ACTION"
  | "NETWORK_INTERFACE_LIMIT_EXCEEDED"
  | "INTERNAL_SERVICE_ERROR"
  | "MACHINE_ROLE_IS_MISSING"
  | "STS_DISABLED_IN_REGION"
  | "SUBNET_HAS_INSUFFICIENT_IP_ADDRESSES"
  | "IAM_SERVICE_ROLE_MISSING_DESCRIBE_SUBNET_ACTION"
  | "SUBNET_NOT_FOUND"
  | "IMAGE_NOT_FOUND"
  | "INVALID_SUBNET_CONFIGURATION"
  | "SECURITY_GROUPS_NOT_FOUND"
  | "IGW_NOT_ATTACHED"
  | "IAM_SERVICE_ROLE_MISSING_DESCRIBE_SECURITY_GROUPS_ACTION"
  | "WORKSPACES_POOL_STOPPED"
  | "WORKSPACES_POOL_INSTANCE_PROVISIONING_FAILURE"
  | "DOMAIN_JOIN_ERROR_FILE_NOT_FOUND"
  | "DOMAIN_JOIN_ERROR_ACCESS_DENIED"
  | "DOMAIN_JOIN_ERROR_LOGON_FAILURE"
  | "DOMAIN_JOIN_ERROR_INVALID_PARAMETER"
  | "DOMAIN_JOIN_ERROR_MORE_DATA"
  | "DOMAIN_JOIN_ERROR_NO_SUCH_DOMAIN"
  | "DOMAIN_JOIN_ERROR_NOT_SUPPORTED"
  | "DOMAIN_JOIN_NERR_INVALID_WORKGROUP_NAME"
  | "DOMAIN_JOIN_NERR_WORKSTATION_NOT_STARTED"
  | "DOMAIN_JOIN_ERROR_DS_MACHINE_ACCOUNT_QUOTA_EXCEEDED"
  | "DOMAIN_JOIN_NERR_PASSWORD_EXPIRED"
  | "DOMAIN_JOIN_INTERNAL_SERVICE_ERROR"
  | "DOMAIN_JOIN_ERROR_SECRET_ACTION_PERMISSION_IS_MISSING"
  | "DOMAIN_JOIN_ERROR_SECRET_DECRYPTION_FAILURE"
  | "DOMAIN_JOIN_ERROR_SECRET_STATE_INVALID"
  | "DOMAIN_JOIN_ERROR_SECRET_NOT_FOUND"
  | "DOMAIN_JOIN_ERROR_SECRET_VALUE_KEY_NOT_FOUND"
  | "DOMAIN_JOIN_ERROR_SECRET_INVALID"
  | "BUNDLE_NOT_FOUND"
  | "DIRECTORY_NOT_FOUND"
  | "INSUFFICIENT_PERMISSIONS_ERROR"
  | "DEFAULT_OU_IS_MISSING";

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_46.annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof Schema_String.Type;

export const ClientLoginMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2000),
    schemaPattern_14.annotate({ identifier: "ClientLoginMessage" }),
  ),
);

export type ClientLoginMessage = typeof Schema_String.Type;

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_ASSOCIATED"),
    Schema_Literal("ASSOCIATED_WITH_OWNER_ACCOUNT"),
    Schema_Literal("ASSOCIATED_WITH_SHARED_ACCOUNT"),
    Schema_Literal("PENDING_ASSOCIATION"),
    Schema_Literal("PENDING_DISASSOCIATION"),
  ]).annotate({ identifier: "AssociationStatus" }),
);

export type AssociationStatus =
  | "NOT_ASSOCIATED"
  | "ASSOCIATED_WITH_OWNER_ACCOUNT"
  | "ASSOCIATED_WITH_SHARED_ACCOUNT"
  | "PENDING_ASSOCIATION"
  | "PENDING_DISASSOCIATION";

export const WorkspaceImageErrorDetailCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("OutdatedPowershellVersion"),
      Schema_Literal("OfficeInstalled"),
      Schema_Literal("PCoIPAgentInstalled"),
      Schema_Literal("WindowsUpdatesEnabled"),
      Schema_Literal("AutoMountDisabled"),
      Schema_Literal("WorkspacesBYOLAccountNotFound"),
      Schema_Literal("WorkspacesBYOLAccountDisabled"),
      Schema_Literal("DHCPDisabled"),
      Schema_Literal("DiskFreeSpace"),
      Schema_Literal("AdditionalDrivesAttached"),
      Schema_Literal("OSNotSupported"),
      Schema_Literal("DomainJoined"),
      Schema_Literal("AzureDomainJoined"),
      Schema_Literal("FirewallEnabled"),
      Schema_Literal("VMWareToolsInstalled"),
      Schema_Literal("DiskSizeExceeded"),
      Schema_Literal("IncompatiblePartitioning"),
      Schema_Literal("PendingReboot"),
      Schema_Literal("AutoLogonEnabled"),
      Schema_Literal("RealTimeUniversalDisabled"),
      Schema_Literal("MultipleBootPartition"),
      Schema_Literal("Requires64BitOS"),
      Schema_Literal("ZeroRearmCount"),
      Schema_Literal("InPlaceUpgrade"),
      Schema_Literal("AntiVirusInstalled"),
      Schema_Literal("UEFINotSupported"),
      Schema_Literal("UnknownError"),
      Schema_Literal("AppXPackagesInstalled"),
      Schema_Literal("ReservedStorageInUse"),
      Schema_Literal("AdditionalDrivesPresent"),
      Schema_Literal("WindowsUpdatesRequired"),
      Schema_Literal("SysPrepFileMissing"),
      Schema_Literal("UserProfileMissing"),
      Schema_Literal("InsufficientDiskSpace"),
      Schema_Literal("EnvironmentVariablesPathMissingEntries"),
      Schema_Literal("DomainAccountServicesFound"),
      Schema_Literal("InvalidIp"),
      Schema_Literal("RemoteDesktopServicesDisabled"),
      Schema_Literal("WindowsModulesInstallerDisabled"),
      Schema_Literal("AmazonSsmAgentEnabled"),
      Schema_Literal("UnsupportedSecurityProtocol"),
      Schema_Literal("MultipleUserProfiles"),
      Schema_Literal("StagedAppxPackage"),
      Schema_Literal("UnsupportedOsUpgrade"),
      Schema_Literal("InsufficientRearmCount"),
      Schema_Literal("ProtocolOSIncompatibility"),
      Schema_Literal("MemoryIntegrityIncompatibility"),
      Schema_Literal("RestrictedDriveLetterInUse"),
    ]).annotate({ identifier: "WorkspaceImageErrorDetailCode" }),
);

export type WorkspaceImageErrorDetailCode =
  | "OutdatedPowershellVersion"
  | "OfficeInstalled"
  | "PCoIPAgentInstalled"
  | "WindowsUpdatesEnabled"
  | "AutoMountDisabled"
  | "WorkspacesBYOLAccountNotFound"
  | "WorkspacesBYOLAccountDisabled"
  | "DHCPDisabled"
  | "DiskFreeSpace"
  | "AdditionalDrivesAttached"
  | "OSNotSupported"
  | "DomainJoined"
  | "AzureDomainJoined"
  | "FirewallEnabled"
  | "VMWareToolsInstalled"
  | "DiskSizeExceeded"
  | "IncompatiblePartitioning"
  | "PendingReboot"
  | "AutoLogonEnabled"
  | "RealTimeUniversalDisabled"
  | "MultipleBootPartition"
  | "Requires64BitOS"
  | "ZeroRearmCount"
  | "InPlaceUpgrade"
  | "AntiVirusInstalled"
  | "UEFINotSupported"
  | "UnknownError"
  | "AppXPackagesInstalled"
  | "ReservedStorageInUse"
  | "AdditionalDrivesPresent"
  | "WindowsUpdatesRequired"
  | "SysPrepFileMissing"
  | "UserProfileMissing"
  | "InsufficientDiskSpace"
  | "EnvironmentVariablesPathMissingEntries"
  | "DomainAccountServicesFound"
  | "InvalidIp"
  | "RemoteDesktopServicesDisabled"
  | "WindowsModulesInstallerDisabled"
  | "AmazonSsmAgentEnabled"
  | "UnsupportedSecurityProtocol"
  | "MultipleUserProfiles"
  | "StagedAppxPackage"
  | "UnsupportedOsUpgrade"
  | "InsufficientRearmCount"
  | "ProtocolOSIncompatibility"
  | "MemoryIntegrityIncompatibility"
  | "RestrictedDriveLetterInUse";

export const UserSettingActionEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CLIPBOARD_COPY_FROM_LOCAL_DEVICE"),
    Schema_Literal("CLIPBOARD_COPY_TO_LOCAL_DEVICE"),
    Schema_Literal("PRINTING_TO_LOCAL_DEVICE"),
    Schema_Literal("SMART_CARD"),
  ]).annotate({ identifier: "UserSettingActionEnum" }),
);

export type UserSettingActionEnum =
  | "CLIPBOARD_COPY_FROM_LOCAL_DEVICE"
  | "CLIPBOARD_COPY_TO_LOCAL_DEVICE"
  | "PRINTING_TO_LOCAL_DEVICE"
  | "SMART_CARD";

export const UserSettingPermissionEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "UserSettingPermissionEnum" }),
);

export type UserSettingPermissionEnum = "ENABLED" | "DISABLED";

export const StorageConnectorTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("HOME_FOLDER").annotate({
    identifier: "StorageConnectorTypeEnum",
  }),
);

export type StorageConnectorTypeEnum = "HOME_FOLDER";

export const StorageConnectorStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "StorageConnectorStatusEnum" }),
);

export type StorageConnectorStatusEnum = "ENABLED" | "DISABLED";

export const AGAModeForDirectoryEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED_AUTO"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "AGAModeForDirectoryEnum" }),
);

export type AGAModeForDirectoryEnum = "ENABLED_AUTO" | "DISABLED";

export const AGAPreferredProtocolForDirectory =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("TCP"), Schema_Literal("NONE")]).annotate({
      identifier: "AGAPreferredProtocolForDirectory",
    }),
  );

export type AGAPreferredProtocolForDirectory = "TCP" | "NONE";

export const InternetFallbackProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("PCOIP").annotate({ identifier: "InternetFallbackProtocol" }),
);

export type InternetFallbackProtocol = "PCOIP";

export const AGAModeForWorkSpaceEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED_AUTO"),
    Schema_Literal("DISABLED"),
    Schema_Literal("INHERITED"),
  ]).annotate({ identifier: "AGAModeForWorkSpaceEnum" }),
);

export type AGAModeForWorkSpaceEnum = "ENABLED_AUTO" | "DISABLED" | "INHERITED";

export const AGAPreferredProtocolForWorkSpace =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("TCP"),
      Schema_Literal("NONE"),
      Schema_Literal("INHERITED"),
    ]).annotate({ identifier: "AGAPreferredProtocolForWorkSpace" }),
  );

export type AGAPreferredProtocolForWorkSpace = "TCP" | "NONE" | "INHERITED";

export const AccessEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("STREAMING_WSP").annotate({
    identifier: "AccessEndpointType",
  }),
);

export type AccessEndpointType = "STREAMING_WSP";

export const AlphanumericDashUnderscoreNonEmptyString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_47.annotate({
        identifier: "AlphanumericDashUnderscoreNonEmptyString",
      }),
    ),
  );

export type AlphanumericDashUnderscoreNonEmptyString =
  typeof Schema_String.Type;

export const AcceptAccountLinkInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LinkId: LinkId,
      ClientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type AcceptAccountLinkInvitationRequest = {
  readonly LinkId: LinkId;
  readonly ClientToken?: ClientToken;
};

export const DeleteAccountLinkInvitationRequest =
  AcceptAccountLinkInvitationRequest;

export type DeleteAccountLinkInvitationRequest = {
  readonly LinkId: LinkId;
  readonly ClientToken?: ClientToken;
};

export const RejectAccountLinkInvitationRequest =
  AcceptAccountLinkInvitationRequest;

export type RejectAccountLinkInvitationRequest = {
  readonly LinkId: LinkId;
  readonly ClientToken?: ClientToken;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
    ResourceId: Schema_optionalKey(NonEmptyString),
  }),
);

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
  readonly ResourceId?: NonEmptyString;
};

export const ResourceInUseException = ResourceNotFoundException;

export type ResourceInUseException = {
  readonly message?: typeof Schema_String.Type;
  readonly ResourceId?: NonEmptyString;
};

export const ResourceUnavailableException = ResourceNotFoundException;

export type ResourceUnavailableException = {
  readonly message?: typeof Schema_String.Type;
  readonly ResourceId?: NonEmptyString;
};

export const DeleteTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: NonEmptyString,
    TagKeys: Schema_Array(NonEmptyString),
  }),
);

export type DeleteTagsRequest = {
  readonly ResourceId: NonEmptyString;
  readonly TagKeys: ReadonlyArray<NonEmptyString>;
};

export const DescribeClientPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceIds: Schema_Array(NonEmptyString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
);

export type DescribeClientPropertiesRequest = {
  readonly ResourceIds: ReadonlyArray<NonEmptyString>;
};

export const DescribeTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: NonEmptyString,
  }),
);

export type DescribeTagsRequest = {
  readonly ResourceId: NonEmptyString;
};

export const UserStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Capacity: NonEmptyString,
  }).annotate({ identifier: "UserStorage" }),
);

export type UserStorage = {
  readonly Capacity: NonEmptyString;
};

export const RootStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Capacity: NonEmptyString,
  }).annotate({ identifier: "RootStorage" }),
);

export type RootStorage = {
  readonly Capacity: NonEmptyString;
};

export const NetworkAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EniPrivateIpAddress: Schema_optionalKey(NonEmptyString),
    EniId: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "NetworkAccessConfiguration" }),
);

export type NetworkAccessConfiguration = {
  readonly EniPrivateIpAddress?: NonEmptyString;
  readonly EniId?: NonEmptyString;
};

export const AssociateConnectionAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AliasId: ConnectionAliasId,
      ResourceId: NonEmptyString,
    }),
);

export type AssociateConnectionAliasRequest = {
  readonly AliasId: ConnectionAliasId;
  readonly ResourceId: NonEmptyString;
};

export const CreateConnectionAliasResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AliasId: Schema_optionalKey(ConnectionAliasId),
    }),
);

export type CreateConnectionAliasResult = {
  readonly AliasId?: ConnectionAliasId;
};

export const DeleteConnectionAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AliasId: ConnectionAliasId,
    }),
);

export type DeleteConnectionAliasRequest = {
  readonly AliasId: ConnectionAliasId;
};

export const DisassociateConnectionAliasRequest = DeleteConnectionAliasRequest;

export type DisassociateConnectionAliasRequest = {
  readonly AliasId: ConnectionAliasId;
};

export const AssociateConnectionAliasResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionIdentifier: Schema_optionalKey(ConnectionIdentifier),
    }),
);

export type AssociateConnectionAliasResult = {
  readonly ConnectionIdentifier?: ConnectionIdentifier;
};

export const DeregisterWorkspaceDirectoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: DirectoryId,
    }),
  );

export type DeregisterWorkspaceDirectoryRequest = {
  readonly DirectoryId: DirectoryId;
};

export const DescribeClientBrandingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceId: DirectoryId,
    }),
);

export type DescribeClientBrandingRequest = {
  readonly ResourceId: DirectoryId;
};

export const AssociateIpGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    GroupIds: Schema_Array(IpGroupId),
  }),
);

export type AssociateIpGroupsRequest = {
  readonly DirectoryId: DirectoryId;
  readonly GroupIds: ReadonlyArray<IpGroupId>;
};

export const CreateIpGroupResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: Schema_optionalKey(IpGroupId),
  }),
);

export type CreateIpGroupResult = {
  readonly GroupId?: IpGroupId;
};

export const DeleteIpGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: IpGroupId,
  }),
);

export type DeleteIpGroupRequest = {
  readonly GroupId: IpGroupId;
};

export const DisassociateIpGroupsRequest = AssociateIpGroupsRequest;

export type DisassociateIpGroupsRequest = {
  readonly DirectoryId: DirectoryId;
  readonly GroupIds: ReadonlyArray<IpGroupId>;
};

export const RevokeIpRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: IpGroupId,
    UserRules: Schema_Array(Schema_String),
  }),
);

export type RevokeIpRulesRequest = {
  readonly GroupId: IpGroupId;
  readonly UserRules: ReadonlyArray<typeof Schema_String.Type>;
};

export const DeployWorkspaceApplicationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkspaceId: WorkspaceId,
      Force: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type DeployWorkspaceApplicationsRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly Force?: typeof Schema_Boolean.Type;
};

export const DescribeWorkspaceSnapshotsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkspaceId: WorkspaceId,
    }),
  );

export type DescribeWorkspaceSnapshotsRequest = {
  readonly WorkspaceId: WorkspaceId;
};

export const MigrateWorkspaceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceWorkspaceId: Schema_optionalKey(WorkspaceId),
    TargetWorkspaceId: Schema_optionalKey(WorkspaceId),
  }),
);

export type MigrateWorkspaceResult = {
  readonly SourceWorkspaceId?: WorkspaceId;
  readonly TargetWorkspaceId?: WorkspaceId;
};

export const RestoreWorkspaceRequest = DescribeWorkspaceSnapshotsRequest;

export type RestoreWorkspaceRequest = {
  readonly WorkspaceId: WorkspaceId;
};

export const RebootRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceId: WorkspaceId,
  }).annotate({ identifier: "RebootRequest" }),
);

export type RebootRequest = {
  readonly WorkspaceId: WorkspaceId;
};

export const FailedWorkspaceChangeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspaceId: Schema_optionalKey(WorkspaceId),
      ErrorCode: Schema_optionalKey(Schema_String),
      ErrorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "FailedWorkspaceChangeRequest" }),
);

export type FailedWorkspaceChangeRequest = {
  readonly WorkspaceId?: WorkspaceId;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const RebuildRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceId: WorkspaceId,
  }).annotate({ identifier: "RebuildRequest" }),
);

export type RebuildRequest = {
  readonly WorkspaceId: WorkspaceId;
};

export const StartRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceId: Schema_optionalKey(WorkspaceId),
  }).annotate({ identifier: "StartRequest" }),
);

export type StartRequest = {
  readonly WorkspaceId?: WorkspaceId;
};

export const StopRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceId: Schema_optionalKey(WorkspaceId),
  }).annotate({ identifier: "StopRequest" }),
);

export type StopRequest = {
  readonly WorkspaceId?: WorkspaceId;
};

export const TerminateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceId: WorkspaceId,
  }).annotate({ identifier: "TerminateRequest" }),
);

export type TerminateRequest = {
  readonly WorkspaceId: WorkspaceId;
};

export const AssociateWorkspaceApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkspaceId: WorkspaceId,
      ApplicationId: WorkSpaceApplicationId,
    }),
  );

export type AssociateWorkspaceApplicationRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly ApplicationId: WorkSpaceApplicationId;
};

export const DisassociateWorkspaceApplicationRequest =
  AssociateWorkspaceApplicationRequest;

export type DisassociateWorkspaceApplicationRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly ApplicationId: WorkSpaceApplicationId;
};

export const AuthorizeIpRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: IpGroupId,
    UserRules: Schema_Array(IpRuleItem),
  }),
);

export type AuthorizeIpRulesRequest = {
  readonly GroupId: IpGroupId;
  readonly UserRules: ReadonlyArray<IpRuleItem>;
};

export const UpdateRulesOfIpGroupRequest = AuthorizeIpRulesRequest;

export type UpdateRulesOfIpGroupRequest = {
  readonly GroupId: IpGroupId;
  readonly UserRules: ReadonlyArray<IpRuleItem>;
};

export const WorkspacesIpGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupId: Schema_optionalKey(IpGroupId),
    groupName: Schema_optionalKey(Schema_String),
    groupDesc: Schema_optionalKey(Schema_String),
    userRules: Schema_optionalKey(Schema_Array(IpRuleItem)),
  }).annotate({ identifier: "WorkspacesIpGroup" }),
);

export type WorkspacesIpGroup = {
  readonly groupId?: IpGroupId;
  readonly groupName?: typeof Schema_String.Type;
  readonly groupDesc?: typeof Schema_String.Type;
  readonly userRules?: ReadonlyArray<IpRuleItem>;
};

export const CopyWorkspaceImageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageId: Schema_optionalKey(WorkspaceImageId),
  }),
);

export type CopyWorkspaceImageResult = {
  readonly ImageId?: WorkspaceImageId;
};

export const CreateUpdatedWorkspaceImageResult = CopyWorkspaceImageResult;

export type CreateUpdatedWorkspaceImageResult = {
  readonly ImageId?: WorkspaceImageId;
};

export const DeleteWorkspaceImageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ImageId: WorkspaceImageId,
    }),
);

export type DeleteWorkspaceImageRequest = {
  readonly ImageId: WorkspaceImageId;
};

export const DescribeCustomWorkspaceImageImportRequest =
  DeleteWorkspaceImageRequest;

export type DescribeCustomWorkspaceImageImportRequest = {
  readonly ImageId: WorkspaceImageId;
};

export const ImportWorkspaceImageResult = CopyWorkspaceImageResult;

export type ImportWorkspaceImageResult = {
  readonly ImageId?: WorkspaceImageId;
};

export const CreateAccountLinkInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TargetAccountId: AwsAccount,
      ClientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type CreateAccountLinkInvitationRequest = {
  readonly TargetAccountId: AwsAccount;
  readonly ClientToken?: ClientToken;
};

export const GetAccountLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LinkId: Schema_optionalKey(LinkId),
    LinkedAccountId: Schema_optionalKey(AwsAccount),
  }),
);

export type GetAccountLinkRequest = {
  readonly LinkId?: LinkId;
  readonly LinkedAccountId?: AwsAccount;
};

export const UpdateWorkspaceImagePermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageId: WorkspaceImageId,
      AllowCopyImage: Schema_Boolean,
      SharedAccountId: AwsAccount,
    }),
  );

export type UpdateWorkspaceImagePermissionRequest = {
  readonly ImageId: WorkspaceImageId;
  readonly AllowCopyImage: typeof Schema_Boolean.Type;
  readonly SharedAccountId: AwsAccount;
};

export const ConnectionAliasPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SharedAccountId: AwsAccount,
    AllowAssociation: Schema_Boolean,
  }).annotate({ identifier: "ConnectionAliasPermission" }),
);

export type ConnectionAliasPermission = {
  readonly SharedAccountId: AwsAccount;
  readonly AllowAssociation: typeof Schema_Boolean.Type;
};

export const ImagePermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SharedAccountId: Schema_optionalKey(AwsAccount),
  }).annotate({ identifier: "ImagePermission" }),
);

export type ImagePermission = {
  readonly SharedAccountId?: AwsAccount;
};

export const CreateConnectClientAddInRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceId: DirectoryId,
      Name: AddInName,
      URL: AddInUrl,
    }),
);

export type CreateConnectClientAddInRequest = {
  readonly ResourceId: DirectoryId;
  readonly Name: AddInName;
  readonly URL: AddInUrl;
};

export const CreateConnectClientAddInResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AddInId: Schema_optionalKey(AmazonUuid),
    }),
);

export type CreateConnectClientAddInResult = {
  readonly AddInId?: AmazonUuid;
};

export const DeleteConnectClientAddInRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AddInId: AmazonUuid,
      ResourceId: DirectoryId,
    }),
);

export type DeleteConnectClientAddInRequest = {
  readonly AddInId: AmazonUuid;
  readonly ResourceId: DirectoryId;
};

export const TerminateWorkspacesPoolSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SessionId: AmazonUuid,
    }),
  );

export type TerminateWorkspacesPoolSessionRequest = {
  readonly SessionId: AmazonUuid;
};

export const UpdateConnectClientAddInRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AddInId: AmazonUuid,
      ResourceId: DirectoryId,
      Name: Schema_optionalKey(AddInName),
      URL: Schema_optionalKey(AddInUrl),
    }),
);

export type UpdateConnectClientAddInRequest = {
  readonly AddInId: AmazonUuid;
  readonly ResourceId: DirectoryId;
  readonly Name?: AddInName;
  readonly URL?: AddInUrl;
};

export const ConnectClientAddIn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddInId: Schema_optionalKey(AmazonUuid),
    ResourceId: Schema_optionalKey(DirectoryId),
    Name: Schema_optionalKey(AddInName),
    URL: Schema_optionalKey(AddInUrl),
  }).annotate({ identifier: "ConnectClientAddIn" }),
);

export type ConnectClientAddIn = {
  readonly AddInId?: AmazonUuid;
  readonly ResourceId?: DirectoryId;
  readonly Name?: AddInName;
  readonly URL?: AddInUrl;
};

export const UpdateResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateAvailable: Schema_optionalKey(Schema_Boolean),
    Description: Schema_optionalKey(UpdateDescription),
  }).annotate({ identifier: "UpdateResult" }),
);

export type UpdateResult = {
  readonly UpdateAvailable?: typeof Schema_Boolean.Type;
  readonly Description?: UpdateDescription;
};

export const DeleteWorkspaceBundleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BundleId: Schema_optionalKey(BundleId),
    }),
);

export type DeleteWorkspaceBundleRequest = {
  readonly BundleId?: BundleId;
};

export const MigrateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceWorkspaceId: WorkspaceId,
    BundleId: BundleId,
  }),
);

export type MigrateWorkspaceRequest = {
  readonly SourceWorkspaceId: WorkspaceId;
  readonly BundleId: BundleId;
};

export const UpdateWorkspaceBundleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BundleId: Schema_optionalKey(BundleId),
      ImageId: Schema_optionalKey(WorkspaceImageId),
    }),
);

export type UpdateWorkspaceBundleRequest = {
  readonly BundleId?: BundleId;
  readonly ImageId?: WorkspaceImageId;
};

export const DeleteClientBrandingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceId: DirectoryId,
      Platforms: Schema_Array(ClientDeviceType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(6),
      ),
    }),
);

export type DeleteClientBrandingRequest = {
  readonly ResourceId: DirectoryId;
  readonly Platforms: ReadonlyArray<ClientDeviceType>;
};

export const DescribeAccountResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DedicatedTenancySupport: Schema_optionalKey(
      DedicatedTenancySupportResultEnum,
    ),
    DedicatedTenancyManagementCidrRange: Schema_optionalKey(
      DedicatedTenancyManagementCidrRange,
    ),
    DedicatedTenancyAccountType: Schema_optionalKey(
      DedicatedTenancyAccountType,
    ),
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeAccountResult = {
  readonly DedicatedTenancySupport?: DedicatedTenancySupportResultEnum;
  readonly DedicatedTenancyManagementCidrRange?: DedicatedTenancyManagementCidrRange;
  readonly DedicatedTenancyAccountType?: DedicatedTenancyAccountType;
  readonly Message?: typeof Schema_String.Type;
};

export const DescribeAccountModificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeAccountModificationsRequest = {
  readonly NextToken?: PaginationToken;
};

export const DescribeConnectClientAddInsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceId: DirectoryId,
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type DescribeConnectClientAddInsRequest = {
  readonly ResourceId: DirectoryId;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeConnectionAliasPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AliasId: ConnectionAliasId,
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type DescribeConnectionAliasPermissionsRequest = {
  readonly AliasId: ConnectionAliasId;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeConnectionAliasesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AliasIds: Schema_optionalKey(
        Schema_Array(ConnectionAliasId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      ResourceId: Schema_optionalKey(NonEmptyString),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeConnectionAliasesRequest = {
  readonly AliasIds?: ReadonlyArray<ConnectionAliasId>;
  readonly ResourceId?: NonEmptyString;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const DescribeIpGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupIds: Schema_optionalKey(Schema_Array(IpGroupId)),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type DescribeIpGroupsRequest = {
  readonly GroupIds?: ReadonlyArray<IpGroupId>;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeWorkspaceBundlesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BundleIds: Schema_optionalKey(
        Schema_Array(BundleId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      Owner: Schema_optionalKey(Schema_String),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type DescribeWorkspaceBundlesRequest = {
  readonly BundleIds?: ReadonlyArray<BundleId>;
  readonly Owner?: typeof Schema_String.Type;
  readonly NextToken?: PaginationToken;
};

export const DescribeWorkspaceImagePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageId: WorkspaceImageId,
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type DescribeWorkspaceImagePermissionsRequest = {
  readonly ImageId: WorkspaceImageId;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeWorkspacesConnectionStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkspaceIds: Schema_optionalKey(
        Schema_Array(WorkspaceId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspacesConnectionStatusRequest = {
  readonly WorkspaceIds?: ReadonlyArray<WorkspaceId>;
  readonly NextToken?: PaginationToken;
};

export const ListAvailableManagementCidrRangesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagementCidrRanges: Schema_optionalKey(
        Schema_Array(DedicatedTenancyManagementCidrRange),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListAvailableManagementCidrRangesResult = {
  readonly ManagementCidrRanges?: ReadonlyArray<DedicatedTenancyManagementCidrRange>;
  readonly NextToken?: PaginationToken;
};

export const DescribeApplicationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
      ApplicationId: WorkSpaceApplicationId,
      AssociatedResourceTypes: Schema_Array(ApplicationAssociatedResourceType),
    }),
  );

export type DescribeApplicationAssociationsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
  readonly ApplicationId: WorkSpaceApplicationId;
  readonly AssociatedResourceTypes: ReadonlyArray<ApplicationAssociatedResourceType>;
};

export const ComputeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Compute),
  }).annotate({ identifier: "ComputeType" }),
);

export type ComputeType = {
  readonly Name?: Compute;
};

export const DescribeApplicationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationIds: Schema_optionalKey(
        Schema_Array(WorkSpaceApplicationId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      ComputeTypeNames: Schema_optionalKey(Schema_Array(Compute)),
      LicenseType: Schema_optionalKey(WorkSpaceApplicationLicenseType),
      OperatingSystemNames: Schema_optionalKey(
        Schema_Array(OperatingSystemName),
      ),
      Owner: Schema_optionalKey(WorkSpaceApplicationOwner),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type DescribeApplicationsRequest = {
  readonly ApplicationIds?: ReadonlyArray<WorkSpaceApplicationId>;
  readonly ComputeTypeNames?: ReadonlyArray<Compute>;
  readonly LicenseType?: WorkSpaceApplicationLicenseType;
  readonly OperatingSystemNames?: ReadonlyArray<OperatingSystemName>;
  readonly Owner?: WorkSpaceApplicationOwner;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const DescribeBundleAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BundleId: BundleId,
      AssociatedResourceTypes: Schema_Array(BundleAssociatedResourceType),
    }),
  );

export type DescribeBundleAssociationsRequest = {
  readonly BundleId: BundleId;
  readonly AssociatedResourceTypes: ReadonlyArray<BundleAssociatedResourceType>;
};

export const ImportCustomWorkspaceImageResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageId: Schema_optionalKey(WorkspaceImageId),
      State: Schema_optionalKey(CustomWorkspaceImageImportState),
    }),
  );

export type ImportCustomWorkspaceImageResult = {
  readonly ImageId?: WorkspaceImageId;
  readonly State?: CustomWorkspaceImageImportState;
};

export const DescribeImageAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageId: WorkspaceImageId,
      AssociatedResourceTypes: Schema_Array(ImageAssociatedResourceType),
    }),
  );

export type DescribeImageAssociationsRequest = {
  readonly ImageId: WorkspaceImageId;
  readonly AssociatedResourceTypes: ReadonlyArray<ImageAssociatedResourceType>;
};

export const DescribeWorkspaceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkspaceId: WorkspaceId,
      AssociatedResourceTypes: Schema_Array(WorkSpaceAssociatedResourceType),
    }),
  );

export type DescribeWorkspaceAssociationsRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly AssociatedResourceTypes: ReadonlyArray<WorkSpaceAssociatedResourceType>;
};

export const DescribeWorkspaceImagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ImageIds: Schema_optionalKey(
        Schema_Array(WorkspaceImageId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      ImageType: Schema_optionalKey(ImageType),
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
);

export type DescribeWorkspaceImagesRequest = {
  readonly ImageIds?: ReadonlyArray<WorkspaceImageId>;
  readonly ImageType?: ImageType;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeWorkspaceSnapshotsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RebuildSnapshots: Schema_optionalKey(Schema_Array(Snapshot)),
      RestoreSnapshots: Schema_optionalKey(Schema_Array(Snapshot)),
    }),
  );

export type DescribeWorkspaceSnapshotsResult = {
  readonly RebuildSnapshots?: ReadonlyArray<Snapshot>;
  readonly RestoreSnapshots?: ReadonlyArray<Snapshot>;
};

export const DescribeWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceIds: Schema_optionalKey(
      Schema_Array(WorkspaceId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    ),
    DirectoryId: Schema_optionalKey(DirectoryId),
    UserName: Schema_optionalKey(UserName),
    BundleId: Schema_optionalKey(BundleId),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    WorkspaceName: Schema_optionalKey(WorkspaceName),
  }),
);

export type DescribeWorkspacesRequest = {
  readonly WorkspaceIds?: ReadonlyArray<WorkspaceId>;
  readonly DirectoryId?: DirectoryId;
  readonly UserName?: UserName;
  readonly BundleId?: BundleId;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
  readonly WorkspaceName?: WorkspaceName;
};

export const StartWorkspacesPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolId: WorkspacesPoolId,
  }),
);

export type StartWorkspacesPoolRequest = {
  readonly PoolId: WorkspacesPoolId;
};

export const StopWorkspacesPoolRequest = StartWorkspacesPoolRequest;

export type StopWorkspacesPoolRequest = {
  readonly PoolId: WorkspacesPoolId;
};

export const TerminateWorkspacesPoolRequest = StartWorkspacesPoolRequest;

export type TerminateWorkspacesPoolRequest = {
  readonly PoolId: WorkspacesPoolId;
};

export const DescribeWorkspacesPoolSessionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PoolId: WorkspacesPoolId,
      UserId: Schema_optionalKey(WorkspacesPoolUserId),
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
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspacesPoolSessionsRequest = {
  readonly PoolId: WorkspacesPoolId;
  readonly UserId?: WorkspacesPoolUserId;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListAccountLinksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LinkStatusFilter: Schema_optionalKey(Schema_Array(AccountLinkStatusEnum)),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type ListAccountLinksRequest = {
  readonly LinkStatusFilter?: ReadonlyArray<AccountLinkStatusEnum>;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const AccountLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountLinkId: Schema_optionalKey(LinkId),
    AccountLinkStatus: Schema_optionalKey(AccountLinkStatusEnum),
    SourceAccountId: Schema_optionalKey(AwsAccount),
    TargetAccountId: Schema_optionalKey(AwsAccount),
  }).annotate({ identifier: "AccountLink" }),
);

export type AccountLink = {
  readonly AccountLinkId?: LinkId;
  readonly AccountLinkStatus?: AccountLinkStatusEnum;
  readonly SourceAccountId?: AwsAccount;
  readonly TargetAccountId?: AwsAccount;
};

export const ListAvailableManagementCidrRangesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagementCidrRangeConstraint: ManagementCidrRangeConstraint,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListAvailableManagementCidrRangesRequest = {
  readonly ManagementCidrRangeConstraint: ManagementCidrRangeConstraint;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ModifyAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DedicatedTenancySupport: Schema_optionalKey(DedicatedTenancySupportEnum),
    DedicatedTenancyManagementCidrRange: Schema_optionalKey(
      DedicatedTenancyManagementCidrRange,
    ),
  }),
);

export type ModifyAccountRequest = {
  readonly DedicatedTenancySupport?: DedicatedTenancySupportEnum;
  readonly DedicatedTenancyManagementCidrRange?: DedicatedTenancyManagementCidrRange;
};

export const ModifyEndpointEncryptionModeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: DirectoryId,
      EndpointEncryptionMode: EndpointEncryptionMode,
    }),
  );

export type ModifyEndpointEncryptionModeRequest = {
  readonly DirectoryId: DirectoryId;
  readonly EndpointEncryptionMode: EndpointEncryptionMode;
};

export const DataReplicationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataReplication: Schema_optionalKey(DataReplication),
    RecoverySnapshotTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DataReplicationSettings" }),
);

export type DataReplicationSettings = {
  readonly DataReplication?: DataReplication;
  readonly RecoverySnapshotTime?: typeof Schema_Number.Type;
};

export const StandbyWorkspacesProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StandbyWorkspaceId: Schema_optionalKey(WorkspaceId),
      DataReplication: Schema_optionalKey(DataReplication),
      RecoverySnapshotTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "StandbyWorkspacesProperties" }),
);

export type StandbyWorkspacesProperties = {
  readonly StandbyWorkspaceId?: WorkspaceId;
  readonly DataReplication?: DataReplication;
  readonly RecoverySnapshotTime?: typeof Schema_Number.Type;
};

export const ModifyWorkspaceStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspaceId: WorkspaceId,
      WorkspaceState: TargetWorkspaceState,
    }),
);

export type ModifyWorkspaceStateRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly WorkspaceState: TargetWorkspaceState;
};

export const IDCConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceArn: Schema_optionalKey(ARN),
    ApplicationArn: Schema_optionalKey(ARN),
  }).annotate({ identifier: "IDCConfig" }),
);

export type IDCConfig = {
  readonly InstanceArn?: ARN;
  readonly ApplicationArn?: ARN;
};

export const RegisterWorkspaceDirectoryResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(DirectoryId),
      State: Schema_optionalKey(WorkspaceDirectoryState),
    }),
  );

export type RegisterWorkspaceDirectoryResult = {
  readonly DirectoryId?: DirectoryId;
  readonly State?: WorkspaceDirectoryState;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value?: TagValue;
};

export const PendingCreateStandbyWorkspacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserName: Schema_optionalKey(UserName),
      DirectoryId: Schema_optionalKey(DirectoryId),
      State: Schema_optionalKey(WorkspaceState),
      WorkspaceId: Schema_optionalKey(WorkspaceId),
    }).annotate({ identifier: "PendingCreateStandbyWorkspacesRequest" }),
  );

export type PendingCreateStandbyWorkspacesRequest = {
  readonly UserName?: UserName;
  readonly DirectoryId?: DirectoryId;
  readonly State?: WorkspaceState;
  readonly WorkspaceId?: WorkspaceId;
};

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(OperatingSystemType),
  }).annotate({ identifier: "OperatingSystem" }),
);

export type OperatingSystem = {
  readonly Type?: OperatingSystemType;
};

export const ApplicationSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: ApplicationSettingsStatusEnum,
    SettingsGroup: Schema_optionalKey(SettingsGroup),
  }).annotate({ identifier: "ApplicationSettingsRequest" }),
);

export type ApplicationSettingsRequest = {
  readonly Status: ApplicationSettingsStatusEnum;
  readonly SettingsGroup?: SettingsGroup;
};

export const AccountModification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModificationState: Schema_optionalKey(
      DedicatedTenancyModificationStateEnum,
    ),
    DedicatedTenancySupport: Schema_optionalKey(
      DedicatedTenancySupportResultEnum,
    ),
    DedicatedTenancyManagementCidrRange: Schema_optionalKey(
      DedicatedTenancyManagementCidrRange,
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ErrorCode: Schema_optionalKey(Schema_String),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AccountModification" }),
);

export type AccountModification = {
  readonly ModificationState?: DedicatedTenancyModificationStateEnum;
  readonly DedicatedTenancySupport?: DedicatedTenancySupportResultEnum;
  readonly DedicatedTenancyManagementCidrRange?: DedicatedTenancyManagementCidrRange;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const WorkSpaceApplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(WorkSpaceApplicationId),
    Created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(String2048),
    LicenseType: Schema_optionalKey(WorkSpaceApplicationLicenseType),
    Name: Schema_optionalKey(NonEmptyString),
    Owner: Schema_optionalKey(WorkSpaceApplicationOwner),
    State: Schema_optionalKey(WorkSpaceApplicationState),
    SupportedComputeTypeNames: Schema_optionalKey(Schema_Array(Compute)),
    SupportedOperatingSystemNames: Schema_optionalKey(
      Schema_Array(OperatingSystemName),
    ),
  }).annotate({ identifier: "WorkSpaceApplication" }),
);

export type WorkSpaceApplication = {
  readonly ApplicationId?: WorkSpaceApplicationId;
  readonly Created?: typeof Schema_Number.Type;
  readonly Description?: String2048;
  readonly LicenseType?: WorkSpaceApplicationLicenseType;
  readonly Name?: NonEmptyString;
  readonly Owner?: WorkSpaceApplicationOwner;
  readonly State?: WorkSpaceApplicationState;
  readonly SupportedComputeTypeNames?: ReadonlyArray<Compute>;
  readonly SupportedOperatingSystemNames?: ReadonlyArray<OperatingSystemName>;
};

export const ImageSourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Ec2ImportTaskId: Ec2ImportTaskId,
      }).annotate({ title: "Ec2ImportTaskId" }),
      Schema_Struct({
        ImageBuildVersionArn: ImageBuildVersionArn,
      }).annotate({ title: "ImageBuildVersionArn" }),
      Schema_Struct({
        Ec2ImageId: Ec2ImageId,
      }).annotate({ title: "Ec2ImageId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ImageSourceIdentifier" }),
);

export type ImageSourceIdentifier =
  | {
      readonly Ec2ImportTaskId: Ec2ImportTaskId;
    }
  | {
      readonly ImageBuildVersionArn: ImageBuildVersionArn;
    }
  | {
      readonly Ec2ImageId: Ec2ImageId;
    };

export const CustomWorkspaceImageImportErrorDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ErrorCode: Schema_optionalKey(ErrorCode),
      ErrorMessage: Schema_optionalKey(ImageErrorMessage),
    }).annotate({ identifier: "CustomWorkspaceImageImportErrorDetails" }),
  );

export type CustomWorkspaceImageImportErrorDetails = {
  readonly ErrorCode?: ErrorCode;
  readonly ErrorMessage?: ImageErrorMessage;
};

export const DescribeWorkspaceDirectoriesFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: DescribeWorkspaceDirectoriesFilterName,
      Values: Schema_Array(DescribeWorkspaceDirectoriesFilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }).annotate({ identifier: "DescribeWorkspaceDirectoriesFilter" }),
  );

export type DescribeWorkspaceDirectoriesFilter = {
  readonly Name: DescribeWorkspaceDirectoriesFilterName;
  readonly Values: ReadonlyArray<DescribeWorkspaceDirectoriesFilterValue>;
};

export const WorkspaceCreationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnableInternetAccess: Schema_optionalKey(Schema_Boolean),
      DefaultOu: Schema_optionalKey(Schema_String),
      CustomSecurityGroupId: Schema_optionalKey(SecurityGroupId),
      UserEnabledAsLocalAdministrator: Schema_optionalKey(Schema_Boolean),
      EnableMaintenanceMode: Schema_optionalKey(Schema_Boolean),
      InstanceIamRoleArn: Schema_optionalKey(ARN),
    }).annotate({ identifier: "WorkspaceCreationProperties" }),
);

export type WorkspaceCreationProperties = {
  readonly EnableInternetAccess?: typeof Schema_Boolean.Type;
  readonly DefaultOu?: typeof Schema_String.Type;
  readonly CustomSecurityGroupId?: SecurityGroupId;
  readonly UserEnabledAsLocalAdministrator?: typeof Schema_Boolean.Type;
  readonly EnableMaintenanceMode?: typeof Schema_Boolean.Type;
  readonly InstanceIamRoleArn?: ARN;
};

export const DefaultWorkspaceCreationProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnableInternetAccess: Schema_optionalKey(Schema_Boolean),
      DefaultOu: Schema_optionalKey(Schema_String),
      CustomSecurityGroupId: Schema_optionalKey(SecurityGroupId),
      UserEnabledAsLocalAdministrator: Schema_optionalKey(Schema_Boolean),
      EnableMaintenanceMode: Schema_optionalKey(Schema_Boolean),
      InstanceIamRoleArn: Schema_optionalKey(ARN),
    }).annotate({ identifier: "DefaultWorkspaceCreationProperties" }),
  );

export type DefaultWorkspaceCreationProperties = {
  readonly EnableInternetAccess?: typeof Schema_Boolean.Type;
  readonly DefaultOu?: typeof Schema_String.Type;
  readonly CustomSecurityGroupId?: SecurityGroupId;
  readonly UserEnabledAsLocalAdministrator?: typeof Schema_Boolean.Type;
  readonly EnableMaintenanceMode?: typeof Schema_Boolean.Type;
  readonly InstanceIamRoleArn?: ARN;
};

export const WorkspaceConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceId: Schema_optionalKey(WorkspaceId),
    ConnectionState: Schema_optionalKey(ConnectionState),
    ConnectionStateCheckTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastKnownUserConnectionTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "WorkspaceConnectionStatus" }),
);

export type WorkspaceConnectionStatus = {
  readonly WorkspaceId?: WorkspaceId;
  readonly ConnectionState?: ConnectionState;
  readonly ConnectionStateCheckTimestamp?: typeof Schema_Number.Type;
  readonly LastKnownUserConnectionTimestamp?: typeof Schema_Number.Type;
};

export const DescribeWorkspacesPoolsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: DescribeWorkspacesPoolsFilterName,
      Values: Schema_Array(DescribeWorkspacesPoolsFilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
      Operator: DescribeWorkspacesPoolsFilterOperator,
    }).annotate({ identifier: "DescribeWorkspacesPoolsFilter" }),
);

export type DescribeWorkspacesPoolsFilter = {
  readonly Name: DescribeWorkspacesPoolsFilterName;
  readonly Values: ReadonlyArray<DescribeWorkspacesPoolsFilterValue>;
  readonly Operator: DescribeWorkspacesPoolsFilterOperator;
};

export const CertificateBasedAuthProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(CertificateBasedAuthStatusEnum),
      CertificateAuthorityArn: Schema_optionalKey(CertificateAuthorityArn),
    }).annotate({ identifier: "CertificateBasedAuthProperties" }),
);

export type CertificateBasedAuthProperties = {
  readonly Status?: CertificateBasedAuthStatusEnum;
  readonly CertificateAuthorityArn?: CertificateAuthorityArn;
};

export const SelfservicePermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RestartWorkspace: Schema_optionalKey(ReconnectEnum),
    IncreaseVolumeSize: Schema_optionalKey(ReconnectEnum),
    ChangeComputeType: Schema_optionalKey(ReconnectEnum),
    SwitchRunningMode: Schema_optionalKey(ReconnectEnum),
    RebuildWorkspace: Schema_optionalKey(ReconnectEnum),
  }).annotate({ identifier: "SelfservicePermissions" }),
);

export type SelfservicePermissions = {
  readonly RestartWorkspace?: ReconnectEnum;
  readonly IncreaseVolumeSize?: ReconnectEnum;
  readonly ChangeComputeType?: ReconnectEnum;
  readonly SwitchRunningMode?: ReconnectEnum;
  readonly RebuildWorkspace?: ReconnectEnum;
};

export const ClientProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReconnectEnabled: Schema_optionalKey(ReconnectEnum),
    LogUploadEnabled: Schema_optionalKey(LogUploadEnum),
    ClientExperiencePolicy: Schema_optionalKey(ClientExperiencePolicy),
  }).annotate({ identifier: "ClientProperties" }),
);

export type ClientProperties = {
  readonly ReconnectEnabled?: ReconnectEnum;
  readonly LogUploadEnabled?: LogUploadEnum;
  readonly ClientExperiencePolicy?: ClientExperiencePolicy;
};

export const SamlProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(SamlStatusEnum),
    UserAccessUrl: Schema_optionalKey(SamlUserAccessUrl),
    RelayStateParameterName: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "SamlProperties" }),
);

export type SamlProperties = {
  readonly Status?: SamlStatusEnum;
  readonly UserAccessUrl?: SamlUserAccessUrl;
  readonly RelayStateParameterName?: NonEmptyString;
};

export const MicrosoftEntraConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TenantId: Schema_optionalKey(MicrosoftEntraConfigTenantId),
    ApplicationConfigSecretArn: Schema_optionalKey(SecretsManagerArn),
  }).annotate({ identifier: "MicrosoftEntraConfig" }),
);

export type MicrosoftEntraConfig = {
  readonly TenantId?: MicrosoftEntraConfigTenantId;
  readonly ApplicationConfigSecretArn?: SecretsManagerArn;
};

export const ActiveDirectoryConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    ServiceAccountSecretArn: SecretsManagerArn,
  }).annotate({ identifier: "ActiveDirectoryConfig" }),
);

export type ActiveDirectoryConfig = {
  readonly DomainName: DomainName;
  readonly ServiceAccountSecretArn: SecretsManagerArn;
};

export const AssociationStateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(AssociationErrorCode),
    ErrorMessage: Schema_optionalKey(String2048),
  }).annotate({ identifier: "AssociationStateReason" }),
);

export type AssociationStateReason = {
  readonly ErrorCode?: AssociationErrorCode;
  readonly ErrorMessage?: String2048;
};

export const ModificationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resource: Schema_optionalKey(ModificationResourceEnum),
    State: Schema_optionalKey(ModificationStateEnum),
  }).annotate({ identifier: "ModificationState" }),
);

export type ModificationState = {
  readonly Resource?: ModificationResourceEnum;
  readonly State?: ModificationStateEnum;
};

export const RelatedWorkspaceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceId: Schema_optionalKey(WorkspaceId),
    Region: Schema_optionalKey(Region),
    State: Schema_optionalKey(WorkspaceState),
    Type: Schema_optionalKey(StandbyWorkspaceRelationshipType),
  }).annotate({ identifier: "RelatedWorkspaceProperties" }),
);

export type RelatedWorkspaceProperties = {
  readonly WorkspaceId?: WorkspaceId;
  readonly Region?: Region;
  readonly State?: WorkspaceState;
  readonly Type?: StandbyWorkspaceRelationshipType;
};

export const WorkspacesPoolError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(WorkspacesPoolErrorCode),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "WorkspacesPoolError" }),
);

export type WorkspacesPoolError = {
  readonly ErrorCode?: WorkspacesPoolErrorCode;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const ApplicationSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: ApplicationSettingsStatusEnum,
      SettingsGroup: Schema_optionalKey(SettingsGroup),
      S3BucketName: Schema_optionalKey(S3BucketName),
    }).annotate({ identifier: "ApplicationSettingsResponse" }),
);

export type ApplicationSettingsResponse = {
  readonly Status: ApplicationSettingsStatusEnum;
  readonly SettingsGroup?: SettingsGroup;
  readonly S3BucketName?: S3BucketName;
};

export const LoginMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ClientLoginMessage).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(5),
        schemaPattern_34,
      ),
    ).annotate({
      identifier: "LoginMessage",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LoginMessage = Readonly<
  Record<typeof Schema_String.Type, ClientLoginMessage>
>;

export const ConnectionAliasAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssociationStatus: Schema_optionalKey(AssociationStatus),
    AssociatedAccountId: Schema_optionalKey(AwsAccount),
    ResourceId: Schema_optionalKey(NonEmptyString),
    ConnectionIdentifier: Schema_optionalKey(ConnectionIdentifier),
  }).annotate({ identifier: "ConnectionAliasAssociation" }),
);

export type ConnectionAliasAssociation = {
  readonly AssociationStatus?: AssociationStatus;
  readonly AssociatedAccountId?: AwsAccount;
  readonly ResourceId?: NonEmptyString;
  readonly ConnectionIdentifier?: ConnectionIdentifier;
};

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(WorkspaceImageErrorDetailCode),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = {
  readonly ErrorCode?: WorkspaceImageErrorDetailCode;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const UserSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: UserSettingActionEnum,
    Permission: UserSettingPermissionEnum,
    MaximumLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "UserSetting" }),
);

export type UserSetting = {
  readonly Action: UserSettingActionEnum;
  readonly Permission: UserSettingPermissionEnum;
  readonly MaximumLength?: typeof Schema_Number.Type;
};

export const StorageConnector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorType: StorageConnectorTypeEnum,
    Status: StorageConnectorStatusEnum,
  }).annotate({ identifier: "StorageConnector" }),
);

export type StorageConnector = {
  readonly ConnectorType: StorageConnectorTypeEnum;
  readonly Status: StorageConnectorStatusEnum;
};

export const GlobalAcceleratorForDirectory = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Mode: AGAModeForDirectoryEnum,
      PreferredProtocol: Schema_optionalKey(AGAPreferredProtocolForDirectory),
    }).annotate({ identifier: "GlobalAcceleratorForDirectory" }),
);

export type GlobalAcceleratorForDirectory = {
  readonly Mode: AGAModeForDirectoryEnum;
  readonly PreferredProtocol?: AGAPreferredProtocolForDirectory;
};

export const GlobalAcceleratorForWorkSpace = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Mode: AGAModeForWorkSpaceEnum,
      PreferredProtocol: Schema_optionalKey(AGAPreferredProtocolForWorkSpace),
    }).annotate({ identifier: "GlobalAcceleratorForWorkSpace" }),
);

export type GlobalAcceleratorForWorkSpace = {
  readonly Mode: AGAModeForWorkSpaceEnum;
  readonly PreferredProtocol?: AGAPreferredProtocolForWorkSpace;
};

export const AccessEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessEndpointType: Schema_optionalKey(AccessEndpointType),
    VpcEndpointId: Schema_optionalKey(AlphanumericDashUnderscoreNonEmptyString),
  }).annotate({ identifier: "AccessEndpoint" }),
);

export type AccessEndpoint = {
  readonly AccessEndpointType?: AccessEndpointType;
  readonly VpcEndpointId?: AlphanumericDashUnderscoreNonEmptyString;
};

export const WorkspacesPoolSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthenticationType: Schema_optionalKey(AuthenticationType),
    ConnectionState: Schema_optionalKey(SessionConnectionState),
    SessionId: AmazonUuid,
    InstanceId: Schema_optionalKey(SessionInstanceId),
    PoolId: WorkspacesPoolId,
    ExpirationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NetworkAccessConfiguration: Schema_optionalKey(NetworkAccessConfiguration),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UserId: WorkspacesPoolUserId,
  }).annotate({ identifier: "WorkspacesPoolSession" }),
);

export type WorkspacesPoolSession = {
  readonly AuthenticationType?: AuthenticationType;
  readonly ConnectionState?: SessionConnectionState;
  readonly SessionId: AmazonUuid;
  readonly InstanceId?: SessionInstanceId;
  readonly PoolId: WorkspacesPoolId;
  readonly ExpirationTime?: typeof Schema_Number.Type;
  readonly NetworkAccessConfiguration?: NetworkAccessConfiguration;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly UserId: WorkspacesPoolUserId;
};

export const RebootWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RebootWorkspaceRequests: Schema_Array(RebootRequest).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type RebootWorkspacesRequest = {
  readonly RebootWorkspaceRequests: ReadonlyArray<RebootRequest>;
};

export const RebootWorkspacesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedRequests: Schema_optionalKey(
      Schema_Array(FailedWorkspaceChangeRequest),
    ),
  }),
);

export type RebootWorkspacesResult = {
  readonly FailedRequests?: ReadonlyArray<FailedWorkspaceChangeRequest>;
};

export const RebuildWorkspacesResult = RebootWorkspacesResult;

export type RebuildWorkspacesResult = {
  readonly FailedRequests?: ReadonlyArray<FailedWorkspaceChangeRequest>;
};

export const StartWorkspacesResult = RebootWorkspacesResult;

export type StartWorkspacesResult = {
  readonly FailedRequests?: ReadonlyArray<FailedWorkspaceChangeRequest>;
};

export const StopWorkspacesResult = RebootWorkspacesResult;

export type StopWorkspacesResult = {
  readonly FailedRequests?: ReadonlyArray<FailedWorkspaceChangeRequest>;
};

export const TerminateWorkspacesResult = RebootWorkspacesResult;

export type TerminateWorkspacesResult = {
  readonly FailedRequests?: ReadonlyArray<FailedWorkspaceChangeRequest>;
};

export const RebuildWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RebuildWorkspaceRequests: Schema_Array(RebuildRequest).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }),
);

export type RebuildWorkspacesRequest = {
  readonly RebuildWorkspaceRequests: ReadonlyArray<RebuildRequest>;
};

export const StartWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartWorkspaceRequests: Schema_Array(StartRequest).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type StartWorkspacesRequest = {
  readonly StartWorkspaceRequests: ReadonlyArray<StartRequest>;
};

export const StopWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StopWorkspaceRequests: Schema_Array(StopRequest).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type StopWorkspacesRequest = {
  readonly StopWorkspaceRequests: ReadonlyArray<StopRequest>;
};

export const TerminateWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TerminateWorkspaceRequests: Schema_Array(TerminateRequest).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type TerminateWorkspacesRequest = {
  readonly TerminateWorkspaceRequests: ReadonlyArray<TerminateRequest>;
};

export const DescribeIpGroupsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Result: Schema_optionalKey(Schema_Array(WorkspacesIpGroup)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type DescribeIpGroupsResult = {
  readonly Result?: ReadonlyArray<WorkspacesIpGroup>;
  readonly NextToken?: PaginationToken;
};

export const DescribeConnectionAliasPermissionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AliasId: Schema_optionalKey(ConnectionAliasId),
      ConnectionAliasPermissions: Schema_optionalKey(
        Schema_Array(ConnectionAliasPermission).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeConnectionAliasPermissionsResult = {
  readonly AliasId?: ConnectionAliasId;
  readonly ConnectionAliasPermissions?: ReadonlyArray<ConnectionAliasPermission>;
  readonly NextToken?: PaginationToken;
};

export const UpdateConnectionAliasPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AliasId: ConnectionAliasId,
      ConnectionAliasPermission: ConnectionAliasPermission,
    }),
  );

export type UpdateConnectionAliasPermissionRequest = {
  readonly AliasId: ConnectionAliasId;
  readonly ConnectionAliasPermission: ConnectionAliasPermission;
};

export const DescribeWorkspaceImagePermissionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageId: Schema_optionalKey(WorkspaceImageId),
      ImagePermissions: Schema_optionalKey(Schema_Array(ImagePermission)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspaceImagePermissionsResult = {
  readonly ImageId?: WorkspaceImageId;
  readonly ImagePermissions?: ReadonlyArray<ImagePermission>;
  readonly NextToken?: PaginationToken;
};

export const DescribeConnectClientAddInsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AddIns: Schema_optionalKey(Schema_Array(ConnectClientAddIn)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeConnectClientAddInsResult = {
  readonly AddIns?: ReadonlyArray<ConnectClientAddIn>;
  readonly NextToken?: PaginationToken;
};

export const WorkspaceBundle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BundleId: Schema_optionalKey(BundleId),
    Name: Schema_optionalKey(NonEmptyString),
    Owner: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    ImageId: Schema_optionalKey(WorkspaceImageId),
    RootStorage: Schema_optionalKey(RootStorage),
    UserStorage: Schema_optionalKey(UserStorage),
    ComputeType: Schema_optionalKey(ComputeType),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: Schema_optionalKey(WorkspaceBundleState),
    BundleType: Schema_optionalKey(BundleType),
  }).annotate({ identifier: "WorkspaceBundle" }),
);

export type WorkspaceBundle = {
  readonly BundleId?: BundleId;
  readonly Name?: NonEmptyString;
  readonly Owner?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ImageId?: WorkspaceImageId;
  readonly RootStorage?: RootStorage;
  readonly UserStorage?: UserStorage;
  readonly ComputeType?: ComputeType;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly State?: WorkspaceBundleState;
  readonly BundleType?: BundleType;
};

export const AcceptAccountLinkInvitationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountLink: Schema_optionalKey(AccountLink),
    }),
  );

export type AcceptAccountLinkInvitationResult = {
  readonly AccountLink?: AccountLink;
};

export const CreateAccountLinkInvitationResult =
  AcceptAccountLinkInvitationResult;

export type CreateAccountLinkInvitationResult = {
  readonly AccountLink?: AccountLink;
};

export const DeleteAccountLinkInvitationResult =
  AcceptAccountLinkInvitationResult;

export type DeleteAccountLinkInvitationResult = {
  readonly AccountLink?: AccountLink;
};

export const GetAccountLinkResult = AcceptAccountLinkInvitationResult;

export type GetAccountLinkResult = {
  readonly AccountLink?: AccountLink;
};

export const ListAccountLinksResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountLinks: Schema_optionalKey(Schema_Array(AccountLink)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListAccountLinksResult = {
  readonly AccountLinks?: ReadonlyArray<AccountLink>;
  readonly NextToken?: PaginationToken;
};

export const RejectAccountLinkInvitationResult =
  AcceptAccountLinkInvitationResult;

export type RejectAccountLinkInvitationResult = {
  readonly AccountLink?: AccountLink;
};

export const CopyWorkspaceImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: WorkspaceImageName,
    Description: Schema_optionalKey(WorkspaceImageDescription),
    SourceImageId: WorkspaceImageId,
    SourceRegion: Region,
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CopyWorkspaceImageRequest = {
  readonly Name: WorkspaceImageName;
  readonly Description?: WorkspaceImageDescription;
  readonly SourceImageId: WorkspaceImageId;
  readonly SourceRegion: Region;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateConnectionAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionString: ConnectionString,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateConnectionAliasRequest = {
  readonly ConnectionString: ConnectionString;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateIpGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_String,
    GroupDesc: Schema_optionalKey(Schema_String),
    UserRules: Schema_optionalKey(Schema_Array(IpRuleItem)),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateIpGroupRequest = {
  readonly GroupName: typeof Schema_String.Type;
  readonly GroupDesc?: typeof Schema_String.Type;
  readonly UserRules?: ReadonlyArray<IpRuleItem>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: NonEmptyString,
    Tags: Schema_Array(Tag),
  }),
);

export type CreateTagsRequest = {
  readonly ResourceId: NonEmptyString;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateUpdatedWorkspaceImageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: WorkspaceImageName,
      Description: WorkspaceImageDescription,
      SourceImageId: WorkspaceImageId,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateUpdatedWorkspaceImageRequest = {
  readonly Name: WorkspaceImageName;
  readonly Description: WorkspaceImageDescription;
  readonly SourceImageId: WorkspaceImageId;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateWorkspaceBundleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BundleName: WorkspaceBundleName,
      BundleDescription: WorkspaceBundleDescription,
      ImageId: WorkspaceImageId,
      ComputeType: ComputeType,
      UserStorage: UserStorage,
      RootStorage: Schema_optionalKey(RootStorage),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateWorkspaceBundleRequest = {
  readonly BundleName: WorkspaceBundleName;
  readonly BundleDescription: WorkspaceBundleDescription;
  readonly ImageId: WorkspaceImageId;
  readonly ComputeType: ComputeType;
  readonly UserStorage: UserStorage;
  readonly RootStorage?: RootStorage;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateWorkspaceImageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: WorkspaceImageName,
      Description: WorkspaceImageDescription,
      WorkspaceId: WorkspaceId,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateWorkspaceImageRequest = {
  readonly Name: WorkspaceImageName;
  readonly Description: WorkspaceImageDescription;
  readonly WorkspaceId: WorkspaceId;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const DescribeTagsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagList: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type DescribeTagsResult = {
  readonly TagList?: ReadonlyArray<Tag>;
};

export const ImportWorkspaceImageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Ec2ImageId: Ec2ImageId,
      IngestionProcess: WorkspaceImageIngestionProcess,
      ImageName: WorkspaceImageName,
      ImageDescription: WorkspaceImageDescription,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      Applications: Schema_optionalKey(
        Schema_Array(Application).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    }),
);

export type ImportWorkspaceImageRequest = {
  readonly Ec2ImageId: Ec2ImageId;
  readonly IngestionProcess: WorkspaceImageIngestionProcess;
  readonly ImageName: WorkspaceImageName;
  readonly ImageDescription: WorkspaceImageDescription;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Applications?: ReadonlyArray<Application>;
};

export const StandbyWorkspace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrimaryWorkspaceId: WorkspaceId,
    VolumeEncryptionKey: Schema_optionalKey(Schema_String),
    DirectoryId: DirectoryId,
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    DataReplication: Schema_optionalKey(DataReplication),
  }).annotate({ identifier: "StandbyWorkspace" }),
);

export type StandbyWorkspace = {
  readonly PrimaryWorkspaceId: WorkspaceId;
  readonly VolumeEncryptionKey?: typeof Schema_String.Type;
  readonly DirectoryId: DirectoryId;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly DataReplication?: DataReplication;
};

export const CreateWorkspaceImageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageId: Schema_optionalKey(WorkspaceImageId),
    Name: Schema_optionalKey(WorkspaceImageName),
    Description: Schema_optionalKey(WorkspaceImageDescription),
    OperatingSystem: Schema_optionalKey(OperatingSystem),
    State: Schema_optionalKey(WorkspaceImageState),
    RequiredTenancy: Schema_optionalKey(WorkspaceImageRequiredTenancy),
    Created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OwnerAccountId: Schema_optionalKey(AwsAccount),
  }),
);

export type CreateWorkspaceImageResult = {
  readonly ImageId?: WorkspaceImageId;
  readonly Name?: WorkspaceImageName;
  readonly Description?: WorkspaceImageDescription;
  readonly OperatingSystem?: OperatingSystem;
  readonly State?: WorkspaceImageState;
  readonly RequiredTenancy?: WorkspaceImageRequiredTenancy;
  readonly Created?: typeof Schema_Number.Type;
  readonly OwnerAccountId?: AwsAccount;
};

export const CreateWorkspacesPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PoolName: WorkspacesPoolName,
      Description: UpdateDescription,
      BundleId: BundleId,
      DirectoryId: DirectoryId,
      Capacity: Capacity,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      ApplicationSettings: Schema_optionalKey(ApplicationSettingsRequest),
      TimeoutSettings: Schema_optionalKey(TimeoutSettings),
      RunningMode: Schema_optionalKey(PoolsRunningMode),
    }),
);

export type CreateWorkspacesPoolRequest = {
  readonly PoolName: WorkspacesPoolName;
  readonly Description: UpdateDescription;
  readonly BundleId: BundleId;
  readonly DirectoryId: DirectoryId;
  readonly Capacity: Capacity;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly ApplicationSettings?: ApplicationSettingsRequest;
  readonly TimeoutSettings?: TimeoutSettings;
  readonly RunningMode?: PoolsRunningMode;
};

export const UpdateWorkspacesPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PoolId: WorkspacesPoolId,
      Description: Schema_optionalKey(UpdateDescription),
      BundleId: Schema_optionalKey(BundleId),
      DirectoryId: Schema_optionalKey(DirectoryId),
      Capacity: Schema_optionalKey(Capacity),
      ApplicationSettings: Schema_optionalKey(ApplicationSettingsRequest),
      TimeoutSettings: Schema_optionalKey(TimeoutSettings),
      RunningMode: Schema_optionalKey(PoolsRunningMode),
    }),
);

export type UpdateWorkspacesPoolRequest = {
  readonly PoolId: WorkspacesPoolId;
  readonly Description?: UpdateDescription;
  readonly BundleId?: BundleId;
  readonly DirectoryId?: DirectoryId;
  readonly Capacity?: Capacity;
  readonly ApplicationSettings?: ApplicationSettingsRequest;
  readonly TimeoutSettings?: TimeoutSettings;
  readonly RunningMode?: PoolsRunningMode;
};

export const DescribeAccountModificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountModifications: Schema_optionalKey(
        Schema_Array(AccountModification),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeAccountModificationsResult = {
  readonly AccountModifications?: ReadonlyArray<AccountModification>;
  readonly NextToken?: PaginationToken;
};

export const DescribeApplicationsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Applications: Schema_optionalKey(Schema_Array(WorkSpaceApplication)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type DescribeApplicationsResult = {
  readonly Applications?: ReadonlyArray<WorkSpaceApplication>;
  readonly NextToken?: PaginationToken;
};

export const ImportCustomWorkspaceImageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageName: WorkspaceImageName,
      ImageDescription: WorkspaceImageDescription,
      ComputeType: ImageComputeType,
      Protocol: CustomImageProtocol,
      ImageSource: ImageSourceIdentifier,
      InfrastructureConfigurationArn: InfrastructureConfigurationArn,
      Platform: Platform,
      OsVersion: OSVersion,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      ImageValidationMode: Schema_optionalKey(ImageValidationMode),
    }),
  );

export type ImportCustomWorkspaceImageRequest = {
  readonly ImageName: WorkspaceImageName;
  readonly ImageDescription: WorkspaceImageDescription;
  readonly ComputeType: ImageComputeType;
  readonly Protocol: CustomImageProtocol;
  readonly ImageSource: ImageSourceIdentifier;
  readonly InfrastructureConfigurationArn: InfrastructureConfigurationArn;
  readonly Platform: Platform;
  readonly OsVersion: OSVersion;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly ImageValidationMode?: ImageValidationMode;
};

export const DescribeCustomWorkspaceImageImportResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageId: Schema_optionalKey(WorkspaceImageId),
      InfrastructureConfigurationArn: Schema_optionalKey(
        InfrastructureConfigurationArn,
      ),
      State: Schema_optionalKey(CustomWorkspaceImageImportState),
      StateMessage: Schema_optionalKey(WorkflowStateMessage),
      ProgressPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      Created: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ImageSource: Schema_optionalKey(ImageSourceIdentifier),
      ImageBuilderInstanceId: Schema_optionalKey(NonEmptyString),
      ErrorDetails: Schema_optionalKey(
        Schema_Array(CustomWorkspaceImageImportErrorDetails),
      ),
    }),
  );

export type DescribeCustomWorkspaceImageImportResult = {
  readonly ImageId?: WorkspaceImageId;
  readonly InfrastructureConfigurationArn?: InfrastructureConfigurationArn;
  readonly State?: CustomWorkspaceImageImportState;
  readonly StateMessage?: WorkflowStateMessage;
  readonly ProgressPercentage?: typeof Schema_Number.Type;
  readonly Created?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly ImageSource?: ImageSourceIdentifier;
  readonly ImageBuilderInstanceId?: NonEmptyString;
  readonly ErrorDetails?: ReadonlyArray<CustomWorkspaceImageImportErrorDetails>;
};

export const DescribeWorkspaceDirectoriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryIds: Schema_optionalKey(
        Schema_Array(DirectoryId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      WorkspaceDirectoryNames: Schema_optionalKey(
        Schema_Array(WorkspaceDirectoryName).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
      Filters: Schema_optionalKey(
        Schema_Array(DescribeWorkspaceDirectoriesFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    }),
  );

export type DescribeWorkspaceDirectoriesRequest = {
  readonly DirectoryIds?: ReadonlyArray<DirectoryId>;
  readonly WorkspaceDirectoryNames?: ReadonlyArray<WorkspaceDirectoryName>;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
  readonly Filters?: ReadonlyArray<DescribeWorkspaceDirectoriesFilter>;
};

export const ModifyWorkspaceCreationPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceId: DirectoryId,
      WorkspaceCreationProperties: WorkspaceCreationProperties,
    }),
  );

export type ModifyWorkspaceCreationPropertiesRequest = {
  readonly ResourceId: DirectoryId;
  readonly WorkspaceCreationProperties: WorkspaceCreationProperties;
};

export const DescribeWorkspacesConnectionStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkspacesConnectionStatus: Schema_optionalKey(
        Schema_Array(WorkspaceConnectionStatus),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspacesConnectionStatusResult = {
  readonly WorkspacesConnectionStatus?: ReadonlyArray<WorkspaceConnectionStatus>;
  readonly NextToken?: PaginationToken;
};

export const DescribeWorkspacesPoolsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PoolIds: Schema_optionalKey(
        Schema_Array(WorkspacesPoolId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      Filters: Schema_optionalKey(
        Schema_Array(DescribeWorkspacesPoolsFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type DescribeWorkspacesPoolsRequest = {
  readonly PoolIds?: ReadonlyArray<WorkspacesPoolId>;
  readonly Filters?: ReadonlyArray<DescribeWorkspacesPoolsFilter>;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ModifyCertificateBasedAuthPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceId: DirectoryId,
      CertificateBasedAuthProperties: Schema_optionalKey(
        CertificateBasedAuthProperties,
      ),
      PropertiesToDelete: Schema_optionalKey(
        Schema_Array(DeletableCertificateBasedAuthProperty),
      ),
    }),
  );

export type ModifyCertificateBasedAuthPropertiesRequest = {
  readonly ResourceId: DirectoryId;
  readonly CertificateBasedAuthProperties?: CertificateBasedAuthProperties;
  readonly PropertiesToDelete?: ReadonlyArray<DeletableCertificateBasedAuthProperty>;
};

export const ModifySelfservicePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceId: DirectoryId,
      SelfservicePermissions: SelfservicePermissions,
    }),
  );

export type ModifySelfservicePermissionsRequest = {
  readonly ResourceId: DirectoryId;
  readonly SelfservicePermissions: SelfservicePermissions;
};

export const ModifyClientPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceId: NonEmptyString,
      ClientProperties: ClientProperties,
    }),
);

export type ModifyClientPropertiesRequest = {
  readonly ResourceId: NonEmptyString;
  readonly ClientProperties: ClientProperties;
};

export const ClientPropertiesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_optionalKey(NonEmptyString),
    ClientProperties: Schema_optionalKey(ClientProperties),
  }).annotate({ identifier: "ClientPropertiesResult" }),
);

export type ClientPropertiesResult = {
  readonly ResourceId?: NonEmptyString;
  readonly ClientProperties?: ClientProperties;
};

export const ModifySamlPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceId: DirectoryId,
      SamlProperties: Schema_optionalKey(SamlProperties),
      PropertiesToDelete: Schema_optionalKey(
        Schema_Array(DeletableSamlProperty),
      ),
    }),
);

export type ModifySamlPropertiesRequest = {
  readonly ResourceId: DirectoryId;
  readonly SamlProperties?: SamlProperties;
  readonly PropertiesToDelete?: ReadonlyArray<DeletableSamlProperty>;
};

export const RegisterWorkspaceDirectoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(DirectoryId),
      SubnetIds: Schema_optionalKey(
        Schema_Array(SubnetId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
      EnableSelfService: Schema_optionalKey(Schema_Boolean),
      Tenancy: Schema_optionalKey(Tenancy),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      WorkspaceDirectoryName: Schema_optionalKey(WorkspaceDirectoryName),
      WorkspaceDirectoryDescription: Schema_optionalKey(
        WorkspaceDirectoryDescription,
      ),
      UserIdentityType: Schema_optionalKey(UserIdentityType),
      IdcInstanceArn: Schema_optionalKey(ARN),
      MicrosoftEntraConfig: Schema_optionalKey(MicrosoftEntraConfig),
      WorkspaceType: Schema_optionalKey(WorkspaceType),
      ActiveDirectoryConfig: Schema_optionalKey(ActiveDirectoryConfig),
    }),
  );

export type RegisterWorkspaceDirectoryRequest = {
  readonly DirectoryId?: DirectoryId;
  readonly SubnetIds?: ReadonlyArray<SubnetId>;
  readonly EnableSelfService?: typeof Schema_Boolean.Type;
  readonly Tenancy?: Tenancy;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly WorkspaceDirectoryName?: WorkspaceDirectoryName;
  readonly WorkspaceDirectoryDescription?: WorkspaceDirectoryDescription;
  readonly UserIdentityType?: UserIdentityType;
  readonly IdcInstanceArn?: ARN;
  readonly MicrosoftEntraConfig?: MicrosoftEntraConfig;
  readonly WorkspaceType?: WorkspaceType;
  readonly ActiveDirectoryConfig?: ActiveDirectoryConfig;
};

export const WorkspaceResourceAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AssociatedResourceId: Schema_optionalKey(NonEmptyString),
      AssociatedResourceType: Schema_optionalKey(
        WorkSpaceAssociatedResourceType,
      ),
      Created: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      State: Schema_optionalKey(AssociationState),
      StateReason: Schema_optionalKey(AssociationStateReason),
      WorkspaceId: Schema_optionalKey(WorkspaceId),
    }).annotate({ identifier: "WorkspaceResourceAssociation" }),
);

export type WorkspaceResourceAssociation = {
  readonly AssociatedResourceId?: NonEmptyString;
  readonly AssociatedResourceType?: WorkSpaceAssociatedResourceType;
  readonly Created?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly State?: AssociationState;
  readonly StateReason?: AssociationStateReason;
  readonly WorkspaceId?: WorkspaceId;
};

export const ApplicationResourceAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(WorkSpaceApplicationId),
      AssociatedResourceId: Schema_optionalKey(NonEmptyString),
      AssociatedResourceType: Schema_optionalKey(
        ApplicationAssociatedResourceType,
      ),
      Created: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      State: Schema_optionalKey(AssociationState),
      StateReason: Schema_optionalKey(AssociationStateReason),
    }).annotate({ identifier: "ApplicationResourceAssociation" }),
);

export type ApplicationResourceAssociation = {
  readonly ApplicationId?: WorkSpaceApplicationId;
  readonly AssociatedResourceId?: NonEmptyString;
  readonly AssociatedResourceType?: ApplicationAssociatedResourceType;
  readonly Created?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly State?: AssociationState;
  readonly StateReason?: AssociationStateReason;
};

export const BundleResourceAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssociatedResourceId: Schema_optionalKey(NonEmptyString),
    AssociatedResourceType: Schema_optionalKey(BundleAssociatedResourceType),
    BundleId: Schema_optionalKey(BundleId),
    Created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: Schema_optionalKey(AssociationState),
    StateReason: Schema_optionalKey(AssociationStateReason),
  }).annotate({ identifier: "BundleResourceAssociation" }),
);

export type BundleResourceAssociation = {
  readonly AssociatedResourceId?: NonEmptyString;
  readonly AssociatedResourceType?: BundleAssociatedResourceType;
  readonly BundleId?: BundleId;
  readonly Created?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly State?: AssociationState;
  readonly StateReason?: AssociationStateReason;
};

export const ImageResourceAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssociatedResourceId: Schema_optionalKey(NonEmptyString),
    AssociatedResourceType: Schema_optionalKey(ImageAssociatedResourceType),
    Created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImageId: Schema_optionalKey(WorkspaceImageId),
    State: Schema_optionalKey(AssociationState),
    StateReason: Schema_optionalKey(AssociationStateReason),
  }).annotate({ identifier: "ImageResourceAssociation" }),
);

export type ImageResourceAssociation = {
  readonly AssociatedResourceId?: NonEmptyString;
  readonly AssociatedResourceType?: ImageAssociatedResourceType;
  readonly Created?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly ImageId?: WorkspaceImageId;
  readonly State?: AssociationState;
  readonly StateReason?: AssociationStateReason;
};

export const WorkspacesPool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolId: WorkspacesPoolId,
    PoolArn: ARN,
    CapacityStatus: CapacityStatus,
    PoolName: WorkspacesPoolName,
    Description: Schema_optionalKey(UpdateDescription),
    State: WorkspacesPoolState,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    BundleId: BundleId,
    DirectoryId: DirectoryId,
    Errors: Schema_optionalKey(Schema_Array(WorkspacesPoolError)),
    ApplicationSettings: Schema_optionalKey(ApplicationSettingsResponse),
    TimeoutSettings: Schema_optionalKey(TimeoutSettings),
    RunningMode: Schema_suspend(
      (): Schema_Codec<PoolsRunningMode> => PoolsRunningMode,
    ).annotate({ default: "AUTO_STOP" }),
  }).annotate({ identifier: "WorkspacesPool" }),
);

export type WorkspacesPool = {
  readonly PoolId: WorkspacesPoolId;
  readonly PoolArn: ARN;
  readonly CapacityStatus: CapacityStatus;
  readonly PoolName: WorkspacesPoolName;
  readonly Description?: UpdateDescription;
  readonly State: WorkspacesPoolState;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly BundleId: BundleId;
  readonly DirectoryId: DirectoryId;
  readonly Errors?: ReadonlyArray<WorkspacesPoolError>;
  readonly ApplicationSettings?: ApplicationSettingsResponse;
  readonly TimeoutSettings?: TimeoutSettings;
  readonly RunningMode: PoolsRunningMode;
};

export const DefaultClientBrandingAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LogoUrl: Schema_optionalKey(ClientUrl),
      SupportEmail: Schema_optionalKey(ClientEmail),
      SupportLink: Schema_optionalKey(ClientUrl),
      ForgotPasswordLink: Schema_optionalKey(ClientUrl),
      LoginMessage: Schema_optionalKey(LoginMessage),
    }).annotate({ identifier: "DefaultClientBrandingAttributes" }),
);

export type DefaultClientBrandingAttributes = {
  readonly LogoUrl?: ClientUrl;
  readonly SupportEmail?: ClientEmail;
  readonly SupportLink?: ClientUrl;
  readonly ForgotPasswordLink?: ClientUrl;
  readonly LoginMessage?: LoginMessage;
};

export const IosClientBrandingAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LogoUrl: Schema_optionalKey(ClientUrl),
      Logo2xUrl: Schema_optionalKey(ClientUrl),
      Logo3xUrl: Schema_optionalKey(ClientUrl),
      SupportEmail: Schema_optionalKey(ClientEmail),
      SupportLink: Schema_optionalKey(ClientUrl),
      ForgotPasswordLink: Schema_optionalKey(ClientUrl),
      LoginMessage: Schema_optionalKey(LoginMessage),
    }).annotate({ identifier: "IosClientBrandingAttributes" }),
);

export type IosClientBrandingAttributes = {
  readonly LogoUrl?: ClientUrl;
  readonly Logo2xUrl?: ClientUrl;
  readonly Logo3xUrl?: ClientUrl;
  readonly SupportEmail?: ClientEmail;
  readonly SupportLink?: ClientUrl;
  readonly ForgotPasswordLink?: ClientUrl;
  readonly LoginMessage?: LoginMessage;
};

export const DefaultImportClientBrandingAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Logo: Schema_optionalKey(DefaultLogo),
      SupportEmail: Schema_optionalKey(ClientEmail),
      SupportLink: Schema_optionalKey(ClientUrl),
      ForgotPasswordLink: Schema_optionalKey(ClientUrl),
      LoginMessage: Schema_optionalKey(LoginMessage),
    }).annotate({ identifier: "DefaultImportClientBrandingAttributes" }),
  );

export type DefaultImportClientBrandingAttributes = {
  readonly Logo?: DefaultLogo;
  readonly SupportEmail?: ClientEmail;
  readonly SupportLink?: ClientUrl;
  readonly ForgotPasswordLink?: ClientUrl;
  readonly LoginMessage?: LoginMessage;
};

export const IosImportClientBrandingAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Logo: Schema_optionalKey(IosLogo),
      Logo2x: Schema_optionalKey(Ios2XLogo),
      Logo3x: Schema_optionalKey(Ios3XLogo),
      SupportEmail: Schema_optionalKey(ClientEmail),
      SupportLink: Schema_optionalKey(ClientUrl),
      ForgotPasswordLink: Schema_optionalKey(ClientUrl),
      LoginMessage: Schema_optionalKey(LoginMessage),
    }).annotate({ identifier: "IosImportClientBrandingAttributes" }),
  );

export type IosImportClientBrandingAttributes = {
  readonly Logo?: IosLogo;
  readonly Logo2x?: Ios2XLogo;
  readonly Logo3x?: Ios3XLogo;
  readonly SupportEmail?: ClientEmail;
  readonly SupportLink?: ClientUrl;
  readonly ForgotPasswordLink?: ClientUrl;
  readonly LoginMessage?: LoginMessage;
};

export const ConnectionAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionString: Schema_optionalKey(ConnectionString),
    AliasId: Schema_optionalKey(ConnectionAliasId),
    State: Schema_optionalKey(ConnectionAliasState),
    OwnerAccountId: Schema_optionalKey(AwsAccount),
    Associations: Schema_optionalKey(
      Schema_Array(ConnectionAliasAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    ),
  }).annotate({ identifier: "ConnectionAlias" }),
);

export type ConnectionAlias = {
  readonly ConnectionString?: ConnectionString;
  readonly AliasId?: ConnectionAliasId;
  readonly State?: ConnectionAliasState;
  readonly OwnerAccountId?: AwsAccount;
  readonly Associations?: ReadonlyArray<ConnectionAliasAssociation>;
};

export const WorkspaceImage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageId: Schema_optionalKey(WorkspaceImageId),
    Name: Schema_optionalKey(WorkspaceImageName),
    Description: Schema_optionalKey(WorkspaceImageDescription),
    OperatingSystem: Schema_optionalKey(OperatingSystem),
    State: Schema_optionalKey(WorkspaceImageState),
    RequiredTenancy: Schema_optionalKey(WorkspaceImageRequiredTenancy),
    ErrorCode: Schema_optionalKey(Schema_String),
    ErrorMessage: Schema_optionalKey(Schema_String),
    Created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OwnerAccountId: Schema_optionalKey(AwsAccount),
    Updates: Schema_optionalKey(UpdateResult),
    ErrorDetails: Schema_optionalKey(Schema_Array(ErrorDetails)),
  }).annotate({ identifier: "WorkspaceImage" }),
);

export type WorkspaceImage = {
  readonly ImageId?: WorkspaceImageId;
  readonly Name?: WorkspaceImageName;
  readonly Description?: WorkspaceImageDescription;
  readonly OperatingSystem?: OperatingSystem;
  readonly State?: WorkspaceImageState;
  readonly RequiredTenancy?: WorkspaceImageRequiredTenancy;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly Created?: typeof Schema_Number.Type;
  readonly OwnerAccountId?: AwsAccount;
  readonly Updates?: UpdateResult;
  readonly ErrorDetails?: ReadonlyArray<ErrorDetails>;
};

export const StreamingProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamingExperiencePreferredProtocol: Schema_optionalKey(
      StreamingExperiencePreferredProtocolEnum,
    ),
    UserSettings: Schema_optionalKey(
      Schema_Array(UserSetting).check(Schema_isMinLength(1)),
    ),
    StorageConnectors: Schema_optionalKey(
      Schema_Array(StorageConnector).check(Schema_isMinLength(1)),
    ),
    GlobalAccelerator: Schema_optionalKey(GlobalAcceleratorForDirectory),
  }).annotate({ identifier: "StreamingProperties" }),
);

export type StreamingProperties = {
  readonly StreamingExperiencePreferredProtocol?: StreamingExperiencePreferredProtocolEnum;
  readonly UserSettings?: ReadonlyArray<UserSetting>;
  readonly StorageConnectors?: ReadonlyArray<StorageConnector>;
  readonly GlobalAccelerator?: GlobalAcceleratorForDirectory;
};

export const WorkspaceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RunningMode: Schema_optionalKey(RunningMode),
    RunningModeAutoStopTimeoutInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RootVolumeSizeGib: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    UserVolumeSizeGib: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ComputeTypeName: Schema_optionalKey(Compute),
    Protocols: Schema_optionalKey(Schema_Array(Protocol)),
    OperatingSystemName: Schema_optionalKey(OperatingSystemName),
    GlobalAccelerator: Schema_optionalKey(GlobalAcceleratorForWorkSpace),
    NestedVirtualizationEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "WorkspaceProperties" }),
);

export type WorkspaceProperties = {
  readonly RunningMode?: RunningMode;
  readonly RunningModeAutoStopTimeoutInMinutes?: typeof Schema_Number.Type;
  readonly RootVolumeSizeGib?: typeof Schema_Number.Type;
  readonly UserVolumeSizeGib?: typeof Schema_Number.Type;
  readonly ComputeTypeName?: Compute;
  readonly Protocols?: ReadonlyArray<Protocol>;
  readonly OperatingSystemName?: OperatingSystemName;
  readonly GlobalAccelerator?: GlobalAcceleratorForWorkSpace;
  readonly NestedVirtualizationEnabled?: typeof Schema_Boolean.Type;
};

export const AccessEndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessEndpoints: Schema_Array(AccessEndpoint),
    InternetFallbackProtocols: Schema_optionalKey(
      Schema_Array(InternetFallbackProtocol),
    ),
  }).annotate({ identifier: "AccessEndpointConfig" }),
);

export type AccessEndpointConfig = {
  readonly AccessEndpoints: ReadonlyArray<AccessEndpoint>;
  readonly InternetFallbackProtocols?: ReadonlyArray<InternetFallbackProtocol>;
};

export const DescribeWorkspacesPoolSessionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sessions: Schema_optionalKey(Schema_Array(WorkspacesPoolSession)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspacesPoolSessionsResult = {
  readonly Sessions?: ReadonlyArray<WorkspacesPoolSession>;
  readonly NextToken?: PaginationToken;
};

export const CreateWorkspaceBundleResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspaceBundle: Schema_optionalKey(WorkspaceBundle),
    }),
);

export type CreateWorkspaceBundleResult = {
  readonly WorkspaceBundle?: WorkspaceBundle;
};

export const DescribeWorkspaceBundlesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Bundles: Schema_optionalKey(Schema_Array(WorkspaceBundle)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type DescribeWorkspaceBundlesResult = {
  readonly Bundles?: ReadonlyArray<WorkspaceBundle>;
  readonly NextToken?: PaginationToken;
};

export const CreateStandbyWorkspacesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PrimaryRegion: Region,
      StandbyWorkspaces: Schema_Array(StandbyWorkspace),
    }),
);

export type CreateStandbyWorkspacesRequest = {
  readonly PrimaryRegion: Region;
  readonly StandbyWorkspaces: ReadonlyArray<StandbyWorkspace>;
};

export const FailedCreateStandbyWorkspacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StandbyWorkspaceRequest: Schema_optionalKey(StandbyWorkspace),
      ErrorCode: Schema_optionalKey(Schema_String),
      ErrorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "FailedCreateStandbyWorkspacesRequest" }),
  );

export type FailedCreateStandbyWorkspacesRequest = {
  readonly StandbyWorkspaceRequest?: StandbyWorkspace;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const DescribeClientPropertiesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientPropertiesList: Schema_optionalKey(
        Schema_Array(ClientPropertiesResult),
      ),
    }),
);

export type DescribeClientPropertiesResult = {
  readonly ClientPropertiesList?: ReadonlyArray<ClientPropertiesResult>;
};

export const AssociateWorkspaceApplicationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Association: Schema_optionalKey(WorkspaceResourceAssociation),
    }),
  );

export type AssociateWorkspaceApplicationResult = {
  readonly Association?: WorkspaceResourceAssociation;
};

export const DescribeWorkspaceAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Associations: Schema_optionalKey(
        Schema_Array(WorkspaceResourceAssociation),
      ),
    }),
  );

export type DescribeWorkspaceAssociationsResult = {
  readonly Associations?: ReadonlyArray<WorkspaceResourceAssociation>;
};

export const DisassociateWorkspaceApplicationResult =
  AssociateWorkspaceApplicationResult;

export type DisassociateWorkspaceApplicationResult = {
  readonly Association?: WorkspaceResourceAssociation;
};

export const WorkSpaceApplicationDeployment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Associations: Schema_optionalKey(
        Schema_Array(WorkspaceResourceAssociation),
      ),
    }).annotate({ identifier: "WorkSpaceApplicationDeployment" }),
);

export type WorkSpaceApplicationDeployment = {
  readonly Associations?: ReadonlyArray<WorkspaceResourceAssociation>;
};

export const DescribeApplicationAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Associations: Schema_optionalKey(
        Schema_Array(ApplicationResourceAssociation),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeApplicationAssociationsResult = {
  readonly Associations?: ReadonlyArray<ApplicationResourceAssociation>;
  readonly NextToken?: PaginationToken;
};

export const DescribeBundleAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Associations: Schema_optionalKey(Schema_Array(BundleResourceAssociation)),
    }),
  );

export type DescribeBundleAssociationsResult = {
  readonly Associations?: ReadonlyArray<BundleResourceAssociation>;
};

export const DescribeImageAssociationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Associations: Schema_optionalKey(Schema_Array(ImageResourceAssociation)),
    }),
);

export type DescribeImageAssociationsResult = {
  readonly Associations?: ReadonlyArray<ImageResourceAssociation>;
};

export const CreateWorkspacesPoolResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspacesPool: Schema_optionalKey(WorkspacesPool),
  }),
);

export type CreateWorkspacesPoolResult = {
  readonly WorkspacesPool?: WorkspacesPool;
};

export const DescribeWorkspacesPoolsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspacesPools: Schema_optionalKey(Schema_Array(WorkspacesPool)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type DescribeWorkspacesPoolsResult = {
  readonly WorkspacesPools?: ReadonlyArray<WorkspacesPool>;
  readonly NextToken?: PaginationToken;
};

export const UpdateWorkspacesPoolResult = CreateWorkspacesPoolResult;

export type UpdateWorkspacesPoolResult = {
  readonly WorkspacesPool?: WorkspacesPool;
};

export const DescribeClientBrandingResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceTypeWindows: Schema_optionalKey(DefaultClientBrandingAttributes),
      DeviceTypeOsx: Schema_optionalKey(DefaultClientBrandingAttributes),
      DeviceTypeAndroid: Schema_optionalKey(DefaultClientBrandingAttributes),
      DeviceTypeIos: Schema_optionalKey(IosClientBrandingAttributes),
      DeviceTypeLinux: Schema_optionalKey(DefaultClientBrandingAttributes),
      DeviceTypeWeb: Schema_optionalKey(DefaultClientBrandingAttributes),
    }),
);

export type DescribeClientBrandingResult = {
  readonly DeviceTypeWindows?: DefaultClientBrandingAttributes;
  readonly DeviceTypeOsx?: DefaultClientBrandingAttributes;
  readonly DeviceTypeAndroid?: DefaultClientBrandingAttributes;
  readonly DeviceTypeIos?: IosClientBrandingAttributes;
  readonly DeviceTypeLinux?: DefaultClientBrandingAttributes;
  readonly DeviceTypeWeb?: DefaultClientBrandingAttributes;
};

export const ImportClientBrandingResult = DescribeClientBrandingResult;

export type ImportClientBrandingResult = {
  readonly DeviceTypeWindows?: DefaultClientBrandingAttributes;
  readonly DeviceTypeOsx?: DefaultClientBrandingAttributes;
  readonly DeviceTypeAndroid?: DefaultClientBrandingAttributes;
  readonly DeviceTypeIos?: IosClientBrandingAttributes;
  readonly DeviceTypeLinux?: DefaultClientBrandingAttributes;
  readonly DeviceTypeWeb?: DefaultClientBrandingAttributes;
};

export const ImportClientBrandingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceId: DirectoryId,
      DeviceTypeWindows: Schema_optionalKey(
        DefaultImportClientBrandingAttributes,
      ),
      DeviceTypeOsx: Schema_optionalKey(DefaultImportClientBrandingAttributes),
      DeviceTypeAndroid: Schema_optionalKey(
        DefaultImportClientBrandingAttributes,
      ),
      DeviceTypeIos: Schema_optionalKey(IosImportClientBrandingAttributes),
      DeviceTypeLinux: Schema_optionalKey(
        DefaultImportClientBrandingAttributes,
      ),
      DeviceTypeWeb: Schema_optionalKey(DefaultImportClientBrandingAttributes),
    }),
);

export type ImportClientBrandingRequest = {
  readonly ResourceId: DirectoryId;
  readonly DeviceTypeWindows?: DefaultImportClientBrandingAttributes;
  readonly DeviceTypeOsx?: DefaultImportClientBrandingAttributes;
  readonly DeviceTypeAndroid?: DefaultImportClientBrandingAttributes;
  readonly DeviceTypeIos?: IosImportClientBrandingAttributes;
  readonly DeviceTypeLinux?: DefaultImportClientBrandingAttributes;
  readonly DeviceTypeWeb?: DefaultImportClientBrandingAttributes;
};

export const DescribeConnectionAliasesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionAliases: Schema_optionalKey(
        Schema_Array(ConnectionAlias).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type DescribeConnectionAliasesResult = {
  readonly ConnectionAliases?: ReadonlyArray<ConnectionAlias>;
  readonly NextToken?: PaginationToken;
};

export const DescribeWorkspaceImagesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Images: Schema_optionalKey(Schema_Array(WorkspaceImage)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type DescribeWorkspaceImagesResult = {
  readonly Images?: ReadonlyArray<WorkspaceImage>;
  readonly NextToken?: PaginationToken;
};

export const ModifyStreamingPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceId: DirectoryId,
      StreamingProperties: Schema_optionalKey(StreamingProperties),
    }),
  );

export type ModifyStreamingPropertiesRequest = {
  readonly ResourceId: DirectoryId;
  readonly StreamingProperties?: StreamingProperties;
};

export const ModifyWorkspacePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkspaceId: WorkspaceId,
      WorkspaceProperties: Schema_optionalKey(WorkspaceProperties),
      DataReplication: Schema_optionalKey(DataReplication),
    }),
  );

export type ModifyWorkspacePropertiesRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly WorkspaceProperties?: WorkspaceProperties;
  readonly DataReplication?: DataReplication;
};

export const WorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: DirectoryId,
    UserName: UserName,
    BundleId: BundleId,
    VolumeEncryptionKey: Schema_optionalKey(Schema_String),
    UserVolumeEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
    RootVolumeEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
    WorkspaceProperties: Schema_optionalKey(WorkspaceProperties),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    WorkspaceName: Schema_optionalKey(WorkspaceName),
    Ipv6Address: Schema_optionalKey(Ipv6Address),
  }).annotate({ identifier: "WorkspaceRequest" }),
);

export type WorkspaceRequest = {
  readonly DirectoryId: DirectoryId;
  readonly UserName: UserName;
  readonly BundleId: BundleId;
  readonly VolumeEncryptionKey?: typeof Schema_String.Type;
  readonly UserVolumeEncryptionEnabled?: typeof Schema_Boolean.Type;
  readonly RootVolumeEncryptionEnabled?: typeof Schema_Boolean.Type;
  readonly WorkspaceProperties?: WorkspaceProperties;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly WorkspaceName?: WorkspaceName;
  readonly Ipv6Address?: Ipv6Address;
};

export const Workspace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkspaceId: Schema_optionalKey(WorkspaceId),
    DirectoryId: Schema_optionalKey(DirectoryId),
    UserName: Schema_optionalKey(UserName),
    IpAddress: Schema_optionalKey(Schema_String),
    Ipv6Address: Schema_optionalKey(Ipv6Address),
    State: Schema_optionalKey(WorkspaceState),
    BundleId: Schema_optionalKey(BundleId),
    SubnetId: Schema_optionalKey(SubnetId),
    ErrorMessage: Schema_optionalKey(Schema_String),
    ErrorCode: Schema_optionalKey(Schema_String),
    ComputerName: Schema_optionalKey(Schema_String),
    VolumeEncryptionKey: Schema_optionalKey(Schema_String),
    UserVolumeEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
    RootVolumeEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
    WorkspaceName: Schema_optionalKey(WorkspaceName),
    WorkspaceProperties: Schema_optionalKey(WorkspaceProperties),
    ModificationStates: Schema_optionalKey(Schema_Array(ModificationState)),
    RelatedWorkspaces: Schema_optionalKey(
      Schema_Array(RelatedWorkspaceProperties),
    ),
    DataReplicationSettings: Schema_optionalKey(DataReplicationSettings),
    StandbyWorkspacesProperties: Schema_optionalKey(
      Schema_Array(StandbyWorkspacesProperties),
    ),
  }).annotate({ identifier: "Workspace" }),
);

export type Workspace = {
  readonly WorkspaceId?: WorkspaceId;
  readonly DirectoryId?: DirectoryId;
  readonly UserName?: UserName;
  readonly IpAddress?: typeof Schema_String.Type;
  readonly Ipv6Address?: Ipv6Address;
  readonly State?: WorkspaceState;
  readonly BundleId?: BundleId;
  readonly SubnetId?: SubnetId;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ComputerName?: typeof Schema_String.Type;
  readonly VolumeEncryptionKey?: typeof Schema_String.Type;
  readonly UserVolumeEncryptionEnabled?: typeof Schema_Boolean.Type;
  readonly RootVolumeEncryptionEnabled?: typeof Schema_Boolean.Type;
  readonly WorkspaceName?: WorkspaceName;
  readonly WorkspaceProperties?: WorkspaceProperties;
  readonly ModificationStates?: ReadonlyArray<ModificationState>;
  readonly RelatedWorkspaces?: ReadonlyArray<RelatedWorkspaceProperties>;
  readonly DataReplicationSettings?: DataReplicationSettings;
  readonly StandbyWorkspacesProperties?: ReadonlyArray<StandbyWorkspacesProperties>;
};

export const WorkspaceAccessProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceTypeWindows: Schema_optionalKey(AccessPropertyValue),
    DeviceTypeOsx: Schema_optionalKey(AccessPropertyValue),
    DeviceTypeWeb: Schema_optionalKey(AccessPropertyValue),
    DeviceTypeIos: Schema_optionalKey(AccessPropertyValue),
    DeviceTypeAndroid: Schema_optionalKey(AccessPropertyValue),
    DeviceTypeChromeOs: Schema_optionalKey(AccessPropertyValue),
    DeviceTypeZeroClient: Schema_optionalKey(AccessPropertyValue),
    DeviceTypeLinux: Schema_optionalKey(AccessPropertyValue),
    DeviceTypeWorkSpacesThinClient: Schema_optionalKey(AccessPropertyValue),
    AccessEndpointConfig: Schema_optionalKey(AccessEndpointConfig),
  }).annotate({ identifier: "WorkspaceAccessProperties" }),
);

export type WorkspaceAccessProperties = {
  readonly DeviceTypeWindows?: AccessPropertyValue;
  readonly DeviceTypeOsx?: AccessPropertyValue;
  readonly DeviceTypeWeb?: AccessPropertyValue;
  readonly DeviceTypeIos?: AccessPropertyValue;
  readonly DeviceTypeAndroid?: AccessPropertyValue;
  readonly DeviceTypeChromeOs?: AccessPropertyValue;
  readonly DeviceTypeZeroClient?: AccessPropertyValue;
  readonly DeviceTypeLinux?: AccessPropertyValue;
  readonly DeviceTypeWorkSpacesThinClient?: AccessPropertyValue;
  readonly AccessEndpointConfig?: AccessEndpointConfig;
};

export const CreateStandbyWorkspacesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FailedStandbyRequests: Schema_optionalKey(
        Schema_Array(FailedCreateStandbyWorkspacesRequest),
      ),
      PendingStandbyRequests: Schema_optionalKey(
        Schema_Array(PendingCreateStandbyWorkspacesRequest),
      ),
    }),
);

export type CreateStandbyWorkspacesResult = {
  readonly FailedStandbyRequests?: ReadonlyArray<FailedCreateStandbyWorkspacesRequest>;
  readonly PendingStandbyRequests?: ReadonlyArray<PendingCreateStandbyWorkspacesRequest>;
};

export const DeployWorkspaceApplicationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Deployment: Schema_optionalKey(WorkSpaceApplicationDeployment),
    }),
  );

export type DeployWorkspaceApplicationsResult = {
  readonly Deployment?: WorkSpaceApplicationDeployment;
};

export const CreateWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workspaces: Schema_Array(WorkspaceRequest).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type CreateWorkspacesRequest = {
  readonly Workspaces: ReadonlyArray<WorkspaceRequest>;
};

export const FailedCreateWorkspaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkspaceRequest: Schema_optionalKey(WorkspaceRequest),
      ErrorCode: Schema_optionalKey(Schema_String),
      ErrorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "FailedCreateWorkspaceRequest" }),
);

export type FailedCreateWorkspaceRequest = {
  readonly WorkspaceRequest?: WorkspaceRequest;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const DescribeWorkspacesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workspaces: Schema_optionalKey(Schema_Array(Workspace)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type DescribeWorkspacesResult = {
  readonly Workspaces?: ReadonlyArray<Workspace>;
  readonly NextToken?: PaginationToken;
};

export const ModifyWorkspaceAccessPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceId: DirectoryId,
      WorkspaceAccessProperties: WorkspaceAccessProperties,
    }),
  );

export type ModifyWorkspaceAccessPropertiesRequest = {
  readonly ResourceId: DirectoryId;
  readonly WorkspaceAccessProperties: WorkspaceAccessProperties;
};

export const WorkspaceDirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(DirectoryId),
    Alias: Schema_optionalKey(Schema_String),
    DirectoryName: Schema_optionalKey(Schema_String),
    RegistrationCode: Schema_optionalKey(RegistrationCode),
    SubnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    DnsIpAddresses: Schema_optionalKey(Schema_Array(Schema_String)),
    DnsIpv6Addresses: Schema_optionalKey(Schema_Array(Ipv6Address)),
    CustomerUserName: Schema_optionalKey(UserName),
    IamRoleId: Schema_optionalKey(ARN),
    DirectoryType: Schema_optionalKey(WorkspaceDirectoryType),
    WorkspaceSecurityGroupId: Schema_optionalKey(SecurityGroupId),
    State: Schema_optionalKey(WorkspaceDirectoryState),
    WorkspaceCreationProperties: Schema_optionalKey(
      DefaultWorkspaceCreationProperties,
    ),
    ipGroupIds: Schema_optionalKey(Schema_Array(IpGroupId)),
    WorkspaceAccessProperties: Schema_optionalKey(WorkspaceAccessProperties),
    Tenancy: Schema_optionalKey(Tenancy),
    SelfservicePermissions: Schema_optionalKey(SelfservicePermissions),
    SamlProperties: Schema_optionalKey(SamlProperties),
    CertificateBasedAuthProperties: Schema_optionalKey(
      CertificateBasedAuthProperties,
    ),
    EndpointEncryptionMode: Schema_optionalKey(EndpointEncryptionMode),
    MicrosoftEntraConfig: Schema_optionalKey(MicrosoftEntraConfig),
    WorkspaceDirectoryName: Schema_optionalKey(WorkspaceDirectoryName),
    WorkspaceDirectoryDescription: Schema_optionalKey(
      WorkspaceDirectoryDescription,
    ),
    UserIdentityType: Schema_optionalKey(UserIdentityType),
    WorkspaceType: Schema_optionalKey(WorkspaceType),
    IDCConfig: Schema_optionalKey(IDCConfig),
    ActiveDirectoryConfig: Schema_optionalKey(ActiveDirectoryConfig),
    StreamingProperties: Schema_optionalKey(StreamingProperties),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "WorkspaceDirectory" }),
);

export type WorkspaceDirectory = {
  readonly DirectoryId?: DirectoryId;
  readonly Alias?: typeof Schema_String.Type;
  readonly DirectoryName?: typeof Schema_String.Type;
  readonly RegistrationCode?: RegistrationCode;
  readonly SubnetIds?: ReadonlyArray<SubnetId>;
  readonly DnsIpAddresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly DnsIpv6Addresses?: ReadonlyArray<Ipv6Address>;
  readonly CustomerUserName?: UserName;
  readonly IamRoleId?: ARN;
  readonly DirectoryType?: WorkspaceDirectoryType;
  readonly WorkspaceSecurityGroupId?: SecurityGroupId;
  readonly State?: WorkspaceDirectoryState;
  readonly WorkspaceCreationProperties?: DefaultWorkspaceCreationProperties;
  readonly ipGroupIds?: ReadonlyArray<IpGroupId>;
  readonly WorkspaceAccessProperties?: WorkspaceAccessProperties;
  readonly Tenancy?: Tenancy;
  readonly SelfservicePermissions?: SelfservicePermissions;
  readonly SamlProperties?: SamlProperties;
  readonly CertificateBasedAuthProperties?: CertificateBasedAuthProperties;
  readonly EndpointEncryptionMode?: EndpointEncryptionMode;
  readonly MicrosoftEntraConfig?: MicrosoftEntraConfig;
  readonly WorkspaceDirectoryName?: WorkspaceDirectoryName;
  readonly WorkspaceDirectoryDescription?: WorkspaceDirectoryDescription;
  readonly UserIdentityType?: UserIdentityType;
  readonly WorkspaceType?: WorkspaceType;
  readonly IDCConfig?: IDCConfig;
  readonly ActiveDirectoryConfig?: ActiveDirectoryConfig;
  readonly StreamingProperties?: StreamingProperties;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const CreateWorkspacesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedRequests: Schema_optionalKey(
      Schema_Array(FailedCreateWorkspaceRequest),
    ),
    PendingRequests: Schema_optionalKey(Schema_Array(Workspace)),
  }),
);

export type CreateWorkspacesResult = {
  readonly FailedRequests?: ReadonlyArray<FailedCreateWorkspaceRequest>;
  readonly PendingRequests?: ReadonlyArray<Workspace>;
};

export const DescribeWorkspaceDirectoriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Directories: Schema_optionalKey(Schema_Array(WorkspaceDirectory)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspaceDirectoriesResult = {
  readonly Directories?: ReadonlyArray<WorkspaceDirectory>;
  readonly NextToken?: PaginationToken;
};
