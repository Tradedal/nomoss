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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\.]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9-\\.]+|arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]+)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\.]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+\\.\\d+\\.\\d+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:role\\/[\\w+=,.@-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\-]+$|^arn:.*:containergroupdefinition\\/[a-zA-Z0-9\\-]+(:[0-9]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(build-\\S+|arn:.*:build\\/build-\\S+)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(script-\\S+|arn:.*:script\\/script-\\S+)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_:.+\\/\\\\\\- ]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9_:.+\\/\\\\\\- =@;{},?'\\[\\]\"]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z]*fleet-[a-zA-Z0-9\\-]+$|^arn:.*:[a-z]*fleet\\/[a-z]*fleet-[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:[a-z]*fleet\\/[a-z]*fleet-[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-z]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(alias-\\S+|arn:.*:alias\\/alias-\\S+)$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]*(\\.fifo)?$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^custom-[A-Za-z0-9\\-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9-\\.]*|arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*)$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_/-]*(\\.fifo)?$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+\\.(?:x|[0-9]+)$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]*fleet-[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9-]+|arn:.*:gamesessionqueue\\/[a-zA-Z0-9-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(custom-[A-Za-z0-9\\-]+|arn:.*:location\\/custom-\\S+)$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9-\\.]*|arn:.*:matchmakingconfiguration\\/[a-zA-Z0-9-\\.]*)$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9\\-]+(\\/[a-zA-Z0-9\\-]+)?|arn:.*:compute\\/[a-zA-Z0-9\\-]+(\\/[a-zA-Z0-9\\-]+)?)$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.-]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:containergroupdefinition\\/[a-zA-Z0-9\\-]+(:[0-9]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9\\-]+(\\/[a-zA-Z0-9\\-]+)?$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^i-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^psess-\\S+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:compute\\/[a-zA-Z0-9\\-]+(\\/[a-zA-Z0-9\\-]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_\\-\\.]+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Fa-f:\\.]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]*$", "u"),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^alias-\\S+$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:alias\\/alias-\\S+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^build-\\S+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:build\\/build-\\S+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\s]+$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/\\-\\*]+$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_\\.@\\/:]+$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{1,5}(?:\\.\\d{1,5})?$", "u")),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^script-\\S+$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:script\\/script-\\S+$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]+$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\(\\)\\.\\-/_]+$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0031-\\u0039][\\u0030-\\u0039]{0,2}$", "u"),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:.*:gamesessionqueue\\/[a-zA-Z0-9-]+$", "u"),
  ),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:.*:location\\/custom-\\S+$", "u"),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:matchmakingconfiguration\\/[a-zA-Z0-9-\\.]*$",
      "u",
    ),
  ),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*$",
      "u",
    ),
  ),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\/[\\s\\S]*$", "u")),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\/+[^\\/]+\\/*)+$", "u")),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sha256:[a-fA-F0-9]{64}$", "u")),
);

export const DescribeVpcPeeringAuthorizationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DescribeVpcPeeringAuthorizationsInput =
  typeof DescribeVpcPeeringAuthorizationsInput.Type;

export const ValidateMatchmakingRuleSetOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Valid: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type ValidateMatchmakingRuleSetOutput =
  typeof ValidateMatchmakingRuleSetOutput.Type;

export const MatchmakingIdStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "MatchmakingIdStringModel" }),
  ),
);

export type MatchmakingIdStringModel = typeof MatchmakingIdStringModel.Type;

export const PlayerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "PlayerId" }),
  ),
);

export type PlayerId = typeof PlayerId.Type;

export const AcceptanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACCEPT"), Schema_Literal("REJECT")]).annotate({
    identifier: "AcceptanceType",
  }),
);

export type AcceptanceType = typeof AcceptanceType.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const GameServerGroupNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "GameServerGroupNameOrArn" }),
  ),
);

export type GameServerGroupNameOrArn = typeof GameServerGroupNameOrArn.Type;

export const GameServerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "GameServerId" }),
  ),
);

export type GameServerId = typeof GameServerId.Type;

export const GameServerData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "GameServerData" }),
  ),
);

export type GameServerData = typeof GameServerData.Type;

export const NonBlankAndLengthConstraintString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_4.annotate({
        identifier: "NonBlankAndLengthConstraintString",
      }),
    ),
  );

export type NonBlankAndLengthConstraintString =
  typeof NonBlankAndLengthConstraintString.Type;

export const NonZeroAndMaxString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "NonZeroAndMaxString",
    }),
  ),
);

export type NonZeroAndMaxString = typeof NonZeroAndMaxString.Type;

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("WINDOWS_2012"),
    Schema_Literal("AMAZON_LINUX"),
    Schema_Literal("AMAZON_LINUX_2"),
    Schema_Literal("WINDOWS_2016"),
    Schema_Literal("AMAZON_LINUX_2023"),
    Schema_Literal("WINDOWS_2022"),
  ]).annotate({ identifier: "OperatingSystem" }),
);

export type OperatingSystem = typeof OperatingSystem.Type;

export const ServerSdkVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "ServerSdkVersion" }),
  ),
);

export type ServerSdkVersion = typeof ServerSdkVersion.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const ContainerGroupDefinitionNameOrArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_7.annotate({
        identifier: "ContainerGroupDefinitionNameOrArn",
      }),
    ),
  );

export type ContainerGroupDefinitionNameOrArn =
  typeof ContainerGroupDefinitionNameOrArn.Type;

export const ConnectionPortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromPort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    ToPort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
  }).annotate({ identifier: "ConnectionPortRange" }),
);

export type ConnectionPortRange = typeof ConnectionPortRange.Type;

export const ContainerFleetBillingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ON_DEMAND"), Schema_Literal("SPOT")]).annotate({
    identifier: "ContainerFleetBillingType",
  }),
);

export type ContainerFleetBillingType = typeof ContainerFleetBillingType.Type;

export const MetricGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "MetricGroup" }),
  ),
);

export type MetricGroup = typeof MetricGroup.Type;

export const ProtectionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NoProtection"),
    Schema_Literal("FullProtection"),
  ]).annotate({ identifier: "ProtectionPolicy" }),
);

export type ProtectionPolicy = typeof ProtectionPolicy.Type;

export const GameSessionCreationLimitPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NewGameSessionsPerCreator: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PolicyPeriodInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "GameSessionCreationLimitPolicy" }),
);

export type GameSessionCreationLimitPolicy =
  typeof GameSessionCreationLimitPolicy.Type;

export const PlayerGatewayMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("ENABLED"),
    Schema_Literal("REQUIRED"),
  ]).annotate({ identifier: "PlayerGatewayMode" }),
);

export type PlayerGatewayMode = typeof PlayerGatewayMode.Type;

export const ContainerGroupDefinitionName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8.annotate({ identifier: "ContainerGroupDefinitionName" }),
    ),
);

export type ContainerGroupDefinitionName =
  typeof ContainerGroupDefinitionName.Type;

export const ContainerGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GAME_SERVER"),
    Schema_Literal("PER_INSTANCE"),
  ]).annotate({ identifier: "ContainerGroupType" }),
);

export type ContainerGroupType = typeof ContainerGroupType.Type;

export const ContainerOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("AMAZON_LINUX_2023").annotate({
    identifier: "ContainerOperatingSystem",
  }),
);

export type ContainerOperatingSystem = typeof ContainerOperatingSystem.Type;

export const BuildIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_9.annotate({ identifier: "BuildIdOrArn" }),
  ),
);

export type BuildIdOrArn = typeof BuildIdOrArn.Type;

export const ScriptIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_10.annotate({ identifier: "ScriptIdOrArn" }),
  ),
);

export type ScriptIdOrArn = typeof ScriptIdOrArn.Type;

export const LaunchPathStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "LaunchPathStringModel" }),
  ),
);

export type LaunchPathStringModel = typeof LaunchPathStringModel.Type;

export const LaunchParametersStringModel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_12.annotate({ identifier: "LaunchParametersStringModel" }),
    ),
);

export type LaunchParametersStringModel =
  typeof LaunchParametersStringModel.Type;

export const EC2InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("t2.micro"),
    Schema_Literal("t2.small"),
    Schema_Literal("t2.medium"),
    Schema_Literal("t2.large"),
    Schema_Literal("c3.large"),
    Schema_Literal("c3.xlarge"),
    Schema_Literal("c3.2xlarge"),
    Schema_Literal("c3.4xlarge"),
    Schema_Literal("c3.8xlarge"),
    Schema_Literal("c4.large"),
    Schema_Literal("c4.xlarge"),
    Schema_Literal("c4.2xlarge"),
    Schema_Literal("c4.4xlarge"),
    Schema_Literal("c4.8xlarge"),
    Schema_Literal("c5.large"),
    Schema_Literal("c5.xlarge"),
    Schema_Literal("c5.2xlarge"),
    Schema_Literal("c5.4xlarge"),
    Schema_Literal("c5.9xlarge"),
    Schema_Literal("c5.12xlarge"),
    Schema_Literal("c5.18xlarge"),
    Schema_Literal("c5.24xlarge"),
    Schema_Literal("c5a.large"),
    Schema_Literal("c5a.xlarge"),
    Schema_Literal("c5a.2xlarge"),
    Schema_Literal("c5a.4xlarge"),
    Schema_Literal("c5a.8xlarge"),
    Schema_Literal("c5a.12xlarge"),
    Schema_Literal("c5a.16xlarge"),
    Schema_Literal("c5a.24xlarge"),
    Schema_Literal("r3.large"),
    Schema_Literal("r3.xlarge"),
    Schema_Literal("r3.2xlarge"),
    Schema_Literal("r3.4xlarge"),
    Schema_Literal("r3.8xlarge"),
    Schema_Literal("r4.large"),
    Schema_Literal("r4.xlarge"),
    Schema_Literal("r4.2xlarge"),
    Schema_Literal("r4.4xlarge"),
    Schema_Literal("r4.8xlarge"),
    Schema_Literal("r4.16xlarge"),
    Schema_Literal("r5.large"),
    Schema_Literal("r5.xlarge"),
    Schema_Literal("r5.2xlarge"),
    Schema_Literal("r5.4xlarge"),
    Schema_Literal("r5.8xlarge"),
    Schema_Literal("r5.12xlarge"),
    Schema_Literal("r5.16xlarge"),
    Schema_Literal("r5.24xlarge"),
    Schema_Literal("r5a.large"),
    Schema_Literal("r5a.xlarge"),
    Schema_Literal("r5a.2xlarge"),
    Schema_Literal("r5a.4xlarge"),
    Schema_Literal("r5a.8xlarge"),
    Schema_Literal("r5a.12xlarge"),
    Schema_Literal("r5a.16xlarge"),
    Schema_Literal("r5a.24xlarge"),
    Schema_Literal("m3.medium"),
    Schema_Literal("m3.large"),
    Schema_Literal("m3.xlarge"),
    Schema_Literal("m3.2xlarge"),
    Schema_Literal("m4.large"),
    Schema_Literal("m4.xlarge"),
    Schema_Literal("m4.2xlarge"),
    Schema_Literal("m4.4xlarge"),
    Schema_Literal("m4.10xlarge"),
    Schema_Literal("m5.large"),
    Schema_Literal("m5.xlarge"),
    Schema_Literal("m5.2xlarge"),
    Schema_Literal("m5.4xlarge"),
    Schema_Literal("m5.8xlarge"),
    Schema_Literal("m5.12xlarge"),
    Schema_Literal("m5.16xlarge"),
    Schema_Literal("m5.24xlarge"),
    Schema_Literal("m5a.large"),
    Schema_Literal("m5a.xlarge"),
    Schema_Literal("m5a.2xlarge"),
    Schema_Literal("m5a.4xlarge"),
    Schema_Literal("m5a.8xlarge"),
    Schema_Literal("m5a.12xlarge"),
    Schema_Literal("m5a.16xlarge"),
    Schema_Literal("m5a.24xlarge"),
    Schema_Literal("c5d.large"),
    Schema_Literal("c5d.xlarge"),
    Schema_Literal("c5d.2xlarge"),
    Schema_Literal("c5d.4xlarge"),
    Schema_Literal("c5d.9xlarge"),
    Schema_Literal("c5d.12xlarge"),
    Schema_Literal("c5d.18xlarge"),
    Schema_Literal("c5d.24xlarge"),
    Schema_Literal("c6a.large"),
    Schema_Literal("c6a.xlarge"),
    Schema_Literal("c6a.2xlarge"),
    Schema_Literal("c6a.4xlarge"),
    Schema_Literal("c6a.8xlarge"),
    Schema_Literal("c6a.12xlarge"),
    Schema_Literal("c6a.16xlarge"),
    Schema_Literal("c6a.24xlarge"),
    Schema_Literal("c6i.large"),
    Schema_Literal("c6i.xlarge"),
    Schema_Literal("c6i.2xlarge"),
    Schema_Literal("c6i.4xlarge"),
    Schema_Literal("c6i.8xlarge"),
    Schema_Literal("c6i.12xlarge"),
    Schema_Literal("c6i.16xlarge"),
    Schema_Literal("c6i.24xlarge"),
    Schema_Literal("r5d.large"),
    Schema_Literal("r5d.xlarge"),
    Schema_Literal("r5d.2xlarge"),
    Schema_Literal("r5d.4xlarge"),
    Schema_Literal("r5d.8xlarge"),
    Schema_Literal("r5d.12xlarge"),
    Schema_Literal("r5d.16xlarge"),
    Schema_Literal("r5d.24xlarge"),
    Schema_Literal("m6g.medium"),
    Schema_Literal("m6g.large"),
    Schema_Literal("m6g.xlarge"),
    Schema_Literal("m6g.2xlarge"),
    Schema_Literal("m6g.4xlarge"),
    Schema_Literal("m6g.8xlarge"),
    Schema_Literal("m6g.12xlarge"),
    Schema_Literal("m6g.16xlarge"),
    Schema_Literal("c6g.medium"),
    Schema_Literal("c6g.large"),
    Schema_Literal("c6g.xlarge"),
    Schema_Literal("c6g.2xlarge"),
    Schema_Literal("c6g.4xlarge"),
    Schema_Literal("c6g.8xlarge"),
    Schema_Literal("c6g.12xlarge"),
    Schema_Literal("c6g.16xlarge"),
    Schema_Literal("r6g.medium"),
    Schema_Literal("r6g.large"),
    Schema_Literal("r6g.xlarge"),
    Schema_Literal("r6g.2xlarge"),
    Schema_Literal("r6g.4xlarge"),
    Schema_Literal("r6g.8xlarge"),
    Schema_Literal("r6g.12xlarge"),
    Schema_Literal("r6g.16xlarge"),
    Schema_Literal("c6gn.medium"),
    Schema_Literal("c6gn.large"),
    Schema_Literal("c6gn.xlarge"),
    Schema_Literal("c6gn.2xlarge"),
    Schema_Literal("c6gn.4xlarge"),
    Schema_Literal("c6gn.8xlarge"),
    Schema_Literal("c6gn.12xlarge"),
    Schema_Literal("c6gn.16xlarge"),
    Schema_Literal("c7g.medium"),
    Schema_Literal("c7g.large"),
    Schema_Literal("c7g.xlarge"),
    Schema_Literal("c7g.2xlarge"),
    Schema_Literal("c7g.4xlarge"),
    Schema_Literal("c7g.8xlarge"),
    Schema_Literal("c7g.12xlarge"),
    Schema_Literal("c7g.16xlarge"),
    Schema_Literal("r7g.medium"),
    Schema_Literal("r7g.large"),
    Schema_Literal("r7g.xlarge"),
    Schema_Literal("r7g.2xlarge"),
    Schema_Literal("r7g.4xlarge"),
    Schema_Literal("r7g.8xlarge"),
    Schema_Literal("r7g.12xlarge"),
    Schema_Literal("r7g.16xlarge"),
    Schema_Literal("m7g.medium"),
    Schema_Literal("m7g.large"),
    Schema_Literal("m7g.xlarge"),
    Schema_Literal("m7g.2xlarge"),
    Schema_Literal("m7g.4xlarge"),
    Schema_Literal("m7g.8xlarge"),
    Schema_Literal("m7g.12xlarge"),
    Schema_Literal("m7g.16xlarge"),
    Schema_Literal("g5g.xlarge"),
    Schema_Literal("g5g.2xlarge"),
    Schema_Literal("g5g.4xlarge"),
    Schema_Literal("g5g.8xlarge"),
    Schema_Literal("g5g.16xlarge"),
    Schema_Literal("r6i.large"),
    Schema_Literal("r6i.xlarge"),
    Schema_Literal("r6i.2xlarge"),
    Schema_Literal("r6i.4xlarge"),
    Schema_Literal("r6i.8xlarge"),
    Schema_Literal("r6i.12xlarge"),
    Schema_Literal("r6i.16xlarge"),
    Schema_Literal("c6gd.medium"),
    Schema_Literal("c6gd.large"),
    Schema_Literal("c6gd.xlarge"),
    Schema_Literal("c6gd.2xlarge"),
    Schema_Literal("c6gd.4xlarge"),
    Schema_Literal("c6gd.8xlarge"),
    Schema_Literal("c6gd.12xlarge"),
    Schema_Literal("c6gd.16xlarge"),
    Schema_Literal("c6in.large"),
    Schema_Literal("c6in.xlarge"),
    Schema_Literal("c6in.2xlarge"),
    Schema_Literal("c6in.4xlarge"),
    Schema_Literal("c6in.8xlarge"),
    Schema_Literal("c6in.12xlarge"),
    Schema_Literal("c6in.16xlarge"),
    Schema_Literal("c7a.medium"),
    Schema_Literal("c7a.large"),
    Schema_Literal("c7a.xlarge"),
    Schema_Literal("c7a.2xlarge"),
    Schema_Literal("c7a.4xlarge"),
    Schema_Literal("c7a.8xlarge"),
    Schema_Literal("c7a.12xlarge"),
    Schema_Literal("c7a.16xlarge"),
    Schema_Literal("c7gd.medium"),
    Schema_Literal("c7gd.large"),
    Schema_Literal("c7gd.xlarge"),
    Schema_Literal("c7gd.2xlarge"),
    Schema_Literal("c7gd.4xlarge"),
    Schema_Literal("c7gd.8xlarge"),
    Schema_Literal("c7gd.12xlarge"),
    Schema_Literal("c7gd.16xlarge"),
    Schema_Literal("c7gn.medium"),
    Schema_Literal("c7gn.large"),
    Schema_Literal("c7gn.xlarge"),
    Schema_Literal("c7gn.2xlarge"),
    Schema_Literal("c7gn.4xlarge"),
    Schema_Literal("c7gn.8xlarge"),
    Schema_Literal("c7gn.12xlarge"),
    Schema_Literal("c7gn.16xlarge"),
    Schema_Literal("c7i.large"),
    Schema_Literal("c7i.xlarge"),
    Schema_Literal("c7i.2xlarge"),
    Schema_Literal("c7i.4xlarge"),
    Schema_Literal("c7i.8xlarge"),
    Schema_Literal("c7i.12xlarge"),
    Schema_Literal("c7i.16xlarge"),
    Schema_Literal("m6a.large"),
    Schema_Literal("m6a.xlarge"),
    Schema_Literal("m6a.2xlarge"),
    Schema_Literal("m6a.4xlarge"),
    Schema_Literal("m6a.8xlarge"),
    Schema_Literal("m6a.12xlarge"),
    Schema_Literal("m6a.16xlarge"),
    Schema_Literal("m6gd.medium"),
    Schema_Literal("m6gd.large"),
    Schema_Literal("m6gd.xlarge"),
    Schema_Literal("m6gd.2xlarge"),
    Schema_Literal("m6gd.4xlarge"),
    Schema_Literal("m6gd.8xlarge"),
    Schema_Literal("m6gd.12xlarge"),
    Schema_Literal("m6gd.16xlarge"),
    Schema_Literal("m6i.large"),
    Schema_Literal("m6i.xlarge"),
    Schema_Literal("m6i.2xlarge"),
    Schema_Literal("m6i.4xlarge"),
    Schema_Literal("m6i.8xlarge"),
    Schema_Literal("m6i.12xlarge"),
    Schema_Literal("m6i.16xlarge"),
    Schema_Literal("m7a.medium"),
    Schema_Literal("m7a.large"),
    Schema_Literal("m7a.xlarge"),
    Schema_Literal("m7a.2xlarge"),
    Schema_Literal("m7a.4xlarge"),
    Schema_Literal("m7a.8xlarge"),
    Schema_Literal("m7a.12xlarge"),
    Schema_Literal("m7a.16xlarge"),
    Schema_Literal("m7gd.medium"),
    Schema_Literal("m7gd.large"),
    Schema_Literal("m7gd.xlarge"),
    Schema_Literal("m7gd.2xlarge"),
    Schema_Literal("m7gd.4xlarge"),
    Schema_Literal("m7gd.8xlarge"),
    Schema_Literal("m7gd.12xlarge"),
    Schema_Literal("m7gd.16xlarge"),
    Schema_Literal("m7i.large"),
    Schema_Literal("m7i.xlarge"),
    Schema_Literal("m7i.2xlarge"),
    Schema_Literal("m7i.4xlarge"),
    Schema_Literal("m7i.8xlarge"),
    Schema_Literal("m7i.12xlarge"),
    Schema_Literal("m7i.16xlarge"),
    Schema_Literal("r6gd.medium"),
    Schema_Literal("r6gd.large"),
    Schema_Literal("r6gd.xlarge"),
    Schema_Literal("r6gd.2xlarge"),
    Schema_Literal("r6gd.4xlarge"),
    Schema_Literal("r6gd.8xlarge"),
    Schema_Literal("r6gd.12xlarge"),
    Schema_Literal("r6gd.16xlarge"),
    Schema_Literal("r7a.medium"),
    Schema_Literal("r7a.large"),
    Schema_Literal("r7a.xlarge"),
    Schema_Literal("r7a.2xlarge"),
    Schema_Literal("r7a.4xlarge"),
    Schema_Literal("r7a.8xlarge"),
    Schema_Literal("r7a.12xlarge"),
    Schema_Literal("r7a.16xlarge"),
    Schema_Literal("r7gd.medium"),
    Schema_Literal("r7gd.large"),
    Schema_Literal("r7gd.xlarge"),
    Schema_Literal("r7gd.2xlarge"),
    Schema_Literal("r7gd.4xlarge"),
    Schema_Literal("r7gd.8xlarge"),
    Schema_Literal("r7gd.12xlarge"),
    Schema_Literal("r7gd.16xlarge"),
    Schema_Literal("r7i.large"),
    Schema_Literal("r7i.xlarge"),
    Schema_Literal("r7i.2xlarge"),
    Schema_Literal("r7i.4xlarge"),
    Schema_Literal("r7i.8xlarge"),
    Schema_Literal("r7i.12xlarge"),
    Schema_Literal("r7i.16xlarge"),
    Schema_Literal("r7i.24xlarge"),
    Schema_Literal("r7i.48xlarge"),
    Schema_Literal("c5ad.large"),
    Schema_Literal("c5ad.xlarge"),
    Schema_Literal("c5ad.2xlarge"),
    Schema_Literal("c5ad.4xlarge"),
    Schema_Literal("c5ad.8xlarge"),
    Schema_Literal("c5ad.12xlarge"),
    Schema_Literal("c5ad.16xlarge"),
    Schema_Literal("c5ad.24xlarge"),
    Schema_Literal("c5n.large"),
    Schema_Literal("c5n.xlarge"),
    Schema_Literal("c5n.2xlarge"),
    Schema_Literal("c5n.4xlarge"),
    Schema_Literal("c5n.9xlarge"),
    Schema_Literal("c5n.18xlarge"),
    Schema_Literal("r5ad.large"),
    Schema_Literal("r5ad.xlarge"),
    Schema_Literal("r5ad.2xlarge"),
    Schema_Literal("r5ad.4xlarge"),
    Schema_Literal("r5ad.8xlarge"),
    Schema_Literal("r5ad.12xlarge"),
    Schema_Literal("r5ad.16xlarge"),
    Schema_Literal("r5ad.24xlarge"),
    Schema_Literal("c6id.large"),
    Schema_Literal("c6id.xlarge"),
    Schema_Literal("c6id.2xlarge"),
    Schema_Literal("c6id.4xlarge"),
    Schema_Literal("c6id.8xlarge"),
    Schema_Literal("c6id.12xlarge"),
    Schema_Literal("c6id.16xlarge"),
    Schema_Literal("c6id.24xlarge"),
    Schema_Literal("c6id.32xlarge"),
    Schema_Literal("c8g.medium"),
    Schema_Literal("c8g.large"),
    Schema_Literal("c8g.xlarge"),
    Schema_Literal("c8g.2xlarge"),
    Schema_Literal("c8g.4xlarge"),
    Schema_Literal("c8g.8xlarge"),
    Schema_Literal("c8g.12xlarge"),
    Schema_Literal("c8g.16xlarge"),
    Schema_Literal("c8g.24xlarge"),
    Schema_Literal("c8g.48xlarge"),
    Schema_Literal("m5ad.large"),
    Schema_Literal("m5ad.xlarge"),
    Schema_Literal("m5ad.2xlarge"),
    Schema_Literal("m5ad.4xlarge"),
    Schema_Literal("m5ad.8xlarge"),
    Schema_Literal("m5ad.12xlarge"),
    Schema_Literal("m5ad.16xlarge"),
    Schema_Literal("m5ad.24xlarge"),
    Schema_Literal("m5d.large"),
    Schema_Literal("m5d.xlarge"),
    Schema_Literal("m5d.2xlarge"),
    Schema_Literal("m5d.4xlarge"),
    Schema_Literal("m5d.8xlarge"),
    Schema_Literal("m5d.12xlarge"),
    Schema_Literal("m5d.16xlarge"),
    Schema_Literal("m5d.24xlarge"),
    Schema_Literal("m5dn.large"),
    Schema_Literal("m5dn.xlarge"),
    Schema_Literal("m5dn.2xlarge"),
    Schema_Literal("m5dn.4xlarge"),
    Schema_Literal("m5dn.8xlarge"),
    Schema_Literal("m5dn.12xlarge"),
    Schema_Literal("m5dn.16xlarge"),
    Schema_Literal("m5dn.24xlarge"),
    Schema_Literal("m5n.large"),
    Schema_Literal("m5n.xlarge"),
    Schema_Literal("m5n.2xlarge"),
    Schema_Literal("m5n.4xlarge"),
    Schema_Literal("m5n.8xlarge"),
    Schema_Literal("m5n.12xlarge"),
    Schema_Literal("m5n.16xlarge"),
    Schema_Literal("m5n.24xlarge"),
    Schema_Literal("m6id.large"),
    Schema_Literal("m6id.xlarge"),
    Schema_Literal("m6id.2xlarge"),
    Schema_Literal("m6id.4xlarge"),
    Schema_Literal("m6id.8xlarge"),
    Schema_Literal("m6id.12xlarge"),
    Schema_Literal("m6id.16xlarge"),
    Schema_Literal("m6id.24xlarge"),
    Schema_Literal("m6id.32xlarge"),
    Schema_Literal("m6idn.large"),
    Schema_Literal("m6idn.xlarge"),
    Schema_Literal("m6idn.2xlarge"),
    Schema_Literal("m6idn.4xlarge"),
    Schema_Literal("m6idn.8xlarge"),
    Schema_Literal("m6idn.12xlarge"),
    Schema_Literal("m6idn.16xlarge"),
    Schema_Literal("m6idn.24xlarge"),
    Schema_Literal("m6idn.32xlarge"),
    Schema_Literal("m6in.large"),
    Schema_Literal("m6in.xlarge"),
    Schema_Literal("m6in.2xlarge"),
    Schema_Literal("m6in.4xlarge"),
    Schema_Literal("m6in.8xlarge"),
    Schema_Literal("m6in.12xlarge"),
    Schema_Literal("m6in.16xlarge"),
    Schema_Literal("m6in.24xlarge"),
    Schema_Literal("m6in.32xlarge"),
    Schema_Literal("m8g.medium"),
    Schema_Literal("m8g.large"),
    Schema_Literal("m8g.xlarge"),
    Schema_Literal("m8g.2xlarge"),
    Schema_Literal("m8g.4xlarge"),
    Schema_Literal("m8g.8xlarge"),
    Schema_Literal("m8g.12xlarge"),
    Schema_Literal("m8g.16xlarge"),
    Schema_Literal("m8g.24xlarge"),
    Schema_Literal("m8g.48xlarge"),
    Schema_Literal("r5dn.large"),
    Schema_Literal("r5dn.xlarge"),
    Schema_Literal("r5dn.2xlarge"),
    Schema_Literal("r5dn.4xlarge"),
    Schema_Literal("r5dn.8xlarge"),
    Schema_Literal("r5dn.12xlarge"),
    Schema_Literal("r5dn.16xlarge"),
    Schema_Literal("r5dn.24xlarge"),
    Schema_Literal("r5n.large"),
    Schema_Literal("r5n.xlarge"),
    Schema_Literal("r5n.2xlarge"),
    Schema_Literal("r5n.4xlarge"),
    Schema_Literal("r5n.8xlarge"),
    Schema_Literal("r5n.12xlarge"),
    Schema_Literal("r5n.16xlarge"),
    Schema_Literal("r5n.24xlarge"),
    Schema_Literal("r6a.large"),
    Schema_Literal("r6a.xlarge"),
    Schema_Literal("r6a.2xlarge"),
    Schema_Literal("r6a.4xlarge"),
    Schema_Literal("r6a.8xlarge"),
    Schema_Literal("r6a.12xlarge"),
    Schema_Literal("r6a.16xlarge"),
    Schema_Literal("r6a.24xlarge"),
    Schema_Literal("r6a.32xlarge"),
    Schema_Literal("r6a.48xlarge"),
    Schema_Literal("r6id.large"),
    Schema_Literal("r6id.xlarge"),
    Schema_Literal("r6id.2xlarge"),
    Schema_Literal("r6id.4xlarge"),
    Schema_Literal("r6id.8xlarge"),
    Schema_Literal("r6id.12xlarge"),
    Schema_Literal("r6id.16xlarge"),
    Schema_Literal("r6id.24xlarge"),
    Schema_Literal("r6id.32xlarge"),
    Schema_Literal("r6idn.large"),
    Schema_Literal("r6idn.xlarge"),
    Schema_Literal("r6idn.2xlarge"),
    Schema_Literal("r6idn.4xlarge"),
    Schema_Literal("r6idn.8xlarge"),
    Schema_Literal("r6idn.12xlarge"),
    Schema_Literal("r6idn.16xlarge"),
    Schema_Literal("r6idn.24xlarge"),
    Schema_Literal("r6idn.32xlarge"),
    Schema_Literal("r6in.large"),
    Schema_Literal("r6in.xlarge"),
    Schema_Literal("r6in.2xlarge"),
    Schema_Literal("r6in.4xlarge"),
    Schema_Literal("r6in.8xlarge"),
    Schema_Literal("r6in.12xlarge"),
    Schema_Literal("r6in.16xlarge"),
    Schema_Literal("r6in.24xlarge"),
    Schema_Literal("r6in.32xlarge"),
    Schema_Literal("r8g.medium"),
    Schema_Literal("r8g.large"),
    Schema_Literal("r8g.xlarge"),
    Schema_Literal("r8g.2xlarge"),
    Schema_Literal("r8g.4xlarge"),
    Schema_Literal("r8g.8xlarge"),
    Schema_Literal("r8g.12xlarge"),
    Schema_Literal("r8g.16xlarge"),
    Schema_Literal("r8g.24xlarge"),
    Schema_Literal("r8g.48xlarge"),
    Schema_Literal("m4.16xlarge"),
    Schema_Literal("c6a.32xlarge"),
    Schema_Literal("c6a.48xlarge"),
    Schema_Literal("c6i.32xlarge"),
    Schema_Literal("r6i.24xlarge"),
    Schema_Literal("r6i.32xlarge"),
    Schema_Literal("c6in.24xlarge"),
    Schema_Literal("c6in.32xlarge"),
    Schema_Literal("c7a.24xlarge"),
    Schema_Literal("c7a.32xlarge"),
    Schema_Literal("c7a.48xlarge"),
    Schema_Literal("c7i.24xlarge"),
    Schema_Literal("c7i.48xlarge"),
    Schema_Literal("m6a.24xlarge"),
    Schema_Literal("m6a.32xlarge"),
    Schema_Literal("m6a.48xlarge"),
    Schema_Literal("m6i.24xlarge"),
    Schema_Literal("m6i.32xlarge"),
    Schema_Literal("m7a.24xlarge"),
    Schema_Literal("m7a.32xlarge"),
    Schema_Literal("m7a.48xlarge"),
    Schema_Literal("m7i.24xlarge"),
    Schema_Literal("m7i.48xlarge"),
    Schema_Literal("r7a.24xlarge"),
    Schema_Literal("r7a.32xlarge"),
    Schema_Literal("r7a.48xlarge"),
    Schema_Literal("c8a.medium"),
    Schema_Literal("c8a.large"),
    Schema_Literal("c8a.xlarge"),
    Schema_Literal("c8a.2xlarge"),
    Schema_Literal("c8a.4xlarge"),
    Schema_Literal("c8a.8xlarge"),
    Schema_Literal("c8i.large"),
    Schema_Literal("c8i.xlarge"),
    Schema_Literal("c8i.2xlarge"),
    Schema_Literal("c8i.4xlarge"),
    Schema_Literal("c8i.8xlarge"),
    Schema_Literal("c9g.medium"),
    Schema_Literal("c9g.large"),
    Schema_Literal("c9g.xlarge"),
    Schema_Literal("c9g.2xlarge"),
    Schema_Literal("c9g.4xlarge"),
    Schema_Literal("c9g.8xlarge"),
    Schema_Literal("m8a.medium"),
    Schema_Literal("m8a.large"),
    Schema_Literal("m8a.xlarge"),
    Schema_Literal("m8a.2xlarge"),
    Schema_Literal("m8a.4xlarge"),
    Schema_Literal("m8a.8xlarge"),
    Schema_Literal("m8i.large"),
    Schema_Literal("m8i.xlarge"),
    Schema_Literal("m8i.2xlarge"),
    Schema_Literal("m8i.4xlarge"),
    Schema_Literal("m8i.8xlarge"),
    Schema_Literal("m9g.medium"),
    Schema_Literal("m9g.large"),
    Schema_Literal("m9g.xlarge"),
    Schema_Literal("m9g.2xlarge"),
    Schema_Literal("m9g.4xlarge"),
    Schema_Literal("m9g.8xlarge"),
  ]).annotate({ identifier: "EC2InstanceType" }),
);

