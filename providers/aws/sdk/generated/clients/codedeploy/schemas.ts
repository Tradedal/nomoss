// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type Tag = { readonly Key?: string; readonly Value?: string };

export const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

export type RevisionLocationType =
  | "S3"
  | "GitHub"
  | "String"
  | "AppSpecContent";

export const RevisionLocationType = Schema.Literals([
  "S3",
  "GitHub",
  "String",
  "AppSpecContent",
]).annotate({ identifier: "RevisionLocationType" });

export type BundleType = "tar" | "tgz" | "zip" | "YAML" | "JSON";

export const BundleType = Schema.Literals([
  "tar",
  "tgz",
  "zip",
  "YAML",
  "JSON",
]).annotate({ identifier: "BundleType" });

export type S3Location = {
  readonly bucket?: string;
  readonly key?: string;
  readonly bundleType?: BundleType;
  readonly version?: string;
  readonly eTag?: string;
};

export const S3Location = Schema.Struct({
  bucket: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  bundleType: Schema.optionalKey(BundleType),
  version: Schema.optionalKey(Schema.String),
  eTag: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3Location" });

export type GitHubLocation = {
  readonly repository?: string;
  readonly commitId?: string;
};

export const GitHubLocation = Schema.Struct({
  repository: Schema.optionalKey(Schema.String),
  commitId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GitHubLocation" });

export type RawString = { readonly content?: string; readonly sha256?: string };

export const RawString = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  sha256: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RawString" });

export type AppSpecContent = {
  readonly content?: string;
  readonly sha256?: string;
};

export const AppSpecContent = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  sha256: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AppSpecContent" });

export type RevisionLocation = {
  readonly revisionType?: RevisionLocationType;
  readonly s3Location?: S3Location;
  readonly gitHubLocation?: GitHubLocation;
  readonly string?: RawString;
  readonly appSpecContent?: AppSpecContent;
};

export const RevisionLocation = Schema.Struct({
  revisionType: Schema.optionalKey(RevisionLocationType),
  s3Location: Schema.optionalKey(S3Location),
  gitHubLocation: Schema.optionalKey(GitHubLocation),
  string: Schema.optionalKey(RawString),
  appSpecContent: Schema.optionalKey(AppSpecContent),
}).annotate({ identifier: "RevisionLocation" });

export type GenericRevisionInfo = {
  readonly description?: string;
  readonly deploymentGroups?: globalThis.ReadonlyArray<string>;
  readonly firstUsedTime?: number;
  readonly lastUsedTime?: number;
  readonly registerTime?: number;
};

export const GenericRevisionInfo = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  deploymentGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
          }),
        ),
    ),
  ),
  firstUsedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lastUsedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  registerTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "GenericRevisionInfo" });

export type RevisionInfo = {
  readonly revisionLocation?: RevisionLocation;
  readonly genericRevisionInfo?: GenericRevisionInfo;
};

export const RevisionInfo = Schema.Struct({
  revisionLocation: Schema.optionalKey(RevisionLocation),
  genericRevisionInfo: Schema.optionalKey(GenericRevisionInfo),
}).annotate({ identifier: "RevisionInfo" });

export type ComputePlatform = "Server" | "Lambda" | "ECS";

export const ComputePlatform = Schema.Literals([
  "Server",
  "Lambda",
  "ECS",
]).annotate({ identifier: "ComputePlatform" });

export type ApplicationInfo = {
  readonly applicationId?: string;
  readonly applicationName?: string;
  readonly createTime?: number;
  readonly linkedToGitHub?: boolean;
  readonly gitHubAccountName?: string;
  readonly computePlatform?: ComputePlatform;
};

export const ApplicationInfo = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String),
  applicationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  createTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  linkedToGitHub: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  gitHubAccountName: Schema.optionalKey(Schema.String),
  computePlatform: Schema.optionalKey(ComputePlatform),
}).annotate({ identifier: "ApplicationInfo" });

export type EC2TagFilterType = "KEY_ONLY" | "VALUE_ONLY" | "KEY_AND_VALUE";

export const EC2TagFilterType = Schema.Literals([
  "KEY_ONLY",
  "VALUE_ONLY",
  "KEY_AND_VALUE",
]).annotate({ identifier: "EC2TagFilterType" });

export type EC2TagFilter = {
  readonly Key?: string;
  readonly Value?: string;
  readonly Type?: EC2TagFilterType;
};

export const EC2TagFilter = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(EC2TagFilterType),
}).annotate({ identifier: "EC2TagFilter" });

export type TagFilterType = "KEY_ONLY" | "VALUE_ONLY" | "KEY_AND_VALUE";

export const TagFilterType = Schema.Literals([
  "KEY_ONLY",
  "VALUE_ONLY",
  "KEY_AND_VALUE",
]).annotate({ identifier: "TagFilterType" });

export type TagFilter = {
  readonly Key?: string;
  readonly Value?: string;
  readonly Type?: TagFilterType;
};

export const TagFilter = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(TagFilterType),
}).annotate({ identifier: "TagFilter" });

export type AutoScalingGroup = {
  readonly name?: string;
  readonly hook?: string;
  readonly terminationHook?: string;
};

export const AutoScalingGroup = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  hook: Schema.optionalKey(Schema.String),
  terminationHook: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AutoScalingGroup" });

export type TriggerEventType =
  | "DeploymentStart"
  | "DeploymentSuccess"
  | "DeploymentFailure"
  | "DeploymentStop"
  | "DeploymentRollback"
  | "DeploymentReady"
  | "InstanceStart"
  | "InstanceSuccess"
  | "InstanceFailure"
  | "InstanceReady";

export const TriggerEventType = Schema.Literals([
  "DeploymentStart",
  "DeploymentSuccess",
  "DeploymentFailure",
  "DeploymentStop",
  "DeploymentRollback",
  "DeploymentReady",
  "InstanceStart",
  "InstanceSuccess",
  "InstanceFailure",
  "InstanceReady",
]).annotate({ identifier: "TriggerEventType" });

export type TriggerConfig = {
  readonly triggerName?: string;
  readonly triggerTargetArn?: string;
  readonly triggerEvents?: globalThis.ReadonlyArray<TriggerEventType>;
};

export const TriggerConfig = Schema.Struct({
  triggerName: Schema.optionalKey(Schema.String),
  triggerTargetArn: Schema.optionalKey(Schema.String),
  triggerEvents: Schema.optionalKey(Schema.Array(TriggerEventType)),
}).annotate({ identifier: "TriggerConfig" });

export type Alarm = { readonly name?: string };

export const Alarm = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Alarm" });

export type AlarmConfiguration = {
  readonly enabled?: boolean;
  readonly ignorePollAlarmFailure?: boolean;
  readonly alarms?: globalThis.ReadonlyArray<Alarm>;
};

export const AlarmConfiguration = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  ignorePollAlarmFailure: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  alarms: Schema.optionalKey(Schema.Array(Alarm)),
}).annotate({ identifier: "AlarmConfiguration" });

export type AutoRollbackEvent =
  | "DEPLOYMENT_FAILURE"
  | "DEPLOYMENT_STOP_ON_ALARM"
  | "DEPLOYMENT_STOP_ON_REQUEST";

export const AutoRollbackEvent = Schema.Literals([
  "DEPLOYMENT_FAILURE",
  "DEPLOYMENT_STOP_ON_ALARM",
  "DEPLOYMENT_STOP_ON_REQUEST",
]).annotate({ identifier: "AutoRollbackEvent" });

export type AutoRollbackConfiguration = {
  readonly enabled?: boolean;
  readonly events?: globalThis.ReadonlyArray<AutoRollbackEvent>;
};

export const AutoRollbackConfiguration = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  events: Schema.optionalKey(Schema.Array(AutoRollbackEvent)),
}).annotate({ identifier: "AutoRollbackConfiguration" });

export type DeploymentType = "IN_PLACE" | "BLUE_GREEN";

export const DeploymentType = Schema.Literals([
  "IN_PLACE",
  "BLUE_GREEN",
]).annotate({ identifier: "DeploymentType" });

export type DeploymentOption =
  | "WITH_TRAFFIC_CONTROL"
  | "WITHOUT_TRAFFIC_CONTROL";

export const DeploymentOption = Schema.Literals([
  "WITH_TRAFFIC_CONTROL",
  "WITHOUT_TRAFFIC_CONTROL",
]).annotate({ identifier: "DeploymentOption" });

export type DeploymentStyle = {
  readonly deploymentType?: DeploymentType;
  readonly deploymentOption?: DeploymentOption;
};

export const DeploymentStyle = Schema.Struct({
  deploymentType: Schema.optionalKey(DeploymentType),
  deploymentOption: Schema.optionalKey(DeploymentOption),
}).annotate({ identifier: "DeploymentStyle" });

export type OutdatedInstancesStrategy = "UPDATE" | "IGNORE";

export const OutdatedInstancesStrategy = Schema.Literals([
  "UPDATE",
  "IGNORE",
]).annotate({ identifier: "OutdatedInstancesStrategy" });

export type InstanceAction = "TERMINATE" | "KEEP_ALIVE";

export const InstanceAction = Schema.Literals([
  "TERMINATE",
  "KEEP_ALIVE",
]).annotate({ identifier: "InstanceAction" });

export type BlueInstanceTerminationOption = {
  readonly action?: InstanceAction;
  readonly terminationWaitTimeInMinutes?: number;
};

export const BlueInstanceTerminationOption = Schema.Struct({
  action: Schema.optionalKey(InstanceAction),
  terminationWaitTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "BlueInstanceTerminationOption" });

export type DeploymentReadyAction = "CONTINUE_DEPLOYMENT" | "STOP_DEPLOYMENT";

export const DeploymentReadyAction = Schema.Literals([
  "CONTINUE_DEPLOYMENT",
  "STOP_DEPLOYMENT",
]).annotate({ identifier: "DeploymentReadyAction" });

export type DeploymentReadyOption = {
  readonly actionOnTimeout?: DeploymentReadyAction;
  readonly waitTimeInMinutes?: number;
};

