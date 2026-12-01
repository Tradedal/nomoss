// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type ServiceNamespace =
  | "ecs"
  | "elasticmapreduce"
  | "ec2"
  | "appstream"
  | "dynamodb"
  | "rds"
  | "sagemaker"
  | "custom-resource"
  | "comprehend"
  | "lambda"
  | "cassandra"
  | "kafka"
  | "elasticache"
  | "neptune"
  | "workspaces";

export const ServiceNamespace = Schema.Literals([
  "ecs",
  "elasticmapreduce",
  "ec2",
  "appstream",
  "dynamodb",
  "rds",
  "sagemaker",
  "custom-resource",
  "comprehend",
  "lambda",
  "cassandra",
  "kafka",
  "elasticache",
  "neptune",
  "workspaces",
]).annotate({ identifier: "ServiceNamespace" });

export type ScalableDimension =
  | "ecs:service:DesiredCount"
  | "ec2:spot-fleet-request:TargetCapacity"
  | "elasticmapreduce:instancegroup:InstanceCount"
  | "appstream:fleet:DesiredCapacity"
  | "dynamodb:table:ReadCapacityUnits"
  | "dynamodb:table:WriteCapacityUnits"
  | "dynamodb:index:ReadCapacityUnits"
  | "dynamodb:index:WriteCapacityUnits"
  | "rds:cluster:ReadReplicaCount"
  | "sagemaker:variant:DesiredInstanceCount"
  | "custom-resource:ResourceType:Property"
  | "comprehend:document-classifier-endpoint:DesiredInferenceUnits"
  | "comprehend:entity-recognizer-endpoint:DesiredInferenceUnits"
  | "lambda:function:ProvisionedConcurrency"
  | "cassandra:table:ReadCapacityUnits"
  | "cassandra:table:WriteCapacityUnits"
  | "kafka:broker-storage:VolumeSize"
  | "elasticache:cache-cluster:Nodes"
  | "elasticache:replication-group:NodeGroups"
  | "elasticache:replication-group:Replicas"
  | "neptune:cluster:ReadReplicaCount"
  | "sagemaker:variant:DesiredProvisionedConcurrency"
  | "sagemaker:inference-component:DesiredCopyCount"
  | "workspaces:workspacespool:DesiredUserSessions";

export const ScalableDimension = Schema.Literals([
  "ecs:service:DesiredCount",
  "ec2:spot-fleet-request:TargetCapacity",
  "elasticmapreduce:instancegroup:InstanceCount",
  "appstream:fleet:DesiredCapacity",
  "dynamodb:table:ReadCapacityUnits",
  "dynamodb:table:WriteCapacityUnits",
  "dynamodb:index:ReadCapacityUnits",
  "dynamodb:index:WriteCapacityUnits",
  "rds:cluster:ReadReplicaCount",
  "sagemaker:variant:DesiredInstanceCount",
  "custom-resource:ResourceType:Property",
  "comprehend:document-classifier-endpoint:DesiredInferenceUnits",
  "comprehend:entity-recognizer-endpoint:DesiredInferenceUnits",
  "lambda:function:ProvisionedConcurrency",
  "cassandra:table:ReadCapacityUnits",
  "cassandra:table:WriteCapacityUnits",
  "kafka:broker-storage:VolumeSize",
  "elasticache:cache-cluster:Nodes",
  "elasticache:replication-group:NodeGroups",
  "elasticache:replication-group:Replicas",
  "neptune:cluster:ReadReplicaCount",
  "sagemaker:variant:DesiredProvisionedConcurrency",
  "sagemaker:inference-component:DesiredCopyCount",
  "workspaces:workspacespool:DesiredUserSessions",
]).annotate({ identifier: "ScalableDimension" });

export type SuspendedState = {
  readonly DynamicScalingInSuspended?: boolean;
  readonly DynamicScalingOutSuspended?: boolean;
  readonly ScheduledScalingSuspended?: boolean;
};

