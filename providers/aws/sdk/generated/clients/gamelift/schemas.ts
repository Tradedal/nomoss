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
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\.]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9-\\.]+|arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]+)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\.]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+\\.\\d+\\.\\d+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*:role\\/[\\w+=,.@-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\-]+$|^arn:.*:containergroupdefinition\\/[a-zA-Z0-9\\-]+(:[0-9]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(build-\\S+|arn:.*:build\\/build-\\S+)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(script-\\S+|arn:.*:script\\/script-\\S+)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_:.+\\/\\\\\\- ]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9_:.+\\/\\\\\\- =@;{},?'\\[\\]\"]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z]*fleet-[a-zA-Z0-9\\-]+$|^arn:.*:[a-z]*fleet\\/[a-z]*fleet-[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:.*:[a-z]*fleet\\/[a-z]*fleet-[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-z]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(alias-\\S+|arn:.*:alias\\/alias-\\S+)$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]*(\\.fifo)?$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^custom-[A-Za-z0-9\\-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9-\\.]*|arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*)$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_/-]*(\\.fifo)?$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+\\.(?:x|[0-9]+)$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]*fleet-[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9-]+|arn:.*:gamesessionqueue\\/[a-zA-Z0-9-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(custom-[A-Za-z0-9\\-]+|arn:.*:location\\/custom-\\S+)$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9-\\.]*|arn:.*:matchmakingconfiguration\\/[a-zA-Z0-9-\\.]*)$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9\\-]+(\\/[a-zA-Z0-9\\-]+)?|arn:.*:compute\\/[a-zA-Z0-9\\-]+(\\/[a-zA-Z0-9\\-]+)?)$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.-]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:.*:containergroupdefinition\\/[a-zA-Z0-9\\-]+(:[0-9]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9\\-]+(\\/[a-zA-Z0-9\\-]+)?$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^i-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^psess-\\S+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:.*:compute\\/[a-zA-Z0-9\\-]+(\\/[a-zA-Z0-9\\-]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z_\\-\\.]+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Fa-f:\\.]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]*$", "u"),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^alias-\\S+$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*:alias\\/alias-\\S+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^build-\\S+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*:build\\/build-\\S+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\s]+$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/\\-\\*]+$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_\\.@\\/:]+$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{1,5}(?:\\.\\d{1,5})?$", "u")),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^script-\\S+$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*:script\\/script-\\S+$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]+$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\(\\)\\.\\-/_]+$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0031-\\u0039][\\u0030-\\u0039]{0,2}$", "u"),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:.*:gamesessionqueue\\/[a-zA-Z0-9-]+$", "u"),
  ),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*:location\\/custom-\\S+$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:.*:matchmakingconfiguration\\/[a-zA-Z0-9-\\.]*$",
      "u",
    ),
  ),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*$",
      "u",
    ),
  ),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[a-zA-Z0-9:/*._#-]+$", "u")),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[\\s\\S]*$", "u")),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\/+[^\\/]+\\/*)+$", "u")),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sha256:[a-fA-F0-9]{64}$", "u")),
);

export const DescribeVpcPeeringAuthorizationsInput =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DescribeVpcPeeringAuthorizationsInput =
  typeof DescribeVpcPeeringAuthorizationsInput.Type;

export const ValidateMatchmakingRuleSetOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Valid: optionalKey(Schema_Boolean),
    }),
  );

export type ValidateMatchmakingRuleSetOutput =
  typeof ValidateMatchmakingRuleSetOutput.Type;

export const MatchmakingIdStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "MatchmakingIdStringModel" }),
  ),
);

export type MatchmakingIdStringModel = typeof MatchmakingIdStringModel.Type;

export const PlayerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "PlayerId" }),
  ),
);

export type PlayerId = typeof PlayerId.Type;

export const AcceptanceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCEPT"), Literal("REJECT")]).annotate({
    identifier: "AcceptanceType",
  }),
);

export type AcceptanceType = typeof AcceptanceType.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const GameServerGroupNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "GameServerGroupNameOrArn" }),
  ),
);

export type GameServerGroupNameOrArn = typeof GameServerGroupNameOrArn.Type;

export const GameServerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "GameServerId" }),
  ),
);

export type GameServerId = typeof GameServerId.Type;

export const GameServerData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "GameServerData" }),
  ),
);

export type GameServerData = typeof GameServerData.Type;

export const NonBlankAndLengthConstraintString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_4.annotate({
        identifier: "NonBlankAndLengthConstraintString",
      }),
    ),
  );

export type NonBlankAndLengthConstraintString =
  typeof NonBlankAndLengthConstraintString.Type;

export const NonZeroAndMaxString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "NonZeroAndMaxString" }),
  ),
);

export type NonZeroAndMaxString = typeof NonZeroAndMaxString.Type;

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("WINDOWS_2012"),
    Literal("AMAZON_LINUX"),
    Literal("AMAZON_LINUX_2"),
    Literal("WINDOWS_2016"),
    Literal("AMAZON_LINUX_2023"),
    Literal("WINDOWS_2022"),
  ]).annotate({ identifier: "OperatingSystem" }),
);

export type OperatingSystem = typeof OperatingSystem.Type;

export const ServerSdkVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "ServerSdkVersion" }),
  ),
);

export type ServerSdkVersion = typeof ServerSdkVersion.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const ContainerGroupDefinitionNameOrArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_7.annotate({
        identifier: "ContainerGroupDefinitionNameOrArn",
      }),
    ),
  );

export type ContainerGroupDefinitionNameOrArn =
  typeof ContainerGroupDefinitionNameOrArn.Type;

export const ConnectionPortRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromPort: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    ToPort: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
  }).annotate({ identifier: "ConnectionPortRange" }),
);

export type ConnectionPortRange = typeof ConnectionPortRange.Type;

export const ContainerFleetBillingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ON_DEMAND"), Literal("SPOT")]).annotate({
    identifier: "ContainerFleetBillingType",
  }),
);

export type ContainerFleetBillingType = typeof ContainerFleetBillingType.Type;

export const MetricGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "MetricGroup" }),
  ),
);

export type MetricGroup = typeof MetricGroup.Type;

export const ProtectionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NoProtection"), Literal("FullProtection")]).annotate({
    identifier: "ProtectionPolicy",
  }),
);

export type ProtectionPolicy = typeof ProtectionPolicy.Type;

export const GameSessionCreationLimitPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NewGameSessionsPerCreator: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PolicyPeriodInMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "GameSessionCreationLimitPolicy" }),
);

export type GameSessionCreationLimitPolicy =
  typeof GameSessionCreationLimitPolicy.Type;

export const PlayerGatewayMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISABLED"),
    Literal("ENABLED"),
    Literal("REQUIRED"),
  ]).annotate({ identifier: "PlayerGatewayMode" }),
);

export type PlayerGatewayMode = typeof PlayerGatewayMode.Type;

export const ContainerGroupDefinitionName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8.annotate({ identifier: "ContainerGroupDefinitionName" }),
    ),
);

export type ContainerGroupDefinitionName =
  typeof ContainerGroupDefinitionName.Type;

export const ContainerGroupType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("GAME_SERVER"), Literal("PER_INSTANCE")]).annotate({
    identifier: "ContainerGroupType",
  }),
);

export type ContainerGroupType = typeof ContainerGroupType.Type;

export const ContainerOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Literal("AMAZON_LINUX_2023").annotate({
    identifier: "ContainerOperatingSystem",
  }),
);

export type ContainerOperatingSystem = typeof ContainerOperatingSystem.Type;

export const BuildIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_9.annotate({ identifier: "BuildIdOrArn" }),
  ),
);

export type BuildIdOrArn = typeof BuildIdOrArn.Type;

export const ScriptIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_10.annotate({ identifier: "ScriptIdOrArn" }),
  ),
);

export type ScriptIdOrArn = typeof ScriptIdOrArn.Type;

export const LaunchPathStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "LaunchPathStringModel" }),
  ),
);

export type LaunchPathStringModel = typeof LaunchPathStringModel.Type;

export const LaunchParametersStringModel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_12.annotate({ identifier: "LaunchParametersStringModel" }),
    ),
);

export type LaunchParametersStringModel =
  typeof LaunchParametersStringModel.Type;

export const EC2InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("t2.micro"),
    Literal("t2.small"),
    Literal("t2.medium"),
    Literal("t2.large"),
    Literal("c3.large"),
    Literal("c3.xlarge"),
    Literal("c3.2xlarge"),
    Literal("c3.4xlarge"),
    Literal("c3.8xlarge"),
    Literal("c4.large"),
    Literal("c4.xlarge"),
    Literal("c4.2xlarge"),
    Literal("c4.4xlarge"),
    Literal("c4.8xlarge"),
    Literal("c5.large"),
    Literal("c5.xlarge"),
    Literal("c5.2xlarge"),
    Literal("c5.4xlarge"),
    Literal("c5.9xlarge"),
    Literal("c5.12xlarge"),
    Literal("c5.18xlarge"),
    Literal("c5.24xlarge"),
    Literal("c5a.large"),
    Literal("c5a.xlarge"),
    Literal("c5a.2xlarge"),
    Literal("c5a.4xlarge"),
    Literal("c5a.8xlarge"),
    Literal("c5a.12xlarge"),
    Literal("c5a.16xlarge"),
    Literal("c5a.24xlarge"),
    Literal("r3.large"),
    Literal("r3.xlarge"),
    Literal("r3.2xlarge"),
    Literal("r3.4xlarge"),
    Literal("r3.8xlarge"),
    Literal("r4.large"),
    Literal("r4.xlarge"),
    Literal("r4.2xlarge"),
    Literal("r4.4xlarge"),
    Literal("r4.8xlarge"),
    Literal("r4.16xlarge"),
    Literal("r5.large"),
    Literal("r5.xlarge"),
    Literal("r5.2xlarge"),
    Literal("r5.4xlarge"),
    Literal("r5.8xlarge"),
    Literal("r5.12xlarge"),
    Literal("r5.16xlarge"),
    Literal("r5.24xlarge"),
    Literal("r5a.large"),
    Literal("r5a.xlarge"),
    Literal("r5a.2xlarge"),
    Literal("r5a.4xlarge"),
    Literal("r5a.8xlarge"),
    Literal("r5a.12xlarge"),
    Literal("r5a.16xlarge"),
    Literal("r5a.24xlarge"),
    Literal("m3.medium"),
    Literal("m3.large"),
    Literal("m3.xlarge"),
    Literal("m3.2xlarge"),
    Literal("m4.large"),
    Literal("m4.xlarge"),
    Literal("m4.2xlarge"),
    Literal("m4.4xlarge"),
    Literal("m4.10xlarge"),
    Literal("m5.large"),
    Literal("m5.xlarge"),
    Literal("m5.2xlarge"),
    Literal("m5.4xlarge"),
    Literal("m5.8xlarge"),
    Literal("m5.12xlarge"),
    Literal("m5.16xlarge"),
    Literal("m5.24xlarge"),
    Literal("m5a.large"),
    Literal("m5a.xlarge"),
    Literal("m5a.2xlarge"),
    Literal("m5a.4xlarge"),
    Literal("m5a.8xlarge"),
    Literal("m5a.12xlarge"),
    Literal("m5a.16xlarge"),
    Literal("m5a.24xlarge"),
    Literal("c5d.large"),
    Literal("c5d.xlarge"),
    Literal("c5d.2xlarge"),
    Literal("c5d.4xlarge"),
    Literal("c5d.9xlarge"),
    Literal("c5d.12xlarge"),
    Literal("c5d.18xlarge"),
    Literal("c5d.24xlarge"),
    Literal("c6a.large"),
    Literal("c6a.xlarge"),
    Literal("c6a.2xlarge"),
    Literal("c6a.4xlarge"),
    Literal("c6a.8xlarge"),
    Literal("c6a.12xlarge"),
    Literal("c6a.16xlarge"),
    Literal("c6a.24xlarge"),
    Literal("c6i.large"),
    Literal("c6i.xlarge"),
    Literal("c6i.2xlarge"),
    Literal("c6i.4xlarge"),
    Literal("c6i.8xlarge"),
    Literal("c6i.12xlarge"),
    Literal("c6i.16xlarge"),
    Literal("c6i.24xlarge"),
    Literal("r5d.large"),
    Literal("r5d.xlarge"),
    Literal("r5d.2xlarge"),
    Literal("r5d.4xlarge"),
    Literal("r5d.8xlarge"),
    Literal("r5d.12xlarge"),
    Literal("r5d.16xlarge"),
    Literal("r5d.24xlarge"),
    Literal("m6g.medium"),
    Literal("m6g.large"),
    Literal("m6g.xlarge"),
    Literal("m6g.2xlarge"),
    Literal("m6g.4xlarge"),
    Literal("m6g.8xlarge"),
    Literal("m6g.12xlarge"),
    Literal("m6g.16xlarge"),
    Literal("c6g.medium"),
    Literal("c6g.large"),
    Literal("c6g.xlarge"),
    Literal("c6g.2xlarge"),
    Literal("c6g.4xlarge"),
    Literal("c6g.8xlarge"),
    Literal("c6g.12xlarge"),
    Literal("c6g.16xlarge"),
    Literal("r6g.medium"),
    Literal("r6g.large"),
    Literal("r6g.xlarge"),
    Literal("r6g.2xlarge"),
    Literal("r6g.4xlarge"),
    Literal("r6g.8xlarge"),
    Literal("r6g.12xlarge"),
    Literal("r6g.16xlarge"),
    Literal("c6gn.medium"),
    Literal("c6gn.large"),
    Literal("c6gn.xlarge"),
    Literal("c6gn.2xlarge"),
    Literal("c6gn.4xlarge"),
    Literal("c6gn.8xlarge"),
    Literal("c6gn.12xlarge"),
    Literal("c6gn.16xlarge"),
    Literal("c7g.medium"),
    Literal("c7g.large"),
    Literal("c7g.xlarge"),
    Literal("c7g.2xlarge"),
    Literal("c7g.4xlarge"),
    Literal("c7g.8xlarge"),
    Literal("c7g.12xlarge"),
    Literal("c7g.16xlarge"),
    Literal("r7g.medium"),
    Literal("r7g.large"),
    Literal("r7g.xlarge"),
    Literal("r7g.2xlarge"),
    Literal("r7g.4xlarge"),
    Literal("r7g.8xlarge"),
    Literal("r7g.12xlarge"),
    Literal("r7g.16xlarge"),
    Literal("m7g.medium"),
    Literal("m7g.large"),
    Literal("m7g.xlarge"),
    Literal("m7g.2xlarge"),
    Literal("m7g.4xlarge"),
    Literal("m7g.8xlarge"),
    Literal("m7g.12xlarge"),
    Literal("m7g.16xlarge"),
    Literal("g5g.xlarge"),
    Literal("g5g.2xlarge"),
    Literal("g5g.4xlarge"),
    Literal("g5g.8xlarge"),
    Literal("g5g.16xlarge"),
    Literal("r6i.large"),
    Literal("r6i.xlarge"),
    Literal("r6i.2xlarge"),
    Literal("r6i.4xlarge"),
    Literal("r6i.8xlarge"),
    Literal("r6i.12xlarge"),
    Literal("r6i.16xlarge"),
    Literal("c6gd.medium"),
    Literal("c6gd.large"),
    Literal("c6gd.xlarge"),
    Literal("c6gd.2xlarge"),
    Literal("c6gd.4xlarge"),
    Literal("c6gd.8xlarge"),
    Literal("c6gd.12xlarge"),
    Literal("c6gd.16xlarge"),
    Literal("c6in.large"),
    Literal("c6in.xlarge"),
    Literal("c6in.2xlarge"),
    Literal("c6in.4xlarge"),
    Literal("c6in.8xlarge"),
    Literal("c6in.12xlarge"),
    Literal("c6in.16xlarge"),
    Literal("c7a.medium"),
    Literal("c7a.large"),
    Literal("c7a.xlarge"),
    Literal("c7a.2xlarge"),
    Literal("c7a.4xlarge"),
    Literal("c7a.8xlarge"),
    Literal("c7a.12xlarge"),
    Literal("c7a.16xlarge"),
    Literal("c7gd.medium"),
    Literal("c7gd.large"),
    Literal("c7gd.xlarge"),
    Literal("c7gd.2xlarge"),
    Literal("c7gd.4xlarge"),
    Literal("c7gd.8xlarge"),
    Literal("c7gd.12xlarge"),
    Literal("c7gd.16xlarge"),
    Literal("c7gn.medium"),
    Literal("c7gn.large"),
    Literal("c7gn.xlarge"),
    Literal("c7gn.2xlarge"),
    Literal("c7gn.4xlarge"),
    Literal("c7gn.8xlarge"),
    Literal("c7gn.12xlarge"),
    Literal("c7gn.16xlarge"),
    Literal("c7i.large"),
    Literal("c7i.xlarge"),
    Literal("c7i.2xlarge"),
    Literal("c7i.4xlarge"),
    Literal("c7i.8xlarge"),
    Literal("c7i.12xlarge"),
    Literal("c7i.16xlarge"),
    Literal("m6a.large"),
    Literal("m6a.xlarge"),
    Literal("m6a.2xlarge"),
    Literal("m6a.4xlarge"),
    Literal("m6a.8xlarge"),
    Literal("m6a.12xlarge"),
    Literal("m6a.16xlarge"),
    Literal("m6gd.medium"),
    Literal("m6gd.large"),
    Literal("m6gd.xlarge"),
    Literal("m6gd.2xlarge"),
    Literal("m6gd.4xlarge"),
    Literal("m6gd.8xlarge"),
    Literal("m6gd.12xlarge"),
    Literal("m6gd.16xlarge"),
    Literal("m6i.large"),
    Literal("m6i.xlarge"),
    Literal("m6i.2xlarge"),
    Literal("m6i.4xlarge"),
    Literal("m6i.8xlarge"),
    Literal("m6i.12xlarge"),
    Literal("m6i.16xlarge"),
    Literal("m7a.medium"),
    Literal("m7a.large"),
    Literal("m7a.xlarge"),
    Literal("m7a.2xlarge"),
    Literal("m7a.4xlarge"),
    Literal("m7a.8xlarge"),
    Literal("m7a.12xlarge"),
    Literal("m7a.16xlarge"),
    Literal("m7gd.medium"),
    Literal("m7gd.large"),
    Literal("m7gd.xlarge"),
    Literal("m7gd.2xlarge"),
    Literal("m7gd.4xlarge"),
    Literal("m7gd.8xlarge"),
    Literal("m7gd.12xlarge"),
    Literal("m7gd.16xlarge"),
    Literal("m7i.large"),
    Literal("m7i.xlarge"),
    Literal("m7i.2xlarge"),
    Literal("m7i.4xlarge"),
    Literal("m7i.8xlarge"),
    Literal("m7i.12xlarge"),
    Literal("m7i.16xlarge"),
    Literal("r6gd.medium"),
    Literal("r6gd.large"),
    Literal("r6gd.xlarge"),
    Literal("r6gd.2xlarge"),
    Literal("r6gd.4xlarge"),
    Literal("r6gd.8xlarge"),
    Literal("r6gd.12xlarge"),
    Literal("r6gd.16xlarge"),
    Literal("r7a.medium"),
    Literal("r7a.large"),
    Literal("r7a.xlarge"),
    Literal("r7a.2xlarge"),
    Literal("r7a.4xlarge"),
    Literal("r7a.8xlarge"),
    Literal("r7a.12xlarge"),
    Literal("r7a.16xlarge"),
    Literal("r7gd.medium"),
    Literal("r7gd.large"),
    Literal("r7gd.xlarge"),
    Literal("r7gd.2xlarge"),
    Literal("r7gd.4xlarge"),
    Literal("r7gd.8xlarge"),
    Literal("r7gd.12xlarge"),
    Literal("r7gd.16xlarge"),
    Literal("r7i.large"),
    Literal("r7i.xlarge"),
    Literal("r7i.2xlarge"),
    Literal("r7i.4xlarge"),
    Literal("r7i.8xlarge"),
    Literal("r7i.12xlarge"),
    Literal("r7i.16xlarge"),
    Literal("r7i.24xlarge"),
    Literal("r7i.48xlarge"),
    Literal("c5ad.large"),
    Literal("c5ad.xlarge"),
    Literal("c5ad.2xlarge"),
    Literal("c5ad.4xlarge"),
    Literal("c5ad.8xlarge"),
    Literal("c5ad.12xlarge"),
    Literal("c5ad.16xlarge"),
    Literal("c5ad.24xlarge"),
    Literal("c5n.large"),
    Literal("c5n.xlarge"),
    Literal("c5n.2xlarge"),
    Literal("c5n.4xlarge"),
    Literal("c5n.9xlarge"),
    Literal("c5n.18xlarge"),
    Literal("r5ad.large"),
    Literal("r5ad.xlarge"),
    Literal("r5ad.2xlarge"),
    Literal("r5ad.4xlarge"),
    Literal("r5ad.8xlarge"),
    Literal("r5ad.12xlarge"),
    Literal("r5ad.16xlarge"),
    Literal("r5ad.24xlarge"),
    Literal("c6id.large"),
    Literal("c6id.xlarge"),
    Literal("c6id.2xlarge"),
    Literal("c6id.4xlarge"),
    Literal("c6id.8xlarge"),
    Literal("c6id.12xlarge"),
    Literal("c6id.16xlarge"),
    Literal("c6id.24xlarge"),
    Literal("c6id.32xlarge"),
    Literal("c8g.medium"),
    Literal("c8g.large"),
    Literal("c8g.xlarge"),
    Literal("c8g.2xlarge"),
    Literal("c8g.4xlarge"),
    Literal("c8g.8xlarge"),
    Literal("c8g.12xlarge"),
    Literal("c8g.16xlarge"),
    Literal("c8g.24xlarge"),
    Literal("c8g.48xlarge"),
    Literal("m5ad.large"),
    Literal("m5ad.xlarge"),
    Literal("m5ad.2xlarge"),
    Literal("m5ad.4xlarge"),
    Literal("m5ad.8xlarge"),
    Literal("m5ad.12xlarge"),
    Literal("m5ad.16xlarge"),
    Literal("m5ad.24xlarge"),
    Literal("m5d.large"),
    Literal("m5d.xlarge"),
    Literal("m5d.2xlarge"),
    Literal("m5d.4xlarge"),
    Literal("m5d.8xlarge"),
    Literal("m5d.12xlarge"),
    Literal("m5d.16xlarge"),
    Literal("m5d.24xlarge"),
    Literal("m5dn.large"),
    Literal("m5dn.xlarge"),
    Literal("m5dn.2xlarge"),
    Literal("m5dn.4xlarge"),
    Literal("m5dn.8xlarge"),
    Literal("m5dn.12xlarge"),
    Literal("m5dn.16xlarge"),
    Literal("m5dn.24xlarge"),
    Literal("m5n.large"),
    Literal("m5n.xlarge"),
    Literal("m5n.2xlarge"),
    Literal("m5n.4xlarge"),
    Literal("m5n.8xlarge"),
    Literal("m5n.12xlarge"),
    Literal("m5n.16xlarge"),
    Literal("m5n.24xlarge"),
    Literal("m6id.large"),
    Literal("m6id.xlarge"),
    Literal("m6id.2xlarge"),
    Literal("m6id.4xlarge"),
    Literal("m6id.8xlarge"),
    Literal("m6id.12xlarge"),
    Literal("m6id.16xlarge"),
    Literal("m6id.24xlarge"),
    Literal("m6id.32xlarge"),
    Literal("m6idn.large"),
    Literal("m6idn.xlarge"),
    Literal("m6idn.2xlarge"),
    Literal("m6idn.4xlarge"),
    Literal("m6idn.8xlarge"),
    Literal("m6idn.12xlarge"),
    Literal("m6idn.16xlarge"),
    Literal("m6idn.24xlarge"),
    Literal("m6idn.32xlarge"),
    Literal("m6in.large"),
    Literal("m6in.xlarge"),
    Literal("m6in.2xlarge"),
    Literal("m6in.4xlarge"),
    Literal("m6in.8xlarge"),
    Literal("m6in.12xlarge"),
    Literal("m6in.16xlarge"),
    Literal("m6in.24xlarge"),
    Literal("m6in.32xlarge"),
    Literal("m8g.medium"),
    Literal("m8g.large"),
    Literal("m8g.xlarge"),
    Literal("m8g.2xlarge"),
    Literal("m8g.4xlarge"),
    Literal("m8g.8xlarge"),
    Literal("m8g.12xlarge"),
    Literal("m8g.16xlarge"),
    Literal("m8g.24xlarge"),
    Literal("m8g.48xlarge"),
    Literal("r5dn.large"),
    Literal("r5dn.xlarge"),
    Literal("r5dn.2xlarge"),
    Literal("r5dn.4xlarge"),
    Literal("r5dn.8xlarge"),
    Literal("r5dn.12xlarge"),
    Literal("r5dn.16xlarge"),
    Literal("r5dn.24xlarge"),
    Literal("r5n.large"),
    Literal("r5n.xlarge"),
    Literal("r5n.2xlarge"),
    Literal("r5n.4xlarge"),
    Literal("r5n.8xlarge"),
    Literal("r5n.12xlarge"),
    Literal("r5n.16xlarge"),
    Literal("r5n.24xlarge"),
    Literal("r6a.large"),
    Literal("r6a.xlarge"),
    Literal("r6a.2xlarge"),
    Literal("r6a.4xlarge"),
    Literal("r6a.8xlarge"),
    Literal("r6a.12xlarge"),
    Literal("r6a.16xlarge"),
    Literal("r6a.24xlarge"),
    Literal("r6a.32xlarge"),
    Literal("r6a.48xlarge"),
    Literal("r6id.large"),
    Literal("r6id.xlarge"),
    Literal("r6id.2xlarge"),
    Literal("r6id.4xlarge"),
    Literal("r6id.8xlarge"),
    Literal("r6id.12xlarge"),
    Literal("r6id.16xlarge"),
    Literal("r6id.24xlarge"),
    Literal("r6id.32xlarge"),
    Literal("r6idn.large"),
    Literal("r6idn.xlarge"),
    Literal("r6idn.2xlarge"),
    Literal("r6idn.4xlarge"),
    Literal("r6idn.8xlarge"),
    Literal("r6idn.12xlarge"),
    Literal("r6idn.16xlarge"),
    Literal("r6idn.24xlarge"),
    Literal("r6idn.32xlarge"),
    Literal("r6in.large"),
    Literal("r6in.xlarge"),
    Literal("r6in.2xlarge"),
    Literal("r6in.4xlarge"),
    Literal("r6in.8xlarge"),
    Literal("r6in.12xlarge"),
    Literal("r6in.16xlarge"),
    Literal("r6in.24xlarge"),
    Literal("r6in.32xlarge"),
    Literal("r8g.medium"),
    Literal("r8g.large"),
    Literal("r8g.xlarge"),
    Literal("r8g.2xlarge"),
    Literal("r8g.4xlarge"),
    Literal("r8g.8xlarge"),
    Literal("r8g.12xlarge"),
    Literal("r8g.16xlarge"),
    Literal("r8g.24xlarge"),
    Literal("r8g.48xlarge"),
    Literal("m4.16xlarge"),
    Literal("c6a.32xlarge"),
    Literal("c6a.48xlarge"),
    Literal("c6i.32xlarge"),
    Literal("r6i.24xlarge"),
    Literal("r6i.32xlarge"),
    Literal("c6in.24xlarge"),
    Literal("c6in.32xlarge"),
    Literal("c7a.24xlarge"),
    Literal("c7a.32xlarge"),
    Literal("c7a.48xlarge"),
    Literal("c7i.24xlarge"),
    Literal("c7i.48xlarge"),
    Literal("m6a.24xlarge"),
    Literal("m6a.32xlarge"),
    Literal("m6a.48xlarge"),
    Literal("m6i.24xlarge"),
    Literal("m6i.32xlarge"),
    Literal("m7a.24xlarge"),
    Literal("m7a.32xlarge"),
    Literal("m7a.48xlarge"),
    Literal("m7i.24xlarge"),
    Literal("m7i.48xlarge"),
    Literal("r7a.24xlarge"),
    Literal("r7a.32xlarge"),
    Literal("r7a.48xlarge"),
    Literal("c8a.medium"),
    Literal("c8a.large"),
    Literal("c8a.xlarge"),
    Literal("c8a.2xlarge"),
    Literal("c8a.4xlarge"),
    Literal("c8a.8xlarge"),
    Literal("c8i.large"),
    Literal("c8i.xlarge"),
    Literal("c8i.2xlarge"),
    Literal("c8i.4xlarge"),
    Literal("c8i.8xlarge"),
    Literal("c9g.medium"),
    Literal("c9g.large"),
    Literal("c9g.xlarge"),
    Literal("c9g.2xlarge"),
    Literal("c9g.4xlarge"),
    Literal("c9g.8xlarge"),
    Literal("m8a.medium"),
    Literal("m8a.large"),
    Literal("m8a.xlarge"),
    Literal("m8a.2xlarge"),
    Literal("m8a.4xlarge"),
    Literal("m8a.8xlarge"),
    Literal("m8i.large"),
    Literal("m8i.xlarge"),
    Literal("m8i.2xlarge"),
    Literal("m8i.4xlarge"),
    Literal("m8i.8xlarge"),
    Literal("m9g.medium"),
    Literal("m9g.large"),
    Literal("m9g.xlarge"),
    Literal("m9g.2xlarge"),
    Literal("m9g.4xlarge"),
    Literal("m9g.8xlarge"),
  ]).annotate({ identifier: "EC2InstanceType" }),
);

export type EC2InstanceType = typeof EC2InstanceType.Type;

export const ResourceCreationLimitPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NewGameSessionsPerCreator: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PolicyPeriodInMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "ResourceCreationLimitPolicy" }),
);

export type ResourceCreationLimitPolicy =
  typeof ResourceCreationLimitPolicy.Type;

export const FleetType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ON_DEMAND"), Literal("SPOT")]).annotate({
    identifier: "FleetType",
  }),
);

export type FleetType = typeof FleetType.Type;

export const ComputeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EC2"), Literal("ANYWHERE")]).annotate({
    identifier: "ComputeType",
  }),
);

export type ComputeType = typeof ComputeType.Type;

export const InstanceRoleCredentialsProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("SHARED_CREDENTIAL_FILE").annotate({
      identifier: "InstanceRoleCredentialsProvider",
    }),
);

export type InstanceRoleCredentialsProvider =
  typeof InstanceRoleCredentialsProvider.Type;

export const FleetIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_13.annotate({ identifier: "FleetIdOrArn" }),
  ),
);

export type FleetIdOrArn = typeof FleetIdOrArn.Type;

export const FleetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_14.annotate({ identifier: "FleetArn" }),
  ),
);

export type FleetArn = typeof FleetArn.Type;

export const GameServerGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "GameServerGroupName" }),
  ),
);

export type GameServerGroupName = typeof GameServerGroupName.Type;

export const BalancingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SPOT_ONLY"),
    Literal("SPOT_PREFERRED"),
    Literal("ON_DEMAND_ONLY"),
  ]).annotate({ identifier: "BalancingStrategy" }),
);

export type BalancingStrategy = typeof BalancingStrategy.Type;

export const GameServerProtectionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NO_PROTECTION"), Literal("FULL_PROTECTION")]).annotate({
    identifier: "GameServerProtectionPolicy",
  }),
);

export type GameServerProtectionPolicy = typeof GameServerProtectionPolicy.Type;

export const VpcSubnet = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(15),
    isMaxCodePoints(24),
    schemaPattern_15.annotate({ identifier: "VpcSubnet" }),
  ),
);

export type VpcSubnet = typeof VpcSubnet.Type;

export const AliasIdOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_16.annotate({ identifier: "AliasIdOrArn" }),
  ),
);

export type AliasIdOrArn = typeof AliasIdOrArn.Type;

export const IdStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(48),
    schemaPattern_17.annotate({ identifier: "IdStringModel" }),
  ),
);

export type IdStringModel = typeof IdStringModel.Type;

export const LargeGameSessionData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(262144).annotate({ identifier: "LargeGameSessionData" }),
  ),
);

export type LargeGameSessionData = typeof LargeGameSessionData.Type;

export const LocationStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_18.annotate({ identifier: "LocationStringModel" }),
  ),
);

export type LocationStringModel = typeof LocationStringModel.Type;

export const GameSessionQueueName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_17.annotate({ identifier: "GameSessionQueueName" }),
  ),
);

export type GameSessionQueueName = typeof GameSessionQueueName.Type;

export const PlayerLatencyPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaximumIndividualPlayerLatencyMilliseconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PolicyDurationSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "PlayerLatencyPolicy" }),
);

export type PlayerLatencyPolicy = typeof PlayerLatencyPolicy.Type;

export const QueueCustomEventData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_19.annotate({ identifier: "QueueCustomEventData" }),
  ),
);

export type QueueCustomEventData = typeof QueueCustomEventData.Type;

export const QueueSnsArnStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(300),
    schemaPattern_20.annotate({ identifier: "QueueSnsArnStringModel" }),
  ),
);

export type QueueSnsArnStringModel = typeof QueueSnsArnStringModel.Type;

export const CustomInputLocationStringModel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(64),
      schemaPattern_21.annotate({
        identifier: "CustomInputLocationStringModel",
      }),
    ),
);

export type CustomInputLocationStringModel =
  typeof CustomInputLocationStringModel.Type;

export const ArnStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_22.annotate({ identifier: "ArnStringModel" }),
  ),
);

export type ArnStringModel = typeof ArnStringModel.Type;

export const MatchmakingRuleSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_23.annotate({ identifier: "MatchmakingRuleSetName" }),
  ),
);

export type MatchmakingRuleSetName = typeof MatchmakingRuleSetName.Type;

export const SnsArnStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(300),
    schemaPattern_24.annotate({ identifier: "SnsArnStringModel" }),
  ),
);

export type SnsArnStringModel = typeof SnsArnStringModel.Type;

export const CustomEventData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "CustomEventData" }),
  ),
);

export type CustomEventData = typeof CustomEventData.Type;

export const GameSessionData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "GameSessionData" }),
  ),
);

export type GameSessionData = typeof GameSessionData.Type;

export const BackfillMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AUTOMATIC"), Literal("MANUAL")]).annotate({
    identifier: "BackfillMode",
  }),
);

export type BackfillMode = typeof BackfillMode.Type;

export const FlexMatchMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDALONE"), Literal("WITH_QUEUE")]).annotate({
    identifier: "FlexMatchMode",
  }),
);

export type FlexMatchMode = typeof FlexMatchMode.Type;

export const RuleSetBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(65535).annotate({ identifier: "RuleSetBody" }),
  ),
);

export type RuleSetBody = typeof RuleSetBody.Type;

export const PlayerData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "PlayerData" }),
  ),
);

export type PlayerData = typeof PlayerData.Type;

export const ZipBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(5000000).annotate({ identifier: "ZipBlob" }),
  ),
);

export type ZipBlob = typeof ZipBlob.Type;

export const NodeJsVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(16),
    schemaPattern_25.annotate({ identifier: "NodeJsVersion" }),
  ),
);

export type NodeJsVersion = typeof NodeJsVersion.Type;

export const FleetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_26.annotate({ identifier: "FleetId" }),
  ),
);

export type FleetId = typeof FleetId.Type;

export const GameServerGroupDeleteOption = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("SAFE_DELETE"),
      Literal("FORCE_DELETE"),
      Literal("RETAIN"),
    ]).annotate({ identifier: "GameServerGroupDeleteOption" }),
);

export type GameServerGroupDeleteOption =
  typeof GameServerGroupDeleteOption.Type;

export const GameSessionQueueNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_27.annotate({ identifier: "GameSessionQueueNameOrArn" }),
  ),
);

export type GameSessionQueueNameOrArn = typeof GameSessionQueueNameOrArn.Type;

export const CustomLocationNameOrArnModel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_28.annotate({ identifier: "CustomLocationNameOrArnModel" }),
    ),
);

export type CustomLocationNameOrArnModel =
  typeof CustomLocationNameOrArnModel.Type;

export const MatchmakingConfigurationName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_29.annotate({ identifier: "MatchmakingConfigurationName" }),
    ),
);

export type MatchmakingConfigurationName =
  typeof MatchmakingConfigurationName.Type;

export const ComputeNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_30.annotate({ identifier: "ComputeNameOrArn" }),
  ),
);

export type ComputeNameOrArn = typeof ComputeNameOrArn.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_31.annotate({ identifier: "InstanceId" }),
  ),
);

export type InstanceId = typeof InstanceId.Type;

export const ContainerNameQueryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_32.annotate({ identifier: "ContainerNameQueryFilter" }),
  ),
);

export type ContainerNameQueryFilter = typeof ContainerNameQueryFilter.Type;

export const ContainerGroupDefinitionArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_33.annotate({ identifier: "ContainerGroupDefinitionArn" }),
    ),
);

export type ContainerGroupDefinitionArn =
  typeof ContainerGroupDefinitionArn.Type;

export const ComputeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_34.annotate({ identifier: "ComputeName" }),
  ),
);

export type ComputeName = typeof ComputeName.Type;

export const DeploymentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_8.annotate({ identifier: "DeploymentId" }),
  ),
);

export type DeploymentId = typeof DeploymentId.Type;

export const LocationUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Literal("PENDING_UPDATE").annotate({ identifier: "LocationUpdateStatus" }),
);

export type LocationUpdateStatus = typeof LocationUpdateStatus.Type;

export const GameServerInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(19),
    isMaxCodePoints(19),
    schemaPattern_35.annotate({ identifier: "GameServerInstanceId" }),
  ),
);

export type GameServerInstanceId = typeof GameServerInstanceId.Type;

export const PlayerSessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_36.annotate({ identifier: "PlayerSessionId" }),
  ),
);

export type PlayerSessionId = typeof PlayerSessionId.Type;

export const ScalingStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("UPDATE_REQUESTED"),
    Literal("UPDATING"),
    Literal("DELETE_REQUESTED"),
    Literal("DELETING"),
    Literal("DELETED"),
    Literal("ERROR"),
  ]).annotate({ identifier: "ScalingStatusType" }),
);

export type ScalingStatusType = typeof ScalingStatusType.Type;

export const ComputeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_37.annotate({ identifier: "ComputeArn" }),
  ),
);

export type ComputeArn = typeof ComputeArn.Type;

export const SessionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(400).annotate({ identifier: "SessionTarget" }),
  ),
);

export type SessionTarget = typeof SessionTarget.Type;

export const ComputeAuthToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "ComputeAuthToken" }),
  ),
);

export type ComputeAuthToken = typeof ComputeAuthToken.Type;

export const RoutingStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SIMPLE"), Literal("TERMINAL")]).annotate({
    identifier: "RoutingStrategyType",
  }),
);

export type RoutingStrategyType = typeof RoutingStrategyType.Type;

export const BuildStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INITIALIZED"), Literal("READY"), Literal("FAILED")]).annotate(
    { identifier: "BuildStatus" },
  ),
);

export type BuildStatus = typeof BuildStatus.Type;

export const ListComputeInputStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("IMPAIRED")]).annotate({
    identifier: "ListComputeInputStatus",
  }),
);

export type ListComputeInputStatus = typeof ListComputeInputStatus.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const LocationFilter = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS"), Literal("CUSTOM")]).annotate({
    identifier: "LocationFilter",
  }),
);

export type LocationFilter = typeof LocationFilter.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const ScalingAdjustmentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ChangeInCapacity"),
    Literal("ExactCapacity"),
    Literal("PercentChangeInCapacity"),
  ]).annotate({ identifier: "ScalingAdjustmentType" }),
);

export type ScalingAdjustmentType = typeof ScalingAdjustmentType.Type;

export const ComparisonOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GreaterThanOrEqualToThreshold"),
    Literal("GreaterThanThreshold"),
    Literal("LessThanThreshold"),
    Literal("LessThanOrEqualToThreshold"),
  ]).annotate({ identifier: "ComparisonOperatorType" }),
);

export type ComparisonOperatorType = typeof ComparisonOperatorType.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ActivatingGameSessions"),
    Literal("ActiveGameSessions"),
    Literal("ActiveInstances"),
    Literal("AvailableGameSessions"),
    Literal("AvailablePlayerSessions"),
    Literal("CurrentPlayerSessions"),
    Literal("IdleInstances"),
    Literal("PercentAvailableGameSessions"),
    Literal("PercentIdleInstances"),
    Literal("QueueDepth"),
    Literal("WaitTime"),
    Literal("ConcurrentActivatableGameSessions"),
  ]).annotate({ identifier: "MetricName" }),
);

export type MetricName = typeof MetricName.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RuleBased"), Literal("TargetBased")]).annotate({
    identifier: "PolicyType",
  }),
);

export type PolicyType = typeof PolicyType.Type;

export const TargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetValue: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TargetConfiguration" }),
);

export type TargetConfiguration = typeof TargetConfiguration.Type;

export const DnsNameInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_38.annotate({ identifier: "DnsNameInput" }),
  ),
);

export type DnsNameInput = typeof DnsNameInput.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_39.annotate({ identifier: "IpAddress" }),
  ),
);

export type IpAddress = typeof IpAddress.Type;

export const GameServerConnectionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "GameServerConnectionInfo" }),
  ),
);

export type GameServerConnectionInfo = typeof GameServerConnectionInfo.Type;

export const GameServerGroupAction = /* @__PURE__ */ initializeSchema(() =>
  Literal("REPLACE_INSTANCE_TYPES").annotate({
    identifier: "GameServerGroupAction",
  }),
);

export type GameServerGroupAction = typeof GameServerGroupAction.Type;

export const FleetAction = /* @__PURE__ */ initializeSchema(() =>
  Literal("AUTO_SCALING").annotate({ identifier: "FleetAction" }),
);

export type FleetAction = typeof FleetAction.Type;

export const TerminationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TRIGGER_ON_PROCESS_TERMINATE"),
    Literal("FORCE_TERMINATE"),
  ]).annotate({ identifier: "TerminationMode" }),
);

