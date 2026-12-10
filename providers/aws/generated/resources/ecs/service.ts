// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".{1,}", "u"));
type ResourceInputAlternatives = "SERVICE" | "TASK_DEFINITION";
const ResourceInputAlternatives = Schema.Literals([
  "SERVICE",
  "TASK_DEFINITION",
]).annotate({
  description:
    "Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags aren't propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the [TagResource](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_TagResource.html) API action.\n You must set this to a value other than ``NONE`` when you use Cost Explorer. For more information, see [Amazon ECS usage reports](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/usage-reports.html) in the *Amazon Elastic Container Service Developer Guide*.\n The default is ``NONE``.",
});
interface PlacementStrategy {
  readonly Field?: string;
  readonly Type: "binpack" | "random" | "spread";
}
const PlacementStrategy = Schema.Struct({
  Field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field to apply the placement strategy against. For the ``spread`` placement strategy, valid values are ``instanceId`` (or ``host``, which has the same effect), or any platform or custom attribute that's applied to a container instance, such as ``attribute:ecs.availability-zone``. For the ``binpack`` placement strategy, valid values are ``cpu`` and ``memory``. For the ``random`` placement strategy, this field is not used.",
    }),
  ),
  Type: Schema.Literals(["binpack", "random", "spread"]).annotate({
    description:
      "The type of placement strategy. The ``random`` placement strategy randomly places tasks on available candidates. The ``spread`` placement strategy spreads placement across available candidates evenly based on the ``field`` parameter. The ``binpack`` strategy places tasks on available candidates that have the least available amount of the resource that's specified with the ``field`` parameter. For example, if you binpack on memory, a task is placed on the instance with the least amount of remaining memory but still enough to run the task.",
  }),
}).annotate({
  description:
    "The task placement strategy for a task or service. For more information, see [Task placement strategies](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "PlacementStrategy",
});
type ResourceInputItems = globalThis.ReadonlyArray<PlacementStrategy>;
const ResourceInputItems = Schema.Array(PlacementStrategy).annotate({
  description:
    "The placement strategy objects to use for tasks in your service. You can specify a maximum of 5 strategy rules for each service.\n  To remove this property from your service resource, specify an empty ``PlacementStrategy`` array.",
});
interface ServiceRegistry {
  readonly ContainerName?: string;
  readonly Port?: number;
  readonly ContainerPort?: number;
  readonly RegistryArn?: string;
}
const ServiceRegistry = Schema.Struct({
  ContainerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The container name value to be used for your service discovery service. It's already specified in the task definition. If the task definition that your service task specifies uses the ``bridge`` or ``host`` network mode, you must specify a ``containerName`` and ``containerPort`` combination from the task definition. If the task definition that your service task specifies uses the ``awsvpc`` network mode and a type SRV DNS record is used, you must specify either a ``containerName`` and ``containerPort`` combination or a ``port`` value. However, you can't specify both.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port value used if your service discovery service specified an SRV record. This field might be used if both the ``awsvpc`` network mode and SRV records are used.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ContainerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port value to be used for your service discovery service. It's already specified in the task definition. If the task definition your service task specifies uses the ``bridge`` or ``host`` network mode, you must specify a ``containerName`` and ``containerPort`` combination from the task definition. If the task definition your service task specifies uses the ``awsvpc`` network mode and a type SRV DNS record is used, you must specify either a ``containerName`` and ``containerPort`` combination or a ``port`` value. However, you can't specify both.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  RegistryArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the service registry. The currently supported service registry is CMAP. For more information, see [CreateService](https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html).",
    }),
  ),
}).annotate({
  description:
    "The details for the service registry.\n Each service may be associated with one service registry. Multiple service registries for each service are not supported.\n When you add, update, or remove the service registries configuration, Amazon ECS starts a new deployment. New tasks are registered and deregistered to the updated service registry configuration.",
  identifier: "ServiceRegistry",
});
type ResourceInputItems_1 = globalThis.ReadonlyArray<ServiceRegistry>;
const ResourceInputItems_1 = Schema.Array(ServiceRegistry).annotate({
  description:
    "The details of the service discovery registry to associate with this service. For more information, see [Service discovery](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html).\n  Each service may be associated with one service registry. Multiple service registries for each service isn't supported.\n   To remove this property from your service resource, specify an empty ``ServiceRegistry`` array.",
});
interface Tag {
  readonly Value?: string;
  readonly Key?: string;
}
const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The optional part of a key-value pair that make up a tag. A ``value`` acts as a descriptor within a tag category (key).",
    }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "One part of a key-value pair that make up a tag. A ``key`` is a general label that acts like a category for more specific tag values.",
    }),
  ),
}).annotate({
  description:
    "The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define them.\n The following basic restrictions apply to tags:\n  +  Maximum number of tags per resource - 50\n  +  For each resource, each tag key must be unique, and each tag key can have only one value.\n  +  Maximum key length - 128 Unicode characters in UTF-8\n  +  Maximum value length - 256 Unicode characters in UTF-8\n  +  If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.\n  +  Tag keys and values are case-sensitive.\n  +  Do not use ``aws:``, ``AWS:``, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for AWS use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.\n  \n In order to tag a service that has the following ARN format, you need to migrate the service to the long ARN. You must use the API, CLI or console to migrate the service ARN. For more information, see [Migrate an short service ARN to a long ARN](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-arn-migration.html) in the *Developer Guide*.\n  ``arn:aws:ecs:region:aws_account_id:service/service-name`` \n After the migration is complete, the following are true:\n  +   The service ARN is: ``arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name``\n  +  You can use CFN to tag the service as you would a service with a long ARN format.\n  +  When the ``PhysicalResourceId`` in the CFN stack represents a service, the value does not change and will be the short service ARN.",
  identifier: "Tag",
});
interface EBSTagSpecification {
  readonly PropagateTags?: "SERVICE" | "TASK_DEFINITION";
  readonly ResourceType: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
}
const EBSTagSpecification = Schema.Struct({
  PropagateTags: Schema.optionalKey(
    Schema.Literals(["SERVICE", "TASK_DEFINITION"]).annotate({
      description:
        "Determines whether to propagate the tags from the task definition to the Amazon EBS volume. Tags can only propagate to a ``SERVICE`` specified in ``ServiceVolumeConfiguration``. If no value is specified, the tags aren't propagated.",
    }),
  ),
  ResourceType: Schema.String.annotate({
    description: "The type of volume resource.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "The tags applied to this Amazon EBS volume. ``AmazonECSCreated`` and ``AmazonECSManaged`` are reserved tags that can't be used.",
    }),
  ),
}).annotate({
  description: "The tag specifications of an Amazon EBS volume.",
  identifier: "EBSTagSpecification",
});
interface ServiceManagedEBSVolumeConfiguration {
  readonly SnapshotId?: string;
  readonly VolumeType?: string;
  readonly KmsKeyId?: string;
  readonly TagSpecifications?: globalThis.ReadonlyArray<EBSTagSpecification>;
  readonly FilesystemType?: string;
  readonly Encrypted?: boolean;
  readonly Throughput?: number;
  readonly VolumeInitializationRate?: number;
  readonly Iops?: number;
  readonly SizeInGiB?: number;
  readonly RoleArn: string;
}
const ServiceManagedEBSVolumeConfiguration = Schema.Struct({
  SnapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The snapshot that Amazon ECS uses to create volumes for attachment to tasks maintained by the service. You must specify either ``snapshotId`` or ``sizeInGiB`` in your volume configuration. This parameter maps 1:1 with the ``SnapshotId`` parameter of the [CreateVolume API](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateVolume.html) in the *Amazon EC2 API Reference*.",
    }),
  ),
  VolumeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The volume type. This parameter maps 1:1 with the ``VolumeType`` parameter of the [CreateVolume API](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateVolume.html) in the *Amazon EC2 API Reference*. For more information, see [Amazon EBS volume types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-volume-types.html) in the *Amazon EC2 User Guide*.\n The following are the supported volume types.\n  +  General Purpose SSD: ``gp2``|``gp3``\n  +  Provisioned IOPS SSD: ``io1``|``io2``\n  +  Throughput Optimized HDD: ``st1``\n  +  Cold HDD: ``sc1``\n  +  Magnetic: ``standard``\n  The magnetic volume type is not supported on Fargate.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) identifier of the AWS Key Management Service key to use for Amazon EBS encryption. When a key is specified using this parameter, it overrides Amazon EBS default encryption or any KMS key that you specified for cluster-level managed storage encryption. This parameter maps 1:1 with the ``KmsKeyId`` parameter of the [CreateVolume API](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateVolume.html) in the *Amazon EC2 API Reference*. For more information about encrypting Amazon EBS volumes attached to tasks, see [Encrypt data stored in Amazon EBS volumes attached to Amazon ECS tasks](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ebs-kms-encryption.html).\n  AWS authenticates the AWS Key Management Service key asynchronously. Therefore, if you specify an ID, alias, or ARN that is invalid, the action can appear to complete, but eventually fails.",
    }),
  ),
  TagSpecifications: Schema.optionalKey(
    Schema.Array(EBSTagSpecification).annotate({
      description:
        "The tags to apply to the volume. Amazon ECS applies service-managed tags by default. This parameter maps 1:1 with the ``TagSpecifications.N`` parameter of the [CreateVolume API](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateVolume.html) in the *Amazon EC2 API Reference*.",
    }),
  ),
  FilesystemType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The filesystem type for the volume. For volumes created from a snapshot, you must specify the same filesystem type that the volume was using when the snapshot was created. If there is a filesystem type mismatch, the tasks will fail to start.\n The available Linux filesystem types are ``ext3``, ``ext4``, and ``xfs``. If no value is specified, the ``xfs`` filesystem type is used by default.\n The available Windows filesystem types are ``NTFS``.",
    }),
  ),
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the volume should be encrypted. If you turn on Region-level Amazon EBS encryption by default but set this value as ``false``, the setting is overridden and the volume is encrypted with the KMS key specified for Amazon EBS encryption by default. This parameter maps 1:1 with the ``Encrypted`` parameter of the [CreateVolume API](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateVolume.html) in the *Amazon EC2 API Reference*.",
    }),
  ),
  Throughput: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The throughput to provision for a volume, in MiB/s, with a maximum of 1,000 MiB/s. This parameter maps 1:1 with the ``Throughput`` parameter of the [CreateVolume API](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateVolume.html) in the *Amazon EC2 API Reference*.\n  This parameter is only supported for the ``gp3`` volume type.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  VolumeInitializationRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The rate, in MiB/s, at which data is fetched from a snapshot of an existing EBS volume to create new volumes for attachment to the tasks maintained by the service. This property can be specified only if you specify a ``snapshotId``. For more information, see [Initialize Amazon EBS volumes](https://docs.aws.amazon.com/ebs/latest/userguide/initalize-volume.html) in the *Amazon EBS User Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Iops: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of I/O operations per second (IOPS). For ``gp3``, ``io1``, and ``io2`` volumes, this represents the number of IOPS that are provisioned for the volume. For ``gp2`` volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.\n The following are the supported values for each volume type.\n  +  ``gp3``: 3,000 - 16,000 IOPS\n  +  ``io1``: 100 - 64,000 IOPS\n  +  ``io2``: 100 - 256,000 IOPS\n  \n This parameter is required for ``io1`` and ``io2`` volume types. The default for ``gp3`` volumes is ``3,000 IOPS``. This parameter is not supported for ``st1``, ``sc1``, or ``standard`` volume types.\n This parameter maps 1:1 with the ``Iops`` parameter of the [CreateVolume API](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateVolume.html) in the *Amazon EC2 API Reference*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  SizeInGiB: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size of the volume in GiB. You must specify either a volume size or a snapshot ID. If you specify a snapshot ID, the snapshot size is used for the volume size by default. You can optionally specify a volume size greater than or equal to the snapshot size. This parameter maps 1:1 with the ``Size`` parameter of the [CreateVolume API](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateVolume.html) in the *Amazon EC2 API Reference*.\n The following are the supported volume size values for each volume type.\n  +  ``gp2`` and ``gp3``: 1-16,384\n  +  ``io1`` and ``io2``: 4-16,384\n  +  ``st1`` and ``sc1``: 125-16,384\n  +  ``standard``: 1-1,024",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role to associate with this volume. This is the Amazon ECS infrastructure IAM role that is used to manage your AWS infrastructure. We recommend using the Amazon ECS-managed ``AmazonECSInfrastructureRolePolicyForVolumes`` IAM policy with this role. For more information, see [Amazon ECS infrastructure IAM role](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/infrastructure_IAM_role.html) in the *Amazon ECS Developer Guide*.",
  }),
}).annotate({
  description:
    "The configuration for the Amazon EBS volume that Amazon ECS creates and manages on your behalf. These settings are used to create each Amazon EBS volume, with one volume created for each task in the service. For information about the supported launch types and operating systems, see [Supported operating systems and launch types](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ebs-volumes.html#ebs-volumes-configuration) in the*Amazon Elastic Container Service Developer Guide*.\n Many of these parameters map 1:1 with the Amazon EBS ``CreateVolume`` API request parameters.",
  identifier: "ServiceManagedEBSVolumeConfiguration",
});
interface ServiceVolumeConfiguration {
  readonly ManagedEBSVolume?: ServiceManagedEBSVolumeConfiguration;
  readonly Name: string;
}
const ServiceVolumeConfiguration = Schema.Struct({
  ManagedEBSVolume: Schema.optionalKey(ServiceManagedEBSVolumeConfiguration),
  Name: Schema.String.annotate({
    description:
      "The name of the volume. This value must match the volume name from the ``Volume`` object in the task definition.",
  }),
}).annotate({
  description:
    "The configuration for a volume specified in the task definition as a volume that is configured at launch time. Currently, the only supported volume type is an Amazon EBS volume.",
  identifier: "ServiceVolumeConfiguration",
});
type ResourceInputItems_2 =
  globalThis.ReadonlyArray<ServiceVolumeConfiguration>;
