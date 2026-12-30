// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[a-zA-Z0-9-]*:iam::[0-9]{12}:role\\/.+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]{2}-[a-z-]+-\\d+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?:s3:\\/\\/)?[a-z0-9][a-z0-9-]{1,61}[a-z0-9](?:\\/[^/ ][^/]*)*\\/?$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:autoscaling:[a-z0-9-]+:\\d{12}:autoScalingGroup:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}:autoScalingGroupName\\/[\\S\\s]{1,255}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:cluster:[A-Za-z][0-9A-Za-z-:._]*$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:db:[A-Za-z][0-9A-Za-z-]*$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-:._]*$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:arc-region-switch::[0-9]{12}:plan\\/([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,30}[a-zA-Z0-9])?):([a-z0-9]{6})$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:ecs:[a-z0-9-]+:\\d{12}:cluster\\/[a-zA-Z0-9_-]{1,255}$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:ecs:[a-z0-9-]+:\\d{12}:service\\/[a-zA-Z0-9_-]+\\/[a-zA-Z0-9_-]{1,255}$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:eks:[a-z0-9-]+:\\d{12}:cluster\\/[a-zA-Z0-9][a-zA-Z0-9-_]{0,99}$",
    "u",
  ),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:cluster:[a-zA-Z0-9][a-zA-Z0-9-_]{0,99}$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:db:[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$",
    "u",
  ),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:lambda:[a-z0-9-]+:\\d{12}:event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    "u",
  ),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:rds:[a-z0-9-]+:\\d{12}:cluster:[A-Za-z][0-9A-Za-z-]*$",
    "u",
  ),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z][0-9A-Za-z-]*$", "u"),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,30}[a-zA-Z0-9])?$", "u"),
);

const AlarmType = Schema.Literals(["applicationHealth", "trigger"]).annotate({
  identifier: "AlarmType",
});

const AssociatedAlarm = Schema.Struct({
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  ResourceIdentifier: Schema.String,
  AlarmType: AlarmType,
}).annotate({ identifier: "AssociatedAlarm" });

const AssociatedAlarmMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  AssociatedAlarm,
).annotate({ identifier: "AssociatedAlarmMap" });

const RecoveryApproach = Schema.Literals([
  "activeActive",
  "activePassive",
]).annotate({ identifier: "RecoveryApproach" });

const ResourceInputItems = Schema.Array(
  Schema.String.check(resourcePattern_3),
).check(Schema.isMinLength(2), Schema.isMaxLength(2));

const S3ReportOutputConfiguration = Schema.Struct({
  BucketPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(512),
      resourcePattern_4,
    ),
  ),
  BucketOwner: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
}).annotate({ identifier: "S3ReportOutputConfiguration" });

const ReportOutputConfiguration = Schema.Union(
  [
    Schema.Struct({ S3Configuration: S3ReportOutputConfiguration }).annotate({
      title: "S3Configuration",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ReportOutputConfiguration" });

const ReportConfiguration = Schema.Struct({
  ReportOutput: Schema.optionalKey(
    Schema.Array(ReportOutputConfiguration).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "ReportConfiguration" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(200).annotate({
    expected: "a value with at most 200 entries",
    identifier: "Tags",
  }),
);

const WorkflowTargetAction = Schema.Literals([
  "activate",
  "deactivate",
  "postRecovery",
]).annotate({ identifier: "WorkflowTargetAction" });

const AlarmCondition = Schema.Literals(["red", "green"]).annotate({
  identifier: "AlarmCondition",
});

const TriggerCondition = Schema.Struct({
  AssociatedAlarmName: Schema.String,
  Condition: AlarmCondition,
}).annotate({ identifier: "TriggerCondition" });

const Trigger = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  TargetRegion: Schema.String.check(resourcePattern_3),
  Action: WorkflowTargetAction,
  Conditions: Schema.Array(TriggerCondition).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
  MinDelayMinutesBetweenExecutions: Schema.Finite,
}).annotate({ identifier: "Trigger" });

const ResourceInputItems_1 = Schema.Array(Trigger);

const Lambdas = Schema.Struct({
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Lambdas" });

const RegionToRunIn = Schema.Literals([
  "activatingRegion",
  "deactivatingRegion",
  "activeRegion",
  "inactiveRegion",
]).annotate({ identifier: "RegionToRunIn" });

const LambdaUngracefulBehavior = Schema.Literal("skip").annotate({
  identifier: "LambdaUngracefulBehavior",
});

const LambdaUngraceful = Schema.Struct({
  Behavior: Schema.optionalKey(LambdaUngracefulBehavior),
}).annotate({ identifier: "LambdaUngraceful" });

const CustomActionLambdaConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Lambdas: Schema.Array(Lambdas).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
  ),
  RetryIntervalMinutes: Schema.Finite,
  RegionToRun: RegionToRunIn,
  Ungraceful: Schema.optionalKey(LambdaUngraceful),
}).annotate({ identifier: "CustomActionLambdaConfiguration" });

const ResourceInputProperties = Schema.Struct({
  CustomActionLambdaConfig: CustomActionLambdaConfiguration,
}).annotate({ title: "CustomActionLambdaConfig" });

const Asg = Schema.Struct({
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
}).annotate({ identifier: "Asg" });

const Ec2Ungraceful = Schema.Struct({
  MinimumSuccessPercentage: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99),
  ),
}).annotate({ identifier: "Ec2Ungraceful" });

const Ec2AsgCapacityMonitoringApproach = Schema.Literals([
  "sampledMaxInLast24Hours",
  "autoscalingMaxInLast24Hours",
]).annotate({ identifier: "Ec2AsgCapacityMonitoringApproach" });

const Ec2AsgCapacityIncreaseConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Asgs: Schema.Array(Asg).check(Schema.isMinLength(2), Schema.isMaxLength(2)),
  Ungraceful: Schema.optionalKey(Ec2Ungraceful),
  TargetPercent: Schema.optionalKey(Schema.Finite),
  CapacityMonitoringApproach: Schema.optionalKey(
    Ec2AsgCapacityMonitoringApproach,
  ),
}).annotate({ identifier: "Ec2AsgCapacityIncreaseConfiguration" });