export type EC2InstanceType = typeof EC2InstanceType.Type;

export const ResourceCreationLimitPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NewGameSessionsPerCreator: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PolicyPeriodInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "ResourceCreationLimitPolicy" }),
);

export type ResourceCreationLimitPolicy =
  typeof ResourceCreationLimitPolicy.Type;

export const FleetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ON_DEMAND"), Schema_Literal("SPOT")]).annotate({
    identifier: "FleetType",
  }),
);

export type FleetType = typeof FleetType.Type;

export const ComputeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("EC2"), Schema_Literal("ANYWHERE")]).annotate({
    identifier: "ComputeType",
  }),
);

export type ComputeType = typeof ComputeType.Type;

export const InstanceRoleCredentialsProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("SHARED_CREDENTIAL_FILE").annotate({
      identifier: "InstanceRoleCredentialsProvider",
    }),
);

export type InstanceRoleCredentialsProvider =
  typeof InstanceRoleCredentialsProvider.Type;

export const FleetIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_13.annotate({ identifier: "FleetIdOrArn" }),
  ),
);

export type FleetIdOrArn = typeof FleetIdOrArn.Type;

export const FleetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_14.annotate({ identifier: "FleetArn" }),
  ),
);

export type FleetArn = typeof FleetArn.Type;

export const GameServerGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "GameServerGroupName" }),
  ),
);

export type GameServerGroupName = typeof GameServerGroupName.Type;

export const BalancingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SPOT_ONLY"),
    Schema_Literal("SPOT_PREFERRED"),
    Schema_Literal("ON_DEMAND_ONLY"),
  ]).annotate({ identifier: "BalancingStrategy" }),
);

export type BalancingStrategy = typeof BalancingStrategy.Type;

export const GameServerProtectionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NO_PROTECTION"),
    Schema_Literal("FULL_PROTECTION"),
  ]).annotate({ identifier: "GameServerProtectionPolicy" }),
);

export type GameServerProtectionPolicy = typeof GameServerProtectionPolicy.Type;

export const VpcSubnet = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(15),
    Schema_isMaxCodePoints(24),
    schemaPattern_15.annotate({ identifier: "VpcSubnet" }),
  ),
);

export type VpcSubnet = typeof VpcSubnet.Type;

export const AliasIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_16.annotate({ identifier: "AliasIdOrArn" }),
  ),
);

export type AliasIdOrArn = typeof AliasIdOrArn.Type;

export const IdStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(48),
    schemaPattern_17.annotate({ identifier: "IdStringModel" }),
  ),
);

export type IdStringModel = typeof IdStringModel.Type;

export const LargeGameSessionData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(262144).annotate({
      identifier: "LargeGameSessionData",
    }),
  ),
);

export type LargeGameSessionData = typeof LargeGameSessionData.Type;

export const LocationStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_18.annotate({ identifier: "LocationStringModel" }),
  ),
);

export type LocationStringModel = typeof LocationStringModel.Type;

export const GameSessionQueueName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_17.annotate({ identifier: "GameSessionQueueName" }),
  ),
);

export type GameSessionQueueName = typeof GameSessionQueueName.Type;

export const PlayerLatencyPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaximumIndividualPlayerLatencyMilliseconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PolicyDurationSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "PlayerLatencyPolicy" }),
);

export type PlayerLatencyPolicy = typeof PlayerLatencyPolicy.Type;

export const QueueCustomEventData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_19.annotate({ identifier: "QueueCustomEventData" }),
  ),
);

export type QueueCustomEventData = typeof QueueCustomEventData.Type;

export const QueueSnsArnStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(300),
    schemaPattern_20.annotate({ identifier: "QueueSnsArnStringModel" }),
  ),
);

export type QueueSnsArnStringModel = typeof QueueSnsArnStringModel.Type;

export const CustomInputLocationStringModel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(64),
      schemaPattern_21.annotate({
        identifier: "CustomInputLocationStringModel",
      }),
    ),
);

export type CustomInputLocationStringModel =
  typeof CustomInputLocationStringModel.Type;

export const ArnStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_22.annotate({ identifier: "ArnStringModel" }),
  ),
);

export type ArnStringModel = typeof ArnStringModel.Type;

export const MatchmakingRuleSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_23.annotate({ identifier: "MatchmakingRuleSetName" }),
  ),
);

export type MatchmakingRuleSetName = typeof MatchmakingRuleSetName.Type;

export const SnsArnStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(300),
    schemaPattern_24.annotate({ identifier: "SnsArnStringModel" }),
  ),
);

export type SnsArnStringModel = typeof SnsArnStringModel.Type;

export const CustomEventData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "CustomEventData" }),
  ),
);

export type CustomEventData = typeof CustomEventData.Type;

export const GameSessionData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "GameSessionData" }),
  ),
);

export type GameSessionData = typeof GameSessionData.Type;

export const BackfillMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTOMATIC"),
    Schema_Literal("MANUAL"),
  ]).annotate({ identifier: "BackfillMode" }),
);

export type BackfillMode = typeof BackfillMode.Type;

export const FlexMatchMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STANDALONE"),
    Schema_Literal("WITH_QUEUE"),
  ]).annotate({ identifier: "FlexMatchMode" }),
);

export type FlexMatchMode = typeof FlexMatchMode.Type;

export const RuleSetBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(65535).annotate({ identifier: "RuleSetBody" }),
  ),
);

export type RuleSetBody = typeof RuleSetBody.Type;

export const PlayerData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "PlayerData" }),
  ),
);

export type PlayerData = typeof PlayerData.Type;

export const ZipBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(5000000).annotate({ identifier: "ZipBlob" }),
  ),
);

export type ZipBlob = typeof ZipBlob.Type;

export const NodeJsVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(16),
    schemaPattern_25.annotate({ identifier: "NodeJsVersion" }),
  ),
);

export type NodeJsVersion = typeof NodeJsVersion.Type;

export const FleetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_26.annotate({ identifier: "FleetId" }),
  ),
);

export type FleetId = typeof FleetId.Type;

export const GameServerGroupDeleteOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("SAFE_DELETE"),
      Schema_Literal("FORCE_DELETE"),
      Schema_Literal("RETAIN"),
    ]).annotate({ identifier: "GameServerGroupDeleteOption" }),
);

export type GameServerGroupDeleteOption =
  typeof GameServerGroupDeleteOption.Type;

export const GameSessionQueueNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_27.annotate({ identifier: "GameSessionQueueNameOrArn" }),
  ),
);

export type GameSessionQueueNameOrArn = typeof GameSessionQueueNameOrArn.Type;

export const CustomLocationNameOrArnModel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_28.annotate({ identifier: "CustomLocationNameOrArnModel" }),
    ),
);

export type CustomLocationNameOrArnModel =
  typeof CustomLocationNameOrArnModel.Type;

export const MatchmakingConfigurationName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_29.annotate({ identifier: "MatchmakingConfigurationName" }),
    ),
);

export type MatchmakingConfigurationName =
  typeof MatchmakingConfigurationName.Type;

export const ComputeNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_30.annotate({ identifier: "ComputeNameOrArn" }),
  ),
);

export type ComputeNameOrArn = typeof ComputeNameOrArn.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_31.annotate({ identifier: "InstanceId" }),
  ),
);

export type InstanceId = typeof InstanceId.Type;

export const ContainerNameQueryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_32.annotate({ identifier: "ContainerNameQueryFilter" }),
  ),
);

export type ContainerNameQueryFilter = typeof ContainerNameQueryFilter.Type;

export const ContainerGroupDefinitionArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_33.annotate({ identifier: "ContainerGroupDefinitionArn" }),
    ),
);

export type ContainerGroupDefinitionArn =
  typeof ContainerGroupDefinitionArn.Type;

export const ComputeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_34.annotate({ identifier: "ComputeName" }),
  ),
);

export type ComputeName = typeof ComputeName.Type;

export const DeploymentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_8.annotate({ identifier: "DeploymentId" }),
  ),
);

export type DeploymentId = typeof DeploymentId.Type;

export const LocationUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("PENDING_UPDATE").annotate({
    identifier: "LocationUpdateStatus",
  }),
);

export type LocationUpdateStatus = typeof LocationUpdateStatus.Type;

export const GameServerInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(19),
    Schema_isMaxCodePoints(19),
    schemaPattern_35.annotate({ identifier: "GameServerInstanceId" }),
  ),
);

export type GameServerInstanceId = typeof GameServerInstanceId.Type;

export const PlayerSessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_36.annotate({ identifier: "PlayerSessionId" }),
  ),
);

export type PlayerSessionId = typeof PlayerSessionId.Type;

export const ScalingStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATE_REQUESTED"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETE_REQUESTED"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETED"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "ScalingStatusType" }),
);

export type ScalingStatusType = typeof ScalingStatusType.Type;

export const ComputeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_37.annotate({ identifier: "ComputeArn" }),
  ),
);

export type ComputeArn = typeof ComputeArn.Type;