export const DeploymentReadyOption = Schema.Struct({
  actionOnTimeout: Schema.optionalKey(DeploymentReadyAction),
  waitTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DeploymentReadyOption" });

export type GreenFleetProvisioningAction =
  | "DISCOVER_EXISTING"
  | "COPY_AUTO_SCALING_GROUP";

export const GreenFleetProvisioningAction = Schema.Literals([
  "DISCOVER_EXISTING",
  "COPY_AUTO_SCALING_GROUP",
]).annotate({ identifier: "GreenFleetProvisioningAction" });

export type GreenFleetProvisioningOption = {
  readonly action?: GreenFleetProvisioningAction;
};

export const GreenFleetProvisioningOption = Schema.Struct({
  action: Schema.optionalKey(GreenFleetProvisioningAction),
}).annotate({ identifier: "GreenFleetProvisioningOption" });

export type BlueGreenDeploymentConfiguration = {
  readonly terminateBlueInstancesOnDeploymentSuccess?: BlueInstanceTerminationOption;
  readonly deploymentReadyOption?: DeploymentReadyOption;
  readonly greenFleetProvisioningOption?: GreenFleetProvisioningOption;
};

export const BlueGreenDeploymentConfiguration = Schema.Struct({
  terminateBlueInstancesOnDeploymentSuccess: Schema.optionalKey(
    BlueInstanceTerminationOption,
  ),
  deploymentReadyOption: Schema.optionalKey(DeploymentReadyOption),
  greenFleetProvisioningOption: Schema.optionalKey(
    GreenFleetProvisioningOption,
  ),
}).annotate({ identifier: "BlueGreenDeploymentConfiguration" });

export type ELBInfo = { readonly name?: string };

export const ELBInfo = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ELBInfo" });

export type TargetGroupInfo = { readonly name?: string };

export const TargetGroupInfo = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TargetGroupInfo" });

export type TrafficRoute = {
  readonly listenerArns?: globalThis.ReadonlyArray<string>;
};

export const TrafficRoute = Schema.Struct({
  listenerArns: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "TrafficRoute" });

export type TargetGroupPairInfo = {
  readonly targetGroups?: globalThis.ReadonlyArray<TargetGroupInfo>;
  readonly prodTrafficRoute?: TrafficRoute;
  readonly testTrafficRoute?: TrafficRoute;
};

export const TargetGroupPairInfo = Schema.Struct({
  targetGroups: Schema.optionalKey(Schema.Array(TargetGroupInfo)),
  prodTrafficRoute: Schema.optionalKey(TrafficRoute),
  testTrafficRoute: Schema.optionalKey(TrafficRoute),
}).annotate({ identifier: "TargetGroupPairInfo" });

export type LoadBalancerInfo = {
  readonly elbInfoList?: globalThis.ReadonlyArray<ELBInfo>;
  readonly targetGroupInfoList?: globalThis.ReadonlyArray<TargetGroupInfo>;
  readonly targetGroupPairInfoList?: globalThis.ReadonlyArray<TargetGroupPairInfo>;
};

export const LoadBalancerInfo = Schema.Struct({
  elbInfoList: Schema.optionalKey(Schema.Array(ELBInfo)),
  targetGroupInfoList: Schema.optionalKey(Schema.Array(TargetGroupInfo)),
  targetGroupPairInfoList: Schema.optionalKey(
    Schema.Array(TargetGroupPairInfo),
  ),
}).annotate({ identifier: "LoadBalancerInfo" });

export type DeploymentStatus =
  | "Created"
  | "Queued"
  | "InProgress"
  | "Baking"
  | "Succeeded"
  | "Failed"
  | "Stopped"
  | "Ready";

export const DeploymentStatus = Schema.Literals([
  "Created",
  "Queued",
  "InProgress",
  "Baking",
  "Succeeded",
  "Failed",
  "Stopped",
  "Ready",
]).annotate({ identifier: "DeploymentStatus" });

export type LastDeploymentInfo = {
  readonly deploymentId?: string;
  readonly status?: DeploymentStatus;
  readonly endTime?: number;
  readonly createTime?: number;
};

export const LastDeploymentInfo = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(DeploymentStatus),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  createTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "LastDeploymentInfo" });

export type EC2TagSet = {
  readonly ec2TagSetList?: globalThis.ReadonlyArray<
    globalThis.ReadonlyArray<EC2TagFilter>
  >;
};

export const EC2TagSet = Schema.Struct({
  ec2TagSetList: Schema.optionalKey(Schema.Array(Schema.Array(EC2TagFilter))),
}).annotate({ identifier: "EC2TagSet" });

export type OnPremisesTagSet = {
  readonly onPremisesTagSetList?: globalThis.ReadonlyArray<
    globalThis.ReadonlyArray<TagFilter>
  >;
};

export const OnPremisesTagSet = Schema.Struct({
  onPremisesTagSetList: Schema.optionalKey(
    Schema.Array(Schema.Array(TagFilter)),
  ),
}).annotate({ identifier: "OnPremisesTagSet" });

export type ECSService = {
  readonly serviceName?: string;
  readonly clusterName?: string;
};

export const ECSService = Schema.Struct({
  serviceName: Schema.optionalKey(Schema.String),
  clusterName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ECSService" });

export type AutoScalingGroupProcess =
  | "Terminate"
  | "AZRebalance"
  | "InstanceRefresh"
  | "ScheduledActions";

export const AutoScalingGroupProcess = Schema.Literals([
  "Terminate",
  "AZRebalance",
  "InstanceRefresh",
  "ScheduledActions",
]).annotate({ identifier: "AutoScalingGroupProcess" });

export type EC2DeploymentOptions = {
  readonly autoScalingGroupProcessesToSuspend?: globalThis.ReadonlyArray<AutoScalingGroupProcess>;
};

export const EC2DeploymentOptions = Schema.Struct({
  autoScalingGroupProcessesToSuspend: Schema.optionalKey(
    Schema.Array(AutoScalingGroupProcess)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(4).annotate({
          expected: "a value with a length of at most 4",
        }),
      ),
  ),
}).annotate({ identifier: "EC2DeploymentOptions" });

export type DeploymentGroupInfo = {
  readonly applicationName?: string;
  readonly deploymentGroupId?: string;
  readonly deploymentGroupName?: string;
  readonly deploymentConfigName?: string;
  readonly ec2TagFilters?: globalThis.ReadonlyArray<EC2TagFilter>;
  readonly onPremisesInstanceTagFilters?: globalThis.ReadonlyArray<TagFilter>;
  readonly autoScalingGroups?: globalThis.ReadonlyArray<AutoScalingGroup>;
  readonly serviceRoleArn?: string;
  readonly targetRevision?: RevisionLocation;
  readonly triggerConfigurations?: globalThis.ReadonlyArray<TriggerConfig>;
  readonly alarmConfiguration?: AlarmConfiguration;
  readonly autoRollbackConfiguration?: AutoRollbackConfiguration;
  readonly deploymentStyle?: DeploymentStyle;
  readonly outdatedInstancesStrategy?: OutdatedInstancesStrategy;
  readonly blueGreenDeploymentConfiguration?: BlueGreenDeploymentConfiguration;
  readonly loadBalancerInfo?: LoadBalancerInfo;
  readonly lastSuccessfulDeployment?: LastDeploymentInfo;
  readonly lastAttemptedDeployment?: LastDeploymentInfo;
  readonly ec2TagSet?: EC2TagSet;
  readonly onPremisesTagSet?: OnPremisesTagSet;
  readonly computePlatform?: ComputePlatform;
  readonly ecsServices?: globalThis.ReadonlyArray<ECSService>;
  readonly ec2DeploymentOptions?: EC2DeploymentOptions;
  readonly terminationHookEnabled?: boolean;
};

export const DeploymentGroupInfo = Schema.Struct({
  applicationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  deploymentGroupId: Schema.optionalKey(Schema.String),
  deploymentGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  deploymentConfigName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  ec2TagFilters: Schema.optionalKey(Schema.Array(EC2TagFilter)),
  onPremisesInstanceTagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
  autoScalingGroups: Schema.optionalKey(Schema.Array(AutoScalingGroup)),
  serviceRoleArn: Schema.optionalKey(Schema.String),
  targetRevision: Schema.optionalKey(RevisionLocation),
  triggerConfigurations: Schema.optionalKey(Schema.Array(TriggerConfig)),
  alarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
  deploymentStyle: Schema.optionalKey(DeploymentStyle),
  outdatedInstancesStrategy: Schema.optionalKey(OutdatedInstancesStrategy),
  blueGreenDeploymentConfiguration: Schema.optionalKey(
    BlueGreenDeploymentConfiguration,
  ),
  loadBalancerInfo: Schema.optionalKey(LoadBalancerInfo),
  lastSuccessfulDeployment: Schema.optionalKey(LastDeploymentInfo),
  lastAttemptedDeployment: Schema.optionalKey(LastDeploymentInfo),
  ec2TagSet: Schema.optionalKey(EC2TagSet),
  onPremisesTagSet: Schema.optionalKey(OnPremisesTagSet),
  computePlatform: Schema.optionalKey(ComputePlatform),
  ecsServices: Schema.optionalKey(Schema.Array(ECSService)),
  ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
  terminationHookEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "DeploymentGroupInfo" });

export type InstanceStatus =
  | "Pending"
  | "InProgress"
  | "Succeeded"
  | "Failed"
  | "Skipped"
  | "Unknown"
  | "Ready";

export const InstanceStatus = Schema.Literals([
  "Pending",
  "InProgress",
  "Succeeded",
  "Failed",
  "Skipped",
  "Unknown",
  "Ready",
]).annotate({ identifier: "InstanceStatus" });

export type LifecycleErrorCode =
  | "Success"
  | "ScriptMissing"
  | "ScriptNotExecutable"
  | "ScriptTimedOut"
  | "ScriptFailed"
  | "UnknownError";

export const LifecycleErrorCode = Schema.Literals([
  "Success",
  "ScriptMissing",
  "ScriptNotExecutable",
  "ScriptTimedOut",
  "ScriptFailed",
  "UnknownError",
]).annotate({ identifier: "LifecycleErrorCode" });

export type Diagnostics = {
  readonly errorCode?: LifecycleErrorCode;
  readonly scriptName?: string;
  readonly message?: string;
  readonly logTail?: string;
};

export const Diagnostics = Schema.Struct({
  errorCode: Schema.optionalKey(LifecycleErrorCode),
  scriptName: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  logTail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Diagnostics" });

export type LifecycleEventStatus =
  | "Pending"
  | "InProgress"
  | "Succeeded"
  | "Failed"
  | "Skipped"
  | "Unknown";

export const LifecycleEventStatus = Schema.Literals([
  "Pending",
  "InProgress",
  "Succeeded",
  "Failed",
  "Skipped",
  "Unknown",
]).annotate({ identifier: "LifecycleEventStatus" });

export type LifecycleEvent = {
  readonly lifecycleEventName?: string;
  readonly diagnostics?: Diagnostics;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly status?: LifecycleEventStatus;
};

export const LifecycleEvent = Schema.Struct({
  lifecycleEventName: Schema.optionalKey(Schema.String),
  diagnostics: Schema.optionalKey(Diagnostics),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  status: Schema.optionalKey(LifecycleEventStatus),
}).annotate({ identifier: "LifecycleEvent" });

export type InstanceType = "Blue" | "Green";

export const InstanceType = Schema.Literals(["Blue", "Green"]).annotate({
  identifier: "InstanceType",
});

export type InstanceSummary = {
  readonly deploymentId?: string;
  readonly instanceId?: string;
  readonly status?: InstanceStatus;
  readonly lastUpdatedAt?: number;
  readonly lifecycleEvents?: globalThis.ReadonlyArray<LifecycleEvent>;
  readonly instanceType?: InstanceType;
};

export const InstanceSummary = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
  instanceId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(InstanceStatus),
  lastUpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
  instanceType: Schema.optionalKey(InstanceType),
}).annotate({ identifier: "InstanceSummary" });

export type DeploymentTargetType =
  | "InstanceTarget"
  | "LambdaTarget"
  | "ECSTarget"
  | "CloudFormationTarget";

export const DeploymentTargetType = Schema.Literals([
  "InstanceTarget",
  "LambdaTarget",
  "ECSTarget",
  "CloudFormationTarget",
]).annotate({ identifier: "DeploymentTargetType" });

export type TargetStatus =
  | "Pending"
  | "InProgress"
  | "Succeeded"
  | "Failed"
  | "Skipped"
  | "Unknown"
  | "Ready";

export const TargetStatus = Schema.Literals([
  "Pending",
  "InProgress",
  "Succeeded",
  "Failed",
  "Skipped",
  "Unknown",
  "Ready",
]).annotate({ identifier: "TargetStatus" });

export type TargetLabel = "Blue" | "Green";

export const TargetLabel = Schema.Literals(["Blue", "Green"]).annotate({
  identifier: "TargetLabel",
});

export type InstanceTarget = {
  readonly deploymentId?: string;
  readonly targetId?: string;
  readonly targetArn?: string;
  readonly status?: TargetStatus;
  readonly lastUpdatedAt?: number;
  readonly lifecycleEvents?: globalThis.ReadonlyArray<LifecycleEvent>;
  readonly instanceLabel?: TargetLabel;
};

export const InstanceTarget = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
  targetId: Schema.optionalKey(Schema.String),
  targetArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(TargetStatus),
  lastUpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
  instanceLabel: Schema.optionalKey(TargetLabel),
}).annotate({ identifier: "InstanceTarget" });

