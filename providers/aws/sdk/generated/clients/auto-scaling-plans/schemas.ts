// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isMaxCodePoints as Schema_isMaxCodePoints,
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
  Schema_isPattern(new globalThis.RegExp("^[ -\\.0-9;-{}~]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

export const CreateScalingPlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScalingPlanVersion: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
  }),
);

export type CreateScalingPlanResponse = typeof CreateScalingPlanResponse.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const ValidationException = LimitExceededException;

export type ValidationException = typeof ValidationException.Type;

export const ConcurrentUpdateException = LimitExceededException;

export type ConcurrentUpdateException = typeof ConcurrentUpdateException.Type;

export const InternalServiceException = LimitExceededException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const ObjectNotFoundException = LimitExceededException;

export type ObjectNotFoundException = typeof ObjectNotFoundException.Type;

export const InvalidNextTokenException = LimitExceededException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ScalingPlanName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ScalingPlanName" }),
  ),
);

export type ScalingPlanName = typeof ScalingPlanName.Type;

export const ServiceNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("autoscaling"),
    Schema_Literal("ecs"),
    Schema_Literal("ec2"),
    Schema_Literal("rds"),
    Schema_Literal("dynamodb"),
  ]).annotate({ identifier: "ServiceNamespace" }),
);

export type ServiceNamespace = typeof ServiceNamespace.Type;

export const XmlString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "XmlString" })),
);

export type XmlString = typeof XmlString.Type;

export const ScalableDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("autoscaling:autoScalingGroup:DesiredCapacity"),
    Schema_Literal("ecs:service:DesiredCount"),
    Schema_Literal("ec2:spot-fleet-request:TargetCapacity"),
    Schema_Literal("rds:cluster:ReadReplicaCount"),
    Schema_Literal("dynamodb:table:ReadCapacityUnits"),
    Schema_Literal("dynamodb:table:WriteCapacityUnits"),
    Schema_Literal("dynamodb:index:ReadCapacityUnits"),
    Schema_Literal("dynamodb:index:WriteCapacityUnits"),
  ]).annotate({ identifier: "ScalableDimension" }),
);

export type ScalableDimension = typeof ScalableDimension.Type;

export const ForecastDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CapacityForecast"),
    Schema_Literal("LoadForecast"),
    Schema_Literal("ScheduledActionMinCapacity"),
    Schema_Literal("ScheduledActionMaxCapacity"),
  ]).annotate({ identifier: "ForecastDataType" }),
);

export type ForecastDataType = typeof ForecastDataType.Type;

export const Datapoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Datapoint" }),
);

export type Datapoint = typeof Datapoint.Type;

export const ResourceIdMaxLen1600 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_2.annotate({ identifier: "ResourceIdMaxLen1600" }),
  ),
);

export type ResourceIdMaxLen1600 = typeof ResourceIdMaxLen1600.Type;

export const PredictiveScalingMaxCapacityBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("SetForecastCapacityToMaxCapacity"),
      Schema_Literal("SetMaxCapacityToForecastCapacity"),
      Schema_Literal("SetMaxCapacityAboveForecastCapacity"),
    ]).annotate({ identifier: "PredictiveScalingMaxCapacityBehavior" }),
  );

export type PredictiveScalingMaxCapacityBehavior =
  typeof PredictiveScalingMaxCapacityBehavior.Type;

export const PredictiveScalingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ForecastAndScale"),
    Schema_Literal("ForecastOnly"),
  ]).annotate({ identifier: "PredictiveScalingMode" }),
);

export type PredictiveScalingMode = typeof PredictiveScalingMode.Type;

export const ScalingPolicyUpdateBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("KeepExternalPolicies"),
      Schema_Literal("ReplaceExternalPolicies"),
    ]).annotate({ identifier: "ScalingPolicyUpdateBehavior" }),
);

export type ScalingPolicyUpdateBehavior =
  typeof ScalingPolicyUpdateBehavior.Type;

export const ScalingStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Inactive"),
    Schema_Literal("PartiallyActive"),
    Schema_Literal("Active"),
  ]).annotate({ identifier: "ScalingStatusCode" }),
);

export type ScalingStatusCode = typeof ScalingStatusCode.Type;

export const ScalingPlanStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Active"),
    Schema_Literal("ActiveWithProblems"),
    Schema_Literal("CreationInProgress"),
    Schema_Literal("CreationFailed"),
    Schema_Literal("DeletionInProgress"),
    Schema_Literal("DeletionFailed"),
    Schema_Literal("UpdateInProgress"),
    Schema_Literal("UpdateFailed"),
  ]).annotate({ identifier: "ScalingPlanStatusCode" }),
);

export type ScalingPlanStatusCode = typeof ScalingPlanStatusCode.Type;

export const XmlStringMaxLen128 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "XmlStringMaxLen128" }),
  ),
);

export type XmlStringMaxLen128 = typeof XmlStringMaxLen128.Type;

export const XmlStringMaxLen256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "XmlStringMaxLen256" }),
  ),
);