export type TerminationMode = typeof TerminationMode.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ContainerFleetRemoveAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("PER_INSTANCE_CONTAINER_GROUP_DEFINITION").annotate({
      identifier: "ContainerFleetRemoveAttribute",
    }),
);

export type ContainerFleetRemoveAttribute =
  typeof ContainerFleetRemoveAttribute.Type;

export const ContainerGroupDefinitionRemoveAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("TOTAL_VCPU_LIMIT").annotate({
      identifier: "ContainerGroupDefinitionRemoveAttribute",
    }),
  );

export type ContainerGroupDefinitionRemoveAttribute =
  typeof ContainerGroupDefinitionRemoveAttribute.Type;

export const GameServerUtilizationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("AVAILABLE"), Literal("UTILIZED")]).annotate({
      identifier: "GameServerUtilizationStatus",
    }),
);

export type GameServerUtilizationStatus =
  typeof GameServerUtilizationStatus.Type;

export const GameServerHealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Literal("HEALTHY").annotate({ identifier: "GameServerHealthCheck" }),
);

export type GameServerHealthCheck = typeof GameServerHealthCheck.Type;

export const PlayerSessionCreationPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ACCEPT_ALL"), Literal("DENY_ALL")]).annotate({
      identifier: "PlayerSessionCreationPolicy",
    }),
);

