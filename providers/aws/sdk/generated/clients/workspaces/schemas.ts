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
  isPropertyNames,
  Json,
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
  isPattern(new globalThis.RegExp("^link-.{8,24}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9._:-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ws-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsae-[0-9a-z]{8,59}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsca-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^((d-[0-9a-f]{8,63}$)|(wsd-[0-9a-z]{8,63}$))$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsipg-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsacn-[0-9a-z]{4,58}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsactx-[0-9a-z]{8,57}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsa-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsep-[0-9a-z]{8,59}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsart-[0-9a-z]{2,58}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsapc-[0-9a-z]{8,58}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_./()\\\\-]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_./() -]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsi-[0-9a-z]{9,63}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-0-9a-z]{1,31}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F]+$", "u"),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!\\.\\.?$)[A-Za-z0-9._-]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(http|https):\\/\\/\\S+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[.0-9a-zA-Z\\-]{1,255}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wsb-[0-9a-z]{8,63}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\\.([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\\.0\\.0)(\\/(16$))$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}|AMAZON$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_.\\s-]{1,64}$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_()][a-zA-Z0-9_.()-]{1,63}$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wspool-[0-9a-z]{9}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ami-([a-f0-9]{8}|[a-f0-9]{17})$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(subnet-([0-9a-f]{8}|[0-9a-f]{17}))$", "u"),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]{0,7}:[A-Za-z0-9][A-za-z0-9_/.-]{0,62}:[A-za-z0-9_/.-]{0,63}:[A-za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.\\\\-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]{0,7}:secretsmanager:[A-za-z0-9_/.-]{0,63}:[A-za-z0-9_/.-]{0,63}:secret:[A-Za-z0-9][A-za-z0-9_/.-]{8,519}$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|[0-9a-fA-F]{1,4}(?::[0-9a-fA-F]{1,4}){0,6}::[0-9a-fA-F]{1,4}$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_./()!*'-]+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}_[A-Z]{2}$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^import-ami-([a-zA-Z0-9]{8}|[a-zA-Z0-9]{17})$", "u"),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):image\\/[a-z0-9-_]+\\/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?-_]{0,64}$", "u")),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(sg-([0-9a-f]{8}|[0-9a-f]{17}))$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^i-[a-f0-9]{8}(?:[a-f0-9]{9})?$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_.-]+$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z_0-9]+$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,100}$", "u")),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-zA-Z0-9]+[.-])+([a-zA-Z0-9])+$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]{1,1000}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    ResourceId: optionalKey(Schema_String),
  }),
);

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
  readonly ResourceId?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      ResourceId: optionalKey(Schema_String),
      ResourceType: optionalKey(Schema_String),
      ServiceCode: optionalKey(Schema_String),
      QuotaCode: optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly ResourceId?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
  readonly ServiceCode?: typeof Schema_String.Type;
  readonly QuotaCode?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const PolicyApplyFailedException = AccessDeniedException;

export type PolicyApplyFailedException = {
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
    Struct({
      message: optionalKey(Schema_String),
      reason: optionalKey(Schema_String),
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
    Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
  );

export type ApplicationNotSupportedException = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const ComputeNotCompatibleException = ApplicationNotSupportedException;

export type ComputeNotCompatibleException = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const IncompatibleApplicationsException =
  ApplicationNotSupportedException;

export type IncompatibleApplicationsException = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const OperatingSystemNotCompatibleException =
  ApplicationNotSupportedException;

export type OperatingSystemNotCompatibleException = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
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
  Schema_Record(Schema_String, Never),
);

export type DescribeAccountRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetAgenticAccountSetupRequest = DescribeAccountRequest;

export type GetAgenticAccountSetupRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const OperationInProgressException = AccessDeniedException;

export type OperationInProgressException = {
  readonly message?: typeof Schema_String.Type;
};

export const ModifyAccountResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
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
    isMinLength(1).annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof Schema_String.Type;

export const ModelId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "ModelId" }),
  ),
);

export type ModelId = typeof Schema_String.Type;

export const WorkspaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "WorkspaceId" })),
);

export type WorkspaceId = typeof Schema_String.Type;

export const AgentEnforcedPolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(13),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "AgentEnforcedPolicyId" }),
  ),
);

export type AgentEnforcedPolicyId = typeof Schema_String.Type;

export const ConnectionAliasId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(13),
    isMaxCodePoints(68),
    schemaPattern_6.annotate({ identifier: "ConnectionAliasId" }),
  ),
);

export type ConnectionAliasId = typeof Schema_String.Type;

export const ConnectionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20),
    schemaPattern_7.annotate({ identifier: "ConnectionIdentifier" }),
  ),
);

export type ConnectionIdentifier = typeof Schema_String.Type;

export const DirectoryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(65),
    schemaPattern_8.annotate({ identifier: "DirectoryId" }),
  ),
);

export type DirectoryId = typeof Schema_String.Type;

export const IpGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "IpGroupId" })),
);

export type IpGroupId = typeof Schema_String.Type;

export const AgenticConnectorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(64),
    schemaPattern_10.annotate({ identifier: "AgenticConnectorId" }),
  ),
);

export type AgenticConnectorId = typeof Schema_String.Type;

export const AgenticContextId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(15),
    isMaxCodePoints(64),
    schemaPattern_11.annotate({ identifier: "AgenticContextId" }),
  ),
);

export type AgenticContextId = typeof Schema_String.Type;

export const WorkSpaceApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_12.annotate({ identifier: "WorkSpaceApplicationId" }),
  ),
);

export type WorkSpaceApplicationId = typeof Schema_String.Type;

export const WorkspaceEnforcedPolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(13),
    isMaxCodePoints(64),
    schemaPattern_13.annotate({ identifier: "WorkspaceEnforcedPolicyId" }),
  ),
);

export type WorkspaceEnforcedPolicyId = typeof Schema_String.Type;

export const IpRuleItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipRule: optionalKey(Schema_String),
    ruleDesc: optionalKey(Schema_String),
  }).annotate({ identifier: "IpRuleItem" }),
);

export type IpRuleItem = {
  readonly ipRule?: typeof Schema_String.Type;
  readonly ruleDesc?: typeof Schema_String.Type;
};

export const AgentRuntimeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    isMaxCodePoints(64),
    schemaPattern_14.annotate({ identifier: "AgentRuntimeId" }),
  ),
);

export type AgentRuntimeId = typeof Schema_String.Type;

export const AgenticPersonaConfigurationId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(14),
      isMaxCodePoints(64),
      schemaPattern_15.annotate({
        identifier: "AgenticPersonaConfigurationId",
      }),
    ),
);

export type AgenticPersonaConfigurationId = typeof Schema_String.Type;

export const WorkspaceImageName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_16.annotate({ identifier: "WorkspaceImageName" }),
  ),
);

export type WorkspaceImageName = typeof Schema_String.Type;

export const WorkspaceImageDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_17.annotate({ identifier: "WorkspaceImageDescription" }),
  ),
);

export type WorkspaceImageDescription = typeof Schema_String.Type;

export const WorkspaceImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_18.annotate({ identifier: "WorkspaceImageId" }),
  ),
);

export type WorkspaceImageId = typeof Schema_String.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(31),
    schemaPattern_19.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Schema_String.Type;

export const AwsAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_20.annotate({ identifier: "AwsAccount" })),
);

export type AwsAccount = typeof Schema_String.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_21.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof Schema_String.Type;

export const EnforcedPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "EnforcedPolicyName" }),
  ),
);

export type EnforcedPolicyName = typeof Schema_String.Type;

export const EnforcedPolicyBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(65536),
    schemaPattern_22.annotate({ identifier: "EnforcedPolicyBody" }),
  ),
);

export type EnforcedPolicyBody = typeof Schema_String.Type;

export const AgenticContextName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "AgenticContextName" }),
  ),
);

export type AgenticContextName = typeof Schema_String.Type;

export const AgenticContextDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "AgenticContextDescription" }),
  ),
);

export type AgenticContextDescription = typeof Schema_String.Type;

export const AgenticContextType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STEERING"), Literal("SKILL"), Literal("WORKFLOW")]).annotate({
    identifier: "AgenticContextType",
  }),
);

export type AgenticContextType = "STEERING" | "SKILL" | "WORKFLOW";

export const AgenticContextTargetFilePath = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_23.annotate({ identifier: "AgenticContextTargetFilePath" }),
    ),
);

export type AgenticContextTargetFilePath = typeof Schema_String.Type;

export const AgenticContextBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1048576).annotate({ identifier: "AgenticContextBody" }),
  ),
);

export type AgenticContextBody = typeof Schema_String.Type;

export const AgenticPersonaConfigurationName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64).annotate({
        identifier: "AgenticPersonaConfigurationName",
      }),
    ),
);

export type AgenticPersonaConfigurationName = typeof Schema_String.Type;

export const AgenticPersonaConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(255).annotate({
        identifier: "AgenticPersonaConfigurationDescription",
      }),
    ),
  );

export type AgenticPersonaConfigurationDescription = typeof Schema_String.Type;

export const AgenticManagementMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELF_MANAGED"), Literal("AMAZON_MANAGED")]).annotate({
    identifier: "AgenticManagementMode",
  }),
);

export type AgenticManagementMode = "SELF_MANAGED" | "AMAZON_MANAGED";

export const AddInName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_24.annotate({ identifier: "AddInName" }),
  ),
);

export type AddInName = typeof Schema_String.Type;

export const AddInUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_25.annotate({ identifier: "AddInUrl" }),
  ),
);

export type AddInUrl = typeof Schema_String.Type;

export const AmazonUuid = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_26.annotate({ identifier: "AmazonUuid" }),
  ),
);

export type AmazonUuid = typeof Schema_String.Type;

export const ConnectionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_27.annotate({ identifier: "ConnectionString" }),
  ),
);

export type ConnectionString = typeof Schema_String.Type;

export const WorkspaceBundleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_16.annotate({ identifier: "WorkspaceBundleName" }),
  ),
);

export type WorkspaceBundleName = typeof Schema_String.Type;

export const WorkspaceBundleDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_17.annotate({ identifier: "WorkspaceBundleDescription" }),
  ),
);

export type WorkspaceBundleDescription = typeof Schema_String.Type;

export const WorkspaceImageState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AVAILABLE"), Literal("PENDING"), Literal("ERROR")]).annotate({
    identifier: "WorkspaceImageState",
  }),
);

export type WorkspaceImageState = "AVAILABLE" | "PENDING" | "ERROR";

export const WorkspaceImageRequiredTenancy = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("DEFAULT"), Literal("DEDICATED")]).annotate({
      identifier: "WorkspaceImageRequiredTenancy",
    }),
);

export type WorkspaceImageRequiredTenancy = "DEFAULT" | "DEDICATED";

export const WorkspacesPoolName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_28.annotate({ identifier: "WorkspacesPoolName" }),
  ),
);

export type WorkspacesPoolName = typeof Schema_String.Type;

export const UpdateDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_17.annotate({ identifier: "UpdateDescription" }),
  ),
);

export type UpdateDescription = typeof Schema_String.Type;

export const BundleId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_29.annotate({ identifier: "BundleId" })),
);

export type BundleId = typeof Schema_String.Type;

export const Capacity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DesiredUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "Capacity" }),
);

export type Capacity = {
  readonly DesiredUserSessions: typeof Schema_Number.Type;
};

export const TimeoutSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisconnectTimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(36000).annotate({
          expected: "a value less than or equal to 36000",
        }),
      ),
    ),
    IdleDisconnectTimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(36000).annotate({
          expected: "a value less than or equal to 36000",
        }),
      ),
    ),
    MaxUserDurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(600).annotate({
          expected: "a value greater than or equal to 600",
        }),
        isLessThanOrEqualTo(432000).annotate({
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

export const PoolsRunningMode: Codec<PoolsRunningMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("AUTO_STOP"), Literal("ALWAYS_ON")]).annotate({
      identifier: "PoolsRunningMode",
    }),
  );

export type PoolsRunningMode = "AUTO_STOP" | "ALWAYS_ON";

export const ClientDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DeviceTypeWindows"),
    Literal("DeviceTypeOsx"),
    Literal("DeviceTypeAndroid"),
    Literal("DeviceTypeIos"),
    Literal("DeviceTypeLinux"),
    Literal("DeviceTypeWeb"),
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
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "DedicatedTenancySupportResultEnum",
    }),
  );

export type DedicatedTenancySupportResultEnum = "ENABLED" | "DISABLED";

export const DedicatedTenancyManagementCidrRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_30.annotate({
        identifier: "DedicatedTenancyManagementCidrRange",
      }),
    ),
  );

export type DedicatedTenancyManagementCidrRange = typeof Schema_String.Type;

export const DedicatedTenancyAccountType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("SOURCE_ACCOUNT"), Literal("TARGET_ACCOUNT")]).annotate({
      identifier: "DedicatedTenancyAccountType",
    }),
);

export type DedicatedTenancyAccountType = "SOURCE_ACCOUNT" | "TARGET_ACCOUNT";

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof Schema_String.Type;

export const ApplicationAssociatedResourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("WORKSPACE"), Literal("BUNDLE"), Literal("IMAGE")]).annotate(
      { identifier: "ApplicationAssociatedResourceType" },
    ),
  );

export type ApplicationAssociatedResourceType =
  | "WORKSPACE"
  | "BUNDLE"
  | "IMAGE";

export const Compute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VALUE"),
    Literal("STANDARD"),
    Literal("PERFORMANCE"),
    Literal("POWER"),
    Literal("GRAPHICS"),
    Literal("POWERPRO"),
    Literal("GENERALPURPOSE_4XLARGE"),
    Literal("GENERALPURPOSE_8XLARGE"),
    Literal("GRAPHICSPRO"),
    Literal("GRAPHICS_G4DN"),
    Literal("GRAPHICSPRO_G4DN"),
    Literal("GRAPHICS_G6_XLARGE"),
    Literal("GRAPHICS_G6_2XLARGE"),
    Literal("GRAPHICS_G6_4XLARGE"),
    Literal("GRAPHICS_G6_8XLARGE"),
    Literal("GRAPHICS_G6_16XLARGE"),
    Literal("GRAPHICS_GR6_4XLARGE"),
    Literal("GRAPHICS_GR6_8XLARGE"),
    Literal("GRAPHICS_G6F_LARGE"),
    Literal("GRAPHICS_G6F_XLARGE"),
    Literal("GRAPHICS_G6F_2XLARGE"),
    Literal("GRAPHICS_G6F_4XLARGE"),
    Literal("GRAPHICS_GR6F_4XLARGE"),
    Literal("GRAPHICS_G7_2XLARGE"),
    Literal("GRAPHICS_G7_4XLARGE"),
    Literal("GRAPHICS_G7_8XLARGE"),
    Literal("GRAPHICS_G7_12XLARGE"),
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
    Union([Literal("LICENSED"), Literal("UNLICENSED")]).annotate({
      identifier: "WorkSpaceApplicationLicenseType",
    }),
);

export type WorkSpaceApplicationLicenseType = "LICENSED" | "UNLICENSED";

export const OperatingSystemName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AMAZON_LINUX_2"),
    Literal("UBUNTU_18_04"),
    Literal("UBUNTU_20_04"),
    Literal("UBUNTU_22_04"),
    Literal("UNKNOWN"),
    Literal("WINDOWS_10"),
    Literal("WINDOWS_11"),
    Literal("WINDOWS_7"),
    Literal("WINDOWS_SERVER_2016"),
    Literal("WINDOWS_SERVER_2019"),
    Literal("WINDOWS_SERVER_2022"),
    Literal("WINDOWS_SERVER_2025"),
    Literal("RHEL_8"),
    Literal("ROCKY_8"),
    Literal("UBUNTU_24_04"),
    Literal("RHEL_9"),
    Literal("ROCKY_9"),
    Literal("UBUNTU_26_04"),
    Literal("RHEL_10"),
    Literal("ROCKY_10"),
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
  | "ROCKY_8"
  | "UBUNTU_24_04"
  | "RHEL_9"
  | "ROCKY_9"
  | "UBUNTU_26_04"
  | "RHEL_10"
  | "ROCKY_10";

export const WorkSpaceApplicationOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_31.annotate({ identifier: "WorkSpaceApplicationOwner" }),
  ),
);

export type WorkSpaceApplicationOwner = typeof Schema_String.Type;

export const BundleAssociatedResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("APPLICATION").annotate({
      identifier: "BundleAssociatedResourceType",
    }),
);

export type BundleAssociatedResourceType = "APPLICATION";

export const InfrastructureConfigurationArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_32.annotate({
        identifier: "InfrastructureConfigurationArn",
      }),
    ),
);

export type InfrastructureConfigurationArn = typeof Schema_String.Type;

export const CustomWorkspaceImageImportState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PENDING"),
      Literal("IN_PROGRESS"),
      Literal("PROCESSING_SOURCE_IMAGE"),
      Literal("IMAGE_TESTING_START"),
      Literal("UPDATING_OPERATING_SYSTEM"),
      Literal("IMAGE_COMPATIBILITY_CHECKING"),
      Literal("IMAGE_TESTING_GENERALIZATION"),
      Literal("CREATING_TEST_INSTANCE"),
      Literal("INSTALLING_COMPONENTS"),
      Literal("GENERALIZING"),
      Literal("VALIDATING"),
      Literal("PUBLISHING"),
      Literal("COMPLETED"),
      Literal("ERROR"),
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
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "WorkflowStateMessage" }),
  ),
);

export type WorkflowStateMessage = typeof Schema_String.Type;

export const ImageAssociatedResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("APPLICATION").annotate({
      identifier: "ImageAssociatedResourceType",
    }),
);

export type ImageAssociatedResourceType = "APPLICATION";

export const WorkSpaceAssociatedResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("APPLICATION").annotate({
      identifier: "WorkSpaceAssociatedResourceType",
    }),
);

export type WorkSpaceAssociatedResourceType = "APPLICATION";

export const WorkspaceDirectoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_33.annotate({ identifier: "WorkspaceDirectoryName" }),
  ),
);

export type WorkspaceDirectoryName = typeof Schema_String.Type;

export const ImageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OWNED"), Literal("SHARED")]).annotate({
    identifier: "ImageType",
  }),
);

export type ImageType = "OWNED" | "SHARED";

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63).annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof Schema_String.Type;

export const WorkspaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_34.annotate({ identifier: "WorkspaceName" }),
  ),
);

export type WorkspaceName = typeof Schema_String.Type;

export const WorkspacesPoolId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_35.annotate({ identifier: "WorkspacesPoolId" }),
  ),
);

export type WorkspacesPoolId = typeof Schema_String.Type;

export const WorkspacesPoolUserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(128).annotate({ identifier: "WorkspacesPoolUserId" }),
  ),
);

export type WorkspacesPoolUserId = typeof Schema_String.Type;

export const ImageComputeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BASE"),
    Literal("GRAPHICS_G4DN"),
    Literal("GRAPHICS_G6"),
    Literal("GRAPHICS_G7"),
  ]).annotate({ identifier: "ImageComputeType" }),
);

export type ImageComputeType =
  | "BASE"
  | "GRAPHICS_G4DN"
  | "GRAPHICS_G6"
  | "GRAPHICS_G7";

export const CustomImageProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PCOIP"), Literal("DCV"), Literal("BYOP")]).annotate({
    identifier: "CustomImageProtocol",
  }),
);

export type CustomImageProtocol = "PCOIP" | "DCV" | "BYOP";

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Literal("WINDOWS").annotate({ identifier: "Platform" }),
);

export type Platform = "WINDOWS";

export const OSVersion = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Windows_10"), Literal("Windows_11")]).annotate({
    identifier: "OSVersion",
  }),
);

export type OSVersion = "Windows_10" | "Windows_11";

export const ImageValidationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CUSTOMER_MANAGED"), Literal("SERVICE_MANAGED")]).annotate({
    identifier: "ImageValidationMode",
  }),
);

