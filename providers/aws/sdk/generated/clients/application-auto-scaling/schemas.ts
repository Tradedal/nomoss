// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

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
  Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?!((^[ ]+.*)|(.*([\\u0000-\\u001f]|[\\u007f-\\u009f]|[:/|])+.*)|(.*[ ]+$))).+$",
      "u",
    ),
  ),
);

export const ObjectNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type ObjectNotFoundException = typeof ObjectNotFoundException.Type;

export const ValidationException = ObjectNotFoundException;

export type ValidationException = typeof ValidationException.Type;

export const ConcurrentUpdateException = ObjectNotFoundException;

export type ConcurrentUpdateException = typeof ConcurrentUpdateException.Type;

export const InternalServiceException = ObjectNotFoundException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const InvalidNextTokenException = ObjectNotFoundException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const FailedResourceAccessException = ObjectNotFoundException;

export type FailedResourceAccessException =
  typeof FailedResourceAccessException.Type;

export const LimitExceededException = ObjectNotFoundException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceIdMaxLen1600 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern.annotate({ identifier: "ResourceIdMaxLen1600" }),
  ),
);

export type ResourceIdMaxLen1600 = typeof ResourceIdMaxLen1600.Type;

export const ServiceNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ecs"),
    Schema.Literal("elasticmapreduce"),
    Schema.Literal("ec2"),
    Schema.Literal("appstream"),
    Schema.Literal("dynamodb"),
    Schema.Literal("rds"),
    Schema.Literal("sagemaker"),
    Schema.Literal("custom-resource"),
    Schema.Literal("comprehend"),
    Schema.Literal("lambda"),
    Schema.Literal("cassandra"),
    Schema.Literal("kafka"),
    Schema.Literal("elasticache"),
    Schema.Literal("neptune"),
    Schema.Literal("workspaces"),
  ]).annotate({ identifier: "ServiceNamespace" }),
);

export type ServiceNamespace = typeof ServiceNamespace.Type;

export const ScalableDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ecs:service:DesiredCount"),
    Schema.Literal("ec2:spot-fleet-request:TargetCapacity"),
    Schema.Literal("elasticmapreduce:instancegroup:InstanceCount"),
    Schema.Literal("appstream:fleet:DesiredCapacity"),
    Schema.Literal("dynamodb:table:ReadCapacityUnits"),
    Schema.Literal("dynamodb:table:WriteCapacityUnits"),
    Schema.Literal("dynamodb:index:ReadCapacityUnits"),
    Schema.Literal("dynamodb:index:WriteCapacityUnits"),
    Schema.Literal("rds:cluster:ReadReplicaCount"),
    Schema.Literal("sagemaker:variant:DesiredInstanceCount"),
    Schema.Literal("custom-resource:ResourceType:Property"),
    Schema.Literal(
      "comprehend:document-classifier-endpoint:DesiredInferenceUnits",
    ),
    Schema.Literal(
      "comprehend:entity-recognizer-endpoint:DesiredInferenceUnits",
    ),
    Schema.Literal("lambda:function:ProvisionedConcurrency"),
    Schema.Literal("cassandra:table:ReadCapacityUnits"),
    Schema.Literal("cassandra:table:WriteCapacityUnits"),
    Schema.Literal("kafka:broker-storage:VolumeSize"),
    Schema.Literal("elasticache:cache-cluster:Nodes"),
    Schema.Literal("elasticache:replication-group:NodeGroups"),
    Schema.Literal("elasticache:replication-group:Replicas"),
    Schema.Literal("neptune:cluster:ReadReplicaCount"),
    Schema.Literal("sagemaker:variant:DesiredProvisionedConcurrency"),
    Schema.Literal("sagemaker:inference-component:DesiredCopyCount"),
    Schema.Literal("workspaces:workspacespool:DesiredUserSessions"),
  ]).annotate({ identifier: "ScalableDimension" }),
);

export type ScalableDimension = typeof ScalableDimension.Type;

