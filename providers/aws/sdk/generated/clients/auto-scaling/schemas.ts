// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-_\\/]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u007e]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\(\\)\\.\\-/_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^ami-[a-z0-9]{1,17}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u")),
);

export const AttachLoadBalancerTargetGroupsResultType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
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
  Schema.Record(Schema.String, Schema.Never),
);

export type Unit = typeof Unit.Type;

export const DescribeAccountLimitsAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        MaxNumberOfAutoScalingGroups: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MaxNumberOfLaunchConfigurations: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        NumberOfAutoScalingGroups: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        NumberOfLaunchConfigurations: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(19).annotate({
      expected: "a string with at most 19 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen19" }),
  ),
);

export type XmlStringMaxLen19 = typeof XmlStringMaxLen19.Type;

export const XmlStringMaxLen255 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen255" }),
  ),
);

export type XmlStringMaxLen255 = typeof XmlStringMaxLen255.Type;

export const XmlStringMaxLen511 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(511).annotate({
      expected: "a string with at most 511 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen511" }),
  ),
);

export type XmlStringMaxLen511 = typeof XmlStringMaxLen511.Type;

export const AsciiStringMaxLen255 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_2.annotate({ identifier: "AsciiStringMaxLen255" }),
  ),
);

export type AsciiStringMaxLen255 = typeof AsciiStringMaxLen255.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const LifecycleActionToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "LifecycleActionToken",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type LifecycleActionToken = typeof LifecycleActionToken.Type;

export const XmlStringMaxLen32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen32" }),
  ),
);

export type XmlStringMaxLen32 = typeof XmlStringMaxLen32.Type;

export const XmlStringMaxLen5000 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen5000" }),
  ),
);

export type XmlStringMaxLen5000 = typeof XmlStringMaxLen5000.Type;

export const XmlStringMaxLen1600 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen1600" }),
  ),
);

export type XmlStringMaxLen1600 = typeof XmlStringMaxLen1600.Type;

export const DeletionProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("none"),
    Schema.Literal("prevent-force-deletion"),
    Schema.Literal("prevent-all-deletion"),
  ]).annotate({ identifier: "DeletionProtection" }),
);

export type DeletionProtection = typeof DeletionProtection.Type;

export const InstanceMaintenancePolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MinHealthyPercentage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      MaxHealthyPercentage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    }).annotate({ identifier: "InstanceMaintenancePolicy" }),
  ),
);

export type InstanceMaintenancePolicy = typeof InstanceMaintenancePolicy.Type;

export const XmlString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern.annotate({ identifier: "XmlString" })),
);

export type XmlString = typeof XmlString.Type;

export const XmlStringUserData = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(21847).annotate({
      expected: "a string with at most 21847 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringUserData" }),
  ),
);

export type XmlStringUserData = typeof XmlStringUserData.Type;

export const InstanceMonitoring = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "InstanceMonitoring" }),
  ),
);

export type InstanceMonitoring = typeof InstanceMonitoring.Type;

export const SpotPrice = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "SpotPrice",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type SpotPrice = typeof SpotPrice.Type;

export const XmlStringMaxLen64 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen64" }),
  ),
);

export type XmlStringMaxLen64 = typeof XmlStringMaxLen64.Type;

export const CapacityForecast = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Timestamps: awsXmlList(
      Schema.Array(Schema.String.annotate({ format: "date-time" })),
      "member",
      true,
    ),
    Values: awsXmlList(
      Schema.Array(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      "member",
      true,
    ),
  }).annotate({ identifier: "CapacityForecast" }),
);

export type CapacityForecast = typeof CapacityForecast.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const RetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("retry-with-group-configuration"),
    Schema.Literal("none"),
  ]).annotate({ identifier: "RetryStrategy" }),
);

export type RetryStrategy = typeof RetryStrategy.Type;

export const NotificationTargetResourceName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern.annotate({ identifier: "NotificationTargetResourceName" }),
    ),
);

export type NotificationTargetResourceName =
  typeof NotificationTargetResourceName.Type;

export const AnyPrintableAsciiStringMaxLen4000 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(4000).annotate({
        expected: "a string with at most 4000 code points",
      }),
      schemaPattern_3.annotate({
        identifier: "AnyPrintableAsciiStringMaxLen4000",
      }),
    ),
  );

export type AnyPrintableAsciiStringMaxLen4000 =
  typeof AnyPrintableAsciiStringMaxLen4000.Type;

export const StepAdjustment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MetricIntervalLowerBound: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MetricIntervalUpperBound: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ScalingAdjustment: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "StepAdjustment" }),
);

export type StepAdjustment = typeof StepAdjustment.Type;

export const WarmPoolState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Stopped"),
    Schema.Literal("Running"),
    Schema.Literal("Hibernated"),
  ]).annotate({ identifier: "WarmPoolState" }),
);

export type WarmPoolState = typeof WarmPoolState.Type;

export const InstanceReusePolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ReuseOnScaleIn: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "InstanceReusePolicy" }),
  ),
);

export type InstanceReusePolicy = typeof InstanceReusePolicy.Type;

export const RefreshStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Rolling"),
    Schema.Literal("ReplaceRootVolume"),
  ]).annotate({ identifier: "RefreshStrategy" }),
);

export type RefreshStrategy = typeof RefreshStrategy.Type;

export const UpdatePlacementGroupParam = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern.annotate({ identifier: "UpdatePlacementGroupParam" }),
  ),
);

export type UpdatePlacementGroupParam = typeof UpdatePlacementGroupParam.Type;

export const LaunchTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_4.annotate({ identifier: "LaunchTemplateName" }),
  ),
);

export type LaunchTemplateName = typeof LaunchTemplateName.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const CapacityDistributionStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("balanced-only"),
      Schema.Literal("balanced-best-effort"),
      Schema.Literal("reservations-then-balanced"),
    ]).annotate({ identifier: "CapacityDistributionStrategy" }),
);

export type CapacityDistributionStrategy =
  typeof CapacityDistributionStrategy.Type;

export const ImpairedZoneHealthCheckBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ReplaceUnhealthy"),
      Schema.Literal("IgnoreUnhealthy"),
    ]).annotate({ identifier: "ImpairedZoneHealthCheckBehavior" }),
);

export type ImpairedZoneHealthCheckBehavior =
  typeof ImpairedZoneHealthCheckBehavior.Type;

export const CapacityReservationPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("capacity-reservations-only"),
      Schema.Literal("capacity-reservations-first"),
      Schema.Literal("none"),
      Schema.Literal("default"),
    ]).annotate({ identifier: "CapacityReservationPreference" }),
);

export type CapacityReservationPreference =
  typeof CapacityReservationPreference.Type;

export const ManagerIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ManagerIdentifier",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ManagerIdentifier = typeof ManagerIdentifier.Type;

export const InstanceMetadataHttpTokensState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("optional"),
      Schema.Literal("required"),
    ]).annotate({ identifier: "InstanceMetadataHttpTokensState" }),
);

export type InstanceMetadataHttpTokensState =
  typeof InstanceMetadataHttpTokensState.Type;

export const InstanceMetadataEndpointState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "InstanceMetadataEndpointState" }),
);

export type InstanceMetadataEndpointState =
  typeof InstanceMetadataEndpointState.Type;

export const InstanceRefreshStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Successful"),
    Schema.Literal("Failed"),
    Schema.Literal("Cancelling"),
    Schema.Literal("Cancelled"),
    Schema.Literal("RollbackInProgress"),
    Schema.Literal("RollbackFailed"),
    Schema.Literal("RollbackSuccessful"),
    Schema.Literal("Baking"),
  ]).annotate({ identifier: "InstanceRefreshStatus" }),
);

export type InstanceRefreshStatus = typeof InstanceRefreshStatus.Type;

export const XmlStringMaxLen1023 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1023).annotate({
      expected: "a string with at most 1023 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen1023" }),
  ),
);

export type XmlStringMaxLen1023 = typeof XmlStringMaxLen1023.Type;

export const ScalingActivityStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PendingSpotBidPlacement"),
    Schema.Literal("WaitingForSpotInstanceRequestId"),
    Schema.Literal("WaitingForSpotInstanceId"),
    Schema.Literal("WaitingForInstanceId"),
    Schema.Literal("PreInService"),
    Schema.Literal("InProgress"),
    Schema.Literal("WaitingForELBConnectionDraining"),
    Schema.Literal("MidLifecycleAction"),
    Schema.Literal("WaitingForInstanceWarmup"),
    Schema.Literal("Successful"),
    Schema.Literal("Failed"),
    Schema.Literal("Cancelled"),
    Schema.Literal("WaitingForConnectionDraining"),
    Schema.Literal("WaitingForInPlaceUpdateToStart"),
    Schema.Literal("WaitingForInPlaceUpdateToFinalize"),
    Schema.Literal("InPlaceUpdateInProgress"),
  ]).annotate({ identifier: "ScalingActivityStatusCode" }),
);

export type ScalingActivityStatusCode = typeof ScalingActivityStatusCode.Type;

export const AutoScalingGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      identifier: "AutoScalingGroupState",
      expected: "a string with at most 32 code points",
    }),
  ),
);

export type AutoScalingGroupState = typeof AutoScalingGroupState.Type;

export const WarmPoolStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("PendingDelete").annotate({ identifier: "WarmPoolStatus" }),
);

export type WarmPoolStatus = typeof WarmPoolStatus.Type;

export const LifecycleState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("Pending:Wait"),
    Schema.Literal("Pending:Proceed"),
    Schema.Literal("Quarantined"),
    Schema.Literal("InService"),
    Schema.Literal("Terminating"),
    Schema.Literal("Terminating:Wait"),
    Schema.Literal("Terminating:Proceed"),
    Schema.Literal("Terminating:Retained"),
    Schema.Literal("Terminated"),
    Schema.Literal("Detaching"),
    Schema.Literal("Detached"),
    Schema.Literal("EnteringStandby"),
    Schema.Literal("Standby"),
    Schema.Literal("ReplacingRootVolume"),
    Schema.Literal("ReplacingRootVolume:Wait"),
    Schema.Literal("ReplacingRootVolume:Proceed"),
    Schema.Literal("RootVolumeReplaced"),
    Schema.Literal("Warmed:Pending"),
    Schema.Literal("Warmed:Pending:Wait"),
    Schema.Literal("Warmed:Pending:Proceed"),
    Schema.Literal("Warmed:Pending:Retained"),
    Schema.Literal("Warmed:Terminating"),
    Schema.Literal("Warmed:Terminating:Wait"),
    Schema.Literal("Warmed:Terminating:Proceed"),
    Schema.Literal("Warmed:Terminating:Retained"),
    Schema.Literal("Warmed:Terminated"),
    Schema.Literal("Warmed:Stopped"),
    Schema.Literal("Warmed:Running"),
    Schema.Literal("Warmed:Hibernated"),
  ]).annotate({ identifier: "LifecycleState" }),
);