export type ImageValidationMode = "CUSTOMER_MANAGED" | "SERVICE_MANAGED";

export const Ec2ImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_36.annotate({ identifier: "Ec2ImageId" })),
);

export type Ec2ImageId = typeof Schema_String.Type;

export const WorkspaceImageIngestionProcess = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("BYOL_REGULAR"),
      Literal("BYOL_GRAPHICS"),
      Literal("BYOL_GRAPHICSPRO"),
      Literal("BYOL_GRAPHICS_G4DN"),
      Literal("BYOL_REGULAR_WSP"),
      Literal("BYOL_GRAPHICS_G4DN_WSP"),
      Literal("BYOL_REGULAR_BYOP"),
      Literal("BYOL_GRAPHICS_G4DN_BYOP"),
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
  Union([
    Literal("Microsoft_Office_2016"),
    Literal("Microsoft_Office_2019"),
  ]).annotate({ identifier: "Application" }),
);

export type Application = "Microsoft_Office_2016" | "Microsoft_Office_2019";

export const AccountLinkStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LINKED"),
    Literal("LINKING_FAILED"),
    Literal("LINK_NOT_FOUND"),
    Literal("PENDING_ACCEPTANCE_BY_TARGET_ACCOUNT"),
    Literal("REJECTED"),
  ]).annotate({ identifier: "AccountLinkStatusEnum" }),
);

export type AccountLinkStatusEnum =
  | "LINKED"
  | "LINKING_FAILED"
  | "LINK_NOT_FOUND"
  | "PENDING_ACCEPTANCE_BY_TARGET_ACCOUNT"
  | "REJECTED";

export const ResourceOwnerType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELF"), Literal("AMAZON")]).annotate({
    identifier: "ResourceOwnerType",
  }),
);

export type ResourceOwnerType = "SELF" | "AMAZON";

export const AgenticConnectorActivationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ACTIVATED"),
      Literal("DEACTIVATED"),
      Literal("PENDING"),
      Literal("PENDING_DELETE"),
      Literal("ACTIVATION_ERROR"),
      Literal("DEACTIVATION_ERROR"),
    ]).annotate({ identifier: "AgenticConnectorActivationStatus" }),
  );

export type AgenticConnectorActivationStatus =
  | "ACTIVATED"
  | "DEACTIVATED"
  | "PENDING"
  | "PENDING_DELETE"
  | "ACTIVATION_ERROR"
  | "DEACTIVATION_ERROR";

export const ManagementCidrRangeConstraint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_37.annotate({
        identifier: "ManagementCidrRangeConstraint",
      }),
    ),
);

export type ManagementCidrRangeConstraint = typeof Schema_String.Type;

export const DedicatedTenancySupportEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("ENABLED").annotate({ identifier: "DedicatedTenancySupportEnum" }),
);

export type DedicatedTenancySupportEnum = "ENABLED";

export const DeletableCertificateBasedAuthProperty =
  /* @__PURE__ */ initializeSchema(() =>
    Literal(
      "CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN",
    ).annotate({ identifier: "DeletableCertificateBasedAuthProperty" }),
  );

export type DeletableCertificateBasedAuthProperty =
  "CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN";

export const EndpointEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD_TLS"), Literal("FIPS_VALIDATED")]).annotate({
    identifier: "EndpointEncryptionMode",
  }),
);

export type EndpointEncryptionMode = "STANDARD_TLS" | "FIPS_VALIDATED";

export const DeletableSamlProperty = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SAML_PROPERTIES_USER_ACCESS_URL"),
    Literal("SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME"),
  ]).annotate({ identifier: "DeletableSamlProperty" }),
);

export type DeletableSamlProperty =
  | "SAML_PROPERTIES_USER_ACCESS_URL"
  | "SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME";

export const DataReplication = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NO_REPLICATION"), Literal("PRIMARY_AS_SOURCE")]).annotate({
    identifier: "DataReplication",
  }),
);

export type DataReplication = "NO_REPLICATION" | "PRIMARY_AS_SOURCE";

export const TargetWorkspaceState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AVAILABLE"), Literal("ADMIN_MAINTENANCE")]).annotate({
    identifier: "TargetWorkspaceState",
  }),
);

export type TargetWorkspaceState = "AVAILABLE" | "ADMIN_MAINTENANCE";

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(15),
    isMaxCodePoints(24),
    schemaPattern_38.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof Schema_String.Type;

export const Tenancy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DEDICATED"), Literal("SHARED")]).annotate({
    identifier: "Tenancy",
  }),
);

export type Tenancy = "DEDICATED" | "SHARED";

export const WorkspaceDirectoryDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_39.annotate({
        identifier: "WorkspaceDirectoryDescription",
      }),
    ),
);

export type WorkspaceDirectoryDescription = typeof Schema_String.Type;

export const UserIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CUSTOMER_MANAGED"),
    Literal("AWS_DIRECTORY_SERVICE"),
    Literal("AWS_IAM_IDENTITY_CENTER"),
  ]).annotate({ identifier: "UserIdentityType" }),
);

export type UserIdentityType =
  | "CUSTOMER_MANAGED"
  | "AWS_DIRECTORY_SERVICE"
  | "AWS_IAM_IDENTITY_CENTER";

export const WorkspaceOSUserMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LOCAL_USER"),
    Literal("DOMAIN_JOIN"),
    Literal("ENTRA_JOIN"),
    Literal("SELF_MANAGED"),
  ]).annotate({ identifier: "WorkspaceOSUserMode" }),
);

export type WorkspaceOSUserMode =
  | "LOCAL_USER"
  | "DOMAIN_JOIN"
  | "ENTRA_JOIN"
  | "SELF_MANAGED";

export const ARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_40.annotate({ identifier: "ARN" })),
);

export type ARN = typeof Schema_String.Type;

export const WorkspaceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PERSONAL"), Literal("POOLS")]).annotate({
    identifier: "WorkspaceType",
  }),
);

export type WorkspaceType = "PERSONAL" | "POOLS";

export const WorkspaceDirectoryState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REGISTERING"),
    Literal("REGISTERED"),
    Literal("DEREGISTERING"),
    Literal("DEREGISTERED"),
    Literal("ERROR"),
  ]).annotate({ identifier: "WorkspaceDirectoryState" }),
);

export type WorkspaceDirectoryState =
  | "REGISTERING"
  | "REGISTERED"
  | "DEREGISTERING"
  | "DEREGISTERED"
  | "ERROR";

export const AgenticConnectorTargetActivationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ACTIVATED"), Literal("DEACTIVATED")]).annotate({
      identifier: "AgenticConnectorTargetActivationStatus",
    }),
  );

export type AgenticConnectorTargetActivationStatus =
  | "ACTIVATED"
  | "DEACTIVATED";

export const AssociationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_INSTALL"),
    Literal("PENDING_INSTALL_DEPLOYMENT"),
    Literal("PENDING_UNINSTALL"),
    Literal("PENDING_UNINSTALL_DEPLOYMENT"),
    Literal("INSTALLING"),
    Literal("UNINSTALLING"),
    Literal("ERROR"),
    Literal("COMPLETED"),
    Literal("REMOVED"),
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

export const AgentEnforcedPolicyErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("NOT_FOUND").annotate({
      identifier: "AgentEnforcedPolicyErrorCode",
    }),
);

export type AgentEnforcedPolicyErrorCode = "NOT_FOUND";

export const AgenticBatchErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "AgenticBatchErrorMessage" }),
  ),
);

export type AgenticBatchErrorMessage = typeof Schema_String.Type;

export const AgentRuntimeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "AgentRuntimeName" }),
  ),
);

export type AgentRuntimeName = typeof Schema_String.Type;

export const AgentRuntimeErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Literal("NOT_FOUND").annotate({ identifier: "AgentRuntimeErrorCode" }),
);

export type AgentRuntimeErrorCode = "NOT_FOUND";

export const AgenticConnectorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "AgenticConnectorName" }),
  ),
);

export type AgenticConnectorName = typeof Schema_String.Type;

export const AgenticConnectorDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(255).annotate({
        identifier: "AgenticConnectorDescription",
      }),
    ),
);

export type AgenticConnectorDescription = typeof Schema_String.Type;

export const AgenticConnectorServerType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HOSTED"), Literal("LOCAL")]).annotate({
    identifier: "AgenticConnectorServerType",
  }),
);

export type AgenticConnectorServerType = "HOSTED" | "LOCAL";

export const AgenticConnectorUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "AgenticConnectorUrl" }),
  ),
);

export type AgenticConnectorUrl = typeof Schema_String.Type;

export const AgenticConnectorCommand = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "AgenticConnectorCommand" }),
  ),
);

export type AgenticConnectorCommand = typeof Schema_String.Type;

export const AgenticConnectorArgument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "AgenticConnectorArgument" }),
  ),
);

export type AgenticConnectorArgument = typeof Schema_String.Type;

export const AgenticConnectorAuthType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OAUTH"), Literal("API_KEY"), Literal("NONE")]).annotate({
    identifier: "AgenticConnectorAuthType",
  }),
);

export type AgenticConnectorAuthType = "OAUTH" | "API_KEY" | "NONE";

export const SecretsManagerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_41.annotate({ identifier: "SecretsManagerArn" }),
  ),
);

export type SecretsManagerArn = typeof Schema_String.Type;

export const AgenticConnectorToolName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "AgenticConnectorToolName" }),
  ),
);

export type AgenticConnectorToolName = typeof Schema_String.Type;

export const AgenticConnectorErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Literal("NOT_FOUND").annotate({ identifier: "AgenticConnectorErrorCode" }),
);

export type AgenticConnectorErrorCode = "NOT_FOUND";

export const AgenticContextErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Literal("NOT_FOUND").annotate({ identifier: "AgenticContextErrorCode" }),
);

export type AgenticContextErrorCode = "NOT_FOUND";

export const AgenticPersonaConfigurationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("NOT_FOUND").annotate({
      identifier: "AgenticPersonaConfigurationErrorCode",
    }),
  );

export type AgenticPersonaConfigurationErrorCode = "NOT_FOUND";

export const ModelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ModelName" }),
  ),
);

export type ModelName = typeof Schema_String.Type;

export const ModelErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Literal("NOT_FOUND").annotate({ identifier: "ModelErrorCode" }),
);

export type ModelErrorCode = "NOT_FOUND";

export const WorkspaceEnforcedPolicyErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("NOT_FOUND").annotate({
      identifier: "WorkspaceEnforcedPolicyErrorCode",
    }),
  );

export type WorkspaceEnforcedPolicyErrorCode = "NOT_FOUND";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(127).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const WorkspaceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("AVAILABLE"),
    Literal("IMPAIRED"),
    Literal("UNHEALTHY"),
    Literal("REBOOTING"),
    Literal("STARTING"),
    Literal("REBUILDING"),
    Literal("RESTORING"),
    Literal("MAINTENANCE"),
    Literal("ADMIN_MAINTENANCE"),
    Literal("TERMINATING"),
    Literal("TERMINATED"),
    Literal("SUSPENDED"),
    Literal("UPDATING"),
    Literal("STOPPING"),
    Literal("STOPPED"),
    Literal("ERROR"),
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
  Union([Literal("AVAILABLE"), Literal("PENDING"), Literal("ERROR")]).annotate({
    identifier: "WorkspaceBundleState",
  }),
);

export type WorkspaceBundleState = "AVAILABLE" | "PENDING" | "ERROR";

export const BundleType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REGULAR"), Literal("STANDBY")]).annotate({
    identifier: "BundleType",
  }),
);

export type BundleType = "REGULAR" | "STANDBY";

export const OperatingSystemType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("WINDOWS"), Literal("LINUX")]).annotate({
    identifier: "OperatingSystemType",
  }),
);

export type OperatingSystemType = "WINDOWS" | "LINUX";

export const Ipv6Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_42.annotate({ identifier: "Ipv6Address" })),
);

export type Ipv6Address = typeof Schema_String.Type;

export const WorkspaceCategory: Codec<WorkspaceCategory> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("PERSONAL"), Literal("AGENTIC")]).annotate({
      identifier: "WorkspaceCategory",
    }),
  );

export type WorkspaceCategory = "PERSONAL" | "AGENTIC";

export const ApplicationSettingsStatusEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("DISABLED"), Literal("ENABLED")]).annotate({
      identifier: "ApplicationSettingsStatusEnum",
    }),
);

export type ApplicationSettingsStatusEnum = "DISABLED" | "ENABLED";

export const SettingsGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100),
    schemaPattern_43.annotate({ identifier: "SettingsGroup" }),
  ),
);

export type SettingsGroup = typeof Schema_String.Type;

export const CapacityStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailableUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    DesiredUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ActualUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ActiveUserSessions: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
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
  Union([
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("RUNNING"),
    Literal("STARTING"),
    Literal("STOPPED"),
    Literal("STOPPING"),
    Literal("UPDATING"),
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
    Union([
      Literal("PENDING"),
      Literal("COMPLETED"),
      Literal("FAILED"),
    ]).annotate({ identifier: "DedicatedTenancyModificationStateEnum" }),
  );

export type DedicatedTenancyModificationStateEnum =
  | "PENDING"
  | "COMPLETED"
  | "FAILED";

export const String2048 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "String2048" }),
  ),
);

export type String2048 = typeof Schema_String.Type;

export const WorkSpaceApplicationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("ERROR"),
    Literal("AVAILABLE"),
    Literal("UNINSTALL_ONLY"),
  ]).annotate({ identifier: "WorkSpaceApplicationState" }),
);

export type WorkSpaceApplicationState =
  | "PENDING"
  | "ERROR"
  | "AVAILABLE"
  | "UNINSTALL_ONLY";

export const ClientUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_25.annotate({ identifier: "ClientUrl" }),
  ),
);

export type ClientUrl = typeof Schema_String.Type;

export const ClientEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(64),
    schemaPattern_44.annotate({ identifier: "ClientEmail" }),
  ),
);

export type ClientEmail = typeof Schema_String.Type;

export const ConnectionAliasState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("DELETING"),
  ]).annotate({ identifier: "ConnectionAliasState" }),
);

export type ConnectionAliasState = "CREATING" | "CREATED" | "DELETING";

export const Ec2ImportTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(19),
    isMaxCodePoints(28),
    schemaPattern_46.annotate({ identifier: "Ec2ImportTaskId" }),
  ),
);

export type Ec2ImportTaskId = typeof Schema_String.Type;

export const ImageBuildVersionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_47.annotate({ identifier: "ImageBuildVersionArn" }),
  ),
);

export type ImageBuildVersionArn = typeof Schema_String.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ErrorCode" }),
  ),
);

export type ErrorCode = typeof Schema_String.Type;

export const ImageErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ImageErrorMessage" }),
  ),
);

export type ImageErrorMessage = typeof Schema_String.Type;

export const DescribeWorkspaceDirectoriesFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("USER_IDENTITY_TYPE"), Literal("WORKSPACE_TYPE")]).annotate({
      identifier: "DescribeWorkspaceDirectoriesFilterName",
    }),
  );

export type DescribeWorkspaceDirectoriesFilterName =
  | "USER_IDENTITY_TYPE"
  | "WORKSPACE_TYPE";

export const DescribeWorkspaceDirectoriesFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_48.annotate({
        identifier: "DescribeWorkspaceDirectoriesFilterValue",
      }),
    ),
  );

export type DescribeWorkspaceDirectoriesFilterValue = typeof Schema_String.Type;

export const RegistrationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20).annotate({ identifier: "RegistrationCode" }),
  ),
);

export type RegistrationCode = typeof Schema_String.Type;

export const WorkspaceDirectoryType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SIMPLE_AD"),
    Literal("AD_CONNECTOR"),
    Literal("CUSTOMER_MANAGED"),
    Literal("AWS_IAM_IDENTITY_CENTER"),
  ]).annotate({ identifier: "WorkspaceDirectoryType" }),
);

export type WorkspaceDirectoryType =
  | "SIMPLE_AD"
  | "AD_CONNECTOR"
  | "CUSTOMER_MANAGED"
  | "AWS_IAM_IDENTITY_CENTER";

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(11),
    isMaxCodePoints(20),
    schemaPattern_49.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof Schema_String.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CONNECTED"),
    Literal("DISCONNECTED"),
    Literal("UNKNOWN"),
  ]).annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = "CONNECTED" | "DISCONNECTED" | "UNKNOWN";

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SAML").annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = "SAML";

export const SessionConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONNECTED"), Literal("NOT_CONNECTED")]).annotate({
    identifier: "SessionConnectionState",
  }),
);

export type SessionConnectionState = "CONNECTED" | "NOT_CONNECTED";

export const SessionInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_50.annotate({ identifier: "SessionInstanceId" }),
  ),
);

export type SessionInstanceId = typeof Schema_String.Type;

export const DescribeWorkspacesPoolsFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("PoolName").annotate({
      identifier: "DescribeWorkspacesPoolsFilterName",
    }),
  );

export type DescribeWorkspacesPoolsFilterName = "PoolName";

export const DescribeWorkspacesPoolsFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_51.annotate({
        identifier: "DescribeWorkspacesPoolsFilterValue",
      }),
    ),
  );

export type DescribeWorkspacesPoolsFilterValue = typeof Schema_String.Type;

export const DescribeWorkspacesPoolsFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("EQUALS"),
      Literal("NOTEQUALS"),
      Literal("CONTAINS"),
      Literal("NOTCONTAINS"),
    ]).annotate({ identifier: "DescribeWorkspacesPoolsFilterOperator" }),
  );

export type DescribeWorkspacesPoolsFilterOperator =
  | "EQUALS"
  | "NOTEQUALS"
  | "CONTAINS"
  | "NOTCONTAINS";

export const AgenticAccountSetupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NOT_SET_UP"),
    Literal("SETTING_UP"),
    Literal("READY"),
    Literal("SETUP_FAILED"),
    Literal("FAILED"),
    Literal("UPDATING"),
    Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "AgenticAccountSetupStatus" }),
);

export type AgenticAccountSetupStatus =
  | "NOT_SET_UP"
  | "SETTING_UP"
  | "READY"
  | "SETUP_FAILED"
  | "FAILED"
  | "UPDATING"
  | "UPDATE_FAILED";

export const AgenticAccountSetupErrorCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INFERENCE_PROVIDER_ACCESS_DENIED"),
      Literal("GATEWAY_FAILED"),
      Literal("ROLE_NOT_ASSUMABLE"),
      Literal("INSUFFICIENT_CAPACITY"),
      Literal("UNKNOWN"),
      Literal("INTERNAL_ERROR"),
    ]).annotate({ identifier: "AgenticAccountSetupErrorCode" }),
);

export type AgenticAccountSetupErrorCode =
  | "INFERENCE_PROVIDER_ACCESS_DENIED"
  | "GATEWAY_FAILED"
  | "ROLE_NOT_ASSUMABLE"
  | "INSUFFICIENT_CAPACITY"
  | "UNKNOWN"
  | "INTERNAL_ERROR";

export const AgenticAccountSetupErrorMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024).annotate({
        identifier: "AgenticAccountSetupErrorMessage",
      }),
    ),
);

export type AgenticAccountSetupErrorMessage = typeof Schema_String.Type;

export const DefaultLogo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1500000).annotate({ identifier: "DefaultLogo" }),
  ),
);

export type DefaultLogo = typeof Schema_String.Type;

export const IosLogo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(447000).annotate({ identifier: "IosLogo" }),
  ),
);

export type IosLogo = typeof Schema_String.Type;

export const Ios2XLogo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1770000).annotate({ identifier: "Ios2XLogo" }),
  ),
);

export type Ios2XLogo = typeof Schema_String.Type;

export const Ios3XLogo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1770000).annotate({ identifier: "Ios3XLogo" }),
  ),
);

export type Ios3XLogo = typeof Schema_String.Type;

export const AccountModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Literal("ASSOCIATED").annotate({ identifier: "AccountModelStatus" }),
);

export type AccountModelStatus = "ASSOCIATED";

export const CertificateBasedAuthStatusEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("DISABLED"), Literal("ENABLED")]).annotate({
      identifier: "CertificateBasedAuthStatusEnum",
    }),
);

export type CertificateBasedAuthStatusEnum = "DISABLED" | "ENABLED";

export const CertificateAuthorityArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(200),
    schemaPattern_52.annotate({ identifier: "CertificateAuthorityArn" }),
  ),
);

export type CertificateAuthorityArn = typeof Schema_String.Type;

export const ReconnectEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ReconnectEnum",
  }),
);

export type ReconnectEnum = "ENABLED" | "DISABLED";

export const LogUploadEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "LogUploadEnum",
  }),
);

export type LogUploadEnum = "ENABLED" | "DISABLED";

export const ClientExperiencePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern_53.annotate({ identifier: "ClientExperiencePolicy" }),
  ),
);

export type ClientExperiencePolicy = typeof Schema_String.Type;

export const SamlStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISABLED"),
    Literal("ENABLED"),
    Literal("ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK"),
  ]).annotate({ identifier: "SamlStatusEnum" }),
);

export type SamlStatusEnum =
  | "DISABLED"
  | "ENABLED"
  | "ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK";

export const SamlUserAccessUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    isMaxCodePoints(200),
    schemaPattern_25.annotate({ identifier: "SamlUserAccessUrl" }),
  ),
);

export type SamlUserAccessUrl = typeof Schema_String.Type;

export const StreamingExperiencePreferredProtocolEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("TCP"), Literal("UDP")]).annotate({
      identifier: "StreamingExperiencePreferredProtocolEnum",
    }),
  );

export type StreamingExperiencePreferredProtocolEnum = "TCP" | "UDP";

export const AccessPropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALLOW"), Literal("DENY")]).annotate({
    identifier: "AccessPropertyValue",
  }),
);

export type AccessPropertyValue = "ALLOW" | "DENY";

export const RunningMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AUTO_STOP"),
    Literal("ALWAYS_ON"),
    Literal("MANUAL"),
  ]).annotate({ identifier: "RunningMode" }),
);

export type RunningMode = "AUTO_STOP" | "ALWAYS_ON" | "MANUAL";

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PCOIP"), Literal("WSP")]).annotate({
    identifier: "Protocol",
  }),
);

export type Protocol = "PCOIP" | "WSP";

export const MicrosoftEntraConfigTenantId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_54.annotate({ identifier: "MicrosoftEntraConfigTenantId" }),
    ),
);

export type MicrosoftEntraConfigTenantId = typeof Schema_String.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_55.annotate({ identifier: "DomainName" })),
);

export type DomainName = typeof Schema_String.Type;

export const AssociationErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ValidationError.InsufficientDiskSpace"),
    Literal("ValidationError.InsufficientMemory"),
    Literal("ValidationError.UnsupportedOperatingSystem"),
    Literal("DeploymentError.InternalServerError"),
    Literal("DeploymentError.WorkspaceUnreachable"),
    Literal("ValidationError.ApplicationOldVersionExists"),
  ]).annotate({ identifier: "AssociationErrorCode" }),
);

export type AssociationErrorCode =
  | "ValidationError.InsufficientDiskSpace"
  | "ValidationError.InsufficientMemory"
  | "ValidationError.UnsupportedOperatingSystem"
  | "DeploymentError.InternalServerError"
  | "DeploymentError.WorkspaceUnreachable"
  | "ValidationError.ApplicationOldVersionExists";

export const OAuthClientId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "OAuthClientId" }),
  ),
);

export type OAuthClientId = typeof Schema_String.Type;

export const OAuthScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "OAuthScope" }),
  ),
);

export type OAuthScope = typeof Schema_String.Type;

export const ModificationResourceEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ROOT_VOLUME"),
    Literal("USER_VOLUME"),
    Literal("COMPUTE_TYPE"),
    Literal("PROTOCOL"),
    Literal("NESTED_VIRTUALIZATION"),
  ]).annotate({ identifier: "ModificationResourceEnum" }),
);

export type ModificationResourceEnum =
  | "ROOT_VOLUME"
  | "USER_VOLUME"
  | "COMPUTE_TYPE"
  | "PROTOCOL"
  | "NESTED_VIRTUALIZATION";

export const ModificationStateEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UPDATE_INITIATED"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "ModificationStateEnum" }),
);

export type ModificationStateEnum =
  | "UPDATE_INITIATED"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_FAILED";

export const StandbyWorkspaceRelationshipType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("PRIMARY"), Literal("STANDBY")]).annotate({
      identifier: "StandbyWorkspaceRelationshipType",
    }),
  );

export type StandbyWorkspaceRelationshipType = "PRIMARY" | "STANDBY";

export const WorkspacesPoolErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IAM_SERVICE_ROLE_IS_MISSING"),
    Literal("IAM_SERVICE_ROLE_MISSING_ENI_DESCRIBE_ACTION"),
    Literal("IAM_SERVICE_ROLE_MISSING_ENI_CREATE_ACTION"),
    Literal("IAM_SERVICE_ROLE_MISSING_ENI_DELETE_ACTION"),
    Literal("NETWORK_INTERFACE_LIMIT_EXCEEDED"),
    Literal("INTERNAL_SERVICE_ERROR"),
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
    Literal("WORKSPACES_POOL_STOPPED"),
    Literal("WORKSPACES_POOL_INSTANCE_PROVISIONING_FAILURE"),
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
    Literal("DOMAIN_JOIN_ERROR_SECRET_ACTION_PERMISSION_IS_MISSING"),
    Literal("DOMAIN_JOIN_ERROR_SECRET_DECRYPTION_FAILURE"),
    Literal("DOMAIN_JOIN_ERROR_SECRET_STATE_INVALID"),
    Literal("DOMAIN_JOIN_ERROR_SECRET_NOT_FOUND"),
    Literal("DOMAIN_JOIN_ERROR_SECRET_VALUE_KEY_NOT_FOUND"),
    Literal("DOMAIN_JOIN_ERROR_SECRET_INVALID"),
    Literal("BUNDLE_NOT_FOUND"),
    Literal("DIRECTORY_NOT_FOUND"),
    Literal("INSUFFICIENT_PERMISSIONS_ERROR"),
    Literal("DEFAULT_OU_IS_MISSING"),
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
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_56.annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof Schema_String.Type;

export const ClientLoginMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2000),
    schemaPattern_24.annotate({ identifier: "ClientLoginMessage" }),
  ),
);

export type ClientLoginMessage = typeof Schema_String.Type;

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NOT_ASSOCIATED"),
    Literal("ASSOCIATED_WITH_OWNER_ACCOUNT"),
    Literal("ASSOCIATED_WITH_SHARED_ACCOUNT"),
    Literal("PENDING_ASSOCIATION"),
    Literal("PENDING_DISASSOCIATION"),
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
    Union([
      Literal("OutdatedPowershellVersion"),
      Literal("OfficeInstalled"),
      Literal("PCoIPAgentInstalled"),
      Literal("WindowsUpdatesEnabled"),
      Literal("AutoMountDisabled"),
      Literal("WorkspacesBYOLAccountNotFound"),
      Literal("WorkspacesBYOLAccountDisabled"),
      Literal("DHCPDisabled"),
      Literal("DiskFreeSpace"),
      Literal("AdditionalDrivesAttached"),
      Literal("OSNotSupported"),
      Literal("DomainJoined"),
      Literal("AzureDomainJoined"),
      Literal("FirewallEnabled"),
      Literal("VMWareToolsInstalled"),
      Literal("DiskSizeExceeded"),
      Literal("IncompatiblePartitioning"),
      Literal("PendingReboot"),
      Literal("AutoLogonEnabled"),
      Literal("RealTimeUniversalDisabled"),
      Literal("MultipleBootPartition"),
      Literal("Requires64BitOS"),
      Literal("ZeroRearmCount"),
      Literal("InPlaceUpgrade"),
      Literal("AntiVirusInstalled"),
      Literal("UEFINotSupported"),
      Literal("UnknownError"),
      Literal("AppXPackagesInstalled"),
      Literal("ReservedStorageInUse"),
      Literal("AdditionalDrivesPresent"),
      Literal("WindowsUpdatesRequired"),
      Literal("SysPrepFileMissing"),
      Literal("UserProfileMissing"),
      Literal("InsufficientDiskSpace"),
      Literal("EnvironmentVariablesPathMissingEntries"),
      Literal("DomainAccountServicesFound"),
      Literal("InvalidIp"),
      Literal("RemoteDesktopServicesDisabled"),
      Literal("WindowsModulesInstallerDisabled"),
      Literal("AmazonSsmAgentEnabled"),
      Literal("UnsupportedSecurityProtocol"),
      Literal("MultipleUserProfiles"),
      Literal("StagedAppxPackage"),
      Literal("UnsupportedOsUpgrade"),
      Literal("InsufficientRearmCount"),
      Literal("ProtocolOSIncompatibility"),
      Literal("MemoryIntegrityIncompatibility"),
      Literal("RestrictedDriveLetterInUse"),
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

export const ContextFileName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_23.annotate({ identifier: "ContextFileName" }),
  ),
);

export type ContextFileName = typeof Schema_String.Type;

export const EnforcedPolicySyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_UPDATE"),
    Literal("IN_SYNC"),
    Literal("FAILED"),
  ]).annotate({ identifier: "EnforcedPolicySyncStatus" }),
);

export type EnforcedPolicySyncStatus = "PENDING_UPDATE" | "IN_SYNC" | "FAILED";

export const EnforcedPolicyErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Literal("POLICY_APPLY_FAILED").annotate({
    identifier: "EnforcedPolicyErrorCode",
  }),
);

export type EnforcedPolicyErrorCode = "POLICY_APPLY_FAILED";

export const AgenticRuntimeErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({
      identifier: "AgenticRuntimeErrorMessage",
    }),
  ),
);

export type AgenticRuntimeErrorMessage = typeof Schema_String.Type;

export const AgenticRuntimeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("PENDING"),
    Literal("IMPAIRED"),
    Literal("ERROR"),
    Literal("UNKNOWN"),
  ]).annotate({ identifier: "AgenticRuntimeStatus" }),
);

export type AgenticRuntimeStatus =
  | "AVAILABLE"
  | "PENDING"
  | "IMPAIRED"
  | "ERROR"
  | "UNKNOWN";

export const AgenticRuntimeErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BOOT"),
    Literal("INSTALL"),
    Literal("RECONCILE"),
    Literal("SELF_UPDATE"),
    Literal("ROLLBACK"),
    Literal("AGENT_UPDATE_REQUIRED"),
    Literal("CREDENTIAL_REFRESH_FAILING"),
    Literal("PERMISSION_DENIED"),
    Literal("SESSION_CAPACITY_EXHAUSTED"),
    Literal("BOOT_TIMED_OUT"),
    Literal("RECONCILE_TIMED_OUT"),
    Literal("CODING_AGENT_BINARY_MISSING"),
    Literal("CODING_AGENT_BINARY_CORRUPT"),
    Literal("CREDENTIALS_EXPIRED"),
    Literal("CONFIG_APPLY_FAILED"),
    Literal("DCV_CHANNEL_UNAVAILABLE"),
    Literal("WORKSPACE_NOT_RUNNING"),
    Literal("AGENT_UNREACHABLE"),
  ]).annotate({ identifier: "AgenticRuntimeErrorCode" }),
);

export type AgenticRuntimeErrorCode =
  | "BOOT"
  | "INSTALL"
  | "RECONCILE"
  | "SELF_UPDATE"
  | "ROLLBACK"
  | "AGENT_UPDATE_REQUIRED"
  | "CREDENTIAL_REFRESH_FAILING"
  | "PERMISSION_DENIED"
  | "SESSION_CAPACITY_EXHAUSTED"
  | "BOOT_TIMED_OUT"
  | "RECONCILE_TIMED_OUT"
  | "CODING_AGENT_BINARY_MISSING"
  | "CODING_AGENT_BINARY_CORRUPT"
  | "CREDENTIALS_EXPIRED"
  | "CONFIG_APPLY_FAILED"
  | "DCV_CHANNEL_UNAVAILABLE"
  | "WORKSPACE_NOT_RUNNING"
  | "AGENT_UNREACHABLE";

export const UserSettingActionEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CLIPBOARD_COPY_FROM_LOCAL_DEVICE"),
    Literal("CLIPBOARD_COPY_TO_LOCAL_DEVICE"),
    Literal("PRINTING_TO_LOCAL_DEVICE"),
    Literal("SMART_CARD"),
  ]).annotate({ identifier: "UserSettingActionEnum" }),
);

export type UserSettingActionEnum =
  | "CLIPBOARD_COPY_FROM_LOCAL_DEVICE"
  | "CLIPBOARD_COPY_TO_LOCAL_DEVICE"
  | "PRINTING_TO_LOCAL_DEVICE"
  | "SMART_CARD";

export const UserSettingPermissionEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "UserSettingPermissionEnum",
  }),
);

export type UserSettingPermissionEnum = "ENABLED" | "DISABLED";

export const StorageConnectorTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Literal("HOME_FOLDER").annotate({ identifier: "StorageConnectorTypeEnum" }),
);

export type StorageConnectorTypeEnum = "HOME_FOLDER";

export const StorageConnectorStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "StorageConnectorStatusEnum",
  }),
);

export type StorageConnectorStatusEnum = "ENABLED" | "DISABLED";

export const AGAModeForDirectoryEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED_AUTO"), Literal("DISABLED")]).annotate({
    identifier: "AGAModeForDirectoryEnum",
  }),
);

export type AGAModeForDirectoryEnum = "ENABLED_AUTO" | "DISABLED";

export const AGAPreferredProtocolForDirectory =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("TCP"), Literal("NONE")]).annotate({
      identifier: "AGAPreferredProtocolForDirectory",
    }),
  );

export type AGAPreferredProtocolForDirectory = "TCP" | "NONE";

export const InternetFallbackProtocol = /* @__PURE__ */ initializeSchema(() =>
  Literal("PCOIP").annotate({ identifier: "InternetFallbackProtocol" }),
);

export type InternetFallbackProtocol = "PCOIP";

export const AGAModeForWorkSpaceEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLED_AUTO"),
    Literal("DISABLED"),
    Literal("INHERITED"),
  ]).annotate({ identifier: "AGAModeForWorkSpaceEnum" }),
);

export type AGAModeForWorkSpaceEnum = "ENABLED_AUTO" | "DISABLED" | "INHERITED";

export const AGAPreferredProtocolForWorkSpace =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("TCP"), Literal("NONE"), Literal("INHERITED")]).annotate({
      identifier: "AGAPreferredProtocolForWorkSpace",
    }),
  );

export type AGAPreferredProtocolForWorkSpace = "TCP" | "NONE" | "INHERITED";

export const SnapshotPropertyName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INSTALLED_APPLICATIONS"),
    Literal("PROTOCOL_COMPATIBILITY"),
    Literal("FIRMWARE_COMPATIBILITY"),
  ]).annotate({ identifier: "SnapshotPropertyName" }),
);

export type SnapshotPropertyName =
  | "INSTALLED_APPLICATIONS"
  | "PROTOCOL_COMPATIBILITY"
  | "FIRMWARE_COMPATIBILITY";

export const AccessEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Literal("STREAMING_WSP").annotate({ identifier: "AccessEndpointType" }),
);

export type AccessEndpointType = "STREAMING_WSP";

export const AlphanumericDashUnderscoreNonEmptyString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_57.annotate({
        identifier: "AlphanumericDashUnderscoreNonEmptyString",
      }),
    ),
  );

export type AlphanumericDashUnderscoreNonEmptyString =
  typeof Schema_String.Type;

export const WorkSpaceApplicationSummaryDisplayName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(100).annotate({
        identifier: "WorkSpaceApplicationSummaryDisplayName",
      }),
    ),
  );

export type WorkSpaceApplicationSummaryDisplayName = typeof Schema_String.Type;

export const AcceptAccountLinkInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LinkId: LinkId,
      ClientToken: optionalKey(ClientToken),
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
  Struct({
    message: optionalKey(Schema_String),
    ResourceId: optionalKey(NonEmptyString),
    ResourceType: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
  readonly ResourceId?: NonEmptyString;
  readonly ResourceType?: typeof Schema_String.Type;
};

export const ResourceInUseException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    ResourceId: optionalKey(NonEmptyString),
  }),
);

export type ResourceInUseException = {
  readonly message?: typeof Schema_String.Type;
  readonly ResourceId?: NonEmptyString;
};

export const ResourceUnavailableException = ResourceInUseException;

export type ResourceUnavailableException = {
  readonly message?: typeof Schema_String.Type;
  readonly ResourceId?: NonEmptyString;
};

export const DeleteTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      ResourceIds: Schema_Array(NonEmptyString).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }),
);

export type DescribeClientPropertiesRequest = {
  readonly ResourceIds: ReadonlyArray<NonEmptyString>;
};

export const DescribeTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: NonEmptyString,
  }),
);

export type DescribeTagsRequest = {
  readonly ResourceId: NonEmptyString;
};

export const UserStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Capacity: NonEmptyString,
  }).annotate({ identifier: "UserStorage" }),
);

export type UserStorage = {
  readonly Capacity: NonEmptyString;
};

export const RootStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Capacity: NonEmptyString,
  }).annotate({ identifier: "RootStorage" }),
);

export type RootStorage = {
  readonly Capacity: NonEmptyString;
};

export const NetworkAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EniPrivateIpAddress: optionalKey(NonEmptyString),
    EniId: optionalKey(NonEmptyString),
  }).annotate({ identifier: "NetworkAccessConfiguration" }),
);

export type NetworkAccessConfiguration = {
  readonly EniPrivateIpAddress?: NonEmptyString;
  readonly EniId?: NonEmptyString;
};

export const AssociateAccountModelsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelIds: Schema_Array(ModelId).check(isMinLength(1), isMaxLength(25)),
    }),
);

export type AssociateAccountModelsRequest = {
  readonly ModelIds: ReadonlyArray<ModelId>;
};

export const BatchGetModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelIds: Schema_Array(ModelId).check(isMinLength(1), isMaxLength(100)),
  }),
);

export type BatchGetModelRequest = {
  readonly ModelIds: ReadonlyArray<ModelId>;
};

export const DisassociateAccountModelsRequest = AssociateAccountModelsRequest;

export type DisassociateAccountModelsRequest = {
  readonly ModelIds: ReadonlyArray<ModelId>;
};

export const AssociateWorkspaceModelsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkspaceId: WorkspaceId,
      ModelIds: Schema_Array(ModelId).check(isMinLength(1), isMaxLength(25)),
    }),
);

export type AssociateWorkspaceModelsRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly ModelIds: ReadonlyArray<ModelId>;
};

export const DeployWorkspaceApplicationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkspaceId: WorkspaceId,
      Force: optionalKey(Schema_Boolean),
    }),
  );

export type DeployWorkspaceApplicationsRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly Force?: typeof Schema_Boolean.Type;
};

export const DescribeWorkspaceSnapshotsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkspaceId: WorkspaceId,
    }),
  );

export type DescribeWorkspaceSnapshotsRequest = {
  readonly WorkspaceId: WorkspaceId;
};

export const DisassociateWorkspaceModelsRequest =
  AssociateWorkspaceModelsRequest;

export type DisassociateWorkspaceModelsRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly ModelIds: ReadonlyArray<ModelId>;
};

export const GetAgenticWorkspaceConfigurationRequest =
  DescribeWorkspaceSnapshotsRequest;

export type GetAgenticWorkspaceConfigurationRequest = {
  readonly WorkspaceId: WorkspaceId;
};

export const MigrateWorkspaceResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceWorkspaceId: optionalKey(WorkspaceId),
    TargetWorkspaceId: optionalKey(WorkspaceId),
  }),
);

export type MigrateWorkspaceResult = {
  readonly SourceWorkspaceId?: WorkspaceId;
  readonly TargetWorkspaceId?: WorkspaceId;
};