export const SessionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(400).annotate({ identifier: "SessionTarget" }),
  ),
);

export type SessionTarget = typeof SessionTarget.Type;

export const ComputeAuthToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "ComputeAuthToken" }),
  ),
);

export type ComputeAuthToken = typeof ComputeAuthToken.Type;

export const RoutingStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SIMPLE"), Schema_Literal("TERMINAL")]).annotate(
    { identifier: "RoutingStrategyType" },
  ),
);

export type RoutingStrategyType = typeof RoutingStrategyType.Type;

export const BuildStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INITIALIZED"),
    Schema_Literal("READY"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "BuildStatus" }),
);

export type BuildStatus = typeof BuildStatus.Type;

export const ListComputeInputStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("IMPAIRED")]).annotate(
    { identifier: "ListComputeInputStatus" },
  ),
);

export type ListComputeInputStatus = typeof ListComputeInputStatus.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASCENDING"),
    Schema_Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const LocationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("AWS"), Schema_Literal("CUSTOM")]).annotate({
    identifier: "LocationFilter",
  }),
);

export type LocationFilter = typeof LocationFilter.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const ScalingAdjustmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ChangeInCapacity"),
    Schema_Literal("ExactCapacity"),
    Schema_Literal("PercentChangeInCapacity"),
  ]).annotate({ identifier: "ScalingAdjustmentType" }),
);

export type ScalingAdjustmentType = typeof ScalingAdjustmentType.Type;

export const ComparisonOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GreaterThanOrEqualToThreshold"),
    Schema_Literal("GreaterThanThreshold"),
    Schema_Literal("LessThanThreshold"),
    Schema_Literal("LessThanOrEqualToThreshold"),
  ]).annotate({ identifier: "ComparisonOperatorType" }),
);

export type ComparisonOperatorType = typeof ComparisonOperatorType.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ActivatingGameSessions"),
    Schema_Literal("ActiveGameSessions"),
    Schema_Literal("ActiveInstances"),
    Schema_Literal("AvailableGameSessions"),
    Schema_Literal("AvailablePlayerSessions"),
    Schema_Literal("CurrentPlayerSessions"),
    Schema_Literal("IdleInstances"),
    Schema_Literal("PercentAvailableGameSessions"),
    Schema_Literal("PercentIdleInstances"),
    Schema_Literal("QueueDepth"),
    Schema_Literal("WaitTime"),
    Schema_Literal("ConcurrentActivatableGameSessions"),
  ]).annotate({ identifier: "MetricName" }),
);

export type MetricName = typeof MetricName.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RuleBased"),
    Schema_Literal("TargetBased"),
  ]).annotate({ identifier: "PolicyType" }),
);

export type PolicyType = typeof PolicyType.Type;

export const TargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetValue: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TargetConfiguration" }),
);

export type TargetConfiguration = typeof TargetConfiguration.Type;

export const DnsNameInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_38.annotate({ identifier: "DnsNameInput" }),
  ),
);

export type DnsNameInput = typeof DnsNameInput.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_39.annotate({ identifier: "IpAddress" }),
  ),
);

export type IpAddress = typeof IpAddress.Type;

export const GameServerConnectionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "GameServerConnectionInfo" }),
  ),
);

export type GameServerConnectionInfo = typeof GameServerConnectionInfo.Type;

export const GameServerGroupAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("REPLACE_INSTANCE_TYPES").annotate({
    identifier: "GameServerGroupAction",
  }),
);

export type GameServerGroupAction = typeof GameServerGroupAction.Type;

export const FleetAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("AUTO_SCALING").annotate({ identifier: "FleetAction" }),
);

export type FleetAction = typeof FleetAction.Type;

export const TerminationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRIGGER_ON_PROCESS_TERMINATE"),
    Schema_Literal("FORCE_TERMINATE"),
  ]).annotate({ identifier: "TerminationMode" }),
);

export type TerminationMode = typeof TerminationMode.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ContainerFleetRemoveAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("PER_INSTANCE_CONTAINER_GROUP_DEFINITION").annotate({
      identifier: "ContainerFleetRemoveAttribute",
    }),
);

export type ContainerFleetRemoveAttribute =
  typeof ContainerFleetRemoveAttribute.Type;

export const ContainerGroupDefinitionRemoveAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("TOTAL_VCPU_LIMIT").annotate({
      identifier: "ContainerGroupDefinitionRemoveAttribute",
    }),
  );

export type ContainerGroupDefinitionRemoveAttribute =
  typeof ContainerGroupDefinitionRemoveAttribute.Type;

export const GameServerUtilizationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("AVAILABLE"),
      Schema_Literal("UTILIZED"),
    ]).annotate({ identifier: "GameServerUtilizationStatus" }),
);

export type GameServerUtilizationStatus =
  typeof GameServerUtilizationStatus.Type;

export const GameServerHealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("HEALTHY").annotate({ identifier: "GameServerHealthCheck" }),
);

export type GameServerHealthCheck = typeof GameServerHealthCheck.Type;

export const PlayerSessionCreationPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ACCEPT_ALL"),
      Schema_Literal("DENY_ALL"),
    ]).annotate({ identifier: "PlayerSessionCreationPolicy" }),
);

export type PlayerSessionCreationPolicy =
  typeof PlayerSessionCreationPolicy.Type;

export const FilterInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("DRAINING")]).annotate(
    { identifier: "FilterInstanceStatus" },
  ),
);

export type FilterInstanceStatus = typeof FilterInstanceStatus.Type;

export const GameServerGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_40.annotate({ identifier: "GameServerGroupArn" }),
  ),
);

export type GameServerGroupArn = typeof GameServerGroupArn.Type;

export const GameServerClaimStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CLAIMED").annotate({ identifier: "GameServerClaimStatus" }),
);

export type GameServerClaimStatus = typeof GameServerClaimStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AliasId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_41.annotate({ identifier: "AliasId" })),
);

export type AliasId = typeof AliasId.Type;

export const AliasArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_42.annotate({ identifier: "AliasArn" })),
);

export type AliasArn = typeof AliasArn.Type;

export const BuildId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_43.annotate({ identifier: "BuildId" })),
);

export type BuildId = typeof BuildId.Type;

export const BuildArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_44.annotate({ identifier: "BuildArn" })),
);

export type BuildArn = typeof BuildArn.Type;

export const IpRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_45.annotate({ identifier: "IpRange" }),
  ),
);

export type IpRange = typeof IpRange.Type;

export const IpProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TCP"), Schema_Literal("UDP")]).annotate({
    identifier: "IpProtocol",
  }),
);

export type IpProtocol = typeof IpProtocol.Type;

export const LogDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("CLOUDWATCH"),
    Schema_Literal("S3"),
  ]).annotate({ identifier: "LogDestination" }),
);

export type LogDestination = typeof LogDestination.Type;

export const LogGroupArnStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_46.annotate({ identifier: "LogGroupArnStringModel" }),
  ),
);

export type LogGroupArnStringModel = typeof LogGroupArnStringModel.Type;

export const ContainerFleetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("CREATING"),
    Schema_Literal("CREATED"),
    Schema_Literal("ACTIVATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "ContainerFleetStatus" }),
);

export type ContainerFleetStatus = typeof ContainerFleetStatus.Type;

export const NonZeroAnd128MaxAsciiString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8.annotate({ identifier: "NonZeroAnd128MaxAsciiString" }),
    ),
);

export type NonZeroAnd128MaxAsciiString =
  typeof NonZeroAnd128MaxAsciiString.Type;

export const ImageUriString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_47.annotate({ identifier: "ImageUriString" }),
  ),
);

export type ImageUriString = typeof ImageUriString.Type;

export const ContainerGroupDefinitionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("READY"),
      Schema_Literal("COPYING"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "ContainerGroupDefinitionStatus" }),
);

export type ContainerGroupDefinitionStatus =
  typeof ContainerGroupDefinitionStatus.Type;

export const CertificateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("GENERATED"),
  ]).annotate({ identifier: "CertificateType" }),
);

export type CertificateType = typeof CertificateType.Type;

export const NonNegativeLimitedLengthDouble = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(11),
      schemaPattern_48.annotate({
        identifier: "NonNegativeLimitedLengthDouble",
      }),
    ),
);

export type NonNegativeLimitedLengthDouble =
  typeof NonNegativeLimitedLengthDouble.Type;

export const GameServerIpProtocolSupported = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("IPv4"),
      Schema_Literal("DUAL_STACK"),
    ]).annotate({ identifier: "GameServerIpProtocolSupported" }),
);

export type GameServerIpProtocolSupported =
  typeof GameServerIpProtocolSupported.Type;

export const FleetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEW"),
    Schema_Literal("DOWNLOADING"),
    Schema_Literal("VALIDATING"),
    Schema_Literal("BUILDING"),
    Schema_Literal("ACTIVATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("ERROR"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("NOT_FOUND"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "FleetStatus" }),
);

export type FleetStatus = typeof FleetStatus.Type;

export const ScriptId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_49.annotate({ identifier: "ScriptId" })),
);

export type ScriptId = typeof ScriptId.Type;

export const ScriptArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_50.annotate({ identifier: "ScriptArn" })),
);

export type ScriptArn = typeof ScriptArn.Type;

export const PlayerGatewayStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("ENABLED"),
  ]).annotate({ identifier: "PlayerGatewayStatus" }),
);

export type PlayerGatewayStatus = typeof PlayerGatewayStatus.Type;

export const LaunchTemplateId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_51.annotate({ identifier: "LaunchTemplateId" }),
  ),
);

export type LaunchTemplateId = typeof LaunchTemplateId.Type;

export const LaunchTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(128),
    schemaPattern_52.annotate({ identifier: "LaunchTemplateName" }),
  ),
);

export type LaunchTemplateName = typeof LaunchTemplateName.Type;

export const LaunchTemplateVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_51.annotate({ identifier: "LaunchTemplateVersion" }),
  ),
);

export type LaunchTemplateVersion = typeof LaunchTemplateVersion.Type;

export const GameServerGroupInstanceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("c4.large"),
      Schema_Literal("c4.xlarge"),
      Schema_Literal("c4.2xlarge"),
      Schema_Literal("c4.4xlarge"),
      Schema_Literal("c4.8xlarge"),
      Schema_Literal("c5.large"),
      Schema_Literal("c5.xlarge"),
      Schema_Literal("c5.2xlarge"),
      Schema_Literal("c5.4xlarge"),
      Schema_Literal("c5.9xlarge"),
      Schema_Literal("c5.12xlarge"),
      Schema_Literal("c5.18xlarge"),
      Schema_Literal("c5.24xlarge"),
      Schema_Literal("c5a.large"),
      Schema_Literal("c5a.xlarge"),
      Schema_Literal("c5a.2xlarge"),
      Schema_Literal("c5a.4xlarge"),
      Schema_Literal("c5a.8xlarge"),
      Schema_Literal("c5a.12xlarge"),
      Schema_Literal("c5a.16xlarge"),
      Schema_Literal("c5a.24xlarge"),
      Schema_Literal("c6g.medium"),
      Schema_Literal("c6g.large"),
      Schema_Literal("c6g.xlarge"),
      Schema_Literal("c6g.2xlarge"),
      Schema_Literal("c6g.4xlarge"),
      Schema_Literal("c6g.8xlarge"),
      Schema_Literal("c6g.12xlarge"),
      Schema_Literal("c6g.16xlarge"),
      Schema_Literal("r4.large"),
      Schema_Literal("r4.xlarge"),
      Schema_Literal("r4.2xlarge"),
      Schema_Literal("r4.4xlarge"),
      Schema_Literal("r4.8xlarge"),
      Schema_Literal("r4.16xlarge"),
      Schema_Literal("r5.large"),
      Schema_Literal("r5.xlarge"),
      Schema_Literal("r5.2xlarge"),
      Schema_Literal("r5.4xlarge"),
      Schema_Literal("r5.8xlarge"),
      Schema_Literal("r5.12xlarge"),
      Schema_Literal("r5.16xlarge"),
      Schema_Literal("r5.24xlarge"),
      Schema_Literal("r5a.large"),
      Schema_Literal("r5a.xlarge"),
      Schema_Literal("r5a.2xlarge"),
      Schema_Literal("r5a.4xlarge"),
      Schema_Literal("r5a.8xlarge"),
      Schema_Literal("r5a.12xlarge"),
      Schema_Literal("r5a.16xlarge"),
      Schema_Literal("r5a.24xlarge"),
      Schema_Literal("r6g.medium"),
      Schema_Literal("r6g.large"),
      Schema_Literal("r6g.xlarge"),
      Schema_Literal("r6g.2xlarge"),
      Schema_Literal("r6g.4xlarge"),
      Schema_Literal("r6g.8xlarge"),
      Schema_Literal("r6g.12xlarge"),
      Schema_Literal("r6g.16xlarge"),
      Schema_Literal("m4.large"),
      Schema_Literal("m4.xlarge"),
      Schema_Literal("m4.2xlarge"),
      Schema_Literal("m4.4xlarge"),
      Schema_Literal("m4.10xlarge"),
      Schema_Literal("m5.large"),
      Schema_Literal("m5.xlarge"),
      Schema_Literal("m5.2xlarge"),
      Schema_Literal("m5.4xlarge"),
      Schema_Literal("m5.8xlarge"),
      Schema_Literal("m5.12xlarge"),
      Schema_Literal("m5.16xlarge"),
      Schema_Literal("m5.24xlarge"),
      Schema_Literal("m5a.large"),
      Schema_Literal("m5a.xlarge"),
      Schema_Literal("m5a.2xlarge"),
      Schema_Literal("m5a.4xlarge"),
      Schema_Literal("m5a.8xlarge"),
      Schema_Literal("m5a.12xlarge"),
      Schema_Literal("m5a.16xlarge"),
      Schema_Literal("m5a.24xlarge"),
      Schema_Literal("m6g.medium"),
      Schema_Literal("m6g.large"),
      Schema_Literal("m6g.xlarge"),
      Schema_Literal("m6g.2xlarge"),
      Schema_Literal("m6g.4xlarge"),
      Schema_Literal("m6g.8xlarge"),
      Schema_Literal("m6g.12xlarge"),
      Schema_Literal("m6g.16xlarge"),
    ]).annotate({ identifier: "GameServerGroupInstanceType" }),
);

export type GameServerGroupInstanceType =
  typeof GameServerGroupInstanceType.Type;

export const WeightedCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(3),
    schemaPattern_53.annotate({ identifier: "WeightedCapacity" }),
  ),
);

export type WeightedCapacity = typeof WeightedCapacity.Type;

export const TargetTrackingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TargetValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "TargetTrackingConfiguration" }),
);

export type TargetTrackingConfiguration =
  typeof TargetTrackingConfiguration.Type;

export const AutoScalingGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_54.annotate({ identifier: "AutoScalingGroupArn" }),
  ),
);

export type AutoScalingGroupArn = typeof AutoScalingGroupArn.Type;

export const GameServerGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEW"),
    Schema_Literal("ACTIVATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETE_SCHEDULED"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETED"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "GameServerGroupStatus" }),
);

export type GameServerGroupStatus = typeof GameServerGroupStatus.Type;

export const GamePropertyKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32).annotate({ identifier: "GamePropertyKey" }),
  ),
);

export type GamePropertyKey = typeof GamePropertyKey.Type;

export const GamePropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(96).annotate({ identifier: "GamePropertyValue" }),
  ),
);

export type GamePropertyValue = typeof GamePropertyValue.Type;

export const GameSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("ACTIVATING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "GameSessionStatus" }),
);

export type GameSessionStatus = typeof GameSessionStatus.Type;

export const GameSessionStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INTERRUPTED"),
    Schema_Literal("TRIGGERED_ON_PROCESS_TERMINATE"),
    Schema_Literal("FORCE_TERMINATED"),
  ]).annotate({ identifier: "GameSessionStatusReason" }),
);

export type GameSessionStatusReason = typeof GameSessionStatusReason.Type;

export const MatchmakerData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(390000).annotate({ identifier: "MatchmakerData" }),
  ),
);

export type MatchmakerData = typeof MatchmakerData.Type;

export const PriorityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LATENCY"),
    Schema_Literal("COST"),
    Schema_Literal("DESTINATION"),
    Schema_Literal("LOCATION"),
  ]).annotate({ identifier: "PriorityType" }),
);

export type PriorityType = typeof PriorityType.Type;

export const GameSessionQueueArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_55.annotate({ identifier: "GameSessionQueueArn" }),
  ),
);

export type GameSessionQueueArn = typeof GameSessionQueueArn.Type;

export const LocationArnModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_56.annotate({ identifier: "LocationArnModel" }),
  ),
);

export type LocationArnModel = typeof LocationArnModel.Type;

export const MatchmakingConfigurationArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_57.annotate({ identifier: "MatchmakingConfigurationArn" }),
    ),
);

export type MatchmakingConfigurationArn =
  typeof MatchmakingConfigurationArn.Type;

export const MatchmakingRuleSetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_58.annotate({ identifier: "MatchmakingRuleSetArn" }),
  ),
);

export type MatchmakingRuleSetArn = typeof MatchmakingRuleSetArn.Type;

export const PlayerSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RESERVED"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("TIMEDOUT"),
  ]).annotate({ identifier: "PlayerSessionStatus" }),
);

export type PlayerSessionStatus = typeof PlayerSessionStatus.Type;

export const ComputeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("IMPAIRED"),
  ]).annotate({ identifier: "ComputeStatus" }),
);

export type ComputeStatus = typeof ComputeStatus.Type;

export const GameLiftServiceSdkEndpointOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128).annotate({
        identifier: "GameLiftServiceSdkEndpointOutput",
      }),
    ),
  );

export type GameLiftServiceSdkEndpointOutput =
  typeof GameLiftServiceSdkEndpointOutput.Type;

export const GameLiftAgentEndpointOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128).annotate({
        identifier: "GameLiftAgentEndpointOutput",
      }),
    ),
);

export type GameLiftAgentEndpointOutput =
  typeof GameLiftAgentEndpointOutput.Type;

export const EC2InstanceCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DESIRED: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MINIMUM: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MAXIMUM: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PENDING: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ACTIVE: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    IDLE: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TERMINATING: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "EC2InstanceCounts" }),
);

export type EC2InstanceCounts = typeof EC2InstanceCounts.Type;

export const GameServerContainerGroupCounts = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PENDING: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ACTIVE: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      IDLE: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TERMINATING: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "GameServerContainerGroupCounts" }),
);

export type GameServerContainerGroupCounts =
  typeof GameServerContainerGroupCounts.Type;

export const FleetBinaryArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_22.annotate({ identifier: "FleetBinaryArn" }),
  ),
);

export type FleetBinaryArn = typeof FleetBinaryArn.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("IMPAIRED"),
    Schema_Literal("COMPLETE"),
    Schema_Literal("ROLLBACK_IN_PROGRESS"),
    Schema_Literal("ROLLBACK_COMPLETE"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("PENDING"),
  ]).annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const EventCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GENERIC_EVENT"),
    Schema_Literal("FLEET_CREATED"),
    Schema_Literal("FLEET_DELETED"),
    Schema_Literal("FLEET_EXPIRED"),
    Schema_Literal("FLEET_SCALING_EVENT"),
    Schema_Literal("FLEET_STATE_DOWNLOADING"),
    Schema_Literal("FLEET_STATE_VALIDATING"),
    Schema_Literal("FLEET_STATE_BUILDING"),
    Schema_Literal("FLEET_STATE_ACTIVATING"),
    Schema_Literal("FLEET_STATE_ACTIVE"),
    Schema_Literal("FLEET_STATE_ERROR"),
    Schema_Literal("FLEET_STATE_PENDING"),
    Schema_Literal("FLEET_STATE_CREATING"),
    Schema_Literal("FLEET_STATE_CREATED"),
    Schema_Literal("FLEET_STATE_UPDATING"),
    Schema_Literal("FLEET_INITIALIZATION_FAILED"),
    Schema_Literal("FLEET_BINARY_DOWNLOAD_FAILED"),
    Schema_Literal("FLEET_VALIDATION_LAUNCH_PATH_NOT_FOUND"),
    Schema_Literal("FLEET_VALIDATION_EXECUTABLE_RUNTIME_FAILURE"),
    Schema_Literal("FLEET_VALIDATION_TIMED_OUT"),
    Schema_Literal("FLEET_ACTIVATION_FAILED"),
    Schema_Literal("FLEET_ACTIVATION_FAILED_NO_INSTANCES"),
    Schema_Literal("FLEET_NEW_GAME_SESSION_PROTECTION_POLICY_UPDATED"),
    Schema_Literal("SERVER_PROCESS_INVALID_PATH"),
    Schema_Literal("SERVER_PROCESS_SDK_INITIALIZATION_TIMEOUT"),
    Schema_Literal("SERVER_PROCESS_PROCESS_READY_TIMEOUT"),
    Schema_Literal("SERVER_PROCESS_CRASHED"),
    Schema_Literal("SERVER_PROCESS_TERMINATED_UNHEALTHY"),
    Schema_Literal("SERVER_PROCESS_FORCE_TERMINATED"),
    Schema_Literal("SERVER_PROCESS_PROCESS_EXIT_TIMEOUT"),
    Schema_Literal("SERVER_PROCESS_SDK_INITIALIZATION_FAILED"),
    Schema_Literal("SERVER_PROCESS_MISCONFIGURED_CONTAINER_PORT"),
    Schema_Literal("GAME_SESSION_ACTIVATION_TIMEOUT"),
    Schema_Literal("FLEET_CREATION_EXTRACTING_BUILD"),
    Schema_Literal("FLEET_CREATION_RUNNING_INSTALLER"),
    Schema_Literal("FLEET_CREATION_VALIDATING_RUNTIME_CONFIG"),
    Schema_Literal("FLEET_VPC_PEERING_SUCCEEDED"),
    Schema_Literal("FLEET_VPC_PEERING_FAILED"),
    Schema_Literal("FLEET_VPC_PEERING_DELETED"),
    Schema_Literal("INSTANCE_INTERRUPTED"),
    Schema_Literal("INSTANCE_RECYCLED"),
    Schema_Literal("INSTANCE_REPLACED_UNHEALTHY"),
    Schema_Literal("FLEET_CREATION_COMPLETED_INSTALLER"),
    Schema_Literal("FLEET_CREATION_FAILED_INSTALLER"),
    Schema_Literal("COMPUTE_LOG_UPLOAD_FAILED"),
    Schema_Literal("GAME_SERVER_CONTAINER_GROUP_CRASHED"),
    Schema_Literal("PER_INSTANCE_CONTAINER_GROUP_CRASHED"),
    Schema_Literal("GAME_SERVER_CONTAINER_GROUP_REPLACED_UNHEALTHY"),
    Schema_Literal("LOCATION_STATE_PENDING"),
    Schema_Literal("LOCATION_STATE_CREATING"),
    Schema_Literal("LOCATION_STATE_CREATED"),
    Schema_Literal("LOCATION_STATE_ACTIVATING"),
    Schema_Literal("LOCATION_STATE_ACTIVE"),
    Schema_Literal("LOCATION_STATE_UPDATING"),
    Schema_Literal("LOCATION_STATE_ERROR"),
    Schema_Literal("LOCATION_STATE_DELETING"),
    Schema_Literal("LOCATION_STATE_DELETED"),
  ]).annotate({ identifier: "EventCode" }),
);