export type LambdaFunctionInfo = {
  readonly functionName?: string;
  readonly functionAlias?: string;
  readonly currentVersion?: string;
  readonly targetVersion?: string;
  readonly targetVersionWeight?: number;
};

export const LambdaFunctionInfo = Schema.Struct({
  functionName: Schema.optionalKey(Schema.String),
  functionAlias: Schema.optionalKey(Schema.String),
  currentVersion: Schema.optionalKey(Schema.String),
  targetVersion: Schema.optionalKey(Schema.String),
  targetVersionWeight: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "LambdaFunctionInfo" });

export type LambdaTarget = {
  readonly deploymentId?: string;
  readonly targetId?: string;
  readonly targetArn?: string;
  readonly status?: TargetStatus;
  readonly lastUpdatedAt?: number;
  readonly lifecycleEvents?: globalThis.ReadonlyArray<LifecycleEvent>;
  readonly lambdaFunctionInfo?: LambdaFunctionInfo;
};

export const LambdaTarget = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
  targetId: Schema.optionalKey(Schema.String),
  targetArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(TargetStatus),
  lastUpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
  lambdaFunctionInfo: Schema.optionalKey(LambdaFunctionInfo),
}).annotate({ identifier: "LambdaTarget" });

export type ECSTaskSet = {
  readonly identifer?: string;
  readonly desiredCount?: number;
  readonly pendingCount?: number;
  readonly runningCount?: number;
  readonly status?: string;
  readonly trafficWeight?: number;
  readonly targetGroup?: TargetGroupInfo;
  readonly taskSetLabel?: TargetLabel;
};

export const ECSTaskSet = Schema.Struct({
  identifer: Schema.optionalKey(Schema.String),
  desiredCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  pendingCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  runningCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  status: Schema.optionalKey(Schema.String),
  trafficWeight: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  targetGroup: Schema.optionalKey(TargetGroupInfo),
  taskSetLabel: Schema.optionalKey(TargetLabel),
}).annotate({ identifier: "ECSTaskSet" });

export type ECSTarget = {
  readonly deploymentId?: string;
  readonly targetId?: string;
  readonly targetArn?: string;
  readonly lastUpdatedAt?: number;
  readonly lifecycleEvents?: globalThis.ReadonlyArray<LifecycleEvent>;
  readonly status?: TargetStatus;
  readonly taskSetsInfo?: globalThis.ReadonlyArray<ECSTaskSet>;
};

export const ECSTarget = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
  targetId: Schema.optionalKey(Schema.String),
  targetArn: Schema.optionalKey(Schema.String),
  lastUpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
  status: Schema.optionalKey(TargetStatus),
  taskSetsInfo: Schema.optionalKey(Schema.Array(ECSTaskSet)),
}).annotate({ identifier: "ECSTarget" });

export type CloudFormationTarget = {
  readonly deploymentId?: string;
  readonly targetId?: string;
  readonly lastUpdatedAt?: number;
  readonly lifecycleEvents?: globalThis.ReadonlyArray<LifecycleEvent>;
  readonly status?: TargetStatus;
  readonly resourceType?: string;
  readonly targetVersionWeight?: number;
};

export const CloudFormationTarget = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
  targetId: Schema.optionalKey(Schema.String),
  lastUpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
  status: Schema.optionalKey(TargetStatus),
  resourceType: Schema.optionalKey(Schema.String),
  targetVersionWeight: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "CloudFormationTarget" });

export type DeploymentTarget = {
  readonly deploymentTargetType?: DeploymentTargetType;
  readonly instanceTarget?: InstanceTarget;
  readonly lambdaTarget?: LambdaTarget;
  readonly ecsTarget?: ECSTarget;
  readonly cloudFormationTarget?: CloudFormationTarget;
};

export const DeploymentTarget = Schema.Struct({
  deploymentTargetType: Schema.optionalKey(DeploymentTargetType),
  instanceTarget: Schema.optionalKey(InstanceTarget),
  lambdaTarget: Schema.optionalKey(LambdaTarget),
  ecsTarget: Schema.optionalKey(ECSTarget),
  cloudFormationTarget: Schema.optionalKey(CloudFormationTarget),
}).annotate({ identifier: "DeploymentTarget" });

export type ErrorCode =
  | "AGENT_ISSUE"
  | "ALARM_ACTIVE"
  | "APPLICATION_MISSING"
  | "AUTOSCALING_VALIDATION_ERROR"
  | "AUTO_SCALING_CONFIGURATION"
  | "AUTO_SCALING_IAM_ROLE_PERMISSIONS"
  | "CODEDEPLOY_RESOURCE_CANNOT_BE_FOUND"
  | "CUSTOMER_APPLICATION_UNHEALTHY"
  | "DEPLOYMENT_GROUP_MISSING"
  | "ECS_UPDATE_ERROR"
  | "ELASTIC_LOAD_BALANCING_INVALID"
  | "ELB_INVALID_INSTANCE"
  | "HEALTH_CONSTRAINTS"
  | "HEALTH_CONSTRAINTS_INVALID"
  | "HOOK_EXECUTION_FAILURE"
  | "IAM_ROLE_MISSING"
  | "IAM_ROLE_PERMISSIONS"
  | "INTERNAL_ERROR"
  | "INVALID_ECS_SERVICE"
  | "INVALID_LAMBDA_CONFIGURATION"
  | "INVALID_LAMBDA_FUNCTION"
  | "INVALID_REVISION"
  | "MANUAL_STOP"
  | "MISSING_BLUE_GREEN_DEPLOYMENT_CONFIGURATION"
  | "MISSING_ELB_INFORMATION"
  | "MISSING_GITHUB_TOKEN"
  | "NO_EC2_SUBSCRIPTION"
  | "NO_INSTANCES"
  | "OVER_MAX_INSTANCES"
  | "RESOURCE_LIMIT_EXCEEDED"
  | "REVISION_MISSING"
  | "THROTTLED"
  | "TIMEOUT"
  | "CLOUDFORMATION_STACK_FAILURE";

