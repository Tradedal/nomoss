// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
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
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u007e]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\(\\)\\.\\-/_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ami-[a-z0-9]{1,17}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u")),
);

export const AttachLoadBalancerTargetGroupsResultType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
  );

export type AttachLoadBalancerTargetGroupsResultType =
  typeof AttachLoadBalancerTargetGroupsResultType.Type;

export const AttachLoadBalancersResultType =
  AttachLoadBalancerTargetGroupsResultType;

export type AttachLoadBalancersResultType =
  typeof AttachLoadBalancersResultType.Type;

export const AttachTrafficSourcesResultType =
  AttachLoadBalancerTargetGroupsResultType;

export type AttachTrafficSourcesResultType =
  typeof AttachTrafficSourcesResultType.Type;

export const CompleteLifecycleActionAnswer =
  AttachLoadBalancerTargetGroupsResultType;

export type CompleteLifecycleActionAnswer =
  typeof CompleteLifecycleActionAnswer.Type;

export const DeleteLifecycleHookAnswer =
  AttachLoadBalancerTargetGroupsResultType;

export type DeleteLifecycleHookAnswer = typeof DeleteLifecycleHookAnswer.Type;

export const DeleteWarmPoolAnswer = AttachLoadBalancerTargetGroupsResultType;

export type DeleteWarmPoolAnswer = typeof DeleteWarmPoolAnswer.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = typeof Unit.Type;

export const DescribeAccountLimitsAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        MaxNumberOfAutoScalingGroups: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MaxNumberOfLaunchConfigurations: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        NumberOfAutoScalingGroups: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        NumberOfLaunchConfigurations: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }),
    ),
);

export type DescribeAccountLimitsAnswer =
  typeof DescribeAccountLimitsAnswer.Type;

export const DetachLoadBalancerTargetGroupsResultType =
  AttachLoadBalancerTargetGroupsResultType;

export type DetachLoadBalancerTargetGroupsResultType =
  typeof DetachLoadBalancerTargetGroupsResultType.Type;

export const DetachLoadBalancersResultType =
  AttachLoadBalancerTargetGroupsResultType;

export type DetachLoadBalancersResultType =
  typeof DetachLoadBalancersResultType.Type;

export const DetachTrafficSourcesResultType =
  AttachLoadBalancerTargetGroupsResultType;

export type DetachTrafficSourcesResultType =
  typeof DetachTrafficSourcesResultType.Type;

export const PutAccountSettingAnswer = AttachLoadBalancerTargetGroupsResultType;

export type PutAccountSettingAnswer = typeof PutAccountSettingAnswer.Type;

export const PutLifecycleHookAnswer = AttachLoadBalancerTargetGroupsResultType;

export type PutLifecycleHookAnswer = typeof PutLifecycleHookAnswer.Type;

export const PutWarmPoolAnswer = AttachLoadBalancerTargetGroupsResultType;

export type PutWarmPoolAnswer = typeof PutWarmPoolAnswer.Type;

export const RecordLifecycleActionHeartbeatAnswer =
  AttachLoadBalancerTargetGroupsResultType;

export type RecordLifecycleActionHeartbeatAnswer =
  typeof RecordLifecycleActionHeartbeatAnswer.Type;

export const SetInstanceProtectionAnswer =
  AttachLoadBalancerTargetGroupsResultType;

export type SetInstanceProtectionAnswer =
  typeof SetInstanceProtectionAnswer.Type;

export const XmlStringMaxLen19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(19),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen19" }),
  ),
);

export type XmlStringMaxLen19 = typeof XmlStringMaxLen19.Type;

export const XmlStringMaxLen255 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen255" }),
  ),
);

export type XmlStringMaxLen255 = typeof XmlStringMaxLen255.Type;

export const XmlStringMaxLen511 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(511),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen511" }),
  ),
);

export type XmlStringMaxLen511 = typeof XmlStringMaxLen511.Type;

export const AsciiStringMaxLen255 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "AsciiStringMaxLen255" }),
  ),
);

export type AsciiStringMaxLen255 = typeof AsciiStringMaxLen255.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600),
    schemaPattern.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const LifecycleActionToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36).annotate({ identifier: "LifecycleActionToken" }),
  ),
);

export type LifecycleActionToken = typeof LifecycleActionToken.Type;

export const XmlStringMaxLen32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen32" }),
  ),
);

export type XmlStringMaxLen32 = typeof XmlStringMaxLen32.Type;

export const XmlStringMaxLen5000 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5000),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen5000" }),
  ),
);

export type XmlStringMaxLen5000 = typeof XmlStringMaxLen5000.Type;

export const XmlStringMaxLen1600 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen1600" }),
  ),
);

export type XmlStringMaxLen1600 = typeof XmlStringMaxLen1600.Type;

export const DeletionProtection = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("none"),
    Literal("prevent-force-deletion"),
    Literal("prevent-all-deletion"),
  ]).annotate({ identifier: "DeletionProtection" }),
);

export type DeletionProtection = typeof DeletionProtection.Type;

export const InstanceMaintenancePolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MinHealthyPercentage: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      MaxHealthyPercentage: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    }).annotate({ identifier: "InstanceMaintenancePolicy" }),
  ),
);

export type InstanceMaintenancePolicy = typeof InstanceMaintenancePolicy.Type;

export const XmlString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "XmlString" })),
);

export type XmlString = typeof XmlString.Type;

export const XmlStringUserData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(21847),
    schemaPattern.annotate({ identifier: "XmlStringUserData" }),
  ),
);

export type XmlStringUserData = typeof XmlStringUserData.Type;

export const InstanceMonitoring = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Enabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "InstanceMonitoring" }),
  ),
);

export type InstanceMonitoring = typeof InstanceMonitoring.Type;

export const SpotPrice = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "SpotPrice" }),
  ),
);

export type SpotPrice = typeof SpotPrice.Type;

export const XmlStringMaxLen64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen64" }),
  ),
);

export type XmlStringMaxLen64 = typeof XmlStringMaxLen64.Type;

export const CapacityForecast = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timestamps: awsXmlList(
      Schema_Array(Schema_String.annotate({ format: "date-time" })),
      "member",
      true,
    ),
    Values: awsXmlList(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      "member",
      true,
    ),
  }).annotate({ identifier: "CapacityForecast" }),
);

export type CapacityForecast = typeof CapacityForecast.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const RetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("retry-with-group-configuration"), Literal("none")]).annotate({
    identifier: "RetryStrategy",
  }),
);

export type RetryStrategy = typeof RetryStrategy.Type;

export const NotificationTargetResourceName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(255),
      schemaPattern.annotate({ identifier: "NotificationTargetResourceName" }),
    ),
);

export type NotificationTargetResourceName =
  typeof NotificationTargetResourceName.Type;

export const AnyPrintableAsciiStringMaxLen4000 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4000),
      schemaPattern_3.annotate({
        identifier: "AnyPrintableAsciiStringMaxLen4000",
      }),
    ),
  );

export type AnyPrintableAsciiStringMaxLen4000 =
  typeof AnyPrintableAsciiStringMaxLen4000.Type;

export const StepAdjustment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricIntervalLowerBound: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MetricIntervalUpperBound: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ScalingAdjustment: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "StepAdjustment" }),
);

export type StepAdjustment = typeof StepAdjustment.Type;

export const WarmPoolState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Stopped"),
    Literal("Running"),
    Literal("Hibernated"),
  ]).annotate({ identifier: "WarmPoolState" }),
);

export type WarmPoolState = typeof WarmPoolState.Type;

export const InstanceReusePolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReuseOnScaleIn: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "InstanceReusePolicy" }),
  ),
);

export type InstanceReusePolicy = typeof InstanceReusePolicy.Type;

export const RefreshStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Rolling"), Literal("ReplaceRootVolume")]).annotate({
    identifier: "RefreshStrategy",
  }),
);

export type RefreshStrategy = typeof RefreshStrategy.Type;

export const UpdatePlacementGroupParam = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "UpdatePlacementGroupParam" }),
  ),
);

export type UpdatePlacementGroupParam = typeof UpdatePlacementGroupParam.Type;

export const LaunchTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "LaunchTemplateName" }),
  ),
);

export type LaunchTemplateName = typeof LaunchTemplateName.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const CapacityDistributionStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("balanced-only"),
      Literal("balanced-best-effort"),
      Literal("reservations-then-balanced"),
    ]).annotate({ identifier: "CapacityDistributionStrategy" }),
);

export type CapacityDistributionStrategy =
  typeof CapacityDistributionStrategy.Type;

export const ImpairedZoneHealthCheckBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ReplaceUnhealthy"), Literal("IgnoreUnhealthy")]).annotate({
      identifier: "ImpairedZoneHealthCheckBehavior",
    }),
);

export type ImpairedZoneHealthCheckBehavior =
  typeof ImpairedZoneHealthCheckBehavior.Type;

export const CapacityReservationPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("capacity-reservations-only"),
      Literal("capacity-reservations-first"),
      Literal("none"),
      Literal("default"),
    ]).annotate({ identifier: "CapacityReservationPreference" }),
);

export type CapacityReservationPreference =
  typeof CapacityReservationPreference.Type;

export const ManagerIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ManagerIdentifier" }),
  ),
);

export type ManagerIdentifier = typeof ManagerIdentifier.Type;

export const InstanceMetadataHttpTokensState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("optional"), Literal("required")]).annotate({
      identifier: "InstanceMetadataHttpTokensState",
    }),
);

export type InstanceMetadataHttpTokensState =
  typeof InstanceMetadataHttpTokensState.Type;

export const InstanceMetadataEndpointState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "InstanceMetadataEndpointState",
    }),
);

export type InstanceMetadataEndpointState =
  typeof InstanceMetadataEndpointState.Type;

export const InstanceRefreshStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Successful"),
    Literal("Failed"),
    Literal("Cancelling"),
    Literal("Cancelled"),
    Literal("RollbackInProgress"),
    Literal("RollbackFailed"),
    Literal("RollbackSuccessful"),
    Literal("Baking"),
  ]).annotate({ identifier: "InstanceRefreshStatus" }),
);

export type InstanceRefreshStatus = typeof InstanceRefreshStatus.Type;

export const XmlStringMaxLen1023 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1023),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen1023" }),
  ),
);

export type XmlStringMaxLen1023 = typeof XmlStringMaxLen1023.Type;

export const ScalingActivityStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PendingSpotBidPlacement"),
    Literal("WaitingForSpotInstanceRequestId"),
    Literal("WaitingForSpotInstanceId"),
    Literal("WaitingForInstanceId"),
    Literal("PreInService"),
    Literal("InProgress"),
    Literal("WaitingForELBConnectionDraining"),
    Literal("MidLifecycleAction"),
    Literal("WaitingForInstanceWarmup"),
    Literal("Successful"),
    Literal("Failed"),
    Literal("Cancelled"),
    Literal("WaitingForConnectionDraining"),
    Literal("WaitingForInPlaceUpdateToStart"),
    Literal("WaitingForInPlaceUpdateToFinalize"),
    Literal("InPlaceUpdateInProgress"),
  ]).annotate({ identifier: "ScalingActivityStatusCode" }),
);

export type ScalingActivityStatusCode = typeof ScalingActivityStatusCode.Type;

export const AutoScalingGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32).annotate({ identifier: "AutoScalingGroupState" }),
  ),
);

export type AutoScalingGroupState = typeof AutoScalingGroupState.Type;

export const WarmPoolStatus = /* @__PURE__ */ initializeSchema(() =>
  Literal("PendingDelete").annotate({ identifier: "WarmPoolStatus" }),
);

export type WarmPoolStatus = typeof WarmPoolStatus.Type;