const ResourceInputProperties_1 = Schema.Struct({
  Ec2AsgCapacityIncreaseConfig: Ec2AsgCapacityIncreaseConfiguration,
}).annotate({ title: "Ec2AsgCapacityIncreaseConfig" });

const ExecutionApprovalConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  ApprovalRole: Schema.String,
}).annotate({ identifier: "ExecutionApprovalConfiguration" });

const ResourceInputProperties_2 = Schema.Struct({
  ExecutionApprovalConfig: ExecutionApprovalConfiguration,
}).annotate({ title: "ExecutionApprovalConfig" });

const RoutingControlStateChange = Schema.Literals(["On", "Off"]).annotate({
  identifier: "RoutingControlStateChange",
});

const ArcRoutingControlState = Schema.Struct({
  RoutingControlArn: Schema.String,
  State: RoutingControlStateChange,
}).annotate({ identifier: "ArcRoutingControlState" });

const RegionAndRoutingControls = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Array(ArcRoutingControlState),
).annotate({ identifier: "RegionAndRoutingControls" });

const ArcRoutingControlConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  RegionAndRoutingControls: RegionAndRoutingControls,
}).annotate({ identifier: "ArcRoutingControlConfiguration" });

const ResourceInputProperties_3 = Schema.Struct({
  ArcRoutingControlConfig: ArcRoutingControlConfiguration,
}).annotate({ title: "ArcRoutingControlConfig" });

const RegionAuroraClusterMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.check(resourcePattern_7),
    ResourceOutputSchema(Schema.String.check(resourcePattern_7)).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).check(
  Schema.isMinProperties(2),
  Schema.isMaxProperties(2).annotate({
    expected: "a value with at most 2 entries",
    identifier: "RegionAuroraClusterMap",
  }),
);

const RegionAuroraInstanceArnMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.check(resourcePattern_8),
    ResourceOutputSchema(Schema.String.check(resourcePattern_8)).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(2).annotate({
    expected: "a value with at most 2 entries",
    identifier: "RegionAuroraInstanceArnMap",
  }),
);

const AuroraProvisionedScalingConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_9,
  ),
  RegionDatabaseClusterArns: RegionAuroraClusterMap,
  InstanceArns: RegionAuroraInstanceArnMap,
}).annotate({ identifier: "AuroraProvisionedScalingConfiguration" });

const AuroraServerlessScalingConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_9,
  ),
  RegionDatabaseClusterArns: RegionAuroraClusterMap,
  TargetPercent: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "AuroraServerlessScalingConfiguration" });

const GlobalAuroraDefaultBehavior = Schema.Literals([
  "switchoverOnly",
  "failover",
]).annotate({ identifier: "GlobalAuroraDefaultBehavior" });

const GlobalAuroraUngracefulBehavior = Schema.Literal("failover").annotate({
  identifier: "GlobalAuroraUngracefulBehavior",
});

const GlobalAuroraUngraceful = Schema.Struct({
  Ungraceful: Schema.optionalKey(GlobalAuroraUngracefulBehavior),
}).annotate({ identifier: "GlobalAuroraUngraceful" });

const GlobalAuroraConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  Behavior: GlobalAuroraDefaultBehavior,
  Ungraceful: Schema.optionalKey(GlobalAuroraUngraceful),
  GlobalClusterIdentifier: Schema.String,
  DatabaseClusterArns: Schema.Array(Schema.String),
}).annotate({ identifier: "GlobalAuroraConfiguration" });

const ResourceInputProperties_4 = Schema.Struct({
  GlobalAuroraConfig: GlobalAuroraConfiguration,
}).annotate({ title: "GlobalAuroraConfig" });

const ParallelExecutionBlockConfiguration = Schema.Struct({
  Steps: Schema.Array(Schema.suspend((): Schema.Codec<Step> => Step)),
}).annotate({ identifier: "ParallelExecutionBlockConfiguration" });

const RegionSwitchPlanConfiguration = Schema.Struct({
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  Arn: Schema.String.check(resourcePattern_10),
}).annotate({ identifier: "RegionSwitchPlanConfiguration" });

const ResourceInputProperties_5 = Schema.Struct({
  RegionSwitchPlanConfig: RegionSwitchPlanConfiguration,
}).annotate({ title: "RegionSwitchPlanConfig" });

const Service = Schema.Struct({
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  ClusterArn: Schema.optionalKey(Schema.String.check(resourcePattern_11)),
  ServiceArn: Schema.optionalKey(Schema.String.check(resourcePattern_12)),
}).annotate({ identifier: "Service" });

const EcsUngraceful = Schema.Struct({
  MinimumSuccessPercentage: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99),
  ),
}).annotate({ identifier: "EcsUngraceful" });

const EcsCapacityMonitoringApproach = Schema.Literals([
  "sampledMaxInLast24Hours",
  "containerInsightsMaxInLast24Hours",
]).annotate({ identifier: "EcsCapacityMonitoringApproach" });

const EcsCapacityIncreaseConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Services: Schema.Array(Service).check(
    Schema.isMinLength(2),
    Schema.isMaxLength(2),
  ),
  Ungraceful: Schema.optionalKey(EcsUngraceful),
  TargetPercent: Schema.optionalKey(Schema.Finite),
  CapacityMonitoringApproach: Schema.optionalKey(EcsCapacityMonitoringApproach),
}).annotate({ identifier: "EcsCapacityIncreaseConfiguration" });