export type EventCode = typeof EventCode.Type;

export const GameServerInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("DRAINING"),
    Schema_Literal("SPOT_TERMINATING"),
  ]).annotate({ identifier: "GameServerInstanceStatus" }),
);

export type GameServerInstanceStatus = typeof GameServerInstanceStatus.Type;

export const GameSessionPlacementState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("FULFILLED"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("TIMED_OUT"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "GameSessionPlacementState" }),
);

export type GameSessionPlacementState = typeof GameSessionPlacementState.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("TERMINATING"),
  ]).annotate({ identifier: "InstanceStatus" }),
);

export type InstanceStatus = typeof InstanceStatus.Type;

export const MatchmakingConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("CANCELLED"),
      Schema_Literal("COMPLETED"),
      Schema_Literal("FAILED"),
      Schema_Literal("PLACING"),
      Schema_Literal("QUEUED"),
      Schema_Literal("REQUIRES_ACCEPTANCE"),
      Schema_Literal("SEARCHING"),
      Schema_Literal("TIMED_OUT"),
    ]).annotate({ identifier: "MatchmakingConfigurationStatus" }),
);

export type MatchmakingConfigurationStatus =
  typeof MatchmakingConfigurationStatus.Type;

export const MaxString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "MaxString" }),
  ),
);

export type MaxString = typeof MaxString.Type;

export const PlacementFallbackStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEFAULT_AFTER_SINGLE_PASS"),
    Schema_Literal("NONE"),
  ]).annotate({ identifier: "PlacementFallbackStrategy" }),
);

export type PlacementFallbackStrategy = typeof PlacementFallbackStrategy.Type;

export const LatencyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "LatencyMap",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type LatencyMap = typeof LatencyMap.Type;

export const DeploymentProtectionStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("WITH_PROTECTION"),
      Schema_Literal("IGNORE_PROTECTION"),
    ]).annotate({ identifier: "DeploymentProtectionStrategy" }),
);

export type DeploymentProtectionStrategy =
  typeof DeploymentProtectionStrategy.Type;

export const DeploymentImpairmentStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("MAINTAIN"),
      Schema_Literal("ROLLBACK"),
    ]).annotate({ identifier: "DeploymentImpairmentStrategy" }),
);

export type DeploymentImpairmentStrategy =
  typeof DeploymentImpairmentStrategy.Type;

export const ZeroCapacityStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MANUAL"),
    Schema_Literal("SCALE_TO_AND_FROM_ZERO"),
  ]).annotate({ identifier: "ZeroCapacityStrategy" }),
);

export type ZeroCapacityStrategy = typeof ZeroCapacityStrategy.Type;

export const ContainerFleetLocationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PENDING"),
      Schema_Literal("CREATING"),
      Schema_Literal("CREATED"),
      Schema_Literal("ACTIVATING"),
      Schema_Literal("ACTIVE"),
      Schema_Literal("UPDATING"),
      Schema_Literal("DELETING"),
      Schema_Literal("EXPIRED"),
    ]).annotate({ identifier: "ContainerFleetLocationStatus" }),
);

export type ContainerFleetLocationStatus =
  typeof ContainerFleetLocationStatus.Type;

export const ContainerDependencyCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("START"),
      Schema_Literal("COMPLETE"),
      Schema_Literal("SUCCESS"),
      Schema_Literal("HEALTHY"),
    ]).annotate({ identifier: "ContainerDependencyCondition" }),
);

export type ContainerDependencyCondition =
  typeof ContainerDependencyCondition.Type;

export const InstancePathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_59.annotate({ identifier: "InstancePathString" }),
  ),
);

export type InstancePathString = typeof InstancePathString.Type;

export const ContainerPathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_60.annotate({ identifier: "ContainerPathString" }),
  ),
);

export type ContainerPathString = typeof ContainerPathString.Type;

export const ContainerMountPointAccessLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("READ_ONLY"),
      Schema_Literal("READ_AND_WRITE"),
    ]).annotate({ identifier: "ContainerMountPointAccessLevel" }),
);

export type ContainerMountPointAccessLevel =
  typeof ContainerMountPointAccessLevel.Type;

export const NonZeroAnd255MaxString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "NonZeroAnd255MaxString",
    }),
  ),
);

export type NonZeroAnd255MaxString = typeof NonZeroAnd255MaxString.Type;

export const LinuxCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUDIT_CONTROL"),
    Schema_Literal("AUDIT_WRITE"),
    Schema_Literal("BLOCK_SUSPEND"),
    Schema_Literal("CHOWN"),
    Schema_Literal("DAC_OVERRIDE"),
    Schema_Literal("DAC_READ_SEARCH"),
    Schema_Literal("FOWNER"),
    Schema_Literal("FSETID"),
    Schema_Literal("IPC_LOCK"),
    Schema_Literal("IPC_OWNER"),
    Schema_Literal("KILL"),
    Schema_Literal("LEASE"),
    Schema_Literal("LINUX_IMMUTABLE"),
    Schema_Literal("MAC_ADMIN"),
    Schema_Literal("MAC_OVERRIDE"),
    Schema_Literal("MKNOD"),
    Schema_Literal("NET_ADMIN"),
    Schema_Literal("NET_BIND_SERVICE"),
    Schema_Literal("NET_BROADCAST"),
    Schema_Literal("NET_RAW"),
    Schema_Literal("SETFCAP"),
    Schema_Literal("SETGID"),
    Schema_Literal("SETPCAP"),
    Schema_Literal("SETUID"),
    Schema_Literal("SYS_ADMIN"),
    Schema_Literal("SYS_BOOT"),
    Schema_Literal("SYS_CHROOT"),
    Schema_Literal("SYS_MODULE"),
    Schema_Literal("SYS_NICE"),
    Schema_Literal("SYS_PACCT"),
    Schema_Literal("SYS_PTRACE"),
    Schema_Literal("SYS_RAWIO"),
    Schema_Literal("SYS_RESOURCE"),
    Schema_Literal("SYS_TIME"),
    Schema_Literal("SYS_TTY_CONFIG"),
    Schema_Literal("SYSLOG"),
    Schema_Literal("WAKE_ALARM"),
  ]).annotate({ identifier: "LinuxCapability" }),
);

export type LinuxCapability = typeof LinuxCapability.Type;

export const Sha256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_61.annotate({ identifier: "Sha256" })),
);

export type Sha256 = typeof Sha256.Type;

export const PlayerAttributeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({
      identifier: "PlayerAttributeString",
    }),
  ),
);

export type PlayerAttributeString = typeof PlayerAttributeString.Type;

export const PlayerAttributeStringDoubleMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ).annotate({
        identifier: "PlayerAttributeStringDoubleMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PlayerAttributeStringDoubleMap =
  typeof PlayerAttributeStringDoubleMap.Type;

export const DescribeMatchmakingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TicketIds: Schema_Array(MatchmakingIdStringModel),
  }),
);

export type DescribeMatchmakingInput = typeof DescribeMatchmakingInput.Type;

export const StopMatchmakingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TicketId: MatchmakingIdStringModel,
  }),
);

export type StopMatchmakingInput = typeof StopMatchmakingInput.Type;

export const AcceptMatchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TicketId: MatchmakingIdStringModel,
    PlayerIds: Schema_Array(PlayerId).annotate({ format: "password" }),
    AcceptanceType: AcceptanceType,
  }),
);

export type AcceptMatchInput = typeof AcceptMatchInput.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(NonEmptyString),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const NotFoundException = InvalidRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const UnsupportedRegionException = InvalidRequestException;

export type UnsupportedRegionException = typeof UnsupportedRegionException.Type;

export const InternalServiceException = InvalidRequestException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const ConflictException = InvalidRequestException;

export type ConflictException = typeof ConflictException.Type;

export const OutOfCapacityException = InvalidRequestException;

export type OutOfCapacityException = typeof OutOfCapacityException.Type;

export const UnauthorizedException = InvalidRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const LimitExceededException = InvalidRequestException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const TaggingFailedException = InvalidRequestException;

export type TaggingFailedException = typeof TaggingFailedException.Type;

export const NotReadyException = InvalidRequestException;

export type NotReadyException = typeof NotReadyException.Type;

export const InvalidFleetStatusException = InvalidRequestException;

export type InvalidFleetStatusException =
  typeof InvalidFleetStatusException.Type;

export const FleetCapacityExceededException = InvalidRequestException;

export type FleetCapacityExceededException =
  typeof FleetCapacityExceededException.Type;

export const IdempotentParameterMismatchException = InvalidRequestException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const TerminalRoutingStrategyException = InvalidRequestException;

export type TerminalRoutingStrategyException =
  typeof TerminalRoutingStrategyException.Type;

export const GameSessionFullException = InvalidRequestException;

export type GameSessionFullException = typeof GameSessionFullException.Type;

export const InvalidGameSessionStatusException = InvalidRequestException;

export type InvalidGameSessionStatusException =
  typeof InvalidGameSessionStatusException.Type;

export const ListScriptsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonEmptyString),
  }),
);

export type ListScriptsInput = typeof ListScriptsInput.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_optionalKey(NonEmptyString),
    Key: Schema_optionalKey(NonEmptyString),
    RoleArn: Schema_optionalKey(NonEmptyString),
    ObjectVersion: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const AwsCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessKeyId: Schema_optionalKey(NonEmptyString),
    SecretAccessKey: Schema_optionalKey(NonEmptyString),
    SessionToken: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "AwsCredentials", format: "password" }),
);

export type AwsCredentials = typeof AwsCredentials.Type;

export const InstanceCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: Schema_optionalKey(NonEmptyString),
    Secret: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "InstanceCredentials", format: "password" }),
);

export type InstanceCredentials = typeof InstanceCredentials.Type;

export const DescribeGameServerGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GameServerGroupName: GameServerGroupNameOrArn,
    }),
);

export type DescribeGameServerGroupInput =
  typeof DescribeGameServerGroupInput.Type;

export const DeregisterGameServerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    GameServerId: GameServerId,
  }),
);

export type DeregisterGameServerInput = typeof DeregisterGameServerInput.Type;

export const DescribeGameServerInput = DeregisterGameServerInput;

export type DescribeGameServerInput = typeof DescribeGameServerInput.Type;

export const CreateVpcPeeringAuthorizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GameLiftAwsAccountId: NonZeroAndMaxString,
      PeerVpcId: NonZeroAndMaxString,
    }),
  );

export type CreateVpcPeeringAuthorizationInput =
  typeof CreateVpcPeeringAuthorizationInput.Type;

export const DeleteVpcPeeringAuthorizationInput =
  CreateVpcPeeringAuthorizationInput;

export type DeleteVpcPeeringAuthorizationInput =
  typeof DeleteVpcPeeringAuthorizationInput.Type;

export const GetGameSessionLogUrlOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PreSignedUrl: Schema_optionalKey(NonZeroAndMaxString),
  }).annotate({ format: "password" }),
);

export type GetGameSessionLogUrlOutput = typeof GetGameSessionLogUrlOutput.Type;

export const ListGameServerGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListGameServerGroupsInput = typeof ListGameServerGroupsInput.Type;

export const PutScalingPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type PutScalingPolicyOutput = typeof PutScalingPolicyOutput.Type;

export const VpcPeeringAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameLiftAwsAccountId: Schema_optionalKey(NonZeroAndMaxString),
    PeerVpcAwsAccountId: Schema_optionalKey(NonZeroAndMaxString),
    PeerVpcId: Schema_optionalKey(NonZeroAndMaxString),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpirationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "VpcPeeringAuthorization" }),
);

export type VpcPeeringAuthorization = typeof VpcPeeringAuthorization.Type;

export const PlayerLatency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlayerId: Schema_optionalKey(PlayerId),
    RegionIdentifier: Schema_optionalKey(NonZeroAndMaxString),
    LatencyInMilliseconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PlayerLatency" }),
);

export type PlayerLatency = typeof PlayerLatency.Type;

export const VpcPeeringConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(NonZeroAndMaxString),
    Message: Schema_optionalKey(NonZeroAndMaxString),
  }).annotate({ identifier: "VpcPeeringConnectionStatus" }),
);

export type VpcPeeringConnectionStatus = typeof VpcPeeringConnectionStatus.Type;

export const UDPEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domain: Schema_optionalKey(NonZeroAndMaxString),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "UDPEndpoint" }),
);

export type UDPEndpoint = typeof UDPEndpoint.Type;

export const DeleteContainerGroupDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: ContainerGroupDefinitionNameOrArn,
      VersionNumber: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      VersionCountToRetain: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
  );

export type DeleteContainerGroupDefinitionInput =
  typeof DeleteContainerGroupDefinitionInput.Type;

export const DescribeContainerGroupDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: ContainerGroupDefinitionNameOrArn,
      VersionNumber: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
  );

export type DescribeContainerGroupDefinitionInput =
  typeof DescribeContainerGroupDefinitionInput.Type;

export const ListContainerFleetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerGroupDefinitionName: Schema_optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListContainerFleetsInput = typeof ListContainerFleetsInput.Type;

export const ListContainerGroupDefinitionVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: ContainerGroupDefinitionNameOrArn,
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
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type ListContainerGroupDefinitionVersionsInput =
  typeof ListContainerGroupDefinitionVersionsInput.Type;

export const ListContainerGroupDefinitionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerGroupType: Schema_optionalKey(ContainerGroupType),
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
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type ListContainerGroupDefinitionsInput =
  typeof ListContainerGroupDefinitionsInput.Type;

export const DeleteBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BuildId: BuildIdOrArn,
  }),
);

export type DeleteBuildInput = typeof DeleteBuildInput.Type;

export const DescribeBuildInput = DeleteBuildInput;

export type DescribeBuildInput = typeof DescribeBuildInput.Type;

export const RequestUploadCredentialsInput = DeleteBuildInput;

export type RequestUploadCredentialsInput =
  typeof RequestUploadCredentialsInput.Type;

export const UpdateBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BuildId: BuildIdOrArn,
    Name: Schema_optionalKey(NonZeroAndMaxString),
    Version: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type UpdateBuildInput = typeof UpdateBuildInput.Type;

export const DeleteScriptInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScriptId: ScriptIdOrArn,
  }),
);

export type DeleteScriptInput = typeof DeleteScriptInput.Type;

export const DescribeScriptInput = DeleteScriptInput;

export type DescribeScriptInput = typeof DescribeScriptInput.Type;

export const ListFleetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BuildId: Schema_optionalKey(BuildIdOrArn),
    ScriptId: Schema_optionalKey(ScriptIdOrArn),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListFleetsInput = typeof ListFleetsInput.Type;

export const ServerProcess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LaunchPath: LaunchPathStringModel,
    Parameters: Schema_optionalKey(LaunchParametersStringModel),
    ConcurrentExecutions: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "ServerProcess" }),
);

export type ServerProcess = typeof ServerProcess.Type;

export const DeleteContainerFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
  }),
);

export type DeleteContainerFleetInput = typeof DeleteContainerFleetInput.Type;

export const DeleteFleetInput = DeleteContainerFleetInput;

export type DeleteFleetInput = typeof DeleteFleetInput.Type;

export const DeleteScalingPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NonZeroAndMaxString,
    FleetId: FleetIdOrArn,
  }),
);

export type DeleteScalingPolicyInput = typeof DeleteScalingPolicyInput.Type;

export const DescribeContainerFleetInput = DeleteContainerFleetInput;

export type DescribeContainerFleetInput =
  typeof DescribeContainerFleetInput.Type;

export const DescribeFleetAttributesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetIds: Schema_optionalKey(
        Schema_Array(FleetIdOrArn).check(Schema_isMinLength(1)),
      ),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeFleetAttributesInput =
  typeof DescribeFleetAttributesInput.Type;

export const DescribeFleetCapacityInput = DescribeFleetAttributesInput;

export type DescribeFleetCapacityInput = typeof DescribeFleetCapacityInput.Type;

export const DescribeFleetEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type DescribeFleetEventsInput = typeof DescribeFleetEventsInput.Type;

export const DescribeFleetUtilizationInput = DescribeFleetAttributesInput;

export type DescribeFleetUtilizationInput =
  typeof DescribeFleetUtilizationInput.Type;

export const DescribeRuntimeConfigurationInput = DeleteContainerFleetInput;

export type DescribeRuntimeConfigurationInput =
  typeof DescribeRuntimeConfigurationInput.Type;

export const ListFleetDeploymentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetIdOrArn),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListFleetDeploymentsInput = typeof ListFleetDeploymentsInput.Type;

export const DeleteAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AliasId: AliasIdOrArn,
  }),
);

export type DeleteAliasInput = typeof DeleteAliasInput.Type;

export const DescribeAliasInput = DeleteAliasInput;

export type DescribeAliasInput = typeof DescribeAliasInput.Type;

export const ResolveAliasInput = DeleteAliasInput;

export type ResolveAliasInput = typeof ResolveAliasInput.Type;

export const DescribeGameSessionPlacementInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PlacementId: IdStringModel,
    }),
  );

export type DescribeGameSessionPlacementInput =
  typeof DescribeGameSessionPlacementInput.Type;

export const StopGameSessionPlacementInput = DescribeGameSessionPlacementInput;

export type StopGameSessionPlacementInput =
  typeof StopGameSessionPlacementInput.Type;

export const DeleteFleetLocationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    Locations: Schema_Array(LocationStringModel).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type DeleteFleetLocationsInput = typeof DeleteFleetLocationsInput.Type;

export const DescribeEC2InstanceLimitsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EC2InstanceType: Schema_optionalKey(EC2InstanceType),
      Location: Schema_optionalKey(LocationStringModel),
    }),
);

export type DescribeEC2InstanceLimitsInput =
  typeof DescribeEC2InstanceLimitsInput.Type;

export const DescribeFleetLocationAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetId: FleetIdOrArn,
      Locations: Schema_optionalKey(
        Schema_Array(LocationStringModel).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeFleetLocationAttributesInput =
  typeof DescribeFleetLocationAttributesInput.Type;

export const DescribeFleetLocationCapacityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetId: FleetIdOrArn,
      Location: LocationStringModel,
    }),
  );

export type DescribeFleetLocationCapacityInput =
  typeof DescribeFleetLocationCapacityInput.Type;

export const DescribeFleetLocationUtilizationInput =
  DescribeFleetLocationCapacityInput;

export type DescribeFleetLocationUtilizationInput =
  typeof DescribeFleetLocationUtilizationInput.Type;

export const DescribeFleetPortSettingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetId: FleetIdOrArn,
      Location: Schema_optionalKey(LocationStringModel),
    }),
);

export type DescribeFleetPortSettingsInput =
  typeof DescribeFleetPortSettingsInput.Type;

export const SearchGameSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetIdOrArn),
    AliasId: Schema_optionalKey(AliasIdOrArn),
    Location: Schema_optionalKey(LocationStringModel),
    FilterExpression: Schema_optionalKey(NonZeroAndMaxString),
    SortExpression: Schema_optionalKey(NonZeroAndMaxString),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type SearchGameSessionsInput = typeof SearchGameSessionsInput.Type;

export const LocationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: LocationStringModel,
  }).annotate({ identifier: "LocationConfiguration" }),
);

export type LocationConfiguration = typeof LocationConfiguration.Type;

export const FilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowedLocations: Schema_optionalKey(
      Schema_Array(LocationStringModel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "FilterConfiguration" }),
);

export type FilterConfiguration = typeof FilterConfiguration.Type;

export const EC2InstanceLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EC2InstanceType: Schema_optionalKey(EC2InstanceType),
    CurrentInstances: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    InstanceLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Location: Schema_optionalKey(LocationStringModel),
  }).annotate({ identifier: "EC2InstanceLimit" }),
);

export type EC2InstanceLimit = typeof EC2InstanceLimit.Type;

export const DescribeGameSessionDetailsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetId: Schema_optionalKey(FleetIdOrArn),
      GameSessionId: Schema_optionalKey(ArnStringModel),
      AliasId: Schema_optionalKey(AliasIdOrArn),
      Location: Schema_optionalKey(LocationStringModel),
      StatusFilter: Schema_optionalKey(NonZeroAndMaxString),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeGameSessionDetailsInput =
  typeof DescribeGameSessionDetailsInput.Type;