export const LifecycleState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("Pending:Wait"),
    Literal("Pending:Proceed"),
    Literal("Quarantined"),
    Literal("InService"),
    Literal("Terminating"),
    Literal("Terminating:Wait"),
    Literal("Terminating:Proceed"),
    Literal("Terminating:Retained"),
    Literal("Terminated"),
    Literal("Detaching"),
    Literal("Detached"),
    Literal("EnteringStandby"),
    Literal("Standby"),
    Literal("ReplacingRootVolume"),
    Literal("ReplacingRootVolume:Wait"),
    Literal("ReplacingRootVolume:Proceed"),
    Literal("RootVolumeReplaced"),
    Literal("Warmed:Pending"),
    Literal("Warmed:Pending:Wait"),
    Literal("Warmed:Pending:Proceed"),
    Literal("Warmed:Pending:Retained"),
    Literal("Warmed:Terminating"),
    Literal("Warmed:Terminating:Wait"),
    Literal("Warmed:Terminating:Proceed"),
    Literal("Warmed:Terminating:Retained"),
    Literal("Warmed:Terminated"),
    Literal("Warmed:Stopped"),
    Literal("Warmed:Running"),
    Literal("Warmed:Hibernated"),
  ]).annotate({ identifier: "LifecycleState" }),
);

export type LifecycleState = typeof LifecycleState.Type;

export const PredictiveScalingMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ForecastAndScale"), Literal("ForecastOnly")]).annotate({
    identifier: "PredictiveScalingMode",
  }),
);

export type PredictiveScalingMode = typeof PredictiveScalingMode.Type;

export const PredictiveScalingMaxCapacityBreachBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("HonorMaxCapacity"),
      Literal("IncreaseMaxCapacity"),
    ]).annotate({ identifier: "PredictiveScalingMaxCapacityBreachBehavior" }),
  );

export type PredictiveScalingMaxCapacityBreachBehavior =
  typeof PredictiveScalingMaxCapacityBreachBehavior.Type;

export const ScaleInProtectedInstances = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Refresh"), Literal("Ignore"), Literal("Wait")]).annotate({
    identifier: "ScaleInProtectedInstances",
  }),
);

export type ScaleInProtectedInstances = typeof ScaleInProtectedInstances.Type;

export const StandbyInstances = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Terminate"), Literal("Ignore"), Literal("Wait")]).annotate({
    identifier: "StandbyInstances",
  }),
);

export type StandbyInstances = typeof StandbyInstances.Type;

export const MixedInstanceSpotPrice = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "MixedInstanceSpotPrice" }),
  ),
);

export type MixedInstanceSpotPrice = typeof MixedInstanceSpotPrice.Type;

export const RetentionAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("retain"), Literal("terminate")]).annotate({
    identifier: "RetentionAction",
  }),
);

export type RetentionAction = typeof RetentionAction.Type;

export const BlockDeviceEbsVolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "BlockDeviceEbsVolumeType" }),
  ),
);

export type BlockDeviceEbsVolumeType = typeof BlockDeviceEbsVolumeType.Type;

export const InstanceRefreshLivePoolProgress = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PercentageComplete: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        InstancesToUpdate: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "InstanceRefreshLivePoolProgress" }),
    ),
);

export type InstanceRefreshLivePoolProgress =
  typeof InstanceRefreshLivePoolProgress.Type;

export const InstanceRefreshWarmPoolProgress = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PercentageComplete: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        InstancesToUpdate: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "InstanceRefreshWarmPoolProgress" }),
    ),
);

export type InstanceRefreshWarmPoolProgress =
  typeof InstanceRefreshWarmPoolProgress.Type;

export const MetricType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ASGAverageCPUUtilization"),
    Literal("ASGAverageCPUUtilizationHighResolution"),
    Literal("ASGAverageNetworkIn"),
    Literal("ASGAverageNetworkOut"),
    Literal("ALBRequestCountPerTarget"),
  ]).annotate({ identifier: "MetricType" }),
);

export type MetricType = typeof MetricType.Type;

export const MetricDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "MetricDimension" }),
);

export type MetricDimension = typeof MetricDimension.Type;

export const MetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Average"),
    Literal("Minimum"),
    Literal("Maximum"),
    Literal("SampleCount"),
    Literal("Sum"),
  ]).annotate({ identifier: "MetricStatistic" }),
);

export type MetricStatistic = typeof MetricStatistic.Type;

export const ImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(21),
    schemaPattern_5.annotate({ identifier: "ImageId" }),
  ),
);

export type ImageId = typeof ImageId.Type;

export const TargetCapacityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("on-demand-capacity-reservation"),
    Literal("capacity-block"),
    Literal("interruptible-capacity-reservation"),
    Literal("on-demand"),
  ]).annotate({ identifier: "TargetCapacityType" }),
);

export type TargetCapacityType = typeof TargetCapacityType.Type;

export const PredefinedMetricPairType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ASGCPUUtilization"),
    Literal("ASGNetworkIn"),
    Literal("ASGNetworkOut"),
    Literal("ALBRequestCount"),
  ]).annotate({ identifier: "PredefinedMetricPairType" }),
);

export type PredefinedMetricPairType = typeof PredefinedMetricPairType.Type;

export const PredefinedScalingMetricType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ASGAverageCPUUtilization"),
      Literal("ASGAverageNetworkIn"),
      Literal("ASGAverageNetworkOut"),
      Literal("ALBRequestCountPerTarget"),
    ]).annotate({ identifier: "PredefinedScalingMetricType" }),
);

export type PredefinedScalingMetricType =
  typeof PredefinedScalingMetricType.Type;

export const PredefinedLoadMetricType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ASGTotalCPUUtilization"),
    Literal("ASGTotalNetworkIn"),
    Literal("ASGTotalNetworkOut"),
    Literal("ALBTargetGroupRequestCount"),
  ]).annotate({ identifier: "PredefinedLoadMetricType" }),
);

export type PredefinedLoadMetricType = typeof PredefinedLoadMetricType.Type;

export const XmlStringMaxLen2047 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2047),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen2047" }),
  ),
);

export type XmlStringMaxLen2047 = typeof XmlStringMaxLen2047.Type;

export const XmlStringMetricLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2047),
    schemaPattern.annotate({ identifier: "XmlStringMetricLabel" }),
  ),
);

export type XmlStringMetricLabel = typeof XmlStringMetricLabel.Type;

export const VCpuCountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Max: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "VCpuCountRequest" }),
);

export type VCpuCountRequest = typeof VCpuCountRequest.Type;

export const MemoryMiBRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Max: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "MemoryMiBRequest" }),
);

export type MemoryMiBRequest = typeof MemoryMiBRequest.Type;

export const CpuManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("intel"),
    Literal("amd"),
    Literal("amazon-web-services"),
    Literal("apple"),
  ]).annotate({ identifier: "CpuManufacturer" }),
);

export type CpuManufacturer = typeof CpuManufacturer.Type;

export const MemoryGiBPerVCpuRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Min: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Max: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "MemoryGiBPerVCpuRequest" }),
  ),
);

export type MemoryGiBPerVCpuRequest = typeof MemoryGiBPerVCpuRequest.Type;

export const ExcludedInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(30),
    schemaPattern_6.annotate({ identifier: "ExcludedInstance" }),
  ),
);

export type ExcludedInstance = typeof ExcludedInstance.Type;

export const InstanceGeneration = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("current"), Literal("previous")]).annotate({
    identifier: "InstanceGeneration",
  }),
);

export type InstanceGeneration = typeof InstanceGeneration.Type;

export const BareMetal = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("excluded"),
    Literal("required"),
  ]).annotate({ identifier: "BareMetal" }),
);

export type BareMetal = typeof BareMetal.Type;

export const BurstablePerformance = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("excluded"),
    Literal("required"),
  ]).annotate({ identifier: "BurstablePerformance" }),
);

export type BurstablePerformance = typeof BurstablePerformance.Type;

export const NetworkInterfaceCountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Min: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Max: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "NetworkInterfaceCountRequest" }),
    ),
);

export type NetworkInterfaceCountRequest =
  typeof NetworkInterfaceCountRequest.Type;

export const LocalStorage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("excluded"),
    Literal("required"),
  ]).annotate({ identifier: "LocalStorage" }),
);

export type LocalStorage = typeof LocalStorage.Type;

export const LocalStorageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("hdd"), Literal("ssd")]).annotate({
    identifier: "LocalStorageType",
  }),
);

export type LocalStorageType = typeof LocalStorageType.Type;

export const TotalLocalStorageGBRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Min: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Max: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "TotalLocalStorageGBRequest" }),
  ),
);

export type TotalLocalStorageGBRequest = typeof TotalLocalStorageGBRequest.Type;

export const BaselineEbsBandwidthMbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Min: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Max: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" }),
    ),
);

export type BaselineEbsBandwidthMbpsRequest =
  typeof BaselineEbsBandwidthMbpsRequest.Type;

export const AcceleratorType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("gpu"), Literal("fpga"), Literal("inference")]).annotate({
    identifier: "AcceleratorType",
  }),
);

export type AcceleratorType = typeof AcceleratorType.Type;

export const AcceleratorCountRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Min: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Max: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "AcceleratorCountRequest" }),
  ),
);

export type AcceleratorCountRequest = typeof AcceleratorCountRequest.Type;

export const AcceleratorManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("nvidia"),
    Literal("amd"),
    Literal("amazon-web-services"),
    Literal("xilinx"),
  ]).annotate({ identifier: "AcceleratorManufacturer" }),
);

export type AcceleratorManufacturer = typeof AcceleratorManufacturer.Type;

export const AcceleratorName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("a100"),
    Literal("v100"),
    Literal("k80"),
    Literal("t4"),
    Literal("m60"),
    Literal("radeon-pro-v520"),
    Literal("vu9p"),
  ]).annotate({ identifier: "AcceleratorName" }),
);

export type AcceleratorName = typeof AcceleratorName.Type;

export const AcceleratorTotalMemoryMiBRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Min: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Max: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" }),
    ),
  );

export type AcceleratorTotalMemoryMiBRequest =
  typeof AcceleratorTotalMemoryMiBRequest.Type;

export const NetworkBandwidthGbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Min: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Max: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "NetworkBandwidthGbpsRequest" }),
    ),
);

export type NetworkBandwidthGbpsRequest =
  typeof NetworkBandwidthGbpsRequest.Type;

export const AllowedInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(30),
    schemaPattern_6.annotate({ identifier: "AllowedInstanceType" }),
  ),
);

export type AllowedInstanceType = typeof AllowedInstanceType.Type;

export const XmlStringMetricStat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "XmlStringMetricStat" }),
  ),
);

export type XmlStringMetricStat = typeof XmlStringMetricStat.Type;

export const PerformanceFactorReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        InstanceFamily: optionalKey(Schema_String),
      }).annotate({ identifier: "PerformanceFactorReferenceRequest" }),
    ),
  );

export type PerformanceFactorReferenceRequest =
  typeof PerformanceFactorReferenceRequest.Type;

export const AttachInstancesQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen19), "member", true),
    ),
    AutoScalingGroupName: XmlStringMaxLen255,
  }),
);

export type AttachInstancesQuery = typeof AttachInstancesQuery.Type;

export const ResourceContentionFault = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      message: optionalKey(XmlStringMaxLen255),
    }),
  ),
);

export type ResourceContentionFault = typeof ResourceContentionFault.Type;

export const ServiceLinkedRoleFailure = ResourceContentionFault;

export type ServiceLinkedRoleFailure = typeof ServiceLinkedRoleFailure.Type;

export const InstanceRefreshInProgressFault = ResourceContentionFault;

export type InstanceRefreshInProgressFault =
  typeof InstanceRefreshInProgressFault.Type;

export const AttachLoadBalancersType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    LoadBalancerNames: awsXmlList(
      Schema_Array(XmlStringMaxLen255),
      "member",
      true,
    ),
  }),
);