export type LifecycleState = typeof LifecycleState.Type;

export const PredictiveScalingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ForecastAndScale"),
    Schema.Literal("ForecastOnly"),
  ]).annotate({ identifier: "PredictiveScalingMode" }),
);

export type PredictiveScalingMode = typeof PredictiveScalingMode.Type;

export const PredictiveScalingMaxCapacityBreachBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("HonorMaxCapacity"),
      Schema.Literal("IncreaseMaxCapacity"),
    ]).annotate({ identifier: "PredictiveScalingMaxCapacityBreachBehavior" }),
  );

export type PredictiveScalingMaxCapacityBreachBehavior =
  typeof PredictiveScalingMaxCapacityBreachBehavior.Type;

export const ScaleInProtectedInstances = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Refresh"),
    Schema.Literal("Ignore"),
    Schema.Literal("Wait"),
  ]).annotate({ identifier: "ScaleInProtectedInstances" }),
);

export type ScaleInProtectedInstances = typeof ScaleInProtectedInstances.Type;

export const StandbyInstances = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Terminate"),
    Schema.Literal("Ignore"),
    Schema.Literal("Wait"),
  ]).annotate({ identifier: "StandbyInstances" }),
);

export type StandbyInstances = typeof StandbyInstances.Type;

export const MixedInstanceSpotPrice = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "MixedInstanceSpotPrice",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type MixedInstanceSpotPrice = typeof MixedInstanceSpotPrice.Type;

export const RetentionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("retain"),
    Schema.Literal("terminate"),
  ]).annotate({ identifier: "RetentionAction" }),
);

export type RetentionAction = typeof RetentionAction.Type;

export const BlockDeviceEbsVolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "BlockDeviceEbsVolumeType",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type BlockDeviceEbsVolumeType = typeof BlockDeviceEbsVolumeType.Type;

export const InstanceRefreshLivePoolProgress = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        PercentageComplete: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        InstancesToUpdate: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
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
      Schema.Struct({
        PercentageComplete: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        InstancesToUpdate: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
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
  Schema.Union([
    Schema.Literal("ASGAverageCPUUtilization"),
    Schema.Literal("ASGAverageNetworkIn"),
    Schema.Literal("ASGAverageNetworkOut"),
    Schema.Literal("ALBRequestCountPerTarget"),
  ]).annotate({ identifier: "MetricType" }),
);

export type MetricType = typeof MetricType.Type;

export const MetricDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Value: Schema.String,
  }).annotate({ identifier: "MetricDimension" }),
);

export type MetricDimension = typeof MetricDimension.Type;

export const MetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Average"),
    Schema.Literal("Minimum"),
    Schema.Literal("Maximum"),
    Schema.Literal("SampleCount"),
    Schema.Literal("Sum"),
  ]).annotate({ identifier: "MetricStatistic" }),
);

export type MetricStatistic = typeof MetricStatistic.Type;

export const ImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(21).annotate({
      expected: "a string with at most 21 code points",
    }),
    schemaPattern_5.annotate({ identifier: "ImageId" }),
  ),
);

export type ImageId = typeof ImageId.Type;

export const TargetCapacityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("on-demand-capacity-reservation"),
    Schema.Literal("capacity-block"),
    Schema.Literal("interruptible-capacity-reservation"),
    Schema.Literal("on-demand"),
  ]).annotate({ identifier: "TargetCapacityType" }),
);

export type TargetCapacityType = typeof TargetCapacityType.Type;

export const PredefinedMetricPairType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ASGCPUUtilization"),
    Schema.Literal("ASGNetworkIn"),
    Schema.Literal("ASGNetworkOut"),
    Schema.Literal("ALBRequestCount"),
  ]).annotate({ identifier: "PredefinedMetricPairType" }),
);

export type PredefinedMetricPairType = typeof PredefinedMetricPairType.Type;

export const PredefinedScalingMetricType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ASGAverageCPUUtilization"),
      Schema.Literal("ASGAverageNetworkIn"),
      Schema.Literal("ASGAverageNetworkOut"),
      Schema.Literal("ALBRequestCountPerTarget"),
    ]).annotate({ identifier: "PredefinedScalingMetricType" }),
);

export type PredefinedScalingMetricType =
  typeof PredefinedScalingMetricType.Type;

export const PredefinedLoadMetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ASGTotalCPUUtilization"),
    Schema.Literal("ASGTotalNetworkIn"),
    Schema.Literal("ASGTotalNetworkOut"),
    Schema.Literal("ALBTargetGroupRequestCount"),
  ]).annotate({ identifier: "PredefinedLoadMetricType" }),
);

export type PredefinedLoadMetricType = typeof PredefinedLoadMetricType.Type;

export const XmlStringMaxLen2047 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2047).annotate({
      expected: "a string with at most 2047 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMaxLen2047" }),
  ),
);

export type XmlStringMaxLen2047 = typeof XmlStringMaxLen2047.Type;

export const XmlStringMetricLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2047).annotate({
      expected: "a string with at most 2047 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMetricLabel" }),
  ),
);

export type XmlStringMetricLabel = typeof XmlStringMetricLabel.Type;

export const VCpuCountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Max: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "VCpuCountRequest" }),
);

export type VCpuCountRequest = typeof VCpuCountRequest.Type;

export const MemoryMiBRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Max: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "MemoryMiBRequest" }),
);

export type MemoryMiBRequest = typeof MemoryMiBRequest.Type;

export const CpuManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("intel"),
    Schema.Literal("amd"),
    Schema.Literal("amazon-web-services"),
    Schema.Literal("apple"),
  ]).annotate({ identifier: "CpuManufacturer" }),
);

export type CpuManufacturer = typeof CpuManufacturer.Type;

export const MemoryGiBPerVCpuRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Min: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Max: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "MemoryGiBPerVCpuRequest" }),
  ),
);

export type MemoryGiBPerVCpuRequest = typeof MemoryGiBPerVCpuRequest.Type;

export const ExcludedInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(30).annotate({
      expected: "a string with at most 30 code points",
    }),
    schemaPattern_6.annotate({ identifier: "ExcludedInstance" }),
  ),
);

export type ExcludedInstance = typeof ExcludedInstance.Type;

export const InstanceGeneration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("current"),
    Schema.Literal("previous"),
  ]).annotate({ identifier: "InstanceGeneration" }),
);

export type InstanceGeneration = typeof InstanceGeneration.Type;

export const BareMetal = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("excluded"),
    Schema.Literal("required"),
  ]).annotate({ identifier: "BareMetal" }),
);

export type BareMetal = typeof BareMetal.Type;

export const BurstablePerformance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("excluded"),
    Schema.Literal("required"),
  ]).annotate({ identifier: "BurstablePerformance" }),
);

export type BurstablePerformance = typeof BurstablePerformance.Type;

export const NetworkInterfaceCountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Max: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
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
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("excluded"),
    Schema.Literal("required"),
  ]).annotate({ identifier: "LocalStorage" }),
);

export type LocalStorage = typeof LocalStorage.Type;

export const LocalStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("hdd"), Schema.Literal("ssd")]).annotate({
    identifier: "LocalStorageType",
  }),
);

export type LocalStorageType = typeof LocalStorageType.Type;

export const TotalLocalStorageGBRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Min: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Max: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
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
      Schema.Struct({
        Min: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Max: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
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
  Schema.Union([
    Schema.Literal("gpu"),
    Schema.Literal("fpga"),
    Schema.Literal("inference"),
  ]).annotate({ identifier: "AcceleratorType" }),
);

export type AcceleratorType = typeof AcceleratorType.Type;

export const AcceleratorCountRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Min: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Max: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "AcceleratorCountRequest" }),
  ),
);

export type AcceleratorCountRequest = typeof AcceleratorCountRequest.Type;

export const AcceleratorManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("nvidia"),
    Schema.Literal("amd"),
    Schema.Literal("amazon-web-services"),
    Schema.Literal("xilinx"),
  ]).annotate({ identifier: "AcceleratorManufacturer" }),
);

export type AcceleratorManufacturer = typeof AcceleratorManufacturer.Type;

export const AcceleratorName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("a100"),
    Schema.Literal("v100"),
    Schema.Literal("k80"),
    Schema.Literal("t4"),
    Schema.Literal("m60"),
    Schema.Literal("radeon-pro-v520"),
    Schema.Literal("vu9p"),
  ]).annotate({ identifier: "AcceleratorName" }),
);

export type AcceleratorName = typeof AcceleratorName.Type;

export const AcceleratorTotalMemoryMiBRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Max: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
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
      Schema.Struct({
        Min: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        Max: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(30).annotate({
      expected: "a string with at most 30 code points",
    }),
    schemaPattern_6.annotate({ identifier: "AllowedInstanceType" }),
  ),
);

export type AllowedInstanceType = typeof AllowedInstanceType.Type;

export const XmlStringMetricStat = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern.annotate({ identifier: "XmlStringMetricStat" }),
  ),
);

export type XmlStringMetricStat = typeof XmlStringMetricStat.Type;

export const PerformanceFactorReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        InstanceFamily: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "PerformanceFactorReferenceRequest" }),
    ),
  );

export type PerformanceFactorReferenceRequest =
  typeof PerformanceFactorReferenceRequest.Type;

export const AttachInstancesQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceIds: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen19), "member", true),
    ),
    AutoScalingGroupName: XmlStringMaxLen255,
  }),
);

export type AttachInstancesQuery = typeof AttachInstancesQuery.Type;

export const ResourceContentionFault = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      message: Schema.optionalKey(XmlStringMaxLen255),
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
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    LoadBalancerNames: awsXmlList(
      Schema.Array(XmlStringMaxLen255),
      "member",
      true,
    ),
  }),
);

export type AttachLoadBalancersType = typeof AttachLoadBalancersType.Type;

export const BatchDeleteScheduledActionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      ScheduledActionNames: awsXmlList(
        Schema.Array(XmlStringMaxLen255),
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
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    WaitForTransitioningInstances: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CancelInstanceRefreshType = typeof CancelInstanceRefreshType.Type;

export const CancelInstanceRefreshAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        InstanceRefreshId: Schema.optionalKey(XmlStringMaxLen255),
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
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    ForceDelete: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteAutoScalingGroupType = typeof DeleteAutoScalingGroupType.Type;

export const ScalingActivityInProgressFault = ResourceContentionFault;

export type ScalingActivityInProgressFault =
  typeof ScalingActivityInProgressFault.Type;

export const LaunchConfigurationNameType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LaunchConfigurationName: XmlStringMaxLen255,
    }),
);