export const DescribeGameSessionsInput = DescribeGameSessionDetailsInput;

export type DescribeGameSessionsInput = typeof DescribeGameSessionsInput.Type;

export const GetGameSessionLogUrlInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSessionId: ArnStringModel,
  }),
);

export type GetGameSessionLogUrlInput = typeof GetGameSessionLogUrlInput.Type;

export const GetPlayerConnectionDetailsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GameSessionId: ArnStringModel,
      PlayerIds: Schema_Array(PlayerId)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(1), Schema_isMaxLength(25)),
    }),
);

export type GetPlayerConnectionDetailsInput =
  typeof GetPlayerConnectionDetailsInput.Type;

export const GameSessionQueueDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DestinationArn: Schema_optionalKey(ArnStringModel),
    }).annotate({ identifier: "GameSessionQueueDestination" }),
);

export type GameSessionQueueDestination =
  typeof GameSessionQueueDestination.Type;

export const DeleteMatchmakingRuleSetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: MatchmakingRuleSetName,
    }),
);

export type DeleteMatchmakingRuleSetInput =
  typeof DeleteMatchmakingRuleSetInput.Type;

export const DescribeMatchmakingRuleSetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Names: Schema_optionalKey(
        Schema_Array(MatchmakingRuleSetName).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeMatchmakingRuleSetsInput =
  typeof DescribeMatchmakingRuleSetsInput.Type;

export const ValidateMatchmakingRuleSetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RuleSetBody: RuleSetBody,
    }),
);

export type ValidateMatchmakingRuleSetInput =
  typeof ValidateMatchmakingRuleSetInput.Type;

export const CreatePlayerSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSessionId: ArnStringModel,
    PlayerId: PlayerId,
    PlayerData: Schema_optionalKey(PlayerData),
  }),
);

export type CreatePlayerSessionInput = typeof CreatePlayerSessionInput.Type;

export const PlayerDataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PlayerData).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ).annotate({
      identifier: "PlayerDataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PlayerDataMap = typeof PlayerDataMap.Type;

export const DesiredPlayerSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlayerId: Schema_optionalKey(PlayerId),
    PlayerData: Schema_optionalKey(PlayerData),
  }).annotate({ identifier: "DesiredPlayerSession" }),
);

export type DesiredPlayerSession = typeof DesiredPlayerSession.Type;

export const CreateVpcPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetId: FleetId,
      PeerVpcAwsAccountId: NonZeroAndMaxString,
      PeerVpcId: NonZeroAndMaxString,
    }),
);

export type CreateVpcPeeringConnectionInput =
  typeof CreateVpcPeeringConnectionInput.Type;

export const DeleteVpcPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetId: FleetId,
      VpcPeeringConnectionId: NonZeroAndMaxString,
    }),
);

export type DeleteVpcPeeringConnectionInput =
  typeof DeleteVpcPeeringConnectionInput.Type;

export const DescribeVpcPeeringConnectionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetId: Schema_optionalKey(FleetId),
    }),
  );

export type DescribeVpcPeeringConnectionsInput =
  typeof DescribeVpcPeeringConnectionsInput.Type;

export const ListFleetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetIds: Schema_optionalKey(
      Schema_Array(FleetId).check(Schema_isMinLength(1)),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListFleetsOutput = typeof ListFleetsOutput.Type;

export const ResolveAliasOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
  }),
);

export type ResolveAliasOutput = typeof ResolveAliasOutput.Type;

export const StartFleetActionsOutput = ResolveAliasOutput;

export type StartFleetActionsOutput = typeof StartFleetActionsOutput.Type;

export const StopFleetActionsOutput = ResolveAliasOutput;

export type StopFleetActionsOutput = typeof StopFleetActionsOutput.Type;

export const UpdateFleetAttributesOutput = ResolveAliasOutput;

export type UpdateFleetAttributesOutput =
  typeof UpdateFleetAttributesOutput.Type;

export const UpdateFleetPortSettingsOutput = ResolveAliasOutput;

export type UpdateFleetPortSettingsOutput =
  typeof UpdateFleetPortSettingsOutput.Type;

export const FleetUtilization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    ActiveServerProcessCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ActiveGameSessionCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CurrentPlayerSessionCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaximumPlayerSessionCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Location: Schema_optionalKey(LocationStringModel),
  }).annotate({ identifier: "FleetUtilization" }),
);

export type FleetUtilization = typeof FleetUtilization.Type;

export const DeleteGameServerGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    DeleteOption: Schema_optionalKey(GameServerGroupDeleteOption),
  }),
);

export type DeleteGameServerGroupInput = typeof DeleteGameServerGroupInput.Type;

export const DeleteGameSessionQueueInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: GameSessionQueueNameOrArn,
    }),
);

export type DeleteGameSessionQueueInput =
  typeof DeleteGameSessionQueueInput.Type;

export const DescribeGameSessionQueuesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Names: Schema_optionalKey(Schema_Array(GameSessionQueueNameOrArn)),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeGameSessionQueuesInput =
  typeof DescribeGameSessionQueuesInput.Type;

export const DeleteLocationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocationName: CustomLocationNameOrArnModel,
  }),
);

export type DeleteLocationInput = typeof DeleteLocationInput.Type;

export const DeleteMatchmakingConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: MatchmakingConfigurationName,
    }),
  );

export type DeleteMatchmakingConfigurationInput =
  typeof DeleteMatchmakingConfigurationInput.Type;

export const DescribeMatchmakingConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Names: Schema_optionalKey(Schema_Array(MatchmakingConfigurationName)),
      RuleSetName: Schema_optionalKey(MatchmakingRuleSetName),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeMatchmakingConfigurationsInput =
  typeof DescribeMatchmakingConfigurationsInput.Type;

export const DeregisterComputeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    ComputeName: ComputeNameOrArn,
  }),
);

export type DeregisterComputeInput = typeof DeregisterComputeInput.Type;

export const DescribeComputeInput = DeregisterComputeInput;

export type DescribeComputeInput = typeof DescribeComputeInput.Type;

export const GetComputeAccessInput = DeregisterComputeInput;

export type GetComputeAccessInput = typeof GetComputeAccessInput.Type;

export const GetComputeAuthTokenInput = DeregisterComputeInput;

export type GetComputeAuthTokenInput = typeof GetComputeAuthTokenInput.Type;

export const DescribeInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    InstanceId: Schema_optionalKey(InstanceId),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
    Location: Schema_optionalKey(LocationStringModel),
  }),
);

export type DescribeInstancesInput = typeof DescribeInstancesInput.Type;

export const GetInstanceAccessInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    InstanceId: InstanceId,
  }),
);

export type GetInstanceAccessInput = typeof GetInstanceAccessInput.Type;

export const DescribeContainerGroupPortMappingsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetId: FleetIdOrArn,
      ContainerGroupType: ContainerGroupType,
      ComputeName: Schema_optionalKey(ComputeNameOrArn),
      InstanceId: Schema_optionalKey(InstanceId),
      ContainerName: Schema_optionalKey(ContainerNameQueryFilter),
    }),
  );

export type DescribeContainerGroupPortMappingsInput =
  typeof DescribeContainerGroupPortMappingsInput.Type;

export const DescribeFleetDeploymentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetId: FleetIdOrArn,
      DeploymentId: Schema_optionalKey(DeploymentId),
    }),
);

export type DescribeFleetDeploymentInput =
  typeof DescribeFleetDeploymentInput.Type;

export const DeploymentDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LatestDeploymentId: Schema_optionalKey(DeploymentId),
  }).annotate({ identifier: "DeploymentDetails" }),
);

export type DeploymentDetails = typeof DeploymentDetails.Type;

export const DescribeGameServerInstancesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GameServerGroupName: GameServerGroupNameOrArn,
      InstanceIds: Schema_optionalKey(
        Schema_Array(GameServerInstanceId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeGameServerInstancesInput =
  typeof DescribeGameServerInstancesInput.Type;

export const DescribePlayerSessionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GameSessionId: Schema_optionalKey(ArnStringModel),
      PlayerId: Schema_optionalKey(PlayerId),
      PlayerSessionId: Schema_optionalKey(PlayerSessionId),
      PlayerSessionStatusFilter: Schema_optionalKey(NonZeroAndMaxString),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribePlayerSessionsInput =
  typeof DescribePlayerSessionsInput.Type;

export const PlacedPlayerSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlayerId: Schema_optionalKey(PlayerId),
    PlayerSessionId: Schema_optionalKey(PlayerSessionId),
  }).annotate({ identifier: "PlacedPlayerSession" }),
);

export type PlacedPlayerSession = typeof PlacedPlayerSession.Type;

export const MatchedPlayerSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlayerId: Schema_optionalKey(PlayerId),
    PlayerSessionId: Schema_optionalKey(PlayerSessionId),
  }).annotate({ identifier: "MatchedPlayerSession" }),
);

export type MatchedPlayerSession = typeof MatchedPlayerSession.Type;

export const DescribeScalingPoliciesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetId: FleetIdOrArn,
      StatusFilter: Schema_optionalKey(ScalingStatusType),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
      Location: Schema_optionalKey(LocationStringModel),
    }),
);

export type DescribeScalingPoliciesInput =
  typeof DescribeScalingPoliciesInput.Type;

export const GetComputeAuthTokenOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetIdOrArn),
    FleetArn: Schema_optionalKey(FleetArn),
    ComputeName: Schema_optionalKey(ComputeNameOrArn),
    ComputeArn: Schema_optionalKey(ComputeArn),
    AuthToken: Schema_optionalKey(ComputeAuthToken),
    ExpirationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetComputeAuthTokenOutput = typeof GetComputeAuthTokenOutput.Type;

export const ListAliasesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoutingStrategyType: Schema_optionalKey(RoutingStrategyType),
    Name: Schema_optionalKey(NonEmptyString),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonEmptyString),
  }),
);

export type ListAliasesInput = typeof ListAliasesInput.Type;

export const RoutingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(RoutingStrategyType),
    FleetId: Schema_optionalKey(FleetId),
    Message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RoutingStrategy" }),
);

export type RoutingStrategy = typeof RoutingStrategy.Type;

export const ListBuildsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(BuildStatus),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonEmptyString),
  }),
);

export type ListBuildsInput = typeof ListBuildsInput.Type;

export const ListComputeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    Location: Schema_optionalKey(LocationStringModel),
    ContainerGroupDefinitionName: Schema_optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    ComputeStatus: Schema_optionalKey(ListComputeInputStatus),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListComputeInput = typeof ListComputeInput.Type;

export const ListGameServersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    SortOrder: Schema_optionalKey(SortOrder),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListGameServersInput = typeof ListGameServersInput.Type;

export const ListLocationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(
      Schema_Array(LocationFilter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    ),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListLocationsInput = typeof ListLocationsInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutScalingPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NonZeroAndMaxString,
    FleetId: FleetIdOrArn,
    ScalingAdjustment: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ScalingAdjustmentType: Schema_optionalKey(ScalingAdjustmentType),
    Threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ComparisonOperator: Schema_optionalKey(ComparisonOperatorType),
    EvaluationPeriods: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MetricName: MetricName,
    PolicyType: Schema_optionalKey(PolicyType),
    TargetConfiguration: Schema_optionalKey(TargetConfiguration),
  }),
);

export type PutScalingPolicyInput = typeof PutScalingPolicyInput.Type;

export const ScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    Name: Schema_optionalKey(NonZeroAndMaxString),
    Status: Schema_optionalKey(ScalingStatusType),
    ScalingAdjustment: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ScalingAdjustmentType: Schema_optionalKey(ScalingAdjustmentType),
    ComparisonOperator: Schema_optionalKey(ComparisonOperatorType),
    Threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EvaluationPeriods: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MetricName: Schema_optionalKey(MetricName),
    PolicyType: Schema_optionalKey(PolicyType),
    TargetConfiguration: Schema_optionalKey(TargetConfiguration),
    UpdateStatus: Schema_optionalKey(LocationUpdateStatus),
    Location: Schema_optionalKey(LocationStringModel),
  }).annotate({ identifier: "ScalingPolicy" }),
);

export type ScalingPolicy = typeof ScalingPolicy.Type;

export const RegisterComputeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    ComputeName: ComputeName,
    CertificatePath: Schema_optionalKey(NonZeroAndMaxString),
    DnsName: Schema_optionalKey(DnsNameInput),
    IpAddress: Schema_optionalKey(IpAddress),
    Location: Schema_optionalKey(LocationStringModel),
  }),
);

export type RegisterComputeInput = typeof RegisterComputeInput.Type;

export const PlayerConnectionEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpAddress: Schema_optionalKey(IpAddress),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
  }).annotate({ identifier: "PlayerConnectionEndpoint" }),
);

export type PlayerConnectionEndpoint = typeof PlayerConnectionEndpoint.Type;

export const RegisterGameServerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    GameServerId: GameServerId,
    InstanceId: GameServerInstanceId,
    ConnectionInfo: Schema_optionalKey(GameServerConnectionInfo),
    GameServerData: Schema_optionalKey(GameServerData),
  }),
);

export type RegisterGameServerInput = typeof RegisterGameServerInput.Type;

export const ResumeGameServerGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    ResumeActions: Schema_Array(GameServerGroupAction).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }),
);

export type ResumeGameServerGroupInput = typeof ResumeGameServerGroupInput.Type;

export const SuspendGameServerGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GameServerGroupName: GameServerGroupNameOrArn,
      SuspendActions: Schema_Array(GameServerGroupAction).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }),
);

export type SuspendGameServerGroupInput =
  typeof SuspendGameServerGroupInput.Type;

export const StartFleetActionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    Actions: Schema_Array(FleetAction).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    Location: Schema_optionalKey(LocationStringModel),
  }),
);

export type StartFleetActionsInput = typeof StartFleetActionsInput.Type;

export const StopFleetActionsInput = StartFleetActionsInput;

export type StopFleetActionsInput = typeof StopFleetActionsInput.Type;

export const TerminateGameSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSessionId: ArnStringModel,
    TerminationMode: TerminationMode,
  }),
);

export type TerminateGameSessionInput = typeof TerminateGameSessionInput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateGameServerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    GameServerId: GameServerId,
    GameServerData: Schema_optionalKey(GameServerData),
    UtilizationStatus: Schema_optionalKey(GameServerUtilizationStatus),
    HealthCheck: Schema_optionalKey(GameServerHealthCheck),
  }),
);

export type UpdateGameServerInput = typeof UpdateGameServerInput.Type;

export const ClaimFilterOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceStatuses: Schema_optionalKey(Schema_Array(FilterInstanceStatus)),
  }).annotate({ identifier: "ClaimFilterOption" }),
);

export type ClaimFilterOption = typeof ClaimFilterOption.Type;

export const GameServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: Schema_optionalKey(GameServerGroupName),
    GameServerGroupArn: Schema_optionalKey(GameServerGroupArn),
    GameServerId: Schema_optionalKey(GameServerId),
    InstanceId: Schema_optionalKey(GameServerInstanceId),
    ConnectionInfo: Schema_optionalKey(GameServerConnectionInfo),
    GameServerData: Schema_optionalKey(GameServerData),
    ClaimStatus: Schema_optionalKey(GameServerClaimStatus),
    UtilizationStatus: Schema_optionalKey(GameServerUtilizationStatus),
    RegistrationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastClaimTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastHealthCheckTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "GameServer" }),
);

export type GameServer = typeof GameServer.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Build = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BuildId: Schema_optionalKey(BuildId),
    BuildArn: Schema_optionalKey(BuildArn),
    Name: Schema_optionalKey(Schema_String),
    Version: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(BuildStatus),
    SizeOnDisk: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    OperatingSystem: Schema_optionalKey(OperatingSystem),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ServerSdkVersion: Schema_optionalKey(ServerSdkVersion),
  }).annotate({ identifier: "Build" }),
);

export type Build = typeof Build.Type;

export const IpPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromPort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    ToPort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    IpRange: IpRange,
    Protocol: IpProtocol,
  }).annotate({ identifier: "IpPermission" }),
);

export type IpPermission = typeof IpPermission.Type;

export const ContainerPortMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    ConnectionPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    Protocol: Schema_optionalKey(IpProtocol),
  }).annotate({ identifier: "ContainerPortMapping" }),
);

export type ContainerPortMapping = typeof ContainerPortMapping.Type;

export const ContainerPortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromPort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    ToPort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    Protocol: IpProtocol,
  }).annotate({ identifier: "ContainerPortRange" }),
);

export type ContainerPortRange = typeof ContainerPortRange.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogDestination: Schema_optionalKey(LogDestination),
    S3BucketName: Schema_optionalKey(NonEmptyString),
    LogGroupArn: Schema_optionalKey(LogGroupArnStringModel),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const ContainerIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: Schema_optionalKey(NonZeroAnd128MaxAsciiString),
    ContainerRuntimeId: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "ContainerIdentifier" }),
);

export type ContainerIdentifier = typeof ContainerIdentifier.Type;

export const ContainerAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: Schema_optionalKey(NonZeroAnd128MaxAsciiString),
    ContainerRuntimeId: Schema_optionalKey(NonEmptyString),
  }).annotate({ identifier: "ContainerAttribute" }),
);

export type ContainerAttribute = typeof ContainerAttribute.Type;

export const CertificateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateType: CertificateType,
  }).annotate({ identifier: "CertificateConfiguration" }),
);

export type CertificateConfiguration = typeof CertificateConfiguration.Type;

export const AnywhereConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cost: NonNegativeLimitedLengthDouble,
  }).annotate({ identifier: "AnywhereConfiguration" }),
);

export type AnywhereConfiguration = typeof AnywhereConfiguration.Type;

export const PlayerGatewayConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerIpProtocolSupported: Schema_optionalKey(
      GameServerIpProtocolSupported,
    ),
  }).annotate({ identifier: "PlayerGatewayConfiguration" }),
);

export type PlayerGatewayConfiguration = typeof PlayerGatewayConfiguration.Type;

export const LocationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: Schema_optionalKey(LocationStringModel),
    Status: Schema_optionalKey(FleetStatus),
    PlayerGatewayStatus: Schema_optionalKey(PlayerGatewayStatus),
  }).annotate({ identifier: "LocationState" }),
);

export type LocationState = typeof LocationState.Type;

export const LaunchTemplateSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LaunchTemplateId: Schema_optionalKey(LaunchTemplateId),
      LaunchTemplateName: Schema_optionalKey(LaunchTemplateName),
      Version: Schema_optionalKey(LaunchTemplateVersion),
    }).annotate({ identifier: "LaunchTemplateSpecification" }),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const InstanceDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: GameServerGroupInstanceType,
    WeightedCapacity: Schema_optionalKey(WeightedCapacity),
  }).annotate({ identifier: "InstanceDefinition" }),
);

export type InstanceDefinition = typeof InstanceDefinition.Type;

export const GameServerGroupAutoScalingPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EstimatedInstanceWarmup: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      TargetTrackingConfiguration: TargetTrackingConfiguration,
    }).annotate({ identifier: "GameServerGroupAutoScalingPolicy" }),
  );

export type GameServerGroupAutoScalingPolicy =
  typeof GameServerGroupAutoScalingPolicy.Type;

export const GameProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: GamePropertyKey,
    Value: GamePropertyValue,
  }).annotate({ identifier: "GameProperty" }),
);

export type GameProperty = typeof GameProperty.Type;

export const PriorityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PriorityOrder: Schema_optionalKey(
      Schema_Array(PriorityType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    LocationOrder: Schema_optionalKey(
      Schema_Array(LocationStringModel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "PriorityConfiguration" }),
);

export type PriorityConfiguration = typeof PriorityConfiguration.Type;

export const MatchmakingRuleSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleSetName: Schema_optionalKey(MatchmakingIdStringModel),
    RuleSetArn: Schema_optionalKey(MatchmakingRuleSetArn),
    RuleSetBody: RuleSetBody,
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MatchmakingRuleSet" }),
);

export type MatchmakingRuleSet = typeof MatchmakingRuleSet.Type;

export const PlayerSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlayerSessionId: Schema_optionalKey(PlayerSessionId),
    PlayerId: Schema_optionalKey(PlayerId),
    GameSessionId: Schema_optionalKey(NonZeroAndMaxString),
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TerminationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(PlayerSessionStatus),
    IpAddress: Schema_optionalKey(IpAddress),
    DnsName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    PlayerData: Schema_optionalKey(PlayerData),
  }).annotate({ identifier: "PlayerSession" }),
);

export type PlayerSession = typeof PlayerSession.Type;

export const LocationalDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeploymentStatus: Schema_optionalKey(DeploymentStatus),
  }).annotate({ identifier: "LocationalDeployment" }),
);

export type LocationalDeployment = typeof LocationalDeployment.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventId: Schema_optionalKey(NonZeroAndMaxString),
    ResourceId: Schema_optionalKey(NonZeroAndMaxString),
    EventCode: Schema_optionalKey(EventCode),
    Message: Schema_optionalKey(NonEmptyString),
    EventTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PreSignedLogUrl: Schema_optionalKey(NonZeroAndMaxString),
    Count: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(101).annotate({
          expected: "a value less than or equal to 101",
        }),
      ),
    ),
  }).annotate({ identifier: "Event", format: "password" }),
);

export type Event = typeof Event.Type;

export const GameServerInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: Schema_optionalKey(GameServerGroupName),
    GameServerGroupArn: Schema_optionalKey(GameServerGroupArn),
    InstanceId: Schema_optionalKey(GameServerInstanceId),
    InstanceStatus: Schema_optionalKey(GameServerInstanceStatus),
  }).annotate({ identifier: "GameServerInstance" }),
);