export type AttachLoadBalancersType = typeof AttachLoadBalancersType.Type;

export const BatchDeleteScheduledActionType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      ScheduledActionNames: awsXmlList(
        Schema_Array(XmlStringMaxLen255),
        "member",
        true,
      ),
    }),
);

export type BatchDeleteScheduledActionType =
  typeof BatchDeleteScheduledActionType.Type;

export const AlreadyExistsFault = ResourceContentionFault;

export type AlreadyExistsFault = typeof AlreadyExistsFault.Type;

export const LimitExceededFault = ResourceContentionFault;

export type LimitExceededFault = typeof LimitExceededFault.Type;

export const CancelInstanceRefreshType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    WaitForTransitioningInstances: optionalKey(Schema_Boolean),
  }),
);

export type CancelInstanceRefreshType = typeof CancelInstanceRefreshType.Type;

export const CancelInstanceRefreshAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        InstanceRefreshId: optionalKey(XmlStringMaxLen255),
      }),
    ),
);

export type CancelInstanceRefreshAnswer =
  typeof CancelInstanceRefreshAnswer.Type;

export const ActiveInstanceRefreshNotFoundFault = ResourceContentionFault;

export type ActiveInstanceRefreshNotFoundFault =
  typeof ActiveInstanceRefreshNotFoundFault.Type;

export const ResourceInUseFault = ResourceContentionFault;

export type ResourceInUseFault = typeof ResourceInUseFault.Type;

export const DeleteAutoScalingGroupType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    ForceDelete: optionalKey(Schema_Boolean),
  }),
);

export type DeleteAutoScalingGroupType = typeof DeleteAutoScalingGroupType.Type;

export const ScalingActivityInProgressFault = ResourceContentionFault;

export type ScalingActivityInProgressFault =
  typeof ScalingActivityInProgressFault.Type;

export const LaunchConfigurationNameType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LaunchConfigurationName: XmlStringMaxLen255,
    }),
);

export type LaunchConfigurationNameType =
  typeof LaunchConfigurationNameType.Type;

export const DeleteNotificationConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      TopicARN: XmlStringMaxLen255,
    }),
  );

export type DeleteNotificationConfigurationType =
  typeof DeleteNotificationConfigurationType.Type;

export const DeleteScheduledActionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    ScheduledActionName: XmlStringMaxLen255,
  }),
);

export type DeleteScheduledActionType = typeof DeleteScheduledActionType.Type;

export const DeleteWarmPoolType = DeleteAutoScalingGroupType;

export type DeleteWarmPoolType = typeof DeleteWarmPoolType.Type;

export const InvalidNextToken = ResourceContentionFault;

export type InvalidNextToken = typeof InvalidNextToken.Type;

export const DescribeAutoScalingNotificationTypesAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AutoScalingNotificationTypes: optionalKey(
          awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
        ),
      }),
    ),
  );

export type DescribeAutoScalingNotificationTypesAnswer =
  typeof DescribeAutoScalingNotificationTypesAnswer.Type;

export const DescribeLifecycleHookTypesAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        LifecycleHookTypes: optionalKey(
          awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
        ),
      }),
    ),
  );

export type DescribeLifecycleHookTypesAnswer =
  typeof DescribeLifecycleHookTypesAnswer.Type;

export const DetachInstancesQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen19), "member", true),
    ),
    AutoScalingGroupName: XmlStringMaxLen255,
    ShouldDecrementDesiredCapacity: Schema_Boolean,
  }),
);

export type DetachInstancesQuery = typeof DetachInstancesQuery.Type;

export const DetachLoadBalancersType = AttachLoadBalancersType;

export type DetachLoadBalancersType = typeof DetachLoadBalancersType.Type;

export const DisableMetricsCollectionQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      Metrics: optionalKey(
        awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
      ),
    }),
);

export type DisableMetricsCollectionQuery =
  typeof DisableMetricsCollectionQuery.Type;

export const EnableMetricsCollectionQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      Metrics: optionalKey(
        awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
      ),
      Granularity: XmlStringMaxLen255,
    }),
);

export type EnableMetricsCollectionQuery =
  typeof EnableMetricsCollectionQuery.Type;

export const EnterStandbyQuery = DetachInstancesQuery;

export type EnterStandbyQuery = typeof EnterStandbyQuery.Type;

export const ExitStandbyQuery = AttachInstancesQuery;

export type ExitStandbyQuery = typeof ExitStandbyQuery.Type;

export const GetPredictiveScalingForecastType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      PolicyName: XmlStringMaxLen255,
      StartTime: Schema_String.annotate({ format: "date-time" }),
      EndTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetPredictiveScalingForecastType =
  typeof GetPredictiveScalingForecastType.Type;

export const IdempotentCallInProgressFault = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Message: optionalKey(XmlStringMaxLen255),
      }),
    ),
);

export type IdempotentCallInProgressFault =
  typeof IdempotentCallInProgressFault.Type;

export const IdempotentParameterMismatchError = IdempotentCallInProgressFault;

export type IdempotentParameterMismatchError =
  typeof IdempotentParameterMismatchError.Type;

export const PutNotificationConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      TopicARN: XmlStringMaxLen255,
      NotificationTypes: awsXmlList(
        Schema_Array(XmlStringMaxLen255),
        "member",
        true,
      ),
    }),
  );

export type PutNotificationConfigurationType =
  typeof PutNotificationConfigurationType.Type;

export const PutScheduledUpdateGroupActionType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      ScheduledActionName: XmlStringMaxLen255,
      Time: optionalKey(Schema_String.annotate({ format: "date-time" })),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Recurrence: optionalKey(XmlStringMaxLen255),
      MinSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      DesiredCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      TimeZone: optionalKey(XmlStringMaxLen255),
    }),
  );

export type PutScheduledUpdateGroupActionType =
  typeof PutScheduledUpdateGroupActionType.Type;

export const ScalingProcessQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    ScalingProcesses: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
    ),
  }),
);

export type ScalingProcessQuery = typeof ScalingProcessQuery.Type;

export const RollbackInstanceRefreshType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
    }),
);

export type RollbackInstanceRefreshType =
  typeof RollbackInstanceRefreshType.Type;

export const RollbackInstanceRefreshAnswer = CancelInstanceRefreshAnswer;

export type RollbackInstanceRefreshAnswer =
  typeof RollbackInstanceRefreshAnswer.Type;

export const IrreversibleInstanceRefreshFault = ResourceContentionFault;

export type IrreversibleInstanceRefreshFault =
  typeof IrreversibleInstanceRefreshFault.Type;

export const SetDesiredCapacityType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    DesiredCapacity: Schema_Number.check(Schema_isFinite()),
    HonorCooldown: optionalKey(Schema_Boolean),
  }),
);

export type SetDesiredCapacityType = typeof SetDesiredCapacityType.Type;

export const SetInstanceProtectionQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: awsXmlList(Schema_Array(XmlStringMaxLen19), "member", true),
    AutoScalingGroupName: XmlStringMaxLen255,
    ProtectedFromScaleIn: Schema_Boolean,
  }),
);

export type SetInstanceProtectionQuery = typeof SetInstanceProtectionQuery.Type;

export const StartInstanceRefreshAnswer = CancelInstanceRefreshAnswer;

export type StartInstanceRefreshAnswer = typeof StartInstanceRefreshAnswer.Type;

export const TerminateInstanceInAutoScalingGroupType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: optionalKey(XmlStringMaxLen19),
      InstanceIds: optionalKey(
        awsXmlList(
          Schema_Array(XmlStringMaxLen19).check(
            isMinLength(1),
            isMaxLength(100),
          ),
          "member",
          true,
        ),
      ),
      AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
      ShouldDecrementDesiredCapacity: Schema_Boolean,
    }),
  );

export type TerminateInstanceInAutoScalingGroupType =
  typeof TerminateInstanceInAutoScalingGroupType.Type;

export const ScheduledUpdateGroupActionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScheduledActionName: XmlStringMaxLen255,
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Recurrence: optionalKey(XmlStringMaxLen255),
      MinSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      DesiredCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      TimeZone: optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "ScheduledUpdateGroupActionRequest" }),
  );

export type ScheduledUpdateGroupActionRequest =
  typeof ScheduledUpdateGroupActionRequest.Type;

export const AdjustmentType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AdjustmentType: optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "AdjustmentType" }),
  ),
);

export type AdjustmentType = typeof AdjustmentType.Type;

export const LoadBalancerState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LoadBalancerName: optionalKey(XmlStringMaxLen255),
      State: optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "LoadBalancerState" }),
  ),
);

export type LoadBalancerState = typeof LoadBalancerState.Type;

export const MetricCollectionType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Metric: optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "MetricCollectionType" }),
  ),
);

export type MetricCollectionType = typeof MetricCollectionType.Type;

export const MetricGranularityType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Granularity: optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "MetricGranularityType" }),
  ),
);

export type MetricGranularityType = typeof MetricGranularityType.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
      TopicARN: optionalKey(XmlStringMaxLen255),
      NotificationType: optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "NotificationConfiguration" }),
  ),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const ProcessType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProcessName: XmlStringMaxLen255,
  }).annotate({ identifier: "ProcessType" }),
);

export type ProcessType = typeof ProcessType.Type;

export const SuspendedProcess = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ProcessName: optionalKey(XmlStringMaxLen255),
      SuspensionReason: optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "SuspendedProcess" }),
  ),
);

export type SuspendedProcess = typeof SuspendedProcess.Type;

export const EnabledMetric = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Metric: optionalKey(XmlStringMaxLen255),
      Granularity: optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "EnabledMetric" }),
  ),
);

export type EnabledMetric = typeof EnabledMetric.Type;

export const AlarmSpecification = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Alarms: optionalKey(
        awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
      ),
    }).annotate({ identifier: "AlarmSpecification" }),
  ),
);

export type AlarmSpecification = typeof AlarmSpecification.Type;

export const AttachLoadBalancerTargetGroupsType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      TargetGroupARNs: awsXmlList(
        Schema_Array(XmlStringMaxLen511),
        "member",
        true,
      ),
    }),
  );

export type AttachLoadBalancerTargetGroupsType =
  typeof AttachLoadBalancerTargetGroupsType.Type;

export const DetachLoadBalancerTargetGroupsType =
  AttachLoadBalancerTargetGroupsType;

export type DetachLoadBalancerTargetGroupsType =
  typeof DetachLoadBalancerTargetGroupsType.Type;

export const TrafficSourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: XmlStringMaxLen511,
    Type: optionalKey(XmlStringMaxLen511),
  }).annotate({ identifier: "TrafficSourceIdentifier" }),
);

export type TrafficSourceIdentifier = typeof TrafficSourceIdentifier.Type;

export const LoadBalancerTargetGroupState = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LoadBalancerTargetGroupARN: optionalKey(XmlStringMaxLen511),
        State: optionalKey(XmlStringMaxLen255),
      }).annotate({ identifier: "LoadBalancerTargetGroupState" }),
    ),
);

export type LoadBalancerTargetGroupState =
  typeof LoadBalancerTargetGroupState.Type;

export const TrafficSourceState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TrafficSource: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(511),
          schemaPattern,
        ),
      ),
      State: optionalKey(XmlStringMaxLen255),
      Identifier: optionalKey(XmlStringMaxLen511),
      Type: optionalKey(XmlStringMaxLen511),
    }).annotate({ identifier: "TrafficSourceState" }),
  ),
);

export type TrafficSourceState = typeof TrafficSourceState.Type;

export const DeleteLifecycleHookType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LifecycleHookName: AsciiStringMaxLen255,
    AutoScalingGroupName: XmlStringMaxLen255,
  }),
);

export type DeleteLifecycleHookType = typeof DeleteLifecycleHookType.Type;