export type LaunchConfigurationNameType =
  typeof LaunchConfigurationNameType.Type;

export const DeleteNotificationConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      TopicARN: XmlStringMaxLen255,
    }),
  );

export type DeleteNotificationConfigurationType =
  typeof DeleteNotificationConfigurationType.Type;

export const DeleteScheduledActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
      Schema.Struct({
        AutoScalingNotificationTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
        ),
      }),
    ),
  );

export type DescribeAutoScalingNotificationTypesAnswer =
  typeof DescribeAutoScalingNotificationTypesAnswer.Type;

export const DescribeLifecycleHookTypesAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        LifecycleHookTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
        ),
      }),
    ),
  );

export type DescribeLifecycleHookTypesAnswer =
  typeof DescribeLifecycleHookTypesAnswer.Type;

export const DetachInstancesQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceIds: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen19), "member", true),
    ),
    AutoScalingGroupName: XmlStringMaxLen255,
    ShouldDecrementDesiredCapacity: Schema.Boolean,
  }),
);

export type DetachInstancesQuery = typeof DetachInstancesQuery.Type;

export const DetachLoadBalancersType = AttachLoadBalancersType;

export type DetachLoadBalancersType = typeof DetachLoadBalancersType.Type;

export const DisableMetricsCollectionQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      Metrics: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
      ),
    }),
);

export type DisableMetricsCollectionQuery =
  typeof DisableMetricsCollectionQuery.Type;

export const EnableMetricsCollectionQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      Metrics: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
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
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      PolicyName: XmlStringMaxLen255,
      StartTime: Schema.String.annotate({ format: "date-time" }),
      EndTime: Schema.String.annotate({ format: "date-time" }),
    }),
  );

export type GetPredictiveScalingForecastType =
  typeof GetPredictiveScalingForecastType.Type;

export const IdempotentCallInProgressFault = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Message: Schema.optionalKey(XmlStringMaxLen255),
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
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      TopicARN: XmlStringMaxLen255,
      NotificationTypes: awsXmlList(
        Schema.Array(XmlStringMaxLen255),
        "member",
        true,
      ),
    }),
  );

export type PutNotificationConfigurationType =
  typeof PutNotificationConfigurationType.Type;

export const PutScheduledUpdateGroupActionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      ScheduledActionName: XmlStringMaxLen255,
      Time: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Recurrence: Schema.optionalKey(XmlStringMaxLen255),
      MinSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DesiredCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TimeZone: Schema.optionalKey(XmlStringMaxLen255),
    }),
  );

export type PutScheduledUpdateGroupActionType =
  typeof PutScheduledUpdateGroupActionType.Type;

export const ScalingProcessQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    ScalingProcesses: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
    ),
  }),
);

export type ScalingProcessQuery = typeof ScalingProcessQuery.Type;

export const RollbackInstanceRefreshType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    DesiredCapacity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    HonorCooldown: Schema.optionalKey(Schema.Boolean),
  }),
);

export type SetDesiredCapacityType = typeof SetDesiredCapacityType.Type;

export const SetInstanceProtectionQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceIds: awsXmlList(Schema.Array(XmlStringMaxLen19), "member", true),
    AutoScalingGroupName: XmlStringMaxLen255,
    ProtectedFromScaleIn: Schema.Boolean,
  }),
);

export type SetInstanceProtectionQuery = typeof SetInstanceProtectionQuery.Type;

export const StartInstanceRefreshAnswer = CancelInstanceRefreshAnswer;

export type StartInstanceRefreshAnswer = typeof StartInstanceRefreshAnswer.Type;

export const TerminateInstanceInAutoScalingGroupType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceId: Schema.optionalKey(XmlStringMaxLen19),
      InstanceIds: Schema.optionalKey(
        awsXmlList(
          Schema.Array(XmlStringMaxLen19).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(100).annotate({
              expected: "a value with a length of at most 100",
            }),
          ),
          "member",
          true,
        ),
      ),
      AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
      ShouldDecrementDesiredCapacity: Schema.Boolean,
    }),
  );

export type TerminateInstanceInAutoScalingGroupType =
  typeof TerminateInstanceInAutoScalingGroupType.Type;

export const ScheduledUpdateGroupActionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ScheduledActionName: XmlStringMaxLen255,
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Recurrence: Schema.optionalKey(XmlStringMaxLen255),
      MinSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DesiredCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TimeZone: Schema.optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "ScheduledUpdateGroupActionRequest" }),
  );

export type ScheduledUpdateGroupActionRequest =
  typeof ScheduledUpdateGroupActionRequest.Type;

export const AdjustmentType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AdjustmentType: Schema.optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "AdjustmentType" }),
  ),
);

export type AdjustmentType = typeof AdjustmentType.Type;

export const LoadBalancerState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LoadBalancerName: Schema.optionalKey(XmlStringMaxLen255),
      State: Schema.optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "LoadBalancerState" }),
  ),
);

export type LoadBalancerState = typeof LoadBalancerState.Type;

export const MetricCollectionType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Metric: Schema.optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "MetricCollectionType" }),
  ),
);

export type MetricCollectionType = typeof MetricCollectionType.Type;

export const MetricGranularityType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Granularity: Schema.optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "MetricGranularityType" }),
  ),
);

export type MetricGranularityType = typeof MetricGranularityType.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
      TopicARN: Schema.optionalKey(XmlStringMaxLen255),
      NotificationType: Schema.optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "NotificationConfiguration" }),
  ),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const ProcessType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProcessName: XmlStringMaxLen255,
  }).annotate({ identifier: "ProcessType" }),
);

export type ProcessType = typeof ProcessType.Type;

export const SuspendedProcess = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ProcessName: Schema.optionalKey(XmlStringMaxLen255),
      SuspensionReason: Schema.optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "SuspendedProcess" }),
  ),
);

export type SuspendedProcess = typeof SuspendedProcess.Type;

export const EnabledMetric = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Metric: Schema.optionalKey(XmlStringMaxLen255),
      Granularity: Schema.optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "EnabledMetric" }),
  ),
);

export type EnabledMetric = typeof EnabledMetric.Type;

export const AlarmSpecification = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Alarms: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
      ),
    }).annotate({ identifier: "AlarmSpecification" }),
  ),
);

export type AlarmSpecification = typeof AlarmSpecification.Type;

export const AttachLoadBalancerTargetGroupsType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      TargetGroupARNs: awsXmlList(
        Schema.Array(XmlStringMaxLen511),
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
  Schema.Struct({
    Identifier: XmlStringMaxLen511,
    Type: Schema.optionalKey(XmlStringMaxLen511),
  }).annotate({ identifier: "TrafficSourceIdentifier" }),
);

export type TrafficSourceIdentifier = typeof TrafficSourceIdentifier.Type;

export const LoadBalancerTargetGroupState = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        LoadBalancerTargetGroupARN: Schema.optionalKey(XmlStringMaxLen511),
        State: Schema.optionalKey(XmlStringMaxLen255),
      }).annotate({ identifier: "LoadBalancerTargetGroupState" }),
    ),
);

export type LoadBalancerTargetGroupState =
  typeof LoadBalancerTargetGroupState.Type;

export const TrafficSourceState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TrafficSource: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(511).annotate({
            expected: "a string with at most 511 code points",
          }),
          schemaPattern,
        ),
      ),
      State: Schema.optionalKey(XmlStringMaxLen255),
      Identifier: Schema.optionalKey(XmlStringMaxLen511),
      Type: Schema.optionalKey(XmlStringMaxLen511),
    }).annotate({ identifier: "TrafficSourceState" }),
  ),
);

export type TrafficSourceState = typeof TrafficSourceState.Type;

export const DeleteLifecycleHookType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LifecycleHookName: AsciiStringMaxLen255,
    AutoScalingGroupName: XmlStringMaxLen255,
  }),
);

export type DeleteLifecycleHookType = typeof DeleteLifecycleHookType.Type;

export const DescribeLifecycleHooksType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    LifecycleHookNames: Schema.optionalKey(
      awsXmlList(
        Schema.Array(AsciiStringMaxLen255).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type DescribeLifecycleHooksType = typeof DescribeLifecycleHooksType.Type;

export const PutAccountSettingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: AsciiStringMaxLen255,
    Value: AsciiStringMaxLen255,
  }),
);

export type PutAccountSettingType = typeof PutAccountSettingType.Type;

export const AccountSetting = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(AsciiStringMaxLen255),
      Value: Schema.optionalKey(AsciiStringMaxLen255),
      EnforcementType: Schema.optionalKey(AsciiStringMaxLen255),
      EnforcementDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      DefaultValue: Schema.optionalKey(AsciiStringMaxLen255),
      EnforcedValue: Schema.optionalKey(AsciiStringMaxLen255),
    }).annotate({ identifier: "AccountSetting" }),
  ),
);

export type AccountSetting = typeof AccountSetting.Type;

export const DeletePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
    PolicyName: ResourceName,
  }),
);

export type DeletePolicyType = typeof DeletePolicyType.Type;

export const ExecutePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
    PolicyName: ResourceName,
    HonorCooldown: Schema.optionalKey(Schema.Boolean),
    MetricValue: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    BreachThreshold: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type ExecutePolicyType = typeof ExecutePolicyType.Type;

export const ScheduledUpdateGroupAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
      ScheduledActionName: Schema.optionalKey(XmlStringMaxLen255),
      ScheduledActionARN: Schema.optionalKey(ResourceName),
      Time: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Recurrence: Schema.optionalKey(XmlStringMaxLen255),
      MinSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MaxSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DesiredCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TimeZone: Schema.optionalKey(XmlStringMaxLen255),
    }).annotate({ identifier: "ScheduledUpdateGroupAction" }),
  ),
);

export type ScheduledUpdateGroupAction = typeof ScheduledUpdateGroupAction.Type;

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AlarmName: Schema.optionalKey(XmlStringMaxLen255),
      AlarmARN: Schema.optionalKey(ResourceName),
    }).annotate({ identifier: "Alarm" }),
  ),
);

export type Alarm = typeof Alarm.Type;

export const CapacityReservationTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CapacityReservationIds: Schema.optionalKey(
        awsXmlList(Schema.Array(AsciiStringMaxLen255), "member", true),
      ),
      CapacityReservationResourceGroupArns: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceName), "member", true),
      ),
    }).annotate({ identifier: "CapacityReservationTarget" }),
  ),
);

export type CapacityReservationTarget = typeof CapacityReservationTarget.Type;