export type GameServerInstance = typeof GameServerInstance.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    InstanceId: Schema_optionalKey(InstanceId),
    IpAddress: Schema_optionalKey(IpAddress),
    DnsName: Schema_optionalKey(Schema_String),
    OperatingSystem: Schema_optionalKey(OperatingSystem),
    Type: Schema_optionalKey(EC2InstanceType),
    Status: Schema_optionalKey(InstanceStatus),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Location: Schema_optionalKey(LocationStringModel),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const PriorityConfigurationOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PlacementFallbackStrategy: Schema_optionalKey(PlacementFallbackStrategy),
      LocationOrder: Schema_Array(LocationStringModel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }).annotate({ identifier: "PriorityConfigurationOverride" }),
);

export type PriorityConfigurationOverride =
  typeof PriorityConfigurationOverride.Type;

export const DeploymentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProtectionStrategy: Schema_optionalKey(DeploymentProtectionStrategy),
    MinimumHealthyPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        Schema_isLessThanOrEqualTo(75).annotate({
          expected: "a value less than or equal to 75",
        }),
      ),
    ),
    ImpairmentStrategy: Schema_optionalKey(DeploymentImpairmentStrategy),
  }).annotate({ identifier: "DeploymentConfiguration" }),
);

export type DeploymentConfiguration = typeof DeploymentConfiguration.Type;

export const ManagedCapacityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ZeroCapacityStrategy: Schema_optionalKey(ZeroCapacityStrategy),
      ScaleInAfterInactivityMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    }).annotate({ identifier: "ManagedCapacityConfiguration" }),
);

export type ManagedCapacityConfiguration =
  typeof ManagedCapacityConfiguration.Type;

export const ContainerFleetLocationAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Location: Schema_optionalKey(LocationStringModel),
      Status: Schema_optionalKey(ContainerFleetLocationStatus),
      PlayerGatewayStatus: Schema_optionalKey(PlayerGatewayStatus),
    }).annotate({ identifier: "ContainerFleetLocationAttributes" }),
  );

export type ContainerFleetLocationAttributes =
  typeof ContainerFleetLocationAttributes.Type;

export const ContainerDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: NonZeroAnd128MaxAsciiString,
    Condition: ContainerDependencyCondition,
  }).annotate({ identifier: "ContainerDependency" }),
);

export type ContainerDependency = typeof ContainerDependency.Type;

export const ContainerMountPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstancePath: InstancePathString,
    ContainerPath: Schema_optionalKey(ContainerPathString),
    AccessLevel: Schema_optionalKey(ContainerMountPointAccessLevel),
  }).annotate({ identifier: "ContainerMountPoint" }),
);

export type ContainerMountPoint = typeof ContainerMountPoint.Type;

export const ContainerEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NonZeroAnd255MaxString,
    Value: NonZeroAnd255MaxString,
  }).annotate({ identifier: "ContainerEnvironment" }),
);

export type ContainerEnvironment = typeof ContainerEnvironment.Type;

export const ContainerHealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Command: Schema_Array(NonZeroAnd255MaxString).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
    Interval: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    Retries: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    StartPeriod: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    Timeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        Schema_isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
  }).annotate({ identifier: "ContainerHealthCheck" }),
);

export type ContainerHealthCheck = typeof ContainerHealthCheck.Type;

export const LinuxCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Include: Schema_optionalKey(
      Schema_Array(LinuxCapability).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(37),
      ),
    ),
  }).annotate({ identifier: "LinuxCapabilities" }),
);

export type LinuxCapabilities = typeof LinuxCapabilities.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S: Schema_optionalKey(PlayerAttributeString),
    N: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SL: Schema_optionalKey(Schema_Array(PlayerAttributeString)),
    SDM: Schema_optionalKey(PlayerAttributeStringDoubleMap),
  }).annotate({ identifier: "AttributeValue" }),
);

export type AttributeValue = typeof AttributeValue.Type;

export const UpdateScriptInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScriptId: ScriptIdOrArn,
    Name: Schema_optionalKey(NonZeroAndMaxString),
    Version: Schema_optionalKey(NonZeroAndMaxString),
    StorageLocation: Schema_optionalKey(S3Location),
    ZipFile: Schema_optionalKey(ZipBlob),
  }),
);

export type UpdateScriptInput = typeof UpdateScriptInput.Type;

export const Script = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScriptId: Schema_optionalKey(ScriptId),
    ScriptArn: Schema_optionalKey(ScriptArn),
    Name: Schema_optionalKey(NonZeroAndMaxString),
    Version: Schema_optionalKey(NonZeroAndMaxString),
    SizeOnDisk: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StorageLocation: Schema_optionalKey(S3Location),
    NodeJsVersion: Schema_optionalKey(NodeJsVersion),
  }).annotate({ identifier: "Script" }),
);

export type Script = typeof Script.Type;

export const RequestUploadCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UploadCredentials: Schema_optionalKey(AwsCredentials),
      StorageLocation: Schema_optionalKey(S3Location),
    }),
);

export type RequestUploadCredentialsOutput =
  typeof RequestUploadCredentialsOutput.Type;

export const InstanceAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    InstanceId: Schema_optionalKey(InstanceId),
    IpAddress: Schema_optionalKey(IpAddress),
    OperatingSystem: Schema_optionalKey(OperatingSystem),
    Credentials: Schema_optionalKey(InstanceCredentials),
  }).annotate({ identifier: "InstanceAccess" }),
);

export type InstanceAccess = typeof InstanceAccess.Type;

export const CreateVpcPeeringAuthorizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcPeeringAuthorization: Schema_optionalKey(VpcPeeringAuthorization),
    }),
  );

export type CreateVpcPeeringAuthorizationOutput =
  typeof CreateVpcPeeringAuthorizationOutput.Type;

export const DescribeVpcPeeringAuthorizationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcPeeringAuthorizations: Schema_optionalKey(
        Schema_Array(VpcPeeringAuthorization),
      ),
    }),
  );

export type DescribeVpcPeeringAuthorizationsOutput =
  typeof DescribeVpcPeeringAuthorizationsOutput.Type;

export const VpcPeeringConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    IpV4CidrBlock: Schema_optionalKey(NonZeroAndMaxString),
    VpcPeeringConnectionId: Schema_optionalKey(NonZeroAndMaxString),
    Status: Schema_optionalKey(VpcPeeringConnectionStatus),
    PeerVpcId: Schema_optionalKey(NonZeroAndMaxString),
    GameLiftVpcId: Schema_optionalKey(NonZeroAndMaxString),
  }).annotate({ identifier: "VpcPeeringConnection" }),
);

export type VpcPeeringConnection = typeof VpcPeeringConnection.Type;

export const PingBeacon = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UDPEndpoint: Schema_optionalKey(UDPEndpoint),
  }).annotate({ identifier: "PingBeacon" }),
);

export type PingBeacon = typeof PingBeacon.Type;

export const RuntimeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerProcesses: Schema_optionalKey(
      Schema_Array(ServerProcess).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
    MaxConcurrentGameSessionActivations: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    GameSessionActivationTimeoutSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(600).annotate({
          expected: "a value less than or equal to 600",
        }),
      ),
    ),
  }).annotate({ identifier: "RuntimeConfiguration" }),
);

export type RuntimeConfiguration = typeof RuntimeConfiguration.Type;

export const CreateFleetLocationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    Locations: Schema_Array(LocationConfiguration).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type CreateFleetLocationsInput = typeof CreateFleetLocationsInput.Type;

export const DescribeEC2InstanceLimitsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EC2InstanceLimits: Schema_optionalKey(Schema_Array(EC2InstanceLimit)),
    }),
);

export type DescribeEC2InstanceLimitsOutput =
  typeof DescribeEC2InstanceLimitsOutput.Type;

export const CreatePlayerSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSessionId: ArnStringModel,
    PlayerIds: Schema_Array(PlayerId)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(1), Schema_isMaxLength(25)),
    PlayerDataMap: Schema_optionalKey(PlayerDataMap),
  }),
);

export type CreatePlayerSessionsInput = typeof CreatePlayerSessionsInput.Type;

export const DescribeFleetLocationUtilizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetUtilization: Schema_optionalKey(FleetUtilization),
    }),
  );

export type DescribeFleetLocationUtilizationOutput =
  typeof DescribeFleetLocationUtilizationOutput.Type;

export const DescribeFleetUtilizationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetUtilization: Schema_optionalKey(Schema_Array(FleetUtilization)),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeFleetUtilizationOutput =
  typeof DescribeFleetUtilizationOutput.Type;

export const GameSessionConnectionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSessionArn: Schema_optionalKey(ArnStringModel),
    IpAddress: Schema_optionalKey(IpAddress),
    DnsName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MatchedPlayerSessions: Schema_optionalKey(
      Schema_Array(MatchedPlayerSession),
    ),
    PlayerGatewayStatus: Schema_optionalKey(PlayerGatewayStatus),
  }).annotate({ identifier: "GameSessionConnectionInfo" }),
);

export type GameSessionConnectionInfo = typeof GameSessionConnectionInfo.Type;

export const UpdateAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AliasId: AliasIdOrArn,
    Name: Schema_optionalKey(NonBlankAndLengthConstraintString),
    Description: Schema_optionalKey(NonZeroAndMaxString),
    RoutingStrategy: Schema_optionalKey(RoutingStrategy),
  }),
);

export type UpdateAliasInput = typeof UpdateAliasInput.Type;

export const Alias = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AliasId: Schema_optionalKey(AliasId),
    Name: Schema_optionalKey(NonBlankAndLengthConstraintString),
    AliasArn: Schema_optionalKey(AliasArn),
    Description: Schema_optionalKey(Schema_String),
    RoutingStrategy: Schema_optionalKey(RoutingStrategy),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Alias" }),
);

export type Alias = typeof Alias.Type;

export const DescribeScalingPoliciesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScalingPolicies: Schema_optionalKey(Schema_Array(ScalingPolicy)),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeScalingPoliciesOutput =
  typeof DescribeScalingPoliciesOutput.Type;

export const PlayerConnectionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlayerId: Schema_optionalKey(PlayerId),
    Endpoints: Schema_optionalKey(Schema_Array(PlayerConnectionEndpoint)),
    PlayerGatewayToken: Schema_optionalKey(MaxString),
    Expiration: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PlayerConnectionDetail" }),
);

export type PlayerConnectionDetail = typeof PlayerConnectionDetail.Type;

export const ClaimGameServerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    GameServerId: Schema_optionalKey(GameServerId),
    GameServerData: Schema_optionalKey(GameServerData),
    FilterOption: Schema_optionalKey(ClaimFilterOption),
  }),
);

export type ClaimGameServerInput = typeof ClaimGameServerInput.Type;

export const ClaimGameServerOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServer: Schema_optionalKey(GameServer),
  }),
);

export type ClaimGameServerOutput = typeof ClaimGameServerOutput.Type;

export const DescribeGameServerOutput = ClaimGameServerOutput;

export type DescribeGameServerOutput = typeof DescribeGameServerOutput.Type;

export const ListGameServersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServers: Schema_optionalKey(Schema_Array(GameServer)),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListGameServersOutput = typeof ListGameServersOutput.Type;

export const RegisterGameServerOutput = ClaimGameServerOutput;

export type RegisterGameServerOutput = typeof RegisterGameServerOutput.Type;

export const UpdateGameServerOutput = ClaimGameServerOutput;

export type UpdateGameServerOutput = typeof UpdateGameServerOutput.Type;

export const CreateAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NonBlankAndLengthConstraintString,
    Description: Schema_optionalKey(NonZeroAndMaxString),
    RoutingStrategy: RoutingStrategy,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateAliasInput = typeof CreateAliasInput.Type;

export const CreateBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(NonZeroAndMaxString),
    Version: Schema_optionalKey(NonZeroAndMaxString),
    StorageLocation: Schema_optionalKey(S3Location),
    OperatingSystem: Schema_optionalKey(OperatingSystem),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    ServerSdkVersion: Schema_optionalKey(ServerSdkVersion),
  }),
);

export type CreateBuildInput = typeof CreateBuildInput.Type;

export const CreateLocationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocationName: CustomInputLocationStringModel,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateLocationInput = typeof CreateLocationInput.Type;

export const CreateMatchmakingRuleSetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: MatchmakingIdStringModel,
      RuleSetBody: RuleSetBody,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateMatchmakingRuleSetInput =
  typeof CreateMatchmakingRuleSetInput.Type;

export const CreateScriptInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(NonZeroAndMaxString),
    Version: Schema_optionalKey(NonZeroAndMaxString),
    StorageLocation: Schema_optionalKey(S3Location),
    ZipFile: Schema_optionalKey(ZipBlob),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    NodeJsVersion: Schema_optionalKey(NodeJsVersion),
  }),
);

export type CreateScriptInput = typeof CreateScriptInput.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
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
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateBuildOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Build: Schema_optionalKey(Build),
    UploadCredentials: Schema_optionalKey(AwsCredentials),
    StorageLocation: Schema_optionalKey(S3Location),
  }),
);

export type CreateBuildOutput = typeof CreateBuildOutput.Type;

export const DescribeBuildOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Build: Schema_optionalKey(Build),
  }),
);

export type DescribeBuildOutput = typeof DescribeBuildOutput.Type;

export const ListBuildsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Builds: Schema_optionalKey(Schema_Array(Build)),
    NextToken: Schema_optionalKey(NonEmptyString),
  }),
);

export type ListBuildsOutput = typeof ListBuildsOutput.Type;

export const UpdateBuildOutput = DescribeBuildOutput;

export type UpdateBuildOutput = typeof UpdateBuildOutput.Type;

export const DescribeFleetPortSettingsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetId: Schema_optionalKey(FleetId),
      FleetArn: Schema_optionalKey(FleetArn),
      InboundPermissions: Schema_optionalKey(
        Schema_Array(IpPermission).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
      UpdateStatus: Schema_optionalKey(LocationUpdateStatus),
      Location: Schema_optionalKey(LocationStringModel),
    }),
);

export type DescribeFleetPortSettingsOutput =
  typeof DescribeFleetPortSettingsOutput.Type;

export const UpdateFleetPortSettingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetId: FleetIdOrArn,
      InboundPermissionAuthorizations: Schema_optionalKey(
        Schema_Array(IpPermission).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
      InboundPermissionRevocations: Schema_optionalKey(
        Schema_Array(IpPermission).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    }),
);

export type UpdateFleetPortSettingsInput =
  typeof UpdateFleetPortSettingsInput.Type;

export const ContainerGroupPortMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: Schema_optionalKey(NonZeroAnd128MaxAsciiString),
    ContainerRuntimeId: Schema_optionalKey(NonEmptyString),
    ContainerPortMappings: Schema_optionalKey(
      Schema_Array(ContainerPortMapping),
    ),
  }).annotate({ identifier: "ContainerGroupPortMapping" }),
);

export type ContainerGroupPortMapping = typeof ContainerGroupPortMapping.Type;

export const ContainerPortConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerPortRanges: Schema_Array(ContainerPortRange).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "ContainerPortConfiguration" }),
);

export type ContainerPortConfiguration = typeof ContainerPortConfiguration.Type;

export const CreateContainerFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetRoleArn: IamRoleArn,
    Description: Schema_optionalKey(NonZeroAndMaxString),
    GameServerContainerGroupDefinitionName: Schema_optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    PerInstanceContainerGroupDefinitionName: Schema_optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    InstanceConnectionPortRange: Schema_optionalKey(ConnectionPortRange),
    InstanceInboundPermissions: Schema_optionalKey(
      Schema_Array(IpPermission).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    GameServerContainerGroupsPerInstance: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    InstanceType: Schema_optionalKey(NonZeroAndMaxString),
    BillingType: Schema_optionalKey(ContainerFleetBillingType),
    Locations: Schema_optionalKey(
      Schema_Array(LocationConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    MetricGroups: Schema_optionalKey(
      Schema_Array(MetricGroup).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    NewGameSessionProtectionPolicy: Schema_optionalKey(ProtectionPolicy),
    GameSessionCreationLimitPolicy: Schema_optionalKey(
      GameSessionCreationLimitPolicy,
    ),
    LogConfiguration: Schema_optionalKey(LogConfiguration),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    PlayerGatewayMode: Schema_optionalKey(PlayerGatewayMode),
  }),
);

export type CreateContainerFleetInput = typeof CreateContainerFleetInput.Type;

export const GetComputeAccessOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetIdOrArn),
    FleetArn: Schema_optionalKey(FleetArn),
    ComputeName: Schema_optionalKey(ComputeNameOrArn),
    ComputeArn: Schema_optionalKey(ComputeArn),
    Credentials: Schema_optionalKey(AwsCredentials),
    Target: Schema_optionalKey(SessionTarget),
    ContainerIdentifiers: Schema_optionalKey(
      Schema_Array(ContainerIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
  }),
);

export type GetComputeAccessOutput = typeof GetComputeAccessOutput.Type;

export const Compute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    ComputeName: Schema_optionalKey(ComputeName),
    ComputeArn: Schema_optionalKey(ComputeArn),
    IpAddress: Schema_optionalKey(IpAddress),
    DnsName: Schema_optionalKey(Schema_String),
    ComputeStatus: Schema_optionalKey(ComputeStatus),
    Location: Schema_optionalKey(LocationStringModel),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OperatingSystem: Schema_optionalKey(OperatingSystem),
    Type: Schema_optionalKey(EC2InstanceType),
    GameLiftServiceSdkEndpoint: Schema_optionalKey(
      GameLiftServiceSdkEndpointOutput,
    ),
    GameLiftAgentEndpoint: Schema_optionalKey(GameLiftAgentEndpointOutput),
    InstanceId: Schema_optionalKey(InstanceId),
    ContainerAttributes: Schema_optionalKey(
      Schema_Array(ContainerAttribute).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    GameServerContainerGroupDefinitionArn: Schema_optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
  }).annotate({ identifier: "Compute" }),
);

export type Compute = typeof Compute.Type;

export const UpdateFleetAttributesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    Name: Schema_optionalKey(NonZeroAndMaxString),
    Description: Schema_optionalKey(NonZeroAndMaxString),
    NewGameSessionProtectionPolicy: Schema_optionalKey(ProtectionPolicy),
    ResourceCreationLimitPolicy: Schema_optionalKey(
      ResourceCreationLimitPolicy,
    ),
    MetricGroups: Schema_optionalKey(
      Schema_Array(MetricGroup).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    AnywhereConfiguration: Schema_optionalKey(AnywhereConfiguration),
  }),
);

export type UpdateFleetAttributesInput = typeof UpdateFleetAttributesInput.Type;

export const FleetAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    FleetType: Schema_optionalKey(FleetType),
    InstanceType: Schema_optionalKey(EC2InstanceType),
    Description: Schema_optionalKey(NonZeroAndMaxString),
    Name: Schema_optionalKey(NonZeroAndMaxString),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TerminationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(FleetStatus),
    BuildId: Schema_optionalKey(BuildId),
    BuildArn: Schema_optionalKey(BuildArn),
    ScriptId: Schema_optionalKey(ScriptId),
    ScriptArn: Schema_optionalKey(ScriptArn),
    ServerLaunchPath: Schema_optionalKey(LaunchPathStringModel),
    ServerLaunchParameters: Schema_optionalKey(LaunchParametersStringModel),
    LogPaths: Schema_optionalKey(Schema_Array(NonZeroAndMaxString)),
    NewGameSessionProtectionPolicy: Schema_optionalKey(ProtectionPolicy),
    OperatingSystem: Schema_optionalKey(OperatingSystem),
    ResourceCreationLimitPolicy: Schema_optionalKey(
      ResourceCreationLimitPolicy,
    ),
    MetricGroups: Schema_optionalKey(
      Schema_Array(MetricGroup).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    StoppedActions: Schema_optionalKey(
      Schema_Array(FleetAction).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    InstanceRoleArn: Schema_optionalKey(NonEmptyString),
    CertificateConfiguration: Schema_optionalKey(CertificateConfiguration),
    ComputeType: Schema_optionalKey(ComputeType),
    AnywhereConfiguration: Schema_optionalKey(AnywhereConfiguration),
    InstanceRoleCredentialsProvider: Schema_optionalKey(
      InstanceRoleCredentialsProvider,
    ),
    PlayerGatewayMode: Schema_optionalKey(PlayerGatewayMode),
    PlayerGatewayConfiguration: Schema_optionalKey(PlayerGatewayConfiguration),
  }).annotate({ identifier: "FleetAttributes" }),
);

export type FleetAttributes = typeof FleetAttributes.Type;

export const CreateFleetLocationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetIdOrArn),
    FleetArn: Schema_optionalKey(FleetArn),
    LocationStates: Schema_optionalKey(Schema_Array(LocationState)),
  }),
);

export type CreateFleetLocationsOutput = typeof CreateFleetLocationsOutput.Type;

export const DeleteFleetLocationsOutput = CreateFleetLocationsOutput;

export type DeleteFleetLocationsOutput = typeof DeleteFleetLocationsOutput.Type;

export const LocationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocationState: Schema_optionalKey(LocationState),
    StoppedActions: Schema_optionalKey(
      Schema_Array(FleetAction).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    UpdateStatus: Schema_optionalKey(LocationUpdateStatus),
  }).annotate({ identifier: "LocationAttributes" }),
);

export type LocationAttributes = typeof LocationAttributes.Type;

export const UpdateGameServerGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    RoleArn: Schema_optionalKey(IamRoleArn),
    InstanceDefinitions: Schema_optionalKey(
      Schema_Array(InstanceDefinition).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(20),
      ),
    ),
    GameServerProtectionPolicy: Schema_optionalKey(GameServerProtectionPolicy),
    BalancingStrategy: Schema_optionalKey(BalancingStrategy),
  }),
);

export type UpdateGameServerGroupInput = typeof UpdateGameServerGroupInput.Type;