export const DescribeLifecycleHooksType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    LifecycleHookNames: optionalKey(
      awsXmlList(
        Schema_Array(AsciiStringMaxLen255).check(
          isMinLength(0),
          isMaxLength(50),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type DescribeLifecycleHooksType = typeof DescribeLifecycleHooksType.Type;

export const PutAccountSettingType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: AsciiStringMaxLen255,
    Value: AsciiStringMaxLen255,
  }),
);

export type PutAccountSettingType = typeof PutAccountSettingType.Type;

export const AccountSetting = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(AsciiStringMaxLen255),
      Value: optionalKey(AsciiStringMaxLen255),
      EnforcementType: optionalKey(AsciiStringMaxLen255),
      EnforcementDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DefaultValue: optionalKey(AsciiStringMaxLen255),
      EnforcedValue: optionalKey(AsciiStringMaxLen255),
    }).annotate({ identifier: "AccountSetting" }),
  ),
);

export type AccountSetting = typeof AccountSetting.Type;

export const DeletePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
    PolicyName: ResourceName,
  }),
);

export type DeletePolicyType = typeof DeletePolicyType.Type;

export const ExecutePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
    PolicyName: ResourceName,
    HonorCooldown: optionalKey(Schema_Boolean),
    MetricValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BreachThreshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ExecutePolicyType = typeof ExecutePolicyType.Type;

export const ScheduledUpdateGroupAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
      ScheduledActionName: optionalKey(XmlStringMaxLen255),
      ScheduledActionARN: optionalKey(ResourceName),
      Time: optionalKey(Schema_String.annotate({ format: "date-time" })),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Recurrence: optionalKey(XmlStringMaxLen255),
      MinSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxSize: optionalKey(Schema_Number.check(Schema_isFinite())),
      DesiredCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      TimeZone: optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "ScheduledUpdateGroupAction" }),
  ),
);

export type ScheduledUpdateGroupAction = typeof ScheduledUpdateGroupAction.Type;

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AlarmName: optionalKey(XmlStringMaxLen255),
      AlarmARN: optionalKey(ResourceName),
    }).annotate({ identifier: "Alarm" }),
  ),
);

export type Alarm = typeof Alarm.Type;

export const CapacityReservationTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CapacityReservationIds: optionalKey(
        awsXmlList(Schema_Array(AsciiStringMaxLen255), "member", true),
      ),
      CapacityReservationResourceGroupArns: optionalKey(
        awsXmlList(Schema_Array(ResourceName), "member", true),
      ),
    }).annotate({ identifier: "CapacityReservationTarget" }),
  ),
);

export type CapacityReservationTarget = typeof CapacityReservationTarget.Type;

export const CompleteLifecycleActionType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LifecycleHookName: AsciiStringMaxLen255,
      AutoScalingGroupName: ResourceName,
      LifecycleActionToken: optionalKey(LifecycleActionToken),
      LifecycleActionResult: Schema_String,
      InstanceId: optionalKey(XmlStringMaxLen19),
    }),
);

export type CompleteLifecycleActionType =
  typeof CompleteLifecycleActionType.Type;

export const RecordLifecycleActionHeartbeatType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LifecycleHookName: AsciiStringMaxLen255,
      AutoScalingGroupName: ResourceName,
      LifecycleActionToken: optionalKey(LifecycleActionToken),
      InstanceId: optionalKey(XmlStringMaxLen19),
    }),
  );

export type RecordLifecycleActionHeartbeatType =
  typeof RecordLifecycleActionHeartbeatType.Type;

export const SetInstanceHealthQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: XmlStringMaxLen19,
    HealthStatus: XmlStringMaxLen32,
    ShouldRespectGracePeriod: optionalKey(Schema_Boolean),
  }),
);

export type SetInstanceHealthQuery = typeof SetInstanceHealthQuery.Type;

export const DescribeTerminationPolicyTypesAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        TerminationPolicyTypes: optionalKey(
          awsXmlList(Schema_Array(XmlStringMaxLen1600), "member", true),
        ),
      }),
    ),
  );

export type DescribeTerminationPolicyTypesAnswer =
  typeof DescribeTerminationPolicyTypesAnswer.Type;

export const DescribeAccountSettingsType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Name: optionalKey(AsciiStringMaxLen255),
        NextToken: optionalKey(XmlString),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type DescribeAccountSettingsType =
  typeof DescribeAccountSettingsType.Type;

export const DescribeAutoScalingInstancesType =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        InstanceIds: optionalKey(
          awsXmlList(Schema_Array(XmlStringMaxLen19), "member", true),
        ),
        IncludeManagedResources: optionalKey(Schema_Boolean),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        NextToken: optionalKey(XmlString),
      }),
    ),
  );

export type DescribeAutoScalingInstancesType =
  typeof DescribeAutoScalingInstancesType.Type;

export const DescribeInstanceRefreshesType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      InstanceRefreshIds: optionalKey(
        awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
      ),
      NextToken: optionalKey(XmlString),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
);

export type DescribeInstanceRefreshesType =
  typeof DescribeInstanceRefreshesType.Type;

export const LaunchConfigurationNamesType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LaunchConfigurationNames: optionalKey(
          awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
        ),
        NextToken: optionalKey(XmlString),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type LaunchConfigurationNamesType =
  typeof LaunchConfigurationNamesType.Type;

export const DescribeLoadBalancerTargetGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      NextToken: optionalKey(XmlString),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  );

export type DescribeLoadBalancerTargetGroupsRequest =
  typeof DescribeLoadBalancerTargetGroupsRequest.Type;

export const DescribeLoadBalancersRequest =
  DescribeLoadBalancerTargetGroupsRequest;

export type DescribeLoadBalancersRequest =
  typeof DescribeLoadBalancersRequest.Type;

export const DescribeNotificationConfigurationsType =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AutoScalingGroupNames: optionalKey(
          awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
        ),
        IncludeManagedResources: optionalKey(Schema_Boolean),
        NextToken: optionalKey(XmlString),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
  );

export type DescribeNotificationConfigurationsType =
  typeof DescribeNotificationConfigurationsType.Type;

export const DescribeScheduledActionsType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
        ScheduledActionNames: optionalKey(
          awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
        ),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        IncludeManagedResources: optionalKey(Schema_Boolean),
        NextToken: optionalKey(XmlString),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type DescribeScheduledActionsType =
  typeof DescribeScheduledActionsType.Type;

export const DescribeTrafficSourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      TrafficSourceType: optionalKey(XmlStringMaxLen255),
      NextToken: optionalKey(XmlString),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
);

export type DescribeTrafficSourcesRequest =
  typeof DescribeTrafficSourcesRequest.Type;

export const DescribeWarmPoolType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
    NextToken: optionalKey(XmlString),
  }),
);

export type DescribeWarmPoolType = typeof DescribeWarmPoolType.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(XmlString),
      Values: optionalKey(awsXmlList(Schema_Array(XmlString), "member", true)),
    }).annotate({ identifier: "Filter" }),
  ),
);

export type Filter = typeof Filter.Type;

export const DescribePoliciesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
      PolicyNames: optionalKey(
        awsXmlList(Schema_Array(ResourceName), "member", true),
      ),
      PolicyTypes: optionalKey(
        awsXmlList(Schema_Array(XmlStringMaxLen64), "member", true),
      ),
      IncludeManagedResources: optionalKey(Schema_Boolean),
      NextToken: optionalKey(XmlString),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type DescribePoliciesType = typeof DescribePoliciesType.Type;

export const FailedScheduledUpdateGroupActionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScheduledActionName: XmlStringMaxLen255,
      ErrorCode: optionalKey(XmlStringMaxLen64),
      ErrorMessage: optionalKey(XmlString),
    }).annotate({ identifier: "FailedScheduledUpdateGroupActionRequest" }),
  );

export type FailedScheduledUpdateGroupActionRequest =
  typeof FailedScheduledUpdateGroupActionRequest.Type;

export const InstanceCollection = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      InstanceType: optionalKey(XmlStringMaxLen255),
      MarketType: optionalKey(XmlStringMaxLen64),
      SubnetId: optionalKey(XmlStringMaxLen255),
      AvailabilityZone: optionalKey(XmlStringMaxLen255),
      AvailabilityZoneId: optionalKey(XmlStringMaxLen255),
      InstanceIds: optionalKey(
        awsXmlList(Schema_Array(XmlStringMaxLen19), "member", true),
      ),
    }).annotate({ identifier: "InstanceCollection" }),
  ),
);

export type InstanceCollection = typeof InstanceCollection.Type;

export const LaunchInstancesError = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      InstanceType: optionalKey(XmlStringMaxLen255),
      MarketType: optionalKey(XmlStringMaxLen64),
      SubnetId: optionalKey(XmlStringMaxLen255),
      AvailabilityZone: optionalKey(XmlStringMaxLen255),
      AvailabilityZoneId: optionalKey(XmlStringMaxLen255),
      ErrorCode: optionalKey(XmlStringMaxLen64),
      ErrorMessage: optionalKey(XmlString),
    }).annotate({ identifier: "LaunchInstancesError" }),
  ),
);

export type LaunchInstancesError = typeof LaunchInstancesError.Type;

export const LaunchInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    RequestedCapacity: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ClientToken: ClientToken,
    AvailabilityZones: optionalKey(
      awsXmlList(
        Schema_Array(XmlStringMaxLen255).check(isMinLength(0), isMaxLength(1)),
        "member",
        true,
      ),
    ),
    AvailabilityZoneIds: optionalKey(
      awsXmlList(
        Schema_Array(XmlStringMaxLen255).check(isMinLength(0), isMaxLength(1)),
        "member",
        true,
      ),
    ),
    SubnetIds: optionalKey(
      awsXmlList(
        Schema_Array(XmlStringMaxLen255).check(isMinLength(0), isMaxLength(1)),
        "member",
        true,
      ),
    ),
    RetryStrategy: optionalKey(RetryStrategy),
  }),
);

export type LaunchInstancesRequest = typeof LaunchInstancesRequest.Type;

export const PutLifecycleHookType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LifecycleHookName: AsciiStringMaxLen255,
    AutoScalingGroupName: XmlStringMaxLen255,
    LifecycleTransition: optionalKey(Schema_String),
    RoleARN: optionalKey(XmlStringMaxLen255),
    NotificationTargetARN: optionalKey(NotificationTargetResourceName),
    NotificationMetadata: optionalKey(AnyPrintableAsciiStringMaxLen4000),
    HeartbeatTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
    DefaultResult: optionalKey(Schema_String),
  }),
);

export type PutLifecycleHookType = typeof PutLifecycleHookType.Type;

export const LifecycleHookSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LifecycleHookName: AsciiStringMaxLen255,
    LifecycleTransition: Schema_String,
    NotificationMetadata: optionalKey(AnyPrintableAsciiStringMaxLen4000),
    HeartbeatTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
    DefaultResult: optionalKey(Schema_String),
    NotificationTargetARN: optionalKey(NotificationTargetResourceName),
    RoleARN: optionalKey(XmlStringMaxLen255),
  }).annotate({ identifier: "LifecycleHookSpecification" }),
);

export type LifecycleHookSpecification = typeof LifecycleHookSpecification.Type;

export const LifecycleHook = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LifecycleHookName: optionalKey(AsciiStringMaxLen255),
      AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
      LifecycleTransition: optionalKey(Schema_String),
      NotificationTargetARN: optionalKey(NotificationTargetResourceName),
      RoleARN: optionalKey(XmlStringMaxLen255),
      NotificationMetadata: optionalKey(AnyPrintableAsciiStringMaxLen4000),
      HeartbeatTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      GlobalTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      DefaultResult: optionalKey(Schema_String),
    }).annotate({ identifier: "LifecycleHook" }),
  ),
);

