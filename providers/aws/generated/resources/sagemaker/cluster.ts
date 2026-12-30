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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[-0-9a-zA-Z]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9:/_-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^\\/(?!\\/)(?!.*\\/$)[a-zA-Z0-9._-]+(\\/[a-zA-Z0-9._-]+)*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^([A-Za-z0-9_-]{1,8})$", "u"),
);

const resourcePattern_7 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[\\S\\s]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^ami-[0-9a-fA-F]{8,17}|default$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("(?!\\s*$).+", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("INSTANCE_COUNT|CAPACITY_PERCENTAGE", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp(
    "cron\\((?:[0-5][0-9]|[0-9]|) (?:[01][0-9]|2[0-3]|[0-9]) (?:[1-9]|0[1-9]|[12][0-9]|3[01]|\\?) (?:[1-9]|0[1-9]|1[0-2]|\\*|\\*\\/(?:[1-9]|1[0-2])|) (?:MON|TUE|WED|THU|FRI|SAT|SUN|[1-7]|\\?|L|(?:[1-7]#[1-5])|(?:[1-7]L)) (?:20[2-9][0-9]|\\*|)\\)",
    "u",
  ),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:training-plan\\/.*$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:cluster\\/[a-z0-9]{12}$",
    "u",
  ),
);

const VpcConfig = Schema.Struct({
  Subnets: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_1),
  )
    .annotate({
      description:
        "The ID of the subnets in the VPC to which you want to connect your training job or model.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(16)),
  SecurityGroupIds: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_1),
  )
    .annotate({
      description:
        "The VPC security group IDs, in the form sg-xxxxxxxx. Specify the security groups for the VPC that is specified in the Subnets field.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
}).annotate({
  description:
    "Specifies an Amazon Virtual Private Cloud (VPC) that your SageMaker jobs, hosted models, and compute resources have access to. You can control access to and from your resources by configuring a VPC.",
  identifier: "VpcConfig",
});

const ResourceInputAlternatives = Schema.Literals([
  "Automatic",
  "None",
]).annotate({
  description:
    "If node auto-recovery is set to true, faulty nodes will be replaced or rebooted when a failure is detected. If set to false, nodes will be labelled when a fault is detected.",
});

const ClusterSlurmConfig = Schema.Struct({
  PartitionNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "The name of a Slurm partition.",
      }).check(Schema.isMaxCodePoints(1024), resourcePattern_2),
    )
      .annotate({
        description:
          "The Slurm partitions that this instance group belongs to. Maximum of 1 partition.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(1)),
  ),
  NodeType: Schema.Literals(["Controller", "Login", "Compute"]).annotate({
    description: "The type of Slurm node for this instance group.",
  }),
}).annotate({
  description: "Slurm configuration for the instance group.",
  identifier: "ClusterSlurmConfig",
});

const ClusterSpotOptions = Schema.Record(Schema.String, Schema.Never).annotate({
  description: "Options for Spot capacity",
  identifier: "ClusterSpotOptions",
});

const ClusterOnDemandOptions = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Options for OnDemand capacity",
  identifier: "ClusterOnDemandOptions",
});

const ClusterCapacityRequirements = Schema.Struct({
  Spot: Schema.optionalKey(ClusterSpotOptions),
  OnDemand: Schema.optionalKey(ClusterOnDemandOptions),
}).annotate({
  description:
    "Specifies the capacity requirements configuration for an instance group",
  identifier: "ClusterCapacityRequirements",
});

const InstanceGroupName = Schema.String.annotate({
  description:
    "The name of the instance group of a SageMaker HyperPod cluster.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(63),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "InstanceGroupName",
  }),
);

const ClusterEbsVolumeConfig = Schema.Struct({
  VolumeSizeInGB: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size in gigabytes (GB) of the additional EBS volume to be attached to the instances in the SageMaker HyperPod cluster instance group. The additional EBS volume is attached to each instance within the SageMaker HyperPod cluster instance group and mounted to /opt/sagemaker.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(16384),
    ),
  ),
  VolumeKmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  ),
  RootVolume: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    "Defines the configuration for attaching additional Amazon Elastic Block Store (EBS) volumes to the instances in the SageMaker HyperPod cluster instance group. The additional EBS volume is attached to each instance within the SageMaker HyperPod cluster instance group and mounted to /opt/sagemaker.",
  identifier: "ClusterEbsVolumeConfig",
});