export type PlayerSessionCreationPolicy =
  typeof PlayerSessionCreationPolicy.Type;

export const FilterInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("DRAINING")]).annotate({
    identifier: "FilterInstanceStatus",
  }),
);

export type FilterInstanceStatus = typeof FilterInstanceStatus.Type;

export const GameServerGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_40.annotate({ identifier: "GameServerGroupArn" }),
  ),
);

export type GameServerGroupArn = typeof GameServerGroupArn.Type;

export const GameServerClaimStatus = /* @__PURE__ */ initializeSchema(() =>
  Literal("CLAIMED").annotate({ identifier: "GameServerClaimStatus" }),
);

export type GameServerClaimStatus = typeof GameServerClaimStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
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
  Union([Literal("TCP"), Literal("UDP")]).annotate({
    identifier: "IpProtocol",
  }),
);

export type IpProtocol = typeof IpProtocol.Type;

export const LogDestination = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("CLOUDWATCH"), Literal("S3")]).annotate({
    identifier: "LogDestination",
  }),
);

export type LogDestination = typeof LogDestination.Type;

export const LogGroupArnStringModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_46.annotate({ identifier: "LogGroupArnStringModel" }),
  ),
);

export type LogGroupArnStringModel = typeof LogGroupArnStringModel.Type;

export const ContainerFleetStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("ACTIVATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("EXPIRED"),
  ]).annotate({ identifier: "ContainerFleetStatus" }),
);

export type ContainerFleetStatus = typeof ContainerFleetStatus.Type;

export const NonZeroAnd128MaxAsciiString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8.annotate({ identifier: "NonZeroAnd128MaxAsciiString" }),
    ),
);

export type NonZeroAnd128MaxAsciiString =
  typeof NonZeroAnd128MaxAsciiString.Type;

export const ImageUriString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_47.annotate({ identifier: "ImageUriString" }),
  ),
);

export type ImageUriString = typeof ImageUriString.Type;

export const ContainerGroupDefinitionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("READY"), Literal("COPYING"), Literal("FAILED")]).annotate({
      identifier: "ContainerGroupDefinitionStatus",
    }),
);

export type ContainerGroupDefinitionStatus =
  typeof ContainerGroupDefinitionStatus.Type;

export const CertificateType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DISABLED"), Literal("GENERATED")]).annotate({
    identifier: "CertificateType",
  }),
);

export type CertificateType = typeof CertificateType.Type;

export const NonNegativeLimitedLengthDouble = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(11),
      schemaPattern_48.annotate({
        identifier: "NonNegativeLimitedLengthDouble",
      }),
    ),
);

export type NonNegativeLimitedLengthDouble =
  typeof NonNegativeLimitedLengthDouble.Type;

export const GameServerIpProtocolSupported = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("IPv4"), Literal("DUAL_STACK")]).annotate({
      identifier: "GameServerIpProtocolSupported",
    }),
);

export type GameServerIpProtocolSupported =
  typeof GameServerIpProtocolSupported.Type;

export const FleetStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NEW"),
    Literal("DOWNLOADING"),
    Literal("VALIDATING"),
    Literal("BUILDING"),
    Literal("ACTIVATING"),
    Literal("ACTIVE"),
    Literal("DELETING"),
    Literal("ERROR"),
    Literal("TERMINATED"),
    Literal("NOT_FOUND"),
    Literal("EXPIRED"),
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
  Union([Literal("DISABLED"), Literal("ENABLED")]).annotate({
    identifier: "PlayerGatewayStatus",
  }),
);

export type PlayerGatewayStatus = typeof PlayerGatewayStatus.Type;

export const LaunchTemplateId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_51.annotate({ identifier: "LaunchTemplateId" }),
  ),
);

export type LaunchTemplateId = typeof LaunchTemplateId.Type;

export const LaunchTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(128),
    schemaPattern_52.annotate({ identifier: "LaunchTemplateName" }),
  ),
);

export type LaunchTemplateName = typeof LaunchTemplateName.Type;

export const LaunchTemplateVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_51.annotate({ identifier: "LaunchTemplateVersion" }),
  ),
);

export type LaunchTemplateVersion = typeof LaunchTemplateVersion.Type;

export const GameServerGroupInstanceType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("c4.large"),
      Literal("c4.xlarge"),
      Literal("c4.2xlarge"),
      Literal("c4.4xlarge"),
      Literal("c4.8xlarge"),
      Literal("c5.large"),
      Literal("c5.xlarge"),
      Literal("c5.2xlarge"),
      Literal("c5.4xlarge"),
      Literal("c5.9xlarge"),
      Literal("c5.12xlarge"),
      Literal("c5.18xlarge"),
      Literal("c5.24xlarge"),
      Literal("c5a.large"),
      Literal("c5a.xlarge"),
      Literal("c5a.2xlarge"),
      Literal("c5a.4xlarge"),
      Literal("c5a.8xlarge"),
      Literal("c5a.12xlarge"),
      Literal("c5a.16xlarge"),
      Literal("c5a.24xlarge"),
      Literal("c6g.medium"),
      Literal("c6g.large"),
      Literal("c6g.xlarge"),
      Literal("c6g.2xlarge"),
      Literal("c6g.4xlarge"),
      Literal("c6g.8xlarge"),
      Literal("c6g.12xlarge"),
      Literal("c6g.16xlarge"),
      Literal("r4.large"),
      Literal("r4.xlarge"),
      Literal("r4.2xlarge"),
      Literal("r4.4xlarge"),
      Literal("r4.8xlarge"),
      Literal("r4.16xlarge"),
      Literal("r5.large"),
      Literal("r5.xlarge"),
      Literal("r5.2xlarge"),
      Literal("r5.4xlarge"),
      Literal("r5.8xlarge"),
      Literal("r5.12xlarge"),
      Literal("r5.16xlarge"),
      Literal("r5.24xlarge"),
      Literal("r5a.large"),
      Literal("r5a.xlarge"),
      Literal("r5a.2xlarge"),
      Literal("r5a.4xlarge"),
      Literal("r5a.8xlarge"),
      Literal("r5a.12xlarge"),
      Literal("r5a.16xlarge"),
      Literal("r5a.24xlarge"),
      Literal("r6g.medium"),
      Literal("r6g.large"),
      Literal("r6g.xlarge"),
      Literal("r6g.2xlarge"),
      Literal("r6g.4xlarge"),
      Literal("r6g.8xlarge"),
      Literal("r6g.12xlarge"),
      Literal("r6g.16xlarge"),
      Literal("m4.large"),
      Literal("m4.xlarge"),
      Literal("m4.2xlarge"),
      Literal("m4.4xlarge"),
      Literal("m4.10xlarge"),
      Literal("m5.large"),
      Literal("m5.xlarge"),
      Literal("m5.2xlarge"),
      Literal("m5.4xlarge"),
      Literal("m5.8xlarge"),
      Literal("m5.12xlarge"),
      Literal("m5.16xlarge"),
      Literal("m5.24xlarge"),
      Literal("m5a.large"),
      Literal("m5a.xlarge"),
      Literal("m5a.2xlarge"),
      Literal("m5a.4xlarge"),
      Literal("m5a.8xlarge"),
      Literal("m5a.12xlarge"),
      Literal("m5a.16xlarge"),
      Literal("m5a.24xlarge"),
      Literal("m6g.medium"),
      Literal("m6g.large"),
      Literal("m6g.xlarge"),
      Literal("m6g.2xlarge"),
      Literal("m6g.4xlarge"),
      Literal("m6g.8xlarge"),
      Literal("m6g.12xlarge"),
      Literal("m6g.16xlarge"),
    ]).annotate({ identifier: "GameServerGroupInstanceType" }),
);

export type GameServerGroupInstanceType =
  typeof GameServerGroupInstanceType.Type;

export const WeightedCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(3),
    schemaPattern_53.annotate({ identifier: "WeightedCapacity" }),
  ),
);

export type WeightedCapacity = typeof WeightedCapacity.Type;

export const TargetTrackingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TargetValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "TargetTrackingConfiguration" }),
);

export type TargetTrackingConfiguration =
  typeof TargetTrackingConfiguration.Type;

export const AutoScalingGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_54.annotate({ identifier: "AutoScalingGroupArn" }),
  ),
);

export type AutoScalingGroupArn = typeof AutoScalingGroupArn.Type;

export const GameServerGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NEW"),
    Literal("ACTIVATING"),
    Literal("ACTIVE"),
    Literal("DELETE_SCHEDULED"),
    Literal("DELETING"),
    Literal("DELETED"),
    Literal("ERROR"),
  ]).annotate({ identifier: "GameServerGroupStatus" }),
);

export type GameServerGroupStatus = typeof GameServerGroupStatus.Type;

export const GamePropertyKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(32).annotate({ identifier: "GamePropertyKey" }),
  ),
);

export type GamePropertyKey = typeof GamePropertyKey.Type;

export const GamePropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(96).annotate({ identifier: "GamePropertyValue" }),
  ),
);

export type GamePropertyValue = typeof GamePropertyValue.Type;

export const GameSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("ACTIVATING"),
    Literal("TERMINATED"),
    Literal("TERMINATING"),
    Literal("ERROR"),
  ]).annotate({ identifier: "GameSessionStatus" }),
);

export type GameSessionStatus = typeof GameSessionStatus.Type;

export const GameSessionStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INTERRUPTED"),
    Literal("TRIGGERED_ON_PROCESS_TERMINATE"),
    Literal("FORCE_TERMINATED"),
  ]).annotate({ identifier: "GameSessionStatusReason" }),
);

export type GameSessionStatusReason = typeof GameSessionStatusReason.Type;

export const MatchmakerData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(390000).annotate({ identifier: "MatchmakerData" }),
  ),
);

export type MatchmakerData = typeof MatchmakerData.Type;

export const PriorityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LATENCY"),
    Literal("COST"),
    Literal("DESTINATION"),
    Literal("LOCATION"),
  ]).annotate({ identifier: "PriorityType" }),
);

export type PriorityType = typeof PriorityType.Type;

export const GameSessionQueueArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_55.annotate({ identifier: "GameSessionQueueArn" }),
  ),
);

export type GameSessionQueueArn = typeof GameSessionQueueArn.Type;

export const LocationArnModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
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
  Union([
    Literal("RESERVED"),
    Literal("ACTIVE"),
    Literal("COMPLETED"),
    Literal("TIMEDOUT"),
  ]).annotate({ identifier: "PlayerSessionStatus" }),
);

export type PlayerSessionStatus = typeof PlayerSessionStatus.Type;

export const ComputeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("ACTIVE"),
    Literal("TERMINATING"),
    Literal("IMPAIRED"),
  ]).annotate({ identifier: "ComputeStatus" }),
);

export type ComputeStatus = typeof ComputeStatus.Type;

export const GameLiftServiceSdkEndpointOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "GameLiftServiceSdkEndpointOutput",
      }),
    ),
  );

export type GameLiftServiceSdkEndpointOutput =
  typeof GameLiftServiceSdkEndpointOutput.Type;

export const GameLiftAgentEndpointOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "GameLiftAgentEndpointOutput",
      }),
    ),
);

export type GameLiftAgentEndpointOutput =
  typeof GameLiftAgentEndpointOutput.Type;

export const EC2InstanceCounts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DESIRED: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MINIMUM: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MAXIMUM: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PENDING: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ACTIVE: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    IDLE: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TERMINATING: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "EC2InstanceCounts" }),
);

export type EC2InstanceCounts = typeof EC2InstanceCounts.Type;

export const GameServerContainerGroupCounts = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PENDING: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ACTIVE: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      IDLE: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TERMINATING: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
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
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_22.annotate({ identifier: "FleetBinaryArn" }),
  ),
);

export type FleetBinaryArn = typeof FleetBinaryArn.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("IMPAIRED"),
    Literal("COMPLETE"),
    Literal("ROLLBACK_IN_PROGRESS"),
    Literal("ROLLBACK_COMPLETE"),
    Literal("CANCELLED"),
    Literal("PENDING"),
  ]).annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const EventCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GENERIC_EVENT"),
    Literal("FLEET_CREATED"),
    Literal("FLEET_DELETED"),
    Literal("FLEET_EXPIRED"),
    Literal("FLEET_SCALING_EVENT"),
    Literal("FLEET_STATE_DOWNLOADING"),
    Literal("FLEET_STATE_VALIDATING"),
    Literal("FLEET_STATE_BUILDING"),
    Literal("FLEET_STATE_ACTIVATING"),
    Literal("FLEET_STATE_ACTIVE"),
    Literal("FLEET_STATE_ERROR"),
    Literal("FLEET_STATE_PENDING"),
    Literal("FLEET_STATE_CREATING"),
    Literal("FLEET_STATE_CREATED"),
    Literal("FLEET_STATE_UPDATING"),
    Literal("FLEET_INITIALIZATION_FAILED"),
    Literal("FLEET_BINARY_DOWNLOAD_FAILED"),
    Literal("FLEET_VALIDATION_LAUNCH_PATH_NOT_FOUND"),
    Literal("FLEET_VALIDATION_EXECUTABLE_RUNTIME_FAILURE"),
    Literal("FLEET_VALIDATION_TIMED_OUT"),
    Literal("FLEET_ACTIVATION_FAILED"),
    Literal("FLEET_ACTIVATION_FAILED_NO_INSTANCES"),
    Literal("FLEET_NEW_GAME_SESSION_PROTECTION_POLICY_UPDATED"),
    Literal("SERVER_PROCESS_INVALID_PATH"),
    Literal("SERVER_PROCESS_SDK_INITIALIZATION_TIMEOUT"),
    Literal("SERVER_PROCESS_PROCESS_READY_TIMEOUT"),
    Literal("SERVER_PROCESS_CRASHED"),
    Literal("SERVER_PROCESS_TERMINATED_UNHEALTHY"),
    Literal("SERVER_PROCESS_FORCE_TERMINATED"),
    Literal("SERVER_PROCESS_PROCESS_EXIT_TIMEOUT"),
    Literal("SERVER_PROCESS_SDK_INITIALIZATION_FAILED"),
    Literal("SERVER_PROCESS_MISCONFIGURED_CONTAINER_PORT"),
    Literal("GAME_SESSION_ACTIVATION_TIMEOUT"),
    Literal("FLEET_CREATION_EXTRACTING_BUILD"),
    Literal("FLEET_CREATION_RUNNING_INSTALLER"),
    Literal("FLEET_CREATION_VALIDATING_RUNTIME_CONFIG"),
    Literal("FLEET_VPC_PEERING_SUCCEEDED"),
    Literal("FLEET_VPC_PEERING_FAILED"),
    Literal("FLEET_VPC_PEERING_DELETED"),
    Literal("INSTANCE_INTERRUPTED"),
    Literal("INSTANCE_RECYCLED"),
    Literal("INSTANCE_REPLACED_UNHEALTHY"),
    Literal("FLEET_CREATION_COMPLETED_INSTALLER"),
    Literal("FLEET_CREATION_FAILED_INSTALLER"),
    Literal("COMPUTE_LOG_UPLOAD_FAILED"),
    Literal("GAME_SERVER_CONTAINER_GROUP_CRASHED"),
    Literal("PER_INSTANCE_CONTAINER_GROUP_CRASHED"),
    Literal("GAME_SERVER_CONTAINER_GROUP_REPLACED_UNHEALTHY"),
    Literal("LOCATION_STATE_PENDING"),
    Literal("LOCATION_STATE_CREATING"),
    Literal("LOCATION_STATE_CREATED"),
    Literal("LOCATION_STATE_ACTIVATING"),
    Literal("LOCATION_STATE_ACTIVE"),
    Literal("LOCATION_STATE_UPDATING"),
    Literal("LOCATION_STATE_ERROR"),
    Literal("LOCATION_STATE_DELETING"),
    Literal("LOCATION_STATE_DELETED"),
  ]).annotate({ identifier: "EventCode" }),
);