const ResourceInputItems_2 = Schema.Array(ServiceVolumeConfiguration).annotate({
  description:
    "The configuration for a volume specified in the task definition as a volume that is configured at launch time. Currently, the only supported volume type is an Amazon EBS volume.\n  To remove this property from your service resource, specify an empty ``ServiceVolumeConfiguration`` array.",
});
interface CapacityProviderStrategyItem {
  readonly CapacityProvider?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "capacityprovider";
      }>
    | string;
  readonly Base?: number;
  readonly Weight?: number;
}
const CapacityProviderStrategyItem = Schema.Struct({
  CapacityProvider: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ecs"),
            resource: Schema.Literal("capacityprovider"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The short name of the capacity provider. This can be either an AWS managed capacity provider (``FARGATE`` or ``FARGATE_SPOT``) or the name of a custom capacity provider that you created.",
      }),
    ]),
  ),
  Base: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The *base* value designates how many tasks, at a minimum, to run on the specified capacity provider for each service. Only one capacity provider in a capacity provider strategy can have a *base* defined. If no value is specified, the default value of ``0`` is used.\n Base value characteristics:\n  +  Only one capacity provider in a strategy can have a base defined\n  +  The default value is ``0`` if not specified\n  +  The valid range is 0 to 100,000\n  +  Base requirements are satisfied first before weight distribution",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Weight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The *weight* value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The ``weight`` value is taken into consideration after the ``base`` value, if defined, is satisfied.\n If no ``weight`` value is specified, the default value of ``0`` is used. When multiple capacity providers are specified within a capacity provider strategy, at least one of the capacity providers must have a weight value greater than zero and any capacity providers with a weight of ``0`` can't be used to place tasks. If you specify multiple capacity providers in a strategy that all have a weight of ``0``, any ``RunTask`` or ``CreateService`` actions using the capacity provider strategy will fail.\n Weight value characteristics:\n  +  Weight is considered after the base value is satisfied\n  +  The default value is ``0`` if not specified\n  +  The valid range is 0 to 1,000\n  +  At least one capacity provider must have a weight greater than zero\n  +  Capacity providers with weight of ``0`` cannot place tasks\n  \n Task distribution logic:\n  1.  Base satisfaction: The minimum number of tasks specified by the base value are placed on that capacity provider\n  1.  Weight distribution: After base requirements are met, additional tasks are distributed according to weight ratios\n  \n Examples:\n Equal Distribution: Two capacity providers both with weight ``1`` will split tasks evenly after base requirements are met.\n Weighted Distribution: If capacityProviderA has weight ``1`` and capacityProviderB has weight ``4``, then for every 1 task on A, 4 tasks will run on B.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "The details of a capacity provider strategy. A capacity provider strategy can be set when using the ``RunTask`` or ``CreateService`` APIs or as the default capacity provider strategy for a cluster with the ``CreateCluster`` API.\n Only capacity providers that are already associated with a cluster and have an ``ACTIVE`` or ``UPDATING`` status can be used in a capacity provider strategy. The ``PutClusterCapacityProviders`` API is used to associate a capacity provider with a cluster.\n If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New Auto Scaling group capacity providers can be created with the ``CreateCapacityProvider`` API operation.\n To use an FARGATElong capacity provider, specify either the ``FARGATE`` or ``FARGATE_SPOT`` capacity providers. The FARGATElong capacity providers are available to all accounts and only need to be associated with a cluster to be used in a capacity provider strategy.",
  identifier: "CapacityProviderStrategyItem",
});
type ResourceInputAlternatives_1 = "EC2" | "FARGATE" | "EXTERNAL";
const ResourceInputAlternatives_1 = Schema.Literals([
  "EC2",
  "FARGATE",
  "EXTERNAL",
]).annotate({
  description:
    "The launch type on which to run your service. For more information, see [Amazon ECS Launch Types](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html) in the *Amazon Elastic Container Service Developer Guide*.\n  If you want to use Managed Instances, you must use the ``capacityProviderStrategy`` request parameter",
});
type ResourceInputAlternatives_2 = "ENABLED" | "DISABLED";
const ResourceInputAlternatives_2 = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description:
    "Indicates whether to use Availability Zone rebalancing for the service.\n For more information, see [Balancing an Amazon ECS service across Availability Zones](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-rebalancing.html) in the *Amazon Elastic Container Service Developer Guide*.\n The default behavior of ``AvailabilityZoneRebalancing`` differs between create and update requests:\n  +  For create service requests, when no value is specified for ``AvailabilityZoneRebalancing``, Amazon ECS defaults the value to ``ENABLED``.\n  +  For update service requests, when no value is specified for ``AvailabilityZoneRebalancing``, Amazon ECS defaults to the existing service’s ``AvailabilityZoneRebalancing`` value. If the service never had an ``AvailabilityZoneRebalancing`` value set, Amazon ECS treats this as ``DISABLED``.",
});
type ResourceInputAlternatives_3 = "DAEMON" | "REPLICA";
const ResourceInputAlternatives_3 = Schema.Literals([
  "DAEMON",
  "REPLICA",
]).annotate({
  description:
    "The scheduling strategy to use for the service. For more information, see [Services](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html).\n There are two service scheduler strategies available:\n  +  ``REPLICA``-The replica scheduling strategy places and maintains the desired number of tasks across your cluster. By default, the service scheduler spreads tasks across Availability Zones. You can use task placement strategies and constraints to customize task placement decisions. This scheduler strategy is required if the service uses the ``CODE_DEPLOY`` or ``EXTERNAL`` deployment controller types.\n  +  ``DAEMON``-The daemon scheduling strategy deploys exactly one task on each active container instance that meets all of the task placement constraints that you specify in your cluster. The service scheduler also evaluates the task placement constraints for running tasks and will stop tasks that don't meet the placement constraints. When you're using this strategy, you don't need to specify a desired number of tasks, a task placement strategy, or use Service Auto Scaling policies.\n  Tasks using the Fargate launch type or the ``CODE_DEPLOY`` or ``EXTERNAL`` deployment controller types don't support the ``DAEMON`` scheduling strategy.",
});
type ResourceInputAlternatives_4 = "DISABLED" | "ENABLED";
const ResourceInputAlternatives_4 = Schema.Literals([
  "DISABLED",
  "ENABLED",
]).annotate({
  description:
    "Whether the task's elastic network interface receives a public IP address. \n Consider the following when you set this value:\n  +  When you use ``create-service`` or ``update-service``, the default is ``DISABLED``. \n  +  When the service ``deploymentController`` is ``ECS``, the value must be ``DISABLED``.",
});
interface AwsVpcConfiguration {
  readonly SecurityGroups?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string
  >;
  readonly Subnets?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string
  >;
  readonly AssignPublicIp?: ResourceInputAlternatives_4;
}
const AwsVpcConfiguration = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("securitygroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).annotate({
      description:
        "The IDs of the security groups associated with the task or service. If you don't specify a security group, the default security group for the VPC is used. There's a limit of 5 security groups that can be specified.\n  All specified security groups must be from the same VPC.",
    }),
  ),
  Subnets: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("subnet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SubnetId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).annotate({
      description:
        "The IDs of the subnets associated with the task or service. There's a limit of 16 subnets that can be specified.\n  All specified subnets must be from the same VPC.",
    }),
  ),
  AssignPublicIp: Schema.optionalKey(ResourceInputAlternatives_4),
}).annotate({
  description:
    'An object representing the networking details for a task or service. For example ``awsVpcConfiguration={subnets=["subnet-12344321"],securityGroups=["sg-12344321"]}``.',
  identifier: "AwsVpcConfiguration",
});
interface NetworkConfiguration {
  readonly AwsvpcConfiguration?: AwsVpcConfiguration;
}
const NetworkConfiguration = Schema.Struct({
  AwsvpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
}).annotate({
  description: "The network configuration for a task or service.",
  identifier: "NetworkConfiguration",
});
type ResourceInputItems_3 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_3 = Schema.Array(Tag).annotate({
  description:
    "The metadata that you apply to the service to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. When a service is deleted, the tags are deleted as well.\n The following basic restrictions apply to tags:\n  +  Maximum number of tags per resource - 50\n  +  For each resource, each tag key must be unique, and each tag key can have only one value.\n  +  Maximum key length - 128 Unicode characters in UTF-8\n  +  Maximum value length - 256 Unicode characters in UTF-8\n  +  If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.\n  +  Tag keys and values are case-sensitive.\n  +  Do not use ``aws:``, ``AWS:``, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for AWS use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.",
});
interface MetricConfiguration {
  readonly ResolutionSeconds: 20 | 60;
  readonly MetricNames: globalThis.ReadonlyArray<
    "CPUUtilization" | "MemoryUtilization"
  >;
}
const MetricConfiguration = Schema.Struct({
  ResolutionSeconds: Schema.Literals([20, 60]).annotate({
    description:
      "The resolution, in seconds, at which to collect the metrics. The valid values are ``20`` and ``60``.",
  }),
  MetricNames: Schema.Array(
    Schema.Literals(["CPUUtilization", "MemoryUtilization"]),
  )
    .annotate({
      description:
        "The list of metric names to configure. The supported metric names are ``CPUUtilization`` and ``MemoryUtilization``.",
    })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    )
    .check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
}).annotate({
  description:
    "The configuration for a specific set of metrics to collect for a service.",
  identifier: "MetricConfiguration",
});
interface MonitoringConfiguration {
  readonly MetricConfigurations: globalThis.ReadonlyArray<MetricConfiguration>;
}
const MonitoringConfiguration = Schema.Struct({
  MetricConfigurations: Schema.Array(MetricConfiguration)
    .annotate({
      description:
        "The list of metric configurations for the service monitoring.",
    })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    ),
}).annotate({
  description:
    "The optional monitoring configuration for a service, which defines the resolution for the service-level ``CPUUtilization`` and ``MemoryUtilization`` Amazon CloudWatch metrics. When not specified, Amazon ECS uses the default resolution of ``60`` seconds.",
  identifier: "MonitoringConfiguration",
});
interface ForceNewDeployment {
  readonly EnableForceNewDeployment: boolean;
  readonly ForceNewDeploymentNonce?: string;
}
const ForceNewDeployment = Schema.Struct({
  EnableForceNewDeployment: Schema.Boolean.annotate({
    description:
      "Determines whether to force a new deployment of the service. By default, deployments aren't forced. You can use this option to start a new deployment with no service definition changes. For example, you can update a service's tasks to use a newer Docker image with the same image/tag combination (``my_image:latest``) or to roll Fargate tasks onto a newer platform version.",
  }),
  ForceNewDeploymentNonce: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "When you change the``ForceNewDeploymentNonce`` value in your template, it signals ECS to start a new deployment even though no other service parameters have changed. The value must be a unique, time- varying value like a timestamp, random string, or sequence number. Use this property when you want to ensure your tasks pick up the latest version of a Docker image that uses the same tag but has been updated in the registry.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
  ),
}).annotate({
  description:
    "Determines whether to force a new deployment of the service. By default, deployments aren't forced. You can use this option to start a new deployment with no service definition changes. For example, you can update a service's tasks to use a newer Docker image with the same image/tag combination (``my_image:latest``) or to roll Fargate tasks onto a newer platform version.",
  identifier: "ForceNewDeployment",
});
interface PlacementConstraint {
  readonly Type: "distinctInstance" | "memberOf";
  readonly Expression?: string;
}
const PlacementConstraint = Schema.Struct({
  Type: Schema.Literals(["distinctInstance", "memberOf"]).annotate({
    description:
      "The type of constraint. Use ``distinctInstance`` to ensure that each task in a particular group is running on a different container instance. Use ``memberOf`` to restrict the selection to a group of valid candidates.",
  }),
  Expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A cluster query language expression to apply to the constraint. The expression can have a maximum length of 2000 characters. You can't specify an expression if the constraint type is ``distinctInstance``. For more information, see [Cluster query language](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html) in the *Amazon Elastic Container Service Developer Guide*.",
    }),
  ),
}).annotate({
  description:
    "An object representing a constraint on task placement. For more information, see [Task placement constraints](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html) in the *Amazon Elastic Container Service Developer Guide*.\n  If you're using the Fargate launch type, task placement constraints aren't supported.",
  identifier: "PlacementConstraint",
});
type ResourceInputItems_4 = globalThis.ReadonlyArray<PlacementConstraint>;
const ResourceInputItems_4 = Schema.Array(PlacementConstraint).annotate({
  description:
    "An array of placement constraint objects to use for tasks in your service. You can specify a maximum of 10 constraints for each task. This limit includes constraints in the task definition and those specified at runtime.\n  To remove this property from your service resource, specify an empty ``PlacementConstraint`` array.",
});
interface AdvancedConfiguration {
  readonly TestListenerRule?: string;
  readonly AlternateTargetGroupArn: string;
  readonly ProductionListenerRule?: string;
  readonly RoleArn?: string;
}
const AdvancedConfiguration = Schema.Struct({
  TestListenerRule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that identifies ) that identifies the test listener rule (in the case of an Application Load Balancer) or listener (in the case for an Network Load Balancer) for routing test traffic.",
    }),
  ),
  AlternateTargetGroupArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the alternate target group for Amazon ECS blue/green deployments.",
  }),
  ProductionListenerRule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that that identifies the production listener rule (in the case of an Application Load Balancer) or listener (in the case for an Network Load Balancer) for routing production traffic.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM role that grants Amazon ECS permission to call the Elastic Load Balancing APIs for you.",
    }),
  ),
}).annotate({
  description:
    "The advanced settings for a load balancer used in blue/green deployments. Specify the alternate target group, listener rules, and IAM role required for traffic shifting during blue/green deployments. For more information, see [Required resources for Amazon ECS blue/green deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/blue-green-deployment-implementation.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "AdvancedConfiguration",
});
interface LoadBalancer {
  readonly TargetGroupArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "targetgroup";
      }>
    | string;
  readonly LoadBalancerName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancing";
        readonly resource: "loadbalancer";
      }>
    | string;
  readonly ContainerName?: string;
  readonly ContainerPort?: number;
  readonly AdvancedConfiguration?: AdvancedConfiguration;
}
const LoadBalancer = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("elasticloadbalancingv2"),
            resource: Schema.Literal("targetgroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TargetGroupArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The full Amazon Resource Name (ARN) of the Elastic Load Balancing target group or groups associated with a service or task set.\n A target group ARN is only specified when using an Application Load Balancer or Network Load Balancer. \n For services using the ``ECS`` deployment controller, you can specify one or multiple target groups. For more information, see [Registering multiple target groups with a service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html) in the *Amazon Elastic Container Service Developer Guide*.\n For services using the ``CODE_DEPLOY`` deployment controller, you're required to define two target groups for the load balancer. For more information, see [Blue/green deployment with CodeDeploy](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html) in the *Amazon Elastic Container Service Developer Guide*.\n  If your service's task definition uses the ``awsvpc`` network mode, you must choose ``ip`` as the target type, not ``instance``. Do this when creating your target groups because tasks that use the ``awsvpc`` network mode are associated with an elastic network interface, not an Amazon EC2 instance. This network mode is required for the Fargate launch type.",
      }),
    ]),
  ),
  LoadBalancerName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("elasticloadbalancing"),
            resource: Schema.Literal("loadbalancer"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the load balancer to associate with the Amazon ECS service or task set.\n If you are using an Application Load Balancer or a Network Load Balancer the load balancer name parameter should be omitted.",
      }),
    ]),
  ),
  ContainerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the container (as it appears in a container definition) to associate with the load balancer.\n You need to specify the container name when configuring the target group for an Amazon ECS load balancer.",
    }),
  ),
  ContainerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port on the container to associate with the load balancer. This port must correspond to a ``containerPort`` in the task definition the tasks in the service are using. For tasks that use the EC2 launch type, the container instance they're launched on must allow ingress traffic on the ``hostPort`` of the port mapping.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  AdvancedConfiguration: Schema.optionalKey(AdvancedConfiguration),
}).annotate({
  description:
    "The ``LoadBalancer`` property specifies details on a load balancer that is used with a service.\n If the service is using the ``CODE_DEPLOY`` deployment controller, the service is required to use either an Application Load Balancer or Network Load Balancer. When you are creating an ACDlong deployment group, you specify two target groups (referred to as a ``targetGroupPair``). Each target group binds to a separate task set in the deployment. The load balancer can also have up to two listeners, a required listener for production traffic and an optional listener that allows you to test new revisions of the service before routing production traffic to it.\n Services with tasks that use the ``awsvpc`` network mode (for example, those with the Fargate launch type) only support Application Load Balancers and Network Load Balancers. Classic Load Balancers are not supported. Also, when you create any target groups for these services, you must choose ``ip`` as the target type, not ``instance``. Tasks that use the ``awsvpc`` network mode are associated with an elastic network interface, not an Amazon EC2 instance.",
  identifier: "LoadBalancer",
});
interface TimeoutConfiguration {
  readonly PerRequestTimeoutSeconds?: number;
  readonly IdleTimeoutSeconds?: number;
}
const TimeoutConfiguration = Schema.Struct({
  PerRequestTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time waiting for the upstream to respond with a complete response per request. A value of ``0`` can be set to disable ``perRequestTimeout``. ``perRequestTimeout`` can only be set if Service Connect ``appProtocol`` isn't ``TCP``. Only ``idleTimeout`` is allowed for ``TCP````appProtocol``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  IdleTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time in seconds a connection will stay active while idle. A value of ``0`` can be set to disable ``idleTimeout``.\n The ``idleTimeout`` default for ``HTTP``/``HTTP2``/``GRPC`` is 5 minutes.\n The ``idleTimeout`` default for ``TCP`` is 1 hour.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "An object that represents the timeout configurations for Service Connect.\n  If ``idleTimeout`` is set to a time that is less than ``perRequestTimeout``, the connection will close when the ``idleTimeout`` is reached and not the ``perRequestTimeout``.",
  identifier: "TimeoutConfiguration",
});
interface ServiceConnectTestTrafficRulesHeaderValue {
  readonly Exact: string;
}
const ServiceConnectTestTrafficRulesHeaderValue = Schema.Struct({
  Exact: Schema.String.annotate({ description: "" }),
}).annotate({
  description: "",
  identifier: "ServiceConnectTestTrafficRulesHeaderValue",
});
interface ServiceConnectTestTrafficRulesHeader {
  readonly Value?: ServiceConnectTestTrafficRulesHeaderValue;
  readonly Name: string;
}
const ServiceConnectTestTrafficRulesHeader = Schema.Struct({
  Value: Schema.optionalKey(ServiceConnectTestTrafficRulesHeaderValue),
  Name: Schema.String.annotate({ description: "" }),
}).annotate({
  description: "",
  identifier: "ServiceConnectTestTrafficRulesHeader",
});
interface ServiceConnectTestTrafficRules {
  readonly Header: ServiceConnectTestTrafficRulesHeader;
}
const ServiceConnectTestTrafficRules = Schema.Struct({
  Header: ServiceConnectTestTrafficRulesHeader,
}).annotate({
  description:
    "The test traffic routing configuration for Amazon ECS blue/green deployments. This configuration allows you to define rules for routing specific traffic to the new service revision during the deployment process, allowing for safe testing before full production traffic shift.\n For more information, see [Service Connect for Amazon ECS blue/green deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-blue-green.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "ServiceConnectTestTrafficRules",
});
interface ServiceConnectClientAlias {
  readonly DnsName?: string;
  readonly TestTrafficRules?: ServiceConnectTestTrafficRules;
  readonly Port: number;
}
const ServiceConnectClientAlias = Schema.Struct({
  DnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ``dnsName`` is the name that you use in the applications of client tasks to connect to this service. The name must be a valid DNS name but doesn't need to be fully-qualified. The name can include up to 127 characters. The name can include lowercase letters, numbers, underscores (_), hyphens (-), and periods (.). The name can't start with a hyphen.\n If this parameter isn't specified, the default value of ``discoveryName.namespace`` is used. If the ``discoveryName`` isn't specified, the port mapping name from the task definition is used in ``portName.namespace``.\n To avoid changing your applications in client Amazon ECS services, set this to the same name that the client application uses by default. For example, a few common names are ``database``, ``db``, or the lowercase name of a database, such as ``mysql`` or ``redis``. For more information, see [Service Connect](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html) in the *Amazon Elastic Container Service Developer Guide*.",
    }),
  ),
  TestTrafficRules: Schema.optionalKey(ServiceConnectTestTrafficRules),
  Port: Schema.Number.annotate({
    description:
      "The listening port number for the Service Connect proxy. This port is available inside of all of the tasks within the same namespace.\n To avoid changing your applications in client Amazon ECS services, set this to the same port that the client application uses by default. For more information, see [Service Connect](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html) in the *Amazon Elastic Container Service Developer Guide*.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
}).annotate({
  description:
    'Each alias ("endpoint") is a fully-qualified name and port number that other tasks ("clients") can use to connect to this service.\n Each name and port mapping must be unique within the namespace.\n Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see [Service Connect](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html) in the *Amazon Elastic Container Service Developer Guide*.',
  identifier: "ServiceConnectClientAlias",
});
interface ServiceConnectTlsCertificateAuthority {
  readonly AwsPcaAuthorityArn?: string;
}
const ServiceConnectTlsCertificateAuthority = Schema.Struct({
  AwsPcaAuthorityArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the AWS Private Certificate Authority certificate.",
    }),
  ),
}).annotate({
  description: "The certificate root authority that secures your service.",
  identifier: "ServiceConnectTlsCertificateAuthority",
});
interface ServiceConnectTlsConfiguration {
  readonly IssuerCertificateAuthority: ServiceConnectTlsCertificateAuthority;
  readonly KmsKey?: string;
  readonly RoleArn?: string;
}
const ServiceConnectTlsConfiguration = Schema.Struct({
  IssuerCertificateAuthority: ServiceConnectTlsCertificateAuthority,
  KmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Key Management Service key.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM role that's associated with the Service Connect TLS.",
    }),
  ),
}).annotate({
  description:
    "The key that encrypts and decrypts your resources for Service Connect TLS.",
  identifier: "ServiceConnectTlsConfiguration",
});
interface ServiceConnectService {
  readonly Timeout?: TimeoutConfiguration;
  readonly IngressPortOverride?: number;
  readonly ClientAliases?: globalThis.ReadonlyArray<ServiceConnectClientAlias>;
  readonly Tls?: ServiceConnectTlsConfiguration;
  readonly DiscoveryName?: string;
  readonly PortName: string;
}
const ServiceConnectService = Schema.Struct({
  Timeout: Schema.optionalKey(TimeoutConfiguration),
  IngressPortOverride: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port number for the Service Connect proxy to listen on.\n Use the value of this field to bypass the proxy for traffic on the port number specified in the named ``portMapping`` in the task definition of this application, and then use it in your VPC security groups to allow traffic into the proxy for this Amazon ECS service.\n In ``awsvpc`` mode and Fargate, the default value is the container port number. The container port number is in the ``portMapping`` in the task definition. In bridge mode, the default value is the ephemeral port of the Service Connect proxy.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ClientAliases: Schema.optionalKey(
    Schema.Array(ServiceConnectClientAlias).annotate({
      description:
        'The list of client aliases for this Service Connect service. You use these to assign names that can be used by client applications. The maximum number of client aliases that you can have in this list is 1.\n Each alias ("endpoint") is a fully-qualified name and port number that other Amazon ECS tasks ("clients") can use to connect to this service.\n Each name and port mapping must be unique within the namespace.\n For each ``ServiceConnectService``, you must provide at least one ``clientAlias`` with one ``port``.',
    }),
  ),
  Tls: Schema.optionalKey(ServiceConnectTlsConfiguration),
  DiscoveryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ``discoveryName`` is the name of the new CMAP service that Amazon ECS creates for this Amazon ECS service. This must be unique within the CMAP namespace. The name can contain up to 64 characters. The name can include lowercase letters, numbers, underscores (_), and hyphens (-). The name can't start with a hyphen.\n If the ``discoveryName`` isn't specified, the port mapping name from the task definition is used in ``portName.namespace``.",
    }),
  ),
  PortName: Schema.String.annotate({
    description:
      "The ``portName`` must match the name of one of the ``portMappings`` from all the containers in the task definition of this Amazon ECS service.",
  }),
}).annotate({
  description:
    "The Service Connect service object configuration. For more information, see [Service Connect](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "ServiceConnectService",
});
type ResourceInputItems_5 = globalThis.ReadonlyArray<ServiceConnectService>;
const ResourceInputItems_5 = Schema.Array(ServiceConnectService).annotate({
  description:
    "The list of Service Connect service objects. These are names and aliases (also known as endpoints) that are used by other Amazon ECS services to connect to this service. \n This field is not required for a \"client\" Amazon ECS service that's a member of a namespace only to connect to other services within the namespace. An example of this would be a frontend application that accepts incoming requests from either a load balancer that's attached to the service or by other means.\n An object selects a port from the task definition, assigns a name for the CMAPlong service, and a list of aliases (endpoints) and ports for client applications to refer to this service.",
});
interface ServiceConnectAccessLogConfiguration {
  readonly Format: "TEXT" | "JSON";
  readonly IncludeQueryParameters?: "DISABLED" | "ENABLED";
}
const ServiceConnectAccessLogConfiguration = Schema.Struct({
  Format: Schema.Literals(["TEXT", "JSON"]).annotate({
    description:
      "The format for Service Connect access log output. Choose TEXT for human-readable logs or JSON for structured data that integrates well with log analysis tools.",
  }),
  IncludeQueryParameters: Schema.optionalKey(
    Schema.Literals(["DISABLED", "ENABLED"]).annotate({
      description:
        "Specifies whether to include query parameters in Service Connect access logs.\n When enabled, query parameters from HTTP requests are included in the access logs. Consider security and privacy implications when enabling this feature, as query parameters may contain sensitive information such as request IDs and tokens. By default, this parameter is ``DISABLED``.",
    }),
  ),
}).annotate({
  description:
    "Configuration for Service Connect access logging. Access logs provide detailed information about requests made to your service, including request patterns, response codes, and timing data for debugging and monitoring purposes.\n  To enable access logs, you must also specify a ``logConfiguration`` in the ``serviceConnectConfiguration``.",
  identifier: "ServiceConnectAccessLogConfiguration",
});
interface Secret {
  readonly ValueFrom: string;
  readonly Name: string;
}
const Secret = Schema.Struct({
  ValueFrom: Schema.String.annotate({
    description:
      "The secret to expose to the container. The supported values are either the full ARN of the ASMlong secret or the full ARN of the parameter in the SSM Parameter Store.\n For information about the require IAMlong permissions, see [Required IAM permissions for Amazon ECS secrets](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data-secrets.html#secrets-iam) (for Secrets Manager) or [Required IAM permissions for Amazon ECS secrets](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data-parameters.html) (for Systems Manager Parameter store) in the *Amazon Elastic Container Service Developer Guide*.\n  If the SSM Parameter Store parameter exists in the same Region as the task you're launching, then you can use either the full ARN or name of the parameter. If the parameter exists in a different Region, then the full ARN must be specified.",
  }),
  Name: Schema.String.annotate({ description: "The name of the secret." }),
}).annotate({
  description:
    "An object representing the secret to expose to your container. Secrets can be exposed to a container in the following ways:\n  +  To inject sensitive data into your containers as environment variables, use the ``secrets`` container definition parameter.\n  +  To reference sensitive information in the log configuration of a container, use the ``secretOptions`` container definition parameter.\n  \n For more information, see [Specifying sensitive data](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "Secret",
});
type ResourceInputItems_6 = globalThis.ReadonlyArray<Secret>;
const ResourceInputItems_6 = Schema.Array(Secret).annotate({
  description:
    "The secrets to pass to the log configuration. For more information, see [Specifying sensitive data](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html) in the *Amazon Elastic Container Service Developer Guide*.",
});
interface LogConfiguration {
  readonly SecretOptions?: ResourceInputItems_6;
  readonly Options?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly LogDriver?: string;
}
const LogConfiguration = Schema.Struct({
  SecretOptions: Schema.optionalKey(ResourceInputItems_6),
  Options: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp .{1,}",
        }),
      ),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "The configuration options to send to the log driver.\n The options you can specify depend on the log driver. Some of the options you can specify when you use the ``awslogs`` log driver to route logs to Amazon CloudWatch include the following:\n  + awslogs-create-group Required: No Specify whether you want the log group to be created automatically. If this option isn't specified, it defaults to false. Your IAM policy must include the logs:CreateLogGroup permission before you attempt to use awslogs-create-group. + awslogs-region Required: Yes Specify the Region that the awslogs log driver is to send your Docker logs to. You can choose to send all of your logs from clusters in different Regions to a single region in CloudWatch Logs. This is so that they're all visible in one location. Otherwise, you can separate them by Region for more granularity. Make sure that the specified log group exists in the Region that you specify with this option. + awslogs-group Required: Yes Make sure to specify a log group that the awslogs log driver sends its log streams to. + awslogs-stream-prefix Required: Yes, when using Fargate.Optional when using EC2. Use the awslogs-stream-prefix option to associate a log stream with the specified prefix, the container name, and the ID of the Amazon ECS task that the container belongs to. If you specify a prefix with this option, then the log stream takes the format prefix-name/container-name/ecs-task-id. If you don't specify a prefix with this option, then the log stream is named after the container ID that's assigned by the Docker daemon on the container instance. Because it's difficult to trace logs back to the container that sent them with just the Docker container ID (which is only available on the container instance), we recommend that you specify a prefix with this option. For Amazon ECS services, you can use the service name as the prefix. Doing so, you can trace log streams to the service that the container belongs to, the name of the container that sent them, and the ID of the task that the container belongs to. You must specify a stream-prefix for your logs to have your logs appear in the Log pane when using the Amazon ECS console. + awslogs-datetime-format Required: No This option defines a multiline start pattern in Python strftime format. A log message consists of a line that matches the pattern and any following lines that don’t match the pattern. The matched line is the delimiter between log messages. One example of a use case for using this format is for parsing output such as a stack dump, which might otherwise be logged in multiple entries. The correct pattern allows it to be captured in a single entry. For more information, see awslogs-datetime-format. You cannot configure both the awslogs-datetime-format and awslogs-multiline-pattern options. Multiline logging performs regular expression parsing and matching of all log messages. This might have a negative impact on logging performance. + awslogs-multiline-pattern Required: No This option defines a multiline start pattern that uses a regular expression. A log message consists of a line that matches the pattern and any following lines that don’t match the pattern. The matched line is the delimiter between log messages. For more information, see awslogs-multiline-pattern. This option is ignored if awslogs-datetime-format is also configured. You cannot configure both the awslogs-datetime-format and awslogs-multiline-pattern options. Multiline logging performs regular expression parsing and matching of all log messages. This might have a negative impact on logging performance. \n The following options apply to all supported log drivers.\n  + mode Required: No Valid values: non-blocking | blocking This option defines the delivery mode of log messages from the container to the log driver specified using logDriver. The delivery mode you choose affects application availability when the flow of logs from container is interrupted. If you use the blocking mode and the flow of logs is interrupted, calls from container code to write to the stdout and stderr streams will block. The logging thread of the application will block as a result. This may cause the application to become unresponsive and lead to container healthcheck failure. If you use the non-blocking mode, the container's logs are instead stored in an in-memory intermediate buffer configured with the max-buffer-size option. This prevents the application from becoming unresponsive when logs cannot be sent. We recommend using this mode if you want to ensure service availability and are okay with some log loss. For more information, see Preventing log loss with non-blocking mode in the awslogs container log driver. You can set a default mode for all containers in a specific Region by using the defaultLogDriverMode account setting. If you don't specify the mode option or configure the account setting, Amazon ECS will default to the non-blocking mode. For more information about the account setting, see Default log driver mode in the Amazon Elastic Container Service Developer Guide. On June 25, 2025, Amazon ECS changed the default log driver mode from blocking to non-blocking to prioritize task availability over logging. To continue using the blocking mode after this change, do one of the following: Set the mode option in your container definition's logConfiguration as blocking. Set the defaultLogDriverMode account setting to blocking. + max-buffer-size Required: No Default value: 10m When non-blocking mode is used, the max-buffer-size log option controls the size of the buffer that's used for intermediate message storage. Make sure to specify an adequate buffer size based on your application. When the buffer fills up, further logs cannot be stored. Logs that cannot be stored are lost. \n To route logs using the ``splunk`` log router, you need to specify a ``splunk-token`` and a ``splunk-url``.\n When you use the ``awsfirelens`` log router to route logs to an AWS Service or AWS Partner Network destination for log storage and analytics, you can set the ``log-driver-buffer-limit`` option to limit the number of events that are buffered in memory, before being sent to the log router container. It can help to resolve potential log loss issue because high throughput might result in memory running out for the buffer inside of Docker.\n Other options you can specify when using ``awsfirelens`` to route logs depend on the destination. When you export logs to Amazon Data Firehose, you can specify the AWS Region with ``region`` and a name for the log stream with ``delivery_stream``.\n When you export logs to Amazon Kinesis Data Streams, you can specify an AWS Region with ``region`` and a data stream name with ``stream``.\n  When you export logs to Amazon OpenSearch Service, you can specify options like ``Name``, ``Host`` (OpenSearch Service endpoint without protocol), ``Port``, ``Index``, ``Type``, ``Aws_auth``, ``Aws_region``, ``Suppress_Type_Name``, and ``tls``. For more information, see [Under the hood: FireLens for Amazon ECS Tasks](https://docs.aws.amazon.com/containers/under-the-hood-firelens-for-amazon-ecs-tasks/).\n When you export logs to Amazon S3, you can specify the bucket using the ``bucket`` option. You can also specify ``region``, ``total_file_size``, ``upload_timeout``, and ``use_put_object`` as options.\n This parameter requires version 1.19 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: ``sudo docker version --format '{{.Server.APIVersion}}'``",
    }),
  ),
  LogDriver: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The log driver to use for the container.\n For tasks on FARGATElong, the supported log drivers are ``awslogs``, ``splunk``, and ``awsfirelens``.\n For tasks hosted on Amazon EC2 instances, the supported log drivers are ``awslogs``, ``fluentd``, ``gelf``, ``json-file``, ``journald``, ``syslog``, ``splunk``, and ``awsfirelens``.\n For more information about using the ``awslogs`` log driver, see [Send Amazon ECS logs to CloudWatch](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html) in the *Amazon Elastic Container Service Developer Guide*.\n For more information about using the ``awsfirelens`` log driver, see [Send Amazon ECS logs to an service or Partner](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html).\n  If you have a custom driver that isn't listed, you can fork the Amazon ECS container agent project that's [available on GitHub](https://docs.aws.amazon.com/https://github.com/aws/amazon-ecs-agent) and customize it to work with that driver. We encourage you to submit pull requests for changes that you would like to have included. However, we don't currently provide support for running modified copies of this software.",
    }),
  ),
}).annotate({
  description:
    "The log configuration for the container. This parameter maps to ``LogConfig`` in the docker container create command and the ``--log-driver`` option to docker run.\n By default, containers use the same logging driver that the Docker daemon uses. However, the container might use a different logging driver than the Docker daemon by specifying a log driver configuration in the container definition.\n Understand the following when specifying a log configuration for your containers.\n  +  Amazon ECS currently supports a subset of the logging drivers available to the Docker daemon. Additional log drivers may be available in future releases of the Amazon ECS container agent.\n For tasks on FARGATElong, the supported log drivers are ``awslogs``, ``splunk``, and ``awsfirelens``.\n For tasks hosted on Amazon EC2 instances, the supported log drivers are ``awslogs``, ``fluentd``, ``gelf``, ``json-file``, ``journald``,``syslog``, ``splunk``, and ``awsfirelens``.\n  +  This parameter requires version 1.18 of the Docker Remote API or greater on your container instance.\n  +  For tasks that are hosted on Amazon EC2 instances, the Amazon ECS container agent must register the available logging drivers with the ``ECS_AVAILABLE_LOGGING_DRIVERS`` environment variable before containers placed on that instance can use these log configuration options. For more information, see [Amazon ECS container agent configuration](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html) in the *Amazon Elastic Container Service Developer Guide*.\n  +  For tasks that are on FARGATElong, because you don't have access to the underlying infrastructure your tasks are hosted on, any additional software needed must be installed outside of the task. For example, the Fluentd output aggregators or a remote host running Logstash to send Gelf logs to.",
  identifier: "LogConfiguration",
});
interface ServiceConnectConfiguration {
  readonly Services?: ResourceInputItems_5;
  readonly AccessLogConfiguration?: ServiceConnectAccessLogConfiguration;
  readonly Enabled: boolean;
  readonly LogConfiguration?: LogConfiguration;
  readonly Namespace?: string;
}
const ServiceConnectConfiguration = Schema.Struct({
  Services: Schema.optionalKey(ResourceInputItems_5),
  AccessLogConfiguration: Schema.optionalKey(
    ServiceConnectAccessLogConfiguration,
  ),
  Enabled: Schema.Boolean.annotate({
    description: "Specifies whether to use Service Connect with this service.",
  }),
  LogConfiguration: Schema.optionalKey(LogConfiguration),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The namespace name or full Amazon Resource Name (ARN) of the CMAPlong namespace for use with Service Connect. The namespace must be in the same AWS Region as the Amazon ECS service and cluster. The type of namespace doesn't affect Service Connect. For more information about CMAPlong, see [Working with Services](https://docs.aws.amazon.com/cloud-map/latest/dg/working-with-services.html) in the *Developer Guide*.",
    }),
  ),
}).annotate({
  description:
    "The Service Connect configuration of your Amazon ECS service. The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.\n Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see [Service Connect](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "ServiceConnectConfiguration",
});
interface VpcLatticeConfiguration {
  readonly TargetGroupArn: string;
  readonly PortName: string;
  readonly RoleArn: string;
}
const VpcLatticeConfiguration = Schema.Struct({
  TargetGroupArn: Schema.String.annotate({
    description:
      "The full Amazon Resource Name (ARN) of the target group or groups associated with the VPC Lattice configuration that the Amazon ECS tasks will be registered to.",
  }),
  PortName: Schema.String.annotate({
    description:
      "The name of the port mapping to register in the VPC Lattice target group. This is the name of the ``portMapping`` you defined in your task definition.",
  }),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role to associate with this VPC Lattice configuration. This is the Amazon ECS infrastructure IAM role that is used to manage your VPC Lattice infrastructure.",
  }),
}).annotate({
  description:
    "The VPC Lattice configuration for your service that holds the information for the target group(s) Amazon ECS tasks will be registered to.",
  identifier: "VpcLatticeConfiguration",
});
type ResourceInputItems_7 = globalThis.ReadonlyArray<VpcLatticeConfiguration>;
const ResourceInputItems_7 = Schema.Array(VpcLatticeConfiguration).annotate({
  description: "The VPC Lattice configuration for the service being created.",
});
interface DeploymentController {
  readonly Type?: "CODE_DEPLOY" | "ECS" | "EXTERNAL";
}
const DeploymentController = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals(["CODE_DEPLOY", "ECS", "EXTERNAL"]).annotate({
      description:
        "The deployment controller type to use.\n The deployment controller is the mechanism that determines how tasks are deployed for your service. The valid options are:\n  +  ECS\n When you create a service which uses the ``ECS`` deployment controller, you can choose between the following deployment strategies:\n  +  ``ROLLING``: When you create a service which uses the *rolling update* (``ROLLING``) deployment strategy, the ECS service scheduler replaces the currently running tasks with new tasks. The number of tasks that ECS adds or removes from the service during a rolling update is controlled by the service deployment configuration. \n Rolling update deployments are best suited for the following scenarios:\n  +  Gradual service updates: You need to update your service incrementally without taking the entire service offline at once.\n  +  Limited resource requirements: You want to avoid the additional resource costs of running two complete environments simultaneously (as required by blue/green deployments).\n  +  Acceptable deployment time: Your application can tolerate a longer deployment process, as rolling updates replace tasks one by one.\n  +  No need for instant roll back: Your service can tolerate a rollback process that takes minutes rather than seconds.\n  +  Simple deployment process: You prefer a straightforward deployment approach without the complexity of managing multiple environments, target groups, and listeners.\n  +  No load balancer requirement: Your service doesn't use or require a load balancer, ALB, NLB, or Service Connect (which are required for blue/green deployments).\n  +  Stateful applications: Your application maintains state that makes it difficult to run two parallel environments.\n  +  Cost sensitivity: You want to minimize deployment costs by not running duplicate environments during deployment.\n  \n Rolling updates are the default deployment strategy for services and provide a balance between deployment safety and resource efficiency for many common application scenarios.\n  +  ``BLUE_GREEN``: A *blue/green* deployment strategy (``BLUE_GREEN``) is a release methodology that reduces downtime and risk by running two identical production environments called blue and green. With ECS blue/green deployments, you can validate new service revisions before directing production traffic to them. This approach provides a safer way to deploy changes with the ability to quickly roll back if needed.\n ECS blue/green deployments are best suited for the following scenarios:\n  +  Service validation: When you need to validate new service revisions before directing production traffic to them\n  +  Zero downtime: When your service requires zero-downtime deployments\n  +  Instant roll back: When you need the ability to quickly roll back if issues are detected\n  +  Load balancer requirement: When your service uses ALB, NLB, or Service Connect\n  \n  \n  +  External\n Use a third-party deployment controller.\n  +  Blue/green deployment (powered by ACD)\n ACD installs an updated version of the application as a new replacement task set and reroutes production traffic from the original application task set to the replacement task set. The original task set is terminated after a successful deployment. Use this deployment controller to verify a new deployment of a service before sending production traffic to it.\n  \n When updating the deployment controller for a service, consider the following depending on the type of migration you're performing.\n  +  If you have a template that contains the ``EXTERNAL`` deployment controller information as well as ``TaskSet`` and ``PrimaryTaskSet`` resources, and you remove the task set resources from the template when updating from ``EXTERNAL`` to ``ECS``, the ``DescribeTaskSet`` and ``DeleteTaskSet`` API calls will return a 400 error after the deployment controller is updated to ``ECS``. This results in a delete failure on the task set resources, even though the stack transitions to ``UPDATE_COMPLETE`` status. For more information, see [Resource removed from stack but not deleted](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-resource-removed-not-deleted) in the CFNlong User Guide. To fix this issue, delete the task sets directly using the ECS``DeleteTaskSet`` API. For more information about how to delete a task set, see [DeleteTaskSet](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DeleteTaskSet.html) in the ECSlong API Reference.\n  +  If you're migrating from ``CODE_DEPLOY`` to ``ECS`` with a new task definition and CFN performs a rollback operation, the ECS``UpdateService`` request fails with the following error:\n Resource handler returned message: \"Invalid request provided: Unable to update task definition on services with a CODE_DEPLOY deployment controller. \n  +  After a successful migration from ``ECS`` to ``EXTERNAL`` deployment controller, you need to manually remove the ``ACTIVE`` task set, because ECS no longer manages the deployment. For information about how to delete a task set, see [DeleteTaskSet](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DeleteTaskSet.html) in the ECSlong API Reference.",
    }),
  ),
}).annotate({
  description: "The deployment controller to use for the service.",
  identifier: "DeploymentController",
});
interface CanaryConfiguration {
  readonly CanaryPercent?: number;
  readonly CanaryBakeTimeInMinutes?: number;
}
const CanaryConfiguration = Schema.Struct({
  CanaryPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of production traffic to shift to the new service revision during the canary phase. Valid values are multiples of 0.1 from 0.1 to 100.0. The default value is 5.0.",
    })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0.1).annotate({
          expected: "a value greater than or equal to 0.1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      )
      .check(
        Schema.isMultipleOf(0.1).annotate({
          expected: "a value that is a multiple of 0.1",
        }),
      ),
  ),
  CanaryBakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time in minutes to wait during the canary phase before shifting the remaining production traffic to the new service revision. Valid values are 0 to 1440 minutes (24 hours). The default value is 10.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1440).annotate({
          expected: "a value less than or equal to 1440",
        }),
      ),
  ),
}).annotate({
  description:
    "Configuration for a canary deployment strategy that shifts a fixed percentage of traffic to the new service revision, waits for a specified bake time, then shifts the remaining traffic. \n The following validation applies only to Canary deployments created through CFN. CFN operations time out after 36 hours. Canary deployments can approach this limit because of their extended duration. This can cause CFN to roll back the deployment. To prevent timeout-related rollbacks, CFN rejects deployments when the calculated deployment time exceeds 33 hours based on your template configuration: \n  ``BakeTimeInMinutes + CanaryBakeTimeInMinutes`` \n Additional backend processes (such as task scaling and running lifecycle hooks) can extend deployment time beyond these calculations. Even deployments under the 33-hour threshold might still time out if these processes cause the total duration to exceed 36 hours.",
  identifier: "CanaryConfiguration",
});
interface HookTimeoutConfig {
  readonly Action?: "ROLLBACK" | "CONTINUE";
  readonly TimeoutInMinutes?: number;
}
const HookTimeoutConfig = Schema.Struct({
  Action: Schema.optionalKey(
    Schema.Literals(["ROLLBACK", "CONTINUE"]).annotate({ description: "" }),
  ),
  TimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ description: "" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20160).annotate({
          expected: "a value less than or equal to 20160",
        }),
      ),
  ),
}).annotate({ description: "", identifier: "HookTimeoutConfig" });
type ResourceInputItems_8 = globalThis.ReadonlyArray<
  | "RECONCILE_SERVICE"
  | "PRE_SCALE_UP"
  | "POST_SCALE_UP"
  | "TEST_TRAFFIC_SHIFT"
  | "POST_TEST_TRAFFIC_SHIFT"
  | "PRE_PRODUCTION_TRAFFIC_SHIFT"
  | "PRODUCTION_TRAFFIC_SHIFT"
  | "POST_PRODUCTION_TRAFFIC_SHIFT"