const ClusterFsxLustreConfig = Schema.Struct({
  MountPath: Schema.optionalKey(
    Schema.String.annotate({
      description: "The mount path for the FSx for Lustre file system.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_4,
    ),
  ),
  DnsName: Schema.String.annotate({
    description: "The DNS name of the FSx for Lustre file system.",
  }).check(
    Schema.isMinCodePoints(16),
    Schema.isMaxCodePoints(275),
    resourcePattern_5,
  ),
  MountName: Schema.String.annotate({
    description: "The mount name of the FSx for Lustre file system.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(8), resourcePattern_6),
}).annotate({
  description:
    "Configuration for mounting an Amazon FSx Lustre file system to the instances in the SageMaker HyperPod cluster instance group.",
  identifier: "ClusterFsxLustreConfig",
});

const ClusterFsxOpenZfsConfig = Schema.Struct({
  MountPath: Schema.optionalKey(
    Schema.String.annotate({
      description: "The mount path for the FSx for OpenZFS file system.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_4,
    ),
  ),
  DnsName: Schema.String.annotate({
    description: "The DNS name of the FSx for OpenZFS file system.",
  }).check(
    Schema.isMinCodePoints(16),
    Schema.isMaxCodePoints(275),
    resourcePattern_5,
  ),
}).annotate({
  description:
    "Configuration for mounting an Amazon FSx OpenZFS file system to the instances in the SageMaker HyperPod cluster instance group.",
  identifier: "ClusterFsxOpenZfsConfig",
});

const ClusterInstanceStorageConfig = Schema.Union(
  [
    Schema.Struct({
      EbsVolumeConfig: Schema.optionalKey(ClusterEbsVolumeConfig),
    }).annotate({
      description:
        "Defines the configuration for attaching additional storage to the instances in the SageMaker HyperPod cluster instance group.",
    }),
    Schema.Struct({
      FsxLustreConfig: Schema.optionalKey(ClusterFsxLustreConfig),
    }).annotate({
      description:
        "Defines the configuration for attaching additional storage to the instances in the SageMaker HyperPod cluster instance group.",
    }),
    Schema.Struct({
      FsxOpenZfsConfig: Schema.optionalKey(ClusterFsxOpenZfsConfig),
    }).annotate({
      description:
        "Defines the configuration for attaching additional storage to the instances in the SageMaker HyperPod cluster instance group.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ClusterInstanceStorageConfig" });

const ClusterInstanceStorageConfigs = Schema.Array(ClusterInstanceStorageConfig)
  .annotate({
    description: "The instance storage configuration for the instance group.",
  })
  .check(
    Schema.isMaxLength(4).annotate({
      expected: "a value with a length of at most 4",
      identifier: "ClusterInstanceStorageConfigs",
    }),
  );

const ClusterKubernetesLabels = Schema.Record(
  Schema.String.check(resourcePattern_7),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({
  description: "A map of Kubernetes labels to apply to cluster nodes.",
  identifier: "ClusterKubernetesLabels",
});

const ClusterKubernetesTaint = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value of the taint." }),
  ),
  Effect: Schema.Literals([
    "NoSchedule",
    "PreferNoSchedule",
    "NoExecute",
  ]).annotate({ description: "The effect of the taint." }),
  Key: Schema.String.annotate({ description: "The key of the taint." }),
}).annotate({
  description: "A Kubernetes taint to apply to cluster nodes.",
  identifier: "ClusterKubernetesTaint",
});

const ClusterKubernetesTaints = Schema.Array(ClusterKubernetesTaint)
  .annotate({
    description:
      "A list of Kubernetes taints to apply to cluster nodes. Maximum of 50 taints.",
  })
  .check(
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "ClusterKubernetesTaints",
    }),
  );

const ClusterKubernetesConfig = Schema.Struct({
  Labels: Schema.optionalKey(ClusterKubernetesLabels),
  Taints: Schema.optionalKey(ClusterKubernetesTaints),
}).annotate({
  description:
    "Kubernetes configuration for cluster nodes including labels and taints.",
  identifier: "ClusterKubernetesConfig",
});

const ClusterNetworkInterface = Schema.Struct({
  InterfaceType: Schema.Literals(["efa", "efa-only"]).annotate({
    description: "The type of network interface.",
  }),
}).annotate({
  description:
    "Specifies the network interface configuration for the instance group.",
  identifier: "ClusterNetworkInterface",
});

const ClusterLifeCycleConfig = Schema.Struct({
  OnInitComplete: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The file name of the extension script under SourceS3Uri. This script runs after HyperPod configures the default software on the instance. Mutually exclusive with OnCreate.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_8,
    ),
  ),
  SourceS3Uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An Amazon S3 bucket path where your lifecycle scripts are stored.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_9),
  ),
  OnCreate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The file name of the entrypoint script of lifecycle scripts under SourceS3Uri. This entrypoint script runs during cluster creation. Mutually exclusive with OnInitComplete.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_8,
    ),
  ),
}).annotate({
  description:
    "The lifecycle configuration for a SageMaker HyperPod cluster. When omitted, the instance group uses Bootstrap mode. When provided with SourceS3Uri and OnCreate, uses Customer Managed mode. When provided with SourceS3Uri and OnInitComplete, uses Extended mode.",
  identifier: "ClusterLifeCycleConfig",
});