export const RestoreWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspaceId: WorkspaceId,
    SelectedSnapshotTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type RestoreWorkspaceRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly SelectedSnapshotTimestamp?: typeof Schema_Number.Type;
};

export const RebootRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspaceId: WorkspaceId,
  }).annotate({ identifier: "RebootRequest" }),
);

export type RebootRequest = {
  readonly WorkspaceId: WorkspaceId;
};

export const FailedWorkspaceChangeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkspaceId: optionalKey(WorkspaceId),
      ErrorCode: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "FailedWorkspaceChangeRequest" }),
);

export type FailedWorkspaceChangeRequest = {
  readonly WorkspaceId?: WorkspaceId;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const RebuildRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspaceId: WorkspaceId,
    SelectedSnapshotTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RebuildRequest" }),
);

export type RebuildRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly SelectedSnapshotTimestamp?: typeof Schema_Number.Type;
};

export const StartRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspaceId: optionalKey(WorkspaceId),
  }).annotate({ identifier: "StartRequest" }),
);

export type StartRequest = {
  readonly WorkspaceId?: WorkspaceId;
};

export const StopRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspaceId: optionalKey(WorkspaceId),
  }).annotate({ identifier: "StopRequest" }),
);

export type StopRequest = {
  readonly WorkspaceId?: WorkspaceId;
};

export const TerminateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspaceId: WorkspaceId,
  }).annotate({ identifier: "TerminateRequest" }),
);

export type TerminateRequest = {
  readonly WorkspaceId: WorkspaceId;
};

export const AssociateAgentEnforcedPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkspaceId: WorkspaceId,
      PolicyId: AgentEnforcedPolicyId,
    }),
  );

export type AssociateAgentEnforcedPolicyRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly PolicyId: AgentEnforcedPolicyId;
};

export const BatchGetAgentEnforcedPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyIds: Schema_Array(AgentEnforcedPolicyId).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type BatchGetAgentEnforcedPolicyRequest = {
  readonly PolicyIds: ReadonlyArray<AgentEnforcedPolicyId>;
};

export const DeleteAgentEnforcedPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyId: AgentEnforcedPolicyId,
    }),
  );

export type DeleteAgentEnforcedPolicyRequest = {
  readonly PolicyId: AgentEnforcedPolicyId;
};

export const AssociateConnectionAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      AliasId: optionalKey(ConnectionAliasId),
    }),
);

export type CreateConnectionAliasResult = {
  readonly AliasId?: ConnectionAliasId;
};

export const DeleteConnectionAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      ConnectionIdentifier: optionalKey(ConnectionIdentifier),
    }),
);

export type AssociateConnectionAliasResult = {
  readonly ConnectionIdentifier?: ConnectionIdentifier;
};

export const DeregisterWorkspaceDirectoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryId: DirectoryId,
    }),
  );

export type DeregisterWorkspaceDirectoryRequest = {
  readonly DirectoryId: DirectoryId;
};

export const DescribeClientBrandingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceId: DirectoryId,
    }),
);

export type DescribeClientBrandingRequest = {
  readonly ResourceId: DirectoryId;
};

export const AssociateIpGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DirectoryId: DirectoryId,
    GroupIds: Schema_Array(IpGroupId),
  }),
);

export type AssociateIpGroupsRequest = {
  readonly DirectoryId: DirectoryId;
  readonly GroupIds: ReadonlyArray<IpGroupId>;
};

export const CreateIpGroupResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupId: optionalKey(IpGroupId),
  }),
);

export type CreateIpGroupResult = {
  readonly GroupId?: IpGroupId;
};

export const DeleteIpGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    GroupId: IpGroupId,
    UserRules: Schema_Array(Schema_String),
  }),
);

export type RevokeIpRulesRequest = {
  readonly GroupId: IpGroupId;
  readonly UserRules: ReadonlyArray<typeof Schema_String.Type>;
};

export const AssociateWorkspaceAgenticConnectorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkspaceId: WorkspaceId,
      AgenticConnectorIds: Schema_Array(AgenticConnectorId).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }),
  );

export type AssociateWorkspaceAgenticConnectorsRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly AgenticConnectorIds: ReadonlyArray<AgenticConnectorId>;
};

export const BatchGetAgenticConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AgenticConnectorIds: Schema_Array(AgenticConnectorId).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }),
);

export type BatchGetAgenticConnectorRequest = {
  readonly AgenticConnectorIds: ReadonlyArray<AgenticConnectorId>;
};

export const DisassociateWorkspaceAgenticConnectorsRequest =
  AssociateWorkspaceAgenticConnectorsRequest;

export type DisassociateWorkspaceAgenticConnectorsRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly AgenticConnectorIds: ReadonlyArray<AgenticConnectorId>;
};

export const AssociateWorkspaceAgenticContextsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkspaceId: WorkspaceId,
      AgenticContextIds: Schema_Array(AgenticContextId).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    }),
  );

export type AssociateWorkspaceAgenticContextsRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly AgenticContextIds: ReadonlyArray<AgenticContextId>;
};

export const BatchGetAgenticContextMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticContextIds: Schema_Array(AgenticContextId).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
  );

export type BatchGetAgenticContextMetadataRequest = {
  readonly AgenticContextIds: ReadonlyArray<AgenticContextId>;
};

export const CreateAgenticContextResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgenticContextId: AgenticContextId,
  }),
);

export type CreateAgenticContextResult = {
  readonly AgenticContextId: AgenticContextId;
};

export const DeleteAgenticContextRequest = CreateAgenticContextResult;

export type DeleteAgenticContextRequest = {
  readonly AgenticContextId: AgenticContextId;
};

export const DisassociateWorkspaceAgenticContextsRequest =
  AssociateWorkspaceAgenticContextsRequest;

export type DisassociateWorkspaceAgenticContextsRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly AgenticContextIds: ReadonlyArray<AgenticContextId>;
};

export const GetAgenticContextRequest = CreateAgenticContextResult;

export type GetAgenticContextRequest = {
  readonly AgenticContextId: AgenticContextId;
};

export const AssociateWorkspaceApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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

export const AssociateWorkspaceEnforcedPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkspaceId: WorkspaceId,
      PolicyId: WorkspaceEnforcedPolicyId,
    }),
  );

export type AssociateWorkspaceEnforcedPolicyRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly PolicyId: WorkspaceEnforcedPolicyId;
};

export const BatchGetWorkspaceEnforcedPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyIds: Schema_Array(WorkspaceEnforcedPolicyId).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type BatchGetWorkspaceEnforcedPolicyRequest = {
  readonly PolicyIds: ReadonlyArray<WorkspaceEnforcedPolicyId>;
};

export const DeleteWorkspaceEnforcedPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyId: WorkspaceEnforcedPolicyId,
    }),
  );

export type DeleteWorkspaceEnforcedPolicyRequest = {
  readonly PolicyId: WorkspaceEnforcedPolicyId;
};

export const AuthorizeIpRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    groupId: optionalKey(IpGroupId),
    groupName: optionalKey(Schema_String),
    groupDesc: optionalKey(Schema_String),
    userRules: optionalKey(Schema_Array(IpRuleItem)),
  }).annotate({ identifier: "WorkspacesIpGroup" }),
);

export type WorkspacesIpGroup = {
  readonly groupId?: IpGroupId;
  readonly groupName?: typeof Schema_String.Type;
  readonly groupDesc?: typeof Schema_String.Type;
  readonly userRules?: ReadonlyArray<IpRuleItem>;
};

export const BatchGetAgentRuntimeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AgentRuntimeIds: Schema_Array(AgentRuntimeId).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type BatchGetAgentRuntimeRequest = {
  readonly AgentRuntimeIds: ReadonlyArray<AgentRuntimeId>;
};

export const BatchGetAgenticPersonaConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticPersonaConfigurationIds: Schema_Array(
        AgenticPersonaConfigurationId,
      ).check(isMinLength(1), isMaxLength(100)),
    }),
  );

export type BatchGetAgenticPersonaConfigurationRequest = {
  readonly AgenticPersonaConfigurationIds: ReadonlyArray<AgenticPersonaConfigurationId>;
};

export const CreateAgenticPersonaConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticPersonaConfigurationId: AgenticPersonaConfigurationId,
    }),
  );

export type CreateAgenticPersonaConfigurationResult = {
  readonly AgenticPersonaConfigurationId: AgenticPersonaConfigurationId;
};

export const DeleteAgenticPersonaConfigurationRequest =
  CreateAgenticPersonaConfigurationResult;

export type DeleteAgenticPersonaConfigurationRequest = {
  readonly AgenticPersonaConfigurationId: AgenticPersonaConfigurationId;
};

export const CopyWorkspaceImageResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageId: optionalKey(WorkspaceImageId),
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
    Struct({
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
    Struct({
      TargetAccountId: AwsAccount,
      ClientToken: optionalKey(ClientToken),
    }),
  );

export type CreateAccountLinkInvitationRequest = {
  readonly TargetAccountId: AwsAccount;
  readonly ClientToken?: ClientToken;
};

export const GetAccountLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LinkId: optionalKey(LinkId),
    LinkedAccountId: optionalKey(AwsAccount),
  }),
);

export type GetAccountLinkRequest = {
  readonly LinkId?: LinkId;
  readonly LinkedAccountId?: AwsAccount;
};

export const UpdateWorkspaceImagePermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
  Struct({
    SharedAccountId: AwsAccount,
    AllowAssociation: Schema_Boolean,
  }).annotate({ identifier: "ConnectionAliasPermission" }),
);

export type ConnectionAliasPermission = {
  readonly SharedAccountId: AwsAccount;
  readonly AllowAssociation: typeof Schema_Boolean.Type;
};

export const ImagePermission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SharedAccountId: optionalKey(AwsAccount),
  }).annotate({ identifier: "ImagePermission" }),
);

export type ImagePermission = {
  readonly SharedAccountId?: AwsAccount;
};

export const StartAgenticAccountSetupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(IdempotencyToken),
    }),
);

export type StartAgenticAccountSetupRequest = {
  readonly ClientToken?: IdempotencyToken;
};

export const AgenticContextSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgenticContextId,
    Name: AgenticContextName,
    Description: optionalKey(AgenticContextDescription),
    ContextType: AgenticContextType,
  }).annotate({ identifier: "AgenticContextSummary" }),
);

export type AgenticContextSummary = {
  readonly Id: AgenticContextId;
  readonly Name: AgenticContextName;
  readonly Description?: AgenticContextDescription;
  readonly ContextType: AgenticContextType;
};

export const AgenticContextMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgenticContextId,
    Name: AgenticContextName,
    Description: optionalKey(AgenticContextDescription),
    ContextType: AgenticContextType,
    TargetFilePath: AgenticContextTargetFilePath,
    ContextBodySizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AgenticContextMetadata" }),
);

export type AgenticContextMetadata = {
  readonly Id: AgenticContextId;
  readonly Name: AgenticContextName;
  readonly Description?: AgenticContextDescription;
  readonly ContextType: AgenticContextType;
  readonly TargetFilePath: AgenticContextTargetFilePath;
  readonly ContextBodySizeBytes?: typeof Schema_Number.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const AgenticContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgenticContextId,
    Name: AgenticContextName,
    Description: optionalKey(AgenticContextDescription),
    ContextType: AgenticContextType,
    TargetFilePath: AgenticContextTargetFilePath,
    ContextBody: optionalKey(AgenticContextBody),
    ContextBodySizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AgenticContext" }),
);

export type AgenticContext = {
  readonly Id: AgenticContextId;
  readonly Name: AgenticContextName;
  readonly Description?: AgenticContextDescription;
  readonly ContextType: AgenticContextType;
  readonly TargetFilePath: AgenticContextTargetFilePath;
  readonly ContextBody?: AgenticContextBody;
  readonly ContextBodySizeBytes?: typeof Schema_Number.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const AgenticPersonaConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: AgenticPersonaConfigurationId,
      Name: AgenticPersonaConfigurationName,
      Description: optionalKey(AgenticPersonaConfigurationDescription),
      AgentRuntimeId: AgentRuntimeId,
      ModelIds: Schema_Array(ModelId).check(isMinLength(1), isMaxLength(25)),
      AgenticConnectorIds: optionalKey(
        Schema_Array(AgenticConnectorId).check(isMinLength(0), isMaxLength(25)),
      ),
      AgenticContextIds: optionalKey(
        Schema_Array(AgenticContextId).check(isMinLength(0), isMaxLength(50)),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      WorkspaceEnforcedPolicyId: optionalKey(WorkspaceEnforcedPolicyId),
      AgentEnforcedPolicyId: optionalKey(AgentEnforcedPolicyId),
      AgenticManagementMode: optionalKey(AgenticManagementMode),
    }).annotate({ identifier: "AgenticPersonaConfiguration" }),
);

export type AgenticPersonaConfiguration = {
  readonly Id: AgenticPersonaConfigurationId;
  readonly Name: AgenticPersonaConfigurationName;
  readonly Description?: AgenticPersonaConfigurationDescription;
  readonly AgentRuntimeId: AgentRuntimeId;
  readonly ModelIds: ReadonlyArray<ModelId>;
  readonly AgenticConnectorIds?: ReadonlyArray<AgenticConnectorId>;
  readonly AgenticContextIds?: ReadonlyArray<AgenticContextId>;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly WorkspaceEnforcedPolicyId?: WorkspaceEnforcedPolicyId;
  readonly AgentEnforcedPolicyId?: AgentEnforcedPolicyId;
  readonly AgenticManagementMode?: AgenticManagementMode;
};

export const AgenticPersonaConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: AgenticPersonaConfigurationId,
      Name: AgenticPersonaConfigurationName,
      Description: optionalKey(AgenticPersonaConfigurationDescription),
      AgenticManagementMode: optionalKey(AgenticManagementMode),
    }).annotate({ identifier: "AgenticPersonaConfigurationSummary" }),
  );

export type AgenticPersonaConfigurationSummary = {
  readonly Id: AgenticPersonaConfigurationId;
  readonly Name: AgenticPersonaConfigurationName;
  readonly Description?: AgenticPersonaConfigurationDescription;
  readonly AgenticManagementMode?: AgenticManagementMode;
};

export const CreateConnectClientAddInRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      AddInId: optionalKey(AmazonUuid),
    }),
);

export type CreateConnectClientAddInResult = {
  readonly AddInId?: AmazonUuid;
};

export const DeleteConnectClientAddInRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      SessionId: AmazonUuid,
    }),
  );

export type TerminateWorkspacesPoolSessionRequest = {
  readonly SessionId: AmazonUuid;
};

export const UpdateConnectClientAddInRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AddInId: AmazonUuid,
      ResourceId: DirectoryId,
      Name: optionalKey(AddInName),
      URL: optionalKey(AddInUrl),
    }),
);

export type UpdateConnectClientAddInRequest = {
  readonly AddInId: AmazonUuid;
  readonly ResourceId: DirectoryId;
  readonly Name?: AddInName;
  readonly URL?: AddInUrl;
};

export const ConnectClientAddIn = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddInId: optionalKey(AmazonUuid),
    ResourceId: optionalKey(DirectoryId),
    Name: optionalKey(AddInName),
    URL: optionalKey(AddInUrl),
  }).annotate({ identifier: "ConnectClientAddIn" }),
);

export type ConnectClientAddIn = {
  readonly AddInId?: AmazonUuid;
  readonly ResourceId?: DirectoryId;
  readonly Name?: AddInName;
  readonly URL?: AddInUrl;
};

export const UpdateResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpdateAvailable: optionalKey(Schema_Boolean),
    Description: optionalKey(UpdateDescription),
  }).annotate({ identifier: "UpdateResult" }),
);

export type UpdateResult = {
  readonly UpdateAvailable?: typeof Schema_Boolean.Type;
  readonly Description?: UpdateDescription;
};

export const DeleteWorkspaceBundleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BundleId: optionalKey(BundleId),
    }),
);

export type DeleteWorkspaceBundleRequest = {
  readonly BundleId?: BundleId;
};

export const MigrateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      BundleId: optionalKey(BundleId),
      ImageId: optionalKey(WorkspaceImageId),
    }),
);

export type UpdateWorkspaceBundleRequest = {
  readonly BundleId?: BundleId;
  readonly ImageId?: WorkspaceImageId;
};

export const DeleteClientBrandingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceId: DirectoryId,
      Platforms: Schema_Array(ClientDeviceType).check(
        isMinLength(1),
        isMaxLength(6),
      ),
    }),
);

export type DeleteClientBrandingRequest = {
  readonly ResourceId: DirectoryId;
  readonly Platforms: ReadonlyArray<ClientDeviceType>;
};

export const DescribeAccountResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DedicatedTenancySupport: optionalKey(DedicatedTenancySupportResultEnum),
    DedicatedTenancyManagementCidrRange: optionalKey(
      DedicatedTenancyManagementCidrRange,
    ),
    DedicatedTenancyAccountType: optionalKey(DedicatedTenancyAccountType),
    Message: optionalKey(Schema_String),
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
    Struct({
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeAccountModificationsRequest = {
  readonly NextToken?: PaginationToken;
};

export const DescribeConnectClientAddInsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceId: DirectoryId,
      NextToken: optionalKey(PaginationToken),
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
    }),
  );

export type DescribeConnectClientAddInsRequest = {
  readonly ResourceId: DirectoryId;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeConnectionAliasPermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AliasId: ConnectionAliasId,
      NextToken: optionalKey(PaginationToken),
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
    }),
  );

export type DescribeConnectionAliasPermissionsRequest = {
  readonly AliasId: ConnectionAliasId;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeConnectionAliasesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AliasIds: optionalKey(
        Schema_Array(ConnectionAliasId).check(isMinLength(1), isMaxLength(25)),
      ),
      ResourceId: optionalKey(NonEmptyString),
      Limit: optionalKey(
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
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeConnectionAliasesRequest = {
  readonly AliasIds?: ReadonlyArray<ConnectionAliasId>;
  readonly ResourceId?: NonEmptyString;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const DescribeIpGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupIds: optionalKey(Schema_Array(IpGroupId)),
    NextToken: optionalKey(PaginationToken),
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
  }),
);

export type DescribeIpGroupsRequest = {
  readonly GroupIds?: ReadonlyArray<IpGroupId>;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeWorkspaceBundlesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BundleIds: optionalKey(
        Schema_Array(BundleId).check(isMinLength(1), isMaxLength(25)),
      ),
      Owner: optionalKey(Schema_String),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type DescribeWorkspaceBundlesRequest = {
  readonly BundleIds?: ReadonlyArray<BundleId>;
  readonly Owner?: typeof Schema_String.Type;
  readonly NextToken?: PaginationToken;
};

export const DescribeWorkspaceImagePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageId: WorkspaceImageId,
      NextToken: optionalKey(PaginationToken),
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
    }),
  );