export const CompleteLifecycleActionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LifecycleHookName: AsciiStringMaxLen255,
      AutoScalingGroupName: ResourceName,
      LifecycleActionToken: Schema.optionalKey(LifecycleActionToken),
      LifecycleActionResult: Schema.String,
      InstanceId: Schema.optionalKey(XmlStringMaxLen19),
    }),
);

export type CompleteLifecycleActionType =
  typeof CompleteLifecycleActionType.Type;

export const RecordLifecycleActionHeartbeatType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LifecycleHookName: AsciiStringMaxLen255,
      AutoScalingGroupName: ResourceName,
      LifecycleActionToken: Schema.optionalKey(LifecycleActionToken),
      InstanceId: Schema.optionalKey(XmlStringMaxLen19),
    }),
  );

export type RecordLifecycleActionHeartbeatType =
  typeof RecordLifecycleActionHeartbeatType.Type;

export const SetInstanceHealthQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceId: XmlStringMaxLen19,
    HealthStatus: XmlStringMaxLen32,
    ShouldRespectGracePeriod: Schema.optionalKey(Schema.Boolean),
  }),
);

export type SetInstanceHealthQuery = typeof SetInstanceHealthQuery.Type;

export const DescribeTerminationPolicyTypesAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        TerminationPolicyTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(XmlStringMaxLen1600), "member", true),
        ),
      }),
    ),
  );

export type DescribeTerminationPolicyTypesAnswer =
  typeof DescribeTerminationPolicyTypesAnswer.Type;

export const DescribeAccountSettingsType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(AsciiStringMaxLen255),
        NextToken: Schema.optionalKey(XmlString),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
);

export type DescribeAccountSettingsType =
  typeof DescribeAccountSettingsType.Type;

export const DescribeAutoScalingInstancesType =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        InstanceIds: Schema.optionalKey(
          awsXmlList(Schema.Array(XmlStringMaxLen19), "member", true),
        ),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        NextToken: Schema.optionalKey(XmlString),
      }),
    ),
  );

export type DescribeAutoScalingInstancesType =
  typeof DescribeAutoScalingInstancesType.Type;

export const DescribeInstanceRefreshesType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      InstanceRefreshIds: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
      ),
      NextToken: Schema.optionalKey(XmlString),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type DescribeInstanceRefreshesType =
  typeof DescribeInstanceRefreshesType.Type;

export const LaunchConfigurationNamesType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        LaunchConfigurationNames: Schema.optionalKey(
          awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
        ),
        NextToken: Schema.optionalKey(XmlString),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
);

export type LaunchConfigurationNamesType =
  typeof LaunchConfigurationNamesType.Type;

export const DescribeLoadBalancerTargetGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      NextToken: Schema.optionalKey(XmlString),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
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
      Schema.Struct({
        AutoScalingGroupNames: Schema.optionalKey(
          awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
        ),
        NextToken: Schema.optionalKey(XmlString),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
  );

export type DescribeNotificationConfigurationsType =
  typeof DescribeNotificationConfigurationsType.Type;

export const DescribeScheduledActionsType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
        ScheduledActionNames: Schema.optionalKey(
          awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
        ),
        StartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        EndTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        NextToken: Schema.optionalKey(XmlString),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
);

export type DescribeScheduledActionsType =
  typeof DescribeScheduledActionsType.Type;

export const DescribeTrafficSourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      TrafficSourceType: Schema.optionalKey(XmlStringMaxLen255),
      NextToken: Schema.optionalKey(XmlString),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type DescribeTrafficSourcesRequest =
  typeof DescribeTrafficSourcesRequest.Type;

export const DescribeWarmPoolType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    MaxRecords: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    NextToken: Schema.optionalKey(XmlString),
  }),
);

export type DescribeWarmPoolType = typeof DescribeWarmPoolType.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(XmlString),
      Values: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlString), "member", true),
      ),
    }).annotate({ identifier: "Filter" }),
  ),
);

export type Filter = typeof Filter.Type;

export const DescribePoliciesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
      PolicyNames: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceName), "member", true),
      ),
      PolicyTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlStringMaxLen64), "member", true),
      ),
      NextToken: Schema.optionalKey(XmlString),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  ),
);

export type DescribePoliciesType = typeof DescribePoliciesType.Type;

export const FailedScheduledUpdateGroupActionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ScheduledActionName: XmlStringMaxLen255,
      ErrorCode: Schema.optionalKey(XmlStringMaxLen64),
      ErrorMessage: Schema.optionalKey(XmlString),
    }).annotate({ identifier: "FailedScheduledUpdateGroupActionRequest" }),
  );

export type FailedScheduledUpdateGroupActionRequest =
  typeof FailedScheduledUpdateGroupActionRequest.Type;

export const InstanceCollection = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      InstanceType: Schema.optionalKey(XmlStringMaxLen255),
      MarketType: Schema.optionalKey(XmlStringMaxLen64),
      SubnetId: Schema.optionalKey(XmlStringMaxLen255),
      AvailabilityZone: Schema.optionalKey(XmlStringMaxLen255),
      AvailabilityZoneId: Schema.optionalKey(XmlStringMaxLen255),
      InstanceIds: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlStringMaxLen19), "member", true),
      ),
    }).annotate({ identifier: "InstanceCollection" }),
  ),
);

export type InstanceCollection = typeof InstanceCollection.Type;

export const LaunchInstancesError = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      InstanceType: Schema.optionalKey(XmlStringMaxLen255),
      MarketType: Schema.optionalKey(XmlStringMaxLen64),
      SubnetId: Schema.optionalKey(XmlStringMaxLen255),
      AvailabilityZone: Schema.optionalKey(XmlStringMaxLen255),
      AvailabilityZoneId: Schema.optionalKey(XmlStringMaxLen255),
      ErrorCode: Schema.optionalKey(XmlStringMaxLen64),
      ErrorMessage: Schema.optionalKey(XmlString),
    }).annotate({ identifier: "LaunchInstancesError" }),
  ),
);

export type LaunchInstancesError = typeof LaunchInstancesError.Type;

export const LaunchInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    RequestedCapacity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ClientToken: ClientToken,
    AvailabilityZones: Schema.optionalKey(
      awsXmlList(
        Schema.Array(XmlStringMaxLen255).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
        "member",
        true,
      ),
    ),
    AvailabilityZoneIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(XmlStringMaxLen255).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
        "member",
        true,
      ),
    ),
    SubnetIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(XmlStringMaxLen255).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
        "member",
        true,
      ),
    ),
    RetryStrategy: Schema.optionalKey(RetryStrategy),
  }),
);

export type LaunchInstancesRequest = typeof LaunchInstancesRequest.Type;

export const PutLifecycleHookType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LifecycleHookName: AsciiStringMaxLen255,
    AutoScalingGroupName: XmlStringMaxLen255,
    LifecycleTransition: Schema.optionalKey(Schema.String),
    RoleARN: Schema.optionalKey(XmlStringMaxLen255),
    NotificationTargetARN: Schema.optionalKey(NotificationTargetResourceName),
    NotificationMetadata: Schema.optionalKey(AnyPrintableAsciiStringMaxLen4000),
    HeartbeatTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DefaultResult: Schema.optionalKey(Schema.String),
  }),
);

export type PutLifecycleHookType = typeof PutLifecycleHookType.Type;

export const LifecycleHookSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LifecycleHookName: AsciiStringMaxLen255,
    LifecycleTransition: Schema.String,
    NotificationMetadata: Schema.optionalKey(AnyPrintableAsciiStringMaxLen4000),
    HeartbeatTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DefaultResult: Schema.optionalKey(Schema.String),
    NotificationTargetARN: Schema.optionalKey(NotificationTargetResourceName),
    RoleARN: Schema.optionalKey(XmlStringMaxLen255),
  }).annotate({ identifier: "LifecycleHookSpecification" }),
);

export type LifecycleHookSpecification = typeof LifecycleHookSpecification.Type;

export const LifecycleHook = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LifecycleHookName: Schema.optionalKey(AsciiStringMaxLen255),
      AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
      LifecycleTransition: Schema.optionalKey(Schema.String),
      NotificationTargetARN: Schema.optionalKey(NotificationTargetResourceName),
      RoleARN: Schema.optionalKey(XmlStringMaxLen255),
      NotificationMetadata: Schema.optionalKey(
        AnyPrintableAsciiStringMaxLen4000,
      ),
      HeartbeatTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      GlobalTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DefaultResult: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LifecycleHook" }),
  ),
);

export type LifecycleHook = typeof LifecycleHook.Type;

export const PutWarmPoolType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    MaxGroupPreparedCapacity: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ),
    ),
    MinSize: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PoolState: Schema.optionalKey(WarmPoolState),
    InstanceReusePolicy: Schema.optionalKey(InstanceReusePolicy),
  }),
);

export type PutWarmPoolType = typeof PutWarmPoolType.Type;

export const LaunchTemplateSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplateId: Schema.optionalKey(XmlStringMaxLen255),
        LaunchTemplateName: Schema.optionalKey(LaunchTemplateName),
        Version: Schema.optionalKey(XmlStringMaxLen255),
      }).annotate({ identifier: "LaunchTemplateSpecification" }),
    ),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: Schema.optionalKey(XmlString),
    ResourceType: Schema.optionalKey(XmlString),
    Key: TagKey,
    Value: Schema.optionalKey(TagValue),
    PropagateAtLaunch: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TagDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceId: Schema.optionalKey(XmlString),
      ResourceType: Schema.optionalKey(XmlString),
      Key: Schema.optionalKey(TagKey),
      Value: Schema.optionalKey(TagValue),
      PropagateAtLaunch: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "TagDescription" }),
  ),
);

export type TagDescription = typeof TagDescription.Type;

export const AvailabilityZoneDistribution = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        CapacityDistributionStrategy: Schema.optionalKey(
          CapacityDistributionStrategy,
        ),
      }).annotate({ identifier: "AvailabilityZoneDistribution" }),
    ),
);

export type AvailabilityZoneDistribution =
  typeof AvailabilityZoneDistribution.Type;

export const AvailabilityZoneImpairmentPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ZonalShiftEnabled: Schema.optionalKey(Schema.Boolean),
        ImpairedZoneHealthCheckBehavior: Schema.optionalKey(
          ImpairedZoneHealthCheckBehavior,
        ),
      }).annotate({ identifier: "AvailabilityZoneImpairmentPolicy" }),
    ),
  );

export type AvailabilityZoneImpairmentPolicy =
  typeof AvailabilityZoneImpairmentPolicy.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Principal: ManagerIdentifier,
  }).annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const InstanceMetadataOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HttpTokens: Schema.optionalKey(InstanceMetadataHttpTokensState),
      HttpPutResponseHopLimit: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(64).annotate({
            expected: "a value less than or equal to 64",
          }),
        ),
      ),
      HttpEndpoint: Schema.optionalKey(InstanceMetadataEndpointState),
    }).annotate({ identifier: "InstanceMetadataOptions" }),
  ),
);