const ResourceInputProperties_6 = Schema.Struct({
  EcsCapacityIncreaseConfig: EcsCapacityIncreaseConfiguration,
}).annotate({ title: "EcsCapacityIncreaseConfig" });

const KubernetesResourceType = Schema.Struct({
  ApiVersion: Schema.String,
  Kind: Schema.String,
}).annotate({ identifier: "KubernetesResourceType" });

const KubernetesScalingResource = Schema.Struct({
  Namespace: Schema.String.check(resourcePattern_13),
  Name: Schema.String,
  HpaName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KubernetesScalingResource" });

const RegionalScalingResource = Schema.Record(
  Schema.String.check(resourcePattern_3),
  KubernetesScalingResource,
).annotate({ identifier: "RegionalScalingResource" });

const KubernetesScalingApplication = Schema.Record(
  Schema.String.check(resourcePattern_2),
  RegionalScalingResource,
).annotate({ identifier: "KubernetesScalingApplication" });

const EksCluster = Schema.Struct({
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  ClusterArn: Schema.String.check(resourcePattern_14),
}).annotate({ identifier: "EksCluster" });

const EksResourceScalingUngraceful = Schema.Struct({
  MinimumSuccessPercentage: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99),
  ),
}).annotate({ identifier: "EksResourceScalingUngraceful" });

const EksCapacityMonitoringApproach = Schema.Literal(
  "sampledMaxInLast24Hours",
).annotate({ identifier: "EksCapacityMonitoringApproach" });

const EksResourceScalingConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  KubernetesResourceType: KubernetesResourceType,
  ScalingResources: Schema.optionalKey(
    Schema.Array(KubernetesScalingApplication).check(Schema.isMinLength(1)),
  ),
  EksClusters: Schema.optionalKey(
    Schema.Array(EksCluster).check(Schema.isMinLength(2)),
  ),
  Ungraceful: Schema.optionalKey(EksResourceScalingUngraceful),
  TargetPercent: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CapacityMonitoringApproach: Schema.optionalKey(EksCapacityMonitoringApproach),
}).annotate({ identifier: "EksResourceScalingConfiguration" });

const ResourceInputProperties_7 = Schema.Struct({
  EksResourceScalingConfig: EksResourceScalingConfiguration,
}).annotate({ title: "EksResourceScalingConfig" });

const Route53ResourceRecordSet = Schema.Struct({
  RecordSetIdentifier: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Region: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "Route53ResourceRecordSet" });

const Route53HealthCheckConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  HostedZoneId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32),
  ),
  RecordName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
  RecordSets: Schema.optionalKey(Schema.Array(Route53ResourceRecordSet)),
}).annotate({ identifier: "Route53HealthCheckConfiguration" });

const ResourceInputProperties_8 = Schema.Struct({
  Route53HealthCheckConfig: Route53HealthCheckConfiguration,
}).annotate({ title: "Route53HealthCheckConfig" });

const DocumentDbDefaultBehavior = Schema.Literals([
  "switchoverOnly",
  "failover",
]).annotate({ identifier: "DocumentDbDefaultBehavior" });

const DocumentDbUngracefulBehavior = Schema.Literal("failover").annotate({
  identifier: "DocumentDbUngracefulBehavior",
});

const DocumentDbUngraceful = Schema.Struct({
  Ungraceful: Schema.optionalKey(DocumentDbUngracefulBehavior),
}).annotate({ identifier: "DocumentDbUngraceful" });

const DocumentDbConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  Behavior: DocumentDbDefaultBehavior,
  Ungraceful: Schema.optionalKey(DocumentDbUngraceful),
  GlobalClusterIdentifier: Schema.String.check(resourcePattern_9),
  DatabaseClusterArns: Schema.Array(Schema.String.check(resourcePattern_15)),
}).annotate({ identifier: "DocumentDbConfiguration" });

const ResourceInputProperties_9 = Schema.Struct({
  DocumentDbConfig: DocumentDbConfiguration,
}).annotate({ title: "DocumentDbConfig" });

const RdsDbInstanceArnMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.check(resourcePattern_16),
    ResourceOutputSchema(Schema.String.check(resourcePattern_16)).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "RdsDbInstanceArnMap" });

const RdsPromoteReadReplicaConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  DbInstanceArnMap: RdsDbInstanceArnMap,
}).annotate({ identifier: "RdsPromoteReadReplicaConfiguration" });

const RdsCreateCrossRegionReplicaConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  DbInstanceArnMap: RdsDbInstanceArnMap,
}).annotate({ identifier: "RdsCreateCrossRegionReplicaConfiguration" });

const EventSourceMapping = Schema.Struct({
  Arn: Schema.String.check(resourcePattern_17),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EventSourceMapping" });

const RegionEventSourceMappingMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  EventSourceMapping,
).annotate({ identifier: "RegionEventSourceMappingMap" });

const LambdaEventSourceMappingUngraceful = Schema.Struct({
  Behavior: Schema.optionalKey(Schema.Literal("skip")),
}).annotate({ identifier: "LambdaEventSourceMappingUngraceful" });

const LambdaEventSourceMappingConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Action: Schema.Literals(["enable", "disable"]),
  RegionEventSourceMappings: RegionEventSourceMappingMap,
  Ungraceful: Schema.optionalKey(LambdaEventSourceMappingUngraceful),
}).annotate({ identifier: "LambdaEventSourceMappingConfiguration" });

const ResourceInputProperties_10 = Schema.Struct({
  LambdaEventSourceMappingConfig: LambdaEventSourceMappingConfiguration,
}).annotate({ title: "LambdaEventSourceMappingConfig" });

const NeptuneDefaultBehavior = Schema.Literals([
  "failover",
  "switchoverOnly",
]).annotate({ identifier: "NeptuneDefaultBehavior" });

const NeptuneUngracefulBehavior = Schema.Literal("failover").annotate({
  identifier: "NeptuneUngracefulBehavior",
});