export type DescribeWorkspaceImagePermissionsRequest = {
  readonly ImageId: WorkspaceImageId;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeWorkspacesConnectionStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkspaceIds: optionalKey(
        Schema_Array(WorkspaceId).check(isMinLength(1), isMaxLength(25)),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspacesConnectionStatusRequest = {
  readonly WorkspaceIds?: ReadonlyArray<WorkspaceId>;
  readonly NextToken?: PaginationToken;
};

export const ListAccountModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListAccountModelsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListAgenticContextsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextType: optionalKey(AgenticContextType),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListAgenticContextsRequest = {
  readonly ContextType?: AgenticContextType;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListAgenticPersonaConfigurationsRequest = ListAccountModelsRequest;

export type ListAgenticPersonaConfigurationsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListAvailableManagementCidrRangesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManagementCidrRanges: optionalKey(
        Schema_Array(DedicatedTenancyManagementCidrRange),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListAvailableManagementCidrRangesResult = {
  readonly ManagementCidrRanges?: ReadonlyArray<DedicatedTenancyManagementCidrRange>;
  readonly NextToken?: PaginationToken;
};

export const ListSupportedModelsRequest = ListAccountModelsRequest;

export type ListSupportedModelsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const DescribeApplicationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
      NextToken: optionalKey(PaginationToken),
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
  Struct({
    Name: optionalKey(Compute),
  }).annotate({ identifier: "ComputeType" }),
);

export type ComputeType = {
  readonly Name?: Compute;
};

export const DescribeApplicationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationIds: optionalKey(
        Schema_Array(WorkSpaceApplicationId).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
      ComputeTypeNames: optionalKey(Schema_Array(Compute)),
      LicenseType: optionalKey(WorkSpaceApplicationLicenseType),
      OperatingSystemNames: optionalKey(Schema_Array(OperatingSystemName)),
      Owner: optionalKey(WorkSpaceApplicationOwner),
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
      NextToken: optionalKey(PaginationToken),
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
    Struct({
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
    Struct({
      ImageId: optionalKey(WorkspaceImageId),
      State: optionalKey(CustomWorkspaceImageImportState),
    }),
  );

export type ImportCustomWorkspaceImageResult = {
  readonly ImageId?: WorkspaceImageId;
  readonly State?: CustomWorkspaceImageImportState;
};

export const DescribeImageAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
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
    Struct({
      ImageIds: optionalKey(
        Schema_Array(WorkspaceImageId).check(isMinLength(1), isMaxLength(25)),
      ),
      ImageType: optionalKey(ImageType),
      NextToken: optionalKey(PaginationToken),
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
    }),
);

export type DescribeWorkspaceImagesRequest = {
  readonly ImageIds?: ReadonlyArray<WorkspaceImageId>;
  readonly ImageType?: ImageType;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspaceIds: optionalKey(
      Schema_Array(WorkspaceId).check(isMinLength(1), isMaxLength(25)),
    ),
    DirectoryId: optionalKey(DirectoryId),
    UserName: optionalKey(UserName),
    BundleId: optionalKey(BundleId),
    Limit: optionalKey(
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
    NextToken: optionalKey(PaginationToken),
    WorkspaceName: optionalKey(WorkspaceName),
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
  Struct({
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
    Struct({
      PoolId: WorkspacesPoolId,
      UserId: optionalKey(WorkspacesPoolUserId),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspacesPoolSessionsRequest = {
  readonly PoolId: WorkspacesPoolId;
  readonly UserId?: WorkspacesPoolUserId;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListAccountLinksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LinkStatusFilter: optionalKey(Schema_Array(AccountLinkStatusEnum)),
    NextToken: optionalKey(PaginationToken),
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
  }),
);

export type ListAccountLinksRequest = {
  readonly LinkStatusFilter?: ReadonlyArray<AccountLinkStatusEnum>;
  readonly NextToken?: PaginationToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const AccountLink = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountLinkId: optionalKey(LinkId),
    AccountLinkStatus: optionalKey(AccountLinkStatusEnum),
    SourceAccountId: optionalKey(AwsAccount),
    TargetAccountId: optionalKey(AwsAccount),
  }).annotate({ identifier: "AccountLink" }),
);

export type AccountLink = {
  readonly AccountLinkId?: LinkId;
  readonly AccountLinkStatus?: AccountLinkStatusEnum;
  readonly SourceAccountId?: AwsAccount;
  readonly TargetAccountId?: AwsAccount;
};

export const ListAgentEnforcedPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Owner: optionalKey(ResourceOwnerType),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListAgentEnforcedPoliciesRequest = {
  readonly Owner?: ResourceOwnerType;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListWorkspaceEnforcedPoliciesRequest =
  ListAgentEnforcedPoliciesRequest;

export type ListWorkspaceEnforcedPoliciesRequest = {
  readonly Owner?: ResourceOwnerType;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const AgentEnforcedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgentEnforcedPolicyId,
    Name: EnforcedPolicyName,
    PolicyBody: EnforcedPolicyBody,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Owner: ResourceOwnerType,
  }).annotate({ identifier: "AgentEnforcedPolicy" }),
);

export type AgentEnforcedPolicy = {
  readonly Id: AgentEnforcedPolicyId;
  readonly Name: EnforcedPolicyName;
  readonly PolicyBody: EnforcedPolicyBody;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly Owner: ResourceOwnerType;
};

export const WorkspaceEnforcedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: WorkspaceEnforcedPolicyId,
    Name: EnforcedPolicyName,
    PolicyBody: EnforcedPolicyBody,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Owner: ResourceOwnerType,
  }).annotate({ identifier: "WorkspaceEnforcedPolicy" }),
);

export type WorkspaceEnforcedPolicy = {
  readonly Id: WorkspaceEnforcedPolicyId;
  readonly Name: EnforcedPolicyName;
  readonly PolicyBody: EnforcedPolicyBody;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly Owner: ResourceOwnerType;
};

export const AgentEnforcedPolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgentEnforcedPolicyId,
    Name: EnforcedPolicyName,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Owner: ResourceOwnerType,
  }).annotate({ identifier: "AgentEnforcedPolicySummary" }),
);

export type AgentEnforcedPolicySummary = {
  readonly Id: AgentEnforcedPolicyId;
  readonly Name: EnforcedPolicyName;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly Owner: ResourceOwnerType;
};

export const WorkspaceEnforcedPolicySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: WorkspaceEnforcedPolicyId,
      Name: EnforcedPolicyName,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Owner: ResourceOwnerType,
    }).annotate({ identifier: "WorkspaceEnforcedPolicySummary" }),
);

export type WorkspaceEnforcedPolicySummary = {
  readonly Id: WorkspaceEnforcedPolicyId;
  readonly Name: EnforcedPolicyName;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly Owner: ResourceOwnerType;
};

export const AgentEnforcedPolicyListSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: AgentEnforcedPolicyId,
      Name: EnforcedPolicyName,
      Owner: ResourceOwnerType,
    }).annotate({ identifier: "AgentEnforcedPolicyListSummary" }),
);

export type AgentEnforcedPolicyListSummary = {
  readonly Id: AgentEnforcedPolicyId;
  readonly Name: EnforcedPolicyName;
  readonly Owner: ResourceOwnerType;
};

export const WorkspaceEnforcedPolicyListSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: WorkspaceEnforcedPolicyId,
      Name: EnforcedPolicyName,
      Owner: ResourceOwnerType,
    }).annotate({ identifier: "WorkspaceEnforcedPolicyListSummary" }),
  );

export type WorkspaceEnforcedPolicyListSummary = {
  readonly Id: WorkspaceEnforcedPolicyId;
  readonly Name: EnforcedPolicyName;
  readonly Owner: ResourceOwnerType;
};

export const ListAgenticConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ActivationStatus: optionalKey(AgenticConnectorActivationStatus),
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
      NextToken: optionalKey(PaginationToken),
    }),
);

export type ListAgenticConnectorsRequest = {
  readonly ActivationStatus?: AgenticConnectorActivationStatus;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ListAvailableManagementCidrRangesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManagementCidrRangeConstraint: ManagementCidrRangeConstraint,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListAvailableManagementCidrRangesRequest = {
  readonly ManagementCidrRangeConstraint: ManagementCidrRangeConstraint;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const ModifyAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DedicatedTenancySupport: optionalKey(DedicatedTenancySupportEnum),
    DedicatedTenancyManagementCidrRange: optionalKey(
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
    Struct({
      DirectoryId: DirectoryId,
      EndpointEncryptionMode: EndpointEncryptionMode,
    }),
  );

export type ModifyEndpointEncryptionModeRequest = {
  readonly DirectoryId: DirectoryId;
  readonly EndpointEncryptionMode: EndpointEncryptionMode;
};

export const DataReplicationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataReplication: optionalKey(DataReplication),
    RecoverySnapshotTime: optionalKey(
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
    Struct({
      StandbyWorkspaceId: optionalKey(WorkspaceId),
      DataReplication: optionalKey(DataReplication),
      RecoverySnapshotTime: optionalKey(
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
    Struct({
      WorkspaceId: WorkspaceId,
      WorkspaceState: TargetWorkspaceState,
    }),
);

export type ModifyWorkspaceStateRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly WorkspaceState: TargetWorkspaceState;
};

export const IDCConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceArn: optionalKey(ARN),
    ApplicationArn: optionalKey(ARN),
  }).annotate({ identifier: "IDCConfig" }),
);

export type IDCConfig = {
  readonly InstanceArn?: ARN;
  readonly ApplicationArn?: ARN;
};

export const RegisterWorkspaceDirectoryResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryId: optionalKey(DirectoryId),
      State: optionalKey(WorkspaceDirectoryState),
    }),
  );

export type RegisterWorkspaceDirectoryResult = {
  readonly DirectoryId?: DirectoryId;
  readonly State?: WorkspaceDirectoryState;
};

export const UpdateAgenticConnectorActivationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticConnectorId: AgenticConnectorId,
      ActivationStatus: AgenticConnectorTargetActivationStatus,
    }),
  );

export type UpdateAgenticConnectorActivationStatusRequest = {
  readonly AgenticConnectorId: AgenticConnectorId;
  readonly ActivationStatus: AgenticConnectorTargetActivationStatus;
};

export const AgentEnforcedPolicyError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyId: AgentEnforcedPolicyId,
    ErrorCode: AgentEnforcedPolicyErrorCode,
    Message: AgenticBatchErrorMessage,
  }).annotate({ identifier: "AgentEnforcedPolicyError" }),
);

export type AgentEnforcedPolicyError = {
  readonly PolicyId: AgentEnforcedPolicyId;
  readonly ErrorCode: AgentEnforcedPolicyErrorCode;
  readonly Message: AgenticBatchErrorMessage;
};

export const AgentRuntime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgentRuntimeId,
    Name: AgentRuntimeName,
  }).annotate({ identifier: "AgentRuntime" }),
);

export type AgentRuntime = {
  readonly Id: AgentRuntimeId;
  readonly Name: AgentRuntimeName;
};

export const WorkspaceAgentRuntime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgentRuntimeId,
    Name: AgentRuntimeName,
  }).annotate({ identifier: "WorkspaceAgentRuntime" }),
);

export type WorkspaceAgentRuntime = {
  readonly Id: AgentRuntimeId;
  readonly Name: AgentRuntimeName;
};

export const AgentRuntimeError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentRuntimeId: AgentRuntimeId,
    ErrorCode: AgentRuntimeErrorCode,
    Message: AgenticBatchErrorMessage,
  }).annotate({ identifier: "AgentRuntimeError" }),
);

export type AgentRuntimeError = {
  readonly AgentRuntimeId: AgentRuntimeId;
  readonly ErrorCode: AgentRuntimeErrorCode;
  readonly Message: AgenticBatchErrorMessage;
};

export const WorkspaceAgenticConnector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgenticConnectorId,
    Name: AgenticConnectorName,
  }).annotate({ identifier: "WorkspaceAgenticConnector" }),
);

export type WorkspaceAgenticConnector = {
  readonly Id: AgenticConnectorId;
  readonly Name: AgenticConnectorName;
};

export const AgenticConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgenticConnectorId,
    Name: AgenticConnectorName,
    Description: optionalKey(AgenticConnectorDescription),
    ServerType: AgenticConnectorServerType,
    AuthType: AgenticConnectorAuthType,
    ActivationStatus: AgenticConnectorActivationStatus,
  }).annotate({ identifier: "AgenticConnectorSummary" }),
);

export type AgenticConnectorSummary = {
  readonly Id: AgenticConnectorId;
  readonly Name: AgenticConnectorName;
  readonly Description?: AgenticConnectorDescription;
  readonly ServerType: AgenticConnectorServerType;
  readonly AuthType: AgenticConnectorAuthType;
  readonly ActivationStatus: AgenticConnectorActivationStatus;
};

export const AgenticConnectorError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgenticConnectorId: AgenticConnectorId,
    ErrorCode: AgenticConnectorErrorCode,
    Message: AgenticBatchErrorMessage,
  }).annotate({ identifier: "AgenticConnectorError" }),
);

export type AgenticConnectorError = {
  readonly AgenticConnectorId: AgenticConnectorId;
  readonly ErrorCode: AgenticConnectorErrorCode;
  readonly Message: AgenticBatchErrorMessage;
};

export const AgenticContextError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgenticContextId: AgenticContextId,
    ErrorCode: AgenticContextErrorCode,
    Message: AgenticBatchErrorMessage,
  }).annotate({ identifier: "AgenticContextError" }),
);

export type AgenticContextError = {
  readonly AgenticContextId: AgenticContextId;
  readonly ErrorCode: AgenticContextErrorCode;
  readonly Message: AgenticBatchErrorMessage;
};

export const AgenticPersonaConfigurationError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticPersonaConfigurationId: AgenticPersonaConfigurationId,
      ErrorCode: AgenticPersonaConfigurationErrorCode,
      Message: AgenticBatchErrorMessage,
    }).annotate({ identifier: "AgenticPersonaConfigurationError" }),
  );

export type AgenticPersonaConfigurationError = {
  readonly AgenticPersonaConfigurationId: AgenticPersonaConfigurationId;
  readonly ErrorCode: AgenticPersonaConfigurationErrorCode;
  readonly Message: AgenticBatchErrorMessage;
};

export const Model = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelId: ModelId,
    Name: ModelName,
  }).annotate({ identifier: "Model" }),
);

export type Model = {
  readonly ModelId: ModelId;
  readonly Name: ModelName;
};

export const ModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelId: ModelId,
    Name: ModelName,
  }).annotate({ identifier: "ModelSummary" }),
);

export type ModelSummary = {
  readonly ModelId: ModelId;
  readonly Name: ModelName;
};

export const WorkspaceModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: ModelId,
    Name: ModelName,
  }).annotate({ identifier: "WorkspaceModel" }),
);

export type WorkspaceModel = {
  readonly Id: ModelId;
  readonly Name: ModelName;
};

export const ModelError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelId: ModelId,
    ErrorCode: ModelErrorCode,
    Message: AgenticBatchErrorMessage,
  }).annotate({ identifier: "ModelError" }),
);

export type ModelError = {
  readonly ModelId: ModelId;
  readonly ErrorCode: ModelErrorCode;
  readonly Message: AgenticBatchErrorMessage;
};

export const WorkspaceEnforcedPolicyError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyId: WorkspaceEnforcedPolicyId,
      ErrorCode: WorkspaceEnforcedPolicyErrorCode,
      Message: AgenticBatchErrorMessage,
    }).annotate({ identifier: "WorkspaceEnforcedPolicyError" }),
);

export type WorkspaceEnforcedPolicyError = {
  readonly PolicyId: WorkspaceEnforcedPolicyId;
  readonly ErrorCode: WorkspaceEnforcedPolicyErrorCode;
  readonly Message: AgenticBatchErrorMessage;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value?: TagValue;
};

export const PendingCreateStandbyWorkspacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserName: optionalKey(UserName),
      DirectoryId: optionalKey(DirectoryId),
      State: optionalKey(WorkspaceState),
      WorkspaceId: optionalKey(WorkspaceId),
    }).annotate({ identifier: "PendingCreateStandbyWorkspacesRequest" }),
  );

export type PendingCreateStandbyWorkspacesRequest = {
  readonly UserName?: UserName;
  readonly DirectoryId?: DirectoryId;
  readonly State?: WorkspaceState;
  readonly WorkspaceId?: WorkspaceId;
};

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(OperatingSystemType),
  }).annotate({ identifier: "OperatingSystem" }),
);

export type OperatingSystem = {
  readonly Type?: OperatingSystemType;
};

export const ApplicationSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ApplicationSettingsStatusEnum,
    SettingsGroup: optionalKey(SettingsGroup),
  }).annotate({ identifier: "ApplicationSettingsRequest" }),
);

export type ApplicationSettingsRequest = {
  readonly Status: ApplicationSettingsStatusEnum;
  readonly SettingsGroup?: SettingsGroup;
};

export const AccountModification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModificationState: optionalKey(DedicatedTenancyModificationStateEnum),
    DedicatedTenancySupport: optionalKey(DedicatedTenancySupportResultEnum),
    DedicatedTenancyManagementCidrRange: optionalKey(
      DedicatedTenancyManagementCidrRange,
    ),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ErrorCode: optionalKey(Schema_String),
    ErrorMessage: optionalKey(Schema_String),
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
  Struct({
    ApplicationId: optionalKey(WorkSpaceApplicationId),
    Created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: optionalKey(String2048),
    LicenseType: optionalKey(WorkSpaceApplicationLicenseType),
    Name: optionalKey(NonEmptyString),
    Owner: optionalKey(WorkSpaceApplicationOwner),
    State: optionalKey(WorkSpaceApplicationState),
    SupportedComputeTypeNames: optionalKey(Schema_Array(Compute)),
    SupportedOperatingSystemNames: optionalKey(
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
  Union(
    [
      Struct({
        Ec2ImportTaskId: Ec2ImportTaskId,
      }).annotate({ title: "Ec2ImportTaskId" }),
      Struct({
        ImageBuildVersionArn: ImageBuildVersionArn,
      }).annotate({ title: "ImageBuildVersionArn" }),
      Struct({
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
    Struct({
      ErrorCode: optionalKey(ErrorCode),
      ErrorMessage: optionalKey(ImageErrorMessage),
    }).annotate({ identifier: "CustomWorkspaceImageImportErrorDetails" }),
  );

export type CustomWorkspaceImageImportErrorDetails = {
  readonly ErrorCode?: ErrorCode;
  readonly ErrorMessage?: ImageErrorMessage;
};

export const DescribeWorkspaceDirectoriesFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: DescribeWorkspaceDirectoriesFilterName,
      Values: Schema_Array(DescribeWorkspaceDirectoriesFilterValue).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }).annotate({ identifier: "DescribeWorkspaceDirectoriesFilter" }),
  );

export type DescribeWorkspaceDirectoriesFilter = {
  readonly Name: DescribeWorkspaceDirectoriesFilterName;
  readonly Values: ReadonlyArray<DescribeWorkspaceDirectoriesFilterValue>;
};

export const WorkspaceCreationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnableInternetAccess: optionalKey(Schema_Boolean),
      DefaultOu: optionalKey(Schema_String),
      CustomSecurityGroupId: optionalKey(SecurityGroupId),
      UserEnabledAsLocalAdministrator: optionalKey(Schema_Boolean),
      EnableMaintenanceMode: optionalKey(Schema_Boolean),
      InstanceIamRoleArn: optionalKey(ARN),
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
    Struct({
      EnableInternetAccess: optionalKey(Schema_Boolean),
      DefaultOu: optionalKey(Schema_String),
      CustomSecurityGroupId: optionalKey(SecurityGroupId),
      UserEnabledAsLocalAdministrator: optionalKey(Schema_Boolean),
      EnableMaintenanceMode: optionalKey(Schema_Boolean),
      InstanceIamRoleArn: optionalKey(ARN),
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
  Struct({
    WorkspaceId: optionalKey(WorkspaceId),
    ConnectionState: optionalKey(ConnectionState),
    ConnectionStateCheckTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastKnownUserConnectionTimestamp: optionalKey(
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
    Struct({
      Name: DescribeWorkspacesPoolsFilterName,
      Values: Schema_Array(DescribeWorkspacesPoolsFilterValue).check(
        isMinLength(1),
        isMaxLength(25),
      ),
      Operator: DescribeWorkspacesPoolsFilterOperator,
    }).annotate({ identifier: "DescribeWorkspacesPoolsFilter" }),
);

export type DescribeWorkspacesPoolsFilter = {
  readonly Name: DescribeWorkspacesPoolsFilterName;
  readonly Values: ReadonlyArray<DescribeWorkspacesPoolsFilterValue>;
  readonly Operator: DescribeWorkspacesPoolsFilterOperator;
};

export const AgenticAccountSetup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: AgenticAccountSetupStatus,
    ErrorCode: optionalKey(AgenticAccountSetupErrorCode),
    ErrorMessage: optionalKey(AgenticAccountSetupErrorMessage),
  }).annotate({ identifier: "AgenticAccountSetup" }),
);

export type AgenticAccountSetup = {
  readonly Status: AgenticAccountSetupStatus;
  readonly ErrorCode?: AgenticAccountSetupErrorCode;
  readonly ErrorMessage?: AgenticAccountSetupErrorMessage;
};

export const AccountModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelId: ModelId,
    Name: optionalKey(ModelName),
    Status: AccountModelStatus,
  }).annotate({ identifier: "AccountModel" }),
);

export type AccountModel = {
  readonly ModelId: ModelId;
  readonly Name?: ModelName;
  readonly Status: AccountModelStatus;
};

export const CertificateBasedAuthProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(CertificateBasedAuthStatusEnum),
      CertificateAuthorityArn: optionalKey(CertificateAuthorityArn),
    }).annotate({ identifier: "CertificateBasedAuthProperties" }),
);