export type InstanceMetadataOptions = typeof InstanceMetadataOptions.Type;

export const Activity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActivityId: XmlString,
    AutoScalingGroupName: XmlStringMaxLen255,
    Description: Schema.optionalKey(XmlString),
    Cause: XmlStringMaxLen1023,
    StartTime: Schema.String.annotate({ format: "date-time" }),
    EndTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    StatusCode: ScalingActivityStatusCode,
    StatusMessage: Schema.optionalKey(XmlStringMaxLen255),
    Progress: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Details: Schema.optionalKey(XmlString),
    AutoScalingGroupState: Schema.optionalKey(AutoScalingGroupState),
    AutoScalingGroupARN: Schema.optionalKey(ResourceName),
  }).annotate({ identifier: "Activity" }),
);

export type Activity = typeof Activity.Type;

export const WarmPoolConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MaxGroupPreparedCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
        ),
      ),
      MinSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PoolState: Schema.optionalKey(WarmPoolState),
      Status: Schema.optionalKey(WarmPoolStatus),
      InstanceReusePolicy: Schema.optionalKey(InstanceReusePolicy),
    }).annotate({ identifier: "WarmPoolConfiguration" }),
  ),
);

export type WarmPoolConfiguration = typeof WarmPoolConfiguration.Type;

export const RetentionTriggers = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TerminateHookAbandon: Schema.optionalKey(RetentionAction),
    }).annotate({ identifier: "RetentionTriggers" }),
  ),
);

export type RetentionTriggers = typeof RetentionTriggers.Type;

export const Ebs = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SnapshotId: Schema.optionalKey(XmlStringMaxLen255),
      VolumeSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
      VolumeType: Schema.optionalKey(BlockDeviceEbsVolumeType),
      DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
      Iops: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema.isLessThanOrEqualTo(20000).annotate({
            expected: "a value less than or equal to 20000",
          }),
        ),
      ),
      Encrypted: Schema.optionalKey(Schema.Boolean),
      Throughput: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
      Schema.Struct({
        LivePoolProgress: Schema.optionalKey(InstanceRefreshLivePoolProgress),
        WarmPoolProgress: Schema.optionalKey(InstanceRefreshWarmPoolProgress),
      }).annotate({ identifier: "InstanceRefreshProgressDetails" }),
    ),
);

export type InstanceRefreshProgressDetails =
  typeof InstanceRefreshProgressDetails.Type;

export const PredefinedMetricSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PredefinedMetricType: MetricType,
      ResourceLabel: Schema.optionalKey(XmlStringMaxLen1023),
    }).annotate({ identifier: "PredefinedMetricSpecification" }),
);

export type PredefinedMetricSpecification =
  typeof PredefinedMetricSpecification.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Namespace: Schema.String,
    MetricName: Schema.String,
    Dimensions: Schema.optionalKey(
      awsXmlList(Schema.Array(MetricDimension), "member", true),
    ),
  }).annotate({ identifier: "Metric" }),
);

export type Metric = typeof Metric.Type;

export const DistributionSegment = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetCapacityTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(TargetCapacityType), "member", true),
      ),
    }).annotate({ identifier: "DistributionSegment" }),
  ),
);

export type DistributionSegment = typeof DistributionSegment.Type;

export const PredictiveScalingPredefinedMetricPair =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PredefinedMetricType: PredefinedMetricPairType,
      ResourceLabel: Schema.optionalKey(XmlStringMaxLen1023),
    }).annotate({ identifier: "PredictiveScalingPredefinedMetricPair" }),
  );

export type PredictiveScalingPredefinedMetricPair =
  typeof PredictiveScalingPredefinedMetricPair.Type;

export const PredictiveScalingPredefinedScalingMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PredefinedMetricType: PredefinedScalingMetricType,
      ResourceLabel: Schema.optionalKey(XmlStringMaxLen1023),
    }).annotate({ identifier: "PredictiveScalingPredefinedScalingMetric" }),
  );

export type PredictiveScalingPredefinedScalingMetric =
  typeof PredictiveScalingPredefinedScalingMetric.Type;

export const PredictiveScalingPredefinedLoadMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PredefinedMetricType: PredefinedLoadMetricType,
      ResourceLabel: Schema.optionalKey(XmlStringMaxLen1023),
    }).annotate({ identifier: "PredictiveScalingPredefinedLoadMetric" }),
  );

export type PredictiveScalingPredefinedLoadMetric =
  typeof PredictiveScalingPredefinedLoadMetric.Type;

export const CpuPerformanceFactorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        References: Schema.optionalKey(
          awsXmlList(
            Schema.Array(PerformanceFactorReferenceRequest),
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
    Schema.Struct({
      AutoScalingGroupName: XmlStringMaxLen255,
      ScheduledUpdateGroupActions: awsXmlList(
        Schema.Array(ScheduledUpdateGroupActionRequest),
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
      Schema.Struct({
        AdjustmentTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(AdjustmentType), "member", true),
        ),
      }),
    ),
);

export type DescribeAdjustmentTypesAnswer =
  typeof DescribeAdjustmentTypesAnswer.Type;

export const DescribeLoadBalancersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        LoadBalancers: Schema.optionalKey(
          awsXmlList(Schema.Array(LoadBalancerState), "member", true),
        ),
        NextToken: Schema.optionalKey(XmlString),
      }),
    ),
);

export type DescribeLoadBalancersResponse =
  typeof DescribeLoadBalancersResponse.Type;

export const DescribeMetricCollectionTypesAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Metrics: Schema.optionalKey(
          awsXmlList(Schema.Array(MetricCollectionType), "member", true),
        ),
        Granularities: Schema.optionalKey(
          awsXmlList(Schema.Array(MetricGranularityType), "member", true),
        ),
      }),
    ),
  );

export type DescribeMetricCollectionTypesAnswer =
  typeof DescribeMetricCollectionTypesAnswer.Type;

export const DescribeNotificationConfigurationsAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NotificationConfigurations: awsXmlList(
        Schema.Array(NotificationConfiguration),
        "member",
        true,
      ),
      NextToken: Schema.optionalKey(XmlString),
    }),
  );

export type DescribeNotificationConfigurationsAnswer =
  typeof DescribeNotificationConfigurationsAnswer.Type;

export const ProcessesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Processes: Schema.optionalKey(
        awsXmlList(Schema.Array(ProcessType), "member", true),
      ),
    }),
  ),
);

export type ProcessesType = typeof ProcessesType.Type;

export const RefreshPreferences = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MinHealthyPercentage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      InstanceWarmup: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      CheckpointPercentages: Schema.optionalKey(
        awsXmlList(
          Schema.Array(
            Schema.Number.check(
              Schema.isFinite().annotate({ expected: "a finite number" }),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(100).annotate({
                expected: "a value less than or equal to 100",
              }),
            ),
          ),
          "member",
          true,
        ),
      ),
      CheckpointDelay: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(172800).annotate({
            expected: "a value less than or equal to 172800",
          }),
        ),
      ),
      SkipMatching: Schema.optionalKey(Schema.Boolean),
      AutoRollback: Schema.optionalKey(Schema.Boolean),
      ScaleInProtectedInstances: Schema.optionalKey(ScaleInProtectedInstances),
      StandbyInstances: Schema.optionalKey(StandbyInstances),
      AlarmSpecification: Schema.optionalKey(AlarmSpecification),
      MaxHealthyPercentage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      BakeTime: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(172800).annotate({
            expected: "a value less than or equal to 172800",
          }),
        ),
      ),
    }).annotate({ identifier: "RefreshPreferences" }),
  ),
);

export type RefreshPreferences = typeof RefreshPreferences.Type;

export const AttachTrafficSourcesType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    TrafficSources: awsXmlList(
      Schema.Array(TrafficSourceIdentifier),
      "member",
      true,
    ),
    SkipZonalShiftValidation: Schema.optionalKey(Schema.Boolean),
  }),
);

export type AttachTrafficSourcesType = typeof AttachTrafficSourcesType.Type;

export const DetachTrafficSourcesType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    TrafficSources: awsXmlList(
      Schema.Array(TrafficSourceIdentifier),
      "member",
      true,
    ),
  }),
);

export type DetachTrafficSourcesType = typeof DetachTrafficSourcesType.Type;

export const DescribeLoadBalancerTargetGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        LoadBalancerTargetGroups: Schema.optionalKey(
          awsXmlList(
            Schema.Array(LoadBalancerTargetGroupState),
            "member",
            true,
          ),
        ),
        NextToken: Schema.optionalKey(XmlString),
      }),
    ),
  );

export type DescribeLoadBalancerTargetGroupsResponse =
  typeof DescribeLoadBalancerTargetGroupsResponse.Type;

export const DescribeTrafficSourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        TrafficSources: Schema.optionalKey(
          awsXmlList(Schema.Array(TrafficSourceState), "member", true),
        ),
        NextToken: Schema.optionalKey(XmlString),
      }),
    ),
);

export type DescribeTrafficSourcesResponse =
  typeof DescribeTrafficSourcesResponse.Type;

export const DescribeAccountSettingsAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Settings: Schema.optionalKey(
          awsXmlList(Schema.Array(AccountSetting), "member", true),
        ),
        NextToken: Schema.optionalKey(XmlString),
      }),
    ),
);

export type DescribeAccountSettingsAnswer =
  typeof DescribeAccountSettingsAnswer.Type;

export const ScheduledActionsType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ScheduledUpdateGroupActions: Schema.optionalKey(
        awsXmlList(Schema.Array(ScheduledUpdateGroupAction), "member", true),
      ),
      NextToken: Schema.optionalKey(XmlString),
    }),
  ),
);

export type ScheduledActionsType = typeof ScheduledActionsType.Type;

export const PolicyARNType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PolicyARN: Schema.optionalKey(ResourceName),
      Alarms: Schema.optionalKey(
        awsXmlList(Schema.Array(Alarm), "member", true),
      ),
    }),
  ),
);

export type PolicyARNType = typeof PolicyARNType.Type;

export const CapacityReservationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CapacityReservationPreference: Schema.optionalKey(
          CapacityReservationPreference,
        ),
        CapacityReservationTarget: Schema.optionalKey(
          CapacityReservationTarget,
        ),
      }).annotate({ identifier: "CapacityReservationSpecification" }),
    ),
  );

export type CapacityReservationSpecification =
  typeof CapacityReservationSpecification.Type;

export const AutoScalingGroupNamesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AutoScalingGroupNames: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
      ),
      IncludeInstances: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(XmlString),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "member", true),
      ),
    }),
  ),
);