const DeepHealthCheckType = Schema.Literals([
  "InstanceStress",
  "InstanceConnectivity",
]).annotate({
  description:
    "The type of deep health check(s) to be performed on the instances in the SageMaker HyperPod cluster instance group.",
  identifier: "DeepHealthCheckType",
});

const OnStartDeepHealthChecks = Schema.Array(DeepHealthCheckType).annotate({
  description:
    "Nodes will undergo advanced stress test to detect and replace faulty instances, based on the type of deep health check(s) passed in.",
  identifier: "OnStartDeepHealthChecks",
});

const ImageId = Schema.String.annotate({
  description:
    "AMI Id to be used for launching EC2 instances - HyperPodPublicAmiId or CustomAmiId",
}).check(
  Schema.isMinCodePoints(7),
  Schema.isMaxCodePoints(21),
  resourcePattern_10.annotate({
    expected: "a string matching the RegExp ^ami-[0-9a-fA-F]{8,17}|default$",
    identifier: "ImageId",
  }),
);

const AlarmDetails = Schema.Struct({
  AlarmName: Schema.String.annotate({
    description: "The name of the alarm.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_11,
  ),
}).annotate({
  description: "The details of the alarm to monitor during the AMI update.",
  identifier: "AlarmDetails",
});

const AutoRollbackConfiguration = Schema.Array(AlarmDetails).annotate({
  description:
    "An array that contains the alarms that SageMaker monitors to know whether to roll back the AMI update.",
  identifier: "AutoRollbackConfiguration",
});

const CapacitySizeConfig = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "Specifies whether SageMaker should process the update by amount or percentage of instances.",
  }).check(resourcePattern_12),
  Value: Schema.Number.annotate({
    description:
      "Specifies the amount or percentage of instances SageMaker updates at a time.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
}).annotate({
  description:
    "The configuration of the size measurements of the AMI update. Using this configuration, you can specify whether SageMaker should update your instance group by an amount or percentage of instances.",
  identifier: "CapacitySizeConfig",
});

const RollingUpdatePolicy = Schema.Struct({
  MaximumBatchSize: CapacitySizeConfig,
  RollbackMaximumBatchSize: Schema.optionalKey(CapacitySizeConfig),
}).annotate({
  description:
    "The policy that SageMaker uses when updating the AMI versions of the cluster.",
  identifier: "RollingUpdatePolicy",
});

const DeploymentConfig = Schema.Struct({
  AutoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
  RollingUpdatePolicy: Schema.optionalKey(RollingUpdatePolicy),
  WaitIntervalInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The duration in seconds that SageMaker waits before updating more instances in the cluster.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
}).annotate({
  description: "The configuration to use when updating the AMI versions.",
  identifier: "DeploymentConfig",
});