export const ErrorCode = Schema.Literals([
  "AGENT_ISSUE",
  "ALARM_ACTIVE",
  "APPLICATION_MISSING",
  "AUTOSCALING_VALIDATION_ERROR",
  "AUTO_SCALING_CONFIGURATION",
  "AUTO_SCALING_IAM_ROLE_PERMISSIONS",
  "CODEDEPLOY_RESOURCE_CANNOT_BE_FOUND",
  "CUSTOMER_APPLICATION_UNHEALTHY",
  "DEPLOYMENT_GROUP_MISSING",
  "ECS_UPDATE_ERROR",
  "ELASTIC_LOAD_BALANCING_INVALID",
  "ELB_INVALID_INSTANCE",
  "HEALTH_CONSTRAINTS",
  "HEALTH_CONSTRAINTS_INVALID",
  "HOOK_EXECUTION_FAILURE",
  "IAM_ROLE_MISSING",
  "IAM_ROLE_PERMISSIONS",
  "INTERNAL_ERROR",
  "INVALID_ECS_SERVICE",
  "INVALID_LAMBDA_CONFIGURATION",
  "INVALID_LAMBDA_FUNCTION",
  "INVALID_REVISION",
  "MANUAL_STOP",
  "MISSING_BLUE_GREEN_DEPLOYMENT_CONFIGURATION",
  "MISSING_ELB_INFORMATION",
  "MISSING_GITHUB_TOKEN",
  "NO_EC2_SUBSCRIPTION",
  "NO_INSTANCES",
  "OVER_MAX_INSTANCES",
  "RESOURCE_LIMIT_EXCEEDED",
  "REVISION_MISSING",
  "THROTTLED",
  "TIMEOUT",
  "CLOUDFORMATION_STACK_FAILURE",
]).annotate({ identifier: "ErrorCode" });

export type ErrorInformation = {
  readonly code?: ErrorCode;
  readonly message?: string;
};

export const ErrorInformation = Schema.Struct({
  code: Schema.optionalKey(ErrorCode),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ErrorInformation" });

export type DeploymentOverview = {
  readonly Pending?: number;
  readonly InProgress?: number;
  readonly Succeeded?: number;
  readonly Failed?: number;
  readonly Skipped?: number;
  readonly Ready?: number;
};

export const DeploymentOverview = Schema.Struct({
  Pending: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InProgress: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Succeeded: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Failed: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Skipped: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Ready: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "DeploymentOverview" });

export type DeploymentCreator =
  | "user"
  | "autoscaling"
  | "codeDeployRollback"
  | "CodeDeploy"
  | "CodeDeployAutoUpdate"
  | "CloudFormation"
  | "CloudFormationRollback"
  | "autoscalingTermination";

export const DeploymentCreator = Schema.Literals([
  "user",
  "autoscaling",
  "codeDeployRollback",
  "CodeDeploy",
  "CodeDeployAutoUpdate",
  "CloudFormation",
  "CloudFormationRollback",
  "autoscalingTermination",
]).annotate({ identifier: "DeploymentCreator" });

export type RollbackInfo = {
  readonly rollbackDeploymentId?: string;
  readonly rollbackTriggeringDeploymentId?: string;
  readonly rollbackMessage?: string;
};

export const RollbackInfo = Schema.Struct({
  rollbackDeploymentId: Schema.optionalKey(Schema.String),
  rollbackTriggeringDeploymentId: Schema.optionalKey(Schema.String),
  rollbackMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RollbackInfo" });

export type TargetInstances = {
  readonly tagFilters?: globalThis.ReadonlyArray<EC2TagFilter>;
  readonly autoScalingGroups?: globalThis.ReadonlyArray<string>;
  readonly ec2TagSet?: EC2TagSet;
};

export const TargetInstances = Schema.Struct({
  tagFilters: Schema.optionalKey(Schema.Array(EC2TagFilter)),
  autoScalingGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  ec2TagSet: Schema.optionalKey(EC2TagSet),
}).annotate({ identifier: "TargetInstances" });

export type FileExistsBehavior = "DISALLOW" | "OVERWRITE" | "RETAIN";

export const FileExistsBehavior = Schema.Literals([
  "DISALLOW",
  "OVERWRITE",
  "RETAIN",
]).annotate({ identifier: "FileExistsBehavior" });

export type DeploymentMode = "STANDARD" | "RESTART";

export const DeploymentMode = Schema.Literals(["STANDARD", "RESTART"]).annotate(
  { identifier: "DeploymentMode" },
);

export type RelatedDeployments = {
  readonly autoUpdateOutdatedInstancesRootDeploymentId?: string;
  readonly autoUpdateOutdatedInstancesDeploymentIds?: globalThis.ReadonlyArray<string>;
};

export const RelatedDeployments = Schema.Struct({
  autoUpdateOutdatedInstancesRootDeploymentId: Schema.optionalKey(
    Schema.String,
  ),
  autoUpdateOutdatedInstancesDeploymentIds: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
}).annotate({ identifier: "RelatedDeployments" });

export type DeploymentInfo = {
  readonly applicationName?: string;
  readonly deploymentGroupName?: string;
  readonly deploymentConfigName?: string;
  readonly deploymentId?: string;
  readonly previousRevision?: RevisionLocation;
  readonly revision?: RevisionLocation;
  readonly status?: DeploymentStatus;
  readonly errorInformation?: ErrorInformation;
  readonly createTime?: number;
  readonly startTime?: number;
  readonly completeTime?: number;
  readonly deploymentOverview?: DeploymentOverview;
  readonly description?: string;
  readonly creator?: DeploymentCreator;
  readonly ignoreApplicationStopFailures?: boolean;
  readonly autoRollbackConfiguration?: AutoRollbackConfiguration;
  readonly updateOutdatedInstancesOnly?: boolean;
  readonly rollbackInfo?: RollbackInfo;
  readonly deploymentStyle?: DeploymentStyle;
  readonly targetInstances?: TargetInstances;
  readonly instanceTerminationWaitTimeStarted?: boolean;
  readonly blueGreenDeploymentConfiguration?: BlueGreenDeploymentConfiguration;
  readonly loadBalancerInfo?: LoadBalancerInfo;
  readonly additionalDeploymentStatusInfo?: string;
  readonly fileExistsBehavior?: FileExistsBehavior;
  readonly deploymentMode?: DeploymentMode;
  readonly deploymentStatusMessages?: globalThis.ReadonlyArray<string>;
  readonly computePlatform?: ComputePlatform;
  readonly externalId?: string;
  readonly relatedDeployments?: RelatedDeployments;
  readonly overrideAlarmConfiguration?: AlarmConfiguration;
  readonly ec2DeploymentOptions?: EC2DeploymentOptions;
};

export const DeploymentInfo = Schema.Struct({
  applicationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  deploymentGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  deploymentConfigName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  deploymentId: Schema.optionalKey(Schema.String),
  previousRevision: Schema.optionalKey(RevisionLocation),
  revision: Schema.optionalKey(RevisionLocation),
  status: Schema.optionalKey(DeploymentStatus),
  errorInformation: Schema.optionalKey(ErrorInformation),
  createTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  completeTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  deploymentOverview: Schema.optionalKey(DeploymentOverview),
  description: Schema.optionalKey(Schema.String),
  creator: Schema.optionalKey(DeploymentCreator),
  ignoreApplicationStopFailures: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
  updateOutdatedInstancesOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  rollbackInfo: Schema.optionalKey(RollbackInfo),
  deploymentStyle: Schema.optionalKey(DeploymentStyle),
  targetInstances: Schema.optionalKey(TargetInstances),
  instanceTerminationWaitTimeStarted: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  blueGreenDeploymentConfiguration: Schema.optionalKey(
    BlueGreenDeploymentConfiguration,
  ),
  loadBalancerInfo: Schema.optionalKey(LoadBalancerInfo),
  additionalDeploymentStatusInfo: Schema.optionalKey(Schema.String),
  fileExistsBehavior: Schema.optionalKey(FileExistsBehavior),
  deploymentMode: Schema.optionalKey(DeploymentMode),
  deploymentStatusMessages: Schema.optionalKey(Schema.Array(Schema.String)),
  computePlatform: Schema.optionalKey(ComputePlatform),
  externalId: Schema.optionalKey(Schema.String),
  relatedDeployments: Schema.optionalKey(RelatedDeployments),
  overrideAlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
}).annotate({ identifier: "DeploymentInfo" });

export type InstanceInfo = {
  readonly instanceName?: string;
  readonly iamSessionArn?: string;
  readonly iamUserArn?: string;
  readonly instanceArn?: string;
  readonly registerTime?: number;
  readonly deregisterTime?: number;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const InstanceInfo = Schema.Struct({
  instanceName: Schema.optionalKey(Schema.String),
  iamSessionArn: Schema.optionalKey(Schema.String),
  iamUserArn: Schema.optionalKey(Schema.String),
  instanceArn: Schema.optionalKey(Schema.String),
  registerTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  deregisterTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "InstanceInfo" });

export type DeploymentWaitType = "READY_WAIT" | "TERMINATION_WAIT";

export const DeploymentWaitType = Schema.Literals([
  "READY_WAIT",
  "TERMINATION_WAIT",
]).annotate({ identifier: "DeploymentWaitType" });

export type MinimumHealthyHostsType = "HOST_COUNT" | "FLEET_PERCENT";

export const MinimumHealthyHostsType = Schema.Literals([
  "HOST_COUNT",
  "FLEET_PERCENT",
]).annotate({ identifier: "MinimumHealthyHostsType" });

export type MinimumHealthyHosts = {
  readonly type?: MinimumHealthyHostsType;
  readonly value?: number;
};

export const MinimumHealthyHosts = Schema.Struct({
  type: Schema.optionalKey(MinimumHealthyHostsType),
  value: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "MinimumHealthyHosts" });

export type TrafficRoutingType =
  | "TimeBasedCanary"
  | "TimeBasedLinear"
  | "AllAtOnce";

export const TrafficRoutingType = Schema.Literals([
  "TimeBasedCanary",
  "TimeBasedLinear",
  "AllAtOnce",
]).annotate({ identifier: "TrafficRoutingType" });

export type TimeBasedCanary = {
  readonly canaryPercentage?: number;
  readonly canaryInterval?: number;
};

export const TimeBasedCanary = Schema.Struct({
  canaryPercentage: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  canaryInterval: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "TimeBasedCanary" });

export type TimeBasedLinear = {
  readonly linearPercentage?: number;
  readonly linearInterval?: number;
};

export const TimeBasedLinear = Schema.Struct({
  linearPercentage: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  linearInterval: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "TimeBasedLinear" });

export type TrafficRoutingConfig = {
  readonly type?: TrafficRoutingType;
  readonly timeBasedCanary?: TimeBasedCanary;
  readonly timeBasedLinear?: TimeBasedLinear;
};

export const TrafficRoutingConfig = Schema.Struct({
  type: Schema.optionalKey(TrafficRoutingType),
  timeBasedCanary: Schema.optionalKey(TimeBasedCanary),
  timeBasedLinear: Schema.optionalKey(TimeBasedLinear),
}).annotate({ identifier: "TrafficRoutingConfig" });

export type MinimumHealthyHostsPerZoneType = "HOST_COUNT" | "FLEET_PERCENT";

export const MinimumHealthyHostsPerZoneType = Schema.Literals([
  "HOST_COUNT",
  "FLEET_PERCENT",
]).annotate({ identifier: "MinimumHealthyHostsPerZoneType" });

export type MinimumHealthyHostsPerZone = {
  readonly type?: MinimumHealthyHostsPerZoneType;
  readonly value?: number;
};

export const MinimumHealthyHostsPerZone = Schema.Struct({
  type: Schema.optionalKey(MinimumHealthyHostsPerZoneType),
  value: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "MinimumHealthyHostsPerZone" });

export type ZonalConfig = {
  readonly firstZoneMonitorDurationInSeconds?: number;
  readonly monitorDurationInSeconds?: number;
  readonly minimumHealthyHostsPerZone?: MinimumHealthyHostsPerZone;
};

export const ZonalConfig = Schema.Struct({
  firstZoneMonitorDurationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  monitorDurationInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  minimumHealthyHostsPerZone: Schema.optionalKey(MinimumHealthyHostsPerZone),
}).annotate({ identifier: "ZonalConfig" });

export type DeploymentConfigInfo = {
  readonly deploymentConfigId?: string;
  readonly deploymentConfigName?: string;
  readonly minimumHealthyHosts?: MinimumHealthyHosts;
  readonly createTime?: number;
  readonly computePlatform?: ComputePlatform;
  readonly trafficRoutingConfig?: TrafficRoutingConfig;
  readonly zonalConfig?: ZonalConfig;
};

export const DeploymentConfigInfo = Schema.Struct({
  deploymentConfigId: Schema.optionalKey(Schema.String),
  deploymentConfigName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  minimumHealthyHosts: Schema.optionalKey(MinimumHealthyHosts),
  createTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  computePlatform: Schema.optionalKey(ComputePlatform),
  trafficRoutingConfig: Schema.optionalKey(TrafficRoutingConfig),
  zonalConfig: Schema.optionalKey(ZonalConfig),
}).annotate({ identifier: "DeploymentConfigInfo" });

export type ApplicationRevisionSortBy =
  | "registerTime"
  | "firstUsedTime"
  | "lastUsedTime";

export const ApplicationRevisionSortBy = Schema.Literals([
  "registerTime",
  "firstUsedTime",
  "lastUsedTime",
]).annotate({ identifier: "ApplicationRevisionSortBy" });

export type SortOrder = "ascending" | "descending";

export const SortOrder = Schema.Literals(["ascending", "descending"]).annotate({
  identifier: "SortOrder",
});

export type ListStateFilterAction = "include" | "exclude" | "ignore";

export const ListStateFilterAction = Schema.Literals([
  "include",
  "exclude",
  "ignore",
]).annotate({ identifier: "ListStateFilterAction" });

export type TargetFilters = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const TargetFilters = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
).check(
  Schema.isPropertyNames(
    Schema.Literals(["TargetStatus", "ServerInstanceLabel"]),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "TargetFilters",
  }),
);

export type TimeRange = { readonly start?: number; readonly end?: number };

export const TimeRange = Schema.Struct({
  start: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  end: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "TimeRange" });

export type RegistrationStatus = "Registered" | "Deregistered";

export const RegistrationStatus = Schema.Literals([
  "Registered",
  "Deregistered",
]).annotate({ identifier: "RegistrationStatus" });

export type StopStatus = "Pending" | "Succeeded";

export const StopStatus = Schema.Literals(["Pending", "Succeeded"]).annotate({
  identifier: "StopStatus",
});

export type AddTagsToOnPremisesInstancesInput = {
  readonly tags: globalThis.ReadonlyArray<Tag>;
  readonly instanceNames: globalThis.ReadonlyArray<string>;
};

export const AddTagsToOnPremisesInstancesInput = Schema.Struct({
  tags: Schema.Array(Tag),
  instanceNames: Schema.Array(Schema.String),
});

export type InstanceLimitExceededException = { readonly message?: string };

export const InstanceLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InstanceNameRequiredException = { readonly message?: string };

export const InstanceNameRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InstanceNotRegisteredException = { readonly message?: string };

export const InstanceNotRegisteredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidInstanceNameException = { readonly message?: string };

export const InvalidInstanceNameException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTagException = { readonly message?: string };

export const InvalidTagException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TagLimitExceededException = { readonly message?: string };

export const TagLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TagRequiredException = { readonly message?: string };

export const TagRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetApplicationRevisionsInput = {
  readonly applicationName: string;
  readonly revisions: globalThis.ReadonlyArray<RevisionLocation>;
};

export const BatchGetApplicationRevisionsInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  revisions: Schema.Array(RevisionLocation),
});

export type BatchGetApplicationRevisionsOutput = {
  readonly applicationName?: string;
  readonly errorMessage?: string;
  readonly revisions?: globalThis.ReadonlyArray<RevisionInfo>;
};

export const BatchGetApplicationRevisionsOutput = Schema.Struct({
  applicationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  errorMessage: Schema.optionalKey(Schema.String),
  revisions: Schema.optionalKey(Schema.Array(RevisionInfo)),
});

export type ApplicationDoesNotExistException = { readonly message?: string };

export const ApplicationDoesNotExistException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ApplicationNameRequiredException = { readonly message?: string };

export const ApplicationNameRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchLimitExceededException = { readonly message?: string };

export const BatchLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidApplicationNameException = { readonly message?: string };

export const InvalidApplicationNameException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidRevisionException = { readonly message?: string };

export const InvalidRevisionException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RevisionRequiredException = { readonly message?: string };

export const RevisionRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetApplicationsInput = {
  readonly applicationNames: globalThis.ReadonlyArray<string>;
};

export const BatchGetApplicationsInput = Schema.Struct({
  applicationNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
});

export type BatchGetApplicationsOutput = {
  readonly applicationsInfo?: globalThis.ReadonlyArray<ApplicationInfo>;
};

export const BatchGetApplicationsOutput = Schema.Struct({
  applicationsInfo: Schema.optionalKey(Schema.Array(ApplicationInfo)),
});

export type BatchGetDeploymentGroupsInput = {
  readonly applicationName: string;
  readonly deploymentGroupNames: globalThis.ReadonlyArray<string>;
};

export const BatchGetDeploymentGroupsInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  deploymentGroupNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
});