>;
const ResourceInputItems_8 = Schema.Array(
  Schema.Literals([
    "RECONCILE_SERVICE",
    "PRE_SCALE_UP",
    "POST_SCALE_UP",
    "TEST_TRAFFIC_SHIFT",
    "POST_TEST_TRAFFIC_SHIFT",
    "PRE_PRODUCTION_TRAFFIC_SHIFT",
    "PRODUCTION_TRAFFIC_SHIFT",
    "POST_PRODUCTION_TRAFFIC_SHIFT",
  ]),
)
  .annotate({
    description:
      "The lifecycle stages at which to run the hook. Choose from these valid values:\n  +  RECONCILE_SERVICE\n The reconciliation stage that only happens when you start a new service deployment with more than 1 service revision in an ACTIVE state.\n You can use a lifecycle hook for this stage.\n  +  PRE_SCALE_UP\n The green service revision has not started. The blue service revision is handling 100% of the production traffic. There is no test traffic.\n You can use a lifecycle hook for this stage.\n  +  POST_SCALE_UP\n The green service revision has started. The blue service revision is handling 100% of the production traffic. There is no test traffic.\n You can use a lifecycle hook for this stage.\n  +  TEST_TRAFFIC_SHIFT\n The blue and green service revisions are running. The blue service revision handles 100% of the production traffic. The green service revision is migrating from 0% to 100% of test traffic.\n You can use a lifecycle hook for this stage.\n  +  POST_TEST_TRAFFIC_SHIFT\n The test traffic shift is complete. The green service revision handles 100% of the test traffic.\n You can use a lifecycle hook for this stage.\n  +  PRE_PRODUCTION_TRAFFIC_SHIFT\n Occurs before production traffic shift. For linear and canary deployments, this stage is invoked before every traffic shift step.\n You can use a lifecycle hook for this stage.\n  +  PRODUCTION_TRAFFIC_SHIFT\n Production traffic is shifting to the green service revision. The green service revision is migrating from 0% to 100% of production traffic. For linear and canary deployments, this stage is invoked at every traffic shift step.\n You can use a lifecycle hook for this stage.\n  +  POST_PRODUCTION_TRAFFIC_SHIFT\n The production traffic shift is complete.\n You can use a lifecycle hook for this stage.\n  \n  ``PAUSE`` hooks cannot be configured at ``TEST_TRAFFIC_SHIFT`` or ``PRODUCTION_TRAFFIC_SHIFT`` stages. These stages are only valid for ``AWS_LAMBDA`` hooks.\n  You must provide this parameter when configuring a deployment lifecycle hook.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  );
type ResourceInputAlternatives_5 = "AWS_LAMBDA" | "PAUSE";
const ResourceInputAlternatives_5 = Schema.Literals([
  "AWS_LAMBDA",
  "PAUSE",
]).annotate({
  description:
    "The type of action the lifecycle hook performs. Valid values are:\n  +  ``AWS_LAMBDA`` - Invokes a Lambda function at the specified lifecycle stage. This is the default value.\n  +  ``PAUSE`` - Pauses the deployment at the specified lifecycle stage until you call ``ContinueServiceDeployment`` to continue or roll back.\n  \n This field is optional. If not specified, the default value is ``AWS_LAMBDA``.",
});
interface DeploymentLifecycleHook {
  readonly TimeoutConfiguration?: HookTimeoutConfig;
  readonly LifecycleStages: ResourceInputItems_8;
  readonly TargetType?: ResourceInputAlternatives_5;
  readonly HookTargetArn?: string;
  readonly HookDetails?:
    | string
    | {
        readonly [x: string]: ResourceInputJson;
      };
  readonly RoleArn?: string;
}
const DeploymentLifecycleHook = Schema.Struct({
  TimeoutConfiguration: Schema.optionalKey(HookTimeoutConfig),
  LifecycleStages: ResourceInputItems_8,
  TargetType: Schema.optionalKey(ResourceInputAlternatives_5),
  HookTargetArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the hook target. For ``AWS_LAMBDA`` hooks, this is the Lambda function ARN. This field is not applicable for ``PAUSE`` hooks.\n You must provide this parameter when configuring an ``AWS_LAMBDA`` lifecycle hook.",
    }),
  ),
  HookDetails: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ]).annotate({
      description:
        "Use this field to specify custom parameters that ECS passes to your hook target invocations (such as a Lambda function).\n This field must be a JSON object as a string.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM role that grants Amazon ECS permission to call Lambda functions on your behalf.\n For more information, see [Permissions required for Lambda functions in Amazon ECS blue/green deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/blue-green-permissions.html) in the *Amazon Elastic Container Service Developer Guide*.",
    }),
  ),
}).annotate({
  description:
    "A deployment lifecycle hook runs custom logic or pauses the deployment at specific stages of the deployment process. You can use Lambda functions or pause hooks as hook targets.\n For more information, see [Lifecycle hooks for Amazon ECS service deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-lifecycle-hooks.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "DeploymentLifecycleHook",
});
interface DeploymentAlarms {
  readonly AlarmNames: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudwatch";
        readonly resource: "alarm";
      }>
    | string
  >;
  readonly Enable: boolean;
  readonly Rollback: boolean;
}
const DeploymentAlarms = Schema.Struct({
  AlarmNames: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudwatch"),
            resource: Schema.Literal("alarm"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AlarmName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ).annotate({
    description:
      'One or more CloudWatch alarm names. Use a "," to separate the alarms.',
  }),
  Enable: Schema.Boolean.annotate({
    description:
      "Determines whether to use the CloudWatch alarm option in the service deployment process.",
  }),
  Rollback: Schema.Boolean.annotate({
    description:
      "Determines whether to configure Amazon ECS to roll back the service if a service deployment fails. If rollback is used, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.",
  }),
}).annotate({
  description:
    "One of the methods which provide a way for you to quickly identify when a deployment has failed, and then to optionally roll back the failure to the last working deployment.\n When the alarms are generated, Amazon ECS sets the service deployment to failed. Set the rollback parameter to have Amazon ECS to roll back your service to the last completed deployment after a failure.\n You can only use the ``DeploymentAlarms`` method to detect failures when the ``DeploymentController`` is set to ``ECS``.\n For more information, see [Rolling update](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "DeploymentAlarms",
});
type ResourceInputAlternatives_6 =
  | "ROLLING"
  | "BLUE_GREEN"
  | "LINEAR"
  | "CANARY";