export type CertificateBasedAuthProperties = {
  readonly Status?: CertificateBasedAuthStatusEnum;
  readonly CertificateAuthorityArn?: CertificateAuthorityArn;
};

export const SelfservicePermissions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RestartWorkspace: optionalKey(ReconnectEnum),
    IncreaseVolumeSize: optionalKey(ReconnectEnum),
    ChangeComputeType: optionalKey(ReconnectEnum),
    SwitchRunningMode: optionalKey(ReconnectEnum),
    RebuildWorkspace: optionalKey(ReconnectEnum),
    NestedVirtualization: optionalKey(ReconnectEnum),
    EnableEndUserAdvisor: optionalKey(ReconnectEnum),
  }).annotate({ identifier: "SelfservicePermissions" }),
);

export type SelfservicePermissions = {
  readonly RestartWorkspace?: ReconnectEnum;
  readonly IncreaseVolumeSize?: ReconnectEnum;
  readonly ChangeComputeType?: ReconnectEnum;
  readonly SwitchRunningMode?: ReconnectEnum;
  readonly RebuildWorkspace?: ReconnectEnum;
  readonly NestedVirtualization?: ReconnectEnum;
  readonly EnableEndUserAdvisor?: ReconnectEnum;
};

export const ClientProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReconnectEnabled: optionalKey(ReconnectEnum),
    LogUploadEnabled: optionalKey(LogUploadEnum),
    ClientExperiencePolicy: optionalKey(ClientExperiencePolicy),
  }).annotate({ identifier: "ClientProperties" }),
);

export type ClientProperties = {
  readonly ReconnectEnabled?: ReconnectEnum;
  readonly LogUploadEnabled?: LogUploadEnum;
  readonly ClientExperiencePolicy?: ClientExperiencePolicy;
};

export const SamlProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(SamlStatusEnum),
    UserAccessUrl: optionalKey(SamlUserAccessUrl),
    RelayStateParameterName: optionalKey(NonEmptyString),
  }).annotate({ identifier: "SamlProperties" }),
);

export type SamlProperties = {
  readonly Status?: SamlStatusEnum;
  readonly UserAccessUrl?: SamlUserAccessUrl;
  readonly RelayStateParameterName?: NonEmptyString;
};

export const MicrosoftEntraConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantId: optionalKey(MicrosoftEntraConfigTenantId),
    ApplicationConfigSecretArn: optionalKey(SecretsManagerArn),
  }).annotate({ identifier: "MicrosoftEntraConfig" }),
);

export type MicrosoftEntraConfig = {
  readonly TenantId?: MicrosoftEntraConfigTenantId;
  readonly ApplicationConfigSecretArn?: SecretsManagerArn;
};

export const ActiveDirectoryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    ServiceAccountSecretArn: SecretsManagerArn,
  }).annotate({ identifier: "ActiveDirectoryConfig" }),
);

export type ActiveDirectoryConfig = {
  readonly DomainName: DomainName;
  readonly ServiceAccountSecretArn: SecretsManagerArn;
};

export const AssociationStateReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(AssociationErrorCode),
    ErrorMessage: optionalKey(String2048),
  }).annotate({ identifier: "AssociationStateReason" }),
);

export type AssociationStateReason = {
  readonly ErrorCode?: AssociationErrorCode;
  readonly ErrorMessage?: String2048;
};

export const AgenticConnectorOAuthConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientId: optionalKey(OAuthClientId),
      ClientSecretArn: optionalKey(SecretsManagerArn),
      Scopes: optionalKey(
        Schema_Array(OAuthScope).check(isMinLength(0), isMaxLength(50)),
      ),
      AuthorizationUrl: optionalKey(AgenticConnectorUrl),
      TokenUrl: optionalKey(AgenticConnectorUrl),
    }).annotate({ identifier: "AgenticConnectorOAuthConfig" }),
);

export type AgenticConnectorOAuthConfig = {
  readonly ClientId?: OAuthClientId;
  readonly ClientSecretArn?: SecretsManagerArn;
  readonly Scopes?: ReadonlyArray<OAuthScope>;
  readonly AuthorizationUrl?: AgenticConnectorUrl;
  readonly TokenUrl?: AgenticConnectorUrl;
};

export const ModificationState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: optionalKey(ModificationResourceEnum),
    State: optionalKey(ModificationStateEnum),
  }).annotate({ identifier: "ModificationState" }),
);

export type ModificationState = {
  readonly Resource?: ModificationResourceEnum;
  readonly State?: ModificationStateEnum;
};

export const RelatedWorkspaceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspaceId: optionalKey(WorkspaceId),
    Region: optionalKey(Region),
    State: optionalKey(WorkspaceState),
    Type: optionalKey(StandbyWorkspaceRelationshipType),
  }).annotate({ identifier: "RelatedWorkspaceProperties" }),
);

export type RelatedWorkspaceProperties = {
  readonly WorkspaceId?: WorkspaceId;
  readonly Region?: Region;
  readonly State?: WorkspaceState;
  readonly Type?: StandbyWorkspaceRelationshipType;
};

export const WorkspacesPoolError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(WorkspacesPoolErrorCode),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "WorkspacesPoolError" }),
);

export type WorkspacesPoolError = {
  readonly ErrorCode?: WorkspacesPoolErrorCode;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const ApplicationSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: ApplicationSettingsStatusEnum,
      SettingsGroup: optionalKey(SettingsGroup),
      S3BucketName: optionalKey(S3BucketName),
    }).annotate({ identifier: "ApplicationSettingsResponse" }),
);

export type ApplicationSettingsResponse = {
  readonly Status: ApplicationSettingsStatusEnum;
  readonly SettingsGroup?: SettingsGroup;
  readonly S3BucketName?: S3BucketName;
};

export const LoginMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ClientLoginMessage).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(5),
        schemaPattern_45,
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
  Struct({
    AssociationStatus: optionalKey(AssociationStatus),
    AssociatedAccountId: optionalKey(AwsAccount),
    ResourceId: optionalKey(NonEmptyString),
    ConnectionIdentifier: optionalKey(ConnectionIdentifier),
  }).annotate({ identifier: "ConnectionAliasAssociation" }),
);

export type ConnectionAliasAssociation = {
  readonly AssociationStatus?: AssociationStatus;
  readonly AssociatedAccountId?: AwsAccount;
  readonly ResourceId?: NonEmptyString;
  readonly ConnectionIdentifier?: ConnectionIdentifier;
};

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(WorkspaceImageErrorDetailCode),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = {
  readonly ErrorCode?: WorkspaceImageErrorDetailCode;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const WorkspaceAgenticContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgenticContextId,
    Name: AgenticContextName,
    ContextType: AgenticContextType,
    FileName: ContextFileName,
  }).annotate({ identifier: "WorkspaceAgenticContext" }),
);

export type WorkspaceAgenticContext = {
  readonly Id: AgenticContextId;
  readonly Name: AgenticContextName;
  readonly ContextType: AgenticContextType;
  readonly FileName: ContextFileName;
};

export const WorkspaceEnforcedPolicyAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyId: WorkspaceEnforcedPolicyId,
      SyncStatus: optionalKey(EnforcedPolicySyncStatus),
      ErrorCode: optionalKey(EnforcedPolicyErrorCode),
      ErrorMessage: optionalKey(AgenticRuntimeErrorMessage),
    }).annotate({ identifier: "WorkspaceEnforcedPolicyAssociation" }),
  );

export type WorkspaceEnforcedPolicyAssociation = {
  readonly PolicyId: WorkspaceEnforcedPolicyId;
  readonly SyncStatus?: EnforcedPolicySyncStatus;
  readonly ErrorCode?: EnforcedPolicyErrorCode;
  readonly ErrorMessage?: AgenticRuntimeErrorMessage;
};

export const AgentEnforcedPolicyAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyId: AgentEnforcedPolicyId,
      SyncStatus: optionalKey(EnforcedPolicySyncStatus),
      ErrorCode: optionalKey(EnforcedPolicyErrorCode),
      ErrorMessage: optionalKey(AgenticRuntimeErrorMessage),
    }).annotate({ identifier: "AgentEnforcedPolicyAssociation" }),
);

export type AgentEnforcedPolicyAssociation = {
  readonly PolicyId: AgentEnforcedPolicyId;
  readonly SyncStatus?: EnforcedPolicySyncStatus;
  readonly ErrorCode?: EnforcedPolicyErrorCode;
  readonly ErrorMessage?: AgenticRuntimeErrorMessage;
};

export const AgenticRuntimeState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: AgenticRuntimeStatus,
    ErrorCode: optionalKey(AgenticRuntimeErrorCode),
    ErrorMessage: optionalKey(AgenticRuntimeErrorMessage),
  }).annotate({ identifier: "AgenticRuntimeState" }),
);

export type AgenticRuntimeState = {
  readonly Status: AgenticRuntimeStatus;
  readonly ErrorCode?: AgenticRuntimeErrorCode;
  readonly ErrorMessage?: AgenticRuntimeErrorMessage;
};

export const UserSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: UserSettingActionEnum,
    Permission: UserSettingPermissionEnum,
    MaximumLength: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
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
  Struct({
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
    Struct({
      Mode: AGAModeForDirectoryEnum,
      PreferredProtocol: optionalKey(AGAPreferredProtocolForDirectory),
    }).annotate({ identifier: "GlobalAcceleratorForDirectory" }),
);

export type GlobalAcceleratorForDirectory = {
  readonly Mode: AGAModeForDirectoryEnum;
  readonly PreferredProtocol?: AGAPreferredProtocolForDirectory;
};

export const GlobalAcceleratorForWorkSpace = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Mode: AGAModeForWorkSpaceEnum,
      PreferredProtocol: optionalKey(AGAPreferredProtocolForWorkSpace),
    }).annotate({ identifier: "GlobalAcceleratorForWorkSpace" }),
);

export type GlobalAcceleratorForWorkSpace = {
  readonly Mode: AGAModeForWorkSpaceEnum;
  readonly PreferredProtocol?: AGAPreferredProtocolForWorkSpace;
};

export const AccessEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessEndpointType: optionalKey(AccessEndpointType),
    VpcEndpointId: optionalKey(AlphanumericDashUnderscoreNonEmptyString),
  }).annotate({ identifier: "AccessEndpoint" }),
);

export type AccessEndpoint = {
  readonly AccessEndpointType?: AccessEndpointType;
  readonly VpcEndpointId?: AlphanumericDashUnderscoreNonEmptyString;
};

export const WorkSpaceApplicationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationId: WorkSpaceApplicationId,
      DisplayName: optionalKey(WorkSpaceApplicationSummaryDisplayName),
    }).annotate({ identifier: "WorkSpaceApplicationSummary" }),
);

export type WorkSpaceApplicationSummary = {
  readonly ApplicationId: WorkSpaceApplicationId;
  readonly DisplayName?: WorkSpaceApplicationSummaryDisplayName;
};

export const WorkspacesPoolSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AuthenticationType: optionalKey(AuthenticationType),
    ConnectionState: optionalKey(SessionConnectionState),
    SessionId: AmazonUuid,
    InstanceId: optionalKey(SessionInstanceId),
    PoolId: WorkspacesPoolId,
    ExpirationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NetworkAccessConfiguration: optionalKey(NetworkAccessConfiguration),
    StartTime: optionalKey(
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
  Struct({
    RebootWorkspaceRequests: Schema_Array(RebootRequest).check(
      isMinLength(1),
      isMaxLength(25),
    ),
  }),
);

export type RebootWorkspacesRequest = {
  readonly RebootWorkspaceRequests: ReadonlyArray<RebootRequest>;
};

export const RebootWorkspacesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailedRequests: optionalKey(Schema_Array(FailedWorkspaceChangeRequest)),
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
  Struct({
    RebuildWorkspaceRequests: Schema_Array(RebuildRequest).check(
      isMinLength(1),
      isMaxLength(1),
    ),
  }),
);

export type RebuildWorkspacesRequest = {
  readonly RebuildWorkspaceRequests: ReadonlyArray<RebuildRequest>;
};

export const StartWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartWorkspaceRequests: Schema_Array(StartRequest).check(
      isMinLength(1),
      isMaxLength(25),
    ),
  }),
);

export type StartWorkspacesRequest = {
  readonly StartWorkspaceRequests: ReadonlyArray<StartRequest>;
};

export const StopWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StopWorkspaceRequests: Schema_Array(StopRequest).check(
      isMinLength(1),
      isMaxLength(25),
    ),
  }),
);

export type StopWorkspacesRequest = {
  readonly StopWorkspaceRequests: ReadonlyArray<StopRequest>;
};

export const TerminateWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TerminateWorkspaceRequests: Schema_Array(TerminateRequest).check(
      isMinLength(1),
      isMaxLength(25),
    ),
  }),
);

export type TerminateWorkspacesRequest = {
  readonly TerminateWorkspaceRequests: ReadonlyArray<TerminateRequest>;
};

export const DescribeIpGroupsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Result: optionalKey(Schema_Array(WorkspacesIpGroup)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type DescribeIpGroupsResult = {
  readonly Result?: ReadonlyArray<WorkspacesIpGroup>;
  readonly NextToken?: PaginationToken;
};

export const DescribeConnectionAliasPermissionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AliasId: optionalKey(ConnectionAliasId),
      ConnectionAliasPermissions: optionalKey(
        Schema_Array(ConnectionAliasPermission).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeConnectionAliasPermissionsResult = {
  readonly AliasId?: ConnectionAliasId;
  readonly ConnectionAliasPermissions?: ReadonlyArray<ConnectionAliasPermission>;
  readonly NextToken?: PaginationToken;
};

export const UpdateConnectionAliasPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      ImageId: optionalKey(WorkspaceImageId),
      ImagePermissions: optionalKey(Schema_Array(ImagePermission)),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspaceImagePermissionsResult = {
  readonly ImageId?: WorkspaceImageId;
  readonly ImagePermissions?: ReadonlyArray<ImagePermission>;
  readonly NextToken?: PaginationToken;
};

export const ListAgenticContextsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgenticContextSummaries: Schema_Array(AgenticContextSummary).check(
      isMinLength(0),
      isMaxLength(100),
    ),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListAgenticContextsResult = {
  readonly AgenticContextSummaries: ReadonlyArray<AgenticContextSummary>;
  readonly NextToken?: PaginationToken;
};

export const GetAgenticContextResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgenticContext: AgenticContext,
  }),
);

export type GetAgenticContextResult = {
  readonly AgenticContext: AgenticContext;
};

export const ListAgenticPersonaConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticPersonaConfigurationSummaries: Schema_Array(
        AgenticPersonaConfigurationSummary,
      ).check(isMinLength(0), isMaxLength(100)),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListAgenticPersonaConfigurationsResult = {
  readonly AgenticPersonaConfigurationSummaries: ReadonlyArray<AgenticPersonaConfigurationSummary>;
  readonly NextToken?: PaginationToken;
};

export const DescribeConnectClientAddInsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AddIns: optionalKey(Schema_Array(ConnectClientAddIn)),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeConnectClientAddInsResult = {
  readonly AddIns?: ReadonlyArray<ConnectClientAddIn>;
  readonly NextToken?: PaginationToken;
};

export const WorkspaceBundle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BundleId: optionalKey(BundleId),
    Name: optionalKey(NonEmptyString),
    Owner: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    ImageId: optionalKey(WorkspaceImageId),
    RootStorage: optionalKey(RootStorage),
    UserStorage: optionalKey(UserStorage),
    ComputeType: optionalKey(ComputeType),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: optionalKey(WorkspaceBundleState),
    BundleType: optionalKey(BundleType),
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
    Struct({
      AccountLink: optionalKey(AccountLink),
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
  Struct({
    AccountLinks: optionalKey(Schema_Array(AccountLink)),
    NextToken: optionalKey(PaginationToken),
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

export const CreateAgentEnforcedPolicyResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicySummary: AgentEnforcedPolicySummary,
    }),
);

export type CreateAgentEnforcedPolicyResult = {
  readonly PolicySummary: AgentEnforcedPolicySummary;
};

export const CreateWorkspaceEnforcedPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicySummary: WorkspaceEnforcedPolicySummary,
    }),
  );

export type CreateWorkspaceEnforcedPolicyResult = {
  readonly PolicySummary: WorkspaceEnforcedPolicySummary;
};

export const ListAgentEnforcedPoliciesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicySummaries: Schema_Array(AgentEnforcedPolicyListSummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type ListAgentEnforcedPoliciesResult = {
  readonly PolicySummaries: ReadonlyArray<AgentEnforcedPolicyListSummary>;
  readonly NextToken?: PaginationToken;
};

export const ListWorkspaceEnforcedPoliciesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicySummaries: Schema_Array(WorkspaceEnforcedPolicyListSummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListWorkspaceEnforcedPoliciesResult = {
  readonly PolicySummaries: ReadonlyArray<WorkspaceEnforcedPolicyListSummary>;
  readonly NextToken?: PaginationToken;
};

export const BatchGetAgentEnforcedPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Policies: Schema_Array(AgentEnforcedPolicy).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      Errors: Schema_Array(AgentEnforcedPolicyError).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    }),
  );

export type BatchGetAgentEnforcedPolicyResult = {
  readonly Policies: ReadonlyArray<AgentEnforcedPolicy>;
  readonly Errors: ReadonlyArray<AgentEnforcedPolicyError>;
};

export const BatchGetAgentRuntimeResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentRuntimes: Schema_Array(AgentRuntime).check(
      isMinLength(0),
      isMaxLength(100),
    ),
    Errors: Schema_Array(AgentRuntimeError).check(
      isMinLength(0),
      isMaxLength(100),
    ),
  }),
);

export type BatchGetAgentRuntimeResult = {
  readonly AgentRuntimes: ReadonlyArray<AgentRuntime>;
  readonly Errors: ReadonlyArray<AgentRuntimeError>;
};

export const ListAgenticConnectorsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AgenticConnectorSummaries: Schema_Array(AgenticConnectorSummary).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type ListAgenticConnectorsResult = {
  readonly AgenticConnectorSummaries: ReadonlyArray<AgenticConnectorSummary>;
  readonly NextToken?: PaginationToken;
};

export const BatchGetAgenticContextMetadataResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticContextMetadata: Schema_Array(AgenticContextMetadata).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      Errors: Schema_Array(AgenticContextError).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
  );

export type BatchGetAgenticContextMetadataResult = {
  readonly AgenticContextMetadata: ReadonlyArray<AgenticContextMetadata>;
  readonly Errors: ReadonlyArray<AgenticContextError>;
};

export const BatchGetAgenticPersonaConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticPersonaConfigurations: Schema_Array(
        AgenticPersonaConfiguration,
      ).check(isMinLength(0), isMaxLength(100)),
      Errors: Schema_Array(AgenticPersonaConfigurationError).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
  );

export type BatchGetAgenticPersonaConfigurationResult = {
  readonly AgenticPersonaConfigurations: ReadonlyArray<AgenticPersonaConfiguration>;
  readonly Errors: ReadonlyArray<AgenticPersonaConfigurationError>;
};