export const XmlString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern.annotate({ identifier: "XmlString" })),
);

export type XmlString = typeof XmlString.Type;

export const PolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_2.annotate({ identifier: "PolicyName" }),
  ),
);

export type PolicyName = typeof PolicyName.Type;

export const CapacityForecast = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Timestamps: Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Values: Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "CapacityForecast" }),
);

export type CapacityForecast = typeof CapacityForecast.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1011).annotate({
      expected: "a string with at most 1011 code points",
    }),
    schemaPattern_3.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("StepScaling"),
    Schema.Literal("TargetTrackingScaling"),
    Schema.Literal("PredictiveScaling"),
  ]).annotate({ identifier: "PolicyType" }),
);

export type PolicyType = typeof PolicyType.Type;

export const ScheduledActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ScheduledActionName" }),
  ),
);

export type ScheduledActionName = typeof ScheduledActionName.Type;

export const ScalableTargetAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MinCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    MaxCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "ScalableTargetAction" }),
);

export type ScalableTargetAction = typeof ScalableTargetAction.Type;

export const SuspendedState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DynamicScalingInSuspended: Schema.optionalKey(Schema.Boolean),
    DynamicScalingOutSuspended: Schema.optionalKey(Schema.Boolean),
    ScheduledScalingSuspended: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "SuspendedState" }),
);

export type SuspendedState = typeof SuspendedState.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern.annotate({ identifier: "ResourceId" })),
);

export type ResourceId = typeof ResourceId.Type;

export const ScalingActivityStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Successful"),
    Schema.Literal("Overridden"),
    Schema.Literal("Unfulfilled"),
    Schema.Literal("Failed"),
  ]).annotate({ identifier: "ScalingActivityStatusCode" }),
);

export type ScalingActivityStatusCode = typeof ScalingActivityStatusCode.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AdjustmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ChangeInCapacity"),
    Schema.Literal("PercentChangeInCapacity"),
    Schema.Literal("ExactCapacity"),
  ]).annotate({ identifier: "AdjustmentType" }),
);

export type AdjustmentType = typeof AdjustmentType.Type;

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
    ScalingAdjustment: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }).annotate({ identifier: "StepAdjustment" }),
);

export type StepAdjustment = typeof StepAdjustment.Type;

export const MetricAggregationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Average"),
    Schema.Literal("Minimum"),
    Schema.Literal("Maximum"),
  ]).annotate({ identifier: "MetricAggregationType" }),
);

export type MetricAggregationType = typeof MetricAggregationType.Type;

export const PredictiveScalingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ForecastOnly"),
    Schema.Literal("ForecastAndScale"),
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

export const MetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DynamoDBReadCapacityUtilization"),
    Schema.Literal("DynamoDBWriteCapacityUtilization"),
    Schema.Literal("ALBRequestCountPerTarget"),
    Schema.Literal("RDSReaderAverageCPUUtilization"),
    Schema.Literal("RDSReaderAverageDatabaseConnections"),
    Schema.Literal("EC2SpotFleetRequestAverageCPUUtilization"),
    Schema.Literal("EC2SpotFleetRequestAverageNetworkIn"),
    Schema.Literal("EC2SpotFleetRequestAverageNetworkOut"),
    Schema.Literal("SageMakerVariantInvocationsPerInstance"),
    Schema.Literal("ECSServiceAverageCPUUtilization"),
    Schema.Literal("ECSServiceAverageMemoryUtilization"),
    Schema.Literal("AppStreamAverageCapacityUtilization"),
    Schema.Literal("ComprehendInferenceUtilization"),
    Schema.Literal("LambdaProvisionedConcurrencyUtilization"),
    Schema.Literal("CassandraReadCapacityUtilization"),
    Schema.Literal("CassandraWriteCapacityUtilization"),
    Schema.Literal("KafkaBrokerStorageUtilization"),
    Schema.Literal("ElastiCacheEngineCPUUtilization"),
    Schema.Literal("ElastiCacheDatabaseMemoryUsagePercentage"),
    Schema.Literal("ElastiCachePrimaryEngineCPUUtilization"),
    Schema.Literal("ElastiCacheReplicaEngineCPUUtilization"),
    Schema.Literal("ElastiCacheDatabaseMemoryUsageCountedForEvictPercentage"),
    Schema.Literal("NeptuneReaderAverageCPUUtilization"),
    Schema.Literal("SageMakerVariantProvisionedConcurrencyUtilization"),
    Schema.Literal("ElastiCacheDatabaseCapacityUsageCountedForEvictPercentage"),
    Schema.Literal("SageMakerInferenceComponentInvocationsPerCopy"),
    Schema.Literal("WorkSpacesAverageUserSessionsCapacityUtilization"),
    Schema.Literal(
      "SageMakerInferenceComponentConcurrentRequestsPerCopyHighResolution",
    ),
    Schema.Literal("SageMakerVariantConcurrentRequestsPerModelHighResolution"),
    Schema.Literal("ECSServiceAverageCPUUtilizationHighResolution"),
    Schema.Literal("ECSServiceAverageMemoryUtilizationHighResolution"),
  ]).annotate({ identifier: "MetricType" }),
);