export const GameServerGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: Schema_optionalKey(GameServerGroupName),
    GameServerGroupArn: Schema_optionalKey(GameServerGroupArn),
    RoleArn: Schema_optionalKey(IamRoleArn),
    InstanceDefinitions: Schema_optionalKey(
      Schema_Array(InstanceDefinition).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(20),
      ),
    ),
    BalancingStrategy: Schema_optionalKey(BalancingStrategy),
    GameServerProtectionPolicy: Schema_optionalKey(GameServerProtectionPolicy),
    AutoScalingGroupArn: Schema_optionalKey(AutoScalingGroupArn),
    Status: Schema_optionalKey(GameServerGroupStatus),
    StatusReason: Schema_optionalKey(NonZeroAndMaxString),
    SuspendedActions: Schema_optionalKey(
      Schema_Array(GameServerGroupAction).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "GameServerGroup" }),
);

export type GameServerGroup = typeof GameServerGroup.Type;

export const CreateGameServerGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroupName: GameServerGroupName,
    RoleArn: IamRoleArn,
    MinSize: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    MaxSize: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    LaunchTemplate: LaunchTemplateSpecification,
    InstanceDefinitions: Schema_Array(InstanceDefinition).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(20),
    ),
    AutoScalingPolicy: Schema_optionalKey(GameServerGroupAutoScalingPolicy),
    BalancingStrategy: Schema_optionalKey(BalancingStrategy),
    GameServerProtectionPolicy: Schema_optionalKey(GameServerProtectionPolicy),
    VpcSubnets: Schema_optionalKey(
      Schema_Array(VpcSubnet).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateGameServerGroupInput = typeof CreateGameServerGroupInput.Type;

export const CreateGameSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetIdOrArn),
    AliasId: Schema_optionalKey(AliasIdOrArn),
    MaximumPlayerSessionCount: Schema_Number.annotate({
      format: "int32",
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Name: Schema_optionalKey(NonZeroAndMaxString),
    GameProperties: Schema_optionalKey(
      Schema_Array(GameProperty).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(16),
      ),
    ),
    CreatorId: Schema_optionalKey(NonZeroAndMaxString),
    GameSessionId: Schema_optionalKey(IdStringModel),
    IdempotencyToken: Schema_optionalKey(IdStringModel),
    GameSessionData: Schema_optionalKey(LargeGameSessionData),
    Location: Schema_optionalKey(LocationStringModel),
  }),
);

export type CreateGameSessionInput = typeof CreateGameSessionInput.Type;

export const CreateMatchmakingConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: MatchmakingIdStringModel,
      Description: Schema_optionalKey(NonZeroAndMaxString),
      GameSessionQueueArns: Schema_optionalKey(Schema_Array(ArnStringModel)),
      RequestTimeoutSeconds: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
      AcceptanceTimeoutSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      AcceptanceRequired: Schema_Boolean,
      RuleSetName: MatchmakingRuleSetName,
      NotificationTarget: Schema_optionalKey(SnsArnStringModel),
      AdditionalPlayerCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      CustomEventData: Schema_optionalKey(CustomEventData),
      GameProperties: Schema_optionalKey(
        Schema_Array(GameProperty).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(16),
        ),
      ),
      GameSessionData: Schema_optionalKey(GameSessionData),
      BackfillMode: Schema_optionalKey(BackfillMode),
      FlexMatchMode: Schema_optionalKey(FlexMatchMode),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreateMatchmakingConfigurationInput =
  typeof CreateMatchmakingConfigurationInput.Type;

export const UpdateGameSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSessionId: ArnStringModel,
    MaximumPlayerSessionCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Name: Schema_optionalKey(NonZeroAndMaxString),
    PlayerSessionCreationPolicy: Schema_optionalKey(
      PlayerSessionCreationPolicy,
    ),
    ProtectionPolicy: Schema_optionalKey(ProtectionPolicy),
    GameProperties: Schema_optionalKey(
      Schema_Array(GameProperty).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(16),
      ),
    ),
  }),
);

export type UpdateGameSessionInput = typeof UpdateGameSessionInput.Type;

export const UpdateMatchmakingConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: MatchmakingConfigurationName,
      Description: Schema_optionalKey(NonZeroAndMaxString),
      GameSessionQueueArns: Schema_optionalKey(Schema_Array(ArnStringModel)),
      RequestTimeoutSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      AcceptanceTimeoutSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      AcceptanceRequired: Schema_optionalKey(Schema_Boolean),
      RuleSetName: Schema_optionalKey(MatchmakingRuleSetName),
      NotificationTarget: Schema_optionalKey(SnsArnStringModel),
      AdditionalPlayerCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      CustomEventData: Schema_optionalKey(CustomEventData),
      GameProperties: Schema_optionalKey(
        Schema_Array(GameProperty).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(16),
        ),
      ),
      GameSessionData: Schema_optionalKey(GameSessionData),
      BackfillMode: Schema_optionalKey(BackfillMode),
      FlexMatchMode: Schema_optionalKey(FlexMatchMode),
    }),
  );

export type UpdateMatchmakingConfigurationInput =
  typeof UpdateMatchmakingConfigurationInput.Type;

export const GameSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSessionId: Schema_optionalKey(NonZeroAndMaxString),
    Name: Schema_optionalKey(NonZeroAndMaxString),
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TerminationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CurrentPlayerSessionCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaximumPlayerSessionCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Status: Schema_optionalKey(GameSessionStatus),
    StatusReason: Schema_optionalKey(GameSessionStatusReason),
    GameProperties: Schema_optionalKey(
      Schema_Array(GameProperty).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(16),
      ),
    ),
    IpAddress: Schema_optionalKey(IpAddress),
    DnsName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    PlayerSessionCreationPolicy: Schema_optionalKey(
      PlayerSessionCreationPolicy,
    ),
    CreatorId: Schema_optionalKey(NonZeroAndMaxString),
    GameSessionData: Schema_optionalKey(LargeGameSessionData),
    MatchmakerData: Schema_optionalKey(MatchmakerData),
    Location: Schema_optionalKey(LocationStringModel),
    ComputeName: Schema_optionalKey(ComputeName),
    PlayerGatewayStatus: Schema_optionalKey(PlayerGatewayStatus),
  }).annotate({ identifier: "GameSession" }),
);

export type GameSession = typeof GameSession.Type;

export const MatchmakingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(MatchmakingIdStringModel),
    ConfigurationArn: Schema_optionalKey(MatchmakingConfigurationArn),
    Description: Schema_optionalKey(NonZeroAndMaxString),
    GameSessionQueueArns: Schema_optionalKey(Schema_Array(ArnStringModel)),
    RequestTimeoutSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    AcceptanceTimeoutSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(600).annotate({
          expected: "a value less than or equal to 600",
        }),
      ),
    ),
    AcceptanceRequired: Schema_optionalKey(Schema_Boolean),
    RuleSetName: Schema_optionalKey(MatchmakingIdStringModel),
    RuleSetArn: Schema_optionalKey(MatchmakingRuleSetArn),
    NotificationTarget: Schema_optionalKey(SnsArnStringModel),
    AdditionalPlayerCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CustomEventData: Schema_optionalKey(CustomEventData),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    GameProperties: Schema_optionalKey(
      Schema_Array(GameProperty).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(16),
      ),
    ),
    GameSessionData: Schema_optionalKey(GameSessionData),
    BackfillMode: Schema_optionalKey(BackfillMode),
    FlexMatchMode: Schema_optionalKey(FlexMatchMode),
  }).annotate({ identifier: "MatchmakingConfiguration" }),
);

export type MatchmakingConfiguration = typeof MatchmakingConfiguration.Type;

export const CreateGameSessionQueueInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: GameSessionQueueName,
      TimeoutInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PlayerLatencyPolicies: Schema_optionalKey(
        Schema_Array(PlayerLatencyPolicy),
      ),
      Destinations: Schema_optionalKey(
        Schema_Array(GameSessionQueueDestination),
      ),
      FilterConfiguration: Schema_optionalKey(FilterConfiguration),
      PriorityConfiguration: Schema_optionalKey(PriorityConfiguration),
      CustomEventData: Schema_optionalKey(QueueCustomEventData),
      NotificationTarget: Schema_optionalKey(QueueSnsArnStringModel),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateGameSessionQueueInput =
  typeof CreateGameSessionQueueInput.Type;

export const UpdateGameSessionQueueInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: GameSessionQueueNameOrArn,
      TimeoutInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PlayerLatencyPolicies: Schema_optionalKey(
        Schema_Array(PlayerLatencyPolicy),
      ),
      Destinations: Schema_optionalKey(
        Schema_Array(GameSessionQueueDestination),
      ),
      FilterConfiguration: Schema_optionalKey(FilterConfiguration),
      PriorityConfiguration: Schema_optionalKey(PriorityConfiguration),
      CustomEventData: Schema_optionalKey(QueueCustomEventData),
      NotificationTarget: Schema_optionalKey(QueueSnsArnStringModel),
    }),
);

export type UpdateGameSessionQueueInput =
  typeof UpdateGameSessionQueueInput.Type;

export const GameSessionQueue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(GameSessionQueueName),
    GameSessionQueueArn: Schema_optionalKey(GameSessionQueueArn),
    TimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PlayerLatencyPolicies: Schema_optionalKey(
      Schema_Array(PlayerLatencyPolicy),
    ),
    Destinations: Schema_optionalKey(Schema_Array(GameSessionQueueDestination)),
    FilterConfiguration: Schema_optionalKey(FilterConfiguration),
    PriorityConfiguration: Schema_optionalKey(PriorityConfiguration),
    CustomEventData: Schema_optionalKey(QueueCustomEventData),
    NotificationTarget: Schema_optionalKey(QueueSnsArnStringModel),
  }).annotate({ identifier: "GameSessionQueue" }),
);

export type GameSessionQueue = typeof GameSessionQueue.Type;

export const CreateMatchmakingRuleSetOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RuleSet: MatchmakingRuleSet,
    }),
);

export type CreateMatchmakingRuleSetOutput =
  typeof CreateMatchmakingRuleSetOutput.Type;

export const DescribeMatchmakingRuleSetsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleSets: Schema_Array(MatchmakingRuleSet),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeMatchmakingRuleSetsOutput =
  typeof DescribeMatchmakingRuleSetsOutput.Type;

export const CreatePlayerSessionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlayerSession: Schema_optionalKey(PlayerSession),
  }),
);

export type CreatePlayerSessionOutput = typeof CreatePlayerSessionOutput.Type;

export const CreatePlayerSessionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlayerSessions: Schema_optionalKey(Schema_Array(PlayerSession)),
  }),
);

export type CreatePlayerSessionsOutput = typeof CreatePlayerSessionsOutput.Type;

export const DescribePlayerSessionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PlayerSessions: Schema_optionalKey(Schema_Array(PlayerSession)),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribePlayerSessionsOutput =
  typeof DescribePlayerSessionsOutput.Type;

export const LocationalDeployments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LocationalDeployment).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).annotate({
      identifier: "LocationalDeployments",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LocationalDeployments = typeof LocationalDeployments.Type;

export const DescribeFleetEventsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Events: Schema_optionalKey(Schema_Array(Event)),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type DescribeFleetEventsOutput = typeof DescribeFleetEventsOutput.Type;

export const DescribeGameServerInstancesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GameServerInstances: Schema_optionalKey(Schema_Array(GameServerInstance)),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeGameServerInstancesOutput =
  typeof DescribeGameServerInstancesOutput.Type;

export const DescribeInstancesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Instances: Schema_optionalKey(Schema_Array(Instance)),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type DescribeInstancesOutput = typeof DescribeInstancesOutput.Type;

export const StartGameSessionPlacementInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PlacementId: IdStringModel,
      GameSessionQueueName: GameSessionQueueNameOrArn,
      GameProperties: Schema_optionalKey(
        Schema_Array(GameProperty).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(16),
        ),
      ),
      MaximumPlayerSessionCount: Schema_Number.annotate({
        format: "int32",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      GameSessionName: Schema_optionalKey(NonZeroAndMaxString),
      PlayerLatencies: Schema_optionalKey(Schema_Array(PlayerLatency)),
      DesiredPlayerSessions: Schema_optionalKey(
        Schema_Array(DesiredPlayerSession),
      ),
      GameSessionData: Schema_optionalKey(LargeGameSessionData),
      PriorityConfigurationOverride: Schema_optionalKey(
        PriorityConfigurationOverride,
      ),
    }),
);

export type StartGameSessionPlacementInput =
  typeof StartGameSessionPlacementInput.Type;

export const GameSessionPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlacementId: Schema_optionalKey(IdStringModel),
    GameSessionQueueName: Schema_optionalKey(GameSessionQueueName),
    Status: Schema_optionalKey(GameSessionPlacementState),
    GameProperties: Schema_optionalKey(
      Schema_Array(GameProperty).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(16),
      ),
    ),
    MaximumPlayerSessionCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    GameSessionName: Schema_optionalKey(NonZeroAndMaxString),
    GameSessionId: Schema_optionalKey(NonZeroAndMaxString),
    GameSessionArn: Schema_optionalKey(NonZeroAndMaxString),
    GameSessionRegion: Schema_optionalKey(NonZeroAndMaxString),
    PlayerLatencies: Schema_optionalKey(Schema_Array(PlayerLatency)),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IpAddress: Schema_optionalKey(IpAddress),
    DnsName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    PlacedPlayerSessions: Schema_optionalKey(Schema_Array(PlacedPlayerSession)),
    GameSessionData: Schema_optionalKey(LargeGameSessionData),
    MatchmakerData: Schema_optionalKey(MatchmakerData),
    PriorityConfigurationOverride: Schema_optionalKey(
      PriorityConfigurationOverride,
    ),
    PlayerGatewayStatus: Schema_optionalKey(PlayerGatewayStatus),
  }).annotate({ identifier: "GameSessionPlacement" }),
);

export type GameSessionPlacement = typeof GameSessionPlacement.Type;

export const UpdateContainerFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    GameServerContainerGroupDefinitionName: Schema_optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    PerInstanceContainerGroupDefinitionName: Schema_optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    GameServerContainerGroupsPerInstance: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    InstanceConnectionPortRange: Schema_optionalKey(ConnectionPortRange),
    InstanceInboundPermissionAuthorizations: Schema_optionalKey(
      Schema_Array(IpPermission).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    InstanceInboundPermissionRevocations: Schema_optionalKey(
      Schema_Array(IpPermission).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    DeploymentConfiguration: Schema_optionalKey(DeploymentConfiguration),
    Description: Schema_optionalKey(NonZeroAndMaxString),
    MetricGroups: Schema_optionalKey(
      Schema_Array(MetricGroup).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    NewGameSessionProtectionPolicy: Schema_optionalKey(ProtectionPolicy),
    GameSessionCreationLimitPolicy: Schema_optionalKey(
      GameSessionCreationLimitPolicy,
    ),
    LogConfiguration: Schema_optionalKey(LogConfiguration),
    RemoveAttributes: Schema_optionalKey(
      Schema_Array(ContainerFleetRemoveAttribute).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }),
);

export type UpdateContainerFleetInput = typeof UpdateContainerFleetInput.Type;

export const FleetDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeploymentId: Schema_optionalKey(DeploymentId),
    FleetId: Schema_optionalKey(FleetId),
    GameServerBinaryArn: Schema_optionalKey(FleetBinaryArn),
    RollbackGameServerBinaryArn: Schema_optionalKey(FleetBinaryArn),
    PerInstanceBinaryArn: Schema_optionalKey(FleetBinaryArn),
    RollbackPerInstanceBinaryArn: Schema_optionalKey(FleetBinaryArn),
    DeploymentStatus: Schema_optionalKey(DeploymentStatus),
    DeploymentConfiguration: Schema_optionalKey(DeploymentConfiguration),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FleetDeployment" }),
);

export type FleetDeployment = typeof FleetDeployment.Type;

export const UpdateFleetCapacityInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: FleetIdOrArn,
    DesiredInstances: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MinSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaxSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Location: Schema_optionalKey(LocationStringModel),
    ManagedCapacityConfiguration: Schema_optionalKey(
      ManagedCapacityConfiguration,
    ),
  }),
);

export type UpdateFleetCapacityInput = typeof UpdateFleetCapacityInput.Type;

export const UpdateFleetCapacityOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    Location: Schema_optionalKey(LocationStringModel),
    ManagedCapacityConfiguration: Schema_optionalKey(
      ManagedCapacityConfiguration,
    ),
  }),
);

export type UpdateFleetCapacityOutput = typeof UpdateFleetCapacityOutput.Type;

export const FleetCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    InstanceType: Schema_optionalKey(EC2InstanceType),
    InstanceCounts: Schema_optionalKey(EC2InstanceCounts),
    Location: Schema_optionalKey(LocationStringModel),
    GameServerContainerGroupCounts: Schema_optionalKey(
      GameServerContainerGroupCounts,
    ),
    ManagedCapacityConfiguration: Schema_optionalKey(
      ManagedCapacityConfiguration,
    ),
  }).annotate({ identifier: "FleetCapacity" }),
);

export type FleetCapacity = typeof FleetCapacity.Type;

export const ContainerFleet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetId: Schema_optionalKey(FleetId),
    FleetArn: Schema_optionalKey(FleetArn),
    FleetRoleArn: Schema_optionalKey(IamRoleArn),
    GameServerContainerGroupDefinitionName: Schema_optionalKey(
      ContainerGroupDefinitionName,
    ),
    GameServerContainerGroupDefinitionArn: Schema_optionalKey(
      ContainerGroupDefinitionArn,
    ),
    PerInstanceContainerGroupDefinitionName: Schema_optionalKey(
      ContainerGroupDefinitionName,
    ),
    PerInstanceContainerGroupDefinitionArn: Schema_optionalKey(
      ContainerGroupDefinitionArn,
    ),
    InstanceConnectionPortRange: Schema_optionalKey(ConnectionPortRange),
    InstanceInboundPermissions: Schema_optionalKey(
      Schema_Array(IpPermission).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    GameServerContainerGroupsPerInstance: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    MaximumGameServerContainerGroupsPerInstance: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    InstanceType: Schema_optionalKey(NonZeroAndMaxString),
    BillingType: Schema_optionalKey(ContainerFleetBillingType),
    Description: Schema_optionalKey(NonZeroAndMaxString),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MetricGroups: Schema_optionalKey(
      Schema_Array(MetricGroup).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    NewGameSessionProtectionPolicy: Schema_optionalKey(ProtectionPolicy),
    GameSessionCreationLimitPolicy: Schema_optionalKey(
      GameSessionCreationLimitPolicy,
    ),
    Status: Schema_optionalKey(ContainerFleetStatus),
    DeploymentDetails: Schema_optionalKey(DeploymentDetails),
    LogConfiguration: Schema_optionalKey(LogConfiguration),
    LocationAttributes: Schema_optionalKey(
      Schema_Array(ContainerFleetLocationAttributes),
    ),
    PlayerGatewayMode: Schema_optionalKey(PlayerGatewayMode),
  }).annotate({ identifier: "ContainerFleet" }),
);

export type ContainerFleet = typeof ContainerFleet.Type;

export const PlayerAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ).annotate({
      identifier: "PlayerAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PlayerAttributeMap = typeof PlayerAttributeMap.Type;

export const CreateScriptOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Script: Schema_optionalKey(Script),
  }),
);

export type CreateScriptOutput = typeof CreateScriptOutput.Type;

export const DescribeScriptOutput = CreateScriptOutput;

export type DescribeScriptOutput = typeof DescribeScriptOutput.Type;

export const ListScriptsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Scripts: Schema_optionalKey(Schema_Array(Script)),
    NextToken: Schema_optionalKey(NonEmptyString),
  }),
);

export type ListScriptsOutput = typeof ListScriptsOutput.Type;

export const UpdateScriptOutput = CreateScriptOutput;

export type UpdateScriptOutput = typeof UpdateScriptOutput.Type;

export const GetInstanceAccessOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceAccess: Schema_optionalKey(InstanceAccess),
  }),
);

export type GetInstanceAccessOutput = typeof GetInstanceAccessOutput.Type;

export const DescribeVpcPeeringConnectionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcPeeringConnections: Schema_optionalKey(
        Schema_Array(VpcPeeringConnection),
      ),
    }),
  );

export type DescribeVpcPeeringConnectionsOutput =
  typeof DescribeVpcPeeringConnectionsOutput.Type;

export const LocationModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocationName: Schema_optionalKey(LocationStringModel),
    LocationArn: Schema_optionalKey(LocationArnModel),
    PingBeacon: Schema_optionalKey(PingBeacon),
  }).annotate({ identifier: "LocationModel" }),
);

export type LocationModel = typeof LocationModel.Type;

export const CreateFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NonZeroAndMaxString,
    Description: Schema_optionalKey(NonZeroAndMaxString),
    BuildId: Schema_optionalKey(BuildIdOrArn),
    ScriptId: Schema_optionalKey(ScriptIdOrArn),
    ServerLaunchPath: Schema_optionalKey(LaunchPathStringModel),
    ServerLaunchParameters: Schema_optionalKey(LaunchParametersStringModel),
    LogPaths: Schema_optionalKey(Schema_Array(NonZeroAndMaxString)),
    EC2InstanceType: Schema_optionalKey(EC2InstanceType),
    EC2InboundPermissions: Schema_optionalKey(
      Schema_Array(IpPermission).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    NewGameSessionProtectionPolicy: Schema_optionalKey(ProtectionPolicy),
    RuntimeConfiguration: Schema_optionalKey(RuntimeConfiguration),
    ResourceCreationLimitPolicy: Schema_optionalKey(
      ResourceCreationLimitPolicy,
    ),
    MetricGroups: Schema_optionalKey(
      Schema_Array(MetricGroup).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    PeerVpcAwsAccountId: Schema_optionalKey(NonZeroAndMaxString),
    PeerVpcId: Schema_optionalKey(NonZeroAndMaxString),
    FleetType: Schema_optionalKey(FleetType),
    InstanceRoleArn: Schema_optionalKey(NonEmptyString),
    CertificateConfiguration: Schema_optionalKey(CertificateConfiguration),
    Locations: Schema_optionalKey(
      Schema_Array(LocationConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    ComputeType: Schema_optionalKey(ComputeType),
    AnywhereConfiguration: Schema_optionalKey(AnywhereConfiguration),
    InstanceRoleCredentialsProvider: Schema_optionalKey(
      InstanceRoleCredentialsProvider,
    ),
    PlayerGatewayMode: Schema_optionalKey(PlayerGatewayMode),
    PlayerGatewayConfiguration: Schema_optionalKey(PlayerGatewayConfiguration),
  }),
);

export type CreateFleetInput = typeof CreateFleetInput.Type;

export const DescribeRuntimeConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuntimeConfiguration: Schema_optionalKey(RuntimeConfiguration),
    }),
  );