export const SuspendedState = Schema.Struct({
  DynamicScalingInSuspended: Schema.optionalKey(Schema.Boolean),
  DynamicScalingOutSuspended: Schema.optionalKey(Schema.Boolean),
  ScheduledScalingSuspended: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SuspendedState" });

export type ScalableTarget = {
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
  readonly MinCapacity: number;
  readonly MaxCapacity: number;
  readonly PredictedCapacity?: number;
  readonly RoleARN: string;
  readonly CreationTime: number;
  readonly SuspendedState?: SuspendedState;
  readonly ScalableTargetARN?: string;
};

export const ScalableTarget = Schema.Struct({
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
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
  RoleARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  SuspendedState: Schema.optionalKey(SuspendedState),
  ScalableTargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
}).annotate({ identifier: "ScalableTarget" });

export type ScalingActivityStatusCode =
  | "Pending"
  | "InProgress"
  | "Successful"
  | "Overridden"
  | "Unfulfilled"
  | "Failed";

export const ScalingActivityStatusCode = Schema.Literals([
  "Pending",
  "InProgress",
  "Successful",
  "Overridden",
  "Unfulfilled",
  "Failed",
]).annotate({ identifier: "ScalingActivityStatusCode" });

export type NotScaledReason = {
  readonly Code: string;
  readonly MaxCapacity?: number;
  readonly MinCapacity?: number;
  readonly CurrentCapacity?: number;
};

export const NotScaledReason = Schema.Struct({
  Code: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
    }),
  ),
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
}).annotate({ identifier: "NotScaledReason" });

export type ScalingActivity = {
  readonly ActivityId: string;
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
  readonly Description: string;
  readonly Cause: string;
  readonly StartTime: number;
  readonly EndTime?: number;
  readonly StatusCode: ScalingActivityStatusCode;
  readonly StatusMessage?: string;
  readonly Details?: string;
  readonly NotScaledReasons?: globalThis.ReadonlyArray<NotScaledReason>;
};

export const ScalingActivity = Schema.Struct({
  ActivityId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
    }),
  ),
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScalableDimension: ScalableDimension,
  Description: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
    }),
  ),
  Cause: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
    }),
  ),
  StartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StatusCode: ScalingActivityStatusCode,
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  Details: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  NotScaledReasons: Schema.optionalKey(Schema.Array(NotScaledReason)),
}).annotate({ identifier: "ScalingActivity" });

export type PolicyType =
  | "StepScaling"
  | "TargetTrackingScaling"
  | "PredictiveScaling";

export const PolicyType = Schema.Literals([
  "StepScaling",
  "TargetTrackingScaling",
  "PredictiveScaling",
]).annotate({ identifier: "PolicyType" });

export type AdjustmentType =
  | "ChangeInCapacity"
  | "PercentChangeInCapacity"
  | "ExactCapacity";

export const AdjustmentType = Schema.Literals([
  "ChangeInCapacity",
  "PercentChangeInCapacity",
  "ExactCapacity",
]).annotate({ identifier: "AdjustmentType" });

export type StepAdjustment = {
  readonly MetricIntervalLowerBound?: number;
  readonly MetricIntervalUpperBound?: number;
  readonly ScalingAdjustment: number;
};

export const StepAdjustment = Schema.Struct({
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
}).annotate({ identifier: "StepAdjustment" });

export type MetricAggregationType = "Average" | "Minimum" | "Maximum";

export const MetricAggregationType = Schema.Literals([
  "Average",
  "Minimum",
  "Maximum",
]).annotate({ identifier: "MetricAggregationType" });

export type StepScalingPolicyConfiguration = {
  readonly AdjustmentType?: AdjustmentType;
  readonly StepAdjustments?: globalThis.ReadonlyArray<StepAdjustment>;
  readonly MinAdjustmentMagnitude?: number;
  readonly Cooldown?: number;
  readonly MetricAggregationType?: MetricAggregationType;
};

export const StepScalingPolicyConfiguration = Schema.Struct({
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
}).annotate({ identifier: "StepScalingPolicyConfiguration" });