export type LifecycleHook = typeof LifecycleHook.Type;

export const PutWarmPoolType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    MaxGroupPreparedCapacity: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ),
    ),
    MinSize: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PoolState: optionalKey(WarmPoolState),
    InstanceReusePolicy: optionalKey(InstanceReusePolicy),
  }),
);

export type PutWarmPoolType = typeof PutWarmPoolType.Type;

export const LaunchTemplateSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LaunchTemplateId: optionalKey(XmlStringMaxLen255),
        LaunchTemplateName: optionalKey(LaunchTemplateName),
        Version: optionalKey(XmlStringMaxLen255),
      }).annotate({ identifier: "LaunchTemplateSpecification" }),
    ),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: optionalKey(XmlString),
    ResourceType: optionalKey(XmlString),
    Key: TagKey,
    Value: optionalKey(TagValue),
    PropagateAtLaunch: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TagDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceId: optionalKey(XmlString),
      ResourceType: optionalKey(XmlString),
      Key: optionalKey(TagKey),
      Value: optionalKey(TagValue),
      PropagateAtLaunch: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "TagDescription" }),
  ),
);

export type TagDescription = typeof TagDescription.Type;

export const AvailabilityZoneDistribution = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        CapacityDistributionStrategy: optionalKey(CapacityDistributionStrategy),
      }).annotate({ identifier: "AvailabilityZoneDistribution" }),
    ),
);

export type AvailabilityZoneDistribution =
  typeof AvailabilityZoneDistribution.Type;

export const AvailabilityZoneImpairmentPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ZonalShiftEnabled: optionalKey(Schema_Boolean),
        ImpairedZoneHealthCheckBehavior: optionalKey(
          ImpairedZoneHealthCheckBehavior,
        ),
      }).annotate({ identifier: "AvailabilityZoneImpairmentPolicy" }),
    ),
  );

export type AvailabilityZoneImpairmentPolicy =
  typeof AvailabilityZoneImpairmentPolicy.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Principal: ManagerIdentifier,
  }).annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const InstanceMetadataOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HttpTokens: optionalKey(InstanceMetadataHttpTokensState),
      HttpPutResponseHopLimit: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(64).annotate({
            expected: "a value less than or equal to 64",
          }),
        ),
      ),
      HttpEndpoint: optionalKey(InstanceMetadataEndpointState),
    }).annotate({ identifier: "InstanceMetadataOptions" }),
  ),
);

export type InstanceMetadataOptions = typeof InstanceMetadataOptions.Type;

export const Activity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActivityId: XmlString,
    AutoScalingGroupName: XmlStringMaxLen255,
    Description: optionalKey(XmlString),
    Cause: XmlStringMaxLen1023,
    StartTime: Schema_String.annotate({ format: "date-time" }),
    EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    StatusCode: ScalingActivityStatusCode,
    StatusMessage: optionalKey(XmlStringMaxLen255),
    Progress: optionalKey(Schema_Number.check(Schema_isFinite())),
    Details: optionalKey(XmlString),
    AutoScalingGroupState: optionalKey(AutoScalingGroupState),
    AutoScalingGroupARN: optionalKey(ResourceName),
  }).annotate({ identifier: "Activity" }),
);

export type Activity = typeof Activity.Type;

export const WarmPoolConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MaxGroupPreparedCapacity: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
        ),
      ),
      MinSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PoolState: optionalKey(WarmPoolState),
      Status: optionalKey(WarmPoolStatus),
      InstanceReusePolicy: optionalKey(InstanceReusePolicy),
    }).annotate({ identifier: "WarmPoolConfiguration" }),
  ),
);

export type WarmPoolConfiguration = typeof WarmPoolConfiguration.Type;

export const RetentionTriggers = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TerminateHookAbandon: optionalKey(RetentionAction),
    }).annotate({ identifier: "RetentionTriggers" }),
  ),
);

export type RetentionTriggers = typeof RetentionTriggers.Type;

export const Ebs = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SnapshotId: optionalKey(XmlStringMaxLen255),
      VolumeSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
      VolumeType: optionalKey(BlockDeviceEbsVolumeType),
      DeleteOnTermination: optionalKey(Schema_Boolean),
      Iops: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(20000).annotate({
            expected: "a value less than or equal to 20000",
          }),
        ),
      ),
      Encrypted: optionalKey(Schema_Boolean),
      Throughput: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }).annotate({ identifier: "Ebs" }),
  ),
);

export type Ebs = typeof Ebs.Type;

export const InstanceRefreshProgressDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LivePoolProgress: optionalKey(InstanceRefreshLivePoolProgress),
        WarmPoolProgress: optionalKey(InstanceRefreshWarmPoolProgress),
      }).annotate({ identifier: "InstanceRefreshProgressDetails" }),
    ),
);

export type InstanceRefreshProgressDetails =
  typeof InstanceRefreshProgressDetails.Type;

export const PredefinedMetricSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PredefinedMetricType: MetricType,
      ResourceLabel: optionalKey(XmlStringMaxLen1023),
    }).annotate({ identifier: "PredefinedMetricSpecification" }),
);

export type PredefinedMetricSpecification =
  typeof PredefinedMetricSpecification.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespace: Schema_String,
    MetricName: Schema_String,
    Dimensions: optionalKey(
      awsXmlList(Schema_Array(MetricDimension), "member", true),
    ),
  }).annotate({ identifier: "Metric" }),
);

export type Metric = typeof Metric.Type;

export const DistributionSegment = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetCapacityTypes: optionalKey(
        awsXmlList(Schema_Array(TargetCapacityType), "member", true),
      ),
    }).annotate({ identifier: "DistributionSegment" }),
  ),
);

export type DistributionSegment = typeof DistributionSegment.Type;

export const PredictiveScalingPredefinedMetricPair =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PredefinedMetricType: PredefinedMetricPairType,
      ResourceLabel: optionalKey(XmlStringMaxLen1023),
    }).annotate({ identifier: "PredictiveScalingPredefinedMetricPair" }),
  );

export type PredictiveScalingPredefinedMetricPair =
  typeof PredictiveScalingPredefinedMetricPair.Type;

export const PredictiveScalingPredefinedScalingMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PredefinedMetricType: PredefinedScalingMetricType,
      ResourceLabel: optionalKey(XmlStringMaxLen1023),
    }).annotate({ identifier: "PredictiveScalingPredefinedScalingMetric" }),
  );

export type PredictiveScalingPredefinedScalingMetric =
  typeof PredictiveScalingPredefinedScalingMetric.Type;

export const PredictiveScalingPredefinedLoadMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PredefinedMetricType: PredefinedLoadMetricType,
      ResourceLabel: optionalKey(XmlStringMaxLen1023),
    }).annotate({ identifier: "PredictiveScalingPredefinedLoadMetric" }),
  );

export type PredictiveScalingPredefinedLoadMetric =
  typeof PredictiveScalingPredefinedLoadMetric.Type;

export const CpuPerformanceFactorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        References: optionalKey(
          awsXmlList(
            Schema_Array(PerformanceFactorReferenceRequest),
            "item",
            true,
          ),
        ),
      }).annotate({ identifier: "CpuPerformanceFactorRequest" }),
      {
        References: "Reference",
      },
    ),
);

export type CpuPerformanceFactorRequest =
  typeof CpuPerformanceFactorRequest.Type;

export const BatchPutScheduledUpdateGroupActionType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      ScheduledUpdateGroupActions: awsXmlList(
        Schema_Array(ScheduledUpdateGroupActionRequest),
        "member",
        true,
      ),
    }),
  );

export type BatchPutScheduledUpdateGroupActionType =
  typeof BatchPutScheduledUpdateGroupActionType.Type;

export const DescribeAdjustmentTypesAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        AdjustmentTypes: optionalKey(
          awsXmlList(Schema_Array(AdjustmentType), "member", true),
        ),
      }),
    ),
);

export type DescribeAdjustmentTypesAnswer =
  typeof DescribeAdjustmentTypesAnswer.Type;

export const DescribeLoadBalancersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LoadBalancers: optionalKey(
          awsXmlList(Schema_Array(LoadBalancerState), "member", true),
        ),
        NextToken: optionalKey(XmlString),
      }),
    ),
);

export type DescribeLoadBalancersResponse =
  typeof DescribeLoadBalancersResponse.Type;

export const DescribeMetricCollectionTypesAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Metrics: optionalKey(
          awsXmlList(Schema_Array(MetricCollectionType), "member", true),
        ),
        Granularities: optionalKey(
          awsXmlList(Schema_Array(MetricGranularityType), "member", true),
        ),
      }),
    ),
  );

export type DescribeMetricCollectionTypesAnswer =
  typeof DescribeMetricCollectionTypesAnswer.Type;

export const DescribeNotificationConfigurationsAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotificationConfigurations: awsXmlList(
        Schema_Array(NotificationConfiguration),
        "member",
        true,
      ),
      NextToken: optionalKey(XmlString),
    }),
  );

export type DescribeNotificationConfigurationsAnswer =
  typeof DescribeNotificationConfigurationsAnswer.Type;

export const ProcessesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Processes: optionalKey(
        awsXmlList(Schema_Array(ProcessType), "member", true),
      ),
    }),
  ),
);

export type ProcessesType = typeof ProcessesType.Type;

export const RefreshPreferences = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MinHealthyPercentage: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      InstanceWarmup: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      CheckpointPercentages: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(100).annotate({
                expected: "a value less than or equal to 100",
              }),
            ),
          ),
          "member",
          true,
        ),
      ),
      CheckpointDelay: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(172800).annotate({
            expected: "a value less than or equal to 172800",
          }),
        ),
      ),
      SkipMatching: optionalKey(Schema_Boolean),
      AutoRollback: optionalKey(Schema_Boolean),
      ScaleInProtectedInstances: optionalKey(ScaleInProtectedInstances),
      StandbyInstances: optionalKey(StandbyInstances),
      AlarmSpecification: optionalKey(AlarmSpecification),
      MaxHealthyPercentage: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      BakeTime: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(172800).annotate({
            expected: "a value less than or equal to 172800",
          }),
        ),
      ),
    }).annotate({ identifier: "RefreshPreferences" }),
  ),
);

export type RefreshPreferences = typeof RefreshPreferences.Type;

export const AttachTrafficSourcesType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    TrafficSources: awsXmlList(
      Schema_Array(TrafficSourceIdentifier),
      "member",
      true,
    ),
    SkipZonalShiftValidation: optionalKey(Schema_Boolean),
  }),
);

export type AttachTrafficSourcesType = typeof AttachTrafficSourcesType.Type;

export const DetachTrafficSourcesType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    TrafficSources: awsXmlList(
      Schema_Array(TrafficSourceIdentifier),
      "member",
      true,
    ),
  }),
);

export type DetachTrafficSourcesType = typeof DetachTrafficSourcesType.Type;

export const DescribeLoadBalancerTargetGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        LoadBalancerTargetGroups: optionalKey(
          awsXmlList(
            Schema_Array(LoadBalancerTargetGroupState),
            "member",
            true,
          ),
        ),
        NextToken: optionalKey(XmlString),
      }),
    ),
  );

export type DescribeLoadBalancerTargetGroupsResponse =
  typeof DescribeLoadBalancerTargetGroupsResponse.Type;

export const DescribeTrafficSourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        TrafficSources: optionalKey(
          awsXmlList(Schema_Array(TrafficSourceState), "member", true),
        ),
        NextToken: optionalKey(XmlString),
      }),
    ),
);

export type DescribeTrafficSourcesResponse =
  typeof DescribeTrafficSourcesResponse.Type;

export const DescribeAccountSettingsAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Settings: optionalKey(
          awsXmlList(Schema_Array(AccountSetting), "member", true),
        ),
        NextToken: optionalKey(XmlString),
      }),
    ),
);