export type BatchGetDeploymentGroupsOutput = {
  readonly deploymentGroupsInfo?: globalThis.ReadonlyArray<DeploymentGroupInfo>;
  readonly errorMessage?: string;
};

export const BatchGetDeploymentGroupsOutput = Schema.Struct({
  deploymentGroupsInfo: Schema.optionalKey(Schema.Array(DeploymentGroupInfo)),
  errorMessage: Schema.optionalKey(Schema.String),
});

export type DeploymentConfigDoesNotExistException = {
  readonly message?: string;
};

export const DeploymentConfigDoesNotExistException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentGroupNameRequiredException = {
  readonly message?: string;
};

export const DeploymentGroupNameRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDeploymentGroupNameException = { readonly message?: string };

export const InvalidDeploymentGroupNameException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetDeploymentInstancesInput = {
  readonly deploymentId: string;
  readonly instanceIds: globalThis.ReadonlyArray<string>;
};

export const BatchGetDeploymentInstancesInput = Schema.Struct({
  deploymentId: Schema.String,
  instanceIds: Schema.Array(Schema.String),
});

export type BatchGetDeploymentInstancesOutput = {
  readonly instancesSummary?: globalThis.ReadonlyArray<InstanceSummary>;
  readonly errorMessage?: string;
};

export const BatchGetDeploymentInstancesOutput = Schema.Struct({
  instancesSummary: Schema.optionalKey(Schema.Array(InstanceSummary)),
  errorMessage: Schema.optionalKey(Schema.String),
});

export type DeploymentDoesNotExistException = { readonly message?: string };

export const DeploymentDoesNotExistException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentIdRequiredException = { readonly message?: string };

export const DeploymentIdRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InstanceIdRequiredException = { readonly message?: string };

export const InstanceIdRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidComputePlatformException = { readonly message?: string };

export const InvalidComputePlatformException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDeploymentIdException = { readonly message?: string };

export const InvalidDeploymentIdException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetDeploymentTargetsInput = {
  readonly deploymentId: string;
  readonly targetIds: globalThis.ReadonlyArray<string>;
};

export const BatchGetDeploymentTargetsInput = Schema.Struct({
  deploymentId: Schema.String,
  targetIds: Schema.Array(Schema.String),
});

export type BatchGetDeploymentTargetsOutput = {
  readonly deploymentTargets?: globalThis.ReadonlyArray<DeploymentTarget>;
};

export const BatchGetDeploymentTargetsOutput = Schema.Struct({
  deploymentTargets: Schema.optionalKey(Schema.Array(DeploymentTarget)),
});

export type DeploymentNotStartedException = { readonly message?: string };

export const DeploymentNotStartedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentTargetDoesNotExistException = {
  readonly message?: string;
};

export const DeploymentTargetDoesNotExistException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentTargetIdRequiredException = { readonly message?: string };

export const DeploymentTargetIdRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentTargetListSizeExceededException = {
  readonly message?: string;
};

export const DeploymentTargetListSizeExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InstanceDoesNotExistException = { readonly message?: string };

export const InstanceDoesNotExistException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDeploymentTargetIdException = { readonly message?: string };

export const InvalidDeploymentTargetIdException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetDeploymentsInput = {
  readonly deploymentIds: globalThis.ReadonlyArray<string>;
};

export const BatchGetDeploymentsInput = Schema.Struct({
  deploymentIds: Schema.Array(Schema.String),
});

export type BatchGetDeploymentsOutput = {
  readonly deploymentsInfo?: globalThis.ReadonlyArray<DeploymentInfo>;
};

export const BatchGetDeploymentsOutput = Schema.Struct({
  deploymentsInfo: Schema.optionalKey(Schema.Array(DeploymentInfo)),
});