export type MetricType =
  | "DynamoDBReadCapacityUtilization"
  | "DynamoDBWriteCapacityUtilization"
  | "ALBRequestCountPerTarget"
  | "RDSReaderAverageCPUUtilization"
  | "RDSReaderAverageDatabaseConnections"
  | "EC2SpotFleetRequestAverageCPUUtilization"
  | "EC2SpotFleetRequestAverageNetworkIn"
  | "EC2SpotFleetRequestAverageNetworkOut"
  | "SageMakerVariantInvocationsPerInstance"
  | "ECSServiceAverageCPUUtilization"
  | "ECSServiceAverageMemoryUtilization"
  | "AppStreamAverageCapacityUtilization"
  | "ComprehendInferenceUtilization"
  | "LambdaProvisionedConcurrencyUtilization"
  | "CassandraReadCapacityUtilization"
  | "CassandraWriteCapacityUtilization"
  | "KafkaBrokerStorageUtilization"
  | "ElastiCacheEngineCPUUtilization"
  | "ElastiCacheDatabaseMemoryUsagePercentage"
  | "ElastiCachePrimaryEngineCPUUtilization"
  | "ElastiCacheReplicaEngineCPUUtilization"
  | "ElastiCacheDatabaseMemoryUsageCountedForEvictPercentage"
  | "NeptuneReaderAverageCPUUtilization"
  | "SageMakerVariantProvisionedConcurrencyUtilization"
  | "ElastiCacheDatabaseCapacityUsageCountedForEvictPercentage"
  | "SageMakerInferenceComponentInvocationsPerCopy"
  | "WorkSpacesAverageUserSessionsCapacityUtilization"
  | "SageMakerInferenceComponentConcurrentRequestsPerCopyHighResolution"
  | "SageMakerVariantConcurrentRequestsPerModelHighResolution"
  | "ECSServiceAverageCPUUtilizationHighResolution"
  | "ECSServiceAverageMemoryUtilizationHighResolution";

export const MetricType = Schema.Literals([
  "DynamoDBReadCapacityUtilization",
  "DynamoDBWriteCapacityUtilization",
  "ALBRequestCountPerTarget",
  "RDSReaderAverageCPUUtilization",
  "RDSReaderAverageDatabaseConnections",
  "EC2SpotFleetRequestAverageCPUUtilization",
  "EC2SpotFleetRequestAverageNetworkIn",
  "EC2SpotFleetRequestAverageNetworkOut",
  "SageMakerVariantInvocationsPerInstance",
  "ECSServiceAverageCPUUtilization",
  "ECSServiceAverageMemoryUtilization",
  "AppStreamAverageCapacityUtilization",
  "ComprehendInferenceUtilization",
  "LambdaProvisionedConcurrencyUtilization",
  "CassandraReadCapacityUtilization",
  "CassandraWriteCapacityUtilization",
  "KafkaBrokerStorageUtilization",
  "ElastiCacheEngineCPUUtilization",
  "ElastiCacheDatabaseMemoryUsagePercentage",
  "ElastiCachePrimaryEngineCPUUtilization",
  "ElastiCacheReplicaEngineCPUUtilization",
  "ElastiCacheDatabaseMemoryUsageCountedForEvictPercentage",
  "NeptuneReaderAverageCPUUtilization",
  "SageMakerVariantProvisionedConcurrencyUtilization",
  "ElastiCacheDatabaseCapacityUsageCountedForEvictPercentage",
  "SageMakerInferenceComponentInvocationsPerCopy",
  "WorkSpacesAverageUserSessionsCapacityUtilization",
  "SageMakerInferenceComponentConcurrentRequestsPerCopyHighResolution",
  "SageMakerVariantConcurrentRequestsPerModelHighResolution",
  "ECSServiceAverageCPUUtilizationHighResolution",
  "ECSServiceAverageMemoryUtilizationHighResolution",
]).annotate({ identifier: "MetricType" });

export type PredefinedMetricSpecification = {
  readonly PredefinedMetricType: MetricType;
  readonly ResourceLabel?: string;
};

export const PredefinedMetricSpecification = Schema.Struct({
  PredefinedMetricType: MetricType,
  ResourceLabel: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1023).annotate({
        expected: "a string with at most 1023 code points",
      }),
    ),
  ),
}).annotate({ identifier: "PredefinedMetricSpecification" });