export type AutoScalingGroupNamesType = typeof AutoScalingGroupNamesType.Type;

export const DescribeScalingActivitiesType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ActivityIds: Schema.optionalKey(
          awsXmlList(Schema.Array(XmlString), "member", true),
        ),
        AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
        IncludeDeletedGroups: Schema.optionalKey(Schema.Boolean),
        MaxRecords: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        NextToken: Schema.optionalKey(XmlString),
        Filters: Schema.optionalKey(
          awsXmlList(Schema.Array(Filter), "member", true),
        ),
      }),
    ),
);

export type DescribeScalingActivitiesType =
  typeof DescribeScalingActivitiesType.Type;

export const DescribeTagsType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Filters: Schema.optionalKey(
        awsXmlList(Schema.Array(Filter), "member", true),
      ),
      NextToken: Schema.optionalKey(XmlString),
      MaxRecords: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  ),
);

export type DescribeTagsType = typeof DescribeTagsType.Type;

export const BatchDeleteScheduledActionAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        FailedScheduledActions: Schema.optionalKey(
          awsXmlList(
            Schema.Array(FailedScheduledUpdateGroupActionRequest),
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
      Schema.Struct({
        FailedScheduledUpdateGroupActions: Schema.optionalKey(
          awsXmlList(
            Schema.Array(FailedScheduledUpdateGroupActionRequest),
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
    Schema.Struct({
      AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
      ClientToken: Schema.optionalKey(ClientToken),
      Instances: Schema.optionalKey(
        awsXmlList(Schema.Array(InstanceCollection), "member", true),
      ),
      Errors: Schema.optionalKey(
        awsXmlList(Schema.Array(LaunchInstancesError), "member", true),
      ),
    }),
  ),
);

export type LaunchInstancesResult = typeof LaunchInstancesResult.Type;

export const DescribeLifecycleHooksAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        LifecycleHooks: Schema.optionalKey(
          awsXmlList(Schema.Array(LifecycleHook), "member", true),
        ),
      }),
    ),
);

export type DescribeLifecycleHooksAnswer =
  typeof DescribeLifecycleHooksAnswer.Type;

export const AutoScalingInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceId: XmlStringMaxLen19,
    InstanceType: Schema.optionalKey(XmlStringMaxLen255),
    AutoScalingGroupName: XmlStringMaxLen255,
    AvailabilityZone: XmlStringMaxLen255,
    AvailabilityZoneId: Schema.optionalKey(XmlStringMaxLen255),
    LifecycleState: XmlStringMaxLen32,
    HealthStatus: XmlStringMaxLen32,
    LaunchConfigurationName: Schema.optionalKey(XmlStringMaxLen255),
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    ImageId: Schema.optionalKey(XmlStringMaxLen255),
    ProtectedFromScaleIn: Schema.Boolean,
    WeightedCapacity: Schema.optionalKey(XmlStringMaxLen32),
  }).annotate({ identifier: "AutoScalingInstanceDetails" }),
);

export type AutoScalingInstanceDetails = typeof AutoScalingInstanceDetails.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceId: XmlStringMaxLen19,
    InstanceType: Schema.optionalKey(XmlStringMaxLen255),
    AvailabilityZone: XmlStringMaxLen255,
    AvailabilityZoneId: Schema.optionalKey(XmlStringMaxLen255),
    LifecycleState: LifecycleState,
    HealthStatus: XmlStringMaxLen32,
    LaunchConfigurationName: Schema.optionalKey(XmlStringMaxLen255),
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    ImageId: Schema.optionalKey(XmlStringMaxLen255),
    ProtectedFromScaleIn: Schema.Boolean,
    WeightedCapacity: Schema.optionalKey(XmlStringMaxLen32),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const CreateOrUpdateTagsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: awsXmlList(Schema.Array(Tag), "member", true),
  }),
);

export type CreateOrUpdateTagsType = typeof CreateOrUpdateTagsType.Type;

export const DeleteTagsType = CreateOrUpdateTagsType;

export type DeleteTagsType = typeof DeleteTagsType.Type;

export const TagsType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Tags: Schema.optionalKey(
        awsXmlList(Schema.Array(TagDescription), "member", true),
      ),
      NextToken: Schema.optionalKey(XmlString),
    }),
  ),
);

export type TagsType = typeof TagsType.Type;

export const ActivitiesType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Activities: awsXmlList(Schema.Array(Activity), "member", true),
    NextToken: Schema.optionalKey(XmlString),
  }),
);

export type ActivitiesType = typeof ActivitiesType.Type;

export const DetachInstancesAnswer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Activities: Schema.optionalKey(
        awsXmlList(Schema.Array(Activity), "member", true),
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
    Schema.Struct({
      Activity: Schema.optionalKey(Activity),
      Activities: Schema.optionalKey(
        awsXmlList(Schema.Array(Activity), "member", true),
      ),
    }),
  ),
);

export type ActivityType = typeof ActivityType.Type;

export const InstanceLifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RetentionTriggers: Schema.optionalKey(RetentionTriggers),
    }).annotate({ identifier: "InstanceLifecyclePolicy" }),
  ),
);

export type InstanceLifecyclePolicy = typeof InstanceLifecyclePolicy.Type;

export const BlockDeviceMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VirtualName: Schema.optionalKey(XmlStringMaxLen255),
    DeviceName: XmlStringMaxLen255,
    Ebs: Schema.optionalKey(Ebs),
    NoDevice: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "BlockDeviceMapping" }),
);

export type BlockDeviceMapping = typeof BlockDeviceMapping.Type;

export const RollbackDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RollbackReason: Schema.optionalKey(XmlStringMaxLen1023),
      RollbackStartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      PercentageCompleteOnRollback: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      InstancesToUpdateOnRollback: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ProgressDetailsOnRollback: Schema.optionalKey(
        InstanceRefreshProgressDetails,
      ),
    }).annotate({ identifier: "RollbackDetails" }),
  ),
);

export type RollbackDetails = typeof RollbackDetails.Type;

export const TargetTrackingMetricStat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Metric: Metric,
    Stat: XmlStringMetricStat,
    Unit: Schema.optionalKey(Schema.String),
    Period: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "TargetTrackingMetricStat" }),
);

export type TargetTrackingMetricStat = typeof TargetTrackingMetricStat.Type;

export const MetricStat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Metric: Metric,
    Stat: XmlStringMetricStat,
    Unit: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MetricStat" }),
);

export type MetricStat = typeof MetricStat.Type;

export const InstancesDistribution = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OnDemandAllocationStrategy: Schema.optionalKey(XmlString),
      OnDemandBaseCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OnDemandPercentageAboveBaseCapacity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      SpotAllocationStrategy: Schema.optionalKey(XmlString),
      SpotInstancePools: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      SpotMaxPrice: Schema.optionalKey(MixedInstanceSpotPrice),
      DistributionSegments: Schema.optionalKey(
        awsXmlList(Schema.Array(DistributionSegment), "member", true),
      ),
    }).annotate({ identifier: "InstancesDistribution" }),
  ),
);

export type InstancesDistribution = typeof InstancesDistribution.Type;

export const BaselinePerformanceFactorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Cpu: Schema.optionalKey(CpuPerformanceFactorRequest),
      }).annotate({ identifier: "BaselinePerformanceFactorsRequest" }),
    ),
  );

export type BaselinePerformanceFactorsRequest =
  typeof BaselinePerformanceFactorsRequest.Type;

export const AutoScalingInstancesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AutoScalingInstances: Schema.optionalKey(
        awsXmlList(Schema.Array(AutoScalingInstanceDetails), "member", true),
      ),
      NextToken: Schema.optionalKey(XmlString),
    }),
  ),
);

export type AutoScalingInstancesType = typeof AutoScalingInstancesType.Type;

export const DescribeWarmPoolAnswer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      WarmPoolConfiguration: Schema.optionalKey(WarmPoolConfiguration),
      Instances: Schema.optionalKey(
        awsXmlList(Schema.Array(Instance), "member", true),
      ),
      NextToken: Schema.optionalKey(XmlString),
    }),
  ),
);

export type DescribeWarmPoolAnswer = typeof DescribeWarmPoolAnswer.Type;

export const CreateLaunchConfigurationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LaunchConfigurationName: XmlStringMaxLen255,
      ImageId: Schema.optionalKey(XmlStringMaxLen255),
      KeyName: Schema.optionalKey(XmlStringMaxLen255),
      SecurityGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlString), "member", true),
      ),
      ClassicLinkVPCId: Schema.optionalKey(XmlStringMaxLen255),
      ClassicLinkVPCSecurityGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
      ),
      UserData: Schema.optionalKey(XmlStringUserData),
      InstanceId: Schema.optionalKey(XmlStringMaxLen19),
      InstanceType: Schema.optionalKey(XmlStringMaxLen255),
      KernelId: Schema.optionalKey(XmlStringMaxLen255),
      RamdiskId: Schema.optionalKey(XmlStringMaxLen255),
      BlockDeviceMappings: Schema.optionalKey(
        awsXmlList(Schema.Array(BlockDeviceMapping), "member", true),
      ),
      InstanceMonitoring: Schema.optionalKey(InstanceMonitoring),
      SpotPrice: Schema.optionalKey(SpotPrice),
      IamInstanceProfile: Schema.optionalKey(XmlStringMaxLen1600),
      EbsOptimized: Schema.optionalKey(Schema.Boolean),
      AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
      PlacementTenancy: Schema.optionalKey(XmlStringMaxLen64),
      MetadataOptions: Schema.optionalKey(InstanceMetadataOptions),
    }),
);

export type CreateLaunchConfigurationType =
  typeof CreateLaunchConfigurationType.Type;

export const LaunchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LaunchConfigurationName: XmlStringMaxLen255,
    LaunchConfigurationARN: Schema.optionalKey(ResourceName),
    ImageId: XmlStringMaxLen255,
    KeyName: Schema.optionalKey(XmlStringMaxLen255),
    SecurityGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlString), "member", true),
    ),
    ClassicLinkVPCId: Schema.optionalKey(XmlStringMaxLen255),
    ClassicLinkVPCSecurityGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
    ),
    UserData: Schema.optionalKey(XmlStringUserData),
    InstanceType: XmlStringMaxLen255,
    KernelId: Schema.optionalKey(XmlStringMaxLen255),
    RamdiskId: Schema.optionalKey(XmlStringMaxLen255),
    BlockDeviceMappings: Schema.optionalKey(
      awsXmlList(Schema.Array(BlockDeviceMapping), "member", true),
    ),
    InstanceMonitoring: Schema.optionalKey(InstanceMonitoring),
    SpotPrice: Schema.optionalKey(SpotPrice),
    IamInstanceProfile: Schema.optionalKey(XmlStringMaxLen1600),
    CreatedTime: Schema.String.annotate({ format: "date-time" }),
    EbsOptimized: Schema.optionalKey(Schema.Boolean),
    AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
    PlacementTenancy: Schema.optionalKey(XmlStringMaxLen64),
    MetadataOptions: Schema.optionalKey(InstanceMetadataOptions),
  }).annotate({ identifier: "LaunchConfiguration" }),
);