const ScheduledUpdateConfig = Schema.Struct({
  ScheduleExpression: Schema.String.annotate({
    description:
      "A cron expression that specifies the schedule that SageMaker follows when updating the AMI.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_13,
  ),
  DeploymentConfig: Schema.optionalKey(DeploymentConfig),
}).annotate({
  description:
    "The configuration object of the schedule that SageMaker follows when updating the AMI.",
  identifier: "ScheduledUpdateConfig",
});

const InstanceType = Schema.String.annotate({
  description:
    "The instance type of the instance group of a SageMaker HyperPod cluster.",
  identifier: "InstanceType",
});

const InstanceRequirements = Schema.Struct({
  InstanceTypes: Schema.Array(InstanceType)
    .annotate({
      description:
        "A list of instance types that can be used for this instance group.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
}).annotate({
  description:
    "The instance requirements for the instance group. Specifies a list of instance types that can be used.",
  identifier: "InstanceRequirements",
});

const ExecutionRole = Schema.String.annotate({
  description: "The execution role for the instance group to assume.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_14.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    identifier: "ExecutionRole",
  }),
);

const ClusterInstanceGroup = Schema.Struct({
  SlurmConfig: Schema.optionalKey(ClusterSlurmConfig),
  CapacityRequirements: Schema.optionalKey(ClusterCapacityRequirements),
  InstanceGroupName: InstanceGroupName,
  InstanceStorageConfigs: Schema.optionalKey(ClusterInstanceStorageConfigs),
  KubernetesConfig: Schema.optionalKey(ClusterKubernetesConfig),
  NetworkInterface: Schema.optionalKey(ClusterNetworkInterface),
  LifeCycleConfig: Schema.optionalKey(ClusterLifeCycleConfig),
  TrainingPlanArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the training plan to use for this cluster instance group. For more information about how to reserve GPU capacity for your SageMaker HyperPod clusters using Amazon SageMaker Training Plan, see CreateTrainingPlan.",
    }).check(
      Schema.isMinCodePoints(50),
      Schema.isMaxCodePoints(2048),
      resourcePattern_15,
    ),
  ),
  ThreadsPerCore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number you specified to TreadsPerCore in CreateCluster for enabling or disabling multithreading. For instance types that support multithreading, you can specify 1 for disabling multithreading and 2 for enabling multithreading.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  OverrideVpcConfig: Schema.optionalKey(VpcConfig),
  InstanceCount: Schema.Number.annotate({
    description:
      "The number of instances you specified to add to the instance group of a SageMaker HyperPod cluster.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  OnStartDeepHealthChecks: Schema.optionalKey(OnStartDeepHealthChecks),
  ImageId: Schema.optionalKey(ImageId),
  CurrentCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of instances that are currently in the instance group of a SageMaker HyperPod cluster.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  ScheduledUpdateConfig: Schema.optionalKey(ScheduledUpdateConfig),
  InstanceRequirements: Schema.optionalKey(InstanceRequirements),
  InstanceType: Schema.optionalKey(InstanceType),
  ExecutionRole: ExecutionRole,
  MinInstanceCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of instances required for the instance group to be InService. MinInstanceCount must be less than or equal to InstanceCount.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({
  description: "Details of an instance group in a SageMaker HyperPod cluster.",
  identifier: "ClusterInstanceGroup",
});

const ClusterInstanceGroupsList = Schema.Array(ClusterInstanceGroup)
  .annotate({
    description: "The instance groups of the SageMaker HyperPod cluster.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "ClusterInstanceGroupsList",
    }),
  );

const FSxLustreConfig = Schema.Struct({
  SizeInGiB: Schema.Number.annotate({
    description:
      "The storage capacity of the FSx for Lustre file system, specified in gibibytes (GiB).",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1200),
    Schema.isLessThanOrEqualTo(100800),
  ),
  PerUnitStorageThroughput: Schema.Number.annotate({
    description:
      "The throughput capacity of the FSx for Lustre file system, measured in MB/s per TiB of storage.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(125),
    Schema.isLessThanOrEqualTo(1000),
  ),
}).annotate({
  description:
    "Configuration settings for an Amazon FSx for Lustre file system to be used with the cluster.",
  identifier: "FSxLustreConfig",
});

const EnvironmentConfig = Schema.Struct({
  FSxLustreConfig: Schema.optionalKey(FSxLustreConfig),
}).annotate({
  description:
    "The configuration for the restricted instance groups (RIG) environment.",
  identifier: "EnvironmentConfig",
});

const ClusterRestrictedInstanceGroup = Schema.Struct({
  OverrideVpcConfig: Schema.optionalKey(VpcConfig),
  InstanceCount: Schema.Number.annotate({
    description:
      "The number of instances you specified to add to the restricted instance group of a SageMaker HyperPod cluster.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  OnStartDeepHealthChecks: Schema.optionalKey(OnStartDeepHealthChecks),
  EnvironmentConfig: Schema.optionalKey(EnvironmentConfig),
  InstanceGroupName: InstanceGroupName,
  InstanceStorageConfigs: Schema.optionalKey(ClusterInstanceStorageConfigs),
  CurrentCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of instances that are currently in the restricted instance group of a SageMaker HyperPod cluster.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  TrainingPlanArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the training plan to use for this cluster restricted instance group. For more information about how to reserve GPU capacity for your SageMaker HyperPod clusters using Amazon SageMaker Training Plan, see CreateTrainingPlan.",
    }).check(
      Schema.isMinCodePoints(50),
      Schema.isMaxCodePoints(2048),
      resourcePattern_15,
    ),
  ),
  InstanceType: InstanceType,
  ThreadsPerCore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number you specified to TreadsPerCore in CreateCluster for enabling or disabling multithreading. For instance types that support multithreading, you can specify 1 for disabling multithreading and 2 for enabling multithreading.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  ExecutionRole: ExecutionRole,
}).annotate({
  description:
    "Details of a restricted instance group in a SageMaker HyperPod cluster.",
  identifier: "ClusterRestrictedInstanceGroup",
});

const ClusterRestrictedInstanceGroupsList = Schema.Array(
  ClusterRestrictedInstanceGroup,
)
  .annotate({
    description:
      "The restricted instance groups of the SageMaker HyperPod cluster.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "ClusterRestrictedInstanceGroupsList",
    }),
  );

const ClusterOrchestratorEksConfig = Schema.Struct({
  ClusterArn: Schema.String.annotate({
    description:
      "The ARN of the EKS cluster, such as arn:aws:eks:us-west-2:123456789012:cluster/my-eks-cluster",
  }),
}).annotate({
  description:
    "Specifies parameter(s) related to EKS as orchestrator, e.g. the EKS cluster nodes will attach to,",
  identifier: "ClusterOrchestratorEksConfig",
});

const ClusterOrchestratorSlurmConfig = Schema.Struct({
  SlurmConfigStrategy: Schema.optionalKey(
    Schema.Literals(["Overwrite", "Managed", "Merge"]).annotate({
      description:
        "The strategy for managing Slurm configuration on the cluster.",
    }),
  ),
}).annotate({
  description: "Specifies parameter(s) related to Slurm as orchestrator.",
  identifier: "ClusterOrchestratorSlurmConfig",
});

const Orchestrator = Schema.Union(
  [
    Schema.Struct({
      Eks: Schema.optionalKey(ClusterOrchestratorEksConfig),
    }).annotate({
      description:
        "Specifies parameter(s) specific to the orchestrator, e.g. specify the EKS cluster or Slurm configuration.",
    }),
    Schema.Struct({
      Slurm: Schema.optionalKey(ClusterOrchestratorSlurmConfig),
    }).annotate({
      description:
        "Specifies parameter(s) specific to the orchestrator, e.g. specify the EKS cluster or Slurm configuration.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Orchestrator" });

const SharedEnvironmentConfig = Schema.Struct({
  FSxLustreDeletionPolicy: Schema.Literals([
    "Keep",
    "DeleteIfNotUsed",
  ]).annotate({
    description:
      "The deletion policy for the shared FSx Lustre file system. Keep retains the FSx when RIGs are deleted. DeleteIfNotUsed deletes the FSx when no RIGs reference it.",
  }),
  FSxLustreConfig: Schema.optionalKey(FSxLustreConfig),
}).annotate({
  description:
    "The shared environment configuration for restricted instance groups that use cluster-level shared FSx Lustre storage.",
  identifier: "SharedEnvironmentConfig",
});

const RestrictedInstanceGroupsConfig = Schema.Struct({
  SharedEnvironmentConfig: SharedEnvironmentConfig,
}).annotate({
  description:
    "The cluster-level configuration for restricted instance groups, including shared environment settings for inter-RIG communication and FSx Lustre sharing.",
  identifier: "RestrictedInstanceGroupsConfig",
});

const ClusterAutoScalingConfig = Schema.Struct({
  Mode: Schema.Literals(["Enable", "Disable"]).annotate({
    description: "The auto-scaling mode for the cluster",
  }),
  AutoScalerType: Schema.optionalKey(
    Schema.Literal("Karpenter").annotate({
      description: "The type of auto-scaler to use",
    }),
  ),
}).annotate({
  description: "Configuration for cluster auto-scaling",
  identifier: "ClusterAutoScalingConfig",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_16),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_16,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "Custom tags for managing the SageMaker HyperPod cluster as an AWS resource. You can add tags to your cluster in the same way you add them in other AWS services that support tagging.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const TieredStorageConfig = Schema.Struct({
  Mode: Schema.Literals(["Enable", "Disable"]).annotate({
    description: "The mode of tiered storage.",
  }),
  InstanceMemoryAllocationPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of instance memory to allocate for tiered storage.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Configuration for tiered storage in the SageMaker HyperPod cluster.",
  identifier: "TieredStorageConfig",
});

const ClusterKubernetesLabels_1 = Schema.Record(
  Schema.String.check(resourcePattern_7),
  Schema.String,
).annotate({
  description: "A map of Kubernetes labels to apply to cluster nodes.",
  identifier: "ClusterKubernetesLabels_1",
});

const ClusterKubernetesConfig_1 = Schema.Struct({
  Labels: Schema.optionalKey(ClusterKubernetesLabels_1),
  Taints: Schema.optionalKey(ClusterKubernetesTaints),
}).annotate({
  description:
    "Kubernetes configuration for cluster nodes including labels and taints.",
  identifier: "ClusterKubernetesConfig_1",
});

const ClusterInstanceGroup_1 = Schema.Struct({
  SlurmConfig: Schema.optionalKey(ClusterSlurmConfig),
  CapacityRequirements: Schema.optionalKey(ClusterCapacityRequirements),
  InstanceGroupName: InstanceGroupName,
  InstanceStorageConfigs: Schema.optionalKey(ClusterInstanceStorageConfigs),
  KubernetesConfig: Schema.optionalKey(ClusterKubernetesConfig_1),
  NetworkInterface: Schema.optionalKey(ClusterNetworkInterface),
  LifeCycleConfig: Schema.optionalKey(ClusterLifeCycleConfig),
  TrainingPlanArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the training plan to use for this cluster instance group. For more information about how to reserve GPU capacity for your SageMaker HyperPod clusters using Amazon SageMaker Training Plan, see CreateTrainingPlan.",
    }).check(
      Schema.isMinCodePoints(50),
      Schema.isMaxCodePoints(2048),
      resourcePattern_15,
    ),
  ),
  ThreadsPerCore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number you specified to TreadsPerCore in CreateCluster for enabling or disabling multithreading. For instance types that support multithreading, you can specify 1 for disabling multithreading and 2 for enabling multithreading.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  OverrideVpcConfig: Schema.optionalKey(VpcConfig),
  InstanceCount: Schema.Number.annotate({
    description:
      "The number of instances you specified to add to the instance group of a SageMaker HyperPod cluster.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  OnStartDeepHealthChecks: Schema.optionalKey(OnStartDeepHealthChecks),
  ImageId: Schema.optionalKey(ImageId),
  CurrentCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of instances that are currently in the instance group of a SageMaker HyperPod cluster.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  ScheduledUpdateConfig: Schema.optionalKey(ScheduledUpdateConfig),
  InstanceRequirements: Schema.optionalKey(InstanceRequirements),
  InstanceType: Schema.optionalKey(InstanceType),
  ExecutionRole: ExecutionRole,
  MinInstanceCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of instances required for the instance group to be InService. MinInstanceCount must be less than or equal to InstanceCount.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({
  description: "Details of an instance group in a SageMaker HyperPod cluster.",
  identifier: "ClusterInstanceGroup_1",
});

const ClusterInstanceGroupsList_1 = Schema.Array(ClusterInstanceGroup_1)
  .annotate({
    description: "The instance groups of the SageMaker HyperPod cluster.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "ClusterInstanceGroupsList_1",
    }),
  );

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ClusterName"], ["VpcConfig"], ["Orchestrator", "Eks"]],
  },
  primaryIdentifier: ["/properties/ClusterArn"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    VpcConfig: Schema.optionalKey(VpcConfig),
    NodeRecovery: Schema.optionalKey(ResourceInputAlternatives),
    InstanceGroups: Schema.optionalKey(ClusterInstanceGroupsList),
    RestrictedInstanceGroups: Schema.optionalKey(
      ClusterRestrictedInstanceGroupsList,
    ),
    Orchestrator: Schema.optionalKey(Orchestrator),
    ClusterRole: Schema.optionalKey(
      Schema.String.annotate({
        description: "The cluster role for the autoscaler to assume.",
      }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_14,
      ),
    ),
    RestrictedInstanceGroupsConfig: Schema.optionalKey(
      RestrictedInstanceGroupsConfig,
    ),
    NodeProvisioningMode: Schema.optionalKey(
      Schema.Literal("Continuous").annotate({
        description:
          "Determines the scaling strategy for the SageMaker HyperPod cluster. When set to 'Continuous', enables continuous scaling which dynamically manages node provisioning. If the parameter is omitted, uses the standard scaling approach in previous release.",
      }),
    ),
    ClusterName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the HyperPod Cluster.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(63),
        resourcePattern_17,
      ),
    ),
    AutoScaling: Schema.optionalKey(ClusterAutoScalingConfig),
    Tags: Schema.optionalKey(ResourceInputItems),
    TieredStorageConfig: Schema.optionalKey(TieredStorageConfig),
  }),
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  ClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the HyperPod Cluster.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_18),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the HyperPod cluster was created.",
    }),
  ),
  ClusterStatus: Schema.optionalKey(
    Schema.Literals([
      "Creating",
      "Deleting",
      "Failed",
      "InService",
      "RollingBack",
      "SystemUpdating",
      "Updating",
    ]).annotate({ description: "The status of the HyperPod Cluster." }),
  ),
  FailureMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The failure message of the HyperPod Cluster.",
    }),
  ),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = Schema.Struct({
  VpcConfig: Schema.optionalKey(VpcConfig),
  NodeRecovery: Schema.optionalKey(ResourceInputAlternatives),
  InstanceGroups: Schema.optionalKey(ClusterInstanceGroupsList_1),
  RestrictedInstanceGroups: Schema.optionalKey(
    ClusterRestrictedInstanceGroupsList,
  ),
  Orchestrator: Schema.optionalKey(Orchestrator),
  ClusterRole: Schema.optionalKey(
    Schema.String.annotate({
      description: "The cluster role for the autoscaler to assume.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_14,
    ),
  ),
  RestrictedInstanceGroupsConfig: Schema.optionalKey(
    RestrictedInstanceGroupsConfig,
  ),
  NodeProvisioningMode: Schema.optionalKey(
    Schema.Literal("Continuous").annotate({
      description:
        "Determines the scaling strategy for the SageMaker HyperPod cluster. When set to 'Continuous', enables continuous scaling which dynamically manages node provisioning. If the parameter is omitted, uses the standard scaling approach in previous release.",
    }),
  ),
  ClusterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the HyperPod Cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_17,
    ),
  ),
  AutoScaling: Schema.optionalKey(ClusterAutoScalingConfig),
  Tags: Schema.optionalKey(ResourceInputItems),
  TieredStorageConfig: Schema.optionalKey(TieredStorageConfig),
});

/**
 * The AWSClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("cluster"),
});

/**
 * The AWSClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterResource<
  Props = AWSClusterProps,
> extends ResourceDeclaration<typeof AWSClusterResourceTypeSchema.Type, Props> {
  /**
   * The ClusterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterArn() {
    return this.readOutput(
      "ClusterArn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterArn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The ClusterStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterStatus() {
    return this.readOutput(
      "ClusterStatus",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterStatus),
    );
  }
  /**
   * The FailureMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureMessage() {
    return this.readOutput(
      "FailureMessage",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.FailureMessage),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterResource(fields);
}

/**
 * The AWSCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCluster = Effect.fn("AWSCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSClusterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterResourceTypeSchema,
    {
      propsSchema: AWSClusterPropsSchema,
      requestSchema: AWSClusterRequestSchema,
      outputsSchema: AWSClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterResource = createAWSClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