export type MetricType = typeof MetricType.Type;

export const ResourceLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1023).annotate({
      identifier: "ResourceLabel",
      expected: "a string with at most 1023 code points",
    }),
  ),
);

export type ResourceLabel = typeof ResourceLabel.Type;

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

export const PredictiveScalingMetricType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        identifier: "PredictiveScalingMetricType",
        expected: "a string with at most 128 code points",
      }),
    ),
);

export type PredictiveScalingMetricType =
  typeof PredictiveScalingMetricType.Type;

export const Expression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern.annotate({ identifier: "Expression" }),
  ),
);

export type Expression = typeof Expression.Type;

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern.annotate({ identifier: "Id" }),
  ),
);

export type Id = typeof Id.Type;

export const TargetTrackingMetricUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1023).annotate({
      expected: "a string with at most 1023 code points",
    }),
    schemaPattern.annotate({ identifier: "TargetTrackingMetricUnit" }),
  ),
);

export type TargetTrackingMetricUnit = typeof TargetTrackingMetricUnit.Type;

export const PredictiveScalingMetricUnit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1023).annotate({
        expected: "a string with at most 1023 code points",
      }),
      schemaPattern.annotate({ identifier: "PredictiveScalingMetricUnit" }),
    ),
);

export type PredictiveScalingMetricUnit =
  typeof PredictiveScalingMetricUnit.Type;

export const TargetTrackingMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern.annotate({ identifier: "TargetTrackingMetricName" }),
  ),
);

export type TargetTrackingMetricName = typeof TargetTrackingMetricName.Type;

export const TargetTrackingMetricNamespace = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern.annotate({ identifier: "TargetTrackingMetricNamespace" }),
    ),
);

export type TargetTrackingMetricNamespace =
  typeof TargetTrackingMetricNamespace.Type;

export const PredictiveScalingMetricName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern.annotate({ identifier: "PredictiveScalingMetricName" }),
    ),
);

export type PredictiveScalingMetricName =
  typeof PredictiveScalingMetricName.Type;

export const PredictiveScalingMetricNamespace =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern.annotate({
        identifier: "PredictiveScalingMetricNamespace",
      }),
    ),
  );

export type PredictiveScalingMetricNamespace =
  typeof PredictiveScalingMetricNamespace.Type;

export const TargetTrackingMetricDimensionName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern.annotate({
        identifier: "TargetTrackingMetricDimensionName",
      }),
    ),
  );

export type TargetTrackingMetricDimensionName =
  typeof TargetTrackingMetricDimensionName.Type;

export const TargetTrackingMetricDimensionValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
      schemaPattern.annotate({
        identifier: "TargetTrackingMetricDimensionValue",
      }),
    ),
  );