export type LaunchConfiguration = typeof LaunchConfiguration.Type;

export const TargetTrackingMetricDataQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: XmlStringMaxLen64,
      Expression: Schema.optionalKey(XmlStringMaxLen2047),
      MetricStat: Schema.optionalKey(TargetTrackingMetricStat),
      Label: Schema.optionalKey(XmlStringMetricLabel),
      Period: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ReturnData: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "TargetTrackingMetricDataQuery" }),
);

export type TargetTrackingMetricDataQuery =
  typeof TargetTrackingMetricDataQuery.Type;

export const MetricDataQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: XmlStringMaxLen255,
    Expression: Schema.optionalKey(XmlStringMaxLen1023),
    MetricStat: Schema.optionalKey(MetricStat),
    Label: Schema.optionalKey(XmlStringMetricLabel),
    ReturnData: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "MetricDataQuery" }),
);

export type MetricDataQuery = typeof MetricDataQuery.Type;

export const InstanceRequirements = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VCpuCount: VCpuCountRequest,
    MemoryMiB: MemoryMiBRequest,
    CpuManufacturers: Schema.optionalKey(
      awsXmlList(Schema.Array(CpuManufacturer), "member", true),
    ),
    MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest),
    ExcludedInstanceTypes: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ExcludedInstance).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(400).annotate({
            expected: "a value with a length of at most 400",
          }),
        ),
        "member",
        true,
      ),
    ),
    InstanceGenerations: Schema.optionalKey(
      awsXmlList(Schema.Array(InstanceGeneration), "member", true),
    ),
    SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BareMetal: Schema.optionalKey(BareMetal),
    BurstablePerformance: Schema.optionalKey(BurstablePerformance),
    RequireHibernateSupport: Schema.optionalKey(Schema.Boolean),
    NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCountRequest),
    LocalStorage: Schema.optionalKey(LocalStorage),
    LocalStorageTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(LocalStorageType), "member", true),
    ),
    TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest),
    BaselineEbsBandwidthMbps: Schema.optionalKey(
      BaselineEbsBandwidthMbpsRequest,
    ),
    AcceleratorTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(AcceleratorType), "member", true),
    ),
    AcceleratorCount: Schema.optionalKey(AcceleratorCountRequest),
    AcceleratorManufacturers: Schema.optionalKey(
      awsXmlList(Schema.Array(AcceleratorManufacturer), "member", true),
    ),
    AcceleratorNames: Schema.optionalKey(
      awsXmlList(Schema.Array(AcceleratorName), "member", true),
    ),
    AcceleratorTotalMemoryMiB: Schema.optionalKey(
      AcceleratorTotalMemoryMiBRequest,
    ),
    NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest),
    AllowedInstanceTypes: Schema.optionalKey(
      awsXmlList(
        Schema.Array(AllowedInstanceType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(400).annotate({
            expected: "a value with a length of at most 400",
          }),
        ),
        "member",
        true,
      ),
    ),
    BaselinePerformanceFactors: Schema.optionalKey(
      BaselinePerformanceFactorsRequest,
    ),
  }).annotate({ identifier: "InstanceRequirements" }),
);

export type InstanceRequirements = typeof InstanceRequirements.Type;

export const LaunchConfigurationsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LaunchConfigurations: awsXmlList(
      Schema.Array(LaunchConfiguration),
      "member",
      true,
    ),
    NextToken: Schema.optionalKey(XmlString),
  }),
);

export type LaunchConfigurationsType = typeof LaunchConfigurationsType.Type;

export const CustomizedMetricSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        MetricName: Schema.optionalKey(Schema.String),
        Namespace: Schema.optionalKey(Schema.String),
        Dimensions: Schema.optionalKey(
          awsXmlList(Schema.Array(MetricDimension), "member", true),
        ),
        Statistic: Schema.optionalKey(MetricStatistic),
        Unit: Schema.optionalKey(Schema.String),
        Period: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        Metrics: Schema.optionalKey(
          awsXmlList(
            Schema.Array(TargetTrackingMetricDataQuery),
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
    Schema.Struct({
      MetricDataQueries: awsXmlList(
        Schema.Array(MetricDataQuery),
        "member",
        true,
      ),
    }).annotate({ identifier: "PredictiveScalingCustomizedScalingMetric" }),
  );

export type PredictiveScalingCustomizedScalingMetric =
  typeof PredictiveScalingCustomizedScalingMetric.Type;

export const PredictiveScalingCustomizedLoadMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MetricDataQueries: awsXmlList(
        Schema.Array(MetricDataQuery),
        "member",
        true,
      ),
    }).annotate({ identifier: "PredictiveScalingCustomizedLoadMetric" }),
  );

export type PredictiveScalingCustomizedLoadMetric =
  typeof PredictiveScalingCustomizedLoadMetric.Type;

export const PredictiveScalingCustomizedCapacityMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MetricDataQueries: awsXmlList(
        Schema.Array(MetricDataQuery),
        "member",
        true,
      ),
    }).annotate({ identifier: "PredictiveScalingCustomizedCapacityMetric" }),
  );

export type PredictiveScalingCustomizedCapacityMetric =
  typeof PredictiveScalingCustomizedCapacityMetric.Type;

export const LaunchTemplateOverrides = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      InstanceType: Schema.optionalKey(XmlStringMaxLen255),
      WeightedCapacity: Schema.optionalKey(XmlStringMaxLen32),
      LaunchTemplateSpecification: Schema.optionalKey(
        LaunchTemplateSpecification,
      ),
      InstanceRequirements: Schema.optionalKey(InstanceRequirements),
      ImageId: Schema.optionalKey(ImageId),
    }).annotate({ identifier: "LaunchTemplateOverrides" }),
  ),
);

export type LaunchTemplateOverrides = typeof LaunchTemplateOverrides.Type;

export const TargetTrackingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PredefinedMetricSpecification: Schema.optionalKey(
        PredefinedMetricSpecification,
      ),
      CustomizedMetricSpecification: Schema.optionalKey(
        CustomizedMetricSpecification,
      ),
      TargetValue: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      DisableScaleIn: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "TargetTrackingConfiguration" }),
);

export type TargetTrackingConfiguration =
  typeof TargetTrackingConfiguration.Type;

export const PredictiveScalingMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TargetValue: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      PredefinedMetricPairSpecification: Schema.optionalKey(
        PredictiveScalingPredefinedMetricPair,
      ),
      PredefinedScalingMetricSpecification: Schema.optionalKey(
        PredictiveScalingPredefinedScalingMetric,
      ),
      PredefinedLoadMetricSpecification: Schema.optionalKey(
        PredictiveScalingPredefinedLoadMetric,
      ),
      CustomizedScalingMetricSpecification: Schema.optionalKey(
        PredictiveScalingCustomizedScalingMetric,
      ),
      CustomizedLoadMetricSpecification: Schema.optionalKey(
        PredictiveScalingCustomizedLoadMetric,
      ),
      CustomizedCapacityMetricSpecification: Schema.optionalKey(
        PredictiveScalingCustomizedCapacityMetric,
      ),
    }).annotate({ identifier: "PredictiveScalingMetricSpecification" }),
  );

export type PredictiveScalingMetricSpecification =
  typeof PredictiveScalingMetricSpecification.Type;

export const LaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LaunchTemplateSpecification: Schema.optionalKey(
        LaunchTemplateSpecification,
      ),
      Overrides: Schema.optionalKey(
        awsXmlList(Schema.Array(LaunchTemplateOverrides), "member", true),
      ),
    }).annotate({ identifier: "LaunchTemplate" }),
  ),
);

export type LaunchTemplate = typeof LaunchTemplate.Type;

export const LoadForecast = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Timestamps: awsXmlList(
      Schema.Array(Schema.String.annotate({ format: "date-time" })),
      "member",
      true,
    ),
    Values: awsXmlList(
      Schema.Array(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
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
    Schema.Struct({
      MetricSpecifications: awsXmlList(
        Schema.Array(PredictiveScalingMetricSpecification),
        "member",
        true,
      ),
      Mode: Schema.optionalKey(PredictiveScalingMode),
      SchedulingBufferTime: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxCapacityBreachBehavior: Schema.optionalKey(
        PredictiveScalingMaxCapacityBreachBehavior,
      ),
      MaxCapacityBuffer: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
    Schema.Struct({
      LaunchTemplate: Schema.optionalKey(LaunchTemplate),
      InstancesDistribution: Schema.optionalKey(InstancesDistribution),
    }).annotate({ identifier: "MixedInstancesPolicy" }),
  ),
);

export type MixedInstancesPolicy = typeof MixedInstancesPolicy.Type;

export const GetPredictiveScalingForecastAnswer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LoadForecast: awsXmlList(Schema.Array(LoadForecast), "member", true),
      CapacityForecast: CapacityForecast,
      UpdateTime: Schema.String.annotate({ format: "date-time" }),
    }),
  );

export type GetPredictiveScalingForecastAnswer =
  typeof GetPredictiveScalingForecastAnswer.Type;

export const PutScalingPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    PolicyName: XmlStringMaxLen255,
    PolicyType: Schema.optionalKey(XmlStringMaxLen64),
    AdjustmentType: Schema.optionalKey(XmlStringMaxLen255),
    MinAdjustmentStep: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MinAdjustmentMagnitude: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ScalingAdjustment: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Cooldown: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MetricAggregationType: Schema.optionalKey(XmlStringMaxLen32),
    StepAdjustments: Schema.optionalKey(
      awsXmlList(Schema.Array(StepAdjustment), "member", true),
    ),
    EstimatedInstanceWarmup: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TargetTrackingConfiguration: Schema.optionalKey(
      TargetTrackingConfiguration,
    ),
    Enabled: Schema.optionalKey(Schema.Boolean),
    PredictiveScalingConfiguration: Schema.optionalKey(
      PredictiveScalingConfiguration,
    ),
  }),
);

export type PutScalingPolicyType = typeof PutScalingPolicyType.Type;