const ResourceInputAlternatives_6 = Schema.Literals([
  "ROLLING",
  "BLUE_GREEN",
  "LINEAR",
  "CANARY",
]).annotate({
  description:
    "The deployment strategy for the service. Choose from these valid values:\n  +  ``ROLLING`` - When you create a service which uses the rolling update (``ROLLING``) deployment strategy, the Amazon ECS service scheduler replaces the currently running tasks with new tasks. The number of tasks that Amazon ECS adds or removes from the service during a rolling update is controlled by the service deployment configuration.\n  +  ``BLUE_GREEN`` - A blue/green deployment strategy (``BLUE_GREEN``) is a release methodology that reduces downtime and risk by running two identical production environments called blue and green. With Amazon ECS blue/green deployments, you can validate new service revisions before directing production traffic to them. This approach provides a safer way to deploy changes with the ability to quickly roll back if needed.\n  +  ``LINEAR`` - A *linear* deployment strategy (``LINEAR``) gradually shifts traffic from the current production environment to a new environment in equal percentages over time. With Amazon ECS linear deployments, you can control the pace of traffic shifting and validate new service revisions with increasing amounts of production traffic.\n  +  ``CANARY`` - A *canary* deployment strategy (``CANARY``) shifts a small percentage of traffic to the new service revision first, then shifts the remaining traffic all at once after a specified time period. This allows you to test the new version with a subset of users before full deployment.",
});
interface ThresholdConfiguration {
  readonly Type: "COUNT" | "BOUNDED_PERCENT" | "UNBOUNDED_PERCENT";
  readonly Value: number;
}
const ThresholdConfiguration = Schema.Struct({
  Type: Schema.Literals(["COUNT", "BOUNDED_PERCENT", "UNBOUNDED_PERCENT"]),
  Value: Schema.Int,
}).annotate({ description: "", identifier: "ThresholdConfiguration" });
interface DeploymentCircuitBreaker {
  readonly ThresholdConfiguration?: ThresholdConfiguration;
  readonly Enable: boolean;
  readonly ResetOnHealthyTask?: boolean;
  readonly Rollback: boolean;
}
const DeploymentCircuitBreaker = Schema.Struct({
  ThresholdConfiguration: Schema.optionalKey(ThresholdConfiguration),
  Enable: Schema.Boolean.annotate({
    description:
      "Determines whether to use the deployment circuit breaker logic for the service.",
  }),
  ResetOnHealthyTask: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  Rollback: Schema.Boolean.annotate({
    description:
      "Determines whether to configure Amazon ECS to roll back the service if a service deployment fails. If rollback is on, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.",
  }),
}).annotate({
  description:
    "The deployment circuit breaker can only be used for services using the rolling update (``ECS``) deployment type.\n  The *deployment circuit breaker* determines whether a service deployment will fail if the service can't reach a steady state. If it is turned on, a service deployment will transition to a failed state and stop launching new tasks. You can also configure Amazon ECS to roll back your service to the last completed deployment after a failure. For more information, see [Rolling update](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html) in the *Amazon Elastic Container Service Developer Guide*.\n For more information about API failure reasons, see [API failure reasons](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "DeploymentCircuitBreaker",
});
interface LinearConfiguration {
  readonly StepBakeTimeInMinutes?: number;
  readonly StepPercent?: number;
}
const LinearConfiguration = Schema.Struct({
  StepBakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time in minutes to wait between each traffic shifting step during a linear deployment. Valid values are 0 to 1440 minutes (24 hours). The default value is 6. This bake time is not applied after reaching 100 percent traffic.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1440).annotate({
          expected: "a value less than or equal to 1440",
        }),
      ),
  ),
  StepPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of production traffic to shift in each step during a linear deployment. Valid values are multiples of 0.1 from 3.0 to 100.0. The default value is 10.0.",
    })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(3).annotate({
          expected: "a value greater than or equal to 3",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      )
      .check(
        Schema.isMultipleOf(0.1).annotate({
          expected: "a value that is a multiple of 0.1",
        }),
      ),
  ),
}).annotate({
  description:
    "Configuration for a linear deployment strategy that shifts production traffic in equal percentage increments with configurable wait times between each step until 100 percent of traffic is shifted to the new service revision. \n The following validation applies only to Linear deployments created through CFN. CFN operations time out after 36 hours. Linear deployments can approach this limit because of their extended duration. This can cause CFN to roll back the deployment. To prevent timeout-related rollbacks, CFN rejects deployments when the calculated deployment time exceeds 33 hours based on your template configuration: \n  ``BakeTimeInMinutes + (StepBakeTimeInMinutes × Number of deployment steps)`` \n Where the number of deployment steps is calculated as follows:\n  +  *If StepPercent evenly divides by 100*: The number of deployment steps equals ``(100 ÷ StepPercent) - 1``\n  +  *Otherwise*: The number of deployment steps equals the floor of ``100 ÷ StepPercent``. For example, if ``StepPercent`` is 11, the number of deployment steps is 9 (not 9.1).\n  \n This calculation reflects that CFN doesn't apply the step bake time after the final traffic shift reaches 100%. For example, with a ``StepPercent`` of 50%, there are actually two traffic shifts, but only one deployment step is counted for validation purposes because the bake time is applied only after the first 50% shift, not after reaching 100%.\n Additional backend processes (such as task scaling and running lifecycle hooks) can extend deployment time beyond these calculations. Even deployments under the 33-hour threshold might still time out if these processes cause the total duration to exceed 36 hours.",
  identifier: "LinearConfiguration",
});
interface DeploymentConfiguration {
  readonly CanaryConfiguration?: CanaryConfiguration;
  readonly BakeTimeInMinutes?: number;
  readonly LifecycleHooks?: globalThis.ReadonlyArray<DeploymentLifecycleHook>;
  readonly Alarms?: DeploymentAlarms;
  readonly Strategy?: ResourceInputAlternatives_6;
  readonly DeploymentCircuitBreaker?: DeploymentCircuitBreaker;
  readonly MaximumPercent?: number;
  readonly MinimumHealthyPercent?: number;
  readonly LinearConfiguration?: LinearConfiguration;
}
const DeploymentConfiguration = Schema.Struct({
  CanaryConfiguration: Schema.optionalKey(CanaryConfiguration),
  BakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The duration waiting before terminating the previous service revision and marking a deployment complete.\n The following rules apply when you don't specify a value:\n  +  For blue/green, linear, and canary deployments, the value is set to 15 minutes.\n  +  For rolling deployments, there is no bake time set by default.\n  +  The external deployment controller (``EXTERNAL``) and the ACD blue/green deployment controller (``CODE_DEPLOY``) do not support the ``BakeTimeInMinutes`` parameter.\n  \n  If you provide a bake time for a rolling deployment, the CloudFormation handler timeout is increased to the maximum of 36 hours, matching the timeout for blue/green, linear, and canary deployments.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1440).annotate({
          expected: "a value less than or equal to 1440",
        }),
      ),
  ),
  LifecycleHooks: Schema.optionalKey(
    Schema.Array(DeploymentLifecycleHook).annotate({
      description:
        "An array of deployment lifecycle hook objects to run custom logic or pause the deployment at specific stages of the deployment lifecycle.",
    }),
  ),
  Alarms: Schema.optionalKey(DeploymentAlarms),
  Strategy: Schema.optionalKey(ResourceInputAlternatives_6),
  DeploymentCircuitBreaker: Schema.optionalKey(DeploymentCircuitBreaker),
  MaximumPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If a service is using the rolling update (``ECS``) deployment type, the ``maximumPercent`` parameter represents an upper limit on the number of your service's tasks that are allowed in the ``RUNNING`` or ``PENDING`` state during a deployment, as a percentage of the ``desiredCount`` (rounded down to the nearest integer). This parameter enables you to define the deployment batch size. For example, if your service is using the ``REPLICA`` service scheduler and has a ``desiredCount`` of four tasks and a ``maximumPercent`` value of 200%, the scheduler may start four new tasks before stopping the four older tasks (provided that the cluster resources required to do this are available). The default ``maximumPercent`` value for a service using the ``REPLICA`` service scheduler is 200%.\n The Amazon ECS scheduler uses this parameter to replace unhealthy tasks by starting replacement tasks first and then stopping the unhealthy tasks, as long as cluster resources for starting replacement tasks are available. For more information about how the scheduler replaces unhealthy tasks, see [Amazon ECS services](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html).\n If a service is using either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types, and tasks in the service use the EC2 launch type, the *maximum percent* value is set to the default value. The *maximum percent* value is used to define the upper limit on the number of the tasks in the service that remain in the ``RUNNING`` state while the container instances are in the ``DRAINING`` state.\n  You can't specify a custom ``maximumPercent`` value for a service that uses either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types and has tasks that use the EC2 launch type.\n  If the service uses either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types, and the tasks in the service use the Fargate launch type, the maximum percent value is not used. The value is still returned when describing your service.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  MinimumHealthyPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If a service is using the rolling update (``ECS``) deployment type, the ``minimumHealthyPercent`` represents a lower limit on the number of your service's tasks that must remain in the ``RUNNING`` state during a deployment, as a percentage of the ``desiredCount`` (rounded up to the nearest integer). This parameter enables you to deploy without using additional cluster capacity. For example, if your service has a ``desiredCount`` of four tasks and a ``minimumHealthyPercent`` of 50%, the service scheduler may stop two existing tasks to free up cluster capacity before starting two new tasks. \n  If any tasks are unhealthy and if ``maximumPercent`` doesn't allow the Amazon ECS scheduler to start replacement tasks, the scheduler stops the unhealthy tasks one-by-one — using the ``minimumHealthyPercent`` as a constraint — to clear up capacity to launch replacement tasks. For more information about how the scheduler replaces unhealthy tasks, see [Amazon ECS services](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html). \n For services that *do not* use a load balancer, the following should be noted:\n  +  A service is considered healthy if all essential containers within the tasks in the service pass their health checks.\n  +  If a task has no essential containers with a health check defined, the service scheduler will wait for 40 seconds after a task reaches a ``RUNNING`` state before the task is counted towards the minimum healthy percent total.\n  +  If a task has one or more essential containers with a health check defined, the service scheduler will wait for the task to reach a healthy status before counting it towards the minimum healthy percent total. A task is considered healthy when all essential containers within the task have passed their health checks. The amount of time the service scheduler can wait for is determined by the container health check settings. \n  \n For services that *do* use a load balancer, the following should be noted:\n  +  If a task has no essential containers with a health check defined, the service scheduler will wait for the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.\n  +  If a task has an essential container with a health check defined, the service scheduler will wait for both the task to reach a healthy status and the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.\n  \n The default value for a replica service for ``minimumHealthyPercent`` is 100%. The default ``minimumHealthyPercent`` value for a service using the ``DAEMON`` service schedule is 0% for the CLI, the AWS SDKs, and the APIs and 50% for the AWS Management Console.\n The minimum number of healthy tasks during a deployment is the ``desiredCount`` multiplied by the ``minimumHealthyPercent``/100, rounded up to the nearest integer value.\n If a service is using either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types and is running tasks that use the EC2 launch type, the *minimum healthy percent* value is set to the default value. The *minimum healthy percent* value is used to define the lower limit on the number of the tasks in the service that remain in the ``RUNNING`` state while the container instances are in the ``DRAINING`` state.\n  You can't specify a custom ``minimumHealthyPercent`` value for a service that uses either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types and has tasks that use the EC2 launch type.\n  If a service is using either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types and is running tasks that use the Fargate launch type, the minimum healthy percent value is not used, although it is returned when describing your service.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  LinearConfiguration: Schema.optionalKey(LinearConfiguration),
}).annotate({
  description:
    "Optional deployment parameters that control how many tasks run during a deployment and the ordering of stopping and starting tasks.",
  identifier: "DeploymentConfiguration",
});
interface CapacityProviderStrategyItem_1 {
  readonly CapacityProvider?: string;
  readonly Base?: number;
  readonly Weight?: number;
}
const CapacityProviderStrategyItem_1 = Schema.Struct({
  CapacityProvider: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The short name of the capacity provider. This can be either an AWS managed capacity provider (``FARGATE`` or ``FARGATE_SPOT``) or the name of a custom capacity provider that you created.",
    }),
  ),
  Base: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The *base* value designates how many tasks, at a minimum, to run on the specified capacity provider for each service. Only one capacity provider in a capacity provider strategy can have a *base* defined. If no value is specified, the default value of ``0`` is used.\n Base value characteristics:\n  +  Only one capacity provider in a strategy can have a base defined\n  +  The default value is ``0`` if not specified\n  +  The valid range is 0 to 100,000\n  +  Base requirements are satisfied first before weight distribution",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Weight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The *weight* value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The ``weight`` value is taken into consideration after the ``base`` value, if defined, is satisfied.\n If no ``weight`` value is specified, the default value of ``0`` is used. When multiple capacity providers are specified within a capacity provider strategy, at least one of the capacity providers must have a weight value greater than zero and any capacity providers with a weight of ``0`` can't be used to place tasks. If you specify multiple capacity providers in a strategy that all have a weight of ``0``, any ``RunTask`` or ``CreateService`` actions using the capacity provider strategy will fail.\n Weight value characteristics:\n  +  Weight is considered after the base value is satisfied\n  +  The default value is ``0`` if not specified\n  +  The valid range is 0 to 1,000\n  +  At least one capacity provider must have a weight greater than zero\n  +  Capacity providers with weight of ``0`` cannot place tasks\n  \n Task distribution logic:\n  1.  Base satisfaction: The minimum number of tasks specified by the base value are placed on that capacity provider\n  1.  Weight distribution: After base requirements are met, additional tasks are distributed according to weight ratios\n  \n Examples:\n Equal Distribution: Two capacity providers both with weight ``1`` will split tasks evenly after base requirements are met.\n Weighted Distribution: If capacityProviderA has weight ``1`` and capacityProviderB has weight ``4``, then for every 1 task on A, 4 tasks will run on B.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "The details of a capacity provider strategy. A capacity provider strategy can be set when using the ``RunTask`` or ``CreateService`` APIs or as the default capacity provider strategy for a cluster with the ``CreateCluster`` API.\n Only capacity providers that are already associated with a cluster and have an ``ACTIVE`` or ``UPDATING`` status can be used in a capacity provider strategy. The ``PutClusterCapacityProviders`` API is used to associate a capacity provider with a cluster.\n If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New Auto Scaling group capacity providers can be created with the ``CreateCapacityProvider`` API operation.\n To use an FARGATElong capacity provider, specify either the ``FARGATE`` or ``FARGATE_SPOT`` capacity providers. The FARGATElong capacity providers are available to all accounts and only need to be associated with a cluster to be used in a capacity provider strategy.",
  identifier: "CapacityProviderStrategyItem_1",
});
interface AwsVpcConfiguration_1 {
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly Subnets?: globalThis.ReadonlyArray<string>;
  readonly AssignPublicIp?: ResourceInputAlternatives_4;
}
const AwsVpcConfiguration_1 = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The IDs of the security groups associated with the task or service. If you don't specify a security group, the default security group for the VPC is used. There's a limit of 5 security groups that can be specified.\n  All specified security groups must be from the same VPC.",
    }),
  ),
  Subnets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The IDs of the subnets associated with the task or service. There's a limit of 16 subnets that can be specified.\n  All specified subnets must be from the same VPC.",
    }),
  ),
  AssignPublicIp: Schema.optionalKey(ResourceInputAlternatives_4),
}).annotate({
  description:
    'An object representing the networking details for a task or service. For example ``awsVpcConfiguration={subnets=["subnet-12344321"],securityGroups=["sg-12344321"]}``.',
  identifier: "AwsVpcConfiguration_1",
});
interface NetworkConfiguration_1 {
  readonly AwsvpcConfiguration?: AwsVpcConfiguration_1;
}
const NetworkConfiguration_1 = Schema.Struct({
  AwsvpcConfiguration: Schema.optionalKey(AwsVpcConfiguration_1),
}).annotate({
  description: "The network configuration for a task or service.",
  identifier: "NetworkConfiguration_1",
});
interface LoadBalancer_1 {
  readonly TargetGroupArn?: string;
  readonly LoadBalancerName?: string;
  readonly ContainerName?: string;
  readonly ContainerPort?: number;
  readonly AdvancedConfiguration?: AdvancedConfiguration;
}
const LoadBalancer_1 = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The full Amazon Resource Name (ARN) of the Elastic Load Balancing target group or groups associated with a service or task set.\n A target group ARN is only specified when using an Application Load Balancer or Network Load Balancer. \n For services using the ``ECS`` deployment controller, you can specify one or multiple target groups. For more information, see [Registering multiple target groups with a service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html) in the *Amazon Elastic Container Service Developer Guide*.\n For services using the ``CODE_DEPLOY`` deployment controller, you're required to define two target groups for the load balancer. For more information, see [Blue/green deployment with CodeDeploy](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html) in the *Amazon Elastic Container Service Developer Guide*.\n  If your service's task definition uses the ``awsvpc`` network mode, you must choose ``ip`` as the target type, not ``instance``. Do this when creating your target groups because tasks that use the ``awsvpc`` network mode are associated with an elastic network interface, not an Amazon EC2 instance. This network mode is required for the Fargate launch type.",
    }),
  ),
  LoadBalancerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the load balancer to associate with the Amazon ECS service or task set.\n If you are using an Application Load Balancer or a Network Load Balancer the load balancer name parameter should be omitted.",
    }),
  ),
  ContainerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the container (as it appears in a container definition) to associate with the load balancer.\n You need to specify the container name when configuring the target group for an Amazon ECS load balancer.",
    }),
  ),
  ContainerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port on the container to associate with the load balancer. This port must correspond to a ``containerPort`` in the task definition the tasks in the service are using. For tasks that use the EC2 launch type, the container instance they're launched on must allow ingress traffic on the ``hostPort`` of the port mapping.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  AdvancedConfiguration: Schema.optionalKey(AdvancedConfiguration),
}).annotate({
  description:
    "The ``LoadBalancer`` property specifies details on a load balancer that is used with a service.\n If the service is using the ``CODE_DEPLOY`` deployment controller, the service is required to use either an Application Load Balancer or Network Load Balancer. When you are creating an ACDlong deployment group, you specify two target groups (referred to as a ``targetGroupPair``). Each target group binds to a separate task set in the deployment. The load balancer can also have up to two listeners, a required listener for production traffic and an optional listener that allows you to test new revisions of the service before routing production traffic to it.\n Services with tasks that use the ``awsvpc`` network mode (for example, those with the Fargate launch type) only support Application Load Balancers and Network Load Balancers. Classic Load Balancers are not supported. Also, when you create any target groups for these services, you must choose ``ip`` as the target type, not ``instance``. Tasks that use the ``awsvpc`` network mode are associated with an elastic network interface, not an Amazon EC2 instance.",
  identifier: "LoadBalancer_1",
});
interface LogConfiguration_1 {
  readonly SecretOptions?: ResourceInputItems_6;
  readonly Options?: {
    readonly [x: string]: string;
  };
  readonly LogDriver?: string;
}
const LogConfiguration_1 = Schema.Struct({
  SecretOptions: Schema.optionalKey(ResourceInputItems_6),
  Options: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp .{1,}",
        }),
      ),
      Schema.String,
    ).annotate({
      description:
        "The configuration options to send to the log driver.\n The options you can specify depend on the log driver. Some of the options you can specify when you use the ``awslogs`` log driver to route logs to Amazon CloudWatch include the following:\n  + awslogs-create-group Required: No Specify whether you want the log group to be created automatically. If this option isn't specified, it defaults to false. Your IAM policy must include the logs:CreateLogGroup permission before you attempt to use awslogs-create-group. + awslogs-region Required: Yes Specify the Region that the awslogs log driver is to send your Docker logs to. You can choose to send all of your logs from clusters in different Regions to a single region in CloudWatch Logs. This is so that they're all visible in one location. Otherwise, you can separate them by Region for more granularity. Make sure that the specified log group exists in the Region that you specify with this option. + awslogs-group Required: Yes Make sure to specify a log group that the awslogs log driver sends its log streams to. + awslogs-stream-prefix Required: Yes, when using Fargate.Optional when using EC2. Use the awslogs-stream-prefix option to associate a log stream with the specified prefix, the container name, and the ID of the Amazon ECS task that the container belongs to. If you specify a prefix with this option, then the log stream takes the format prefix-name/container-name/ecs-task-id. If you don't specify a prefix with this option, then the log stream is named after the container ID that's assigned by the Docker daemon on the container instance. Because it's difficult to trace logs back to the container that sent them with just the Docker container ID (which is only available on the container instance), we recommend that you specify a prefix with this option. For Amazon ECS services, you can use the service name as the prefix. Doing so, you can trace log streams to the service that the container belongs to, the name of the container that sent them, and the ID of the task that the container belongs to. You must specify a stream-prefix for your logs to have your logs appear in the Log pane when using the Amazon ECS console. + awslogs-datetime-format Required: No This option defines a multiline start pattern in Python strftime format. A log message consists of a line that matches the pattern and any following lines that don’t match the pattern. The matched line is the delimiter between log messages. One example of a use case for using this format is for parsing output such as a stack dump, which might otherwise be logged in multiple entries. The correct pattern allows it to be captured in a single entry. For more information, see awslogs-datetime-format. You cannot configure both the awslogs-datetime-format and awslogs-multiline-pattern options. Multiline logging performs regular expression parsing and matching of all log messages. This might have a negative impact on logging performance. + awslogs-multiline-pattern Required: No This option defines a multiline start pattern that uses a regular expression. A log message consists of a line that matches the pattern and any following lines that don’t match the pattern. The matched line is the delimiter between log messages. For more information, see awslogs-multiline-pattern. This option is ignored if awslogs-datetime-format is also configured. You cannot configure both the awslogs-datetime-format and awslogs-multiline-pattern options. Multiline logging performs regular expression parsing and matching of all log messages. This might have a negative impact on logging performance. \n The following options apply to all supported log drivers.\n  + mode Required: No Valid values: non-blocking | blocking This option defines the delivery mode of log messages from the container to the log driver specified using logDriver. The delivery mode you choose affects application availability when the flow of logs from container is interrupted. If you use the blocking mode and the flow of logs is interrupted, calls from container code to write to the stdout and stderr streams will block. The logging thread of the application will block as a result. This may cause the application to become unresponsive and lead to container healthcheck failure. If you use the non-blocking mode, the container's logs are instead stored in an in-memory intermediate buffer configured with the max-buffer-size option. This prevents the application from becoming unresponsive when logs cannot be sent. We recommend using this mode if you want to ensure service availability and are okay with some log loss. For more information, see Preventing log loss with non-blocking mode in the awslogs container log driver. You can set a default mode for all containers in a specific Region by using the defaultLogDriverMode account setting. If you don't specify the mode option or configure the account setting, Amazon ECS will default to the non-blocking mode. For more information about the account setting, see Default log driver mode in the Amazon Elastic Container Service Developer Guide. On June 25, 2025, Amazon ECS changed the default log driver mode from blocking to non-blocking to prioritize task availability over logging. To continue using the blocking mode after this change, do one of the following: Set the mode option in your container definition's logConfiguration as blocking. Set the defaultLogDriverMode account setting to blocking. + max-buffer-size Required: No Default value: 10m When non-blocking mode is used, the max-buffer-size log option controls the size of the buffer that's used for intermediate message storage. Make sure to specify an adequate buffer size based on your application. When the buffer fills up, further logs cannot be stored. Logs that cannot be stored are lost. \n To route logs using the ``splunk`` log router, you need to specify a ``splunk-token`` and a ``splunk-url``.\n When you use the ``awsfirelens`` log router to route logs to an AWS Service or AWS Partner Network destination for log storage and analytics, you can set the ``log-driver-buffer-limit`` option to limit the number of events that are buffered in memory, before being sent to the log router container. It can help to resolve potential log loss issue because high throughput might result in memory running out for the buffer inside of Docker.\n Other options you can specify when using ``awsfirelens`` to route logs depend on the destination. When you export logs to Amazon Data Firehose, you can specify the AWS Region with ``region`` and a name for the log stream with ``delivery_stream``.\n When you export logs to Amazon Kinesis Data Streams, you can specify an AWS Region with ``region`` and a data stream name with ``stream``.\n  When you export logs to Amazon OpenSearch Service, you can specify options like ``Name``, ``Host`` (OpenSearch Service endpoint without protocol), ``Port``, ``Index``, ``Type``, ``Aws_auth``, ``Aws_region``, ``Suppress_Type_Name``, and ``tls``. For more information, see [Under the hood: FireLens for Amazon ECS Tasks](https://docs.aws.amazon.com/containers/under-the-hood-firelens-for-amazon-ecs-tasks/).\n When you export logs to Amazon S3, you can specify the bucket using the ``bucket`` option. You can also specify ``region``, ``total_file_size``, ``upload_timeout``, and ``use_put_object`` as options.\n This parameter requires version 1.19 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: ``sudo docker version --format '{{.Server.APIVersion}}'``",
    }),
  ),
  LogDriver: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The log driver to use for the container.\n For tasks on FARGATElong, the supported log drivers are ``awslogs``, ``splunk``, and ``awsfirelens``.\n For tasks hosted on Amazon EC2 instances, the supported log drivers are ``awslogs``, ``fluentd``, ``gelf``, ``json-file``, ``journald``, ``syslog``, ``splunk``, and ``awsfirelens``.\n For more information about using the ``awslogs`` log driver, see [Send Amazon ECS logs to CloudWatch](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html) in the *Amazon Elastic Container Service Developer Guide*.\n For more information about using the ``awsfirelens`` log driver, see [Send Amazon ECS logs to an service or Partner](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html).\n  If you have a custom driver that isn't listed, you can fork the Amazon ECS container agent project that's [available on GitHub](https://docs.aws.amazon.com/https://github.com/aws/amazon-ecs-agent) and customize it to work with that driver. We encourage you to submit pull requests for changes that you would like to have included. However, we don't currently provide support for running modified copies of this software.",
    }),
  ),
}).annotate({
  description:
    "The log configuration for the container. This parameter maps to ``LogConfig`` in the docker container create command and the ``--log-driver`` option to docker run.\n By default, containers use the same logging driver that the Docker daemon uses. However, the container might use a different logging driver than the Docker daemon by specifying a log driver configuration in the container definition.\n Understand the following when specifying a log configuration for your containers.\n  +  Amazon ECS currently supports a subset of the logging drivers available to the Docker daemon. Additional log drivers may be available in future releases of the Amazon ECS container agent.\n For tasks on FARGATElong, the supported log drivers are ``awslogs``, ``splunk``, and ``awsfirelens``.\n For tasks hosted on Amazon EC2 instances, the supported log drivers are ``awslogs``, ``fluentd``, ``gelf``, ``json-file``, ``journald``,``syslog``, ``splunk``, and ``awsfirelens``.\n  +  This parameter requires version 1.18 of the Docker Remote API or greater on your container instance.\n  +  For tasks that are hosted on Amazon EC2 instances, the Amazon ECS container agent must register the available logging drivers with the ``ECS_AVAILABLE_LOGGING_DRIVERS`` environment variable before containers placed on that instance can use these log configuration options. For more information, see [Amazon ECS container agent configuration](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html) in the *Amazon Elastic Container Service Developer Guide*.\n  +  For tasks that are on FARGATElong, because you don't have access to the underlying infrastructure your tasks are hosted on, any additional software needed must be installed outside of the task. For example, the Fluentd output aggregators or a remote host running Logstash to send Gelf logs to.",
  identifier: "LogConfiguration_1",
});
interface ServiceConnectConfiguration_1 {
  readonly Services?: ResourceInputItems_5;
  readonly AccessLogConfiguration?: ServiceConnectAccessLogConfiguration;
  readonly Enabled: boolean;
  readonly LogConfiguration?: LogConfiguration_1;
  readonly Namespace?: string;
}
const ServiceConnectConfiguration_1 = Schema.Struct({
  Services: Schema.optionalKey(ResourceInputItems_5),
  AccessLogConfiguration: Schema.optionalKey(
    ServiceConnectAccessLogConfiguration,
  ),
  Enabled: Schema.Boolean.annotate({
    description: "Specifies whether to use Service Connect with this service.",
  }),
  LogConfiguration: Schema.optionalKey(LogConfiguration_1),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The namespace name or full Amazon Resource Name (ARN) of the CMAPlong namespace for use with Service Connect. The namespace must be in the same AWS Region as the Amazon ECS service and cluster. The type of namespace doesn't affect Service Connect. For more information about CMAPlong, see [Working with Services](https://docs.aws.amazon.com/cloud-map/latest/dg/working-with-services.html) in the *Developer Guide*.",
    }),
  ),
}).annotate({
  description:
    "The Service Connect configuration of your Amazon ECS service. The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.\n Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see [Service Connect](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "ServiceConnectConfiguration_1",
});
interface DeploymentLifecycleHook_1 {
  readonly TimeoutConfiguration?: HookTimeoutConfig;
  readonly LifecycleStages: ResourceInputItems_8;
  readonly TargetType?: ResourceInputAlternatives_5;
  readonly HookTargetArn?: string;
  readonly HookDetails?:
    | string
    | {
        readonly [x: string]: Schema.Json;
      };
  readonly RoleArn?: string;
}
const DeploymentLifecycleHook_1 = Schema.Struct({
  TimeoutConfiguration: Schema.optionalKey(HookTimeoutConfig),
  LifecycleStages: ResourceInputItems_8,
  TargetType: Schema.optionalKey(ResourceInputAlternatives_5),
  HookTargetArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the hook target. For ``AWS_LAMBDA`` hooks, this is the Lambda function ARN. This field is not applicable for ``PAUSE`` hooks.\n You must provide this parameter when configuring an ``AWS_LAMBDA`` lifecycle hook.",
    }),
  ),
  HookDetails: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]).annotate({
      description:
        "Use this field to specify custom parameters that ECS passes to your hook target invocations (such as a Lambda function).\n This field must be a JSON object as a string.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM role that grants Amazon ECS permission to call Lambda functions on your behalf.\n For more information, see [Permissions required for Lambda functions in Amazon ECS blue/green deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/blue-green-permissions.html) in the *Amazon Elastic Container Service Developer Guide*.",
    }),
  ),
}).annotate({
  description:
    "A deployment lifecycle hook runs custom logic or pauses the deployment at specific stages of the deployment process. You can use Lambda functions or pause hooks as hook targets.\n For more information, see [Lifecycle hooks for Amazon ECS service deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-lifecycle-hooks.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "DeploymentLifecycleHook_1",
});
interface DeploymentAlarms_1 {
  readonly AlarmNames: globalThis.ReadonlyArray<string>;
  readonly Enable: boolean;
  readonly Rollback: boolean;
}
const DeploymentAlarms_1 = Schema.Struct({
  AlarmNames: Schema.Array(Schema.String).annotate({
    description:
      'One or more CloudWatch alarm names. Use a "," to separate the alarms.',
  }),
  Enable: Schema.Boolean.annotate({
    description:
      "Determines whether to use the CloudWatch alarm option in the service deployment process.",
  }),
  Rollback: Schema.Boolean.annotate({
    description:
      "Determines whether to configure Amazon ECS to roll back the service if a service deployment fails. If rollback is used, when a service deployment fails, the service is rolled back to the last deployment that completed successfully.",
  }),
}).annotate({
  description:
    "One of the methods which provide a way for you to quickly identify when a deployment has failed, and then to optionally roll back the failure to the last working deployment.\n When the alarms are generated, Amazon ECS sets the service deployment to failed. Set the rollback parameter to have Amazon ECS to roll back your service to the last completed deployment after a failure.\n You can only use the ``DeploymentAlarms`` method to detect failures when the ``DeploymentController`` is set to ``ECS``.\n For more information, see [Rolling update](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "DeploymentAlarms_1",
});
interface DeploymentConfiguration_1 {
  readonly CanaryConfiguration?: CanaryConfiguration;
  readonly BakeTimeInMinutes?: number;
  readonly LifecycleHooks?: globalThis.ReadonlyArray<DeploymentLifecycleHook_1>;
  readonly Alarms?: DeploymentAlarms_1;
  readonly Strategy?: ResourceInputAlternatives_6;
  readonly DeploymentCircuitBreaker?: DeploymentCircuitBreaker;
  readonly MaximumPercent?: number;
  readonly MinimumHealthyPercent?: number;
  readonly LinearConfiguration?: LinearConfiguration;
}
const DeploymentConfiguration_1 = Schema.Struct({
  CanaryConfiguration: Schema.optionalKey(CanaryConfiguration),
  BakeTimeInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The duration waiting before terminating the previous service revision and marking a deployment complete.\n The following rules apply when you don't specify a value:\n  +  For blue/green, linear, and canary deployments, the value is set to 15 minutes.\n  +  For rolling deployments, there is no bake time set by default.\n  +  The external deployment controller (``EXTERNAL``) and the ACD blue/green deployment controller (``CODE_DEPLOY``) do not support the ``BakeTimeInMinutes`` parameter.\n  \n  If you provide a bake time for a rolling deployment, the CloudFormation handler timeout is increased to the maximum of 36 hours, matching the timeout for blue/green, linear, and canary deployments.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1440).annotate({
          expected: "a value less than or equal to 1440",
        }),
      ),
  ),
  LifecycleHooks: Schema.optionalKey(
    Schema.Array(DeploymentLifecycleHook_1).annotate({
      description:
        "An array of deployment lifecycle hook objects to run custom logic or pause the deployment at specific stages of the deployment lifecycle.",
    }),
  ),
  Alarms: Schema.optionalKey(DeploymentAlarms_1),
  Strategy: Schema.optionalKey(ResourceInputAlternatives_6),
  DeploymentCircuitBreaker: Schema.optionalKey(DeploymentCircuitBreaker),
  MaximumPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If a service is using the rolling update (``ECS``) deployment type, the ``maximumPercent`` parameter represents an upper limit on the number of your service's tasks that are allowed in the ``RUNNING`` or ``PENDING`` state during a deployment, as a percentage of the ``desiredCount`` (rounded down to the nearest integer). This parameter enables you to define the deployment batch size. For example, if your service is using the ``REPLICA`` service scheduler and has a ``desiredCount`` of four tasks and a ``maximumPercent`` value of 200%, the scheduler may start four new tasks before stopping the four older tasks (provided that the cluster resources required to do this are available). The default ``maximumPercent`` value for a service using the ``REPLICA`` service scheduler is 200%.\n The Amazon ECS scheduler uses this parameter to replace unhealthy tasks by starting replacement tasks first and then stopping the unhealthy tasks, as long as cluster resources for starting replacement tasks are available. For more information about how the scheduler replaces unhealthy tasks, see [Amazon ECS services](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html).\n If a service is using either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types, and tasks in the service use the EC2 launch type, the *maximum percent* value is set to the default value. The *maximum percent* value is used to define the upper limit on the number of the tasks in the service that remain in the ``RUNNING`` state while the container instances are in the ``DRAINING`` state.\n  You can't specify a custom ``maximumPercent`` value for a service that uses either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types and has tasks that use the EC2 launch type.\n  If the service uses either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types, and the tasks in the service use the Fargate launch type, the maximum percent value is not used. The value is still returned when describing your service.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  MinimumHealthyPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If a service is using the rolling update (``ECS``) deployment type, the ``minimumHealthyPercent`` represents a lower limit on the number of your service's tasks that must remain in the ``RUNNING`` state during a deployment, as a percentage of the ``desiredCount`` (rounded up to the nearest integer). This parameter enables you to deploy without using additional cluster capacity. For example, if your service has a ``desiredCount`` of four tasks and a ``minimumHealthyPercent`` of 50%, the service scheduler may stop two existing tasks to free up cluster capacity before starting two new tasks. \n  If any tasks are unhealthy and if ``maximumPercent`` doesn't allow the Amazon ECS scheduler to start replacement tasks, the scheduler stops the unhealthy tasks one-by-one — using the ``minimumHealthyPercent`` as a constraint — to clear up capacity to launch replacement tasks. For more information about how the scheduler replaces unhealthy tasks, see [Amazon ECS services](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html). \n For services that *do not* use a load balancer, the following should be noted:\n  +  A service is considered healthy if all essential containers within the tasks in the service pass their health checks.\n  +  If a task has no essential containers with a health check defined, the service scheduler will wait for 40 seconds after a task reaches a ``RUNNING`` state before the task is counted towards the minimum healthy percent total.\n  +  If a task has one or more essential containers with a health check defined, the service scheduler will wait for the task to reach a healthy status before counting it towards the minimum healthy percent total. A task is considered healthy when all essential containers within the task have passed their health checks. The amount of time the service scheduler can wait for is determined by the container health check settings. \n  \n For services that *do* use a load balancer, the following should be noted:\n  +  If a task has no essential containers with a health check defined, the service scheduler will wait for the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.\n  +  If a task has an essential container with a health check defined, the service scheduler will wait for both the task to reach a healthy status and the load balancer target group health check to return a healthy status before counting the task towards the minimum healthy percent total.\n  \n The default value for a replica service for ``minimumHealthyPercent`` is 100%. The default ``minimumHealthyPercent`` value for a service using the ``DAEMON`` service schedule is 0% for the CLI, the AWS SDKs, and the APIs and 50% for the AWS Management Console.\n The minimum number of healthy tasks during a deployment is the ``desiredCount`` multiplied by the ``minimumHealthyPercent``/100, rounded up to the nearest integer value.\n If a service is using either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types and is running tasks that use the EC2 launch type, the *minimum healthy percent* value is set to the default value. The *minimum healthy percent* value is used to define the lower limit on the number of the tasks in the service that remain in the ``RUNNING`` state while the container instances are in the ``DRAINING`` state.\n  You can't specify a custom ``minimumHealthyPercent`` value for a service that uses either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types and has tasks that use the EC2 launch type.\n  If a service is using either the blue/green (``CODE_DEPLOY``) or ``EXTERNAL`` deployment types and is running tasks that use the Fargate launch type, the minimum healthy percent value is not used, although it is returned when describing your service.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  LinearConfiguration: Schema.optionalKey(LinearConfiguration),
}).annotate({
  description:
    "Optional deployment parameters that control how many tasks run during a deployment and the ordering of stopping and starting tasks.",
  identifier: "DeploymentConfiguration_1",
});
export interface AWSServiceProps {
  readonly PlatformVersion?: string;
  readonly PropagateTags?: ResourceInputAlternatives;
  readonly PlacementStrategies?: ResourceInputItems;
  readonly ServiceRegistries?: ResourceInputItems_1;
  readonly VolumeConfigurations?: ResourceInputItems_2;
  readonly CapacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly LaunchType?: ResourceInputAlternatives_1;
  readonly AvailabilityZoneRebalancing?: ResourceInputAlternatives_2;
  readonly SchedulingStrategy?: ResourceInputAlternatives_3;
  readonly NetworkConfiguration?: NetworkConfiguration;
  readonly Tags?: ResourceInputItems_3;
  readonly Monitoring?: MonitoringConfiguration;
  readonly ForceNewDeployment?: ForceNewDeployment;
  readonly HealthCheckGracePeriodSeconds?: number;
  readonly EnableECSManagedTags?: boolean;
  readonly EnableExecuteCommand?: boolean;
  readonly PlacementConstraints?: ResourceInputItems_4;
  readonly Cluster?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "cluster";
      }>
    | string;
  readonly LoadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
  readonly ServiceConnectConfiguration?: ServiceConnectConfiguration;
  readonly DesiredCount?: number;
  readonly VpcLatticeConfigurations?: ResourceInputItems_7;
  readonly DeploymentController?: DeploymentController;
  readonly Role?: string;
  readonly TaskDefinition?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "taskdefinition";
      }>
    | string;
  readonly ServiceName?: string;
  readonly DeploymentConfiguration?: DeploymentConfiguration;
}
export const AWSServiceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ecs",
  resource: "service",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Cluster"],
      ["Role"],
      ["SchedulingStrategy"],
      ["ServiceName"],
    ],
  },
  primaryIdentifier: ["/properties/ServiceArn", "/properties/Cluster"],
});
export const AWSServicePropsSchema = annotateResourceSchema(
  Schema.Struct({
    PlatformVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The platform version that your tasks in the service are running on. A platform version is specified only for tasks using the Fargate launch type. If one isn't specified, the ``LATEST`` platform version is used. For more information, see [platform versions](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html) in the *Amazon Elastic Container Service Developer Guide*.",
      }),
    ),
    PropagateTags: Schema.optionalKey(ResourceInputAlternatives),
    PlacementStrategies: Schema.optionalKey(ResourceInputItems),
    ServiceRegistries: Schema.optionalKey(ResourceInputItems_1),
    VolumeConfigurations: Schema.optionalKey(ResourceInputItems_2),
    CapacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem).annotate({
        description:
          "The capacity provider strategy to use for the service.\n If a ``capacityProviderStrategy`` is specified, the ``launchType`` parameter must be omitted. If no ``capacityProviderStrategy`` or ``launchType`` is specified, the ``defaultCapacityProviderStrategy`` for the cluster is used.\n A capacity provider strategy can contain a maximum of 20 capacity providers.\n  To remove this property from your service resource, specify an empty ``CapacityProviderStrategyItem`` array.",
      }),
    ),
    LaunchType: Schema.optionalKey(ResourceInputAlternatives_1),
    AvailabilityZoneRebalancing: Schema.optionalKey(
      ResourceInputAlternatives_2,
    ),
    SchedulingStrategy: Schema.optionalKey(ResourceInputAlternatives_3),
    NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
    Tags: Schema.optionalKey(ResourceInputItems_3),
    Monitoring: Schema.optionalKey(MonitoringConfiguration),
    ForceNewDeployment: Schema.optionalKey(ForceNewDeployment),
    HealthCheckGracePeriodSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing, VPC Lattice, and container health checks after a task has first started. If you do not specify a health check grace period value, the default value of 0 is used. If you do not use any of the health checks, then ``healthCheckGracePeriodSeconds`` is unused.\n If your service has more running tasks than desired, unhealthy tasks in the grace period might be stopped to reach the desired count.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    EnableECSManagedTags: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether to turn on Amazon ECS managed tags for the tasks within the service. For more information, see [Tagging your Amazon ECS resources](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html) in the *Amazon Elastic Container Service Developer Guide*.\n When you use Amazon ECS managed tags, you must set the ``propagateTags`` request parameter.",
      }),
    ),
    EnableExecuteCommand: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Determines whether the execute command functionality is turned on for the service. If ``true``, the execute command functionality is turned on for all containers in tasks as part of the service.",
      }),
    ),
    PlacementConstraints: Schema.optionalKey(ResourceInputItems_4),
    Cluster: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ecs"),
              resource: Schema.Literal("cluster"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ClusterName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The short name or full Amazon Resource Name (ARN) of the cluster that you run your service on. If you do not specify a cluster, the default cluster is assumed.",
        }),
      ]),
    ),
    LoadBalancers: Schema.optionalKey(
      Schema.Array(LoadBalancer).annotate({
        description:
          "A list of load balancer objects to associate with the service. If you specify the ``Role`` property, ``LoadBalancers`` must be specified as well. For information about the number of load balancers that you can specify per service, see [Service Load Balancing](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html) in the *Amazon Elastic Container Service Developer Guide*.\n  To remove this property from your service resource, specify an empty ``LoadBalancer`` array.",
      }),
    ),
    ServiceConnectConfiguration: Schema.optionalKey(
      ServiceConnectConfiguration,
    ),
    DesiredCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of instantiations of the specified task definition to place and keep running in your service.\n For new services, if a desired count is not specified, a default value of ``1`` is used. When using the ``DAEMON`` scheduling strategy, the desired count is not required.\n For existing services, if a desired count is not specified, it is omitted from the operation.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    VpcLatticeConfigurations: Schema.optionalKey(ResourceInputItems_7),
    DeploymentController: Schema.optionalKey(DeploymentController),
    Role: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name or full Amazon Resource Name (ARN) of the IAM role that allows Amazon ECS to make calls to your load balancer on your behalf. This parameter is only permitted if you are using a load balancer with your service and your task definition doesn't use the ``awsvpc`` network mode. If you specify the ``role`` parameter, you must also specify a load balancer object with the ``loadBalancers`` parameter.\n  If your account has already created the Amazon ECS service-linked role, that role is used for your service unless you specify a role here. The service-linked role is required if your task definition uses the ``awsvpc`` network mode or if the service is configured to use service discovery, an external deployment controller, multiple target groups, or Elastic Inference accelerators in which case you don't specify a role here. For more information, see [Using service-linked roles for Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html) in the *Amazon Elastic Container Service Developer Guide*.\n  If your specified role has a path other than ``/``, then you must either specify the full role ARN (this is recommended) or prefix the role name with the path. For example, if a role with the name ``bar`` has a path of ``/foo/`` then you would specify ``/foo/bar`` as the role name. For more information, see [Friendly names and paths](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names) in the *IAM User Guide*.",
      }),
    ),
    TaskDefinition: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ecs"),
              resource: Schema.Literal("taskdefinition"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TaskDefinitionArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ``family`` and ``revision`` (``family:revision``) or full ARN of the task definition to run in your service. If a ``revision`` isn't specified, the latest ``ACTIVE`` revision is used.\n A task definition must be specified if the service uses either the ``ECS`` or ``CODE_DEPLOY`` deployment controllers.\n For more information about deployment types, see [Amazon ECS deployment types](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html).",
        }),
      ]),
    ),
    ServiceName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of your service. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. Service names must be unique within a cluster, but you can have similarly named services in multiple clusters within a Region or across multiple Regions.\n  The stack update fails if you change any properties that require replacement and the ``ServiceName`` is configured. This is because AWS CloudFormation creates the replacement service first, but each ``ServiceName`` must be unique in the cluster.",
      }),
    ),
    DeploymentConfiguration: Schema.optionalKey(DeploymentConfiguration),
  }),
  AWSServiceResourceSchema,
);
export interface AWSServiceOutputs {
  readonly ServiceArn?: string;
  readonly Name?: string;
  readonly Cluster?: string;
}
export const AWSServiceOutputsSchema = Schema.Struct({
  ServiceArn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Cluster: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The short name or full Amazon Resource Name (ARN) of the cluster that you run your service on. If you do not specify a cluster, the default cluster is assumed.",
    }),
  ),
});
export interface AWSServiceRequest {
  readonly PlatformVersion?: string;
  readonly PropagateTags?: ResourceInputAlternatives;
  readonly PlacementStrategies?: ResourceInputItems;
  readonly ServiceRegistries?: ResourceInputItems_1;
  readonly VolumeConfigurations?: ResourceInputItems_2;
  readonly CapacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem_1>;
  readonly LaunchType?: ResourceInputAlternatives_1;
  readonly AvailabilityZoneRebalancing?: ResourceInputAlternatives_2;
  readonly SchedulingStrategy?: ResourceInputAlternatives_3;
  readonly NetworkConfiguration?: NetworkConfiguration_1;
  readonly Tags?: ResourceInputItems_3;
  readonly Monitoring?: MonitoringConfiguration;
  readonly ForceNewDeployment?: ForceNewDeployment;
  readonly HealthCheckGracePeriodSeconds?: number;
  readonly EnableECSManagedTags?: boolean;
  readonly EnableExecuteCommand?: boolean;
  readonly PlacementConstraints?: ResourceInputItems_4;
  readonly Cluster?: string;
  readonly LoadBalancers?: globalThis.ReadonlyArray<LoadBalancer_1>;
  readonly ServiceConnectConfiguration?: ServiceConnectConfiguration_1;
  readonly DesiredCount?: number;
  readonly VpcLatticeConfigurations?: ResourceInputItems_7;
  readonly DeploymentController?: DeploymentController;
  readonly Role?: string;
  readonly TaskDefinition?: string;
  readonly ServiceName?: string;
  readonly DeploymentConfiguration?: DeploymentConfiguration_1;
}
export const AWSServiceRequestSchema = Schema.Struct({
  PlatformVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The platform version that your tasks in the service are running on. A platform version is specified only for tasks using the Fargate launch type. If one isn't specified, the ``LATEST`` platform version is used. For more information, see [platform versions](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html) in the *Amazon Elastic Container Service Developer Guide*.",
    }),
  ),
  PropagateTags: Schema.optionalKey(ResourceInputAlternatives),
  PlacementStrategies: Schema.optionalKey(ResourceInputItems),
  ServiceRegistries: Schema.optionalKey(ResourceInputItems_1),
  VolumeConfigurations: Schema.optionalKey(ResourceInputItems_2),
  CapacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem_1).annotate({
      description:
        "The capacity provider strategy to use for the service.\n If a ``capacityProviderStrategy`` is specified, the ``launchType`` parameter must be omitted. If no ``capacityProviderStrategy`` or ``launchType`` is specified, the ``defaultCapacityProviderStrategy`` for the cluster is used.\n A capacity provider strategy can contain a maximum of 20 capacity providers.\n  To remove this property from your service resource, specify an empty ``CapacityProviderStrategyItem`` array.",
    }),
  ),
  LaunchType: Schema.optionalKey(ResourceInputAlternatives_1),
  AvailabilityZoneRebalancing: Schema.optionalKey(ResourceInputAlternatives_2),
  SchedulingStrategy: Schema.optionalKey(ResourceInputAlternatives_3),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration_1),
  Tags: Schema.optionalKey(ResourceInputItems_3),
  Monitoring: Schema.optionalKey(MonitoringConfiguration),
  ForceNewDeployment: Schema.optionalKey(ForceNewDeployment),
  HealthCheckGracePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The period of time, in seconds, that the Amazon ECS service scheduler ignores unhealthy Elastic Load Balancing, VPC Lattice, and container health checks after a task has first started. If you do not specify a health check grace period value, the default value of 0 is used. If you do not use any of the health checks, then ``healthCheckGracePeriodSeconds`` is unused.\n If your service has more running tasks than desired, unhealthy tasks in the grace period might be stopped to reach the desired count.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  EnableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to turn on Amazon ECS managed tags for the tasks within the service. For more information, see [Tagging your Amazon ECS resources](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html) in the *Amazon Elastic Container Service Developer Guide*.\n When you use Amazon ECS managed tags, you must set the ``propagateTags`` request parameter.",
    }),
  ),
  EnableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines whether the execute command functionality is turned on for the service. If ``true``, the execute command functionality is turned on for all containers in tasks as part of the service.",
    }),
  ),
  PlacementConstraints: Schema.optionalKey(ResourceInputItems_4),
  Cluster: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The short name or full Amazon Resource Name (ARN) of the cluster that you run your service on. If you do not specify a cluster, the default cluster is assumed.",
    }),
  ),
  LoadBalancers: Schema.optionalKey(
    Schema.Array(LoadBalancer_1).annotate({
      description:
        "A list of load balancer objects to associate with the service. If you specify the ``Role`` property, ``LoadBalancers`` must be specified as well. For information about the number of load balancers that you can specify per service, see [Service Load Balancing](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html) in the *Amazon Elastic Container Service Developer Guide*.\n  To remove this property from your service resource, specify an empty ``LoadBalancer`` array.",
    }),
  ),
  ServiceConnectConfiguration: Schema.optionalKey(
    ServiceConnectConfiguration_1,
  ),
  DesiredCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of instantiations of the specified task definition to place and keep running in your service.\n For new services, if a desired count is not specified, a default value of ``1`` is used. When using the ``DAEMON`` scheduling strategy, the desired count is not required.\n For existing services, if a desired count is not specified, it is omitted from the operation.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  VpcLatticeConfigurations: Schema.optionalKey(ResourceInputItems_7),
  DeploymentController: Schema.optionalKey(DeploymentController),
  Role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name or full Amazon Resource Name (ARN) of the IAM role that allows Amazon ECS to make calls to your load balancer on your behalf. This parameter is only permitted if you are using a load balancer with your service and your task definition doesn't use the ``awsvpc`` network mode. If you specify the ``role`` parameter, you must also specify a load balancer object with the ``loadBalancers`` parameter.\n  If your account has already created the Amazon ECS service-linked role, that role is used for your service unless you specify a role here. The service-linked role is required if your task definition uses the ``awsvpc`` network mode or if the service is configured to use service discovery, an external deployment controller, multiple target groups, or Elastic Inference accelerators in which case you don't specify a role here. For more information, see [Using service-linked roles for Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html) in the *Amazon Elastic Container Service Developer Guide*.\n  If your specified role has a path other than ``/``, then you must either specify the full role ARN (this is recommended) or prefix the role name with the path. For example, if a role with the name ``bar`` has a path of ``/foo/`` then you would specify ``/foo/bar`` as the role name. For more information, see [Friendly names and paths](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names) in the *IAM User Guide*.",
    }),
  ),
  TaskDefinition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ``family`` and ``revision`` (``family:revision``) or full ARN of the task definition to run in your service. If a ``revision`` isn't specified, the latest ``ACTIVE`` revision is used.\n A task definition must be specified if the service uses either the ``ECS`` or ``CODE_DEPLOY`` deployment controllers.\n For more information about deployment types, see [Amazon ECS deployment types](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html).",
    }),
  ),
  ServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of your service. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are allowed. Service names must be unique within a cluster, but you can have similarly named services in multiple clusters within a Region or across multiple Regions.\n  The stack update fails if you change any properties that require replacement and the ``ServiceName`` is configured. This is because AWS CloudFormation creates the replacement service first, but each ``ServiceName`` must be unique in the cluster.",
    }),
  ),
  DeploymentConfiguration: Schema.optionalKey(DeploymentConfiguration_1),
});
/**
 * The AWSServiceRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSServiceRelationshipIssues = [
  {
    propertyPath: ["Role"],
    sourceType: "AWS::IAM::Role",
    sourceProperties: [["RoleName"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];
export const AWSServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ecs"),
  resource: Schema.Literal("service"),
});
/**
 * The AWSServiceResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSServiceResource<
  Props = AWSServiceProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ecs";
  readonly resource: "service";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ecs",
        resource: "service",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ServiceArn(): Required<AWSServiceOutputs>["ServiceArn"] {
    const value: Required<AWSServiceOutputs>["ServiceArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ServiceArn",
        Schema.requiredKey(AWSServiceOutputsSchema.fields.ServiceArn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Name(): Required<AWSServiceOutputs>["Name"] {
    const value: Required<AWSServiceOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSServiceOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Cluster(): Required<AWSServiceOutputs>["Cluster"] {
    const value: Required<AWSServiceOutputs>["Cluster"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Cluster",
        Schema.requiredKey(AWSServiceOutputsSchema.fields.Cluster),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSServiceOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSServiceOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSServiceDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceResource<Props> {
  const resource: AWSServiceResource<Props> = new AWSServiceResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSService resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSService = Effect.fn("AWSService")(function* (input: {
  logicalId: string;
  props: AWSServiceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSServicePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSServiceResourceTypeSchema, {
    propsSchema: AWSServicePropsSchema,
    requestSchema: AWSServiceRequestSchema,
    outputsSchema: AWSServiceOutputsSchema,
    props,
  });
  const resource: AWSServiceResource = createAWSServiceDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