export const ListSupportedModelsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelSummaries: Schema_Array(ModelSummary).check(
      isMinLength(0),
      isMaxLength(100),
    ),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListSupportedModelsResult = {
  readonly ModelSummaries: ReadonlyArray<ModelSummary>;
  readonly NextToken?: PaginationToken;
};

export const BatchGetModelResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Models: Schema_Array(Model).check(isMinLength(0), isMaxLength(100)),
    Errors: Schema_Array(ModelError).check(isMinLength(0), isMaxLength(100)),
  }),
);

export type BatchGetModelResult = {
  readonly Models: ReadonlyArray<Model>;
  readonly Errors: ReadonlyArray<ModelError>;
};

export const BatchGetWorkspaceEnforcedPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Policies: Schema_Array(WorkspaceEnforcedPolicy).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      Errors: Schema_Array(WorkspaceEnforcedPolicyError).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    }),
  );

export type BatchGetWorkspaceEnforcedPolicyResult = {
  readonly Policies: ReadonlyArray<WorkspaceEnforcedPolicy>;
  readonly Errors: ReadonlyArray<WorkspaceEnforcedPolicyError>;
};

export const CopyWorkspaceImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: WorkspaceImageName,
    Description: optionalKey(WorkspaceImageDescription),
    SourceImageId: WorkspaceImageId,
    SourceRegion: Region,
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CopyWorkspaceImageRequest = {
  readonly Name: WorkspaceImageName;
  readonly Description?: WorkspaceImageDescription;
  readonly SourceImageId: WorkspaceImageId;
  readonly SourceRegion: Region;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateAgentEnforcedPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(IdempotencyToken),
      Name: EnforcedPolicyName,
      PolicyBody: EnforcedPolicyBody,
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateAgentEnforcedPolicyRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly Name: EnforcedPolicyName;
  readonly PolicyBody: EnforcedPolicyBody;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateAgenticContextRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(IdempotencyToken),
      Name: AgenticContextName,
      Description: optionalKey(AgenticContextDescription),
      ContextType: AgenticContextType,
      TargetFilePath: AgenticContextTargetFilePath,
      ContextBody: optionalKey(AgenticContextBody),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateAgenticContextRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly Name: AgenticContextName;
  readonly Description?: AgenticContextDescription;
  readonly ContextType: AgenticContextType;
  readonly TargetFilePath: AgenticContextTargetFilePath;
  readonly ContextBody?: AgenticContextBody;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateAgenticPersonaConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(IdempotencyToken),
      Name: AgenticPersonaConfigurationName,
      Description: optionalKey(AgenticPersonaConfigurationDescription),
      ModelIds: Schema_Array(ModelId).check(isMinLength(1), isMaxLength(25)),
      AgenticConnectorIds: optionalKey(
        Schema_Array(AgenticConnectorId).check(isMinLength(0), isMaxLength(25)),
      ),
      AgenticContextIds: optionalKey(
        Schema_Array(AgenticContextId).check(isMinLength(0), isMaxLength(50)),
      ),
      WorkspaceEnforcedPolicyId: optionalKey(WorkspaceEnforcedPolicyId),
      AgentEnforcedPolicyId: optionalKey(AgentEnforcedPolicyId),
      AgenticManagementMode: optionalKey(AgenticManagementMode),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateAgenticPersonaConfigurationRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly Name: AgenticPersonaConfigurationName;
  readonly Description?: AgenticPersonaConfigurationDescription;
  readonly ModelIds: ReadonlyArray<ModelId>;
  readonly AgenticConnectorIds?: ReadonlyArray<AgenticConnectorId>;
  readonly AgenticContextIds?: ReadonlyArray<AgenticContextId>;
  readonly WorkspaceEnforcedPolicyId?: WorkspaceEnforcedPolicyId;
  readonly AgentEnforcedPolicyId?: AgentEnforcedPolicyId;
  readonly AgenticManagementMode?: AgenticManagementMode;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateConnectionAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectionString: ConnectionString,
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateConnectionAliasRequest = {
  readonly ConnectionString: ConnectionString;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateIpGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: Schema_String,
    GroupDesc: optionalKey(Schema_String),
    UserRules: optionalKey(Schema_Array(IpRuleItem)),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateIpGroupRequest = {
  readonly GroupName: typeof Schema_String.Type;
  readonly GroupDesc?: typeof Schema_String.Type;
  readonly UserRules?: ReadonlyArray<IpRuleItem>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      Name: WorkspaceImageName,
      Description: WorkspaceImageDescription,
      SourceImageId: WorkspaceImageId,
      Tags: optionalKey(Schema_Array(Tag)),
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
    Struct({
      BundleName: WorkspaceBundleName,
      BundleDescription: WorkspaceBundleDescription,
      ImageId: WorkspaceImageId,
      ComputeType: ComputeType,
      UserStorage: UserStorage,
      RootStorage: optionalKey(RootStorage),
      Tags: optionalKey(Schema_Array(Tag)),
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

export const CreateWorkspaceEnforcedPolicyRequest =
  CreateAgentEnforcedPolicyRequest;

export type CreateWorkspaceEnforcedPolicyRequest = {
  readonly ClientToken?: IdempotencyToken;
  readonly Name: EnforcedPolicyName;
  readonly PolicyBody: EnforcedPolicyBody;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateWorkspaceImageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: WorkspaceImageName,
      Description: WorkspaceImageDescription,
      WorkspaceId: WorkspaceId,
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateWorkspaceImageRequest = {
  readonly Name: WorkspaceImageName;
  readonly Description: WorkspaceImageDescription;
  readonly WorkspaceId: WorkspaceId;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const DescribeTagsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagList: optionalKey(Schema_Array(Tag)),
  }),
);

export type DescribeTagsResult = {
  readonly TagList?: ReadonlyArray<Tag>;
};

export const ImportWorkspaceImageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ec2ImageId: Ec2ImageId,
      IngestionProcess: WorkspaceImageIngestionProcess,
      ImageName: WorkspaceImageName,
      ImageDescription: WorkspaceImageDescription,
      Tags: optionalKey(Schema_Array(Tag)),
      Applications: optionalKey(
        Schema_Array(Application).check(isMinLength(1), isMaxLength(5)),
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
  Struct({
    PrimaryWorkspaceId: WorkspaceId,
    VolumeEncryptionKey: optionalKey(Schema_String),
    DirectoryId: DirectoryId,
    Tags: optionalKey(Schema_Array(Tag)),
    DataReplication: optionalKey(DataReplication),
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
  Struct({
    ImageId: optionalKey(WorkspaceImageId),
    Name: optionalKey(WorkspaceImageName),
    Description: optionalKey(WorkspaceImageDescription),
    OperatingSystem: optionalKey(OperatingSystem),
    State: optionalKey(WorkspaceImageState),
    RequiredTenancy: optionalKey(WorkspaceImageRequiredTenancy),
    Created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OwnerAccountId: optionalKey(AwsAccount),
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
    Struct({
      PoolName: WorkspacesPoolName,
      Description: UpdateDescription,
      BundleId: BundleId,
      DirectoryId: DirectoryId,
      Capacity: Capacity,
      Tags: optionalKey(Schema_Array(Tag)),
      ApplicationSettings: optionalKey(ApplicationSettingsRequest),
      TimeoutSettings: optionalKey(TimeoutSettings),
      RunningMode: optionalKey(PoolsRunningMode),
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
    Struct({
      PoolId: WorkspacesPoolId,
      Description: optionalKey(UpdateDescription),
      BundleId: optionalKey(BundleId),
      DirectoryId: optionalKey(DirectoryId),
      Capacity: optionalKey(Capacity),
      ApplicationSettings: optionalKey(ApplicationSettingsRequest),
      TimeoutSettings: optionalKey(TimeoutSettings),
      RunningMode: optionalKey(PoolsRunningMode),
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
    Struct({
      AccountModifications: optionalKey(Schema_Array(AccountModification)),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeAccountModificationsResult = {
  readonly AccountModifications?: ReadonlyArray<AccountModification>;
  readonly NextToken?: PaginationToken;
};

export const DescribeApplicationsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Applications: optionalKey(Schema_Array(WorkSpaceApplication)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type DescribeApplicationsResult = {
  readonly Applications?: ReadonlyArray<WorkSpaceApplication>;
  readonly NextToken?: PaginationToken;
};

export const ImportCustomWorkspaceImageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageName: WorkspaceImageName,
      ImageDescription: WorkspaceImageDescription,
      ComputeType: ImageComputeType,
      Protocol: CustomImageProtocol,
      ImageSource: ImageSourceIdentifier,
      InfrastructureConfigurationArn: InfrastructureConfigurationArn,
      Platform: Platform,
      OsVersion: OSVersion,
      Tags: optionalKey(Schema_Array(Tag)),
      ImageValidationMode: optionalKey(ImageValidationMode),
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
    Struct({
      ImageId: optionalKey(WorkspaceImageId),
      InfrastructureConfigurationArn: optionalKey(
        InfrastructureConfigurationArn,
      ),
      State: optionalKey(CustomWorkspaceImageImportState),
      StateMessage: optionalKey(WorkflowStateMessage),
      ProgressPercentage: optionalKey(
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
      Created: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ImageSource: optionalKey(ImageSourceIdentifier),
      ImageBuilderInstanceId: optionalKey(NonEmptyString),
      ErrorDetails: optionalKey(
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
    Struct({
      DirectoryIds: optionalKey(
        Schema_Array(DirectoryId).check(isMinLength(1), isMaxLength(25)),
      ),
      WorkspaceDirectoryNames: optionalKey(
        Schema_Array(WorkspaceDirectoryName).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
      Limit: optionalKey(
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
      NextToken: optionalKey(PaginationToken),
      Filters: optionalKey(
        Schema_Array(DescribeWorkspaceDirectoriesFilter).check(
          isMinLength(1),
          isMaxLength(25),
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
    Struct({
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
    Struct({
      WorkspacesConnectionStatus: optionalKey(
        Schema_Array(WorkspaceConnectionStatus),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspacesConnectionStatusResult = {
  readonly WorkspacesConnectionStatus?: ReadonlyArray<WorkspaceConnectionStatus>;
  readonly NextToken?: PaginationToken;
};

export const DescribeWorkspacesPoolsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PoolIds: optionalKey(
        Schema_Array(WorkspacesPoolId).check(isMinLength(1), isMaxLength(25)),
      ),
      Filters: optionalKey(
        Schema_Array(DescribeWorkspacesPoolsFilter).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
      Limit: optionalKey(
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
      NextToken: optionalKey(PaginationToken),
    }),
);

export type DescribeWorkspacesPoolsRequest = {
  readonly PoolIds?: ReadonlyArray<WorkspacesPoolId>;
  readonly Filters?: ReadonlyArray<DescribeWorkspacesPoolsFilter>;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextToken?: PaginationToken;
};

export const GetAgenticAccountSetupResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AgenticAccountSetup: AgenticAccountSetup,
    }),
);

export type GetAgenticAccountSetupResult = {
  readonly AgenticAccountSetup: AgenticAccountSetup;
};

export const StartAgenticAccountSetupResult = GetAgenticAccountSetupResult;

export type StartAgenticAccountSetupResult = {
  readonly AgenticAccountSetup: AgenticAccountSetup;
};

export const ListAccountModelsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Models: Schema_Array(AccountModel).check(isMinLength(0), isMaxLength(25)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListAccountModelsResult = {
  readonly Models: ReadonlyArray<AccountModel>;
  readonly NextToken?: PaginationToken;
};

export const ModifyCertificateBasedAuthPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceId: DirectoryId,
      CertificateBasedAuthProperties: optionalKey(
        CertificateBasedAuthProperties,
      ),
      PropertiesToDelete: optionalKey(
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
    Struct({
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
    Struct({
      ResourceId: NonEmptyString,
      ClientProperties: ClientProperties,
    }),
);

export type ModifyClientPropertiesRequest = {
  readonly ResourceId: NonEmptyString;
  readonly ClientProperties: ClientProperties;
};

export const ClientPropertiesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: optionalKey(NonEmptyString),
    ClientProperties: optionalKey(ClientProperties),
  }).annotate({ identifier: "ClientPropertiesResult" }),
);

export type ClientPropertiesResult = {
  readonly ResourceId?: NonEmptyString;
  readonly ClientProperties?: ClientProperties;
};

export const ModifySamlPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceId: DirectoryId,
      SamlProperties: optionalKey(SamlProperties),
      PropertiesToDelete: optionalKey(Schema_Array(DeletableSamlProperty)),
    }),
);

export type ModifySamlPropertiesRequest = {
  readonly ResourceId: DirectoryId;
  readonly SamlProperties?: SamlProperties;
  readonly PropertiesToDelete?: ReadonlyArray<DeletableSamlProperty>;
};

export const RegisterWorkspaceDirectoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryId: optionalKey(DirectoryId),
      SubnetIds: optionalKey(
        Schema_Array(SubnetId).check(isMinLength(0), isMaxLength(2)),
      ),
      EnableSelfService: optionalKey(Schema_Boolean),
      Tenancy: optionalKey(Tenancy),
      Tags: optionalKey(Schema_Array(Tag)),
      WorkspaceDirectoryName: optionalKey(WorkspaceDirectoryName),
      WorkspaceDirectoryDescription: optionalKey(WorkspaceDirectoryDescription),
      UserIdentityType: optionalKey(UserIdentityType),
      WorkspaceOsUserMode: optionalKey(WorkspaceOSUserMode),
      IdcInstanceArn: optionalKey(ARN),
      MicrosoftEntraConfig: optionalKey(MicrosoftEntraConfig),
      WorkspaceType: optionalKey(WorkspaceType),
      ActiveDirectoryConfig: optionalKey(ActiveDirectoryConfig),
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
  readonly WorkspaceOsUserMode?: WorkspaceOSUserMode;
  readonly IdcInstanceArn?: ARN;
  readonly MicrosoftEntraConfig?: MicrosoftEntraConfig;
  readonly WorkspaceType?: WorkspaceType;
  readonly ActiveDirectoryConfig?: ActiveDirectoryConfig;
};

export const WorkspaceResourceAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssociatedResourceId: optionalKey(NonEmptyString),
      AssociatedResourceType: optionalKey(WorkSpaceAssociatedResourceType),
      Created: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      State: optionalKey(AssociationState),
      StateReason: optionalKey(AssociationStateReason),
      WorkspaceId: optionalKey(WorkspaceId),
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
    Struct({
      ApplicationId: optionalKey(WorkSpaceApplicationId),
      AssociatedResourceId: optionalKey(NonEmptyString),
      AssociatedResourceType: optionalKey(ApplicationAssociatedResourceType),
      Created: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      State: optionalKey(AssociationState),
      StateReason: optionalKey(AssociationStateReason),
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
  Struct({
    AssociatedResourceId: optionalKey(NonEmptyString),
    AssociatedResourceType: optionalKey(BundleAssociatedResourceType),
    BundleId: optionalKey(BundleId),
    Created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: optionalKey(AssociationState),
    StateReason: optionalKey(AssociationStateReason),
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
  Struct({
    AssociatedResourceId: optionalKey(NonEmptyString),
    AssociatedResourceType: optionalKey(ImageAssociatedResourceType),
    Created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImageId: optionalKey(WorkspaceImageId),
    State: optionalKey(AssociationState),
    StateReason: optionalKey(AssociationStateReason),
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

export const AgenticConnector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AgenticConnectorId,
    Name: AgenticConnectorName,
    Description: optionalKey(AgenticConnectorDescription),
    ServerType: AgenticConnectorServerType,
    Url: optionalKey(AgenticConnectorUrl),
    Command: optionalKey(AgenticConnectorCommand),
    Args: optionalKey(
      Schema_Array(AgenticConnectorArgument).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
    AuthType: AgenticConnectorAuthType,
    OAuthConfig: optionalKey(AgenticConnectorOAuthConfig),
    ApiKeySecretArn: optionalKey(SecretsManagerArn),
    AllowedTools: optionalKey(
      Schema_Array(AgenticConnectorToolName).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    BlockedTools: optionalKey(
      Schema_Array(AgenticConnectorToolName).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActivationStatus: AgenticConnectorActivationStatus,
  }).annotate({ identifier: "AgenticConnector" }),
);

export type AgenticConnector = {
  readonly Id: AgenticConnectorId;
  readonly Name: AgenticConnectorName;
  readonly Description?: AgenticConnectorDescription;
  readonly ServerType: AgenticConnectorServerType;
  readonly Url?: AgenticConnectorUrl;
  readonly Command?: AgenticConnectorCommand;
  readonly Args?: ReadonlyArray<AgenticConnectorArgument>;
  readonly AuthType: AgenticConnectorAuthType;
  readonly OAuthConfig?: AgenticConnectorOAuthConfig;
  readonly ApiKeySecretArn?: SecretsManagerArn;
  readonly AllowedTools?: ReadonlyArray<AgenticConnectorToolName>;
  readonly BlockedTools?: ReadonlyArray<AgenticConnectorToolName>;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly ActivationStatus: AgenticConnectorActivationStatus;
};

export const WorkspacesPool = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolId: WorkspacesPoolId,
    PoolArn: ARN,
    CapacityStatus: CapacityStatus,
    PoolName: WorkspacesPoolName,
    Description: optionalKey(UpdateDescription),
    State: WorkspacesPoolState,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    BundleId: BundleId,
    DirectoryId: DirectoryId,
    Errors: optionalKey(Schema_Array(WorkspacesPoolError)),
    ApplicationSettings: optionalKey(ApplicationSettingsResponse),
    TimeoutSettings: optionalKey(TimeoutSettings),
    RunningMode: suspend(
      (): Codec<PoolsRunningMode> => PoolsRunningMode,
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
    Struct({
      LogoUrl: optionalKey(ClientUrl),
      SupportEmail: optionalKey(ClientEmail),
      SupportLink: optionalKey(ClientUrl),
      ForgotPasswordLink: optionalKey(ClientUrl),
      LoginMessage: optionalKey(LoginMessage),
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
    Struct({
      LogoUrl: optionalKey(ClientUrl),
      Logo2xUrl: optionalKey(ClientUrl),
      Logo3xUrl: optionalKey(ClientUrl),
      SupportEmail: optionalKey(ClientEmail),
      SupportLink: optionalKey(ClientUrl),
      ForgotPasswordLink: optionalKey(ClientUrl),
      LoginMessage: optionalKey(LoginMessage),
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
    Struct({
      Logo: optionalKey(DefaultLogo),
      SupportEmail: optionalKey(ClientEmail),
      SupportLink: optionalKey(ClientUrl),
      ForgotPasswordLink: optionalKey(ClientUrl),
      LoginMessage: optionalKey(LoginMessage),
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
    Struct({
      Logo: optionalKey(IosLogo),
      Logo2x: optionalKey(Ios2XLogo),
      Logo3x: optionalKey(Ios3XLogo),
      SupportEmail: optionalKey(ClientEmail),
      SupportLink: optionalKey(ClientUrl),
      ForgotPasswordLink: optionalKey(ClientUrl),
      LoginMessage: optionalKey(LoginMessage),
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
  Struct({
    ConnectionString: optionalKey(ConnectionString),
    AliasId: optionalKey(ConnectionAliasId),
    State: optionalKey(ConnectionAliasState),
    OwnerAccountId: optionalKey(AwsAccount),
    Associations: optionalKey(
      Schema_Array(ConnectionAliasAssociation).check(
        isMinLength(1),
        isMaxLength(25),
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
  Struct({
    ImageId: optionalKey(WorkspaceImageId),
    Name: optionalKey(WorkspaceImageName),
    Description: optionalKey(WorkspaceImageDescription),
    OperatingSystem: optionalKey(OperatingSystem),
    State: optionalKey(WorkspaceImageState),
    RequiredTenancy: optionalKey(WorkspaceImageRequiredTenancy),
    ErrorCode: optionalKey(Schema_String),
    ErrorMessage: optionalKey(Schema_String),
    Created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OwnerAccountId: optionalKey(AwsAccount),
    Updates: optionalKey(UpdateResult),
    ErrorDetails: optionalKey(Schema_Array(ErrorDetails)),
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

export const AgenticWorkspaceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Models: Schema_Array(WorkspaceModel).check(
        isMinLength(1),
        isMaxLength(25),
      ),
      AgentRuntime: WorkspaceAgentRuntime,
      Connectors: optionalKey(
        Schema_Array(WorkspaceAgenticConnector).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      Contexts: optionalKey(
        Schema_Array(WorkspaceAgenticContext).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      WorkspaceEnforcedPolicy: optionalKey(WorkspaceEnforcedPolicyAssociation),
      AgentEnforcedPolicy: optionalKey(AgentEnforcedPolicyAssociation),
      AgenticRuntimeState: optionalKey(AgenticRuntimeState),
      AgenticManagementMode: optionalKey(AgenticManagementMode),
    }).annotate({ identifier: "AgenticWorkspaceConfiguration" }),
);

export type AgenticWorkspaceConfiguration = {
  readonly Models: ReadonlyArray<WorkspaceModel>;
  readonly AgentRuntime: WorkspaceAgentRuntime;
  readonly Connectors?: ReadonlyArray<WorkspaceAgenticConnector>;
  readonly Contexts?: ReadonlyArray<WorkspaceAgenticContext>;
  readonly WorkspaceEnforcedPolicy?: WorkspaceEnforcedPolicyAssociation;
  readonly AgentEnforcedPolicy?: AgentEnforcedPolicyAssociation;
  readonly AgenticRuntimeState?: AgenticRuntimeState;
  readonly AgenticManagementMode?: AgenticManagementMode;
};

export const StreamingProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamingExperiencePreferredProtocol: optionalKey(
      StreamingExperiencePreferredProtocolEnum,
    ),
    UserSettings: optionalKey(Schema_Array(UserSetting).check(isMinLength(1))),
    StorageConnectors: optionalKey(
      Schema_Array(StorageConnector).check(isMinLength(1)),
    ),
    GlobalAccelerator: optionalKey(GlobalAcceleratorForDirectory),
  }).annotate({ identifier: "StreamingProperties" }),
);

export type StreamingProperties = {
  readonly StreamingExperiencePreferredProtocol?: StreamingExperiencePreferredProtocolEnum;
  readonly UserSettings?: ReadonlyArray<UserSetting>;
  readonly StorageConnectors?: ReadonlyArray<StorageConnector>;
  readonly GlobalAccelerator?: GlobalAcceleratorForDirectory;
};

export const WorkspaceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RunningMode: optionalKey(RunningMode),
    RunningModeAutoStopTimeoutInMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    RootVolumeSizeGib: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    UserVolumeSizeGib: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ComputeTypeName: optionalKey(Compute),
    Protocols: optionalKey(Schema_Array(Protocol)),
    OperatingSystemName: optionalKey(OperatingSystemName),
    GlobalAccelerator: optionalKey(GlobalAcceleratorForWorkSpace),
    NestedVirtualizationEnabled: optionalKey(Schema_Boolean),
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
  Struct({
    AccessEndpoints: Schema_Array(AccessEndpoint),
    InternetFallbackProtocols: optionalKey(
      Schema_Array(InternetFallbackProtocol),
    ),
  }).annotate({ identifier: "AccessEndpointConfig" }),
);

export type AccessEndpointConfig = {
  readonly AccessEndpoints: ReadonlyArray<AccessEndpoint>;
  readonly InternetFallbackProtocols?: ReadonlyArray<InternetFallbackProtocol>;
};

export const InstalledApplicationsDifference = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RemovedApplications: optionalKey(
        Schema_Array(WorkSpaceApplicationSummary).check(
          isMinLength(0),
          isMaxLength(500),
        ),
      ),
    }).annotate({ identifier: "InstalledApplicationsDifference" }),
);

export type InstalledApplicationsDifference = {
  readonly RemovedApplications?: ReadonlyArray<WorkSpaceApplicationSummary>;
};

export const DescribeWorkspacesPoolSessionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Sessions: optionalKey(Schema_Array(WorkspacesPoolSession)),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspacesPoolSessionsResult = {
  readonly Sessions?: ReadonlyArray<WorkspacesPoolSession>;
  readonly NextToken?: PaginationToken;
};

export const CreateWorkspaceBundleResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkspaceBundle: optionalKey(WorkspaceBundle),
    }),
);

export type CreateWorkspaceBundleResult = {
  readonly WorkspaceBundle?: WorkspaceBundle;
};

export const DescribeWorkspaceBundlesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bundles: optionalKey(Schema_Array(WorkspaceBundle)),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type DescribeWorkspaceBundlesResult = {
  readonly Bundles?: ReadonlyArray<WorkspaceBundle>;
  readonly NextToken?: PaginationToken;
};

export const CreateStandbyWorkspacesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      StandbyWorkspaceRequest: optionalKey(StandbyWorkspace),
      ErrorCode: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "FailedCreateStandbyWorkspacesRequest" }),
  );

export type FailedCreateStandbyWorkspacesRequest = {
  readonly StandbyWorkspaceRequest?: StandbyWorkspace;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const DescribeClientPropertiesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientPropertiesList: optionalKey(Schema_Array(ClientPropertiesResult)),
    }),
);

export type DescribeClientPropertiesResult = {
  readonly ClientPropertiesList?: ReadonlyArray<ClientPropertiesResult>;
};

export const AssociateWorkspaceApplicationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Association: optionalKey(WorkspaceResourceAssociation),
    }),
  );

export type AssociateWorkspaceApplicationResult = {
  readonly Association?: WorkspaceResourceAssociation;
};

export const DescribeWorkspaceAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Associations: optionalKey(Schema_Array(WorkspaceResourceAssociation)),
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
    Struct({
      Associations: optionalKey(Schema_Array(WorkspaceResourceAssociation)),
    }).annotate({ identifier: "WorkSpaceApplicationDeployment" }),
);

export type WorkSpaceApplicationDeployment = {
  readonly Associations?: ReadonlyArray<WorkspaceResourceAssociation>;
};

export const DescribeApplicationAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Associations: optionalKey(Schema_Array(ApplicationResourceAssociation)),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeApplicationAssociationsResult = {
  readonly Associations?: ReadonlyArray<ApplicationResourceAssociation>;
  readonly NextToken?: PaginationToken;
};

export const DescribeBundleAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Associations: optionalKey(Schema_Array(BundleResourceAssociation)),
    }),
  );

export type DescribeBundleAssociationsResult = {
  readonly Associations?: ReadonlyArray<BundleResourceAssociation>;
};

export const DescribeImageAssociationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Associations: optionalKey(Schema_Array(ImageResourceAssociation)),
    }),
);

export type DescribeImageAssociationsResult = {
  readonly Associations?: ReadonlyArray<ImageResourceAssociation>;
};

export const BatchGetAgenticConnectorResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Connectors: Schema_Array(AgenticConnector).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      Errors: Schema_Array(AgenticConnectorError).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    }),
);

export type BatchGetAgenticConnectorResult = {
  readonly Connectors: ReadonlyArray<AgenticConnector>;
  readonly Errors: ReadonlyArray<AgenticConnectorError>;
};

export const UpdateAgenticConnectorActivationStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticConnector: AgenticConnector,
    }),
  );

export type UpdateAgenticConnectorActivationStatusResult = {
  readonly AgenticConnector: AgenticConnector;
};

export const CreateWorkspacesPoolResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspacesPool: optionalKey(WorkspacesPool),
  }),
);

export type CreateWorkspacesPoolResult = {
  readonly WorkspacesPool?: WorkspacesPool;
};

export const DescribeWorkspacesPoolsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkspacesPools: optionalKey(Schema_Array(WorkspacesPool)),
      NextToken: optionalKey(PaginationToken),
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
    Struct({
      DeviceTypeWindows: optionalKey(DefaultClientBrandingAttributes),
      DeviceTypeOsx: optionalKey(DefaultClientBrandingAttributes),
      DeviceTypeAndroid: optionalKey(DefaultClientBrandingAttributes),
      DeviceTypeIos: optionalKey(IosClientBrandingAttributes),
      DeviceTypeLinux: optionalKey(DefaultClientBrandingAttributes),
      DeviceTypeWeb: optionalKey(DefaultClientBrandingAttributes),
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
    Struct({
      ResourceId: DirectoryId,
      DeviceTypeWindows: optionalKey(DefaultImportClientBrandingAttributes),
      DeviceTypeOsx: optionalKey(DefaultImportClientBrandingAttributes),
      DeviceTypeAndroid: optionalKey(DefaultImportClientBrandingAttributes),
      DeviceTypeIos: optionalKey(IosImportClientBrandingAttributes),
      DeviceTypeLinux: optionalKey(DefaultImportClientBrandingAttributes),
      DeviceTypeWeb: optionalKey(DefaultImportClientBrandingAttributes),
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
    Struct({
      ConnectionAliases: optionalKey(
        Schema_Array(ConnectionAlias).check(isMinLength(1), isMaxLength(25)),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type DescribeConnectionAliasesResult = {
  readonly ConnectionAliases?: ReadonlyArray<ConnectionAlias>;
  readonly NextToken?: PaginationToken;
};

export const DescribeWorkspaceImagesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Images: optionalKey(Schema_Array(WorkspaceImage)),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type DescribeWorkspaceImagesResult = {
  readonly Images?: ReadonlyArray<WorkspaceImage>;
  readonly NextToken?: PaginationToken;
};

export const GetAgenticWorkspaceConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgenticWorkspaceConfiguration: AgenticWorkspaceConfiguration,
    }),
  );

export type GetAgenticWorkspaceConfigurationResult = {
  readonly AgenticWorkspaceConfiguration: AgenticWorkspaceConfiguration;
};

export const ModifyStreamingPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceId: DirectoryId,
      StreamingProperties: optionalKey(StreamingProperties),
    }),
  );

export type ModifyStreamingPropertiesRequest = {
  readonly ResourceId: DirectoryId;
  readonly StreamingProperties?: StreamingProperties;
};

export const ModifyWorkspacePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkspaceId: WorkspaceId,
      WorkspaceProperties: optionalKey(WorkspaceProperties),
      DataReplication: optionalKey(DataReplication),
    }),
  );

export type ModifyWorkspacePropertiesRequest = {
  readonly WorkspaceId: WorkspaceId;
  readonly WorkspaceProperties?: WorkspaceProperties;
  readonly DataReplication?: DataReplication;
};

export const WorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DirectoryId: DirectoryId,
    UserName: UserName,
    BundleId: BundleId,
    VolumeEncryptionKey: optionalKey(Schema_String),
    UserVolumeEncryptionEnabled: optionalKey(Schema_Boolean),
    RootVolumeEncryptionEnabled: optionalKey(Schema_Boolean),
    WorkspaceProperties: optionalKey(WorkspaceProperties),
    Tags: optionalKey(Schema_Array(Tag)),
    WorkspaceName: optionalKey(WorkspaceName),
    Ipv6Address: optionalKey(Ipv6Address),
    AgenticPersonaConfigurationId: optionalKey(AgenticPersonaConfigurationId),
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
  readonly AgenticPersonaConfigurationId?: AgenticPersonaConfigurationId;
};

export const Workspace = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkspaceId: optionalKey(WorkspaceId),
    DirectoryId: optionalKey(DirectoryId),
    UserName: optionalKey(UserName),
    IpAddress: optionalKey(Schema_String),
    Ipv6Address: optionalKey(Ipv6Address),
    State: optionalKey(WorkspaceState),
    BundleId: optionalKey(BundleId),
    SubnetId: optionalKey(SubnetId),
    ErrorMessage: optionalKey(Schema_String),
    ErrorCode: optionalKey(Schema_String),
    ComputerName: optionalKey(Schema_String),
    VolumeEncryptionKey: optionalKey(Schema_String),
    UserVolumeEncryptionEnabled: optionalKey(Schema_Boolean),
    RootVolumeEncryptionEnabled: optionalKey(Schema_Boolean),
    WorkspaceName: optionalKey(WorkspaceName),
    WorkspaceProperties: optionalKey(WorkspaceProperties),
    ModificationStates: optionalKey(Schema_Array(ModificationState)),
    RelatedWorkspaces: optionalKey(Schema_Array(RelatedWorkspaceProperties)),
    DataReplicationSettings: optionalKey(DataReplicationSettings),
    StandbyWorkspacesProperties: optionalKey(
      Schema_Array(StandbyWorkspacesProperties),
    ),
    WorkspaceCategory: optionalKey(
      suspend((): Codec<WorkspaceCategory> => WorkspaceCategory).annotate({
        default: "PERSONAL",
      }),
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
  readonly WorkspaceCategory?: WorkspaceCategory;
};

export const WorkspaceAccessProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceTypeWindows: optionalKey(AccessPropertyValue),
    DeviceTypeOsx: optionalKey(AccessPropertyValue),
    DeviceTypeWeb: optionalKey(AccessPropertyValue),
    DeviceTypeIos: optionalKey(AccessPropertyValue),
    DeviceTypeAndroid: optionalKey(AccessPropertyValue),
    DeviceTypeChromeOs: optionalKey(AccessPropertyValue),
    DeviceTypeZeroClient: optionalKey(AccessPropertyValue),
    DeviceTypeLinux: optionalKey(AccessPropertyValue),
    DeviceTypeWorkSpacesThinClient: optionalKey(AccessPropertyValue),
    AccessEndpointConfig: optionalKey(AccessEndpointConfig),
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

export const SnapshotPropertyDifferenceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstalledApplications: optionalKey(InstalledApplicationsDifference),
    }).annotate({ identifier: "SnapshotPropertyDifferenceDetails" }),
  );

export type SnapshotPropertyDifferenceDetails = {
  readonly InstalledApplications?: InstalledApplicationsDifference;
};

export const CreateStandbyWorkspacesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FailedStandbyRequests: optionalKey(
        Schema_Array(FailedCreateStandbyWorkspacesRequest),
      ),
      PendingStandbyRequests: optionalKey(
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
    Struct({
      Deployment: optionalKey(WorkSpaceApplicationDeployment),
    }),
  );

export type DeployWorkspaceApplicationsResult = {
  readonly Deployment?: WorkSpaceApplicationDeployment;
};

export const CreateWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workspaces: Schema_Array(WorkspaceRequest).check(
      isMinLength(1),
      isMaxLength(25),
    ),
  }),
);