export type TargetTrackingMetricDimensionValue =
  typeof TargetTrackingMetricDimensionValue.Type;

export const PredictiveScalingMetricDimensionName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern.annotate({
        identifier: "PredictiveScalingMetricDimensionName",
      }),
    ),
  );

export type PredictiveScalingMetricDimensionName =
  typeof PredictiveScalingMetricDimensionName.Type;

export const PredictiveScalingMetricDimensionValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
      schemaPattern.annotate({
        identifier: "PredictiveScalingMetricDimensionValue",
      }),
    ),
  );

export type PredictiveScalingMetricDimensionValue =
  typeof PredictiveScalingMetricDimensionValue.Type;

export const DeleteScalingPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyName: ResourceIdMaxLen1600,
    ServiceNamespace: ServiceNamespace,
    ResourceId: ResourceIdMaxLen1600,
    ScalableDimension: ScalableDimension,
  }),
);

export type DeleteScalingPolicyRequest = typeof DeleteScalingPolicyRequest.Type;

export const DeleteScheduledActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ServiceNamespace: ServiceNamespace,
      ScheduledActionName: ResourceIdMaxLen1600,
      ResourceId: ResourceIdMaxLen1600,
      ScalableDimension: ScalableDimension,
    }),
);

export type DeleteScheduledActionRequest =
  typeof DeleteScheduledActionRequest.Type;

export const DeregisterScalableTargetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ServiceNamespace: ServiceNamespace,
      ResourceId: ResourceIdMaxLen1600,
      ScalableDimension: ScalableDimension,
    }),
);

export type DeregisterScalableTargetRequest =
  typeof DeregisterScalableTargetRequest.Type;

export const DescribeScalableTargetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ServiceNamespace: ServiceNamespace,
      ResourceIds: Schema.optionalKey(
        Schema.Array(ResourceIdMaxLen1600).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      ScalableDimension: Schema.optionalKey(ScalableDimension),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      NextToken: Schema.optionalKey(XmlString),
    }),
);

export type DescribeScalableTargetsRequest =
  typeof DescribeScalableTargetsRequest.Type;

export const DescribeScalingActivitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ServiceNamespace: ServiceNamespace,
      ResourceId: Schema.optionalKey(ResourceIdMaxLen1600),
      ScalableDimension: Schema.optionalKey(ScalableDimension),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      NextToken: Schema.optionalKey(XmlString),
      IncludeNotScaledActivities: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DescribeScalingActivitiesRequest =
  typeof DescribeScalingActivitiesRequest.Type;

export const DescribeScalingPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PolicyNames: Schema.optionalKey(
        Schema.Array(ResourceIdMaxLen1600).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      ServiceNamespace: ServiceNamespace,
      ResourceId: Schema.optionalKey(ResourceIdMaxLen1600),
      ScalableDimension: Schema.optionalKey(ScalableDimension),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      NextToken: Schema.optionalKey(XmlString),
    }),
);

export type DescribeScalingPoliciesRequest =
  typeof DescribeScalingPoliciesRequest.Type;

export const DescribeScheduledActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ScheduledActionNames: Schema.optionalKey(
        Schema.Array(ResourceIdMaxLen1600).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      ServiceNamespace: ServiceNamespace,
      ResourceId: Schema.optionalKey(ResourceIdMaxLen1600),
      ScalableDimension: Schema.optionalKey(ScalableDimension),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      NextToken: Schema.optionalKey(XmlString),
    }),
);

export type DescribeScheduledActionsRequest =
  typeof DescribeScheduledActionsRequest.Type;

export const RegisterScalableTargetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ScalableTargetARN: Schema.optionalKey(XmlString),
    }),
);

export type RegisterScalableTargetResponse =
  typeof RegisterScalableTargetResponse.Type;

export const NotScaledReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Code: XmlString,
    MaxCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    MinCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CurrentCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "NotScaledReason" }),
);

export type NotScaledReason = typeof NotScaledReason.Type;

export const GetPredictiveScalingForecastRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ServiceNamespace: ServiceNamespace,
      ResourceId: ResourceIdMaxLen1600,
      ScalableDimension: ScalableDimension,
      PolicyName: PolicyName,
      StartTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      EndTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
  );

export type GetPredictiveScalingForecastRequest =
  typeof GetPredictiveScalingForecastRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    ResourceName: Schema.optionalKey(AmazonResourceName),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TooManyTagsException = ResourceNotFoundException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const PutScheduledActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ServiceNamespace: ServiceNamespace,
    Schedule: Schema.optionalKey(ResourceIdMaxLen1600),
    Timezone: Schema.optionalKey(ResourceIdMaxLen1600),
    ScheduledActionName: ScheduledActionName,
    ResourceId: ResourceIdMaxLen1600,
    ScalableDimension: ScalableDimension,
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ScalableTargetAction: Schema.optionalKey(ScalableTargetAction),
  }),
);

export type PutScheduledActionRequest = typeof PutScheduledActionRequest.Type;

export const ScheduledAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ScheduledActionName: ScheduledActionName,
    ScheduledActionARN: ResourceIdMaxLen1600,
    ServiceNamespace: ServiceNamespace,
    Schedule: ResourceIdMaxLen1600,
    Timezone: Schema.optionalKey(ResourceIdMaxLen1600),
    ResourceId: ResourceIdMaxLen1600,
    ScalableDimension: Schema.optionalKey(ScalableDimension),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ScalableTargetAction: Schema.optionalKey(ScalableTargetAction),
    CreationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ScheduledAction" }),
);

export type ScheduledAction = typeof ScheduledAction.Type;

export const ScalableTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ServiceNamespace: ServiceNamespace,
    ResourceId: ResourceIdMaxLen1600,
    ScalableDimension: ScalableDimension,
    MinCapacity: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    MaxCapacity: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    PredictedCapacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    RoleARN: ResourceIdMaxLen1600,
    CreationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    SuspendedState: Schema.optionalKey(SuspendedState),
    ScalableTargetARN: Schema.optionalKey(XmlString),
  }).annotate({ identifier: "ScalableTarget" }),
);

export type ScalableTarget = typeof ScalableTarget.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmName: ResourceId,
    AlarmARN: ResourceId,
  }).annotate({ identifier: "Alarm" }),
);

export type Alarm = typeof Alarm.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, TagValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const StepScalingPolicyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AdjustmentType: Schema.optionalKey(AdjustmentType),
      StepAdjustments: Schema.optionalKey(Schema.Array(StepAdjustment)),
      MinAdjustmentMagnitude: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Cooldown: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      MetricAggregationType: Schema.optionalKey(MetricAggregationType),
    }).annotate({ identifier: "StepScalingPolicyConfiguration" }),
);

export type StepScalingPolicyConfiguration =
  typeof StepScalingPolicyConfiguration.Type;

export const PredefinedMetricSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PredefinedMetricType: MetricType,
      ResourceLabel: Schema.optionalKey(ResourceLabel),
    }).annotate({ identifier: "PredefinedMetricSpecification" }),
);

export type PredefinedMetricSpecification =
  typeof PredefinedMetricSpecification.Type;

export const PredictiveScalingPredefinedMetricPairSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PredefinedMetricType: PredictiveScalingMetricType,
      ResourceLabel: Schema.optionalKey(ResourceLabel),
    }).annotate({
      identifier: "PredictiveScalingPredefinedMetricPairSpecification",
    }),
  );

export type PredictiveScalingPredefinedMetricPairSpecification =
  typeof PredictiveScalingPredefinedMetricPairSpecification.Type;

export const PredictiveScalingPredefinedScalingMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PredefinedMetricType: PredictiveScalingMetricType,
      ResourceLabel: Schema.optionalKey(ResourceLabel),
    }).annotate({
      identifier: "PredictiveScalingPredefinedScalingMetricSpecification",
    }),
  );