export type EventCode = typeof EventCode.Type;

export const GameServerInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("DRAINING"),
    Literal("SPOT_TERMINATING"),
  ]).annotate({ identifier: "GameServerInstanceStatus" }),
);

export type GameServerInstanceStatus = typeof GameServerInstanceStatus.Type;

export const GameSessionPlacementState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("FULFILLED"),
    Literal("CANCELLED"),
    Literal("TIMED_OUT"),
    Literal("FAILED"),
  ]).annotate({ identifier: "GameSessionPlacementState" }),
);

export type GameSessionPlacementState = typeof GameSessionPlacementState.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("ACTIVE"),
    Literal("TERMINATING"),
  ]).annotate({ identifier: "InstanceStatus" }),
);

export type InstanceStatus = typeof InstanceStatus.Type;

export const MatchmakingConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CANCELLED"),
      Literal("COMPLETED"),
      Literal("FAILED"),
      Literal("PLACING"),
      Literal("QUEUED"),
      Literal("REQUIRES_ACCEPTANCE"),
      Literal("SEARCHING"),
      Literal("TIMED_OUT"),
    ]).annotate({ identifier: "MatchmakingConfigurationStatus" }),
);

export type MatchmakingConfigurationStatus =
  typeof MatchmakingConfigurationStatus.Type;

export const MaxString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "MaxString" }),
  ),
);

export type MaxString = typeof MaxString.Type;

export const PlacementFallbackStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DEFAULT_AFTER_SINGLE_PASS"), Literal("NONE")]).annotate({
    identifier: "PlacementFallbackStrategy",
  }),
);

export type PlacementFallbackStrategy = typeof PlacementFallbackStrategy.Type;

export const LatencyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ).check(
    isPropertyNames(Schema_String.check(isMinLength(1))).annotate({
      identifier: "LatencyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LatencyMap = typeof LatencyMap.Type;

export const DeploymentProtectionStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("WITH_PROTECTION"), Literal("IGNORE_PROTECTION")]).annotate({
      identifier: "DeploymentProtectionStrategy",
    }),
);

export type DeploymentProtectionStrategy =
  typeof DeploymentProtectionStrategy.Type;

export const DeploymentImpairmentStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("MAINTAIN"), Literal("ROLLBACK")]).annotate({
      identifier: "DeploymentImpairmentStrategy",
    }),
);

export type DeploymentImpairmentStrategy =
  typeof DeploymentImpairmentStrategy.Type;

export const ZeroCapacityStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MANUAL"), Literal("SCALE_TO_AND_FROM_ZERO")]).annotate({
    identifier: "ZeroCapacityStrategy",
  }),
);

export type ZeroCapacityStrategy = typeof ZeroCapacityStrategy.Type;

export const LogDeliveryDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CLOUDWATCH"), Literal("S3"), Literal("FIREHOSE")]).annotate({
    identifier: "LogDeliveryDestinationType",
  }),
);

export type LogDeliveryDestinationType = typeof LogDeliveryDestinationType.Type;

export const DeliveryDestinationArnStringModel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_59.annotate({
        identifier: "DeliveryDestinationArnStringModel",
      }),
    ),
  );

export type DeliveryDestinationArnStringModel =
  typeof DeliveryDestinationArnStringModel.Type;

export const ContainerFleetLocationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PENDING"),
      Literal("CREATING"),
      Literal("CREATED"),
      Literal("ACTIVATING"),
      Literal("ACTIVE"),
      Literal("UPDATING"),
      Literal("DELETING"),
      Literal("EXPIRED"),
    ]).annotate({ identifier: "ContainerFleetLocationStatus" }),
);

export type ContainerFleetLocationStatus =
  typeof ContainerFleetLocationStatus.Type;

export const ContainerDependencyCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("START"),
      Literal("COMPLETE"),
      Literal("SUCCESS"),
      Literal("HEALTHY"),
    ]).annotate({ identifier: "ContainerDependencyCondition" }),
);

export type ContainerDependencyCondition =
  typeof ContainerDependencyCondition.Type;

export const InstancePathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_60.annotate({ identifier: "InstancePathString" }),
  ),
);

export type InstancePathString = typeof InstancePathString.Type;

export const ContainerPathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_61.annotate({ identifier: "ContainerPathString" }),
  ),
);

export type ContainerPathString = typeof ContainerPathString.Type;

export const ContainerMountPointAccessLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("READ_ONLY"), Literal("READ_AND_WRITE")]).annotate({
      identifier: "ContainerMountPointAccessLevel",
    }),
);

export type ContainerMountPointAccessLevel =
  typeof ContainerMountPointAccessLevel.Type;

export const NonZeroAnd255MaxString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "NonZeroAnd255MaxString" }),
  ),
);

export type NonZeroAnd255MaxString = typeof NonZeroAnd255MaxString.Type;

export const LinuxCapability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AUDIT_CONTROL"),
    Literal("AUDIT_WRITE"),
    Literal("BLOCK_SUSPEND"),
    Literal("CHOWN"),
    Literal("DAC_OVERRIDE"),
    Literal("DAC_READ_SEARCH"),
    Literal("FOWNER"),
    Literal("FSETID"),
    Literal("IPC_LOCK"),
    Literal("IPC_OWNER"),
    Literal("KILL"),
    Literal("LEASE"),
    Literal("LINUX_IMMUTABLE"),
    Literal("MAC_ADMIN"),
    Literal("MAC_OVERRIDE"),
    Literal("MKNOD"),
    Literal("NET_ADMIN"),
    Literal("NET_BIND_SERVICE"),
    Literal("NET_BROADCAST"),
    Literal("NET_RAW"),
    Literal("SETFCAP"),
    Literal("SETGID"),
    Literal("SETPCAP"),
    Literal("SETUID"),
    Literal("SYS_ADMIN"),
    Literal("SYS_BOOT"),
    Literal("SYS_CHROOT"),
    Literal("SYS_MODULE"),
    Literal("SYS_NICE"),
    Literal("SYS_PACCT"),
    Literal("SYS_PTRACE"),
    Literal("SYS_RAWIO"),
    Literal("SYS_RESOURCE"),
    Literal("SYS_TIME"),
    Literal("SYS_TTY_CONFIG"),
    Literal("SYSLOG"),
    Literal("WAKE_ALARM"),
  ]).annotate({ identifier: "LinuxCapability" }),
);

export type LinuxCapability = typeof LinuxCapability.Type;

export const Sha256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_62.annotate({ identifier: "Sha256" })),
);

export type Sha256 = typeof Sha256.Type;

export const PlayerAttributeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "PlayerAttributeString" }),
  ),
);

export type PlayerAttributeString = typeof PlayerAttributeString.Type;

export const PlayerAttributeStringDoubleMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ).annotate({
        identifier: "PlayerAttributeStringDoubleMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PlayerAttributeStringDoubleMap =
  typeof PlayerAttributeStringDoubleMap.Type;

export const DescribeMatchmakingInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TicketIds: Schema_Array(MatchmakingIdStringModel),
  }),
);

export type DescribeMatchmakingInput = typeof DescribeMatchmakingInput.Type;

export const StopMatchmakingInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TicketId: MatchmakingIdStringModel,
  }),
);

export type StopMatchmakingInput = typeof StopMatchmakingInput.Type;

export const AcceptMatchInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TicketId: MatchmakingIdStringModel,
    PlayerIds: Schema_Array(PlayerId).annotate({ format: "password" }),
    AcceptanceType: AcceptanceType,
  }),
);

export type AcceptMatchInput = typeof AcceptMatchInput.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(NonEmptyString),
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
  Struct({
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonEmptyString),
  }),
);

export type ListScriptsInput = typeof ListScriptsInput.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: optionalKey(NonEmptyString),
    Key: optionalKey(NonEmptyString),
    RoleArn: optionalKey(NonEmptyString),
    ObjectVersion: optionalKey(NonEmptyString),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const AwsCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessKeyId: optionalKey(NonEmptyString),
    SecretAccessKey: optionalKey(NonEmptyString),
    SessionToken: optionalKey(NonEmptyString),
  }).annotate({ identifier: "AwsCredentials", format: "password" }),
);

export type AwsCredentials = typeof AwsCredentials.Type;

export const InstanceCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: optionalKey(NonEmptyString),
    Secret: optionalKey(NonEmptyString),
  }).annotate({ identifier: "InstanceCredentials", format: "password" }),
);

export type InstanceCredentials = typeof InstanceCredentials.Type;

export const DescribeGameServerGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GameServerGroupName: GameServerGroupNameOrArn,
    }),
);

export type DescribeGameServerGroupInput =
  typeof DescribeGameServerGroupInput.Type;

export const DeregisterGameServerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    GameServerId: GameServerId,
  }),
);

export type DeregisterGameServerInput = typeof DeregisterGameServerInput.Type;

export const DescribeGameServerInput = DeregisterGameServerInput;

export type DescribeGameServerInput = typeof DescribeGameServerInput.Type;

export const CreateVpcPeeringAuthorizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
  Struct({
    PreSignedUrl: optionalKey(NonZeroAndMaxString),
  }).annotate({ format: "password" }),
);

export type GetGameSessionLogUrlOutput = typeof GetGameSessionLogUrlOutput.Type;

export const ListGameServerGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListGameServerGroupsInput = typeof ListGameServerGroupsInput.Type;

export const PutScalingPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(NonZeroAndMaxString),
  }),
);

export type PutScalingPolicyOutput = typeof PutScalingPolicyOutput.Type;

export const VpcPeeringAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameLiftAwsAccountId: optionalKey(NonZeroAndMaxString),
    PeerVpcAwsAccountId: optionalKey(NonZeroAndMaxString),
    PeerVpcId: optionalKey(NonZeroAndMaxString),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpirationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "VpcPeeringAuthorization" }),
);

export type VpcPeeringAuthorization = typeof VpcPeeringAuthorization.Type;

export const PlayerLatency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlayerId: optionalKey(PlayerId),
    RegionIdentifier: optionalKey(NonZeroAndMaxString),
    LatencyInMilliseconds: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PlayerLatency" }),
);

export type PlayerLatency = typeof PlayerLatency.Type;

export const VpcPeeringConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(NonZeroAndMaxString),
    Message: optionalKey(NonZeroAndMaxString),
  }).annotate({ identifier: "VpcPeeringConnectionStatus" }),
);

export type VpcPeeringConnectionStatus = typeof VpcPeeringConnectionStatus.Type;

export const UDPEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Domain: optionalKey(NonZeroAndMaxString),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "UDPEndpoint" }),
);

export type UDPEndpoint = typeof UDPEndpoint.Type;

export const DeleteContainerGroupDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: ContainerGroupDefinitionNameOrArn,
      VersionNumber: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      VersionCountToRetain: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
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
    Struct({
      Name: ContainerGroupDefinitionNameOrArn,
      VersionNumber: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
  );

export type DescribeContainerGroupDefinitionInput =
  typeof DescribeContainerGroupDefinitionInput.Type;

export const ListContainerFleetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerGroupDefinitionName: optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListContainerFleetsInput = typeof ListContainerFleetsInput.Type;

export const ListContainerGroupDefinitionVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: ContainerGroupDefinitionNameOrArn,
      Limit: optionalKey(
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
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type ListContainerGroupDefinitionVersionsInput =
  typeof ListContainerGroupDefinitionVersionsInput.Type;

export const ListContainerGroupDefinitionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerGroupType: optionalKey(ContainerGroupType),
      Limit: optionalKey(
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
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type ListContainerGroupDefinitionsInput =
  typeof ListContainerGroupDefinitionsInput.Type;

export const DeleteBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    BuildId: BuildIdOrArn,
    Name: optionalKey(NonZeroAndMaxString),
    Version: optionalKey(NonZeroAndMaxString),
  }),
);

export type UpdateBuildInput = typeof UpdateBuildInput.Type;

export const DeleteScriptInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScriptId: ScriptIdOrArn,
  }),
);

export type DeleteScriptInput = typeof DeleteScriptInput.Type;

export const DescribeScriptInput = DeleteScriptInput;

export type DescribeScriptInput = typeof DescribeScriptInput.Type;

export const ListFleetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BuildId: optionalKey(BuildIdOrArn),
    ScriptId: optionalKey(ScriptIdOrArn),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListFleetsInput = typeof ListFleetsInput.Type;

export const ServerProcess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LaunchPath: LaunchPathStringModel,
    Parameters: optionalKey(LaunchParametersStringModel),
    ConcurrentExecutions: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "ServerProcess" }),
);

export type ServerProcess = typeof ServerProcess.Type;

export const DeleteContainerFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
  }),
);

export type DeleteContainerFleetInput = typeof DeleteContainerFleetInput.Type;

export const DeleteFleetInput = DeleteContainerFleetInput;

export type DeleteFleetInput = typeof DeleteFleetInput.Type;

export const DeleteScalingPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      FleetIds: optionalKey(Schema_Array(FleetIdOrArn).check(isMinLength(1))),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeFleetAttributesInput =
  typeof DescribeFleetAttributesInput.Type;

export const DescribeFleetCapacityInput = DescribeFleetAttributesInput;

export type DescribeFleetCapacityInput = typeof DescribeFleetCapacityInput.Type;

export const DescribeFleetEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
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
  Struct({
    FleetId: optionalKey(FleetIdOrArn),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListFleetDeploymentsInput = typeof ListFleetDeploymentsInput.Type;

export const DeleteAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      PlacementId: IdStringModel,
    }),
  );

export type DescribeGameSessionPlacementInput =
  typeof DescribeGameSessionPlacementInput.Type;

export const StopGameSessionPlacementInput = DescribeGameSessionPlacementInput;

export type StopGameSessionPlacementInput =
  typeof StopGameSessionPlacementInput.Type;

export const DeleteFleetLocationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    Locations: Schema_Array(LocationStringModel).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }),
);

export type DeleteFleetLocationsInput = typeof DeleteFleetLocationsInput.Type;

export const DescribeEC2InstanceLimitsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EC2InstanceType: optionalKey(EC2InstanceType),
      Location: optionalKey(LocationStringModel),
    }),
);

export type DescribeEC2InstanceLimitsInput =
  typeof DescribeEC2InstanceLimitsInput.Type;

export const DescribeFleetLocationAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FleetId: FleetIdOrArn,
      Locations: optionalKey(
        Schema_Array(LocationStringModel).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeFleetLocationAttributesInput =
  typeof DescribeFleetLocationAttributesInput.Type;

export const DescribeFleetLocationCapacityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      FleetId: FleetIdOrArn,
      Location: optionalKey(LocationStringModel),
    }),
);

export type DescribeFleetPortSettingsInput =
  typeof DescribeFleetPortSettingsInput.Type;

export const SearchGameSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetIdOrArn),
    AliasId: optionalKey(AliasIdOrArn),
    Location: optionalKey(LocationStringModel),
    FilterExpression: optionalKey(NonZeroAndMaxString),
    SortExpression: optionalKey(NonZeroAndMaxString),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type SearchGameSessionsInput = typeof SearchGameSessionsInput.Type;

export const LocationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Location: LocationStringModel,
  }).annotate({ identifier: "LocationConfiguration" }),
);

export type LocationConfiguration = typeof LocationConfiguration.Type;

export const FilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowedLocations: optionalKey(
      Schema_Array(LocationStringModel).check(isMinLength(1), isMaxLength(100)),
    ),
  }).annotate({ identifier: "FilterConfiguration" }),
);

export type FilterConfiguration = typeof FilterConfiguration.Type;

export const EC2InstanceLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EC2InstanceType: optionalKey(EC2InstanceType),
    CurrentInstances: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    InstanceLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Location: optionalKey(LocationStringModel),
  }).annotate({ identifier: "EC2InstanceLimit" }),
);

export type EC2InstanceLimit = typeof EC2InstanceLimit.Type;

export const DescribeGameSessionDetailsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetId: optionalKey(FleetIdOrArn),
      GameSessionId: optionalKey(ArnStringModel),
      AliasId: optionalKey(AliasIdOrArn),
      Location: optionalKey(LocationStringModel),
      StatusFilter: optionalKey(NonZeroAndMaxString),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeGameSessionDetailsInput =
  typeof DescribeGameSessionDetailsInput.Type;

export const DescribeGameSessionsInput = DescribeGameSessionDetailsInput;

export type DescribeGameSessionsInput = typeof DescribeGameSessionsInput.Type;

export const GetGameSessionLogUrlInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameSessionId: ArnStringModel,
  }),
);

export type GetGameSessionLogUrlInput = typeof GetGameSessionLogUrlInput.Type;

export const GetPlayerConnectionDetailsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GameSessionId: ArnStringModel,
      PlayerIds: Schema_Array(PlayerId)
        .annotate({ format: "password" })
        .check(isMinLength(1), isMaxLength(25)),
    }),
);

export type GetPlayerConnectionDetailsInput =
  typeof GetPlayerConnectionDetailsInput.Type;

export const GameSessionQueueDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DestinationArn: optionalKey(ArnStringModel),
    }).annotate({ identifier: "GameSessionQueueDestination" }),
);

export type GameSessionQueueDestination =
  typeof GameSessionQueueDestination.Type;

export const DeleteMatchmakingRuleSetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: MatchmakingRuleSetName,
    }),
);

export type DeleteMatchmakingRuleSetInput =
  typeof DeleteMatchmakingRuleSetInput.Type;

export const DescribeMatchmakingRuleSetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Names: optionalKey(
        Schema_Array(MatchmakingRuleSetName).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeMatchmakingRuleSetsInput =
  typeof DescribeMatchmakingRuleSetsInput.Type;

export const ValidateMatchmakingRuleSetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RuleSetBody: RuleSetBody,
    }),
);

export type ValidateMatchmakingRuleSetInput =
  typeof ValidateMatchmakingRuleSetInput.Type;

export const CreatePlayerSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameSessionId: ArnStringModel,
    PlayerId: PlayerId,
    PlayerData: optionalKey(PlayerData),
  }),
);

export type CreatePlayerSessionInput = typeof CreatePlayerSessionInput.Type;

export const PlayerDataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PlayerData).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).annotate({
      identifier: "PlayerDataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PlayerDataMap = typeof PlayerDataMap.Type;

export const DesiredPlayerSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlayerId: optionalKey(PlayerId),
    PlayerData: optionalKey(PlayerData),
  }).annotate({ identifier: "DesiredPlayerSession" }),
);