export type CreateWorkspacesRequest = {
  readonly Workspaces: ReadonlyArray<WorkspaceRequest>;
};

export const FailedCreateWorkspaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkspaceRequest: optionalKey(WorkspaceRequest),
      ErrorCode: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "FailedCreateWorkspaceRequest" }),
);

export type FailedCreateWorkspaceRequest = {
  readonly WorkspaceRequest?: WorkspaceRequest;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const DescribeWorkspacesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workspaces: optionalKey(Schema_Array(Workspace)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type DescribeWorkspacesResult = {
  readonly Workspaces?: ReadonlyArray<Workspace>;
  readonly NextToken?: PaginationToken;
};

export const ModifyWorkspaceAccessPropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceId: DirectoryId,
      WorkspaceAccessProperties: WorkspaceAccessProperties,
    }),
  );

export type ModifyWorkspaceAccessPropertiesRequest = {
  readonly ResourceId: DirectoryId;
  readonly WorkspaceAccessProperties: WorkspaceAccessProperties;
};

export const WorkspaceDirectory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DirectoryId: optionalKey(DirectoryId),
    Alias: optionalKey(Schema_String),
    DirectoryName: optionalKey(Schema_String),
    RegistrationCode: optionalKey(RegistrationCode),
    SubnetIds: optionalKey(
      Schema_Array(SubnetId).check(isMinLength(0), isMaxLength(2)),
    ),
    DnsIpAddresses: optionalKey(Schema_Array(Schema_String)),
    DnsIpv6Addresses: optionalKey(Schema_Array(Ipv6Address)),
    CustomerUserName: optionalKey(UserName),
    IamRoleId: optionalKey(ARN),
    DirectoryType: optionalKey(WorkspaceDirectoryType),
    WorkspaceSecurityGroupId: optionalKey(SecurityGroupId),
    State: optionalKey(WorkspaceDirectoryState),
    WorkspaceCreationProperties: optionalKey(
      DefaultWorkspaceCreationProperties,
    ),
    ipGroupIds: optionalKey(Schema_Array(IpGroupId)),
    WorkspaceAccessProperties: optionalKey(WorkspaceAccessProperties),
    Tenancy: optionalKey(Tenancy),
    SelfservicePermissions: optionalKey(SelfservicePermissions),
    SamlProperties: optionalKey(SamlProperties),
    CertificateBasedAuthProperties: optionalKey(CertificateBasedAuthProperties),
    EndpointEncryptionMode: optionalKey(EndpointEncryptionMode),
    MicrosoftEntraConfig: optionalKey(MicrosoftEntraConfig),
    WorkspaceDirectoryName: optionalKey(WorkspaceDirectoryName),
    WorkspaceDirectoryDescription: optionalKey(WorkspaceDirectoryDescription),
    UserIdentityType: optionalKey(UserIdentityType),
    WorkspaceType: optionalKey(WorkspaceType),
    IDCConfig: optionalKey(IDCConfig),
    ActiveDirectoryConfig: optionalKey(ActiveDirectoryConfig),
    StreamingProperties: optionalKey(StreamingProperties),
    WorkspaceOsUserMode: optionalKey(WorkspaceOSUserMode),
    ErrorMessage: optionalKey(Schema_String),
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
  readonly WorkspaceOsUserMode?: WorkspaceOSUserMode;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const SnapshotPropertyDifference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PropertyName: optionalKey(SnapshotPropertyName),
    Details: optionalKey(SnapshotPropertyDifferenceDetails),
  }).annotate({ identifier: "SnapshotPropertyDifference" }),
);

export type SnapshotPropertyDifference = {
  readonly PropertyName?: SnapshotPropertyName;
  readonly Details?: SnapshotPropertyDifferenceDetails;
};

export const CreateWorkspacesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailedRequests: optionalKey(Schema_Array(FailedCreateWorkspaceRequest)),
    PendingRequests: optionalKey(Schema_Array(Workspace)),
  }),
);

export type CreateWorkspacesResult = {
  readonly FailedRequests?: ReadonlyArray<FailedCreateWorkspaceRequest>;
  readonly PendingRequests?: ReadonlyArray<Workspace>;
};

export const DescribeWorkspaceDirectoriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Directories: optionalKey(Schema_Array(WorkspaceDirectory)),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type DescribeWorkspaceDirectoriesResult = {
  readonly Directories?: ReadonlyArray<WorkspaceDirectory>;
  readonly NextToken?: PaginationToken;
};

export const SnapshotProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PropertyDifferences: optionalKey(Schema_Array(SnapshotPropertyDifference)),
  }).annotate({ identifier: "SnapshotProperties" }),
);

export type SnapshotProperties = {
  readonly PropertyDifferences?: ReadonlyArray<SnapshotPropertyDifference>;
};

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpirationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SnapshotProperties: optionalKey(SnapshotProperties),
  }).annotate({ identifier: "Snapshot" }),
);

export type Snapshot = {
  readonly SnapshotTime?: typeof Schema_Number.Type;
  readonly ExpirationTime?: typeof Schema_Number.Type;
  readonly SnapshotProperties?: SnapshotProperties;
};

export const DescribeWorkspaceSnapshotsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RebuildSnapshots: optionalKey(Schema_Array(Snapshot)),
      RestoreSnapshots: optionalKey(Schema_Array(Snapshot)),
    }),
  );

export type DescribeWorkspaceSnapshotsResult = {
  readonly RebuildSnapshots?: ReadonlyArray<Snapshot>;
  readonly RestoreSnapshots?: ReadonlyArray<Snapshot>;
};