export type PredictiveScalingPredefinedScalingMetricSpecification =
  typeof PredictiveScalingPredefinedScalingMetricSpecification.Type;

export const PredictiveScalingPredefinedLoadMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PredefinedMetricType: PredictiveScalingMetricType,
      ResourceLabel: Schema.optionalKey(ResourceLabel),
    }).annotate({
      identifier: "PredictiveScalingPredefinedLoadMetricSpecification",
    }),
  );

export type PredictiveScalingPredefinedLoadMetricSpecification =
  typeof PredictiveScalingPredefinedLoadMetricSpecification.Type;

export const TargetTrackingMetricDimension = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: TargetTrackingMetricDimensionName,
      Value: TargetTrackingMetricDimensionValue,
    }).annotate({ identifier: "TargetTrackingMetricDimension" }),
);

export type TargetTrackingMetricDimension =
  typeof TargetTrackingMetricDimension.Type;

export const PredictiveScalingMetricDimension =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: PredictiveScalingMetricDimensionName,
      Value: PredictiveScalingMetricDimensionValue,
    }).annotate({ identifier: "PredictiveScalingMetricDimension" }),
  );

export type PredictiveScalingMetricDimension =
  typeof PredictiveScalingMetricDimension.Type;

export const ScalingActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActivityId: ResourceId,
    ServiceNamespace: ServiceNamespace,
    ResourceId: ResourceIdMaxLen1600,
    ScalableDimension: ScalableDimension,
    Description: XmlString,
    Cause: XmlString,
    StartTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StatusCode: ScalingActivityStatusCode,
    StatusMessage: Schema.optionalKey(XmlString),
    Details: Schema.optionalKey(XmlString),
    NotScaledReasons: Schema.optionalKey(Schema.Array(NotScaledReason)),
  }).annotate({ identifier: "ScalingActivity" }),
);

export type ScalingActivity = typeof ScalingActivity.Type;

export const DescribeScheduledActionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ScheduledActions: Schema.optionalKey(Schema.Array(ScheduledAction)),
      NextToken: Schema.optionalKey(XmlString),
    }),
  );

export type DescribeScheduledActionsResponse =
  typeof DescribeScheduledActionsResponse.Type;

export const DescribeScalableTargetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ScalableTargets: Schema.optionalKey(Schema.Array(ScalableTarget)),
      NextToken: Schema.optionalKey(XmlString),
    }),
);

export type DescribeScalableTargetsResponse =
  typeof DescribeScalableTargetsResponse.Type;

export const PutScalingPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyARN: ResourceIdMaxLen1600,
    Alarms: Schema.optionalKey(Schema.Array(Alarm)),
  }),
);

export type PutScalingPolicyResponse = typeof PutScalingPolicyResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(TagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const RegisterScalableTargetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ServiceNamespace: ServiceNamespace,
      ResourceId: ResourceIdMaxLen1600,
      ScalableDimension: ScalableDimension,
      MinCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      MaxCapacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      RoleARN: Schema.optionalKey(ResourceIdMaxLen1600),
      SuspendedState: Schema.optionalKey(SuspendedState),
      Tags: Schema.optionalKey(TagMap),
    }),
);

export type RegisterScalableTargetRequest =
  typeof RegisterScalableTargetRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: AmazonResourceName,
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TargetTrackingMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Dimensions: Schema.optionalKey(Schema.Array(TargetTrackingMetricDimension)),
    MetricName: Schema.optionalKey(TargetTrackingMetricName),
    Namespace: Schema.optionalKey(TargetTrackingMetricNamespace),
  }).annotate({ identifier: "TargetTrackingMetric" }),
);

export type TargetTrackingMetric = typeof TargetTrackingMetric.Type;

export const PredictiveScalingMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Dimensions: Schema.optionalKey(
      Schema.Array(PredictiveScalingMetricDimension),
    ),
    MetricName: Schema.optionalKey(PredictiveScalingMetricName),
    Namespace: Schema.optionalKey(PredictiveScalingMetricNamespace),
  }).annotate({ identifier: "PredictiveScalingMetric" }),
);