export type XmlStringMaxLen256 = typeof XmlStringMaxLen256.Type;

export const LoadMetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASGTotalCPUUtilization"),
    Schema_Literal("ASGTotalNetworkIn"),
    Schema_Literal("ASGTotalNetworkOut"),
    Schema_Literal("ALBTargetGroupRequestCount"),
  ]).annotate({ identifier: "LoadMetricType" }),
);

export type LoadMetricType = typeof LoadMetricType.Type;

export const ResourceLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1023).annotate({ identifier: "ResourceLabel" }),
  ),
);

export type ResourceLabel = typeof ResourceLabel.Type;

export const MetricDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "MetricDimension" }),
);

export type MetricDimension = typeof MetricDimension.Type;

export const MetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Average"),
    Schema_Literal("Minimum"),
    Schema_Literal("Maximum"),
    Schema_Literal("SampleCount"),
    Schema_Literal("Sum"),
  ]).annotate({ identifier: "MetricStatistic" }),
);

export type MetricStatistic = typeof MetricStatistic.Type;

export const PolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "PolicyName" }),
  ),
);

export type PolicyName = typeof PolicyName.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("TargetTrackingScaling").annotate({
    identifier: "PolicyType",
  }),
);

export type PolicyType = typeof PolicyType.Type;

export const ScalingMetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASGAverageCPUUtilization"),
    Schema_Literal("ASGAverageNetworkIn"),
    Schema_Literal("ASGAverageNetworkOut"),
    Schema_Literal("DynamoDBReadCapacityUtilization"),
    Schema_Literal("DynamoDBWriteCapacityUtilization"),
    Schema_Literal("ECSServiceAverageCPUUtilization"),
    Schema_Literal("ECSServiceAverageMemoryUtilization"),
    Schema_Literal("ALBRequestCountPerTarget"),
    Schema_Literal("RDSReaderAverageCPUUtilization"),
    Schema_Literal("RDSReaderAverageDatabaseConnections"),
    Schema_Literal("EC2SpotFleetRequestAverageCPUUtilization"),
    Schema_Literal("EC2SpotFleetRequestAverageNetworkIn"),
    Schema_Literal("EC2SpotFleetRequestAverageNetworkOut"),
  ]).annotate({ identifier: "ScalingMetricType" }),
);

export type ScalingMetricType = typeof ScalingMetricType.Type;

export const DeleteScalingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScalingPlanName: ScalingPlanName,
    ScalingPlanVersion: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
  }),
);

export type DeleteScalingPlanRequest = typeof DeleteScalingPlanRequest.Type;

export const DescribeScalingPlanResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ScalingPlanName: ScalingPlanName,
      ScalingPlanVersion: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeScalingPlanResourcesRequest =
  typeof DescribeScalingPlanResourcesRequest.Type;

export const GetScalingPlanResourceForecastDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ScalingPlanName: ScalingPlanName,
      ScalingPlanVersion: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
      ServiceNamespace: ServiceNamespace,
      ResourceId: XmlString,
      ScalableDimension: ScalableDimension,
      ForecastDataType: ForecastDataType,
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetScalingPlanResourceForecastDataRequest =
  typeof GetScalingPlanResourceForecastDataRequest.Type;

export const GetScalingPlanResourceForecastDataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Datapoints: Schema_Array(Datapoint),
    }),
  );

export type GetScalingPlanResourceForecastDataResponse =
  typeof GetScalingPlanResourceForecastDataResponse.Type;

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(XmlStringMaxLen128),
    Values: Schema_optionalKey(Schema_Array(XmlStringMaxLen256)),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = typeof TagFilter.Type;

export const PredefinedLoadMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredefinedLoadMetricType: LoadMetricType,
      ResourceLabel: Schema_optionalKey(ResourceLabel),
    }).annotate({ identifier: "PredefinedLoadMetricSpecification" }),
  );

export type PredefinedLoadMetricSpecification =
  typeof PredefinedLoadMetricSpecification.Type;

export const CustomizedLoadMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MetricName: Schema_String,
      Namespace: Schema_String,
      Dimensions: Schema_optionalKey(Schema_Array(MetricDimension)),
      Statistic: MetricStatistic,
      Unit: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CustomizedLoadMetricSpecification" }),
  );

export type CustomizedLoadMetricSpecification =
  typeof CustomizedLoadMetricSpecification.Type;

export const CustomizedScalingMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MetricName: Schema_String,
      Namespace: Schema_String,
      Dimensions: Schema_optionalKey(Schema_Array(MetricDimension)),
      Statistic: MetricStatistic,
      Unit: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CustomizedScalingMetricSpecification" }),
  );

export type CustomizedScalingMetricSpecification =
  typeof CustomizedScalingMetricSpecification.Type;

export const PredefinedScalingMetricSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredefinedScalingMetricType: ScalingMetricType,
      ResourceLabel: Schema_optionalKey(ResourceLabel),
    }).annotate({ identifier: "PredefinedScalingMetricSpecification" }),
  );