export type DescribeRuntimeConfigurationOutput =
  typeof DescribeRuntimeConfigurationOutput.Type;

export const UpdateRuntimeConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetId: FleetIdOrArn,
      RuntimeConfiguration: RuntimeConfiguration,
    }),
);

export type UpdateRuntimeConfigurationInput =
  typeof UpdateRuntimeConfigurationInput.Type;

export const UpdateRuntimeConfigurationOutput =
  DescribeRuntimeConfigurationOutput;

export type UpdateRuntimeConfigurationOutput =
  typeof UpdateRuntimeConfigurationOutput.Type;

export const CreateAliasOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Alias: Schema_optionalKey(Alias),
  }),
);

export type CreateAliasOutput = typeof CreateAliasOutput.Type;

export const DescribeAliasOutput = CreateAliasOutput;

export type DescribeAliasOutput = typeof DescribeAliasOutput.Type;

export const ListAliasesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Aliases: Schema_optionalKey(Schema_Array(Alias)),
    NextToken: Schema_optionalKey(NonEmptyString),
  }),
);

export type ListAliasesOutput = typeof ListAliasesOutput.Type;

export const UpdateAliasOutput = CreateAliasOutput;

export type UpdateAliasOutput = typeof UpdateAliasOutput.Type;

export const GetPlayerConnectionDetailsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GameSessionId: Schema_optionalKey(ArnStringModel),
      PlayerConnectionDetails: Schema_optionalKey(
        Schema_Array(PlayerConnectionDetail).check(Schema_isMinLength(1)),
      ),
    }),
  );

export type GetPlayerConnectionDetailsOutput =
  typeof GetPlayerConnectionDetailsOutput.Type;

export const DescribeContainerGroupPortMappingsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetId: Schema_optionalKey(FleetId),
      FleetArn: Schema_optionalKey(FleetArn),
      Location: Schema_optionalKey(LocationStringModel),
      ContainerGroupDefinitionArn: Schema_optionalKey(
        ContainerGroupDefinitionArn,
      ),
      ContainerGroupType: Schema_optionalKey(ContainerGroupType),
      ComputeName: Schema_optionalKey(ComputeName),
      InstanceId: Schema_optionalKey(InstanceId),
      ContainerGroupPortMappings: Schema_optionalKey(
        Schema_Array(ContainerGroupPortMapping),
      ),
    }),
  );

export type DescribeContainerGroupPortMappingsOutput =
  typeof DescribeContainerGroupPortMappingsOutput.Type;

export const GameServerContainerDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerName: NonZeroAnd128MaxAsciiString,
      DependsOn: Schema_optionalKey(
        Schema_Array(ContainerDependency).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      MountPoints: Schema_optionalKey(
        Schema_Array(ContainerMountPoint).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      EnvironmentOverride: Schema_optionalKey(
        Schema_Array(ContainerEnvironment).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
      ImageUri: ImageUriString,
      PortConfiguration: ContainerPortConfiguration,
      ServerSdkVersion: ServerSdkVersion,
      LinuxCapabilities: Schema_optionalKey(LinuxCapabilities),
      Vcpu: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }).annotate({ identifier: "GameServerContainerDefinitionInput" }),
  );

export type GameServerContainerDefinitionInput =
  typeof GameServerContainerDefinitionInput.Type;

export const SupportContainerDefinitionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContainerName: NonZeroAnd128MaxAsciiString,
      DependsOn: Schema_optionalKey(
        Schema_Array(ContainerDependency).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      MountPoints: Schema_optionalKey(
        Schema_Array(ContainerMountPoint).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      EnvironmentOverride: Schema_optionalKey(
        Schema_Array(ContainerEnvironment).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
      Essential: Schema_optionalKey(Schema_Boolean),
      HealthCheck: Schema_optionalKey(ContainerHealthCheck),
      ImageUri: ImageUriString,
      MemoryHardLimitMebibytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          Schema_isLessThanOrEqualTo(1024000).annotate({
            expected: "a value less than or equal to 1024000",
          }),
        ),
      ),
      PortConfiguration: Schema_optionalKey(ContainerPortConfiguration),
      Vcpu: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      LinuxCapabilities: Schema_optionalKey(LinuxCapabilities),
    }).annotate({ identifier: "SupportContainerDefinitionInput" }),
);

export type SupportContainerDefinitionInput =
  typeof SupportContainerDefinitionInput.Type;

export const GameServerContainerDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContainerName: Schema_optionalKey(NonZeroAnd128MaxAsciiString),
      DependsOn: Schema_optionalKey(
        Schema_Array(ContainerDependency).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      MountPoints: Schema_optionalKey(
        Schema_Array(ContainerMountPoint).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      EnvironmentOverride: Schema_optionalKey(
        Schema_Array(ContainerEnvironment).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
      ImageUri: Schema_optionalKey(ImageUriString),
      PortConfiguration: Schema_optionalKey(ContainerPortConfiguration),
      ResolvedImageDigest: Schema_optionalKey(Sha256),
      ServerSdkVersion: Schema_optionalKey(ServerSdkVersion),
      LinuxCapabilities: Schema_optionalKey(LinuxCapabilities),
      Vcpu: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }).annotate({ identifier: "GameServerContainerDefinition" }),
);

export type GameServerContainerDefinition =
  typeof GameServerContainerDefinition.Type;

export const SupportContainerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: Schema_optionalKey(NonZeroAnd128MaxAsciiString),
    DependsOn: Schema_optionalKey(
      Schema_Array(ContainerDependency).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    MountPoints: Schema_optionalKey(
      Schema_Array(ContainerMountPoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    EnvironmentOverride: Schema_optionalKey(
      Schema_Array(ContainerEnvironment).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    Essential: Schema_optionalKey(Schema_Boolean),
    HealthCheck: Schema_optionalKey(ContainerHealthCheck),
    ImageUri: Schema_optionalKey(ImageUriString),
    MemoryHardLimitMebibytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        Schema_isLessThanOrEqualTo(1024000).annotate({
          expected: "a value less than or equal to 1024000",
        }),
      ),
    ),
    PortConfiguration: Schema_optionalKey(ContainerPortConfiguration),
    ResolvedImageDigest: Schema_optionalKey(Sha256),
    Vcpu: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0.125).annotate({
          expected: "a value greater than or equal to 0.125",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    LinuxCapabilities: Schema_optionalKey(LinuxCapabilities),
  }).annotate({ identifier: "SupportContainerDefinition" }),
);

export type SupportContainerDefinition = typeof SupportContainerDefinition.Type;

export const DescribeComputeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Compute: Schema_optionalKey(Compute),
  }),
);

export type DescribeComputeOutput = typeof DescribeComputeOutput.Type;

export const ListComputeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputeList: Schema_optionalKey(Schema_Array(Compute)),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListComputeOutput = typeof ListComputeOutput.Type;

export const RegisterComputeOutput = DescribeComputeOutput;

export type RegisterComputeOutput = typeof RegisterComputeOutput.Type;

export const CreateFleetOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetAttributes: Schema_optionalKey(FleetAttributes),
    LocationStates: Schema_optionalKey(Schema_Array(LocationState)),
  }),
);

export type CreateFleetOutput = typeof CreateFleetOutput.Type;

export const DescribeFleetAttributesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetAttributes: Schema_optionalKey(Schema_Array(FleetAttributes)),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeFleetAttributesOutput =
  typeof DescribeFleetAttributesOutput.Type;

export const DescribeFleetLocationAttributesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetId: Schema_optionalKey(FleetIdOrArn),
      FleetArn: Schema_optionalKey(FleetArn),
      LocationAttributes: Schema_optionalKey(Schema_Array(LocationAttributes)),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeFleetLocationAttributesOutput =
  typeof DescribeFleetLocationAttributesOutput.Type;

export const CreateGameServerGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GameServerGroup: Schema_optionalKey(GameServerGroup),
    }),
);

export type CreateGameServerGroupOutput =
  typeof CreateGameServerGroupOutput.Type;

export const DeleteGameServerGroupOutput = CreateGameServerGroupOutput;

export type DeleteGameServerGroupOutput =
  typeof DeleteGameServerGroupOutput.Type;

export const DescribeGameServerGroupOutput = CreateGameServerGroupOutput;

export type DescribeGameServerGroupOutput =
  typeof DescribeGameServerGroupOutput.Type;

export const ListGameServerGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameServerGroups: Schema_optionalKey(Schema_Array(GameServerGroup)),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListGameServerGroupsOutput = typeof ListGameServerGroupsOutput.Type;

export const ResumeGameServerGroupOutput = CreateGameServerGroupOutput;

export type ResumeGameServerGroupOutput =
  typeof ResumeGameServerGroupOutput.Type;

export const SuspendGameServerGroupOutput = CreateGameServerGroupOutput;

export type SuspendGameServerGroupOutput =
  typeof SuspendGameServerGroupOutput.Type;

export const UpdateGameServerGroupOutput = CreateGameServerGroupOutput;

export type UpdateGameServerGroupOutput =
  typeof UpdateGameServerGroupOutput.Type;

export const CreateGameSessionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSession: Schema_optionalKey(GameSession),
  }),
);

export type CreateGameSessionOutput = typeof CreateGameSessionOutput.Type;

export const DescribeGameSessionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSessions: Schema_optionalKey(Schema_Array(GameSession)),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type DescribeGameSessionsOutput = typeof DescribeGameSessionsOutput.Type;

export const SearchGameSessionsOutput = DescribeGameSessionsOutput;

export type SearchGameSessionsOutput = typeof SearchGameSessionsOutput.Type;

export const TerminateGameSessionOutput = CreateGameSessionOutput;

export type TerminateGameSessionOutput = typeof TerminateGameSessionOutput.Type;

export const UpdateGameSessionOutput = CreateGameSessionOutput;

export type UpdateGameSessionOutput = typeof UpdateGameSessionOutput.Type;

export const GameSessionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GameSession: Schema_optionalKey(GameSession),
    ProtectionPolicy: Schema_optionalKey(ProtectionPolicy),
  }).annotate({ identifier: "GameSessionDetail" }),
);

export type GameSessionDetail = typeof GameSessionDetail.Type;

export const CreateMatchmakingConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Configuration: Schema_optionalKey(MatchmakingConfiguration),
    }),
  );

export type CreateMatchmakingConfigurationOutput =
  typeof CreateMatchmakingConfigurationOutput.Type;

export const DescribeMatchmakingConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Configurations: Schema_optionalKey(
        Schema_Array(MatchmakingConfiguration),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeMatchmakingConfigurationsOutput =
  typeof DescribeMatchmakingConfigurationsOutput.Type;

export const UpdateMatchmakingConfigurationOutput =
  CreateMatchmakingConfigurationOutput;

export type UpdateMatchmakingConfigurationOutput =
  typeof UpdateMatchmakingConfigurationOutput.Type;

export const CreateGameSessionQueueOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GameSessionQueue: Schema_optionalKey(GameSessionQueue),
    }),
);

export type CreateGameSessionQueueOutput =
  typeof CreateGameSessionQueueOutput.Type;

export const DescribeGameSessionQueuesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GameSessionQueues: Schema_optionalKey(Schema_Array(GameSessionQueue)),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeGameSessionQueuesOutput =
  typeof DescribeGameSessionQueuesOutput.Type;

export const UpdateGameSessionQueueOutput = CreateGameSessionQueueOutput;

export type UpdateGameSessionQueueOutput =
  typeof UpdateGameSessionQueueOutput.Type;

export const DescribeGameSessionPlacementOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GameSessionPlacement: Schema_optionalKey(GameSessionPlacement),
    }),
  );

export type DescribeGameSessionPlacementOutput =
  typeof DescribeGameSessionPlacementOutput.Type;

export const StartGameSessionPlacementOutput =
  DescribeGameSessionPlacementOutput;

export type StartGameSessionPlacementOutput =
  typeof StartGameSessionPlacementOutput.Type;

export const StopGameSessionPlacementOutput =
  DescribeGameSessionPlacementOutput;

export type StopGameSessionPlacementOutput =
  typeof StopGameSessionPlacementOutput.Type;

export const DescribeFleetDeploymentOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetDeployment: Schema_optionalKey(FleetDeployment),
      LocationalDeployments: Schema_optionalKey(LocationalDeployments),
    }),
);

export type DescribeFleetDeploymentOutput =
  typeof DescribeFleetDeploymentOutput.Type;

export const ListFleetDeploymentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FleetDeployments: Schema_optionalKey(Schema_Array(FleetDeployment)),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListFleetDeploymentsOutput = typeof ListFleetDeploymentsOutput.Type;

export const DescribeFleetCapacityOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FleetCapacity: Schema_optionalKey(Schema_Array(FleetCapacity)),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeFleetCapacityOutput =
  typeof DescribeFleetCapacityOutput.Type;

export const DescribeFleetLocationCapacityOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetCapacity: Schema_optionalKey(FleetCapacity),
    }),
  );

export type DescribeFleetLocationCapacityOutput =
  typeof DescribeFleetLocationCapacityOutput.Type;

export const CreateContainerFleetOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerFleet: Schema_optionalKey(ContainerFleet),
  }),
);

export type CreateContainerFleetOutput = typeof CreateContainerFleetOutput.Type;

export const DescribeContainerFleetOutput = CreateContainerFleetOutput;

export type DescribeContainerFleetOutput =
  typeof DescribeContainerFleetOutput.Type;

export const ListContainerFleetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerFleets: Schema_optionalKey(
      Schema_Array(ContainerFleet).check(Schema_isMinLength(1)),
    ),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListContainerFleetsOutput = typeof ListContainerFleetsOutput.Type;

export const UpdateContainerFleetOutput = CreateContainerFleetOutput;

export type UpdateContainerFleetOutput = typeof UpdateContainerFleetOutput.Type;

export const Player = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlayerId: Schema_optionalKey(PlayerId),
    PlayerAttributes: Schema_optionalKey(PlayerAttributeMap),
    Team: Schema_optionalKey(NonZeroAndMaxString),
    LatencyInMs: Schema_optionalKey(LatencyMap),
  }).annotate({ identifier: "Player" }),
);

export type Player = typeof Player.Type;

export const CreateLocationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: Schema_optionalKey(LocationModel),
  }),
);

export type CreateLocationOutput = typeof CreateLocationOutput.Type;

export const ListLocationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Locations: Schema_optionalKey(Schema_Array(LocationModel)),
    NextToken: Schema_optionalKey(NonZeroAndMaxString),
  }),
);

export type ListLocationsOutput = typeof ListLocationsOutput.Type;

export const CreateContainerGroupDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: ContainerGroupDefinitionName,
      ContainerGroupType: Schema_optionalKey(ContainerGroupType),
      TotalMemoryLimitMebibytes: Schema_Number.annotate({
        format: "int32",
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        Schema_isLessThanOrEqualTo(1024000).annotate({
          expected: "a value less than or equal to 1024000",
        }),
      ),
      TotalVcpuLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      GameServerContainerDefinition: Schema_optionalKey(
        GameServerContainerDefinitionInput,
      ),
      SupportContainerDefinitions: Schema_optionalKey(
        Schema_Array(SupportContainerDefinitionInput).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      OperatingSystem: ContainerOperatingSystem,
      VersionDescription: Schema_optionalKey(NonZeroAndMaxString),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreateContainerGroupDefinitionInput =
  typeof CreateContainerGroupDefinitionInput.Type;

export const UpdateContainerGroupDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: ContainerGroupDefinitionNameOrArn,
      GameServerContainerDefinition: Schema_optionalKey(
        GameServerContainerDefinitionInput,
      ),
      SupportContainerDefinitions: Schema_optionalKey(
        Schema_Array(SupportContainerDefinitionInput).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      TotalMemoryLimitMebibytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          Schema_isLessThanOrEqualTo(1024000).annotate({
            expected: "a value less than or equal to 1024000",
          }),
        ),
      ),
      TotalVcpuLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      VersionDescription: Schema_optionalKey(NonZeroAndMaxString),
      SourceVersionNumber: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      OperatingSystem: Schema_optionalKey(ContainerOperatingSystem),
      RemoveAttributes: Schema_optionalKey(
        Schema_Array(ContainerGroupDefinitionRemoveAttribute).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    }),
  );

export type UpdateContainerGroupDefinitionInput =
  typeof UpdateContainerGroupDefinitionInput.Type;

export const ContainerGroupDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerGroupDefinitionArn: Schema_optionalKey(
      ContainerGroupDefinitionArn,
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OperatingSystem: Schema_optionalKey(ContainerOperatingSystem),
    Name: ContainerGroupDefinitionName,
    ContainerGroupType: Schema_optionalKey(ContainerGroupType),
    TotalMemoryLimitMebibytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        Schema_isLessThanOrEqualTo(1024000).annotate({
          expected: "a value less than or equal to 1024000",
        }),
      ),
    ),
    TotalVcpuLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0.125).annotate({
          expected: "a value greater than or equal to 0.125",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    GameServerContainerDefinition: Schema_optionalKey(
      GameServerContainerDefinition,
    ),
    SupportContainerDefinitions: Schema_optionalKey(
      Schema_Array(SupportContainerDefinition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    VersionNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    VersionDescription: Schema_optionalKey(NonZeroAndMaxString),
    Status: Schema_optionalKey(ContainerGroupDefinitionStatus),
    StatusReason: Schema_optionalKey(NonZeroAndMaxString),
  }).annotate({ identifier: "ContainerGroupDefinition" }),
);

export type ContainerGroupDefinition = typeof ContainerGroupDefinition.Type;

export const DescribeGameSessionDetailsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GameSessionDetails: Schema_optionalKey(Schema_Array(GameSessionDetail)),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeGameSessionDetailsOutput =
  typeof DescribeGameSessionDetailsOutput.Type;

export const StartMatchBackfillInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TicketId: Schema_optionalKey(MatchmakingIdStringModel),
    ConfigurationName: MatchmakingConfigurationName,
    GameSessionArn: Schema_optionalKey(ArnStringModel),
    Players: Schema_Array(Player),
  }),
);

export type StartMatchBackfillInput = typeof StartMatchBackfillInput.Type;

export const StartMatchmakingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TicketId: Schema_optionalKey(MatchmakingIdStringModel),
    ConfigurationName: MatchmakingConfigurationName,
    Players: Schema_Array(Player),
  }),
);

export type StartMatchmakingInput = typeof StartMatchmakingInput.Type;

export const MatchmakingTicket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TicketId: Schema_optionalKey(MatchmakingIdStringModel),
    ConfigurationName: Schema_optionalKey(MatchmakingIdStringModel),
    ConfigurationArn: Schema_optionalKey(MatchmakingConfigurationArn),
    Status: Schema_optionalKey(MatchmakingConfigurationStatus),
    StatusReason: Schema_optionalKey(Schema_String),
    StatusMessage: Schema_optionalKey(Schema_String),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Players: Schema_optionalKey(Schema_Array(Player)),
    GameSessionConnectionInfo: Schema_optionalKey(GameSessionConnectionInfo),
    EstimatedWaitTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "MatchmakingTicket" }),
);

export type MatchmakingTicket = typeof MatchmakingTicket.Type;

export const CreateContainerGroupDefinitionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerGroupDefinition: Schema_optionalKey(ContainerGroupDefinition),
    }),
  );

export type CreateContainerGroupDefinitionOutput =
  typeof CreateContainerGroupDefinitionOutput.Type;

export const DescribeContainerGroupDefinitionOutput =
  CreateContainerGroupDefinitionOutput;

export type DescribeContainerGroupDefinitionOutput =
  typeof DescribeContainerGroupDefinitionOutput.Type;

export const ListContainerGroupDefinitionVersionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerGroupDefinitions: Schema_optionalKey(
        Schema_Array(ContainerGroupDefinition),
      ),
      NextToken: Schema_optionalKey(NonZeroAndMaxString),
    }),
  );

export type ListContainerGroupDefinitionVersionsOutput =
  typeof ListContainerGroupDefinitionVersionsOutput.Type;

export const ListContainerGroupDefinitionsOutput =
  ListContainerGroupDefinitionVersionsOutput;

export type ListContainerGroupDefinitionsOutput =
  typeof ListContainerGroupDefinitionsOutput.Type;

export const UpdateContainerGroupDefinitionOutput =
  CreateContainerGroupDefinitionOutput;

export type UpdateContainerGroupDefinitionOutput =
  typeof UpdateContainerGroupDefinitionOutput.Type;

export const DescribeMatchmakingOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TicketList: Schema_optionalKey(Schema_Array(MatchmakingTicket)),
  }),
);

export type DescribeMatchmakingOutput = typeof DescribeMatchmakingOutput.Type;

export const StartMatchBackfillOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MatchmakingTicket: Schema_optionalKey(MatchmakingTicket),
  }),
);

export type StartMatchBackfillOutput = typeof StartMatchBackfillOutput.Type;

export const StartMatchmakingOutput = StartMatchBackfillOutput;

export type StartMatchmakingOutput = typeof StartMatchmakingOutput.Type;