export type DescribeAccountSettingsAnswer =
  typeof DescribeAccountSettingsAnswer.Type;

export const ScheduledActionsType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ScheduledUpdateGroupActions: optionalKey(
        awsXmlList(Schema_Array(ScheduledUpdateGroupAction), "member", true),
      ),
      NextToken: optionalKey(XmlString),
    }),
  ),
);

export type ScheduledActionsType = typeof ScheduledActionsType.Type;

export const PolicyARNType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PolicyARN: optionalKey(ResourceName),
      Alarms: optionalKey(awsXmlList(Schema_Array(Alarm), "member", true)),
    }),
  ),
);

export type PolicyARNType = typeof PolicyARNType.Type;

export const CapacityReservationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        CapacityReservationPreference: optionalKey(
          CapacityReservationPreference,
        ),
        CapacityReservationTarget: optionalKey(CapacityReservationTarget),
      }).annotate({ identifier: "CapacityReservationSpecification" }),
    ),
  );

export type CapacityReservationSpecification =
  typeof CapacityReservationSpecification.Type;

export const AutoScalingGroupNamesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AutoScalingGroupNames: optionalKey(
        awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
      ),
      IncludeInstances: optionalKey(Schema_Boolean),
      IncludeManagedResources: optionalKey(Schema_Boolean),
      NextToken: optionalKey(XmlString),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "member", true)),
    }),
  ),
);

export type AutoScalingGroupNamesType = typeof AutoScalingGroupNamesType.Type;

export const DescribeScalingActivitiesType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ActivityIds: optionalKey(
          awsXmlList(Schema_Array(XmlString), "member", true),
        ),
        AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
        IncludeDeletedGroups: optionalKey(Schema_Boolean),
        IncludeManagedResources: optionalKey(Schema_Boolean),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        NextToken: optionalKey(XmlString),
        Filters: optionalKey(awsXmlList(Schema_Array(Filter), "member", true)),
      }),
    ),
);

export type DescribeScalingActivitiesType =
  typeof DescribeScalingActivitiesType.Type;

export const DescribeTagsType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "member", true)),
      IncludeManagedResources: optionalKey(Schema_Boolean),
      NextToken: optionalKey(XmlString),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type DescribeTagsType = typeof DescribeTagsType.Type;

export const BatchDeleteScheduledActionAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        FailedScheduledActions: optionalKey(
          awsXmlList(
            Schema_Array(FailedScheduledUpdateGroupActionRequest),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type BatchDeleteScheduledActionAnswer =
  typeof BatchDeleteScheduledActionAnswer.Type;

export const BatchPutScheduledUpdateGroupActionAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        FailedScheduledUpdateGroupActions: optionalKey(
          awsXmlList(
            Schema_Array(FailedScheduledUpdateGroupActionRequest),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type BatchPutScheduledUpdateGroupActionAnswer =
  typeof BatchPutScheduledUpdateGroupActionAnswer.Type;

export const LaunchInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
      ClientToken: optionalKey(ClientToken),
      Instances: optionalKey(
        awsXmlList(Schema_Array(InstanceCollection), "member", true),
      ),
      Errors: optionalKey(
        awsXmlList(Schema_Array(LaunchInstancesError), "member", true),
      ),
    }),
  ),
);

export type LaunchInstancesResult = typeof LaunchInstancesResult.Type;

export const DescribeLifecycleHooksAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LifecycleHooks: optionalKey(
          awsXmlList(Schema_Array(LifecycleHook), "member", true),
        ),
      }),
    ),
);

export type DescribeLifecycleHooksAnswer =
  typeof DescribeLifecycleHooksAnswer.Type;

export const AutoScalingInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: XmlStringMaxLen19,
    InstanceType: optionalKey(XmlStringMaxLen255),
    AutoScalingGroupName: XmlStringMaxLen255,
    AvailabilityZone: XmlStringMaxLen255,
    AvailabilityZoneId: optionalKey(XmlStringMaxLen255),
    LifecycleState: XmlStringMaxLen32,
    HealthStatus: XmlStringMaxLen32,
    LaunchConfigurationName: optionalKey(XmlStringMaxLen255),
    LaunchTemplate: optionalKey(LaunchTemplateSpecification),
    ImageId: optionalKey(XmlStringMaxLen255),
    ProtectedFromScaleIn: Schema_Boolean,
    WeightedCapacity: optionalKey(XmlStringMaxLen32),
  }).annotate({ identifier: "AutoScalingInstanceDetails" }),
);

export type AutoScalingInstanceDetails = typeof AutoScalingInstanceDetails.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: XmlStringMaxLen19,
    InstanceType: optionalKey(XmlStringMaxLen255),
    AvailabilityZone: XmlStringMaxLen255,
    AvailabilityZoneId: optionalKey(XmlStringMaxLen255),
    LifecycleState: LifecycleState,
    HealthStatus: XmlStringMaxLen32,
    LaunchConfigurationName: optionalKey(XmlStringMaxLen255),
    LaunchTemplate: optionalKey(LaunchTemplateSpecification),
    ImageId: optionalKey(XmlStringMaxLen255),
    ProtectedFromScaleIn: Schema_Boolean,
    WeightedCapacity: optionalKey(XmlStringMaxLen32),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const CreateOrUpdateTagsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: awsXmlList(Schema_Array(Tag), "member", true),
  }),
);

export type CreateOrUpdateTagsType = typeof CreateOrUpdateTagsType.Type;

export const DeleteTagsType = CreateOrUpdateTagsType;

export type DeleteTagsType = typeof DeleteTagsType.Type;

export const TagsType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Tags: optionalKey(
        awsXmlList(Schema_Array(TagDescription), "member", true),
      ),
      NextToken: optionalKey(XmlString),
    }),
  ),
);

export type TagsType = typeof TagsType.Type;

export const ActivitiesType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Activities: awsXmlList(Schema_Array(Activity), "member", true),
    NextToken: optionalKey(XmlString),
  }),
);

export type ActivitiesType = typeof ActivitiesType.Type;

export const DetachInstancesAnswer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Activities: optionalKey(
        awsXmlList(Schema_Array(Activity), "member", true),
      ),
    }),
  ),
);

export type DetachInstancesAnswer = typeof DetachInstancesAnswer.Type;

export const EnterStandbyAnswer = DetachInstancesAnswer;

export type EnterStandbyAnswer = typeof EnterStandbyAnswer.Type;

export const ExitStandbyAnswer = DetachInstancesAnswer;

export type ExitStandbyAnswer = typeof ExitStandbyAnswer.Type;

export const ActivityType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Activity: optionalKey(Activity),
      Activities: optionalKey(
        awsXmlList(Schema_Array(Activity), "member", true),
      ),
    }),
  ),
);

export type ActivityType = typeof ActivityType.Type;

export const InstanceLifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RetentionTriggers: optionalKey(RetentionTriggers),
    }).annotate({ identifier: "InstanceLifecyclePolicy" }),
  ),
);

export type InstanceLifecyclePolicy = typeof InstanceLifecyclePolicy.Type;

export const BlockDeviceMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VirtualName: optionalKey(XmlStringMaxLen255),
    DeviceName: XmlStringMaxLen255,
    Ebs: optionalKey(Ebs),
    NoDevice: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "BlockDeviceMapping" }),
);

export type BlockDeviceMapping = typeof BlockDeviceMapping.Type;

export const RollbackDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RollbackReason: optionalKey(XmlStringMaxLen1023),
      RollbackStartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PercentageCompleteOnRollback: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      InstancesToUpdateOnRollback: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ProgressDetailsOnRollback: optionalKey(InstanceRefreshProgressDetails),
    }).annotate({ identifier: "RollbackDetails" }),
  ),
);

export type RollbackDetails = typeof RollbackDetails.Type;

export const TargetTrackingMetricStat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Metric: Metric,
    Stat: XmlStringMetricStat,
    Unit: optionalKey(Schema_String),
    Period: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "TargetTrackingMetricStat" }),
);

export type TargetTrackingMetricStat = typeof TargetTrackingMetricStat.Type;

export const MetricStat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Metric: Metric,
    Stat: XmlStringMetricStat,
    Unit: optionalKey(Schema_String),
  }).annotate({ identifier: "MetricStat" }),
);

export type MetricStat = typeof MetricStat.Type;

export const InstancesDistribution = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OnDemandAllocationStrategy: optionalKey(XmlString),
      OnDemandBaseCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      OnDemandPercentageAboveBaseCapacity: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SpotAllocationStrategy: optionalKey(XmlString),
      SpotInstancePools: optionalKey(Schema_Number.check(Schema_isFinite())),
      SpotMaxPrice: optionalKey(MixedInstanceSpotPrice),
      DistributionSegments: optionalKey(
        awsXmlList(Schema_Array(DistributionSegment), "member", true),
      ),
    }).annotate({ identifier: "InstancesDistribution" }),
  ),
);

export type InstancesDistribution = typeof InstancesDistribution.Type;

export const BaselinePerformanceFactorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Cpu: optionalKey(CpuPerformanceFactorRequest),
      }).annotate({ identifier: "BaselinePerformanceFactorsRequest" }),
    ),
  );

export type BaselinePerformanceFactorsRequest =
  typeof BaselinePerformanceFactorsRequest.Type;

export const AutoScalingInstancesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AutoScalingInstances: optionalKey(
        awsXmlList(Schema_Array(AutoScalingInstanceDetails), "member", true),
      ),
      NextToken: optionalKey(XmlString),
    }),
  ),
);

export type AutoScalingInstancesType = typeof AutoScalingInstancesType.Type;

export const DescribeWarmPoolAnswer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      WarmPoolConfiguration: optionalKey(WarmPoolConfiguration),
      Instances: optionalKey(
        awsXmlList(Schema_Array(Instance), "member", true),
      ),
      NextToken: optionalKey(XmlString),
    }),
  ),
);

export type DescribeWarmPoolAnswer = typeof DescribeWarmPoolAnswer.Type;

export const CreateLaunchConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LaunchConfigurationName: XmlStringMaxLen255,
      ImageId: optionalKey(XmlStringMaxLen255),
      KeyName: optionalKey(XmlStringMaxLen255),
      SecurityGroups: optionalKey(
        awsXmlList(Schema_Array(XmlString), "member", true),
      ),
      ClassicLinkVPCId: optionalKey(XmlStringMaxLen255),
      ClassicLinkVPCSecurityGroups: optionalKey(
        awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
      ),
      UserData: optionalKey(XmlStringUserData),
      InstanceId: optionalKey(XmlStringMaxLen19),
      InstanceType: optionalKey(XmlStringMaxLen255),
      KernelId: optionalKey(XmlStringMaxLen255),
      RamdiskId: optionalKey(XmlStringMaxLen255),
      BlockDeviceMappings: optionalKey(
        awsXmlList(Schema_Array(BlockDeviceMapping), "member", true),
      ),
      InstanceMonitoring: optionalKey(InstanceMonitoring),
      SpotPrice: optionalKey(SpotPrice),
      IamInstanceProfile: optionalKey(XmlStringMaxLen1600),
      EbsOptimized: optionalKey(Schema_Boolean),
      AssociatePublicIpAddress: optionalKey(Schema_Boolean),
      PlacementTenancy: optionalKey(XmlStringMaxLen64),
      MetadataOptions: optionalKey(InstanceMetadataOptions),
    }),
);

export type CreateLaunchConfigurationType =
  typeof CreateLaunchConfigurationType.Type;