export type PredefinedScalingMetricSpecification =
  typeof PredefinedScalingMetricSpecification.Type;

export const ApplicationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudFormationStackARN: Schema_optionalKey(XmlString),
    TagFilters: Schema_optionalKey(Schema_Array(TagFilter)),
  }).annotate({ identifier: "ApplicationSource" }),
);

export type ApplicationSource = typeof ApplicationSource.Type;

export const TargetTrackingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PredefinedScalingMetricSpecification: Schema_optionalKey(
        PredefinedScalingMetricSpecification,
      ),
      CustomizedScalingMetricSpecification: Schema_optionalKey(
        CustomizedScalingMetricSpecification,
      ),
      TargetValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      DisableScaleIn: Schema_optionalKey(Schema_Boolean),
      ScaleOutCooldown: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      ScaleInCooldown: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      EstimatedInstanceWarmup: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "TargetTrackingConfiguration" }),
);

export type TargetTrackingConfiguration =
  typeof TargetTrackingConfiguration.Type;

export const DescribeScalingPlansRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScalingPlanNames: Schema_optionalKey(Schema_Array(ScalingPlanName)),
      ScalingPlanVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      ApplicationSources: Schema_optionalKey(Schema_Array(ApplicationSource)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeScalingPlansRequest =
  typeof DescribeScalingPlansRequest.Type;

export const ScalingInstruction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceNamespace: ServiceNamespace,
    ResourceId: ResourceIdMaxLen1600,
    ScalableDimension: ScalableDimension,
    MinCapacity: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    MaxCapacity: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    TargetTrackingConfigurations: Schema_Array(TargetTrackingConfiguration),
    PredefinedLoadMetricSpecification: Schema_optionalKey(
      PredefinedLoadMetricSpecification,
    ),
    CustomizedLoadMetricSpecification: Schema_optionalKey(
      CustomizedLoadMetricSpecification,
    ),
    ScheduledActionBufferTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PredictiveScalingMaxCapacityBehavior: Schema_optionalKey(
      PredictiveScalingMaxCapacityBehavior,
    ),
    PredictiveScalingMaxCapacityBuffer: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    PredictiveScalingMode: Schema_optionalKey(PredictiveScalingMode),
    ScalingPolicyUpdateBehavior: Schema_optionalKey(
      ScalingPolicyUpdateBehavior,
    ),
    DisableDynamicScaling: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ScalingInstruction" }),
);

export type ScalingInstruction = typeof ScalingInstruction.Type;

export const ScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyName: PolicyName,
    PolicyType: PolicyType,
    TargetTrackingConfiguration: Schema_optionalKey(
      TargetTrackingConfiguration,
    ),
  }).annotate({ identifier: "ScalingPolicy" }),
);

export type ScalingPolicy = typeof ScalingPolicy.Type;

export const CreateScalingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScalingPlanName: ScalingPlanName,
    ApplicationSource: ApplicationSource,
    ScalingInstructions: Schema_Array(ScalingInstruction),
  }),
);

export type CreateScalingPlanRequest = typeof CreateScalingPlanRequest.Type;

export const UpdateScalingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScalingPlanName: ScalingPlanName,
    ScalingPlanVersion: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
    ApplicationSource: Schema_optionalKey(ApplicationSource),
    ScalingInstructions: Schema_optionalKey(Schema_Array(ScalingInstruction)),
  }),
);

export type UpdateScalingPlanRequest = typeof UpdateScalingPlanRequest.Type;

export const ScalingPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScalingPlanName: ScalingPlanName,
    ScalingPlanVersion: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
    ApplicationSource: ApplicationSource,
    ScalingInstructions: Schema_Array(ScalingInstruction),
    StatusCode: ScalingPlanStatusCode,
    StatusMessage: Schema_optionalKey(XmlString),
    StatusStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ScalingPlan" }),
);

export type ScalingPlan = typeof ScalingPlan.Type;

export const ScalingPlanResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScalingPlanName: ScalingPlanName,
    ScalingPlanVersion: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
    ServiceNamespace: ServiceNamespace,
    ResourceId: ResourceIdMaxLen1600,
    ScalableDimension: ScalableDimension,
    ScalingPolicies: Schema_optionalKey(Schema_Array(ScalingPolicy)),
    ScalingStatusCode: ScalingStatusCode,
    ScalingStatusMessage: Schema_optionalKey(XmlString),
  }).annotate({ identifier: "ScalingPlanResource" }),
);

export type ScalingPlanResource = typeof ScalingPlanResource.Type;

export const DescribeScalingPlansResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScalingPlans: Schema_optionalKey(Schema_Array(ScalingPlan)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeScalingPlansResponse =
  typeof DescribeScalingPlansResponse.Type;

export const DescribeScalingPlanResourcesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ScalingPlanResources: Schema_optionalKey(
        Schema_Array(ScalingPlanResource),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeScalingPlanResourcesResponse =
  typeof DescribeScalingPlanResourcesResponse.Type;