export type BatchGetOnPremisesInstancesInput = {
  readonly instanceNames: globalThis.ReadonlyArray<string>;
};

export const BatchGetOnPremisesInstancesInput = Schema.Struct({
  instanceNames: Schema.Array(Schema.String),
});

export type BatchGetOnPremisesInstancesOutput = {
  readonly instanceInfos?: globalThis.ReadonlyArray<InstanceInfo>;
};

export const BatchGetOnPremisesInstancesOutput = Schema.Struct({
  instanceInfos: Schema.optionalKey(Schema.Array(InstanceInfo)),
});

export type ContinueDeploymentInput = {
  readonly deploymentId?: string;
  readonly deploymentWaitType?: DeploymentWaitType;
};

export const ContinueDeploymentInput = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
  deploymentWaitType: Schema.optionalKey(DeploymentWaitType),
});

export type DeploymentAlreadyCompletedException = { readonly message?: string };

export const DeploymentAlreadyCompletedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentIsNotInReadyStateException = {
  readonly message?: string;
};

export const DeploymentIsNotInReadyStateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDeploymentStatusException = { readonly message?: string };

export const InvalidDeploymentStatusException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDeploymentWaitTypeException = { readonly message?: string };

export const InvalidDeploymentWaitTypeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedActionForDeploymentTypeException = {
  readonly message?: string;
};

export const UnsupportedActionForDeploymentTypeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateApplicationInput = {
  readonly applicationName: string;
  readonly computePlatform?: ComputePlatform;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateApplicationInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  computePlatform: Schema.optionalKey(ComputePlatform),
  tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateApplicationOutput = { readonly applicationId?: string };

export const CreateApplicationOutput = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String),
});

export type ApplicationAlreadyExistsException = { readonly message?: string };

export const ApplicationAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ApplicationLimitExceededException = { readonly message?: string };

export const ApplicationLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTagsToAddException = { readonly message?: string };

export const InvalidTagsToAddException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ThrottlingException = { readonly message?: string };

export const ThrottlingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateDeploymentInput = {
  readonly applicationName: string;
  readonly deploymentGroupName?: string;
  readonly revision?: RevisionLocation;
  readonly deploymentConfigName?: string;
  readonly description?: string;
  readonly ignoreApplicationStopFailures?: boolean;
  readonly targetInstances?: TargetInstances;
  readonly autoRollbackConfiguration?: AutoRollbackConfiguration;
  readonly updateOutdatedInstancesOnly?: boolean;
  readonly fileExistsBehavior?: FileExistsBehavior;
  readonly deploymentMode?: DeploymentMode;
  readonly overrideAlarmConfiguration?: AlarmConfiguration;
  readonly ec2DeploymentOptions?: EC2DeploymentOptions;
};

export const CreateDeploymentInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  deploymentGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  revision: Schema.optionalKey(RevisionLocation),
  deploymentConfigName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  ignoreApplicationStopFailures: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  targetInstances: Schema.optionalKey(TargetInstances),
  autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
  updateOutdatedInstancesOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  fileExistsBehavior: Schema.optionalKey(FileExistsBehavior),
  deploymentMode: Schema.optionalKey(DeploymentMode),
  overrideAlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
});

export type CreateDeploymentOutput = { readonly deploymentId?: string };

export const CreateDeploymentOutput = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
});

export type AlarmsLimitExceededException = { readonly message?: string };

export const AlarmsLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentGroupDoesNotExistException = {
  readonly message?: string;
};

export const DeploymentGroupDoesNotExistException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentLimitExceededException = { readonly message?: string };

export const DeploymentLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescriptionTooLongException = { readonly message?: string };

export const DescriptionTooLongException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidAlarmConfigException = { readonly message?: string };

export const InvalidAlarmConfigException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidAutoRollbackConfigException = { readonly message?: string };

export const InvalidAutoRollbackConfigException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidAutoScalingGroupException = { readonly message?: string };

export const InvalidAutoScalingGroupException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidAutoScalingGroupProcessToSuspendException = {
  readonly message?: string;
};

export const InvalidAutoScalingGroupProcessToSuspendException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDeploymentConfigNameException = {
  readonly message?: string;
};

export const InvalidDeploymentConfigNameException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidECSServiceException = { readonly message?: string };

export const InvalidECSServiceException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidFileExistsBehaviorException = { readonly message?: string };

export const InvalidFileExistsBehaviorException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidGitHubAccountTokenException = { readonly message?: string };

export const InvalidGitHubAccountTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidIgnoreApplicationStopFailuresValueException = {
  readonly message?: string;
};

export const InvalidIgnoreApplicationStopFailuresValueException = Schema.Struct(
  { message: Schema.optionalKey(Schema.String) },
);

export type InvalidInputException = { readonly message?: string };

export const InvalidInputException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidLoadBalancerInfoException = { readonly message?: string };

export const InvalidLoadBalancerInfoException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidRoleException = { readonly message?: string };

export const InvalidRoleException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTargetInstancesException = { readonly message?: string };

export const InvalidTargetInstancesException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTrafficRoutingConfigurationException = {
  readonly message?: string;
};

export const InvalidTrafficRoutingConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidUpdateOutdatedInstancesOnlyValueException = {
  readonly message?: string;
};

export const InvalidUpdateOutdatedInstancesOnlyValueException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RevisionDoesNotExistException = { readonly message?: string };

export const RevisionDoesNotExistException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateDeploymentConfigInput = {
  readonly deploymentConfigName: string;
  readonly minimumHealthyHosts?: MinimumHealthyHosts;
  readonly trafficRoutingConfig?: TrafficRoutingConfig;
  readonly computePlatform?: ComputePlatform;
  readonly zonalConfig?: ZonalConfig;
};

export const CreateDeploymentConfigInput = Schema.Struct({
  deploymentConfigName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  minimumHealthyHosts: Schema.optionalKey(MinimumHealthyHosts),
  trafficRoutingConfig: Schema.optionalKey(TrafficRoutingConfig),
  computePlatform: Schema.optionalKey(ComputePlatform),
  zonalConfig: Schema.optionalKey(ZonalConfig),
});

export type CreateDeploymentConfigOutput = {
  readonly deploymentConfigId?: string;
};

export const CreateDeploymentConfigOutput = Schema.Struct({
  deploymentConfigId: Schema.optionalKey(Schema.String),
});

export type DeploymentConfigAlreadyExistsException = {
  readonly message?: string;
};

export const DeploymentConfigAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentConfigLimitExceededException = {
  readonly message?: string;
};

export const DeploymentConfigLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentConfigNameRequiredException = {
  readonly message?: string;
};

export const DeploymentConfigNameRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidMinimumHealthyHostValueException = {
  readonly message?: string;
};

export const InvalidMinimumHealthyHostValueException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidZonalDeploymentConfigurationException = {
  readonly message?: string;
};

export const InvalidZonalDeploymentConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateDeploymentGroupInput = {
  readonly applicationName: string;
  readonly deploymentGroupName: string;
  readonly deploymentConfigName?: string;
  readonly ec2TagFilters?: globalThis.ReadonlyArray<EC2TagFilter>;
  readonly onPremisesInstanceTagFilters?: globalThis.ReadonlyArray<TagFilter>;
  readonly autoScalingGroups?: globalThis.ReadonlyArray<string>;
  readonly serviceRoleArn: string;
  readonly triggerConfigurations?: globalThis.ReadonlyArray<TriggerConfig>;
  readonly alarmConfiguration?: AlarmConfiguration;
  readonly autoRollbackConfiguration?: AutoRollbackConfiguration;
  readonly outdatedInstancesStrategy?: OutdatedInstancesStrategy;
  readonly deploymentStyle?: DeploymentStyle;
  readonly blueGreenDeploymentConfiguration?: BlueGreenDeploymentConfiguration;
  readonly loadBalancerInfo?: LoadBalancerInfo;
  readonly ec2TagSet?: EC2TagSet;
  readonly ecsServices?: globalThis.ReadonlyArray<ECSService>;
  readonly onPremisesTagSet?: OnPremisesTagSet;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly ec2DeploymentOptions?: EC2DeploymentOptions;
  readonly terminationHookEnabled?: boolean;
};

export const CreateDeploymentGroupInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  deploymentGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  deploymentConfigName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  ec2TagFilters: Schema.optionalKey(Schema.Array(EC2TagFilter)),
  onPremisesInstanceTagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
  autoScalingGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  serviceRoleArn: Schema.String,
  triggerConfigurations: Schema.optionalKey(Schema.Array(TriggerConfig)),
  alarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
  outdatedInstancesStrategy: Schema.optionalKey(OutdatedInstancesStrategy),
  deploymentStyle: Schema.optionalKey(DeploymentStyle),
  blueGreenDeploymentConfiguration: Schema.optionalKey(
    BlueGreenDeploymentConfiguration,
  ),
  loadBalancerInfo: Schema.optionalKey(LoadBalancerInfo),
  ec2TagSet: Schema.optionalKey(EC2TagSet),
  ecsServices: Schema.optionalKey(Schema.Array(ECSService)),
  onPremisesTagSet: Schema.optionalKey(OnPremisesTagSet),
  tags: Schema.optionalKey(Schema.Array(Tag)),
  ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
  terminationHookEnabled: Schema.optionalKey(Schema.Boolean),
});

export type CreateDeploymentGroupOutput = {
  readonly deploymentGroupId?: string;
};

export const CreateDeploymentGroupOutput = Schema.Struct({
  deploymentGroupId: Schema.optionalKey(Schema.String),
});

export type DeploymentGroupAlreadyExistsException = {
  readonly message?: string;
};

export const DeploymentGroupAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeploymentGroupLimitExceededException = {
  readonly message?: string;
};

export const DeploymentGroupLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ECSServiceMappingLimitExceededException = {
  readonly message?: string;
};

export const ECSServiceMappingLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidBlueGreenDeploymentConfigurationException = {
  readonly message?: string;
};

export const InvalidBlueGreenDeploymentConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDeploymentStyleException = { readonly message?: string };

export const InvalidDeploymentStyleException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidEC2TagCombinationException = { readonly message?: string };

export const InvalidEC2TagCombinationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidEC2TagException = { readonly message?: string };