const NeptuneUngraceful = Schema.Struct({
  Ungraceful: Schema.optionalKey(NeptuneUngracefulBehavior),
}).annotate({ identifier: "NeptuneUngraceful" });

const RegionNeptuneClusterArnMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.check(resourcePattern_18),
    ResourceOutputSchema(Schema.String.check(resourcePattern_18)).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).check(
  Schema.isMinProperties(2),
  Schema.isMaxProperties(2).annotate({
    expected: "a value with at most 2 entries",
    identifier: "RegionNeptuneClusterArnMap",
  }),
);

const NeptuneGlobalDatabaseConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  Behavior: NeptuneDefaultBehavior,
  Ungraceful: Schema.optionalKey(NeptuneUngraceful),
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_19,
  ),
  RegionDatabaseClusterArns: RegionNeptuneClusterArnMap,
}).annotate({ identifier: "NeptuneGlobalDatabaseConfiguration" });

const ExecutionBlockConfiguration = Schema.Union(
  [
    ResourceInputProperties,
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    Schema.Struct({
      AuroraProvisionedScalingConfig: AuroraProvisionedScalingConfiguration,
    }).annotate({ title: "AuroraProvisionedScalingConfig" }),
    Schema.Struct({
      AuroraServerlessScalingConfig: AuroraServerlessScalingConfiguration,
    }).annotate({ title: "AuroraServerlessScalingConfig" }),
    ResourceInputProperties_4,
    Schema.Struct({
      ParallelConfig: ParallelExecutionBlockConfiguration,
    }).annotate({ title: "ParallelConfig" }),
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    ResourceInputProperties_7,
    ResourceInputProperties_8,
    ResourceInputProperties_9,
    Schema.Struct({
      RdsPromoteReadReplicaConfig: RdsPromoteReadReplicaConfiguration,
    }).annotate({ title: "RdsPromoteReadReplicaConfig" }),
    Schema.Struct({
      RdsCreateCrossRegionReadReplicaConfig:
        RdsCreateCrossRegionReplicaConfiguration,
    }).annotate({ title: "RdsCreateCrossRegionReadReplicaConfig" }),
    ResourceInputProperties_10,
    Schema.Struct({
      NeptuneGlobalDatabaseConfig: NeptuneGlobalDatabaseConfiguration,
    }).annotate({ title: "NeptuneGlobalDatabaseConfig" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ExecutionBlockConfiguration" });

const ExecutionBlockType = Schema.Literals([
  "ARCRegionSwitchPlan",
  "ARCRoutingControl",
  "AuroraGlobalDatabase",
  "AuroraProvisionedScaling",
  "AuroraServerlessScaling",
  "CustomActionLambda",
  "DocumentDb",
  "EC2AutoScaling",
  "ECSServiceScaling",
  "EKSResourceScaling",
  "LambdaEventSourceMapping",
  "ManualApproval",
  "NeptuneGlobalDatabase",
  "Parallel",
  "RdsCreateCrossRegionReplica",
  "RdsPromoteReadReplica",
  "Route53HealthCheck",
]).annotate({ identifier: "ExecutionBlockType" });

const Step = Schema.Struct({
  Name: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  ExecutionBlockConfiguration: ExecutionBlockConfiguration,
  ExecutionBlockType: ExecutionBlockType,
}).annotate({ identifier: "Step" });

const Workflow = Schema.Struct({
  Steps: Schema.optionalKey(Schema.Array(Step)),
  WorkflowTargetAction: WorkflowTargetAction,
  WorkflowTargetRegion: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  WorkflowDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Workflow" });

const HealthCheckState = Schema.Struct({
  HealthCheckId: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HealthCheckState" });

const HealthChecks = Schema.Array(HealthCheckState).check(
  Schema.isMinLength(2),
  Schema.isMaxLength(2).annotate({
    expected: "a value with a length of at most 2",
    identifier: "HealthChecks",
  }),
);

const HealthCheckIds = Schema.Array(Schema.String).annotate({
  identifier: "HealthCheckIds",
});

const HealthCheckRecordNames = Schema.Array(Schema.String).annotate({
  identifier: "HealthCheckRecordNames",
});

const HealthCheckRegions = Schema.Array(Schema.String).annotate({
  identifier: "HealthCheckRegions",
});

const HostedZoneIds = Schema.Array(Schema.String).annotate({
  identifier: "HostedZoneIds",
});

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(200).annotate({
    expected: "a value with at most 200 entries",
    identifier: "Tags_1",
  }),
);

const RegionAuroraClusterMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(resourcePattern_7),
).check(
  Schema.isMinProperties(2),
  Schema.isMaxProperties(2).annotate({
    expected: "a value with at most 2 entries",
    identifier: "RegionAuroraClusterMap_1",
  }),
);

const RegionAuroraInstanceArnMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(resourcePattern_8),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(2).annotate({
    expected: "a value with at most 2 entries",
    identifier: "RegionAuroraInstanceArnMap_1",
  }),
);

const AuroraProvisionedScalingConfiguration_1 = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_9,
  ),
  RegionDatabaseClusterArns: RegionAuroraClusterMap_1,
  InstanceArns: RegionAuroraInstanceArnMap_1,
}).annotate({ identifier: "AuroraProvisionedScalingConfiguration_1" });

const AuroraServerlessScalingConfiguration_1 = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_9,
  ),
  RegionDatabaseClusterArns: RegionAuroraClusterMap_1,
  TargetPercent: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "AuroraServerlessScalingConfiguration_1" });

const ParallelExecutionBlockConfiguration_1 = Schema.Struct({
  Steps: Schema.Array(Schema.suspend((): Schema.Codec<Step_1> => Step_1)),
}).annotate({ identifier: "ParallelExecutionBlockConfiguration_1" });

const RdsDbInstanceArnMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(resourcePattern_16),
).annotate({ identifier: "RdsDbInstanceArnMap_1" });

const RdsPromoteReadReplicaConfiguration_1 = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  DbInstanceArnMap: RdsDbInstanceArnMap_1,
}).annotate({ identifier: "RdsPromoteReadReplicaConfiguration_1" });

const RdsCreateCrossRegionReplicaConfiguration_1 = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  DbInstanceArnMap: RdsDbInstanceArnMap_1,
}).annotate({ identifier: "RdsCreateCrossRegionReplicaConfiguration_1" });

const RegionNeptuneClusterArnMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(resourcePattern_18),
).check(
  Schema.isMinProperties(2),
  Schema.isMaxProperties(2).annotate({
    expected: "a value with at most 2 entries",
    identifier: "RegionNeptuneClusterArnMap_1",
  }),
);

const NeptuneGlobalDatabaseConfiguration_1 = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  CrossAccountRole: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ExternalId: Schema.optionalKey(Schema.String),
  Behavior: NeptuneDefaultBehavior,
  Ungraceful: Schema.optionalKey(NeptuneUngraceful),
  GlobalClusterIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_19,
  ),
  RegionDatabaseClusterArns: RegionNeptuneClusterArnMap_1,
}).annotate({ identifier: "NeptuneGlobalDatabaseConfiguration_1" });

const ExecutionBlockConfiguration_1 = Schema.Union(
  [
    ResourceInputProperties,
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    Schema.Struct({
      AuroraProvisionedScalingConfig: AuroraProvisionedScalingConfiguration_1,
    }).annotate({ title: "AuroraProvisionedScalingConfig" }),
    Schema.Struct({
      AuroraServerlessScalingConfig: AuroraServerlessScalingConfiguration_1,
    }).annotate({ title: "AuroraServerlessScalingConfig" }),
    ResourceInputProperties_4,
    Schema.Struct({
      ParallelConfig: ParallelExecutionBlockConfiguration_1,
    }).annotate({ title: "ParallelConfig" }),
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    ResourceInputProperties_7,
    ResourceInputProperties_8,
    ResourceInputProperties_9,
    Schema.Struct({
      RdsPromoteReadReplicaConfig: RdsPromoteReadReplicaConfiguration_1,
    }).annotate({ title: "RdsPromoteReadReplicaConfig" }),
    Schema.Struct({
      RdsCreateCrossRegionReadReplicaConfig:
        RdsCreateCrossRegionReplicaConfiguration_1,
    }).annotate({ title: "RdsCreateCrossRegionReadReplicaConfig" }),
    ResourceInputProperties_10,
    Schema.Struct({
      NeptuneGlobalDatabaseConfig: NeptuneGlobalDatabaseConfiguration_1,
    }).annotate({ title: "NeptuneGlobalDatabaseConfig" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ExecutionBlockConfiguration_1" });

const Step_1 = Schema.Struct({
  Name: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  ExecutionBlockConfiguration: ExecutionBlockConfiguration_1,
  ExecutionBlockType: ExecutionBlockType,
}).annotate({ identifier: "Step_1" });

const Workflow_1 = Schema.Struct({
  Steps: Schema.optionalKey(Schema.Array(Step_1)),
  WorkflowTargetAction: WorkflowTargetAction,
  WorkflowTargetRegion: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  WorkflowDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Workflow_1" });

export type AWSPlanProps = typeof AWSPlanPropsSchema.Type;

export const AWSPlanResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "arcregionswitch",
  resource: "plan",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["PrimaryRegion"],
      ["RecoveryApproach"],
      ["Regions"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSPlanPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssociatedAlarms: Schema.optionalKey(AssociatedAlarmMap),
    Description: Schema.optionalKey(Schema.String),
    ExecutionRole: Schema.String.check(resourcePattern_1),
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_20,
    ),
    PrimaryRegion: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
    RecoveryApproach: RecoveryApproach,
    RecoveryTimeObjectiveMinutes: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(10080),
      ),
    ),
    Regions: ResourceInputItems,
    ReportConfiguration: Schema.optionalKey(ReportConfiguration),
    Tags: Schema.optionalKey(Tags),
    Triggers: Schema.optionalKey(ResourceInputItems_1),
    Workflows: Schema.Array(Workflow),
  }),
  AWSPlanResourceSchema,
);

export type AWSPlanOutputs = typeof AWSPlanOutputsSchema.Type;

export const AWSPlanOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_10)),
  Owner: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Version: Schema.optionalKey(Schema.String),
  HealthChecksForPlan: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), HealthChecks),
  ),
  Route53HealthChecks: Schema.optionalKey(
    Schema.Struct({
      HealthCheckIds: Schema.optionalKey(HealthCheckIds),
      RecordNames: Schema.optionalKey(HealthCheckRecordNames),
      Regions: Schema.optionalKey(HealthCheckRegions),
      HostedZoneIds: Schema.optionalKey(HostedZoneIds),
    }),
  ),
  PlanHealthChecks: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type AWSPlanRequest = typeof AWSPlanRequestSchema.Type;

export const AWSPlanRequestSchema = Schema.Struct({
  AssociatedAlarms: Schema.optionalKey(AssociatedAlarmMap),
  Description: Schema.optionalKey(Schema.String),
  ExecutionRole: Schema.String.check(resourcePattern_1),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32),
    resourcePattern_20,
  ),
  PrimaryRegion: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  RecoveryApproach: RecoveryApproach,
  RecoveryTimeObjectiveMinutes: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10080),
    ),
  ),
  Regions: ResourceInputItems,
  ReportConfiguration: Schema.optionalKey(ReportConfiguration),
  Tags: Schema.optionalKey(Tags_1),
  Triggers: Schema.optionalKey(ResourceInputItems_1),
  Workflows: Schema.Array(Workflow_1),
});