export type MetricDimension = { readonly Name: string; readonly Value: string };

export const MetricDimension = Schema.Struct({
  Name: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "MetricDimension" });

export type MetricStatistic =
  | "Average"
  | "Minimum"
  | "Maximum"
  | "SampleCount"
  | "Sum";

export const MetricStatistic = Schema.Literals([
  "Average",
  "Minimum",
  "Maximum",
  "SampleCount",
  "Sum",
]).annotate({ identifier: "MetricStatistic" });

export type TargetTrackingMetricDimension = {
  readonly Name: string;
  readonly Value: string;
};

export const TargetTrackingMetricDimension = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
}).annotate({ identifier: "TargetTrackingMetricDimension" });

export type TargetTrackingMetric = {
  readonly Dimensions?: globalThis.ReadonlyArray<TargetTrackingMetricDimension>;
  readonly MetricName?: string;
  readonly Namespace?: string;
};

export const TargetTrackingMetric = Schema.Struct({
  Dimensions: Schema.optionalKey(Schema.Array(TargetTrackingMetricDimension)),
  MetricName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "TargetTrackingMetric" });

export type TargetTrackingMetricStat = {
  readonly Metric: TargetTrackingMetric;
  readonly Stat: string;
  readonly Unit?: string;
};

export const TargetTrackingMetricStat = Schema.Struct({
  Metric: TargetTrackingMetric,
  Stat: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
    }),
  ),
  Unit: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "TargetTrackingMetricStat" });

export type TargetTrackingMetricDataQuery = {
  readonly Expression?: string;
  readonly Id: string;
  readonly Label?: string;
  readonly MetricStat?: TargetTrackingMetricStat;
  readonly ReturnData?: boolean;
};

export const TargetTrackingMetricDataQuery = Schema.Struct({
  Expression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Label: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  MetricStat: Schema.optionalKey(TargetTrackingMetricStat),
  ReturnData: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TargetTrackingMetricDataQuery" });

export type CustomizedMetricSpecification = {
  readonly MetricName?: string;
  readonly Namespace?: string;
  readonly Dimensions?: globalThis.ReadonlyArray<MetricDimension>;
  readonly Statistic?: MetricStatistic;
  readonly Unit?: string;
  readonly Metrics?: globalThis.ReadonlyArray<TargetTrackingMetricDataQuery>;
};

export const CustomizedMetricSpecification = Schema.Struct({
  MetricName: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(Schema.Array(MetricDimension)),
  Statistic: Schema.optionalKey(MetricStatistic),
  Unit: Schema.optionalKey(Schema.String),
  Metrics: Schema.optionalKey(Schema.Array(TargetTrackingMetricDataQuery)),
}).annotate({ identifier: "CustomizedMetricSpecification" });

export type TargetTrackingScalingPolicyConfiguration = {
  readonly TargetValue: number;
  readonly PredefinedMetricSpecification?: PredefinedMetricSpecification;
  readonly CustomizedMetricSpecification?: CustomizedMetricSpecification;
  readonly ScaleOutCooldown?: number;
  readonly ScaleInCooldown?: number;
  readonly DisableScaleIn?: boolean;
};

export const TargetTrackingScalingPolicyConfiguration = Schema.Struct({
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
}).annotate({ identifier: "TargetTrackingScalingPolicyConfiguration" });

export type PredictiveScalingPredefinedMetricPairSpecification = {
  readonly PredefinedMetricType: string;
  readonly ResourceLabel?: string;
};

export const PredictiveScalingPredefinedMetricPairSpecification = Schema.Struct(
  {
    PredefinedMetricType: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    ResourceLabel: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      ),
    ),
  },
).annotate({
  identifier: "PredictiveScalingPredefinedMetricPairSpecification",
});

export type PredictiveScalingPredefinedScalingMetricSpecification = {
  readonly PredefinedMetricType: string;
  readonly ResourceLabel?: string;
};