export const InvalidEC2TagException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidOnPremisesTagCombinationException = {
  readonly message?: string;
};

export const InvalidOnPremisesTagCombinationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTargetGroupPairException = { readonly message?: string };

export const InvalidTargetGroupPairException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTriggerConfigException = { readonly message?: string };

export const InvalidTriggerConfigException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LifecycleHookLimitExceededException = { readonly message?: string };

export const LifecycleHookLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RoleRequiredException = { readonly message?: string };

export const RoleRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TagSetListLimitExceededException = { readonly message?: string };

export const TagSetListLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TriggerTargetsLimitExceededException = {
  readonly message?: string;
};

export const TriggerTargetsLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteApplicationInput = { readonly applicationName: string };

export const DeleteApplicationInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
});

export type DeleteDeploymentConfigInput = {
  readonly deploymentConfigName: string;
};

export const DeleteDeploymentConfigInput = Schema.Struct({
  deploymentConfigName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
});

export type DeploymentConfigInUseException = { readonly message?: string };

export const DeploymentConfigInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidOperationException = { readonly message?: string };

export const InvalidOperationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteDeploymentGroupInput = {
  readonly applicationName: string;
  readonly deploymentGroupName: string;
};

export const DeleteDeploymentGroupInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  deploymentGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
});

export type DeleteDeploymentGroupOutput = {
  readonly hooksNotCleanedUp?: globalThis.ReadonlyArray<AutoScalingGroup>;
};

export const DeleteDeploymentGroupOutput = Schema.Struct({
  hooksNotCleanedUp: Schema.optionalKey(Schema.Array(AutoScalingGroup)),
});

export type DeleteGitHubAccountTokenInput = { readonly tokenName?: string };

export const DeleteGitHubAccountTokenInput = Schema.Struct({
  tokenName: Schema.optionalKey(Schema.String),
});

export type DeleteGitHubAccountTokenOutput = { readonly tokenName?: string };

export const DeleteGitHubAccountTokenOutput = Schema.Struct({
  tokenName: Schema.optionalKey(Schema.String),
});

export type GitHubAccountTokenDoesNotExistException = {
  readonly message?: string;
};

export const GitHubAccountTokenDoesNotExistException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GitHubAccountTokenNameRequiredException = {
  readonly message?: string;
};

export const GitHubAccountTokenNameRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidGitHubAccountTokenNameException = {
  readonly message?: string;
};

export const InvalidGitHubAccountTokenNameException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OperationNotSupportedException = { readonly message?: string };

export const OperationNotSupportedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceValidationException = { readonly message?: string };

export const ResourceValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteResourcesByExternalIdInput = { readonly externalId?: string };

export const DeleteResourcesByExternalIdInput = Schema.Struct({
  externalId: Schema.optionalKey(Schema.String),
});

export type DeregisterOnPremisesInstanceInput = {
  readonly instanceName: string;
};

export const DeregisterOnPremisesInstanceInput = Schema.Struct({
  instanceName: Schema.String,
});

export type GetApplicationInput = { readonly applicationName: string };

export const GetApplicationInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
});

export type GetApplicationOutput = { readonly application?: ApplicationInfo };

export const GetApplicationOutput = Schema.Struct({
  application: Schema.optionalKey(ApplicationInfo),
});

export type GetApplicationRevisionInput = {
  readonly applicationName: string;
  readonly revision: RevisionLocation;
};

export const GetApplicationRevisionInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  revision: RevisionLocation,
});

export type GetApplicationRevisionOutput = {
  readonly applicationName?: string;
  readonly revision?: RevisionLocation;
  readonly revisionInfo?: GenericRevisionInfo;
};

export const GetApplicationRevisionOutput = Schema.Struct({
  applicationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  revision: Schema.optionalKey(RevisionLocation),
  revisionInfo: Schema.optionalKey(GenericRevisionInfo),
});

export type GetDeploymentInput = { readonly deploymentId: string };

export const GetDeploymentInput = Schema.Struct({
  deploymentId: Schema.String,
});

export type GetDeploymentOutput = { readonly deploymentInfo?: DeploymentInfo };

export const GetDeploymentOutput = Schema.Struct({
  deploymentInfo: Schema.optionalKey(DeploymentInfo),
});

export type GetDeploymentConfigInput = {
  readonly deploymentConfigName: string;
};

export const GetDeploymentConfigInput = Schema.Struct({
  deploymentConfigName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
});

export type GetDeploymentConfigOutput = {
  readonly deploymentConfigInfo?: DeploymentConfigInfo;
};

export const GetDeploymentConfigOutput = Schema.Struct({
  deploymentConfigInfo: Schema.optionalKey(DeploymentConfigInfo),
});

export type GetDeploymentGroupInput = {
  readonly applicationName: string;
  readonly deploymentGroupName: string;
};

export const GetDeploymentGroupInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  deploymentGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
});

export type GetDeploymentGroupOutput = {
  readonly deploymentGroupInfo?: DeploymentGroupInfo;
};

export const GetDeploymentGroupOutput = Schema.Struct({
  deploymentGroupInfo: Schema.optionalKey(DeploymentGroupInfo),
});

export type GetDeploymentInstanceInput = {
  readonly deploymentId: string;
  readonly instanceId: string;
};

export const GetDeploymentInstanceInput = Schema.Struct({
  deploymentId: Schema.String,
  instanceId: Schema.String,
});

export type GetDeploymentInstanceOutput = {
  readonly instanceSummary?: InstanceSummary;
};

export const GetDeploymentInstanceOutput = Schema.Struct({
  instanceSummary: Schema.optionalKey(InstanceSummary),
});

export type GetDeploymentTargetInput = {
  readonly deploymentId: string;
  readonly targetId: string;
};

export const GetDeploymentTargetInput = Schema.Struct({
  deploymentId: Schema.String,
  targetId: Schema.String,
});

export type GetDeploymentTargetOutput = {
  readonly deploymentTarget?: DeploymentTarget;
};

export const GetDeploymentTargetOutput = Schema.Struct({
  deploymentTarget: Schema.optionalKey(DeploymentTarget),
});

export type GetOnPremisesInstanceInput = { readonly instanceName: string };

export const GetOnPremisesInstanceInput = Schema.Struct({
  instanceName: Schema.String,
});

export type GetOnPremisesInstanceOutput = {
  readonly instanceInfo?: InstanceInfo;
};

export const GetOnPremisesInstanceOutput = Schema.Struct({
  instanceInfo: Schema.optionalKey(InstanceInfo),
});

export type ListApplicationRevisionsInput = {
  readonly applicationName: string;
  readonly sortBy?: ApplicationRevisionSortBy;
  readonly sortOrder?: SortOrder;
  readonly s3Bucket?: string;
  readonly s3KeyPrefix?: string;
  readonly deployed?: ListStateFilterAction;
  readonly nextToken?: string;
};

export const ListApplicationRevisionsInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  sortBy: Schema.optionalKey(ApplicationRevisionSortBy),
  sortOrder: Schema.optionalKey(SortOrder),
  s3Bucket: Schema.optionalKey(Schema.String),
  s3KeyPrefix: Schema.optionalKey(Schema.String),
  deployed: Schema.optionalKey(ListStateFilterAction),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListApplicationRevisionsOutput = {
  readonly revisions?: globalThis.ReadonlyArray<RevisionLocation>;
  readonly nextToken?: string;
};