export type PredictiveScalingMetric = typeof PredictiveScalingMetric.Type;

export const DescribeScalingActivitiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ScalingActivities: Schema.optionalKey(Schema.Array(ScalingActivity)),
      NextToken: Schema.optionalKey(XmlString),
    }),
  );

export type DescribeScalingActivitiesResponse =
  typeof DescribeScalingActivitiesResponse.Type;

export const TargetTrackingMetricStat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Metric: TargetTrackingMetric,
    Stat: XmlString,
    Unit: Schema.optionalKey(TargetTrackingMetricUnit),
  }).annotate({ identifier: "TargetTrackingMetricStat" }),
);

export type TargetTrackingMetricStat = typeof TargetTrackingMetricStat.Type;

export const PredictiveScalingMetricStat = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Metric: PredictiveScalingMetric,
      Stat: XmlString,
      Unit: Schema.optionalKey(PredictiveScalingMetricUnit),
    }).annotate({ identifier: "PredictiveScalingMetricStat" }),
);

export type PredictiveScalingMetricStat =
  typeof PredictiveScalingMetricStat.Type;

export const TargetTrackingMetricDataQuery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Expression: Schema.optionalKey(Expression),
      Id: Id,
      Label: Schema.optionalKey(XmlString),
      MetricStat: Schema.optionalKey(TargetTrackingMetricStat),
      ReturnData: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "TargetTrackingMetricDataQuery" }),
);

export type TargetTrackingMetricDataQuery =
  typeof TargetTrackingMetricDataQuery.Type;

export const PredictiveScalingMetricDataQuery =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Id,
      Expression: Schema.optionalKey(Expression),
      MetricStat: Schema.optionalKey(PredictiveScalingMetricStat),
      Label: Schema.optionalKey(XmlString),
      ReturnData: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "PredictiveScalingMetricDataQuery" }),
  );

export type PredictiveScalingMetricDataQuery =
  typeof PredictiveScalingMetricDataQuery.Type;

export const CustomizedMetricSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MetricName: Schema.optionalKey(Schema.String),
      Namespace: Schema.optionalKey(Schema.String),
      Dimensions: Schema.optionalKey(Schema.Array(MetricDimension)),
      Statistic: Schema.optionalKey(MetricStatistic),
      Unit: Schema.optionalKey(Schema.String),
      Metrics: Schema.optionalKey(Schema.Array(TargetTrackingMetricDataQuery)),
    }).annotate({ identifier: "CustomizedMetricSpecification" }),
);

export type CustomizedMetricSpecification =
  typeof CustomizedMetricSpecification.Type;

export const PredictiveScalingCustomizedMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MetricDataQueries: Schema.Array(PredictiveScalingMetricDataQuery),
    }).annotate({
      identifier: "PredictiveScalingCustomizedMetricSpecification",
    }),
  );

export type PredictiveScalingCustomizedMetricSpecification =
  typeof PredictiveScalingCustomizedMetricSpecification.Type;

export const TargetTrackingScalingPolicyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TargetValue: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      PredefinedMetricSpecification: Schema.optionalKey(
        PredefinedMetricSpecification,
      ),
      CustomizedMetricSpecification: Schema.optionalKey(
        CustomizedMetricSpecification,
      ),
      ScaleOutCooldown: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ScaleInCooldown: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      DisableScaleIn: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "TargetTrackingScalingPolicyConfiguration" }),
  );

export type TargetTrackingScalingPolicyConfiguration =
  typeof TargetTrackingScalingPolicyConfiguration.Type;