export const PredictiveScalingPredefinedScalingMetricSpecification =
  Schema.Struct({
    PredefinedMetricType: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    ResourceLabel: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      ),
    ),
  }).annotate({
    identifier: "PredictiveScalingPredefinedScalingMetricSpecification",
  });

export type PredictiveScalingPredefinedLoadMetricSpecification = {
  readonly PredefinedMetricType: string;
  readonly ResourceLabel?: string;
};

export const PredictiveScalingPredefinedLoadMetricSpecification = Schema.Struct(
  {
    PredefinedMetricType: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    ResourceLabel: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      ),
    ),
  },
).annotate({
  identifier: "PredictiveScalingPredefinedLoadMetricSpecification",
});

export type PredictiveScalingMetricDimension = {
  readonly Name: string;
  readonly Value: string;
};

export const PredictiveScalingMetricDimension = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
}).annotate({ identifier: "PredictiveScalingMetricDimension" });

export type PredictiveScalingMetric = {
  readonly Dimensions?: globalThis.ReadonlyArray<PredictiveScalingMetricDimension>;
  readonly MetricName?: string;
  readonly Namespace?: string;
};

export const PredictiveScalingMetric = Schema.Struct({
  Dimensions: Schema.optionalKey(
    Schema.Array(PredictiveScalingMetricDimension),
  ),
  MetricName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "PredictiveScalingMetric" });

export type PredictiveScalingMetricStat = {
  readonly Metric: PredictiveScalingMetric;
  readonly Stat: string;
  readonly Unit?: string;
};

export const PredictiveScalingMetricStat = Schema.Struct({
  Metric: PredictiveScalingMetric,
  Stat: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
    }),
  ),
  Unit: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1023).annotate({
          expected: "a string with at most 1023 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "PredictiveScalingMetricStat" });

export type PredictiveScalingMetricDataQuery = {
  readonly Id: string;
  readonly Expression?: string;
  readonly MetricStat?: PredictiveScalingMetricStat;
  readonly Label?: string;
  readonly ReturnData?: boolean;
};

export const PredictiveScalingMetricDataQuery = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Expression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  MetricStat: Schema.optionalKey(PredictiveScalingMetricStat),
  Label: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  ReturnData: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "PredictiveScalingMetricDataQuery" });

export type PredictiveScalingCustomizedMetricSpecification = {
  readonly MetricDataQueries: globalThis.ReadonlyArray<PredictiveScalingMetricDataQuery>;
};

export const PredictiveScalingCustomizedMetricSpecification = Schema.Struct({
  MetricDataQueries: Schema.Array(PredictiveScalingMetricDataQuery),
}).annotate({ identifier: "PredictiveScalingCustomizedMetricSpecification" });

export type PredictiveScalingMetricSpecification = {
  readonly TargetValue: number;
  readonly PredefinedMetricPairSpecification?: PredictiveScalingPredefinedMetricPairSpecification;
  readonly PredefinedScalingMetricSpecification?: PredictiveScalingPredefinedScalingMetricSpecification;
  readonly PredefinedLoadMetricSpecification?: PredictiveScalingPredefinedLoadMetricSpecification;
  readonly CustomizedScalingMetricSpecification?: PredictiveScalingCustomizedMetricSpecification;
  readonly CustomizedLoadMetricSpecification?: PredictiveScalingCustomizedMetricSpecification;
  readonly CustomizedCapacityMetricSpecification?: PredictiveScalingCustomizedMetricSpecification;
};

export const PredictiveScalingMetricSpecification = Schema.Struct({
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
}).annotate({ identifier: "PredictiveScalingMetricSpecification" });

export type PredictiveScalingMode = "ForecastOnly" | "ForecastAndScale";

export const PredictiveScalingMode = Schema.Literals([
  "ForecastOnly",
  "ForecastAndScale",
]).annotate({ identifier: "PredictiveScalingMode" });

export type PredictiveScalingMaxCapacityBreachBehavior =
  | "HonorMaxCapacity"
  | "IncreaseMaxCapacity";

export const PredictiveScalingMaxCapacityBreachBehavior = Schema.Literals([
  "HonorMaxCapacity",
  "IncreaseMaxCapacity",
]).annotate({ identifier: "PredictiveScalingMaxCapacityBreachBehavior" });