export type DesiredPlayerSession = typeof DesiredPlayerSession.Type;

export const CreateVpcPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetId: FleetId,
      PeerVpcAwsAccountId: NonZeroAndMaxString,
      PeerVpcId: NonZeroAndMaxString,
    }),
);

export type CreateVpcPeeringConnectionInput =
  typeof CreateVpcPeeringConnectionInput.Type;

export const DeleteVpcPeeringConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetId: FleetId,
      VpcPeeringConnectionId: NonZeroAndMaxString,
    }),
);

export type DeleteVpcPeeringConnectionInput =
  typeof DeleteVpcPeeringConnectionInput.Type;

export const DescribeVpcPeeringConnectionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FleetId: optionalKey(FleetId),
    }),
  );

export type DescribeVpcPeeringConnectionsInput =
  typeof DescribeVpcPeeringConnectionsInput.Type;

export const ListFleetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetIds: optionalKey(Schema_Array(FleetId).check(isMinLength(1))),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListFleetsOutput = typeof ListFleetsOutput.Type;

export const ResolveAliasOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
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
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    ActiveServerProcessCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ActiveGameSessionCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CurrentPlayerSessionCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaximumPlayerSessionCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Location: optionalKey(LocationStringModel),
  }).annotate({ identifier: "FleetUtilization" }),
);

export type FleetUtilization = typeof FleetUtilization.Type;

export const DeleteGameServerGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    DeleteOption: optionalKey(GameServerGroupDeleteOption),
  }),
);

export type DeleteGameServerGroupInput = typeof DeleteGameServerGroupInput.Type;

export const DeleteGameSessionQueueInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: GameSessionQueueNameOrArn,
    }),
);

export type DeleteGameSessionQueueInput =
  typeof DeleteGameSessionQueueInput.Type;

export const DescribeGameSessionQueuesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Names: optionalKey(Schema_Array(GameSessionQueueNameOrArn)),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeGameSessionQueuesInput =
  typeof DescribeGameSessionQueuesInput.Type;

export const DeleteLocationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationName: CustomLocationNameOrArnModel,
  }),
);

export type DeleteLocationInput = typeof DeleteLocationInput.Type;

export const DeleteMatchmakingConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: MatchmakingConfigurationName,
    }),
  );

export type DeleteMatchmakingConfigurationInput =
  typeof DeleteMatchmakingConfigurationInput.Type;

export const DescribeMatchmakingConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Names: optionalKey(Schema_Array(MatchmakingConfigurationName)),
      RuleSetName: optionalKey(MatchmakingRuleSetName),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeMatchmakingConfigurationsInput =
  typeof DescribeMatchmakingConfigurationsInput.Type;

export const DeregisterComputeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    FleetId: FleetIdOrArn,
    InstanceId: optionalKey(InstanceId),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
    Location: optionalKey(LocationStringModel),
  }),
);

export type DescribeInstancesInput = typeof DescribeInstancesInput.Type;

export const GetInstanceAccessInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    InstanceId: InstanceId,
  }),
);

export type GetInstanceAccessInput = typeof GetInstanceAccessInput.Type;

export const DescribeContainerGroupPortMappingsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FleetId: FleetIdOrArn,
      ContainerGroupType: ContainerGroupType,
      ComputeName: optionalKey(ComputeNameOrArn),
      InstanceId: optionalKey(InstanceId),
      ContainerName: optionalKey(ContainerNameQueryFilter),
    }),
  );

export type DescribeContainerGroupPortMappingsInput =
  typeof DescribeContainerGroupPortMappingsInput.Type;

export const DescribeFleetDeploymentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetId: FleetIdOrArn,
      DeploymentId: optionalKey(DeploymentId),
    }),
);

export type DescribeFleetDeploymentInput =
  typeof DescribeFleetDeploymentInput.Type;

export const DeploymentDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LatestDeploymentId: optionalKey(DeploymentId),
  }).annotate({ identifier: "DeploymentDetails" }),
);

export type DeploymentDetails = typeof DeploymentDetails.Type;

export const DescribeGameServerInstancesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GameServerGroupName: GameServerGroupNameOrArn,
      InstanceIds: optionalKey(
        Schema_Array(GameServerInstanceId).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeGameServerInstancesInput =
  typeof DescribeGameServerInstancesInput.Type;

export const DescribePlayerSessionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GameSessionId: optionalKey(ArnStringModel),
      PlayerId: optionalKey(PlayerId),
      PlayerSessionId: optionalKey(PlayerSessionId),
      PlayerSessionStatusFilter: optionalKey(NonZeroAndMaxString),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribePlayerSessionsInput =
  typeof DescribePlayerSessionsInput.Type;

export const PlacedPlayerSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlayerId: optionalKey(PlayerId),
    PlayerSessionId: optionalKey(PlayerSessionId),
  }).annotate({ identifier: "PlacedPlayerSession" }),
);

export type PlacedPlayerSession = typeof PlacedPlayerSession.Type;

export const MatchedPlayerSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlayerId: optionalKey(PlayerId),
    PlayerSessionId: optionalKey(PlayerSessionId),
  }).annotate({ identifier: "MatchedPlayerSession" }),
);

export type MatchedPlayerSession = typeof MatchedPlayerSession.Type;

export const DescribeScalingPoliciesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetId: FleetIdOrArn,
      StatusFilter: optionalKey(ScalingStatusType),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
      Location: optionalKey(LocationStringModel),
    }),
);

export type DescribeScalingPoliciesInput =
  typeof DescribeScalingPoliciesInput.Type;

export const GetComputeAuthTokenOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetIdOrArn),
    FleetArn: optionalKey(FleetArn),
    ComputeName: optionalKey(ComputeNameOrArn),
    ComputeArn: optionalKey(ComputeArn),
    AuthToken: optionalKey(ComputeAuthToken),
    ExpirationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetComputeAuthTokenOutput = typeof GetComputeAuthTokenOutput.Type;

export const ListAliasesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoutingStrategyType: optionalKey(RoutingStrategyType),
    Name: optionalKey(NonEmptyString),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonEmptyString),
  }),
);

export type ListAliasesInput = typeof ListAliasesInput.Type;

export const RoutingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(RoutingStrategyType),
    FleetId: optionalKey(FleetId),
    Message: optionalKey(Schema_String),
  }).annotate({ identifier: "RoutingStrategy" }),
);

export type RoutingStrategy = typeof RoutingStrategy.Type;

export const ListBuildsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(BuildStatus),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonEmptyString),
  }),
);

export type ListBuildsInput = typeof ListBuildsInput.Type;

export const ListComputeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    Location: optionalKey(LocationStringModel),
    ContainerGroupDefinitionName: optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    ComputeStatus: optionalKey(ListComputeInputStatus),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListComputeInput = typeof ListComputeInput.Type;

export const ListGameServersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    SortOrder: optionalKey(SortOrder),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListGameServersInput = typeof ListGameServersInput.Type;

export const ListLocationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(
      Schema_Array(LocationFilter).check(isMinLength(1), isMaxLength(2)),
    ),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListLocationsInput = typeof ListLocationsInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutScalingPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NonZeroAndMaxString,
    FleetId: FleetIdOrArn,
    ScalingAdjustment: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ScalingAdjustmentType: optionalKey(ScalingAdjustmentType),
    Threshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ComparisonOperator: optionalKey(ComparisonOperatorType),
    EvaluationPeriods: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MetricName: MetricName,
    PolicyType: optionalKey(PolicyType),
    TargetConfiguration: optionalKey(TargetConfiguration),
  }),
);

export type PutScalingPolicyInput = typeof PutScalingPolicyInput.Type;

export const ScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    Name: optionalKey(NonZeroAndMaxString),
    Status: optionalKey(ScalingStatusType),
    ScalingAdjustment: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ScalingAdjustmentType: optionalKey(ScalingAdjustmentType),
    ComparisonOperator: optionalKey(ComparisonOperatorType),
    Threshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EvaluationPeriods: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MetricName: optionalKey(MetricName),
    PolicyType: optionalKey(PolicyType),
    TargetConfiguration: optionalKey(TargetConfiguration),
    UpdateStatus: optionalKey(LocationUpdateStatus),
    Location: optionalKey(LocationStringModel),
  }).annotate({ identifier: "ScalingPolicy" }),
);

export type ScalingPolicy = typeof ScalingPolicy.Type;

export const RegisterComputeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    ComputeName: ComputeName,
    CertificatePath: optionalKey(NonZeroAndMaxString),
    DnsName: optionalKey(DnsNameInput),
    IpAddress: optionalKey(IpAddress),
    Location: optionalKey(LocationStringModel),
  }),
);

export type RegisterComputeInput = typeof RegisterComputeInput.Type;

export const PlayerConnectionEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddress: optionalKey(IpAddress),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
  }).annotate({ identifier: "PlayerConnectionEndpoint" }),
);

export type PlayerConnectionEndpoint = typeof PlayerConnectionEndpoint.Type;

export const RegisterGameServerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    GameServerId: GameServerId,
    InstanceId: GameServerInstanceId,
    ConnectionInfo: optionalKey(GameServerConnectionInfo),
    GameServerData: optionalKey(GameServerData),
  }),
);

export type RegisterGameServerInput = typeof RegisterGameServerInput.Type;

export const ResumeGameServerGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    ResumeActions: Schema_Array(GameServerGroupAction).check(
      isMinLength(1),
      isMaxLength(1),
    ),
  }),
);

export type ResumeGameServerGroupInput = typeof ResumeGameServerGroupInput.Type;

export const SuspendGameServerGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GameServerGroupName: GameServerGroupNameOrArn,
      SuspendActions: Schema_Array(GameServerGroupAction).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }),
);

export type SuspendGameServerGroupInput =
  typeof SuspendGameServerGroupInput.Type;

export const StartFleetActionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    Actions: Schema_Array(FleetAction).check(isMinLength(1), isMaxLength(1)),
    Location: optionalKey(LocationStringModel),
  }),
);

export type StartFleetActionsInput = typeof StartFleetActionsInput.Type;

export const StopFleetActionsInput = StartFleetActionsInput;

export type StopFleetActionsInput = typeof StopFleetActionsInput.Type;

export const TerminateGameSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameSessionId: ArnStringModel,
    TerminationMode: TerminationMode,
  }),
);

export type TerminateGameSessionInput = typeof TerminateGameSessionInput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateGameServerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    GameServerId: GameServerId,
    GameServerData: optionalKey(GameServerData),
    UtilizationStatus: optionalKey(GameServerUtilizationStatus),
    HealthCheck: optionalKey(GameServerHealthCheck),
  }),
);

export type UpdateGameServerInput = typeof UpdateGameServerInput.Type;

export const ClaimFilterOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceStatuses: optionalKey(Schema_Array(FilterInstanceStatus)),
  }).annotate({ identifier: "ClaimFilterOption" }),
);

export type ClaimFilterOption = typeof ClaimFilterOption.Type;

export const GameServer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: optionalKey(GameServerGroupName),
    GameServerGroupArn: optionalKey(GameServerGroupArn),
    GameServerId: optionalKey(GameServerId),
    InstanceId: optionalKey(GameServerInstanceId),
    ConnectionInfo: optionalKey(GameServerConnectionInfo),
    GameServerData: optionalKey(GameServerData),
    ClaimStatus: optionalKey(GameServerClaimStatus),
    UtilizationStatus: optionalKey(GameServerUtilizationStatus),
    RegistrationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastClaimTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastHealthCheckTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "GameServer" }),
);

export type GameServer = typeof GameServer.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Build = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BuildId: optionalKey(BuildId),
    BuildArn: optionalKey(BuildArn),
    Name: optionalKey(Schema_String),
    Version: optionalKey(Schema_String),
    Status: optionalKey(BuildStatus),
    SizeOnDisk: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    OperatingSystem: optionalKey(OperatingSystem),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ServerSdkVersion: optionalKey(ServerSdkVersion),
  }).annotate({ identifier: "Build" }),
);

export type Build = typeof Build.Type;

export const IpPermission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromPort: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    ToPort: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    IpRange: IpRange,
    Protocol: IpProtocol,
  }).annotate({ identifier: "IpPermission" }),
);

export type IpPermission = typeof IpPermission.Type;

export const ContainerPortMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    ConnectionPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    Protocol: optionalKey(IpProtocol),
  }).annotate({ identifier: "ContainerPortMapping" }),
);

export type ContainerPortMapping = typeof ContainerPortMapping.Type;

export const ContainerPortRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromPort: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    ToPort: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    Protocol: IpProtocol,
  }).annotate({ identifier: "ContainerPortRange" }),
);

export type ContainerPortRange = typeof ContainerPortRange.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogDestination: optionalKey(LogDestination),
    S3BucketName: optionalKey(NonEmptyString),
    LogGroupArn: optionalKey(LogGroupArnStringModel),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const ContainerIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerName: optionalKey(NonZeroAnd128MaxAsciiString),
    ContainerRuntimeId: optionalKey(NonEmptyString),
  }).annotate({ identifier: "ContainerIdentifier" }),
);

export type ContainerIdentifier = typeof ContainerIdentifier.Type;

export const ContainerAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerName: optionalKey(NonZeroAnd128MaxAsciiString),
    ContainerRuntimeId: optionalKey(NonEmptyString),
  }).annotate({ identifier: "ContainerAttribute" }),
);

export type ContainerAttribute = typeof ContainerAttribute.Type;

export const CertificateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateType: CertificateType,
  }).annotate({ identifier: "CertificateConfiguration" }),
);

export type CertificateConfiguration = typeof CertificateConfiguration.Type;

export const AnywhereConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cost: NonNegativeLimitedLengthDouble,
  }).annotate({ identifier: "AnywhereConfiguration" }),
);

export type AnywhereConfiguration = typeof AnywhereConfiguration.Type;

export const PlayerGatewayConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerIpProtocolSupported: optionalKey(GameServerIpProtocolSupported),
  }).annotate({ identifier: "PlayerGatewayConfiguration" }),
);

export type PlayerGatewayConfiguration = typeof PlayerGatewayConfiguration.Type;

export const LocationState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Location: optionalKey(LocationStringModel),
    Status: optionalKey(FleetStatus),
    PlayerGatewayStatus: optionalKey(PlayerGatewayStatus),
  }).annotate({ identifier: "LocationState" }),
);

export type LocationState = typeof LocationState.Type;

export const LaunchTemplateSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LaunchTemplateId: optionalKey(LaunchTemplateId),
      LaunchTemplateName: optionalKey(LaunchTemplateName),
      Version: optionalKey(LaunchTemplateVersion),
    }).annotate({ identifier: "LaunchTemplateSpecification" }),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const InstanceDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceType: GameServerGroupInstanceType,
    WeightedCapacity: optionalKey(WeightedCapacity),
  }).annotate({ identifier: "InstanceDefinition" }),
);

export type InstanceDefinition = typeof InstanceDefinition.Type;

export const GameServerGroupAutoScalingPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EstimatedInstanceWarmup: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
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
  Struct({
    Key: GamePropertyKey,
    Value: GamePropertyValue,
  }).annotate({ identifier: "GameProperty" }),
);

export type GameProperty = typeof GameProperty.Type;

export const PriorityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PriorityOrder: optionalKey(
      Schema_Array(PriorityType).check(isMinLength(1), isMaxLength(4)),
    ),
    LocationOrder: optionalKey(
      Schema_Array(LocationStringModel).check(isMinLength(1), isMaxLength(100)),
    ),
  }).annotate({ identifier: "PriorityConfiguration" }),
);

export type PriorityConfiguration = typeof PriorityConfiguration.Type;

export const MatchmakingRuleSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleSetName: optionalKey(MatchmakingIdStringModel),
    RuleSetArn: optionalKey(MatchmakingRuleSetArn),
    RuleSetBody: RuleSetBody,
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MatchmakingRuleSet" }),
);

export type MatchmakingRuleSet = typeof MatchmakingRuleSet.Type;

export const PlayerSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlayerSessionId: optionalKey(PlayerSessionId),
    PlayerId: optionalKey(PlayerId),
    GameSessionId: optionalKey(NonZeroAndMaxString),
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TerminationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(PlayerSessionStatus),
    IpAddress: optionalKey(IpAddress),
    DnsName: optionalKey(Schema_String),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    PlayerData: optionalKey(PlayerData),
  }).annotate({ identifier: "PlayerSession" }),
);

export type PlayerSession = typeof PlayerSession.Type;

export const LocationalDeployment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeploymentStatus: optionalKey(DeploymentStatus),
  }).annotate({ identifier: "LocationalDeployment" }),
);

export type LocationalDeployment = typeof LocationalDeployment.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventId: optionalKey(NonZeroAndMaxString),
    ResourceId: optionalKey(NonZeroAndMaxString),
    EventCode: optionalKey(EventCode),
    Message: optionalKey(NonEmptyString),
    EventTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PreSignedLogUrl: optionalKey(NonZeroAndMaxString),
    Count: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(101).annotate({
          expected: "a value less than or equal to 101",
        }),
      ),
    ),
  }).annotate({ identifier: "Event", format: "password" }),
);

export type Event = typeof Event.Type;

export const GameServerInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: optionalKey(GameServerGroupName),
    GameServerGroupArn: optionalKey(GameServerGroupArn),
    InstanceId: optionalKey(GameServerInstanceId),
    InstanceStatus: optionalKey(GameServerInstanceStatus),
  }).annotate({ identifier: "GameServerInstance" }),
);

export type GameServerInstance = typeof GameServerInstance.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    InstanceId: optionalKey(InstanceId),
    IpAddress: optionalKey(IpAddress),
    DnsName: optionalKey(Schema_String),
    OperatingSystem: optionalKey(OperatingSystem),
    Type: optionalKey(EC2InstanceType),
    Status: optionalKey(InstanceStatus),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Location: optionalKey(LocationStringModel),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const PriorityConfigurationOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PlacementFallbackStrategy: optionalKey(PlacementFallbackStrategy),
      LocationOrder: Schema_Array(LocationStringModel).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }).annotate({ identifier: "PriorityConfigurationOverride" }),
);

export type PriorityConfigurationOverride =
  typeof PriorityConfigurationOverride.Type;

export const DeploymentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProtectionStrategy: optionalKey(DeploymentProtectionStrategy),
    MinimumHealthyPercentage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        isLessThanOrEqualTo(75).annotate({
          expected: "a value less than or equal to 75",
        }),
      ),
    ),
    ImpairmentStrategy: optionalKey(DeploymentImpairmentStrategy),
  }).annotate({ identifier: "DeploymentConfiguration" }),
);

export type DeploymentConfiguration = typeof DeploymentConfiguration.Type;

export const ManagedCapacityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ZeroCapacityStrategy: optionalKey(ZeroCapacityStrategy),
      ScaleInAfterInactivityMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    }).annotate({ identifier: "ManagedCapacityConfiguration" }),
);

export type ManagedCapacityConfiguration =
  typeof ManagedCapacityConfiguration.Type;

export const LogDeliveryDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogDestination: LogDeliveryDestinationType,
    DestinationArn: optionalKey(DeliveryDestinationArnStringModel),
  }).annotate({ identifier: "LogDeliveryDestination" }),
);

export type LogDeliveryDestination = typeof LogDeliveryDestination.Type;