/**
 * The AWSPlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("arcregionswitch"),
  resource: Schema.tag("plan"),
});

/**
 * The AWSPlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPlanResource<Props = AWSPlanProps> extends ResourceDeclaration<
  typeof AWSPlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPlanOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Owner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Owner() {
    return this.readOutput(
      "Owner",
      Schema.requiredKey(AWSPlanOutputsSchema.fields.Owner),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSPlanOutputsSchema.fields.Version),
    );
  }
  /**
   * The HealthChecksForPlan getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HealthChecksForPlan() {
    return this.readOutput(
      "HealthChecksForPlan",
      Schema.requiredKey(AWSPlanOutputsSchema.fields.HealthChecksForPlan),
    );
  }
  /**
   * The Route53HealthChecks getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Route53HealthChecks() {
    return this.readOutput(
      "Route53HealthChecks",
      Schema.requiredKey(AWSPlanOutputsSchema.fields.Route53HealthChecks),
    );
  }
  /**
   * The PlanHealthChecks getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PlanHealthChecks() {
    return this.readOutput(
      "PlanHealthChecks",
      Schema.requiredKey(AWSPlanOutputsSchema.fields.PlanHealthChecks),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPlanOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPlanOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPlanDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPlanResource(fields);
}

/**
 * The AWSPlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPlan = Effect.fn("AWSPlan")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPlanProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPlanPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSPlanResourceTypeSchema, {
    propsSchema: AWSPlanPropsSchema,
    requestSchema: AWSPlanRequestSchema,
    outputsSchema: AWSPlanOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSPlanResource = createAWSPlanDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type AlarmType = "applicationHealth" | "trigger";

type AssociatedAlarm = {
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly ResourceIdentifier: string;
  readonly AlarmType: AlarmType;
};

type AssociatedAlarmMap = {
  readonly [x: string]: AssociatedAlarm;
};

type RecoveryApproach = "activeActive" | "activePassive";

type ResourceInputItems = globalThis.ReadonlyArray<string>;

type S3ReportOutputConfiguration = {
  readonly BucketPath?: string;
  readonly BucketOwner?: string;
};

type ReportOutputConfiguration = {
  readonly S3Configuration: S3ReportOutputConfiguration;
};

type ReportConfiguration = {
  readonly ReportOutput?: globalThis.ReadonlyArray<ReportOutputConfiguration>;
};

type Tags = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type WorkflowTargetAction = "activate" | "deactivate" | "postRecovery";

type AlarmCondition = "red" | "green";

type TriggerCondition = {
  readonly AssociatedAlarmName: string;
  readonly Condition: AlarmCondition;
};

type Trigger = {
  readonly Description?: string;
  readonly TargetRegion: string;
  readonly Action: WorkflowTargetAction;
  readonly Conditions: globalThis.ReadonlyArray<TriggerCondition>;
  readonly MinDelayMinutesBetweenExecutions: number;
};

type ResourceInputItems_1 = globalThis.ReadonlyArray<Trigger>;

type Lambdas = {
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly Arn?: string;
};

type RegionToRunIn =
  | "activatingRegion"
  | "deactivatingRegion"
  | "activeRegion"
  | "inactiveRegion";

type LambdaUngracefulBehavior = "skip";

type LambdaUngraceful = {
  readonly Behavior?: LambdaUngracefulBehavior;
};

type CustomActionLambdaConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly Lambdas: globalThis.ReadonlyArray<Lambdas>;
  readonly RetryIntervalMinutes: number;
  readonly RegionToRun: RegionToRunIn;
  readonly Ungraceful?: LambdaUngraceful;
};

type ResourceInputProperties = {
  readonly CustomActionLambdaConfig: CustomActionLambdaConfiguration;
};

type Asg = {
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly Arn?: string;
};

type Ec2Ungraceful = {
  readonly MinimumSuccessPercentage: number;
};

type Ec2AsgCapacityMonitoringApproach =
  | "sampledMaxInLast24Hours"
  | "autoscalingMaxInLast24Hours";

type Ec2AsgCapacityIncreaseConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly Asgs: globalThis.ReadonlyArray<Asg>;
  readonly Ungraceful?: Ec2Ungraceful;
  readonly TargetPercent?: number;
  readonly CapacityMonitoringApproach?: Ec2AsgCapacityMonitoringApproach;
};

type ResourceInputProperties_1 = {
  readonly Ec2AsgCapacityIncreaseConfig: Ec2AsgCapacityIncreaseConfiguration;
};

type ExecutionApprovalConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly ApprovalRole: string;
};

type ResourceInputProperties_2 = {
  readonly ExecutionApprovalConfig: ExecutionApprovalConfiguration;
};

type RoutingControlStateChange = "On" | "Off";

type ArcRoutingControlState = {
  readonly RoutingControlArn: string;
  readonly State: RoutingControlStateChange;
};

type RegionAndRoutingControls = {
  readonly [x: string]: globalThis.ReadonlyArray<ArcRoutingControlState>;
};

type ArcRoutingControlConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly RegionAndRoutingControls: RegionAndRoutingControls;
};

type ResourceInputProperties_3 = {
  readonly ArcRoutingControlConfig: ArcRoutingControlConfiguration;
};

type RegionAuroraClusterMap = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type RegionAuroraInstanceArnMap = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type AuroraProvisionedScalingConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly GlobalClusterIdentifier: string;
  readonly RegionDatabaseClusterArns: RegionAuroraClusterMap;
  readonly InstanceArns: RegionAuroraInstanceArnMap;
};

type AuroraServerlessScalingConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly GlobalClusterIdentifier: string;
  readonly RegionDatabaseClusterArns: RegionAuroraClusterMap;
  readonly TargetPercent?: number;
};

type GlobalAuroraDefaultBehavior = "switchoverOnly" | "failover";

type GlobalAuroraUngracefulBehavior = "failover";

type GlobalAuroraUngraceful = {
  readonly Ungraceful?: GlobalAuroraUngracefulBehavior;
};

type GlobalAuroraConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly Behavior: GlobalAuroraDefaultBehavior;
  readonly Ungraceful?: GlobalAuroraUngraceful;
  readonly GlobalClusterIdentifier: string;
  readonly DatabaseClusterArns: globalThis.ReadonlyArray<string>;
};

type ResourceInputProperties_4 = {
  readonly GlobalAuroraConfig: GlobalAuroraConfiguration;
};

type ParallelExecutionBlockConfiguration = {
  readonly Steps: globalThis.ReadonlyArray<Step>;
};

type RegionSwitchPlanConfiguration = {
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly Arn: string;
};

type ResourceInputProperties_5 = {
  readonly RegionSwitchPlanConfig: RegionSwitchPlanConfiguration;
};

type Service = {
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly ClusterArn?: string;
  readonly ServiceArn?: string;
};

type EcsUngraceful = {
  readonly MinimumSuccessPercentage: number;
};

type EcsCapacityMonitoringApproach =
  | "sampledMaxInLast24Hours"
  | "containerInsightsMaxInLast24Hours";

type EcsCapacityIncreaseConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly Services: globalThis.ReadonlyArray<Service>;
  readonly Ungraceful?: EcsUngraceful;
  readonly TargetPercent?: number;
  readonly CapacityMonitoringApproach?: EcsCapacityMonitoringApproach;
};

type ResourceInputProperties_6 = {
  readonly EcsCapacityIncreaseConfig: EcsCapacityIncreaseConfiguration;
};

type KubernetesResourceType = {
  readonly ApiVersion: string;
  readonly Kind: string;
};

type KubernetesScalingResource = {
  readonly Namespace: string;
  readonly Name: string;
  readonly HpaName?: string;
};

type RegionalScalingResource = {
  readonly [x: string]: KubernetesScalingResource;
};

type KubernetesScalingApplication = {
  readonly [x: string]: RegionalScalingResource;
};

type EksCluster = {
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly ClusterArn: string;
};

type EksResourceScalingUngraceful = {
  readonly MinimumSuccessPercentage: number;
};

type EksCapacityMonitoringApproach = "sampledMaxInLast24Hours";

type EksResourceScalingConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly KubernetesResourceType: KubernetesResourceType;
  readonly ScalingResources?: globalThis.ReadonlyArray<KubernetesScalingApplication>;
  readonly EksClusters?: globalThis.ReadonlyArray<EksCluster>;
  readonly Ungraceful?: EksResourceScalingUngraceful;
  readonly TargetPercent?: number;
  readonly CapacityMonitoringApproach?: EksCapacityMonitoringApproach;
};

type ResourceInputProperties_7 = {
  readonly EksResourceScalingConfig: EksResourceScalingConfiguration;
};

type Route53ResourceRecordSet = {
  readonly RecordSetIdentifier?: string;
  readonly Region?: string;
};

type Route53HealthCheckConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly HostedZoneId: string;
  readonly RecordName: string;
  readonly RecordSets?: globalThis.ReadonlyArray<Route53ResourceRecordSet>;
};

type ResourceInputProperties_8 = {
  readonly Route53HealthCheckConfig: Route53HealthCheckConfiguration;
};

type DocumentDbDefaultBehavior = "switchoverOnly" | "failover";

type DocumentDbUngracefulBehavior = "failover";

type DocumentDbUngraceful = {
  readonly Ungraceful?: DocumentDbUngracefulBehavior;
};

type DocumentDbConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly Behavior: DocumentDbDefaultBehavior;
  readonly Ungraceful?: DocumentDbUngraceful;
  readonly GlobalClusterIdentifier: string;
  readonly DatabaseClusterArns: globalThis.ReadonlyArray<string>;
};

type ResourceInputProperties_9 = {
  readonly DocumentDbConfig: DocumentDbConfiguration;
};

type RdsDbInstanceArnMap = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type RdsPromoteReadReplicaConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly DbInstanceArnMap: RdsDbInstanceArnMap;
};

type RdsCreateCrossRegionReplicaConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly DbInstanceArnMap: RdsDbInstanceArnMap;
};

type EventSourceMapping = {
  readonly Arn: string;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
};

type RegionEventSourceMappingMap = {
  readonly [x: string]: EventSourceMapping;
};

type LambdaEventSourceMappingUngraceful = {
  readonly Behavior?: "skip";
};

type LambdaEventSourceMappingConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly Action: "enable" | "disable";
  readonly RegionEventSourceMappings: RegionEventSourceMappingMap;
  readonly Ungraceful?: LambdaEventSourceMappingUngraceful;
};

type ResourceInputProperties_10 = {
  readonly LambdaEventSourceMappingConfig: LambdaEventSourceMappingConfiguration;
};

type NeptuneDefaultBehavior = "failover" | "switchoverOnly";

type NeptuneUngracefulBehavior = "failover";

type NeptuneUngraceful = {
  readonly Ungraceful?: NeptuneUngracefulBehavior;
};

type RegionNeptuneClusterArnMap = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type NeptuneGlobalDatabaseConfiguration = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly Behavior: NeptuneDefaultBehavior;
  readonly Ungraceful?: NeptuneUngraceful;
  readonly GlobalClusterIdentifier: string;
  readonly RegionDatabaseClusterArns: RegionNeptuneClusterArnMap;
};

type ExecutionBlockConfiguration =
  | ResourceInputProperties
  | ResourceInputProperties_1
  | ResourceInputProperties_2
  | ResourceInputProperties_3
  | {
      readonly AuroraProvisionedScalingConfig: AuroraProvisionedScalingConfiguration;
    }
  | {
      readonly AuroraServerlessScalingConfig: AuroraServerlessScalingConfiguration;
    }
  | ResourceInputProperties_4
  | {
      readonly ParallelConfig: ParallelExecutionBlockConfiguration;
    }
  | ResourceInputProperties_5
  | ResourceInputProperties_6
  | ResourceInputProperties_7
  | ResourceInputProperties_8
  | ResourceInputProperties_9
  | {
      readonly RdsPromoteReadReplicaConfig: RdsPromoteReadReplicaConfiguration;
    }
  | {
      readonly RdsCreateCrossRegionReadReplicaConfig: RdsCreateCrossRegionReplicaConfiguration;
    }
  | ResourceInputProperties_10
  | {
      readonly NeptuneGlobalDatabaseConfig: NeptuneGlobalDatabaseConfiguration;
    };

type ExecutionBlockType =
  | "ARCRegionSwitchPlan"
  | "ARCRoutingControl"
  | "AuroraGlobalDatabase"
  | "AuroraProvisionedScaling"
  | "AuroraServerlessScaling"
  | "CustomActionLambda"
  | "DocumentDb"
  | "EC2AutoScaling"
  | "ECSServiceScaling"
  | "EKSResourceScaling"
  | "LambdaEventSourceMapping"
  | "ManualApproval"
  | "NeptuneGlobalDatabase"
  | "Parallel"
  | "RdsCreateCrossRegionReplica"
  | "RdsPromoteReadReplica"
  | "Route53HealthCheck";

type Step = {
  readonly Name: string;
  readonly Description?: string;
  readonly ExecutionBlockConfiguration: ExecutionBlockConfiguration;
  readonly ExecutionBlockType: ExecutionBlockType;
};

type Workflow = {
  readonly Steps?: globalThis.ReadonlyArray<Step>;
  readonly WorkflowTargetAction: WorkflowTargetAction;
  readonly WorkflowTargetRegion?: string;
  readonly WorkflowDescription?: string;
};

type HealthCheckState = {
  readonly HealthCheckId?: string;
  readonly Region?: string;
};

type HealthChecks = globalThis.ReadonlyArray<HealthCheckState>;

type HealthCheckIds = globalThis.ReadonlyArray<string>;

type HealthCheckRecordNames = globalThis.ReadonlyArray<string>;

type HealthCheckRegions = globalThis.ReadonlyArray<string>;

type HostedZoneIds = globalThis.ReadonlyArray<string>;

type Tags_1 = {
  readonly [x: string]: string;
};

type RegionAuroraClusterMap_1 = {
  readonly [x: string]: string;
};

type RegionAuroraInstanceArnMap_1 = {
  readonly [x: string]: string;
};

type AuroraProvisionedScalingConfiguration_1 = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly GlobalClusterIdentifier: string;
  readonly RegionDatabaseClusterArns: RegionAuroraClusterMap_1;
  readonly InstanceArns: RegionAuroraInstanceArnMap_1;
};

type AuroraServerlessScalingConfiguration_1 = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly GlobalClusterIdentifier: string;
  readonly RegionDatabaseClusterArns: RegionAuroraClusterMap_1;
  readonly TargetPercent?: number;
};

type ParallelExecutionBlockConfiguration_1 = {
  readonly Steps: globalThis.ReadonlyArray<Step_1>;
};

type RdsDbInstanceArnMap_1 = {
  readonly [x: string]: string;
};

type RdsPromoteReadReplicaConfiguration_1 = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly DbInstanceArnMap: RdsDbInstanceArnMap_1;
};

type RdsCreateCrossRegionReplicaConfiguration_1 = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly DbInstanceArnMap: RdsDbInstanceArnMap_1;
};

type RegionNeptuneClusterArnMap_1 = {
  readonly [x: string]: string;
};

type NeptuneGlobalDatabaseConfiguration_1 = {
  readonly TimeoutMinutes?: number;
  readonly CrossAccountRole?: string;
  readonly ExternalId?: string;
  readonly Behavior: NeptuneDefaultBehavior;
  readonly Ungraceful?: NeptuneUngraceful;
  readonly GlobalClusterIdentifier: string;
  readonly RegionDatabaseClusterArns: RegionNeptuneClusterArnMap_1;
};

type ExecutionBlockConfiguration_1 =
  | ResourceInputProperties
  | ResourceInputProperties_1
  | ResourceInputProperties_2
  | ResourceInputProperties_3
  | {
      readonly AuroraProvisionedScalingConfig: AuroraProvisionedScalingConfiguration_1;
    }
  | {
      readonly AuroraServerlessScalingConfig: AuroraServerlessScalingConfiguration_1;
    }
  | ResourceInputProperties_4
  | {
      readonly ParallelConfig: ParallelExecutionBlockConfiguration_1;
    }
  | ResourceInputProperties_5
  | ResourceInputProperties_6
  | ResourceInputProperties_7
  | ResourceInputProperties_8
  | ResourceInputProperties_9
  | {
      readonly RdsPromoteReadReplicaConfig: RdsPromoteReadReplicaConfiguration_1;
    }
  | {
      readonly RdsCreateCrossRegionReadReplicaConfig: RdsCreateCrossRegionReplicaConfiguration_1;
    }
  | ResourceInputProperties_10
  | {
      readonly NeptuneGlobalDatabaseConfig: NeptuneGlobalDatabaseConfiguration_1;
    };

type Step_1 = {
  readonly Name: string;
  readonly Description?: string;
  readonly ExecutionBlockConfiguration: ExecutionBlockConfiguration_1;
  readonly ExecutionBlockType: ExecutionBlockType;
};

type Workflow_1 = {
  readonly Steps?: globalThis.ReadonlyArray<Step_1>;
  readonly WorkflowTargetAction: WorkflowTargetAction;
  readonly WorkflowTargetRegion?: string;
  readonly WorkflowDescription?: string;
};