export type PredictiveScalingPolicyConfiguration = {
  readonly MetricSpecifications: globalThis.ReadonlyArray<PredictiveScalingMetricSpecification>;
  readonly Mode?: PredictiveScalingMode;
  readonly SchedulingBufferTime?: number;
  readonly MaxCapacityBreachBehavior?: PredictiveScalingMaxCapacityBreachBehavior;
  readonly MaxCapacityBuffer?: number;
};

export const PredictiveScalingPolicyConfiguration = Schema.Struct({
  MetricSpecifications: Schema.Array(PredictiveScalingMetricSpecification),
  Mode: Schema.optionalKey(PredictiveScalingMode),
  SchedulingBufferTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
  ),
  MaxCapacityBreachBehavior: Schema.optionalKey(
    PredictiveScalingMaxCapacityBreachBehavior,
  ),
  MaxCapacityBuffer: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
}).annotate({ identifier: "PredictiveScalingPolicyConfiguration" });

export type Alarm = { readonly AlarmName: string; readonly AlarmARN: string };

export const Alarm = Schema.Struct({
  AlarmName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
    }),
  ),
  AlarmARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
    }),
  ),
}).annotate({ identifier: "Alarm" });

export type ScalingPolicy = {
  readonly PolicyARN: string;
  readonly PolicyName: string;
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
  readonly PolicyType: PolicyType;
  readonly StepScalingPolicyConfiguration?: StepScalingPolicyConfiguration;
  readonly TargetTrackingScalingPolicyConfiguration?: TargetTrackingScalingPolicyConfiguration;
  readonly PredictiveScalingPolicyConfiguration?: PredictiveScalingPolicyConfiguration;
  readonly Alarms?: globalThis.ReadonlyArray<Alarm>;
  readonly CreationTime: number;
};

export const ScalingPolicy = Schema.Struct({
  PolicyARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  PolicyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]+$",
      }),
    ),
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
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
}).annotate({ identifier: "ScalingPolicy" });

export type ScalableTargetAction = {
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
};

export const ScalableTargetAction = Schema.Struct({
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
}).annotate({ identifier: "ScalableTargetAction" });

export type ScheduledAction = {
  readonly ScheduledActionName: string;
  readonly ScheduledActionARN: string;
  readonly ServiceNamespace: ServiceNamespace;
  readonly Schedule: string;
  readonly Timezone?: string;
  readonly ResourceId: string;
  readonly ScalableDimension?: ScalableDimension;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly ScalableTargetAction?: ScalableTargetAction;
  readonly CreationTime: number;
};

export const ScheduledAction = Schema.Struct({
  ScheduledActionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(?!((^[ ]+.*)|(.*([\\u0000-\\u001f]|[\\u007f-\\u009f]|[:/|])+.*)|(.*[ ]+$))).+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?!((^[ ]+.*)|(.*([\\u0000-\\u001f]|[\\u007f-\\u009f]|[:/|])+.*)|(.*[ ]+$))).+$",
      }),
    ),
  ScheduledActionARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ServiceNamespace: ServiceNamespace,
  Schedule: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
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
}).annotate({ identifier: "ScheduledAction" });

export type LoadForecast = {
  readonly Timestamps: globalThis.ReadonlyArray<number>;
  readonly Values: globalThis.ReadonlyArray<number>;
  readonly MetricSpecification: PredictiveScalingMetricSpecification;
};

export const LoadForecast = Schema.Struct({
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
}).annotate({ identifier: "LoadForecast" });

export type CapacityForecast = {
  readonly Timestamps: globalThis.ReadonlyArray<number>;
  readonly Values: globalThis.ReadonlyArray<number>;
};

export const CapacityForecast = Schema.Struct({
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
}).annotate({ identifier: "CapacityForecast" });

export type TagMap = { readonly [x: string]: string };

export const TagMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "TagMap",
  }),
);

export type DeleteScalingPolicyRequest = {
  readonly PolicyName: string;
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
};

