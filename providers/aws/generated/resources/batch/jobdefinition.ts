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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(Schema.String);

const Environment = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Environment" });

const ResourceInputItems_1 = Schema.Array(Environment);

const MountPoint = Schema.Struct({
  ContainerPath: Schema.optionalKey(Schema.String),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  SourceVolume: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MountPoint" });

const ResourceInputItems_2 = Schema.Array(MountPoint);

const Ulimit = Schema.Struct({
  HardLimit: Schema.Int,
  Name: Schema.String,
  SoftLimit: Schema.Int,
}).annotate({ identifier: "Ulimit" });

const ResourceInputItems_3 = Schema.Array(Ulimit);

const Host = Schema.Struct({
  SourcePath: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Host" });

const EFSAuthorizationConfig = Schema.Struct({
  AccessPointId: Schema.optionalKey(Schema.String),
  Iam: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EFSAuthorizationConfig" });

const EFSVolumeConfiguration = Schema.Struct({
  FileSystemId: Schema.String,
  RootDirectory: Schema.optionalKey(Schema.String),
  TransitEncryption: Schema.optionalKey(Schema.String),
  TransitEncryptionPort: Schema.optionalKey(Schema.Int),
  AuthorizationConfig: Schema.optionalKey(EFSAuthorizationConfig),
}).annotate({ identifier: "EFSVolumeConfiguration" });

const S3FilesVolumeConfiguration = Schema.Struct({
  FileSystemArn: Schema.String,
  RootDirectory: Schema.optionalKey(Schema.String),
  TransitEncryptionPort: Schema.optionalKey(Schema.Int),
  AccessPointArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3FilesVolumeConfiguration" });

const Volume = Schema.Struct({
  Host: Schema.optionalKey(Host),
  EfsVolumeConfiguration: Schema.optionalKey(EFSVolumeConfiguration),
  S3FilesVolumeConfiguration: Schema.optionalKey(S3FilesVolumeConfiguration),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Volume" });

const ResourceInputItems_4 = Schema.Array(Volume);

const ResourceRequirement = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ResourceRequirement" });

const ResourceInputItems_5 = Schema.Array(ResourceRequirement);

const Device = Schema.Struct({
  HostPath: Schema.optionalKey(Schema.String),
  ContainerPath: Schema.optionalKey(Schema.String),
  Permissions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "Device" });

const Tmpfs = Schema.Struct({
  ContainerPath: Schema.String,
  Size: Schema.Int,
  MountOptions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "Tmpfs" });

const LinuxParameters = Schema.Struct({
  Devices: Schema.optionalKey(Schema.Array(Device)),
  InitProcessEnabled: Schema.optionalKey(Schema.Boolean),
  MaxSwap: Schema.optionalKey(Schema.Int),
  Swappiness: Schema.optionalKey(Schema.Int),
  SharedMemorySize: Schema.optionalKey(Schema.Int),
  Tmpfs: Schema.optionalKey(Schema.Array(Tmpfs)),
}).annotate({ identifier: "LinuxParameters" });

const Secret = Schema.Struct({
  Name: Schema.String,
  ValueFrom: Schema.String,
}).annotate({ identifier: "Secret" });

const ResourceInputItems_6 = Schema.Array(Secret);

const LogConfiguration = Schema.Struct({
  LogDriver: Schema.String,
  Options: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  SecretOptions: Schema.optionalKey(ResourceInputItems_6),
}).annotate({ identifier: "LogConfiguration" });

const ResourceInputItems_7 = Schema.Array(Secret);

const NetworkConfiguration = Schema.Struct({
  AssignPublicIp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NetworkConfiguration" });

const ResourceInputProperties = Schema.Struct({
  PlatformVersion: Schema.optionalKey(Schema.String),
});

const EphemeralStorage = Schema.Struct({ SizeInGiB: Schema.Int }).annotate({
  identifier: "EphemeralStorage",
});

const RuntimePlatform = Schema.Struct({
  OperatingSystemFamily: Schema.optionalKey(Schema.String),
  CpuArchitecture: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RuntimePlatform" });

const RepositoryCredentials = Schema.Struct({
  CredentialsParameter: Schema.String,
}).annotate({ identifier: "RepositoryCredentials" });

const ContainerProperties = Schema.Struct({
  Command: Schema.optionalKey(ResourceInputItems),
  Environment: Schema.optionalKey(ResourceInputItems_1),
  Image: Schema.String,
  JobRoleArn: Schema.optionalKey(Schema.String),
  Memory: Schema.optionalKey(Schema.Int),
  MountPoints: Schema.optionalKey(ResourceInputItems_2),
  Privileged: Schema.optionalKey(Schema.Boolean),
  ReadonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
  Ulimits: Schema.optionalKey(ResourceInputItems_3),
  User: Schema.optionalKey(Schema.String),
  Vcpus: Schema.optionalKey(Schema.Int),
  Volumes: Schema.optionalKey(ResourceInputItems_4),
  ResourceRequirements: Schema.optionalKey(ResourceInputItems_5),
  LinuxParameters: Schema.optionalKey(LinuxParameters),
  LogConfiguration: Schema.optionalKey(LogConfiguration),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  Secrets: Schema.optionalKey(ResourceInputItems_7),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  FargatePlatformConfiguration: Schema.optionalKey(ResourceInputProperties),
  EphemeralStorage: Schema.optionalKey(EphemeralStorage),
  RuntimePlatform: Schema.optionalKey(RuntimePlatform),
  RepositoryCredentials: Schema.optionalKey(RepositoryCredentials),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ContainerProperties" });

const ResourceInputItems_8 = Schema.Array(Schema.String);

const ResourceInputItems_9 = Schema.Array(Environment);

const TaskContainerDependency = Schema.Struct({
  ContainerName: Schema.String,
  Condition: Schema.String,
}).annotate({ identifier: "TaskContainerDependency" });

const ResourceInputItems_10 = Schema.Array(TaskContainerDependency);

const ResourceInputItems_11 = Schema.Array(MountPoint);

const ResourceInputItems_12 = Schema.Array(Ulimit);

const ResourceInputItems_13 = Schema.Array(Secret);

const ResourceInputItems_14 = Schema.Array(ResourceRequirement);

const TaskContainerProperties = Schema.Struct({
  Command: Schema.optionalKey(ResourceInputItems_8),
  Environment: Schema.optionalKey(ResourceInputItems_9),
  DependsOn: Schema.optionalKey(ResourceInputItems_10),
  Name: Schema.optionalKey(Schema.String),
  Image: Schema.String,
  LinuxParameters: Schema.optionalKey(LinuxParameters),
  LogConfiguration: Schema.optionalKey(LogConfiguration),
  MountPoints: Schema.optionalKey(ResourceInputItems_11),
  Essential: Schema.optionalKey(Schema.Boolean),
  Privileged: Schema.optionalKey(Schema.Boolean),
  ReadonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
  Ulimits: Schema.optionalKey(ResourceInputItems_12),
  User: Schema.optionalKey(Schema.String),
  Secrets: Schema.optionalKey(ResourceInputItems_13),
  RepositoryCredentials: Schema.optionalKey(RepositoryCredentials),
  ResourceRequirements: Schema.optionalKey(ResourceInputItems_14),
  FirelensConfiguration: Schema.optionalKey(
    Schema.Struct({
      Type: Schema.String,
      Options: Schema.optionalKey(
        Schema.Record(
          Schema.String.check(resourcePattern_1),
          Schema.Union([
            Schema.String,
            ResourceOutputSchema(Schema.String).annotate({
              expected: "ResourceOutput",
            }),
          ]),
        ),
      ),
    }),
  ),
  StopTimeout: Schema.optionalKey(Schema.Int),
  StartTimeout: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "TaskContainerProperties" });

const ResourceInputItems_15 = Schema.Array(Volume);

const EcsTaskProperties = Schema.Struct({
  Containers: Schema.optionalKey(Schema.Array(TaskContainerProperties)),
  EphemeralStorage: Schema.optionalKey(EphemeralStorage),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  RuntimePlatform: Schema.optionalKey(RuntimePlatform),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  Volumes: Schema.optionalKey(ResourceInputItems_15),
  PidMode: Schema.optionalKey(Schema.String),
  IpcMode: Schema.optionalKey(Schema.String),
  PlatformVersion: Schema.optionalKey(Schema.String),
  TaskRoleArn: Schema.optionalKey(Schema.String),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EcsTaskProperties" });

const EcsProperties = Schema.Struct({
  TaskProperties: Schema.Array(EcsTaskProperties),
}).annotate({ identifier: "EcsProperties" });

const ResourceInputItems_16 = Schema.Array(Schema.String);

const ResourceInputItems_17 = Schema.Array(Environment);

const ResourceInputItems_18 = Schema.Array(MountPoint);

const ResourceInputItems_19 = Schema.Array(Ulimit);

const ResourceInputItems_20 = Schema.Array(Volume);

const ResourceInputItems_21 = Schema.Array(ResourceRequirement);

const ResourceInputItems_22 = Schema.Array(Secret);

const MultiNodeContainerProperties = Schema.Struct({
  Command: Schema.optionalKey(ResourceInputItems_16),
  Environment: Schema.optionalKey(ResourceInputItems_17),
  Image: Schema.String,
  JobRoleArn: Schema.optionalKey(Schema.String),
  Memory: Schema.optionalKey(Schema.Int),
  MountPoints: Schema.optionalKey(ResourceInputItems_18),
  Privileged: Schema.optionalKey(Schema.Boolean),
  ReadonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
  Ulimits: Schema.optionalKey(ResourceInputItems_19),
  User: Schema.optionalKey(Schema.String),
  Vcpus: Schema.optionalKey(Schema.Int),
  Volumes: Schema.optionalKey(ResourceInputItems_20),
  InstanceType: Schema.optionalKey(Schema.String),
  ResourceRequirements: Schema.optionalKey(ResourceInputItems_21),
  LinuxParameters: Schema.optionalKey(LinuxParameters),
  LogConfiguration: Schema.optionalKey(LogConfiguration),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  Secrets: Schema.optionalKey(ResourceInputItems_22),
  EphemeralStorage: Schema.optionalKey(EphemeralStorage),
  RuntimePlatform: Schema.optionalKey(RuntimePlatform),
  RepositoryCredentials: Schema.optionalKey(RepositoryCredentials),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MultiNodeContainerProperties" });

const ResourceInputItems_23 = Schema.Array(Volume);

const MultiNodeEcsTaskProperties = Schema.Struct({
  Containers: Schema.optionalKey(Schema.Array(TaskContainerProperties)),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  Volumes: Schema.optionalKey(ResourceInputItems_23),
  PidMode: Schema.optionalKey(Schema.String),
  IpcMode: Schema.optionalKey(Schema.String),
  TaskRoleArn: Schema.optionalKey(Schema.String),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MultiNodeEcsTaskProperties" });

const MultiNodeEcsProperties = Schema.Struct({
  TaskProperties: Schema.Array(MultiNodeEcsTaskProperties),
}).annotate({ identifier: "MultiNodeEcsProperties" });

const ResourceInputItems_24 = Schema.Array(Schema.String);

const ResourceInputItems_25 = Schema.Array(Schema.String);

const EksContainerEnvironmentVariable = Schema.Struct({
  Name: Schema.String,
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EksContainerEnvironmentVariable" });

const ResourceInputItems_26 = Schema.Array(EksContainerEnvironmentVariable);

const EksContainerResourceRequirements = Schema.Struct({
  Limits: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  Requests: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
}).annotate({ identifier: "EksContainerResourceRequirements" });

const EksContainerVolumeMount = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  MountPath: Schema.optionalKey(Schema.String),
  SubPath: Schema.optionalKey(Schema.String),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EksContainerVolumeMount" });

const ResourceInputItems_27 = Schema.Array(EksContainerVolumeMount);

const EksContainerSecurityContext = Schema.Struct({
  RunAsUser: Schema.optionalKey(Schema.Int),
  RunAsGroup: Schema.optionalKey(Schema.Int),
  Privileged: Schema.optionalKey(Schema.Boolean),
  AllowPrivilegeEscalation: Schema.optionalKey(Schema.Boolean),
  ReadOnlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
  RunAsNonRoot: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EksContainerSecurityContext" });

const EksContainer = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Image: Schema.String,
  ImagePullPolicy: Schema.optionalKey(Schema.String),
  Command: Schema.optionalKey(ResourceInputItems_24),
  Args: Schema.optionalKey(ResourceInputItems_25),
  Env: Schema.optionalKey(ResourceInputItems_26),
  Resources: Schema.optionalKey(EksContainerResourceRequirements),
  VolumeMounts: Schema.optionalKey(ResourceInputItems_27),
  SecurityContext: Schema.optionalKey(EksContainerSecurityContext),
}).annotate({ identifier: "EksContainer" });

const EksHostPath = Schema.Struct({
  Path: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EksHostPath" });

const EksEmptyDir = Schema.Struct({
  Medium: Schema.optionalKey(Schema.String),
  SizeLimit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EksEmptyDir" });

const EksSecret = Schema.Struct({
  SecretName: Schema.String,
  Optional: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EksSecret" });

const EksPersistentVolumeClaim = Schema.Struct({
  ClaimName: Schema.String,
  ReadOnly: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EksPersistentVolumeClaim" });

const EksVolume = Schema.Struct({
  Name: Schema.String,
  HostPath: Schema.optionalKey(EksHostPath),
  EmptyDir: Schema.optionalKey(EksEmptyDir),
  Secret: Schema.optionalKey(EksSecret),
  PersistentVolumeClaim: Schema.optionalKey(EksPersistentVolumeClaim),
}).annotate({ identifier: "EksVolume" });

const ResourceInputItems_28 = Schema.Array(EksVolume);

const ImagePullSecret = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ImagePullSecret" });

const ResourceInputItems_29 = Schema.Array(ImagePullSecret);

const EksMetadata = Schema.Struct({
  Labels: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  Annotations: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  Namespace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EksMetadata" });

const EksPodProperties = Schema.Struct({
  ServiceAccountName: Schema.optionalKey(Schema.String),
  HostNetwork: Schema.optionalKey(Schema.Boolean),
  DnsPolicy: Schema.optionalKey(Schema.String),
  InitContainers: Schema.optionalKey(Schema.Array(EksContainer)),
  Containers: Schema.optionalKey(Schema.Array(EksContainer)),
  Volumes: Schema.optionalKey(ResourceInputItems_28),
  ImagePullSecrets: Schema.optionalKey(ResourceInputItems_29),
  Metadata: Schema.optionalKey(EksMetadata),
  ShareProcessNamespace: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EksPodProperties" });

const EksProperties = Schema.Struct({
  PodProperties: Schema.optionalKey(EksPodProperties),
}).annotate({ identifier: "EksProperties" });

const ConsumableResourceRequirement = Schema.Struct({
  ConsumableResource: Schema.String.annotate({
    description:
      "The ARN of the consumable resource the job definition should consume.",
  }).check(resourcePattern_2),
  Quantity: Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
}).annotate({ identifier: "ConsumableResourceRequirement" });

const ConsumableResourceProperties = Schema.Struct({
  ConsumableResourceList: Schema.Array(ConsumableResourceRequirement).check(
    Schema.isUnique(),
  ),
}).annotate({ identifier: "ConsumableResourceProperties" });

const ResourceInputItems_30 = Schema.Array(Schema.String);

const NodeRangeProperty = Schema.Struct({
  TargetNodes: Schema.String,
  Container: Schema.optionalKey(MultiNodeContainerProperties),
  EcsProperties: Schema.optionalKey(MultiNodeEcsProperties),
  EksProperties: Schema.optionalKey(EksProperties),
  ConsumableResourceProperties: Schema.optionalKey(
    ConsumableResourceProperties,
  ),
  InstanceTypes: Schema.optionalKey(ResourceInputItems_30),
}).annotate({ identifier: "NodeRangeProperty" });

const NodeProperties = Schema.Struct({
  NumNodes: Schema.Int,
  MainNode: Schema.Int,
  NodeRangeProperties: Schema.Array(NodeRangeProperty),
}).annotate({ identifier: "NodeProperties" });

const ResourceInputItems_31 = Schema.Array(Schema.String);

const EvaluateOnExit = Schema.Struct({
  OnExitCode: Schema.optionalKey(Schema.String),
  OnStatusReason: Schema.optionalKey(Schema.String),
  OnReason: Schema.optionalKey(Schema.String),
  Action: Schema.String,
}).annotate({ identifier: "EvaluateOnExit" });

const RetryStrategy = Schema.Struct({
  Attempts: Schema.optionalKey(Schema.Int),
  EvaluateOnExit: Schema.optionalKey(Schema.Array(EvaluateOnExit)),
}).annotate({ identifier: "RetryStrategy" });

const ResourceRetentionPolicy = Schema.Struct({
  SkipDeregisterOnUpdate: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ResourceRetentionPolicy" });

const JobTimeout = Schema.Struct({
  AttemptDurationSeconds: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "JobTimeout" });

const LogConfiguration_1 = Schema.Struct({
  LogDriver: Schema.String,
  Options: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  SecretOptions: Schema.optionalKey(ResourceInputItems_6),
}).annotate({ identifier: "LogConfiguration_1" });

const ContainerProperties_1 = Schema.Struct({
  Command: Schema.optionalKey(ResourceInputItems),
  Environment: Schema.optionalKey(ResourceInputItems_1),
  Image: Schema.String,
  JobRoleArn: Schema.optionalKey(Schema.String),
  Memory: Schema.optionalKey(Schema.Int),
  MountPoints: Schema.optionalKey(ResourceInputItems_2),
  Privileged: Schema.optionalKey(Schema.Boolean),
  ReadonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
  Ulimits: Schema.optionalKey(ResourceInputItems_3),
  User: Schema.optionalKey(Schema.String),
  Vcpus: Schema.optionalKey(Schema.Int),
  Volumes: Schema.optionalKey(ResourceInputItems_4),
  ResourceRequirements: Schema.optionalKey(ResourceInputItems_5),
  LinuxParameters: Schema.optionalKey(LinuxParameters),
  LogConfiguration: Schema.optionalKey(LogConfiguration_1),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  Secrets: Schema.optionalKey(ResourceInputItems_7),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  FargatePlatformConfiguration: Schema.optionalKey(ResourceInputProperties),
  EphemeralStorage: Schema.optionalKey(EphemeralStorage),
  RuntimePlatform: Schema.optionalKey(RuntimePlatform),
  RepositoryCredentials: Schema.optionalKey(RepositoryCredentials),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ContainerProperties_1" });

const TaskContainerProperties_1 = Schema.Struct({
  Command: Schema.optionalKey(ResourceInputItems_8),
  Environment: Schema.optionalKey(ResourceInputItems_9),
  DependsOn: Schema.optionalKey(ResourceInputItems_10),
  Name: Schema.optionalKey(Schema.String),
  Image: Schema.String,
  LinuxParameters: Schema.optionalKey(LinuxParameters),
  LogConfiguration: Schema.optionalKey(LogConfiguration_1),
  MountPoints: Schema.optionalKey(ResourceInputItems_11),
  Essential: Schema.optionalKey(Schema.Boolean),
  Privileged: Schema.optionalKey(Schema.Boolean),
  ReadonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
  Ulimits: Schema.optionalKey(ResourceInputItems_12),
  User: Schema.optionalKey(Schema.String),
  Secrets: Schema.optionalKey(ResourceInputItems_13),
  RepositoryCredentials: Schema.optionalKey(RepositoryCredentials),
  ResourceRequirements: Schema.optionalKey(ResourceInputItems_14),
  FirelensConfiguration: Schema.optionalKey(
    Schema.Struct({
      Type: Schema.String,
      Options: Schema.optionalKey(
        Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
      ),
    }),
  ),
  StopTimeout: Schema.optionalKey(Schema.Int),
  StartTimeout: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "TaskContainerProperties_1" });

const EcsTaskProperties_1 = Schema.Struct({
  Containers: Schema.optionalKey(Schema.Array(TaskContainerProperties_1)),
  EphemeralStorage: Schema.optionalKey(EphemeralStorage),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  RuntimePlatform: Schema.optionalKey(RuntimePlatform),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  Volumes: Schema.optionalKey(ResourceInputItems_15),
  PidMode: Schema.optionalKey(Schema.String),
  IpcMode: Schema.optionalKey(Schema.String),
  PlatformVersion: Schema.optionalKey(Schema.String),
  TaskRoleArn: Schema.optionalKey(Schema.String),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EcsTaskProperties_1" });

const EcsProperties_1 = Schema.Struct({
  TaskProperties: Schema.Array(EcsTaskProperties_1),
}).annotate({ identifier: "EcsProperties_1" });

const MultiNodeContainerProperties_1 = Schema.Struct({
  Command: Schema.optionalKey(ResourceInputItems_16),
  Environment: Schema.optionalKey(ResourceInputItems_17),
  Image: Schema.String,
  JobRoleArn: Schema.optionalKey(Schema.String),
  Memory: Schema.optionalKey(Schema.Int),
  MountPoints: Schema.optionalKey(ResourceInputItems_18),
  Privileged: Schema.optionalKey(Schema.Boolean),
  ReadonlyRootFilesystem: Schema.optionalKey(Schema.Boolean),
  Ulimits: Schema.optionalKey(ResourceInputItems_19),
  User: Schema.optionalKey(Schema.String),
  Vcpus: Schema.optionalKey(Schema.Int),
  Volumes: Schema.optionalKey(ResourceInputItems_20),
  InstanceType: Schema.optionalKey(Schema.String),
  ResourceRequirements: Schema.optionalKey(ResourceInputItems_21),
  LinuxParameters: Schema.optionalKey(LinuxParameters),
  LogConfiguration: Schema.optionalKey(LogConfiguration_1),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  Secrets: Schema.optionalKey(ResourceInputItems_22),
  EphemeralStorage: Schema.optionalKey(EphemeralStorage),
  RuntimePlatform: Schema.optionalKey(RuntimePlatform),
  RepositoryCredentials: Schema.optionalKey(RepositoryCredentials),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MultiNodeContainerProperties_1" });

const MultiNodeEcsTaskProperties_1 = Schema.Struct({
  Containers: Schema.optionalKey(Schema.Array(TaskContainerProperties_1)),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  Volumes: Schema.optionalKey(ResourceInputItems_23),
  PidMode: Schema.optionalKey(Schema.String),
  IpcMode: Schema.optionalKey(Schema.String),
  TaskRoleArn: Schema.optionalKey(Schema.String),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MultiNodeEcsTaskProperties_1" });

const MultiNodeEcsProperties_1 = Schema.Struct({
  TaskProperties: Schema.Array(MultiNodeEcsTaskProperties_1),
}).annotate({ identifier: "MultiNodeEcsProperties_1" });

const EksContainerResourceRequirements_1 = Schema.Struct({
  Limits: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  Requests: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
}).annotate({ identifier: "EksContainerResourceRequirements_1" });

const EksContainer_1 = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Image: Schema.String,
  ImagePullPolicy: Schema.optionalKey(Schema.String),
  Command: Schema.optionalKey(ResourceInputItems_24),
  Args: Schema.optionalKey(ResourceInputItems_25),
  Env: Schema.optionalKey(ResourceInputItems_26),
  Resources: Schema.optionalKey(EksContainerResourceRequirements_1),
  VolumeMounts: Schema.optionalKey(ResourceInputItems_27),
  SecurityContext: Schema.optionalKey(EksContainerSecurityContext),
}).annotate({ identifier: "EksContainer_1" });

const EksMetadata_1 = Schema.Struct({
  Labels: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  Annotations: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  Namespace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EksMetadata_1" });

const EksPodProperties_1 = Schema.Struct({
  ServiceAccountName: Schema.optionalKey(Schema.String),
  HostNetwork: Schema.optionalKey(Schema.Boolean),
  DnsPolicy: Schema.optionalKey(Schema.String),
  InitContainers: Schema.optionalKey(Schema.Array(EksContainer_1)),
  Containers: Schema.optionalKey(Schema.Array(EksContainer_1)),
  Volumes: Schema.optionalKey(ResourceInputItems_28),
  ImagePullSecrets: Schema.optionalKey(ResourceInputItems_29),
  Metadata: Schema.optionalKey(EksMetadata_1),
  ShareProcessNamespace: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EksPodProperties_1" });

const EksProperties_1 = Schema.Struct({
  PodProperties: Schema.optionalKey(EksPodProperties_1),
}).annotate({ identifier: "EksProperties_1" });

const NodeRangeProperty_1 = Schema.Struct({
  TargetNodes: Schema.String,
  Container: Schema.optionalKey(MultiNodeContainerProperties_1),
  EcsProperties: Schema.optionalKey(MultiNodeEcsProperties_1),
  EksProperties: Schema.optionalKey(EksProperties_1),
  ConsumableResourceProperties: Schema.optionalKey(
    ConsumableResourceProperties,
  ),
  InstanceTypes: Schema.optionalKey(ResourceInputItems_30),
}).annotate({ identifier: "NodeRangeProperty_1" });

const NodeProperties_1 = Schema.Struct({
  NumNodes: Schema.Int,
  MainNode: Schema.Int,
  NodeRangeProperties: Schema.Array(NodeRangeProperty_1),
}).annotate({ identifier: "NodeProperties_1" });

export type AWSJobDefinitionProps = typeof AWSJobDefinitionPropsSchema.Type;

export const AWSJobDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "batch",
    resource: "jobdefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["JobDefinitionName"]],
    },
    primaryIdentifier: ["/properties/JobDefinitionName"],
  });

export const AWSJobDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ContainerProperties: Schema.optionalKey(ContainerProperties),
    EcsProperties: Schema.optionalKey(EcsProperties),
    NodeProperties: Schema.optionalKey(NodeProperties),
    JobDefinitionName: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(128)),
    ),
    SchedulingPriority: Schema.optionalKey(Schema.Int),
    Parameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
    PlatformCapabilities: Schema.optionalKey(ResourceInputItems_31),
    PropagateTags: Schema.optionalKey(Schema.Boolean),
    RetryStrategy: Schema.optionalKey(RetryStrategy),
    ResourceRetentionPolicy: Schema.optionalKey(ResourceRetentionPolicy),
    Timeout: Schema.optionalKey(JobTimeout),
    Type: Schema.String,
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ),
    EksProperties: Schema.optionalKey(EksProperties),
    ConsumableResourceProperties: Schema.optionalKey(
      ConsumableResourceProperties,
    ),
  }),
  AWSJobDefinitionResourceSchema,
);

export type AWSJobDefinitionOutputs = typeof AWSJobDefinitionOutputsSchema.Type;

export const AWSJobDefinitionOutputsSchema = Schema.Struct({
  JobDefinitionArn: Schema.optionalKey(Schema.String),
  JobDefinitionName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128)),
  ),
});

export type AWSJobDefinitionRequest = typeof AWSJobDefinitionRequestSchema.Type;

export const AWSJobDefinitionRequestSchema = Schema.Struct({
  ContainerProperties: Schema.optionalKey(ContainerProperties_1),
  EcsProperties: Schema.optionalKey(EcsProperties_1),
  NodeProperties: Schema.optionalKey(NodeProperties_1),
  JobDefinitionName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128)),
  ),
  SchedulingPriority: Schema.optionalKey(Schema.Int),
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  PlatformCapabilities: Schema.optionalKey(ResourceInputItems_31),
  PropagateTags: Schema.optionalKey(Schema.Boolean),
  RetryStrategy: Schema.optionalKey(RetryStrategy),
  ResourceRetentionPolicy: Schema.optionalKey(ResourceRetentionPolicy),
  Timeout: Schema.optionalKey(JobTimeout),
  Type: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
  EksProperties: Schema.optionalKey(EksProperties_1),
  ConsumableResourceProperties: Schema.optionalKey(
    ConsumableResourceProperties,
  ),
});

/**
 * The AWSJobDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSJobDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("batch"),
  resource: Schema.tag("jobdefinition"),
});

/**
 * The AWSJobDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSJobDefinitionResource<
  Props = AWSJobDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSJobDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The JobDefinitionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get JobDefinitionArn() {
    return this.readOutput(
      "JobDefinitionArn",
      Schema.requiredKey(AWSJobDefinitionOutputsSchema.fields.JobDefinitionArn),
    );
  }
  /**
   * The JobDefinitionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get JobDefinitionName() {
    return this.readOutput(
      "JobDefinitionName",
      Schema.requiredKey(
        AWSJobDefinitionOutputsSchema.fields.JobDefinitionName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSJobDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSJobDefinitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSJobDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSJobDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSJobDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSJobDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSJobDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSJobDefinitionResource(fields);
}

/**
 * The AWSJobDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSJobDefinition = Effect.fn("AWSJobDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSJobDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSJobDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSJobDefinitionResourceTypeSchema,
      {
        propsSchema: AWSJobDefinitionPropsSchema,
        requestSchema: AWSJobDefinitionRequestSchema,
        outputsSchema: AWSJobDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSJobDefinitionResource =
      createAWSJobDefinitionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