export const ContainerFleetLocationAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Location: optionalKey(LocationStringModel),
      Status: optionalKey(ContainerFleetLocationStatus),
      PlayerGatewayStatus: optionalKey(PlayerGatewayStatus),
    }).annotate({ identifier: "ContainerFleetLocationAttributes" }),
  );

export type ContainerFleetLocationAttributes =
  typeof ContainerFleetLocationAttributes.Type;

export const ContainerDependency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerName: NonZeroAnd128MaxAsciiString,
    Condition: ContainerDependencyCondition,
  }).annotate({ identifier: "ContainerDependency" }),
);

export type ContainerDependency = typeof ContainerDependency.Type;

export const ContainerMountPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstancePath: InstancePathString,
    ContainerPath: optionalKey(ContainerPathString),
    AccessLevel: optionalKey(ContainerMountPointAccessLevel),
  }).annotate({ identifier: "ContainerMountPoint" }),
);

export type ContainerMountPoint = typeof ContainerMountPoint.Type;

export const ContainerEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NonZeroAnd255MaxString,
    Value: NonZeroAnd255MaxString,
  }).annotate({ identifier: "ContainerEnvironment" }),
);

export type ContainerEnvironment = typeof ContainerEnvironment.Type;

export const ContainerHealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Command: Schema_Array(NonZeroAnd255MaxString).check(
      isMinLength(1),
      isMaxLength(20),
    ),
    Interval: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    Retries: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    StartPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    Timeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
  }).annotate({ identifier: "ContainerHealthCheck" }),
);

export type ContainerHealthCheck = typeof ContainerHealthCheck.Type;

export const LinuxCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Include: optionalKey(
      Schema_Array(LinuxCapability).check(isMinLength(0), isMaxLength(37)),
    ),
  }).annotate({ identifier: "LinuxCapabilities" }),
);

export type LinuxCapabilities = typeof LinuxCapabilities.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S: optionalKey(PlayerAttributeString),
    N: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SL: optionalKey(Schema_Array(PlayerAttributeString)),
    SDM: optionalKey(PlayerAttributeStringDoubleMap),
  }).annotate({ identifier: "AttributeValue" }),
);

export type AttributeValue = typeof AttributeValue.Type;

export const UpdateScriptInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScriptId: ScriptIdOrArn,
    Name: optionalKey(NonZeroAndMaxString),
    Version: optionalKey(NonZeroAndMaxString),
    StorageLocation: optionalKey(S3Location),
    ZipFile: optionalKey(ZipBlob),
  }),
);

export type UpdateScriptInput = typeof UpdateScriptInput.Type;

export const Script = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScriptId: optionalKey(ScriptId),
    ScriptArn: optionalKey(ScriptArn),
    Name: optionalKey(NonZeroAndMaxString),
    Version: optionalKey(NonZeroAndMaxString),
    SizeOnDisk: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StorageLocation: optionalKey(S3Location),
    NodeJsVersion: optionalKey(NodeJsVersion),
  }).annotate({ identifier: "Script" }),
);

export type Script = typeof Script.Type;

export const RequestUploadCredentialsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UploadCredentials: optionalKey(AwsCredentials),
      StorageLocation: optionalKey(S3Location),
    }),
);

export type RequestUploadCredentialsOutput =
  typeof RequestUploadCredentialsOutput.Type;

export const InstanceAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    InstanceId: optionalKey(InstanceId),
    IpAddress: optionalKey(IpAddress),
    OperatingSystem: optionalKey(OperatingSystem),
    Credentials: optionalKey(InstanceCredentials),
  }).annotate({ identifier: "InstanceAccess" }),
);

export type InstanceAccess = typeof InstanceAccess.Type;

export const CreateVpcPeeringAuthorizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcPeeringAuthorization: optionalKey(VpcPeeringAuthorization),
    }),
  );

export type CreateVpcPeeringAuthorizationOutput =
  typeof CreateVpcPeeringAuthorizationOutput.Type;

export const DescribeVpcPeeringAuthorizationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcPeeringAuthorizations: optionalKey(
        Schema_Array(VpcPeeringAuthorization),
      ),
    }),
  );

export type DescribeVpcPeeringAuthorizationsOutput =
  typeof DescribeVpcPeeringAuthorizationsOutput.Type;

export const VpcPeeringConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    IpV4CidrBlock: optionalKey(NonZeroAndMaxString),
    VpcPeeringConnectionId: optionalKey(NonZeroAndMaxString),
    Status: optionalKey(VpcPeeringConnectionStatus),
    PeerVpcId: optionalKey(NonZeroAndMaxString),
    GameLiftVpcId: optionalKey(NonZeroAndMaxString),
  }).annotate({ identifier: "VpcPeeringConnection" }),
);

export type VpcPeeringConnection = typeof VpcPeeringConnection.Type;

export const PingBeacon = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UDPEndpoint: optionalKey(UDPEndpoint),
  }).annotate({ identifier: "PingBeacon" }),
);

export type PingBeacon = typeof PingBeacon.Type;

export const RuntimeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServerProcesses: optionalKey(
      Schema_Array(ServerProcess).check(isMinLength(1), isMaxLength(50)),
    ),
    MaxConcurrentGameSessionActivations: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    GameSessionActivationTimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(600).annotate({
          expected: "a value less than or equal to 600",
        }),
      ),
    ),
  }).annotate({ identifier: "RuntimeConfiguration" }),
);

export type RuntimeConfiguration = typeof RuntimeConfiguration.Type;

export const CreateFleetLocationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    Locations: Schema_Array(LocationConfiguration).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }),
);

export type CreateFleetLocationsInput = typeof CreateFleetLocationsInput.Type;

export const DescribeEC2InstanceLimitsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EC2InstanceLimits: optionalKey(Schema_Array(EC2InstanceLimit)),
    }),
);

export type DescribeEC2InstanceLimitsOutput =
  typeof DescribeEC2InstanceLimitsOutput.Type;

export const CreatePlayerSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameSessionId: ArnStringModel,
    PlayerIds: Schema_Array(PlayerId)
      .annotate({ format: "password" })
      .check(isMinLength(1), isMaxLength(25)),
    PlayerDataMap: optionalKey(PlayerDataMap),
  }),
);

export type CreatePlayerSessionsInput = typeof CreatePlayerSessionsInput.Type;

export const DescribeFleetLocationUtilizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FleetUtilization: optionalKey(FleetUtilization),
    }),
  );

export type DescribeFleetLocationUtilizationOutput =
  typeof DescribeFleetLocationUtilizationOutput.Type;

export const DescribeFleetUtilizationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetUtilization: optionalKey(Schema_Array(FleetUtilization)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeFleetUtilizationOutput =
  typeof DescribeFleetUtilizationOutput.Type;

export const GameSessionConnectionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameSessionArn: optionalKey(ArnStringModel),
    IpAddress: optionalKey(IpAddress),
    DnsName: optionalKey(Schema_String),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MatchedPlayerSessions: optionalKey(Schema_Array(MatchedPlayerSession)),
    PlayerGatewayStatus: optionalKey(PlayerGatewayStatus),
  }).annotate({ identifier: "GameSessionConnectionInfo" }),
);

export type GameSessionConnectionInfo = typeof GameSessionConnectionInfo.Type;

export const UpdateAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasId: AliasIdOrArn,
    Name: optionalKey(NonBlankAndLengthConstraintString),
    Description: optionalKey(NonZeroAndMaxString),
    RoutingStrategy: optionalKey(RoutingStrategy),
  }),
);

export type UpdateAliasInput = typeof UpdateAliasInput.Type;

export const Alias = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasId: optionalKey(AliasId),
    Name: optionalKey(NonBlankAndLengthConstraintString),
    AliasArn: optionalKey(AliasArn),
    Description: optionalKey(Schema_String),
    RoutingStrategy: optionalKey(RoutingStrategy),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Alias" }),
);

export type Alias = typeof Alias.Type;

export const DescribeScalingPoliciesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ScalingPolicies: optionalKey(Schema_Array(ScalingPolicy)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeScalingPoliciesOutput =
  typeof DescribeScalingPoliciesOutput.Type;

export const PlayerConnectionDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlayerId: optionalKey(PlayerId),
    Endpoints: optionalKey(Schema_Array(PlayerConnectionEndpoint)),
    PlayerGatewayToken: optionalKey(MaxString),
    Expiration: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PlayerConnectionDetail" }),
);

export type PlayerConnectionDetail = typeof PlayerConnectionDetail.Type;

export const ClaimGameServerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    GameServerId: optionalKey(GameServerId),
    GameServerData: optionalKey(GameServerData),
    FilterOption: optionalKey(ClaimFilterOption),
  }),
);

export type ClaimGameServerInput = typeof ClaimGameServerInput.Type;

export const ClaimGameServerOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServer: optionalKey(GameServer),
  }),
);

export type ClaimGameServerOutput = typeof ClaimGameServerOutput.Type;

export const DescribeGameServerOutput = ClaimGameServerOutput;

export type DescribeGameServerOutput = typeof DescribeGameServerOutput.Type;

export const ListGameServersOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServers: optionalKey(Schema_Array(GameServer)),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListGameServersOutput = typeof ListGameServersOutput.Type;

export const RegisterGameServerOutput = ClaimGameServerOutput;

export type RegisterGameServerOutput = typeof RegisterGameServerOutput.Type;

export const UpdateGameServerOutput = ClaimGameServerOutput;

export type UpdateGameServerOutput = typeof UpdateGameServerOutput.Type;

export const CreateAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NonBlankAndLengthConstraintString,
    Description: optionalKey(NonZeroAndMaxString),
    RoutingStrategy: RoutingStrategy,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateAliasInput = typeof CreateAliasInput.Type;

export const CreateBuildInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(NonZeroAndMaxString),
    Version: optionalKey(NonZeroAndMaxString),
    StorageLocation: optionalKey(S3Location),
    OperatingSystem: optionalKey(OperatingSystem),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    ServerSdkVersion: optionalKey(ServerSdkVersion),
  }),
);

export type CreateBuildInput = typeof CreateBuildInput.Type;

export const CreateLocationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationName: CustomInputLocationStringModel,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateLocationInput = typeof CreateLocationInput.Type;

export const CreateMatchmakingRuleSetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: MatchmakingIdStringModel,
      RuleSetBody: RuleSetBody,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type CreateMatchmakingRuleSetInput =
  typeof CreateMatchmakingRuleSetInput.Type;

export const CreateScriptInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(NonZeroAndMaxString),
    Version: optionalKey(NonZeroAndMaxString),
    StorageLocation: optionalKey(S3Location),
    ZipFile: optionalKey(ZipBlob),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    NodeJsVersion: optionalKey(NodeJsVersion),
  }),
);

export type CreateScriptInput = typeof CreateScriptInput.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateBuildOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Build: optionalKey(Build),
    UploadCredentials: optionalKey(AwsCredentials),
    StorageLocation: optionalKey(S3Location),
  }),
);

export type CreateBuildOutput = typeof CreateBuildOutput.Type;

export const DescribeBuildOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Build: optionalKey(Build),
  }),
);

export type DescribeBuildOutput = typeof DescribeBuildOutput.Type;

export const ListBuildsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Builds: optionalKey(Schema_Array(Build)),
    NextToken: optionalKey(NonEmptyString),
  }),
);

export type ListBuildsOutput = typeof ListBuildsOutput.Type;

export const UpdateBuildOutput = DescribeBuildOutput;

export type UpdateBuildOutput = typeof UpdateBuildOutput.Type;

export const DescribeFleetPortSettingsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetId: optionalKey(FleetId),
      FleetArn: optionalKey(FleetArn),
      InboundPermissions: optionalKey(
        Schema_Array(IpPermission).check(isMinLength(0), isMaxLength(50)),
      ),
      UpdateStatus: optionalKey(LocationUpdateStatus),
      Location: optionalKey(LocationStringModel),
    }),
);

export type DescribeFleetPortSettingsOutput =
  typeof DescribeFleetPortSettingsOutput.Type;

export const UpdateFleetPortSettingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetId: FleetIdOrArn,
      InboundPermissionAuthorizations: optionalKey(
        Schema_Array(IpPermission).check(isMinLength(0), isMaxLength(50)),
      ),
      InboundPermissionRevocations: optionalKey(
        Schema_Array(IpPermission).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type UpdateFleetPortSettingsInput =
  typeof UpdateFleetPortSettingsInput.Type;

export const ContainerGroupPortMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerName: optionalKey(NonZeroAnd128MaxAsciiString),
    ContainerRuntimeId: optionalKey(NonEmptyString),
    ContainerPortMappings: optionalKey(Schema_Array(ContainerPortMapping)),
  }).annotate({ identifier: "ContainerGroupPortMapping" }),
);

export type ContainerGroupPortMapping = typeof ContainerGroupPortMapping.Type;

export const ContainerPortConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerPortRanges: Schema_Array(ContainerPortRange).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "ContainerPortConfiguration" }),
);

export type ContainerPortConfiguration = typeof ContainerPortConfiguration.Type;

export const CreateContainerFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetRoleArn: IamRoleArn,
    Description: optionalKey(NonZeroAndMaxString),
    GameServerContainerGroupDefinitionName: optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    PerInstanceContainerGroupDefinitionName: optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    InstanceConnectionPortRange: optionalKey(ConnectionPortRange),
    InstanceInboundPermissions: optionalKey(
      Schema_Array(IpPermission).check(isMinLength(0), isMaxLength(50)),
    ),
    GameServerContainerGroupsPerInstance: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    InstanceType: optionalKey(NonZeroAndMaxString),
    BillingType: optionalKey(ContainerFleetBillingType),
    Locations: optionalKey(
      Schema_Array(LocationConfiguration).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    MetricGroups: optionalKey(
      Schema_Array(MetricGroup).check(isMinLength(0), isMaxLength(1)),
    ),
    NewGameSessionProtectionPolicy: optionalKey(ProtectionPolicy),
    GameSessionCreationLimitPolicy: optionalKey(GameSessionCreationLimitPolicy),
    LogConfiguration: optionalKey(LogConfiguration),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    PlayerGatewayMode: optionalKey(PlayerGatewayMode),
  }),
);

export type CreateContainerFleetInput = typeof CreateContainerFleetInput.Type;

export const GetComputeAccessOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetIdOrArn),
    FleetArn: optionalKey(FleetArn),
    ComputeName: optionalKey(ComputeNameOrArn),
    ComputeArn: optionalKey(ComputeArn),
    Credentials: optionalKey(AwsCredentials),
    Target: optionalKey(SessionTarget),
    ContainerIdentifiers: optionalKey(
      Schema_Array(ContainerIdentifier).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type GetComputeAccessOutput = typeof GetComputeAccessOutput.Type;

export const Compute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    ComputeName: optionalKey(ComputeName),
    ComputeArn: optionalKey(ComputeArn),
    IpAddress: optionalKey(IpAddress),
    DnsName: optionalKey(Schema_String),
    ComputeStatus: optionalKey(ComputeStatus),
    Location: optionalKey(LocationStringModel),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OperatingSystem: optionalKey(OperatingSystem),
    Type: optionalKey(EC2InstanceType),
    GameLiftServiceSdkEndpoint: optionalKey(GameLiftServiceSdkEndpointOutput),
    GameLiftAgentEndpoint: optionalKey(GameLiftAgentEndpointOutput),
    InstanceId: optionalKey(InstanceId),
    ContainerAttributes: optionalKey(
      Schema_Array(ContainerAttribute).check(isMinLength(1), isMaxLength(10)),
    ),
    GameServerContainerGroupDefinitionArn: optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
  }).annotate({ identifier: "Compute" }),
);

export type Compute = typeof Compute.Type;

export const UpdateFleetAttributesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    Name: optionalKey(NonZeroAndMaxString),
    Description: optionalKey(NonZeroAndMaxString),
    NewGameSessionProtectionPolicy: optionalKey(ProtectionPolicy),
    ResourceCreationLimitPolicy: optionalKey(ResourceCreationLimitPolicy),
    MetricGroups: optionalKey(
      Schema_Array(MetricGroup).check(isMinLength(0), isMaxLength(1)),
    ),
    AnywhereConfiguration: optionalKey(AnywhereConfiguration),
  }),
);

export type UpdateFleetAttributesInput = typeof UpdateFleetAttributesInput.Type;

export const FleetAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    FleetType: optionalKey(FleetType),
    InstanceType: optionalKey(EC2InstanceType),
    Description: optionalKey(NonZeroAndMaxString),
    Name: optionalKey(NonZeroAndMaxString),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TerminationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(FleetStatus),
    BuildId: optionalKey(BuildId),
    BuildArn: optionalKey(BuildArn),
    ScriptId: optionalKey(ScriptId),
    ScriptArn: optionalKey(ScriptArn),
    ServerLaunchPath: optionalKey(LaunchPathStringModel),
    ServerLaunchParameters: optionalKey(LaunchParametersStringModel),
    LogPaths: optionalKey(Schema_Array(NonZeroAndMaxString)),
    NewGameSessionProtectionPolicy: optionalKey(ProtectionPolicy),
    OperatingSystem: optionalKey(OperatingSystem),
    ResourceCreationLimitPolicy: optionalKey(ResourceCreationLimitPolicy),
    MetricGroups: optionalKey(
      Schema_Array(MetricGroup).check(isMinLength(0), isMaxLength(1)),
    ),
    StoppedActions: optionalKey(
      Schema_Array(FleetAction).check(isMinLength(1), isMaxLength(1)),
    ),
    InstanceRoleArn: optionalKey(NonEmptyString),
    CertificateConfiguration: optionalKey(CertificateConfiguration),
    ComputeType: optionalKey(ComputeType),
    AnywhereConfiguration: optionalKey(AnywhereConfiguration),
    InstanceRoleCredentialsProvider: optionalKey(
      InstanceRoleCredentialsProvider,
    ),
    PlayerGatewayMode: optionalKey(PlayerGatewayMode),
    PlayerGatewayConfiguration: optionalKey(PlayerGatewayConfiguration),
  }).annotate({ identifier: "FleetAttributes" }),
);

export type FleetAttributes = typeof FleetAttributes.Type;

export const CreateFleetLocationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetIdOrArn),
    FleetArn: optionalKey(FleetArn),
    LocationStates: optionalKey(Schema_Array(LocationState)),
  }),
);

export type CreateFleetLocationsOutput = typeof CreateFleetLocationsOutput.Type;

export const DeleteFleetLocationsOutput = CreateFleetLocationsOutput;

export type DeleteFleetLocationsOutput = typeof DeleteFleetLocationsOutput.Type;

export const LocationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationState: optionalKey(LocationState),
    StoppedActions: optionalKey(
      Schema_Array(FleetAction).check(isMinLength(1), isMaxLength(1)),
    ),
    UpdateStatus: optionalKey(LocationUpdateStatus),
  }).annotate({ identifier: "LocationAttributes" }),
);

export type LocationAttributes = typeof LocationAttributes.Type;

export const UpdateGameServerGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: GameServerGroupNameOrArn,
    RoleArn: optionalKey(IamRoleArn),
    InstanceDefinitions: optionalKey(
      Schema_Array(InstanceDefinition).check(isMinLength(2), isMaxLength(20)),
    ),
    GameServerProtectionPolicy: optionalKey(GameServerProtectionPolicy),
    BalancingStrategy: optionalKey(BalancingStrategy),
  }),
);

export type UpdateGameServerGroupInput = typeof UpdateGameServerGroupInput.Type;