export const LaunchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LaunchConfigurationName: XmlStringMaxLen255,
    LaunchConfigurationARN: optionalKey(ResourceName),
    ImageId: XmlStringMaxLen255,
    KeyName: optionalKey(XmlStringMaxLen255),
    SecurityGroups: optionalKey(
      awsXmlList(Schema_Array(XmlString), "member", true),
    ),
    ClassicLinkVPCId: optionalKey(XmlStringMaxLen255),
    ClassicLinkVPCSecurityGroups: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
    ),
    UserData: optionalKey(XmlStringUserData),
    InstanceType: XmlStringMaxLen255,
    KernelId: optionalKey(XmlStringMaxLen255),
    RamdiskId: optionalKey(XmlStringMaxLen255),
    BlockDeviceMappings: optionalKey(
      awsXmlList(Schema_Array(BlockDeviceMapping), "member", true),
    ),
    InstanceMonitoring: optionalKey(InstanceMonitoring),
    SpotPrice: optionalKey(SpotPrice),
    IamInstanceProfile: optionalKey(XmlStringMaxLen1600),
    CreatedTime: Schema_String.annotate({ format: "date-time" }),
    EbsOptimized: optionalKey(Schema_Boolean),
    AssociatePublicIpAddress: optionalKey(Schema_Boolean),
    PlacementTenancy: optionalKey(XmlStringMaxLen64),
    MetadataOptions: optionalKey(InstanceMetadataOptions),
  }).annotate({ identifier: "LaunchConfiguration" }),
);

export type LaunchConfiguration = typeof LaunchConfiguration.Type;

export const TargetTrackingMetricDataQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: XmlStringMaxLen64,
      Expression: optionalKey(XmlStringMaxLen2047),
      MetricStat: optionalKey(TargetTrackingMetricStat),
      Label: optionalKey(XmlStringMetricLabel),
      Period: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ReturnData: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "TargetTrackingMetricDataQuery" }),
);

export type TargetTrackingMetricDataQuery =
  typeof TargetTrackingMetricDataQuery.Type;

export const MetricDataQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: XmlStringMaxLen255,
    Expression: optionalKey(XmlStringMaxLen1023),
    MetricStat: optionalKey(MetricStat),
    Label: optionalKey(XmlStringMetricLabel),
    ReturnData: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MetricDataQuery" }),
);

export type MetricDataQuery = typeof MetricDataQuery.Type;

export const InstanceRequirements = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VCpuCount: VCpuCountRequest,
    MemoryMiB: MemoryMiBRequest,
    CpuManufacturers: optionalKey(
      awsXmlList(Schema_Array(CpuManufacturer), "member", true),
    ),
    MemoryGiBPerVCpu: optionalKey(MemoryGiBPerVCpuRequest),
    ExcludedInstanceTypes: optionalKey(
      awsXmlList(
        Schema_Array(ExcludedInstance).check(isMinLength(0), isMaxLength(400)),
        "member",
        true,
      ),
    ),
    InstanceGenerations: optionalKey(
      awsXmlList(Schema_Array(InstanceGeneration), "member", true),
    ),
    SpotMaxPricePercentageOverLowestPrice: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    OnDemandMaxPricePercentageOverLowestPrice: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BareMetal: optionalKey(BareMetal),
    BurstablePerformance: optionalKey(BurstablePerformance),
    RequireHibernateSupport: optionalKey(Schema_Boolean),
    NetworkInterfaceCount: optionalKey(NetworkInterfaceCountRequest),
    LocalStorage: optionalKey(LocalStorage),
    LocalStorageTypes: optionalKey(
      awsXmlList(Schema_Array(LocalStorageType), "member", true),
    ),
    TotalLocalStorageGB: optionalKey(TotalLocalStorageGBRequest),
    BaselineEbsBandwidthMbps: optionalKey(BaselineEbsBandwidthMbpsRequest),
    AcceleratorTypes: optionalKey(
      awsXmlList(Schema_Array(AcceleratorType), "member", true),
    ),
    AcceleratorCount: optionalKey(AcceleratorCountRequest),
    AcceleratorManufacturers: optionalKey(
      awsXmlList(Schema_Array(AcceleratorManufacturer), "member", true),
    ),
    AcceleratorNames: optionalKey(
      awsXmlList(Schema_Array(AcceleratorName), "member", true),
    ),
    AcceleratorTotalMemoryMiB: optionalKey(AcceleratorTotalMemoryMiBRequest),
    NetworkBandwidthGbps: optionalKey(NetworkBandwidthGbpsRequest),
    AllowedInstanceTypes: optionalKey(
      awsXmlList(
        Schema_Array(AllowedInstanceType).check(
          isMinLength(0),
          isMaxLength(400),
        ),
        "member",
        true,
      ),
    ),
    BaselinePerformanceFactors: optionalKey(BaselinePerformanceFactorsRequest),
  }).annotate({ identifier: "InstanceRequirements" }),
);

export type InstanceRequirements = typeof InstanceRequirements.Type;

export const LaunchConfigurationsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LaunchConfigurations: awsXmlList(
      Schema_Array(LaunchConfiguration),
      "member",
      true,
    ),
    NextToken: optionalKey(XmlString),
  }),
);

export type LaunchConfigurationsType = typeof LaunchConfigurationsType.Type;

export const CustomizedMetricSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        MetricName: optionalKey(Schema_String),
        Namespace: optionalKey(Schema_String),
        Dimensions: optionalKey(
          awsXmlList(Schema_Array(MetricDimension), "member", true),
        ),
        Statistic: optionalKey(MetricStatistic),
        Unit: optionalKey(Schema_String),
        Period: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        Metrics: optionalKey(
          awsXmlList(
            Schema_Array(TargetTrackingMetricDataQuery),
            "member",
            true,
          ),
        ),
      }).annotate({ identifier: "CustomizedMetricSpecification" }),
    ),
);

export type CustomizedMetricSpecification =
  typeof CustomizedMetricSpecification.Type;

export const PredictiveScalingCustomizedScalingMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetricDataQueries: awsXmlList(
        Schema_Array(MetricDataQuery),
        "member",
        true,
      ),
    }).annotate({ identifier: "PredictiveScalingCustomizedScalingMetric" }),
  );

export type PredictiveScalingCustomizedScalingMetric =
  typeof PredictiveScalingCustomizedScalingMetric.Type;

export const PredictiveScalingCustomizedLoadMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetricDataQueries: awsXmlList(
        Schema_Array(MetricDataQuery),
        "member",
        true,
      ),
    }).annotate({ identifier: "PredictiveScalingCustomizedLoadMetric" }),
  );

export type PredictiveScalingCustomizedLoadMetric =
  typeof PredictiveScalingCustomizedLoadMetric.Type;

export const PredictiveScalingCustomizedCapacityMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetricDataQueries: awsXmlList(
        Schema_Array(MetricDataQuery),
        "member",
        true,
      ),
    }).annotate({ identifier: "PredictiveScalingCustomizedCapacityMetric" }),
  );

export type PredictiveScalingCustomizedCapacityMetric =
  typeof PredictiveScalingCustomizedCapacityMetric.Type;

export const LaunchTemplateOverrides = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      InstanceType: optionalKey(XmlStringMaxLen255),
      WeightedCapacity: optionalKey(XmlStringMaxLen32),
      LaunchTemplateSpecification: optionalKey(LaunchTemplateSpecification),
      InstanceRequirements: optionalKey(InstanceRequirements),
      ImageId: optionalKey(ImageId),
    }).annotate({ identifier: "LaunchTemplateOverrides" }),
  ),
);

export type LaunchTemplateOverrides = typeof LaunchTemplateOverrides.Type;

export const TargetTrackingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PredefinedMetricSpecification: optionalKey(PredefinedMetricSpecification),
      CustomizedMetricSpecification: optionalKey(CustomizedMetricSpecification),
      TargetValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      DisableScaleIn: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "TargetTrackingConfiguration" }),
);

export type TargetTrackingConfiguration =
  typeof TargetTrackingConfiguration.Type;

export const PredictiveScalingMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TargetValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      PredefinedMetricPairSpecification: optionalKey(
        PredictiveScalingPredefinedMetricPair,
      ),
      PredefinedScalingMetricSpecification: optionalKey(
        PredictiveScalingPredefinedScalingMetric,
      ),
      PredefinedLoadMetricSpecification: optionalKey(
        PredictiveScalingPredefinedLoadMetric,
      ),
      CustomizedScalingMetricSpecification: optionalKey(
        PredictiveScalingCustomizedScalingMetric,
      ),
      CustomizedLoadMetricSpecification: optionalKey(
        PredictiveScalingCustomizedLoadMetric,
      ),
      CustomizedCapacityMetricSpecification: optionalKey(
        PredictiveScalingCustomizedCapacityMetric,
      ),
    }).annotate({ identifier: "PredictiveScalingMetricSpecification" }),
  );

export type PredictiveScalingMetricSpecification =
  typeof PredictiveScalingMetricSpecification.Type;

export const LaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LaunchTemplateSpecification: optionalKey(LaunchTemplateSpecification),
      Overrides: optionalKey(
        awsXmlList(Schema_Array(LaunchTemplateOverrides), "member", true),
      ),
    }).annotate({ identifier: "LaunchTemplate" }),
  ),
);

export type LaunchTemplate = typeof LaunchTemplate.Type;

export const LoadForecast = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timestamps: awsXmlList(
      Schema_Array(Schema_String.annotate({ format: "date-time" })),
      "member",
      true,
    ),
    Values: awsXmlList(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      "member",
      true,
    ),
    MetricSpecification: PredictiveScalingMetricSpecification,
  }).annotate({ identifier: "LoadForecast" }),
);

export type LoadForecast = typeof LoadForecast.Type;

export const PredictiveScalingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetricSpecifications: awsXmlList(
        Schema_Array(PredictiveScalingMetricSpecification),
        "member",
        true,
      ),
      Mode: optionalKey(PredictiveScalingMode),
      SchedulingBufferTime: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxCapacityBreachBehavior: optionalKey(
        PredictiveScalingMaxCapacityBreachBehavior,
      ),
      MaxCapacityBuffer: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "PredictiveScalingConfiguration" }),
);

export type PredictiveScalingConfiguration =
  typeof PredictiveScalingConfiguration.Type;

export const MixedInstancesPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LaunchTemplate: optionalKey(LaunchTemplate),
      InstancesDistribution: optionalKey(InstancesDistribution),
    }).annotate({ identifier: "MixedInstancesPolicy" }),
  ),
);

export type MixedInstancesPolicy = typeof MixedInstancesPolicy.Type;

export const GetPredictiveScalingForecastAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LoadForecast: awsXmlList(Schema_Array(LoadForecast), "member", true),
      CapacityForecast: CapacityForecast,
      UpdateTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetPredictiveScalingForecastAnswer =
  typeof GetPredictiveScalingForecastAnswer.Type;

export const PutScalingPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    PolicyName: XmlStringMaxLen255,
    PolicyType: optionalKey(XmlStringMaxLen64),
    AdjustmentType: optionalKey(XmlStringMaxLen255),
    MinAdjustmentStep: optionalKey(Schema_Number.check(Schema_isFinite())),
    MinAdjustmentMagnitude: optionalKey(Schema_Number.check(Schema_isFinite())),
    ScalingAdjustment: optionalKey(Schema_Number.check(Schema_isFinite())),
    Cooldown: optionalKey(Schema_Number.check(Schema_isFinite())),
    MetricAggregationType: optionalKey(XmlStringMaxLen32),
    StepAdjustments: optionalKey(
      awsXmlList(Schema_Array(StepAdjustment), "member", true),
    ),
    EstimatedInstanceWarmup: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    TargetTrackingConfiguration: optionalKey(TargetTrackingConfiguration),
    Enabled: optionalKey(Schema_Boolean),
    PredictiveScalingConfiguration: optionalKey(PredictiveScalingConfiguration),
  }),
);

export type PutScalingPolicyType = typeof PutScalingPolicyType.Type;