export const DeleteScalingPolicyRequest = Schema.Struct({
  PolicyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScalableDimension: ScalableDimension,
});

export type ObjectNotFoundException = { readonly Message?: string };

export const ObjectNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ValidationException = { readonly Message?: string };

export const ValidationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ConcurrentUpdateException = { readonly Message?: string };

export const ConcurrentUpdateException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InternalServiceException = { readonly Message?: string };

export const InternalServiceException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteScheduledActionRequest = {
  readonly ServiceNamespace: ServiceNamespace;
  readonly ScheduledActionName: string;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
};

export const DeleteScheduledActionRequest = Schema.Struct({
  ServiceNamespace: ServiceNamespace,
  ScheduledActionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScalableDimension: ScalableDimension,
});

export type DeregisterScalableTargetRequest = {
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
};

export const DeregisterScalableTargetRequest = Schema.Struct({
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScalableDimension: ScalableDimension,
});

export type DescribeScalableTargetsRequest = {
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceIds?: globalThis.ReadonlyArray<string>;
  readonly ScalableDimension?: ScalableDimension;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeScalableTargetsRequest = Schema.Struct({
  ServiceNamespace: ServiceNamespace,
  ResourceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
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
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type DescribeScalableTargetsResponse = {
  readonly ScalableTargets?: globalThis.ReadonlyArray<ScalableTarget>;
  readonly NextToken?: string;
};

export const DescribeScalableTargetsResponse = Schema.Struct({
  ScalableTargets: Schema.optionalKey(Schema.Array(ScalableTarget)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type InvalidNextTokenException = { readonly Message?: string };

export const InvalidNextTokenException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeScalingActivitiesRequest = {
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId?: string;
  readonly ScalableDimension?: ScalableDimension;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly IncludeNotScaledActivities?: boolean;
};

export const DescribeScalingActivitiesRequest = Schema.Struct({
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ScalableDimension: Schema.optionalKey(ScalableDimension),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
  IncludeNotScaledActivities: Schema.optionalKey(Schema.Boolean),
});

export type DescribeScalingActivitiesResponse = {
  readonly ScalingActivities?: globalThis.ReadonlyArray<ScalingActivity>;
  readonly NextToken?: string;
};

export const DescribeScalingActivitiesResponse = Schema.Struct({
  ScalingActivities: Schema.optionalKey(Schema.Array(ScalingActivity)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type DescribeScalingPoliciesRequest = {
  readonly PolicyNames?: globalThis.ReadonlyArray<string>;
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId?: string;
  readonly ScalableDimension?: ScalableDimension;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeScalingPoliciesRequest = Schema.Struct({
  PolicyNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ScalableDimension: Schema.optionalKey(ScalableDimension),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type DescribeScalingPoliciesResponse = {
  readonly ScalingPolicies?: globalThis.ReadonlyArray<ScalingPolicy>;
  readonly NextToken?: string;
};

export const DescribeScalingPoliciesResponse = Schema.Struct({
  ScalingPolicies: Schema.optionalKey(Schema.Array(ScalingPolicy)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type FailedResourceAccessException = { readonly Message?: string };

export const FailedResourceAccessException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeScheduledActionsRequest = {
  readonly ScheduledActionNames?: globalThis.ReadonlyArray<string>;
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId?: string;
  readonly ScalableDimension?: ScalableDimension;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeScheduledActionsRequest = Schema.Struct({
  ScheduledActionNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ScalableDimension: Schema.optionalKey(ScalableDimension),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type DescribeScheduledActionsResponse = {
  readonly ScheduledActions?: globalThis.ReadonlyArray<ScheduledAction>;
  readonly NextToken?: string;
};

export const DescribeScheduledActionsResponse = Schema.Struct({
  ScheduledActions: Schema.optionalKey(Schema.Array(ScheduledAction)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type GetPredictiveScalingForecastRequest = {
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
  readonly PolicyName: string;
  readonly StartTime: number;
  readonly EndTime: number;
};

export const GetPredictiveScalingForecastRequest = Schema.Struct({
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ScalableDimension: ScalableDimension,
  PolicyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]+$",
      }),
    ),
  StartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type GetPredictiveScalingForecastResponse = {
  readonly LoadForecast?: globalThis.ReadonlyArray<LoadForecast>;
  readonly CapacityForecast?: CapacityForecast;
  readonly UpdateTime?: number;
};

export const GetPredictiveScalingForecastResponse = Schema.Struct({
  LoadForecast: Schema.optionalKey(Schema.Array(LoadForecast)),
  CapacityForecast: Schema.optionalKey(CapacityForecast),
  UpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type ListTagsForResourceRequest = { readonly ResourceARN: string };

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type ListTagsForResourceResponse = { readonly Tags?: TagMap };

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(TagMap),
});

export type ResourceNotFoundException = {
  readonly Message?: string;
  readonly ResourceName?: string;
};

export const ResourceNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ResourceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1011).annotate({
          expected: "a string with at most 1011 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
});

export type PutScalingPolicyRequest = {
  readonly PolicyName: string;
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
  readonly PolicyType?: PolicyType;
  readonly StepScalingPolicyConfiguration?: StepScalingPolicyConfiguration;
  readonly TargetTrackingScalingPolicyConfiguration?: TargetTrackingScalingPolicyConfiguration;
  readonly PredictiveScalingPolicyConfiguration?: PredictiveScalingPolicyConfiguration;
};

export const PutScalingPolicyRequest = Schema.Struct({
  PolicyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -~]+$",
      }),
    ),
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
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
});

export type PutScalingPolicyResponse = {
  readonly PolicyARN: string;
  readonly Alarms?: globalThis.ReadonlyArray<Alarm>;
};

export const PutScalingPolicyResponse = Schema.Struct({
  PolicyARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  Alarms: Schema.optionalKey(Schema.Array(Alarm)),
});

export type LimitExceededException = { readonly Message?: string };

export const LimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PutScheduledActionRequest = {
  readonly ServiceNamespace: ServiceNamespace;
  readonly Schedule?: string;
  readonly Timezone?: string;
  readonly ScheduledActionName: string;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly ScalableTargetAction?: ScalableTargetAction;
};

export const PutScheduledActionRequest = Schema.Struct({
  ServiceNamespace: ServiceNamespace,
  Schedule: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  Timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ScheduledActionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(?!((^[ ]+.*)|(.*([\\u0000-\\u001f]|[\\u007f-\\u009f]|[:/|])+.*)|(.*[ ]+$))).+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?!((^[ ]+.*)|(.*([\\u0000-\\u001f]|[\\u007f-\\u009f]|[:/|])+.*)|(.*[ ]+$))).+$",
      }),
    ),
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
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
});

export type RegisterScalableTargetRequest = {
  readonly ServiceNamespace: ServiceNamespace;
  readonly ResourceId: string;
  readonly ScalableDimension: ScalableDimension;
  readonly MinCapacity?: number;
  readonly MaxCapacity?: number;
  readonly RoleARN?: string;
  readonly SuspendedState?: SuspendedState;
  readonly Tags?: TagMap;
};

export const RegisterScalableTargetRequest = Schema.Struct({
  ServiceNamespace: ServiceNamespace,
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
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
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  SuspendedState: Schema.optionalKey(SuspendedState),
  Tags: Schema.optionalKey(TagMap),
});

export type RegisterScalableTargetResponse = {
  readonly ScalableTargetARN?: string;
};

export const RegisterScalableTargetResponse = Schema.Struct({
  ScalableTargetARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      }),
    ),
  ),
});

export type TagResourceRequest = {
  readonly ResourceARN: string;
  readonly Tags: TagMap;
};

export const TagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
      }),
    ),
  Tags: TagMap,
});

export type TooManyTagsException = {
  readonly Message?: string;
  readonly ResourceName?: string;
};

export const TooManyTagsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ResourceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1011).annotate({
          expected: "a string with at most 1011 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
});

export type UntagResourceRequest = {
  readonly ResourceARN: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:.+:application-autoscaling:.+:[0-9]+:scalable-target\\/[a-zA-Z0-9-]+$",
      }),
    ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
});