export const ScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
      PolicyName: Schema.optionalKey(XmlStringMaxLen255),
      PolicyARN: Schema.optionalKey(ResourceName),
      PolicyType: Schema.optionalKey(XmlStringMaxLen64),
      AdjustmentType: Schema.optionalKey(XmlStringMaxLen255),
      MinAdjustmentStep: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MinAdjustmentMagnitude: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ScalingAdjustment: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Cooldown: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StepAdjustments: Schema.optionalKey(
        awsXmlList(Schema.Array(StepAdjustment), "member", true),
      ),
      MetricAggregationType: Schema.optionalKey(XmlStringMaxLen32),
      EstimatedInstanceWarmup: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Alarms: Schema.optionalKey(
        awsXmlList(Schema.Array(Alarm), "member", true),
      ),
      TargetTrackingConfiguration: Schema.optionalKey(
        TargetTrackingConfiguration,
      ),
      Enabled: Schema.optionalKey(Schema.Boolean),
      PredictiveScalingConfiguration: Schema.optionalKey(
        PredictiveScalingConfiguration,
      ),
    }).annotate({ identifier: "ScalingPolicy" }),
  ),
);

export type ScalingPolicy = typeof ScalingPolicy.Type;

export const CreateAutoScalingGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    LaunchConfigurationName: Schema.optionalKey(XmlStringMaxLen255),
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy),
    InstanceId: Schema.optionalKey(XmlStringMaxLen19),
    MinSize: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    MaxSize: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    DesiredCapacity: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DefaultCooldown: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AvailabilityZones: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
    ),
    AvailabilityZoneIds: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
    ),
    LoadBalancerNames: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
    ),
    TargetGroupARNs: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen511), "member", true),
    ),
    HealthCheckType: Schema.optionalKey(XmlStringMaxLen32),
    HealthCheckGracePeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlacementGroup: Schema.optionalKey(XmlStringMaxLen255),
    VPCZoneIdentifier: Schema.optionalKey(XmlStringMaxLen5000),
    TerminationPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen1600), "member", true),
    ),
    NewInstancesProtectedFromScaleIn: Schema.optionalKey(Schema.Boolean),
    CapacityRebalance: Schema.optionalKey(Schema.Boolean),
    LifecycleHookSpecificationList: Schema.optionalKey(
      awsXmlList(Schema.Array(LifecycleHookSpecification), "member", true),
    ),
    DeletionProtection: Schema.optionalKey(DeletionProtection),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "member", true)),
    ServiceLinkedRoleARN: Schema.optionalKey(ResourceName),
    MaxInstanceLifetime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Context: Schema.optionalKey(Schema.String),
    DesiredCapacityType: Schema.optionalKey(XmlStringMaxLen255),
    DefaultInstanceWarmup: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TrafficSources: Schema.optionalKey(
      awsXmlList(Schema.Array(TrafficSourceIdentifier), "member", true),
    ),
    InstanceMaintenancePolicy: Schema.optionalKey(InstanceMaintenancePolicy),
    AvailabilityZoneDistribution: Schema.optionalKey(
      AvailabilityZoneDistribution,
    ),
    AvailabilityZoneImpairmentPolicy: Schema.optionalKey(
      AvailabilityZoneImpairmentPolicy,
    ),
    SkipZonalShiftValidation: Schema.optionalKey(Schema.Boolean),
    CapacityReservationSpecification: Schema.optionalKey(
      CapacityReservationSpecification,
    ),
    InstanceLifecyclePolicy: Schema.optionalKey(InstanceLifecyclePolicy),
    Operator: Schema.optionalKey(Operator),
  }),
);

export type CreateAutoScalingGroupType = typeof CreateAutoScalingGroupType.Type;

export const UpdateAutoScalingGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    LaunchConfigurationName: Schema.optionalKey(XmlStringMaxLen255),
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy),
    MinSize: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MaxSize: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DesiredCapacity: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DefaultCooldown: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AvailabilityZones: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
    ),
    AvailabilityZoneIds: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
    ),
    HealthCheckType: Schema.optionalKey(XmlStringMaxLen32),
    HealthCheckGracePeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlacementGroup: Schema.optionalKey(UpdatePlacementGroupParam),
    VPCZoneIdentifier: Schema.optionalKey(XmlStringMaxLen5000),
    TerminationPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen1600), "member", true),
    ),
    NewInstancesProtectedFromScaleIn: Schema.optionalKey(Schema.Boolean),
    ServiceLinkedRoleARN: Schema.optionalKey(ResourceName),
    MaxInstanceLifetime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CapacityRebalance: Schema.optionalKey(Schema.Boolean),
    Context: Schema.optionalKey(Schema.String),
    DesiredCapacityType: Schema.optionalKey(XmlStringMaxLen255),
    DefaultInstanceWarmup: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    InstanceMaintenancePolicy: Schema.optionalKey(InstanceMaintenancePolicy),
    AvailabilityZoneDistribution: Schema.optionalKey(
      AvailabilityZoneDistribution,
    ),
    AvailabilityZoneImpairmentPolicy: Schema.optionalKey(
      AvailabilityZoneImpairmentPolicy,
    ),
    SkipZonalShiftValidation: Schema.optionalKey(Schema.Boolean),
    CapacityReservationSpecification: Schema.optionalKey(
      CapacityReservationSpecification,
    ),
    InstanceLifecyclePolicy: Schema.optionalKey(InstanceLifecyclePolicy),
    DeletionProtection: Schema.optionalKey(DeletionProtection),
  }),
);

export type UpdateAutoScalingGroupType = typeof UpdateAutoScalingGroupType.Type;

export const AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    AutoScalingGroupARN: Schema.optionalKey(ResourceName),
    LaunchConfigurationName: Schema.optionalKey(XmlStringMaxLen255),
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy),
    MinSize: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    MaxSize: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    DesiredCapacity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    PredictedCapacity: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DefaultCooldown: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    AvailabilityZones: awsXmlList(
      Schema.Array(XmlStringMaxLen255),
      "member",
      true,
    ),
    AvailabilityZoneIds: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
    ),
    LoadBalancerNames: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen255), "member", true),
    ),
    TargetGroupARNs: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen511), "member", true),
    ),
    HealthCheckType: XmlStringMaxLen32,
    HealthCheckGracePeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Instances: Schema.optionalKey(
      awsXmlList(Schema.Array(Instance), "member", true),
    ),
    CreatedTime: Schema.String.annotate({ format: "date-time" }),
    SuspendedProcesses: Schema.optionalKey(
      awsXmlList(Schema.Array(SuspendedProcess), "member", true),
    ),
    PlacementGroup: Schema.optionalKey(XmlStringMaxLen255),
    VPCZoneIdentifier: Schema.optionalKey(XmlStringMaxLen5000),
    EnabledMetrics: Schema.optionalKey(
      awsXmlList(Schema.Array(EnabledMetric), "member", true),
    ),
    Status: Schema.optionalKey(XmlStringMaxLen255),
    Tags: Schema.optionalKey(
      awsXmlList(Schema.Array(TagDescription), "member", true),
    ),
    TerminationPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(XmlStringMaxLen1600), "member", true),
    ),
    NewInstancesProtectedFromScaleIn: Schema.optionalKey(Schema.Boolean),
    ServiceLinkedRoleARN: Schema.optionalKey(ResourceName),
    MaxInstanceLifetime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CapacityRebalance: Schema.optionalKey(Schema.Boolean),
    WarmPoolConfiguration: Schema.optionalKey(WarmPoolConfiguration),
    WarmPoolSize: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Context: Schema.optionalKey(Schema.String),
    DesiredCapacityType: Schema.optionalKey(XmlStringMaxLen255),
    DefaultInstanceWarmup: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TrafficSources: Schema.optionalKey(
      awsXmlList(Schema.Array(TrafficSourceIdentifier), "member", true),
    ),
    InstanceMaintenancePolicy: Schema.optionalKey(InstanceMaintenancePolicy),
    DeletionProtection: Schema.optionalKey(DeletionProtection),
    AvailabilityZoneDistribution: Schema.optionalKey(
      AvailabilityZoneDistribution,
    ),
    AvailabilityZoneImpairmentPolicy: Schema.optionalKey(
      AvailabilityZoneImpairmentPolicy,
    ),
    CapacityReservationSpecification: Schema.optionalKey(
      CapacityReservationSpecification,
    ),
    InstanceLifecyclePolicy: Schema.optionalKey(InstanceLifecyclePolicy),
    Operator: Schema.optionalKey(Operator),
  }).annotate({ identifier: "AutoScalingGroup" }),
);

export type AutoScalingGroup = typeof AutoScalingGroup.Type;

export const DesiredConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
      MixedInstancesPolicy: Schema.optionalKey(MixedInstancesPolicy),
    }).annotate({ identifier: "DesiredConfiguration" }),
  ),
);

export type DesiredConfiguration = typeof DesiredConfiguration.Type;

export const PoliciesType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ScalingPolicies: Schema.optionalKey(
        awsXmlList(Schema.Array(ScalingPolicy), "member", true),
      ),
      NextToken: Schema.optionalKey(XmlString),
    }),
  ),
);

export type PoliciesType = typeof PoliciesType.Type;

export const AutoScalingGroupsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroups: awsXmlList(
      Schema.Array(AutoScalingGroup),
      "member",
      true,
    ),
    NextToken: Schema.optionalKey(XmlString),
  }),
);

export type AutoScalingGroupsType = typeof AutoScalingGroupsType.Type;

export const StartInstanceRefreshType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoScalingGroupName: XmlStringMaxLen255,
    Strategy: Schema.optionalKey(RefreshStrategy),
    DesiredConfiguration: Schema.optionalKey(DesiredConfiguration),
    Preferences: Schema.optionalKey(RefreshPreferences),
  }),
);

export type StartInstanceRefreshType = typeof StartInstanceRefreshType.Type;

export const InstanceRefresh = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      InstanceRefreshId: Schema.optionalKey(XmlStringMaxLen255),
      AutoScalingGroupName: Schema.optionalKey(XmlStringMaxLen255),
      Status: Schema.optionalKey(InstanceRefreshStatus),
      StatusReason: Schema.optionalKey(XmlStringMaxLen1023),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      PercentageComplete: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      InstancesToUpdate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ProgressDetails: Schema.optionalKey(InstanceRefreshProgressDetails),
      Preferences: Schema.optionalKey(RefreshPreferences),
      DesiredConfiguration: Schema.optionalKey(DesiredConfiguration),
      RollbackDetails: Schema.optionalKey(RollbackDetails),
      Strategy: Schema.optionalKey(RefreshStrategy),
    }).annotate({ identifier: "InstanceRefresh" }),
  ),
);

export type InstanceRefresh = typeof InstanceRefresh.Type;

export const DescribeInstanceRefreshesAnswer = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        InstanceRefreshes: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceRefresh), "member", true),
        ),
        NextToken: Schema.optionalKey(XmlString),
      }),
    ),
);

export type DescribeInstanceRefreshesAnswer =
  typeof DescribeInstanceRefreshesAnswer.Type;