export const ScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
      PolicyName: optionalKey(XmlStringMaxLen255),
      PolicyARN: optionalKey(ResourceName),
      PolicyType: optionalKey(XmlStringMaxLen64),
      AdjustmentType: optionalKey(XmlStringMaxLen255),
      MinAdjustmentStep: optionalKey(Schema_Number.check(Schema_isFinite())),
      MinAdjustmentMagnitude: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ScalingAdjustment: optionalKey(Schema_Number.check(Schema_isFinite())),
      Cooldown: optionalKey(Schema_Number.check(Schema_isFinite())),
      StepAdjustments: optionalKey(
        awsXmlList(Schema_Array(StepAdjustment), "member", true),
      ),
      MetricAggregationType: optionalKey(XmlStringMaxLen32),
      EstimatedInstanceWarmup: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Alarms: optionalKey(awsXmlList(Schema_Array(Alarm), "member", true)),
      TargetTrackingConfiguration: optionalKey(TargetTrackingConfiguration),
      Enabled: optionalKey(Schema_Boolean),
      PredictiveScalingConfiguration: optionalKey(
        PredictiveScalingConfiguration,
      ),
    }).annotate({ identifier: "ScalingPolicy" }),
  ),
);

export type ScalingPolicy = typeof ScalingPolicy.Type;

export const CreateAutoScalingGroupType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    LaunchConfigurationName: optionalKey(XmlStringMaxLen255),
    LaunchTemplate: optionalKey(LaunchTemplateSpecification),
    MixedInstancesPolicy: optionalKey(MixedInstancesPolicy),
    InstanceId: optionalKey(XmlStringMaxLen19),
    MinSize: Schema_Number.check(Schema_isFinite()),
    MaxSize: Schema_Number.check(Schema_isFinite()),
    DesiredCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
    DefaultCooldown: optionalKey(Schema_Number.check(Schema_isFinite())),
    AvailabilityZones: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
    ),
    AvailabilityZoneIds: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
    ),
    LoadBalancerNames: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
    ),
    TargetGroupARNs: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen511), "member", true),
    ),
    HealthCheckType: optionalKey(XmlStringMaxLen32),
    HealthCheckGracePeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    PlacementGroup: optionalKey(XmlStringMaxLen255),
    VPCZoneIdentifier: optionalKey(XmlStringMaxLen5000),
    TerminationPolicies: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen1600), "member", true),
    ),
    NewInstancesProtectedFromScaleIn: optionalKey(Schema_Boolean),
    CapacityRebalance: optionalKey(Schema_Boolean),
    LifecycleHookSpecificationList: optionalKey(
      awsXmlList(Schema_Array(LifecycleHookSpecification), "member", true),
    ),
    DeletionProtection: optionalKey(DeletionProtection),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
    ServiceLinkedRoleARN: optionalKey(ResourceName),
    MaxInstanceLifetime: optionalKey(Schema_Number.check(Schema_isFinite())),
    Context: optionalKey(Schema_String),
    DesiredCapacityType: optionalKey(XmlStringMaxLen255),
    DefaultInstanceWarmup: optionalKey(Schema_Number.check(Schema_isFinite())),
    TrafficSources: optionalKey(
      awsXmlList(Schema_Array(TrafficSourceIdentifier), "member", true),
    ),
    InstanceMaintenancePolicy: optionalKey(InstanceMaintenancePolicy),
    AvailabilityZoneDistribution: optionalKey(AvailabilityZoneDistribution),
    AvailabilityZoneImpairmentPolicy: optionalKey(
      AvailabilityZoneImpairmentPolicy,
    ),
    SkipZonalShiftValidation: optionalKey(Schema_Boolean),
    CapacityReservationSpecification: optionalKey(
      CapacityReservationSpecification,
    ),
    InstanceLifecyclePolicy: optionalKey(InstanceLifecyclePolicy),
    Operator: optionalKey(Operator),
  }),
);

export type CreateAutoScalingGroupType = typeof CreateAutoScalingGroupType.Type;

export const UpdateAutoScalingGroupType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    LaunchConfigurationName: optionalKey(XmlStringMaxLen255),
    LaunchTemplate: optionalKey(LaunchTemplateSpecification),
    MixedInstancesPolicy: optionalKey(MixedInstancesPolicy),
    MinSize: optionalKey(Schema_Number.check(Schema_isFinite())),
    MaxSize: optionalKey(Schema_Number.check(Schema_isFinite())),
    DesiredCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
    DefaultCooldown: optionalKey(Schema_Number.check(Schema_isFinite())),
    AvailabilityZones: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
    ),
    AvailabilityZoneIds: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
    ),
    HealthCheckType: optionalKey(XmlStringMaxLen32),
    HealthCheckGracePeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    PlacementGroup: optionalKey(UpdatePlacementGroupParam),
    VPCZoneIdentifier: optionalKey(XmlStringMaxLen5000),
    TerminationPolicies: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen1600), "member", true),
    ),
    NewInstancesProtectedFromScaleIn: optionalKey(Schema_Boolean),
    ServiceLinkedRoleARN: optionalKey(ResourceName),
    MaxInstanceLifetime: optionalKey(Schema_Number.check(Schema_isFinite())),
    CapacityRebalance: optionalKey(Schema_Boolean),
    Context: optionalKey(Schema_String),
    DesiredCapacityType: optionalKey(XmlStringMaxLen255),
    DefaultInstanceWarmup: optionalKey(Schema_Number.check(Schema_isFinite())),
    InstanceMaintenancePolicy: optionalKey(InstanceMaintenancePolicy),
    AvailabilityZoneDistribution: optionalKey(AvailabilityZoneDistribution),
    AvailabilityZoneImpairmentPolicy: optionalKey(
      AvailabilityZoneImpairmentPolicy,
    ),
    SkipZonalShiftValidation: optionalKey(Schema_Boolean),
    CapacityReservationSpecification: optionalKey(
      CapacityReservationSpecification,
    ),
    InstanceLifecyclePolicy: optionalKey(InstanceLifecyclePolicy),
    DeletionProtection: optionalKey(DeletionProtection),
  }),
);

export type UpdateAutoScalingGroupType = typeof UpdateAutoScalingGroupType.Type;

export const AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    AutoScalingGroupARN: optionalKey(ResourceName),
    LaunchConfigurationName: optionalKey(XmlStringMaxLen255),
    LaunchTemplate: optionalKey(LaunchTemplateSpecification),
    MixedInstancesPolicy: optionalKey(MixedInstancesPolicy),
    MinSize: Schema_Number.check(Schema_isFinite()),
    MaxSize: Schema_Number.check(Schema_isFinite()),
    DesiredCapacity: Schema_Number.check(Schema_isFinite()),
    PredictedCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
    DefaultCooldown: Schema_Number.check(Schema_isFinite()),
    AvailabilityZones: awsXmlList(
      Schema_Array(XmlStringMaxLen255),
      "member",
      true,
    ),
    AvailabilityZoneIds: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
    ),
    LoadBalancerNames: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen255), "member", true),
    ),
    TargetGroupARNs: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen511), "member", true),
    ),
    HealthCheckType: XmlStringMaxLen32,
    HealthCheckGracePeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    Instances: optionalKey(awsXmlList(Schema_Array(Instance), "member", true)),
    CreatedTime: Schema_String.annotate({ format: "date-time" }),
    SuspendedProcesses: optionalKey(
      awsXmlList(Schema_Array(SuspendedProcess), "member", true),
    ),
    PlacementGroup: optionalKey(XmlStringMaxLen255),
    VPCZoneIdentifier: optionalKey(XmlStringMaxLen5000),
    EnabledMetrics: optionalKey(
      awsXmlList(Schema_Array(EnabledMetric), "member", true),
    ),
    Status: optionalKey(XmlStringMaxLen255),
    Tags: optionalKey(awsXmlList(Schema_Array(TagDescription), "member", true)),
    TerminationPolicies: optionalKey(
      awsXmlList(Schema_Array(XmlStringMaxLen1600), "member", true),
    ),
    NewInstancesProtectedFromScaleIn: optionalKey(Schema_Boolean),
    ServiceLinkedRoleARN: optionalKey(ResourceName),
    MaxInstanceLifetime: optionalKey(Schema_Number.check(Schema_isFinite())),
    CapacityRebalance: optionalKey(Schema_Boolean),
    WarmPoolConfiguration: optionalKey(WarmPoolConfiguration),
    WarmPoolSize: optionalKey(Schema_Number.check(Schema_isFinite())),
    Context: optionalKey(Schema_String),
    DesiredCapacityType: optionalKey(XmlStringMaxLen255),
    DefaultInstanceWarmup: optionalKey(Schema_Number.check(Schema_isFinite())),
    TrafficSources: optionalKey(
      awsXmlList(Schema_Array(TrafficSourceIdentifier), "member", true),
    ),
    InstanceMaintenancePolicy: optionalKey(InstanceMaintenancePolicy),
    DeletionProtection: optionalKey(DeletionProtection),
    AvailabilityZoneDistribution: optionalKey(AvailabilityZoneDistribution),
    AvailabilityZoneImpairmentPolicy: optionalKey(
      AvailabilityZoneImpairmentPolicy,
    ),
    CapacityReservationSpecification: optionalKey(
      CapacityReservationSpecification,
    ),
    InstanceLifecyclePolicy: optionalKey(InstanceLifecyclePolicy),
    Operator: optionalKey(Operator),
  }).annotate({ identifier: "AutoScalingGroup" }),
);

export type AutoScalingGroup = typeof AutoScalingGroup.Type;

export const DesiredConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LaunchTemplate: optionalKey(LaunchTemplateSpecification),
      MixedInstancesPolicy: optionalKey(MixedInstancesPolicy),
    }).annotate({ identifier: "DesiredConfiguration" }),
  ),
);

export type DesiredConfiguration = typeof DesiredConfiguration.Type;

export const PoliciesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ScalingPolicies: optionalKey(
        awsXmlList(Schema_Array(ScalingPolicy), "member", true),
      ),
      NextToken: optionalKey(XmlString),
    }),
  ),
);

export type PoliciesType = typeof PoliciesType.Type;

export const AutoScalingGroupsType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroups: awsXmlList(
      Schema_Array(AutoScalingGroup),
      "member",
      true,
    ),
    NextToken: optionalKey(XmlString),
  }),
);

export type AutoScalingGroupsType = typeof AutoScalingGroupsType.Type;

export const StartInstanceRefreshType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    Strategy: optionalKey(RefreshStrategy),
    DesiredConfiguration: optionalKey(DesiredConfiguration),
    Preferences: optionalKey(RefreshPreferences),
  }),
);

export type StartInstanceRefreshType = typeof StartInstanceRefreshType.Type;

export const InstanceRefresh = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      InstanceRefreshId: optionalKey(XmlStringMaxLen255),
      AutoScalingGroupName: optionalKey(XmlStringMaxLen255),
      Status: optionalKey(InstanceRefreshStatus),
      StatusReason: optionalKey(XmlStringMaxLen1023),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      PercentageComplete: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      InstancesToUpdate: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ProgressDetails: optionalKey(InstanceRefreshProgressDetails),
      Preferences: optionalKey(RefreshPreferences),
      DesiredConfiguration: optionalKey(DesiredConfiguration),
      RollbackDetails: optionalKey(RollbackDetails),
      Strategy: optionalKey(RefreshStrategy),
    }).annotate({ identifier: "InstanceRefresh" }),
  ),
);

export type InstanceRefresh = typeof InstanceRefresh.Type;

export const DescribeInstanceRefreshesAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        InstanceRefreshes: optionalKey(
          awsXmlList(Schema_Array(InstanceRefresh), "member", true),
        ),
        NextToken: optionalKey(XmlString),
      }),
    ),
);

export type DescribeInstanceRefreshesAnswer =
  typeof DescribeInstanceRefreshesAnswer.Type;