export const GameServerGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: optionalKey(GameServerGroupName),
    GameServerGroupArn: optionalKey(GameServerGroupArn),
    RoleArn: optionalKey(IamRoleArn),
    InstanceDefinitions: optionalKey(
      Schema_Array(InstanceDefinition).check(isMinLength(2), isMaxLength(20)),
    ),
    BalancingStrategy: optionalKey(BalancingStrategy),
    GameServerProtectionPolicy: optionalKey(GameServerProtectionPolicy),
    AutoScalingGroupArn: optionalKey(AutoScalingGroupArn),
    Status: optionalKey(GameServerGroupStatus),
    StatusReason: optionalKey(NonZeroAndMaxString),
    SuspendedActions: optionalKey(
      Schema_Array(GameServerGroupAction).check(isMinLength(1), isMaxLength(1)),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "GameServerGroup" }),
);

export type GameServerGroup = typeof GameServerGroup.Type;

export const CreateGameServerGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameServerGroupName: GameServerGroupName,
    RoleArn: IamRoleArn,
    MinSize: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    MaxSize: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    LaunchTemplate: LaunchTemplateSpecification,
    InstanceDefinitions: Schema_Array(InstanceDefinition).check(
      isMinLength(2),
      isMaxLength(20),
    ),
    AutoScalingPolicy: optionalKey(GameServerGroupAutoScalingPolicy),
    BalancingStrategy: optionalKey(BalancingStrategy),
    GameServerProtectionPolicy: optionalKey(GameServerProtectionPolicy),
    VpcSubnets: optionalKey(
      Schema_Array(VpcSubnet).check(isMinLength(1), isMaxLength(20)),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateGameServerGroupInput = typeof CreateGameServerGroupInput.Type;

export const CreateGameSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetIdOrArn),
    AliasId: optionalKey(AliasIdOrArn),
    MaximumPlayerSessionCount: Schema_Number.annotate({
      format: "int32",
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Name: optionalKey(NonZeroAndMaxString),
    GameProperties: optionalKey(
      Schema_Array(GameProperty).check(isMinLength(0), isMaxLength(16)),
    ),
    CreatorId: optionalKey(NonZeroAndMaxString),
    GameSessionId: optionalKey(IdStringModel),
    IdempotencyToken: optionalKey(IdStringModel),
    GameSessionData: optionalKey(LargeGameSessionData),
    Location: optionalKey(LocationStringModel),
  }),
);

export type CreateGameSessionInput = typeof CreateGameSessionInput.Type;

export const CreateMatchmakingConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: MatchmakingIdStringModel,
      Description: optionalKey(NonZeroAndMaxString),
      GameSessionQueueArns: optionalKey(Schema_Array(ArnStringModel)),
      RequestTimeoutSeconds: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
      AcceptanceTimeoutSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      AcceptanceRequired: Schema_Boolean,
      RuleSetName: MatchmakingRuleSetName,
      NotificationTarget: optionalKey(SnsArnStringModel),
      AdditionalPlayerCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      CustomEventData: optionalKey(CustomEventData),
      GameProperties: optionalKey(
        Schema_Array(GameProperty).check(isMinLength(0), isMaxLength(16)),
      ),
      GameSessionData: optionalKey(GameSessionData),
      BackfillMode: optionalKey(BackfillMode),
      FlexMatchMode: optionalKey(FlexMatchMode),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
  );

export type CreateMatchmakingConfigurationInput =
  typeof CreateMatchmakingConfigurationInput.Type;

export const UpdateGameSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameSessionId: ArnStringModel,
    MaximumPlayerSessionCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Name: optionalKey(NonZeroAndMaxString),
    PlayerSessionCreationPolicy: optionalKey(PlayerSessionCreationPolicy),
    ProtectionPolicy: optionalKey(ProtectionPolicy),
    GameProperties: optionalKey(
      Schema_Array(GameProperty).check(isMinLength(0), isMaxLength(16)),
    ),
  }),
);

export type UpdateGameSessionInput = typeof UpdateGameSessionInput.Type;

export const UpdateMatchmakingConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: MatchmakingConfigurationName,
      Description: optionalKey(NonZeroAndMaxString),
      GameSessionQueueArns: optionalKey(Schema_Array(ArnStringModel)),
      RequestTimeoutSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      AcceptanceTimeoutSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      AcceptanceRequired: optionalKey(Schema_Boolean),
      RuleSetName: optionalKey(MatchmakingRuleSetName),
      NotificationTarget: optionalKey(SnsArnStringModel),
      AdditionalPlayerCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      CustomEventData: optionalKey(CustomEventData),
      GameProperties: optionalKey(
        Schema_Array(GameProperty).check(isMinLength(0), isMaxLength(16)),
      ),
      GameSessionData: optionalKey(GameSessionData),
      BackfillMode: optionalKey(BackfillMode),
      FlexMatchMode: optionalKey(FlexMatchMode),
    }),
  );

export type UpdateMatchmakingConfigurationInput =
  typeof UpdateMatchmakingConfigurationInput.Type;

export const GameSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameSessionId: optionalKey(NonZeroAndMaxString),
    Name: optionalKey(NonZeroAndMaxString),
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TerminationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CurrentPlayerSessionCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaximumPlayerSessionCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Status: optionalKey(GameSessionStatus),
    StatusReason: optionalKey(GameSessionStatusReason),
    GameProperties: optionalKey(
      Schema_Array(GameProperty).check(isMinLength(0), isMaxLength(16)),
    ),
    IpAddress: optionalKey(IpAddress),
    DnsName: optionalKey(Schema_String),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    PlayerSessionCreationPolicy: optionalKey(PlayerSessionCreationPolicy),
    CreatorId: optionalKey(NonZeroAndMaxString),
    GameSessionData: optionalKey(LargeGameSessionData),
    MatchmakerData: optionalKey(MatchmakerData),
    Location: optionalKey(LocationStringModel),
    ComputeName: optionalKey(ComputeName),
    PlayerGatewayStatus: optionalKey(PlayerGatewayStatus),
  }).annotate({ identifier: "GameSession" }),
);

export type GameSession = typeof GameSession.Type;

export const MatchmakingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(MatchmakingIdStringModel),
    ConfigurationArn: optionalKey(MatchmakingConfigurationArn),
    Description: optionalKey(NonZeroAndMaxString),
    GameSessionQueueArns: optionalKey(Schema_Array(ArnStringModel)),
    RequestTimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    AcceptanceTimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(600).annotate({
          expected: "a value less than or equal to 600",
        }),
      ),
    ),
    AcceptanceRequired: optionalKey(Schema_Boolean),
    RuleSetName: optionalKey(MatchmakingIdStringModel),
    RuleSetArn: optionalKey(MatchmakingRuleSetArn),
    NotificationTarget: optionalKey(SnsArnStringModel),
    AdditionalPlayerCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CustomEventData: optionalKey(CustomEventData),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    GameProperties: optionalKey(
      Schema_Array(GameProperty).check(isMinLength(0), isMaxLength(16)),
    ),
    GameSessionData: optionalKey(GameSessionData),
    BackfillMode: optionalKey(BackfillMode),
    FlexMatchMode: optionalKey(FlexMatchMode),
  }).annotate({ identifier: "MatchmakingConfiguration" }),
);

export type MatchmakingConfiguration = typeof MatchmakingConfiguration.Type;

export const CreateMatchmakingRuleSetOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RuleSet: MatchmakingRuleSet,
    }),
);

export type CreateMatchmakingRuleSetOutput =
  typeof CreateMatchmakingRuleSetOutput.Type;

export const DescribeMatchmakingRuleSetsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleSets: Schema_Array(MatchmakingRuleSet),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeMatchmakingRuleSetsOutput =
  typeof DescribeMatchmakingRuleSetsOutput.Type;

export const CreatePlayerSessionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlayerSession: optionalKey(PlayerSession),
  }),
);

export type CreatePlayerSessionOutput = typeof CreatePlayerSessionOutput.Type;

export const CreatePlayerSessionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlayerSessions: optionalKey(Schema_Array(PlayerSession)),
  }),
);

export type CreatePlayerSessionsOutput = typeof CreatePlayerSessionsOutput.Type;

export const DescribePlayerSessionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PlayerSessions: optionalKey(Schema_Array(PlayerSession)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribePlayerSessionsOutput =
  typeof DescribePlayerSessionsOutput.Type;

export const LocationalDeployments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LocationalDeployment).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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
  Struct({
    Events: optionalKey(Schema_Array(Event)),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type DescribeFleetEventsOutput = typeof DescribeFleetEventsOutput.Type;

export const DescribeGameServerInstancesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GameServerInstances: optionalKey(Schema_Array(GameServerInstance)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeGameServerInstancesOutput =
  typeof DescribeGameServerInstancesOutput.Type;

export const DescribeInstancesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Instances: optionalKey(Schema_Array(Instance)),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type DescribeInstancesOutput = typeof DescribeInstancesOutput.Type;

export const StartGameSessionPlacementInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PlacementId: IdStringModel,
      GameSessionQueueName: GameSessionQueueNameOrArn,
      GameProperties: optionalKey(
        Schema_Array(GameProperty).check(isMinLength(0), isMaxLength(16)),
      ),
      MaximumPlayerSessionCount: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      GameSessionName: optionalKey(NonZeroAndMaxString),
      PlayerLatencies: optionalKey(Schema_Array(PlayerLatency)),
      DesiredPlayerSessions: optionalKey(Schema_Array(DesiredPlayerSession)),
      GameSessionData: optionalKey(LargeGameSessionData),
      PriorityConfigurationOverride: optionalKey(PriorityConfigurationOverride),
    }),
);

export type StartGameSessionPlacementInput =
  typeof StartGameSessionPlacementInput.Type;

export const GameSessionPlacement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlacementId: optionalKey(IdStringModel),
    GameSessionQueueName: optionalKey(GameSessionQueueName),
    Status: optionalKey(GameSessionPlacementState),
    GameProperties: optionalKey(
      Schema_Array(GameProperty).check(isMinLength(0), isMaxLength(16)),
    ),
    MaximumPlayerSessionCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    GameSessionName: optionalKey(NonZeroAndMaxString),
    GameSessionId: optionalKey(NonZeroAndMaxString),
    GameSessionArn: optionalKey(NonZeroAndMaxString),
    GameSessionRegion: optionalKey(NonZeroAndMaxString),
    PlayerLatencies: optionalKey(Schema_Array(PlayerLatency)),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IpAddress: optionalKey(IpAddress),
    DnsName: optionalKey(Schema_String),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
    ),
    PlacedPlayerSessions: optionalKey(Schema_Array(PlacedPlayerSession)),
    GameSessionData: optionalKey(LargeGameSessionData),
    MatchmakerData: optionalKey(MatchmakerData),
    PriorityConfigurationOverride: optionalKey(PriorityConfigurationOverride),
    PlayerGatewayStatus: optionalKey(PlayerGatewayStatus),
  }).annotate({ identifier: "GameSessionPlacement" }),
);

export type GameSessionPlacement = typeof GameSessionPlacement.Type;

export const UpdateContainerFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    GameServerContainerGroupDefinitionName: optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    PerInstanceContainerGroupDefinitionName: optionalKey(
      ContainerGroupDefinitionNameOrArn,
    ),
    GameServerContainerGroupsPerInstance: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    InstanceConnectionPortRange: optionalKey(ConnectionPortRange),
    InstanceInboundPermissionAuthorizations: optionalKey(
      Schema_Array(IpPermission).check(isMinLength(0), isMaxLength(50)),
    ),
    InstanceInboundPermissionRevocations: optionalKey(
      Schema_Array(IpPermission).check(isMinLength(0), isMaxLength(50)),
    ),
    DeploymentConfiguration: optionalKey(DeploymentConfiguration),
    Description: optionalKey(NonZeroAndMaxString),
    MetricGroups: optionalKey(
      Schema_Array(MetricGroup).check(isMinLength(0), isMaxLength(1)),
    ),
    NewGameSessionProtectionPolicy: optionalKey(ProtectionPolicy),
    GameSessionCreationLimitPolicy: optionalKey(GameSessionCreationLimitPolicy),
    LogConfiguration: optionalKey(LogConfiguration),
    RemoveAttributes: optionalKey(
      Schema_Array(ContainerFleetRemoveAttribute).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
  }),
);

export type UpdateContainerFleetInput = typeof UpdateContainerFleetInput.Type;

export const FleetDeployment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeploymentId: optionalKey(DeploymentId),
    FleetId: optionalKey(FleetId),
    GameServerBinaryArn: optionalKey(FleetBinaryArn),
    RollbackGameServerBinaryArn: optionalKey(FleetBinaryArn),
    PerInstanceBinaryArn: optionalKey(FleetBinaryArn),
    RollbackPerInstanceBinaryArn: optionalKey(FleetBinaryArn),
    DeploymentStatus: optionalKey(DeploymentStatus),
    DeploymentConfiguration: optionalKey(DeploymentConfiguration),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FleetDeployment" }),
);

export type FleetDeployment = typeof FleetDeployment.Type;

export const UpdateFleetCapacityInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: FleetIdOrArn,
    DesiredInstances: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MinSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaxSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Location: optionalKey(LocationStringModel),
    ManagedCapacityConfiguration: optionalKey(ManagedCapacityConfiguration),
  }),
);

export type UpdateFleetCapacityInput = typeof UpdateFleetCapacityInput.Type;

export const UpdateFleetCapacityOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    Location: optionalKey(LocationStringModel),
    ManagedCapacityConfiguration: optionalKey(ManagedCapacityConfiguration),
  }),
);

export type UpdateFleetCapacityOutput = typeof UpdateFleetCapacityOutput.Type;

export const FleetCapacity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    InstanceType: optionalKey(EC2InstanceType),
    InstanceCounts: optionalKey(EC2InstanceCounts),
    Location: optionalKey(LocationStringModel),
    GameServerContainerGroupCounts: optionalKey(GameServerContainerGroupCounts),
    ManagedCapacityConfiguration: optionalKey(ManagedCapacityConfiguration),
  }).annotate({ identifier: "FleetCapacity" }),
);

export type FleetCapacity = typeof FleetCapacity.Type;

export const UpdateGameSessionQueueInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: GameSessionQueueNameOrArn,
      TimeoutInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PlayerLatencyPolicies: optionalKey(Schema_Array(PlayerLatencyPolicy)),
      Destinations: optionalKey(Schema_Array(GameSessionQueueDestination)),
      FilterConfiguration: optionalKey(FilterConfiguration),
      PriorityConfiguration: optionalKey(PriorityConfiguration),
      CustomEventData: optionalKey(QueueCustomEventData),
      NotificationTarget: optionalKey(QueueSnsArnStringModel),
      AddLogDeliveryDestinations: optionalKey(
        Schema_Array(LogDeliveryDestination).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
      RemoveLogDeliveryDestinations: optionalKey(
        Schema_Array(LogDeliveryDestination).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
    }),
);

export type UpdateGameSessionQueueInput =
  typeof UpdateGameSessionQueueInput.Type;

export const GameSessionQueueLogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeliveryDestinations: Schema_Array(LogDeliveryDestination).check(
        isMinLength(1),
        isMaxLength(3),
      ),
    }).annotate({ identifier: "GameSessionQueueLogConfiguration" }),
  );

export type GameSessionQueueLogConfiguration =
  typeof GameSessionQueueLogConfiguration.Type;

export const ContainerFleet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetId: optionalKey(FleetId),
    FleetArn: optionalKey(FleetArn),
    FleetRoleArn: optionalKey(IamRoleArn),
    GameServerContainerGroupDefinitionName: optionalKey(
      ContainerGroupDefinitionName,
    ),
    GameServerContainerGroupDefinitionArn: optionalKey(
      ContainerGroupDefinitionArn,
    ),
    PerInstanceContainerGroupDefinitionName: optionalKey(
      ContainerGroupDefinitionName,
    ),
    PerInstanceContainerGroupDefinitionArn: optionalKey(
      ContainerGroupDefinitionArn,
    ),
    InstanceConnectionPortRange: optionalKey(ConnectionPortRange),
    InstanceInboundPermissions: optionalKey(
      Schema_Array(IpPermission).check(isMinLength(0), isMaxLength(50)),
    ),
    GameServerContainerGroupsPerInstance: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    MaximumGameServerContainerGroupsPerInstance: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    InstanceType: optionalKey(NonZeroAndMaxString),
    BillingType: optionalKey(ContainerFleetBillingType),
    Description: optionalKey(NonZeroAndMaxString),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MetricGroups: optionalKey(
      Schema_Array(MetricGroup).check(isMinLength(0), isMaxLength(1)),
    ),
    NewGameSessionProtectionPolicy: optionalKey(ProtectionPolicy),
    GameSessionCreationLimitPolicy: optionalKey(GameSessionCreationLimitPolicy),
    Status: optionalKey(ContainerFleetStatus),
    DeploymentDetails: optionalKey(DeploymentDetails),
    LogConfiguration: optionalKey(LogConfiguration),
    LocationAttributes: optionalKey(
      Schema_Array(ContainerFleetLocationAttributes),
    ),
    PlayerGatewayMode: optionalKey(PlayerGatewayMode),
  }).annotate({ identifier: "ContainerFleet" }),
);

export type ContainerFleet = typeof ContainerFleet.Type;

export const PlayerAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).annotate({
      identifier: "PlayerAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PlayerAttributeMap = typeof PlayerAttributeMap.Type;

export const CreateScriptOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Script: optionalKey(Script),
  }),
);

export type CreateScriptOutput = typeof CreateScriptOutput.Type;

export const DescribeScriptOutput = CreateScriptOutput;

export type DescribeScriptOutput = typeof DescribeScriptOutput.Type;

export const ListScriptsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scripts: optionalKey(Schema_Array(Script)),
    NextToken: optionalKey(NonEmptyString),
  }),
);

export type ListScriptsOutput = typeof ListScriptsOutput.Type;

export const UpdateScriptOutput = CreateScriptOutput;

export type UpdateScriptOutput = typeof UpdateScriptOutput.Type;

export const GetInstanceAccessOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceAccess: optionalKey(InstanceAccess),
  }),
);

export type GetInstanceAccessOutput = typeof GetInstanceAccessOutput.Type;

export const DescribeVpcPeeringConnectionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcPeeringConnections: optionalKey(Schema_Array(VpcPeeringConnection)),
    }),
  );

export type DescribeVpcPeeringConnectionsOutput =
  typeof DescribeVpcPeeringConnectionsOutput.Type;

export const LocationModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationName: optionalKey(LocationStringModel),
    LocationArn: optionalKey(LocationArnModel),
    PingBeacon: optionalKey(PingBeacon),
  }).annotate({ identifier: "LocationModel" }),
);

export type LocationModel = typeof LocationModel.Type;