export const ListApplicationRevisionsOutput = Schema.Struct({
  revisions: Schema.optionalKey(Schema.Array(RevisionLocation)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type BucketNameFilterRequiredException = { readonly message?: string };

export const BucketNameFilterRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidBucketNameFilterException = { readonly message?: string };

export const InvalidBucketNameFilterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDeployedStateFilterException = { readonly message?: string };

export const InvalidDeployedStateFilterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidKeyPrefixFilterException = { readonly message?: string };

export const InvalidKeyPrefixFilterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidNextTokenException = { readonly message?: string };

export const InvalidNextTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidSortByException = { readonly message?: string };

export const InvalidSortByException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidSortOrderException = { readonly message?: string };

export const InvalidSortOrderException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListApplicationsInput = { readonly nextToken?: string };

export const ListApplicationsInput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListApplicationsOutput = {
  readonly applications?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListApplicationsOutput = Schema.Struct({
  applications: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
          }),
        ),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDeploymentConfigsInput = { readonly nextToken?: string };

export const ListDeploymentConfigsInput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDeploymentConfigsOutput = {
  readonly deploymentConfigsList?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListDeploymentConfigsOutput = Schema.Struct({
  deploymentConfigsList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
          }),
        ),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDeploymentGroupsInput = {
  readonly applicationName: string;
  readonly nextToken?: string;
};

export const ListDeploymentGroupsInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDeploymentGroupsOutput = {
  readonly applicationName?: string;
  readonly deploymentGroups?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListDeploymentGroupsOutput = Schema.Struct({
  applicationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  deploymentGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
          }),
        ),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDeploymentInstancesInput = {
  readonly deploymentId: string;
  readonly nextToken?: string;
  readonly instanceStatusFilter?: globalThis.ReadonlyArray<InstanceStatus>;
  readonly instanceTypeFilter?: globalThis.ReadonlyArray<InstanceType>;
};

export const ListDeploymentInstancesInput = Schema.Struct({
  deploymentId: Schema.String,
  nextToken: Schema.optionalKey(Schema.String),
  instanceStatusFilter: Schema.optionalKey(Schema.Array(InstanceStatus)),
  instanceTypeFilter: Schema.optionalKey(Schema.Array(InstanceType)),
});

export type ListDeploymentInstancesOutput = {
  readonly instancesList?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListDeploymentInstancesOutput = Schema.Struct({
  instancesList: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type InvalidDeploymentInstanceTypeException = {
  readonly message?: string;
};

export const InvalidDeploymentInstanceTypeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidInstanceStatusException = { readonly message?: string };

export const InvalidInstanceStatusException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidInstanceTypeException = { readonly message?: string };

export const InvalidInstanceTypeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTargetFilterNameException = { readonly message?: string };

export const InvalidTargetFilterNameException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListDeploymentTargetsInput = {
  readonly deploymentId: string;
  readonly nextToken?: string;
  readonly targetFilters?: TargetFilters;
};

export const ListDeploymentTargetsInput = Schema.Struct({
  deploymentId: Schema.String,
  nextToken: Schema.optionalKey(Schema.String),
  targetFilters: Schema.optionalKey(TargetFilters),
});

export type ListDeploymentTargetsOutput = {
  readonly targetIds?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListDeploymentTargetsOutput = Schema.Struct({
  targetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDeploymentsInput = {
  readonly applicationName?: string;
  readonly deploymentGroupName?: string;
  readonly externalId?: string;
  readonly includeOnlyStatuses?: globalThis.ReadonlyArray<DeploymentStatus>;
  readonly createTimeRange?: TimeRange;
  readonly nextToken?: string;
};

export const ListDeploymentsInput = Schema.Struct({
  applicationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  deploymentGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  externalId: Schema.optionalKey(Schema.String),
  includeOnlyStatuses: Schema.optionalKey(Schema.Array(DeploymentStatus)),
  createTimeRange: Schema.optionalKey(TimeRange),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDeploymentsOutput = {
  readonly deployments?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListDeploymentsOutput = Schema.Struct({
  deployments: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type InvalidExternalIdException = { readonly message?: string };

export const InvalidExternalIdException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTimeRangeException = { readonly message?: string };

export const InvalidTimeRangeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListGitHubAccountTokenNamesInput = { readonly nextToken?: string };

export const ListGitHubAccountTokenNamesInput = Schema.Struct({
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListGitHubAccountTokenNamesOutput = {
  readonly tokenNameList?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListGitHubAccountTokenNamesOutput = Schema.Struct({
  tokenNameList: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListOnPremisesInstancesInput = {
  readonly registrationStatus?: RegistrationStatus;
  readonly tagFilters?: globalThis.ReadonlyArray<TagFilter>;
  readonly nextToken?: string;
};

export const ListOnPremisesInstancesInput = Schema.Struct({
  registrationStatus: Schema.optionalKey(RegistrationStatus),
  tagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListOnPremisesInstancesOutput = {
  readonly instanceNames?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListOnPremisesInstancesOutput = Schema.Struct({
  instanceNames: Schema.optionalKey(Schema.Array(Schema.String)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type InvalidRegistrationStatusException = { readonly message?: string };

export const InvalidRegistrationStatusException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTagFilterException = { readonly message?: string };

export const InvalidTagFilterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListTagsForResourceInput = {
  readonly ResourceArn: string;
  readonly NextToken?: string;
};

export const ListTagsForResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1011).annotate({
      expected: "a string with at most 1011 code points",
    }),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsForResourceOutput = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly NextToken?: string;
};

export const ListTagsForResourceOutput = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ArnNotSupportedException = { readonly message?: string };

export const ArnNotSupportedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidArnException = { readonly message?: string };

export const InvalidArnException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceArnRequiredException = { readonly message?: string };

export const ResourceArnRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutLifecycleEventHookExecutionStatusInput = {
  readonly deploymentId?: string;
  readonly lifecycleEventHookExecutionId?: string;
  readonly status?: LifecycleEventStatus;
};

export const PutLifecycleEventHookExecutionStatusInput = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
  lifecycleEventHookExecutionId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(LifecycleEventStatus),
});

export type PutLifecycleEventHookExecutionStatusOutput = {
  readonly lifecycleEventHookExecutionId?: string;
};

export const PutLifecycleEventHookExecutionStatusOutput = Schema.Struct({
  lifecycleEventHookExecutionId: Schema.optionalKey(Schema.String),
});

export type InvalidLifecycleEventHookExecutionIdException = {
  readonly message?: string;
};

export const InvalidLifecycleEventHookExecutionIdException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidLifecycleEventHookExecutionStatusException = {
  readonly message?: string;
};

export const InvalidLifecycleEventHookExecutionStatusException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LifecycleEventAlreadyCompletedException = {
  readonly message?: string;
};

export const LifecycleEventAlreadyCompletedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RegisterApplicationRevisionInput = {
  readonly applicationName: string;
  readonly description?: string;
  readonly revision: RevisionLocation;
};

export const RegisterApplicationRevisionInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  description: Schema.optionalKey(Schema.String),
  revision: RevisionLocation,
});

export type RegisterOnPremisesInstanceInput = {
  readonly instanceName: string;
  readonly iamSessionArn?: string;
  readonly iamUserArn?: string;
};

export const RegisterOnPremisesInstanceInput = Schema.Struct({
  instanceName: Schema.String,
  iamSessionArn: Schema.optionalKey(Schema.String),
  iamUserArn: Schema.optionalKey(Schema.String),
});

export type IamArnRequiredException = { readonly message?: string };

export const IamArnRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IamSessionArnAlreadyRegisteredException = {
  readonly message?: string;
};

export const IamSessionArnAlreadyRegisteredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IamUserArnAlreadyRegisteredException = {
  readonly message?: string;
};

export const IamUserArnAlreadyRegisteredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IamUserArnRequiredException = { readonly message?: string };

export const IamUserArnRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InstanceNameAlreadyRegisteredException = {
  readonly message?: string;
};

export const InstanceNameAlreadyRegisteredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidIamSessionArnException = { readonly message?: string };

export const InvalidIamSessionArnException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidIamUserArnException = { readonly message?: string };

export const InvalidIamUserArnException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MultipleIamArnsProvidedException = { readonly message?: string };

export const MultipleIamArnsProvidedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RemoveTagsFromOnPremisesInstancesInput = {
  readonly tags: globalThis.ReadonlyArray<Tag>;
  readonly instanceNames: globalThis.ReadonlyArray<string>;
};

export const RemoveTagsFromOnPremisesInstancesInput = Schema.Struct({
  tags: Schema.Array(Tag),
  instanceNames: Schema.Array(Schema.String),
});

export type SkipWaitTimeForInstanceTerminationInput = {
  readonly deploymentId?: string;
};

export const SkipWaitTimeForInstanceTerminationInput = Schema.Struct({
  deploymentId: Schema.optionalKey(Schema.String),
});

export type StopDeploymentInput = {
  readonly deploymentId: string;
  readonly autoRollbackEnabled?: boolean;
};

export const StopDeploymentInput = Schema.Struct({
  deploymentId: Schema.String,
  autoRollbackEnabled: Schema.optionalKey(Schema.Boolean),
});

export type StopDeploymentOutput = {
  readonly status?: StopStatus;
  readonly statusMessage?: string;
};

export const StopDeploymentOutput = Schema.Struct({
  status: Schema.optionalKey(StopStatus),
  statusMessage: Schema.optionalKey(Schema.String),
});

export type TagResourceInput = {
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1011).annotate({
      expected: "a string with at most 1011 code points",
    }),
  ),
  Tags: Schema.Array(Tag),
});

export type UntagResourceInput = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1011).annotate({
      expected: "a string with at most 1011 code points",
    }),
  ),
  TagKeys: Schema.Array(Schema.String),
});

export type UpdateApplicationInput = {
  readonly applicationName?: string;
  readonly newApplicationName?: string;
};

export const UpdateApplicationInput = Schema.Struct({
  applicationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  newApplicationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
});

export type UpdateDeploymentGroupInput = {
  readonly applicationName: string;
  readonly currentDeploymentGroupName: string;
  readonly newDeploymentGroupName?: string;
  readonly deploymentConfigName?: string;
  readonly ec2TagFilters?: globalThis.ReadonlyArray<EC2TagFilter>;
  readonly onPremisesInstanceTagFilters?: globalThis.ReadonlyArray<TagFilter>;
  readonly autoScalingGroups?: globalThis.ReadonlyArray<string>;
  readonly serviceRoleArn?: string;
  readonly triggerConfigurations?: globalThis.ReadonlyArray<TriggerConfig>;
  readonly alarmConfiguration?: AlarmConfiguration;
  readonly autoRollbackConfiguration?: AutoRollbackConfiguration;
  readonly outdatedInstancesStrategy?: OutdatedInstancesStrategy;
  readonly deploymentStyle?: DeploymentStyle;
  readonly blueGreenDeploymentConfiguration?: BlueGreenDeploymentConfiguration;
  readonly loadBalancerInfo?: LoadBalancerInfo;
  readonly ec2TagSet?: EC2TagSet;
  readonly ecsServices?: globalThis.ReadonlyArray<ECSService>;
  readonly onPremisesTagSet?: OnPremisesTagSet;
  readonly ec2DeploymentOptions?: EC2DeploymentOptions;
  readonly terminationHookEnabled?: boolean;
};

export const UpdateDeploymentGroupInput = Schema.Struct({
  applicationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  currentDeploymentGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
      }),
    ),
  newDeploymentGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  deploymentConfigName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9+=,.@_-]*$",
        }),
      ),
  ),
  ec2TagFilters: Schema.optionalKey(Schema.Array(EC2TagFilter)),
  onPremisesInstanceTagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
  autoScalingGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  serviceRoleArn: Schema.optionalKey(Schema.String),
  triggerConfigurations: Schema.optionalKey(Schema.Array(TriggerConfig)),
  alarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
  outdatedInstancesStrategy: Schema.optionalKey(OutdatedInstancesStrategy),
  deploymentStyle: Schema.optionalKey(DeploymentStyle),
  blueGreenDeploymentConfiguration: Schema.optionalKey(
    BlueGreenDeploymentConfiguration,
  ),
  loadBalancerInfo: Schema.optionalKey(LoadBalancerInfo),
  ec2TagSet: Schema.optionalKey(EC2TagSet),
  ecsServices: Schema.optionalKey(Schema.Array(ECSService)),
  onPremisesTagSet: Schema.optionalKey(OnPremisesTagSet),
  ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
  terminationHookEnabled: Schema.optionalKey(Schema.Boolean),
});

export type UpdateDeploymentGroupOutput = {
  readonly hooksNotCleanedUp?: globalThis.ReadonlyArray<AutoScalingGroup>;
};

export const UpdateDeploymentGroupOutput = Schema.Struct({
  hooksNotCleanedUp: Schema.optionalKey(Schema.Array(AutoScalingGroup)),
});