export const PredictiveScalingMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TargetValue: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      PredefinedMetricPairSpecification: Schema.optionalKey(
        PredictiveScalingPredefinedMetricPairSpecification,
      ),
      PredefinedScalingMetricSpecification: Schema.optionalKey(
        PredictiveScalingPredefinedScalingMetricSpecification,
      ),
      PredefinedLoadMetricSpecification: Schema.optionalKey(
        PredictiveScalingPredefinedLoadMetricSpecification,
      ),
      CustomizedScalingMetricSpecification: Schema.optionalKey(
        PredictiveScalingCustomizedMetricSpecification,
      ),
      CustomizedLoadMetricSpecification: Schema.optionalKey(
        PredictiveScalingCustomizedMetricSpecification,
      ),
      CustomizedCapacityMetricSpecification: Schema.optionalKey(
        PredictiveScalingCustomizedMetricSpecification,
      ),
    }).annotate({ identifier: "PredictiveScalingMetricSpecification" }),
  );

export type PredictiveScalingMetricSpecification =
  typeof PredictiveScalingMetricSpecification.Type;

export const LoadForecast = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Timestamps: Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Values: Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MetricSpecification: PredictiveScalingMetricSpecification,
  }).annotate({ identifier: "LoadForecast" }),
);

export type LoadForecast = typeof LoadForecast.Type;

export const PredictiveScalingPolicyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MetricSpecifications: Schema.Array(PredictiveScalingMetricSpecification),
      Mode: Schema.optionalKey(PredictiveScalingMode),
      SchedulingBufferTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
      MaxCapacityBreachBehavior: Schema.optionalKey(
        PredictiveScalingMaxCapacityBreachBehavior,
      ),
      MaxCapacityBuffer: Schema.optionalKey(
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
    }).annotate({ identifier: "PredictiveScalingPolicyConfiguration" }),
  );

export type PredictiveScalingPolicyConfiguration =
  typeof PredictiveScalingPolicyConfiguration.Type;

export const GetPredictiveScalingForecastResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LoadForecast: Schema.optionalKey(Schema.Array(LoadForecast)),
      CapacityForecast: Schema.optionalKey(CapacityForecast),
      UpdateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type GetPredictiveScalingForecastResponse =
  typeof GetPredictiveScalingForecastResponse.Type;

export const PutScalingPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyName: PolicyName,
    ServiceNamespace: ServiceNamespace,
    ResourceId: ResourceIdMaxLen1600,
    ScalableDimension: ScalableDimension,
    PolicyType: Schema.optionalKey(PolicyType),
    StepScalingPolicyConfiguration: Schema.optionalKey(
      StepScalingPolicyConfiguration,
    ),
    TargetTrackingScalingPolicyConfiguration: Schema.optionalKey(
      TargetTrackingScalingPolicyConfiguration,
    ),
    PredictiveScalingPolicyConfiguration: Schema.optionalKey(
      PredictiveScalingPolicyConfiguration,
    ),
  }),
);

export type PutScalingPolicyRequest = typeof PutScalingPolicyRequest.Type;

export const ScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyARN: ResourceIdMaxLen1600,
    PolicyName: PolicyName,
    ServiceNamespace: ServiceNamespace,
    ResourceId: ResourceIdMaxLen1600,
    ScalableDimension: ScalableDimension,
    PolicyType: PolicyType,
    StepScalingPolicyConfiguration: Schema.optionalKey(
      StepScalingPolicyConfiguration,
    ),
    TargetTrackingScalingPolicyConfiguration: Schema.optionalKey(
      TargetTrackingScalingPolicyConfiguration,
    ),
    PredictiveScalingPolicyConfiguration: Schema.optionalKey(
      PredictiveScalingPolicyConfiguration,
    ),
    Alarms: Schema.optionalKey(Schema.Array(Alarm)),
    CreationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ScalingPolicy" }),
);

export type ScalingPolicy = typeof ScalingPolicy.Type;

export const DescribeScalingPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ScalingPolicies: Schema.optionalKey(Schema.Array(ScalingPolicy)),
      NextToken: Schema.optionalKey(XmlString),
    }),
);

export type DescribeScalingPoliciesResponse =
  typeof DescribeScalingPoliciesResponse.Type;