export const CreateFleetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NonZeroAndMaxString,
    Description: optionalKey(NonZeroAndMaxString),
    BuildId: optionalKey(BuildIdOrArn),
    ScriptId: optionalKey(ScriptIdOrArn),
    ServerLaunchPath: optionalKey(LaunchPathStringModel),
    ServerLaunchParameters: optionalKey(LaunchParametersStringModel),
    LogPaths: optionalKey(Schema_Array(NonZeroAndMaxString)),
    EC2InstanceType: optionalKey(EC2InstanceType),
    EC2InboundPermissions: optionalKey(
      Schema_Array(IpPermission).check(isMinLength(0), isMaxLength(50)),
    ),
    NewGameSessionProtectionPolicy: optionalKey(ProtectionPolicy),
    RuntimeConfiguration: optionalKey(RuntimeConfiguration),
    ResourceCreationLimitPolicy: optionalKey(ResourceCreationLimitPolicy),
    MetricGroups: optionalKey(
      Schema_Array(MetricGroup).check(isMinLength(0), isMaxLength(1)),
    ),
    PeerVpcAwsAccountId: optionalKey(NonZeroAndMaxString),
    PeerVpcId: optionalKey(NonZeroAndMaxString),
    FleetType: optionalKey(FleetType),
    InstanceRoleArn: optionalKey(NonEmptyString),
    CertificateConfiguration: optionalKey(CertificateConfiguration),
    Locations: optionalKey(
      Schema_Array(LocationConfiguration).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    ComputeType: optionalKey(ComputeType),
    AnywhereConfiguration: optionalKey(AnywhereConfiguration),
    InstanceRoleCredentialsProvider: optionalKey(
      InstanceRoleCredentialsProvider,
    ),
    PlayerGatewayMode: optionalKey(PlayerGatewayMode),
    PlayerGatewayConfiguration: optionalKey(PlayerGatewayConfiguration),
  }),
);

export type CreateFleetInput = typeof CreateFleetInput.Type;

export const DescribeRuntimeConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuntimeConfiguration: optionalKey(RuntimeConfiguration),
    }),
  );

export type DescribeRuntimeConfigurationOutput =
  typeof DescribeRuntimeConfigurationOutput.Type;

export const UpdateRuntimeConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    Alias: optionalKey(Alias),
  }),
);

export type CreateAliasOutput = typeof CreateAliasOutput.Type;

export const DescribeAliasOutput = CreateAliasOutput;

export type DescribeAliasOutput = typeof DescribeAliasOutput.Type;

export const ListAliasesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Aliases: optionalKey(Schema_Array(Alias)),
    NextToken: optionalKey(NonEmptyString),
  }),
);

export type ListAliasesOutput = typeof ListAliasesOutput.Type;

export const UpdateAliasOutput = CreateAliasOutput;

export type UpdateAliasOutput = typeof UpdateAliasOutput.Type;

export const GetPlayerConnectionDetailsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GameSessionId: optionalKey(ArnStringModel),
      PlayerConnectionDetails: optionalKey(
        Schema_Array(PlayerConnectionDetail).check(isMinLength(1)),
      ),
    }),
  );

export type GetPlayerConnectionDetailsOutput =
  typeof GetPlayerConnectionDetailsOutput.Type;

export const DescribeContainerGroupPortMappingsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FleetId: optionalKey(FleetId),
      FleetArn: optionalKey(FleetArn),
      Location: optionalKey(LocationStringModel),
      ContainerGroupDefinitionArn: optionalKey(ContainerGroupDefinitionArn),
      ContainerGroupType: optionalKey(ContainerGroupType),
      ComputeName: optionalKey(ComputeName),
      InstanceId: optionalKey(InstanceId),
      ContainerGroupPortMappings: optionalKey(
        Schema_Array(ContainerGroupPortMapping),
      ),
    }),
  );

export type DescribeContainerGroupPortMappingsOutput =
  typeof DescribeContainerGroupPortMappingsOutput.Type;

export const GameServerContainerDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerName: NonZeroAnd128MaxAsciiString,
      DependsOn: optionalKey(
        Schema_Array(ContainerDependency).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      MountPoints: optionalKey(
        Schema_Array(ContainerMountPoint).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      EnvironmentOverride: optionalKey(
        Schema_Array(ContainerEnvironment).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
      ImageUri: ImageUriString,
      PortConfiguration: ContainerPortConfiguration,
      ServerSdkVersion: ServerSdkVersion,
      LinuxCapabilities: optionalKey(LinuxCapabilities),
      Vcpu: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          isLessThanOrEqualTo(10).annotate({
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
    Struct({
      ContainerName: NonZeroAnd128MaxAsciiString,
      DependsOn: optionalKey(
        Schema_Array(ContainerDependency).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      MountPoints: optionalKey(
        Schema_Array(ContainerMountPoint).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      EnvironmentOverride: optionalKey(
        Schema_Array(ContainerEnvironment).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
      Essential: optionalKey(Schema_Boolean),
      HealthCheck: optionalKey(ContainerHealthCheck),
      ImageUri: ImageUriString,
      MemoryHardLimitMebibytes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(1024000).annotate({
            expected: "a value less than or equal to 1024000",
          }),
        ),
      ),
      PortConfiguration: optionalKey(ContainerPortConfiguration),
      Vcpu: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      LinuxCapabilities: optionalKey(LinuxCapabilities),
    }).annotate({ identifier: "SupportContainerDefinitionInput" }),
);

export type SupportContainerDefinitionInput =
  typeof SupportContainerDefinitionInput.Type;

export const GameServerContainerDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContainerName: optionalKey(NonZeroAnd128MaxAsciiString),
      DependsOn: optionalKey(
        Schema_Array(ContainerDependency).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      MountPoints: optionalKey(
        Schema_Array(ContainerMountPoint).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      EnvironmentOverride: optionalKey(
        Schema_Array(ContainerEnvironment).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
      ImageUri: optionalKey(ImageUriString),
      PortConfiguration: optionalKey(ContainerPortConfiguration),
      ResolvedImageDigest: optionalKey(Sha256),
      ServerSdkVersion: optionalKey(ServerSdkVersion),
      LinuxCapabilities: optionalKey(LinuxCapabilities),
      Vcpu: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }).annotate({ identifier: "GameServerContainerDefinition" }),
);

export type GameServerContainerDefinition =
  typeof GameServerContainerDefinition.Type;

export const SupportContainerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerName: optionalKey(NonZeroAnd128MaxAsciiString),
    DependsOn: optionalKey(
      Schema_Array(ContainerDependency).check(isMinLength(1), isMaxLength(10)),
    ),
    MountPoints: optionalKey(
      Schema_Array(ContainerMountPoint).check(isMinLength(1), isMaxLength(10)),
    ),
    EnvironmentOverride: optionalKey(
      Schema_Array(ContainerEnvironment).check(isMinLength(1), isMaxLength(20)),
    ),
    Essential: optionalKey(Schema_Boolean),
    HealthCheck: optionalKey(ContainerHealthCheck),
    ImageUri: optionalKey(ImageUriString),
    MemoryHardLimitMebibytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        isLessThanOrEqualTo(1024000).annotate({
          expected: "a value less than or equal to 1024000",
        }),
      ),
    ),
    PortConfiguration: optionalKey(ContainerPortConfiguration),
    ResolvedImageDigest: optionalKey(Sha256),
    Vcpu: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0.125).annotate({
          expected: "a value greater than or equal to 0.125",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    LinuxCapabilities: optionalKey(LinuxCapabilities),
  }).annotate({ identifier: "SupportContainerDefinition" }),
);

export type SupportContainerDefinition = typeof SupportContainerDefinition.Type;

export const DescribeComputeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Compute: optionalKey(Compute),
  }),
);

export type DescribeComputeOutput = typeof DescribeComputeOutput.Type;

export const ListComputeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComputeList: optionalKey(Schema_Array(Compute)),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListComputeOutput = typeof ListComputeOutput.Type;

export const RegisterComputeOutput = DescribeComputeOutput;

export type RegisterComputeOutput = typeof RegisterComputeOutput.Type;

export const CreateFleetOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetAttributes: optionalKey(FleetAttributes),
    LocationStates: optionalKey(Schema_Array(LocationState)),
  }),
);

export type CreateFleetOutput = typeof CreateFleetOutput.Type;

export const DescribeFleetAttributesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetAttributes: optionalKey(Schema_Array(FleetAttributes)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeFleetAttributesOutput =
  typeof DescribeFleetAttributesOutput.Type;

export const DescribeFleetLocationAttributesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FleetId: optionalKey(FleetIdOrArn),
      FleetArn: optionalKey(FleetArn),
      LocationAttributes: optionalKey(Schema_Array(LocationAttributes)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeFleetLocationAttributesOutput =
  typeof DescribeFleetLocationAttributesOutput.Type;

export const CreateGameServerGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GameServerGroup: optionalKey(GameServerGroup),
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
  Struct({
    GameServerGroups: optionalKey(Schema_Array(GameServerGroup)),
    NextToken: optionalKey(NonZeroAndMaxString),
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
  Struct({
    GameSession: optionalKey(GameSession),
  }),
);

export type CreateGameSessionOutput = typeof CreateGameSessionOutput.Type;

export const DescribeGameSessionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GameSessions: optionalKey(Schema_Array(GameSession)),
    NextToken: optionalKey(NonZeroAndMaxString),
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
  Struct({
    GameSession: optionalKey(GameSession),
    ProtectionPolicy: optionalKey(ProtectionPolicy),
  }).annotate({ identifier: "GameSessionDetail" }),
);

export type GameSessionDetail = typeof GameSessionDetail.Type;

export const CreateMatchmakingConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Configuration: optionalKey(MatchmakingConfiguration),
    }),
  );

export type CreateMatchmakingConfigurationOutput =
  typeof CreateMatchmakingConfigurationOutput.Type;

export const DescribeMatchmakingConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Configurations: optionalKey(Schema_Array(MatchmakingConfiguration)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeMatchmakingConfigurationsOutput =
  typeof DescribeMatchmakingConfigurationsOutput.Type;

export const UpdateMatchmakingConfigurationOutput =
  CreateMatchmakingConfigurationOutput;

export type UpdateMatchmakingConfigurationOutput =
  typeof UpdateMatchmakingConfigurationOutput.Type;

export const DescribeGameSessionPlacementOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GameSessionPlacement: optionalKey(GameSessionPlacement),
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
    Struct({
      FleetDeployment: optionalKey(FleetDeployment),
      LocationalDeployments: optionalKey(LocationalDeployments),
    }),
);

export type DescribeFleetDeploymentOutput =
  typeof DescribeFleetDeploymentOutput.Type;

export const ListFleetDeploymentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FleetDeployments: optionalKey(Schema_Array(FleetDeployment)),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListFleetDeploymentsOutput = typeof ListFleetDeploymentsOutput.Type;

export const DescribeFleetCapacityOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FleetCapacity: optionalKey(Schema_Array(FleetCapacity)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeFleetCapacityOutput =
  typeof DescribeFleetCapacityOutput.Type;

export const DescribeFleetLocationCapacityOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FleetCapacity: optionalKey(FleetCapacity),
    }),
  );

export type DescribeFleetLocationCapacityOutput =
  typeof DescribeFleetLocationCapacityOutput.Type;

export const CreateGameSessionQueueInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: GameSessionQueueName,
      TimeoutInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PlayerLatencyPolicies: optionalKey(Schema_Array(PlayerLatencyPolicy)),
      Destinations: optionalKey(Schema_Array(GameSessionQueueDestination)),
      FilterConfiguration: optionalKey(FilterConfiguration),
      PriorityConfiguration: optionalKey(PriorityConfiguration),
      CustomEventData: optionalKey(QueueCustomEventData),
      NotificationTarget: optionalKey(QueueSnsArnStringModel),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
      LogConfiguration: optionalKey(GameSessionQueueLogConfiguration),
    }),
);

export type CreateGameSessionQueueInput =
  typeof CreateGameSessionQueueInput.Type;

export const GameSessionQueue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(GameSessionQueueName),
    GameSessionQueueArn: optionalKey(GameSessionQueueArn),
    TimeoutInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PlayerLatencyPolicies: optionalKey(Schema_Array(PlayerLatencyPolicy)),
    Destinations: optionalKey(Schema_Array(GameSessionQueueDestination)),
    FilterConfiguration: optionalKey(FilterConfiguration),
    PriorityConfiguration: optionalKey(PriorityConfiguration),
    CustomEventData: optionalKey(QueueCustomEventData),
    NotificationTarget: optionalKey(QueueSnsArnStringModel),
    LogConfiguration: optionalKey(GameSessionQueueLogConfiguration),
  }).annotate({ identifier: "GameSessionQueue" }),
);

export type GameSessionQueue = typeof GameSessionQueue.Type;

export const CreateContainerFleetOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerFleet: optionalKey(ContainerFleet),
  }),
);

export type CreateContainerFleetOutput = typeof CreateContainerFleetOutput.Type;

export const DescribeContainerFleetOutput = CreateContainerFleetOutput;

export type DescribeContainerFleetOutput =
  typeof DescribeContainerFleetOutput.Type;

export const ListContainerFleetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerFleets: optionalKey(
      Schema_Array(ContainerFleet).check(isMinLength(1)),
    ),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListContainerFleetsOutput = typeof ListContainerFleetsOutput.Type;

export const UpdateContainerFleetOutput = CreateContainerFleetOutput;

export type UpdateContainerFleetOutput = typeof UpdateContainerFleetOutput.Type;

export const Player = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlayerId: optionalKey(PlayerId),
    PlayerAttributes: optionalKey(PlayerAttributeMap),
    Team: optionalKey(NonZeroAndMaxString),
    LatencyInMs: optionalKey(LatencyMap),
  }).annotate({ identifier: "Player" }),
);

export type Player = typeof Player.Type;

export const CreateLocationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Location: optionalKey(LocationModel),
  }),
);

export type CreateLocationOutput = typeof CreateLocationOutput.Type;

export const ListLocationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Locations: optionalKey(Schema_Array(LocationModel)),
    NextToken: optionalKey(NonZeroAndMaxString),
  }),
);

export type ListLocationsOutput = typeof ListLocationsOutput.Type;

export const CreateContainerGroupDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: ContainerGroupDefinitionName,
      ContainerGroupType: optionalKey(ContainerGroupType),
      TotalMemoryLimitMebibytes: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        isLessThanOrEqualTo(1024000).annotate({
          expected: "a value less than or equal to 1024000",
        }),
      ),
      TotalVcpuLimit: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      GameServerContainerDefinition: optionalKey(
        GameServerContainerDefinitionInput,
      ),
      SupportContainerDefinitions: optionalKey(
        Schema_Array(SupportContainerDefinitionInput).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      OperatingSystem: ContainerOperatingSystem,
      VersionDescription: optionalKey(NonZeroAndMaxString),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
  );

export type CreateContainerGroupDefinitionInput =
  typeof CreateContainerGroupDefinitionInput.Type;

export const UpdateContainerGroupDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: ContainerGroupDefinitionNameOrArn,
      GameServerContainerDefinition: optionalKey(
        GameServerContainerDefinitionInput,
      ),
      SupportContainerDefinitions: optionalKey(
        Schema_Array(SupportContainerDefinitionInput).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      TotalMemoryLimitMebibytes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(1024000).annotate({
            expected: "a value less than or equal to 1024000",
          }),
        ),
      ),
      TotalVcpuLimit: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.125).annotate({
            expected: "a value greater than or equal to 0.125",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      VersionDescription: optionalKey(NonZeroAndMaxString),
      SourceVersionNumber: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      OperatingSystem: optionalKey(ContainerOperatingSystem),
      RemoveAttributes: optionalKey(
        Schema_Array(ContainerGroupDefinitionRemoveAttribute).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    }),
  );

export type UpdateContainerGroupDefinitionInput =
  typeof UpdateContainerGroupDefinitionInput.Type;

export const ContainerGroupDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerGroupDefinitionArn: optionalKey(ContainerGroupDefinitionArn),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OperatingSystem: optionalKey(ContainerOperatingSystem),
    Name: ContainerGroupDefinitionName,
    ContainerGroupType: optionalKey(ContainerGroupType),
    TotalMemoryLimitMebibytes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        isLessThanOrEqualTo(1024000).annotate({
          expected: "a value less than or equal to 1024000",
        }),
      ),
    ),
    TotalVcpuLimit: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0.125).annotate({
          expected: "a value greater than or equal to 0.125",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    GameServerContainerDefinition: optionalKey(GameServerContainerDefinition),
    SupportContainerDefinitions: optionalKey(
      Schema_Array(SupportContainerDefinition).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    ),
    VersionNumber: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    VersionDescription: optionalKey(NonZeroAndMaxString),
    Status: optionalKey(ContainerGroupDefinitionStatus),
    StatusReason: optionalKey(NonZeroAndMaxString),
  }).annotate({ identifier: "ContainerGroupDefinition" }),
);

export type ContainerGroupDefinition = typeof ContainerGroupDefinition.Type;

export const DescribeGameSessionDetailsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GameSessionDetails: optionalKey(Schema_Array(GameSessionDetail)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
  );

export type DescribeGameSessionDetailsOutput =
  typeof DescribeGameSessionDetailsOutput.Type;

export const CreateGameSessionQueueOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GameSessionQueue: optionalKey(GameSessionQueue),
    }),
);

export type CreateGameSessionQueueOutput =
  typeof CreateGameSessionQueueOutput.Type;

export const DescribeGameSessionQueuesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GameSessionQueues: optionalKey(Schema_Array(GameSessionQueue)),
      NextToken: optionalKey(NonZeroAndMaxString),
    }),
);

export type DescribeGameSessionQueuesOutput =
  typeof DescribeGameSessionQueuesOutput.Type;

export const UpdateGameSessionQueueOutput = CreateGameSessionQueueOutput;

export type UpdateGameSessionQueueOutput =
  typeof UpdateGameSessionQueueOutput.Type;

export const StartMatchBackfillInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TicketId: optionalKey(MatchmakingIdStringModel),
    ConfigurationName: MatchmakingConfigurationName,
    GameSessionArn: optionalKey(ArnStringModel),
    Players: Schema_Array(Player),
  }),
);

export type StartMatchBackfillInput = typeof StartMatchBackfillInput.Type;

export const StartMatchmakingInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TicketId: optionalKey(MatchmakingIdStringModel),
    ConfigurationName: MatchmakingConfigurationName,
    Players: Schema_Array(Player),
  }),
);

export type StartMatchmakingInput = typeof StartMatchmakingInput.Type;

export const MatchmakingTicket = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TicketId: optionalKey(MatchmakingIdStringModel),
    ConfigurationName: optionalKey(MatchmakingIdStringModel),
    ConfigurationArn: optionalKey(MatchmakingConfigurationArn),
    Status: optionalKey(MatchmakingConfigurationStatus),
    StatusReason: optionalKey(Schema_String),
    StatusMessage: optionalKey(Schema_String),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Players: optionalKey(Schema_Array(Player)),
    GameSessionConnectionInfo: optionalKey(GameSessionConnectionInfo),
    EstimatedWaitTime: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "MatchmakingTicket" }),
);

export type MatchmakingTicket = typeof MatchmakingTicket.Type;

export const CreateContainerGroupDefinitionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerGroupDefinition: optionalKey(ContainerGroupDefinition),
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
    Struct({
      ContainerGroupDefinitions: optionalKey(
        Schema_Array(ContainerGroupDefinition),
      ),
      NextToken: optionalKey(NonZeroAndMaxString),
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
  Struct({
    TicketList: optionalKey(Schema_Array(MatchmakingTicket)),
  }),
);

export type DescribeMatchmakingOutput = typeof DescribeMatchmakingOutput.Type;

export const StartMatchBackfillOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchmakingTicket: optionalKey(MatchmakingTicket),
  }),
);

export type StartMatchBackfillOutput = typeof StartMatchBackfillOutput.Type;

export const StartMatchmakingOutput = StartMatchBackfillOutput;

export type StartMatchmakingOutput = typeof StartMatchmakingOutput.Type;
