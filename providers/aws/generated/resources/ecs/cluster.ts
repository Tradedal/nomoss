// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface ClusterSettings {
  readonly Value?: string;
  readonly Name?: string;
}

const ClusterSettings = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value to set for the cluster setting. The supported values are ``enhanced``, ``enabled``, and ``disabled``. \n To use Container Insights with enhanced observability, set the ``containerInsights`` account setting to ``enhanced``.\n To use Container Insights, set the ``containerInsights`` account setting to ``enabled``.\n If a cluster value is specified, it will override the ``containerInsights`` value set with [PutAccountSetting](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutAccountSetting.html) or [PutAccountSettingDefault](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutAccountSettingDefault.html).",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the cluster setting. The value is ``containerInsights``.",
    }),
  ),
}).annotate({
  description:
    "The settings to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights with enhanced observability or CloudWatch Container Insights for a cluster.\n Container Insights with enhanced observability provides all the Container Insights metrics, plus additional task and container metrics. This version supports enhanced observability for Amazon ECS clusters using the Amazon EC2 and Fargate launch types. After you configure Container Insights with enhanced observability on Amazon ECS, Container Insights auto-collects detailed infrastructure telemetry from the cluster level down to the container level in your environment and displays these critical performance data in curated dashboards removing the heavy lifting in observability set-up. \n For more information, see [Monitor Amazon ECS containers using Container Insights with enhanced observability](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cloudwatch-container-insights.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "ClusterSettings",
});

interface CapacityProviderStrategyItem {
  readonly CapacityProvider?: string;
  readonly Weight?: number;
  readonly Base?: number;
}

const CapacityProviderStrategyItem = Schema.Struct({
  CapacityProvider: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The short name of the capacity provider. This can be either an AWS managed capacity provider (``FARGATE`` or ``FARGATE_SPOT``) or the name of a custom capacity provider that you created.",
    }),
  ),
  Weight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The *weight* value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The ``weight`` value is taken into consideration after the ``base`` value, if defined, is satisfied.\n If no ``weight`` value is specified, the default value of ``0`` is used. When multiple capacity providers are specified within a capacity provider strategy, at least one of the capacity providers must have a weight value greater than zero and any capacity providers with a weight of ``0`` can't be used to place tasks. If you specify multiple capacity providers in a strategy that all have a weight of ``0``, any ``RunTask`` or ``CreateService`` actions using the capacity provider strategy will fail.\n Weight value characteristics:\n  +  Weight is considered after the base value is satisfied\n  +  The default value is ``0`` if not specified\n  +  The valid range is 0 to 1,000\n  +  At least one capacity provider must have a weight greater than zero\n  +  Capacity providers with weight of ``0`` cannot place tasks\n  \n Task distribution logic:\n  1.  Base satisfaction: The minimum number of tasks specified by the base value are placed on that capacity provider\n  1.  Weight distribution: After base requirements are met, additional tasks are distributed according to weight ratios\n  \n Examples:\n Equal Distribution: Two capacity providers both with weight ``1`` will split tasks evenly after base requirements are met.\n Weighted Distribution: If capacityProviderA has weight ``1`` and capacityProviderB has weight ``4``, then for every 1 task on A, 4 tasks will run on B.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Base: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The *base* value designates how many tasks, at a minimum, to run on the specified capacity provider for each service. Only one capacity provider in a capacity provider strategy can have a *base* defined. If no value is specified, the default value of ``0`` is used.\n Base value characteristics:\n  +  Only one capacity provider in a strategy can have a base defined\n  +  The default value is ``0`` if not specified\n  +  The valid range is 0 to 100,000\n  +  Base requirements are satisfied first before weight distribution",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "The ``CapacityProviderStrategyItem`` property specifies the details of the default capacity provider strategy for the cluster. When services or tasks are run in the cluster with no launch type or capacity provider strategy specified, the default capacity provider strategy is used.",
  identifier: "CapacityProviderStrategyItem",
});

interface ManagedStorageConfiguration {
  readonly FargateEphemeralStorageKmsKeyId?: string;
  readonly KmsKeyId?: string;
}

const ManagedStorageConfiguration = Schema.Struct({
  FargateEphemeralStorageKmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify the KMSlong key ID for Fargate ephemeral storage.\n When you specify a ``fargateEphemeralStorageKmsKeyId``, AWS Fargate uses the key to encrypt data at rest in ephemeral storage. For more information about Fargate ephemeral storage encryption, see [Customer managed keys for Fargate ephemeral storage for Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-storage-encryption.html) in the *Amazon Elastic Container Service Developer Guide*.\n The key must be a single Region key.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify a KMSlong key ID to encrypt Amazon ECS managed storage.\n  When you specify a ``kmsKeyId``, Amazon ECS uses the key to encrypt data volumes managed by Amazon ECS that are attached to tasks in the cluster. The following data volumes are managed by Amazon ECS: Amazon EBS. For more information about encryption of Amazon EBS volumes attached to Amazon ECS tasks, see [Encrypt data stored in Amazon EBS volumes for Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ebs-kms-encryption.html) in the *Amazon Elastic Container Service Developer Guide*.\n The key must be a single Region key.",
    }),
  ),
}).annotate({
  description: "The managed storage configuration for the cluster.",
  identifier: "ManagedStorageConfiguration",
});

interface ExecuteCommandLogConfiguration {
  readonly S3EncryptionEnabled?: boolean;
  readonly CloudWatchEncryptionEnabled?: boolean;
  readonly CloudWatchLogGroupName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | string;
  readonly S3KeyPrefix?: string;
  readonly S3BucketName?: string;
}

const ExecuteCommandLogConfiguration = Schema.Struct({
  S3EncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines whether to use encryption on the S3 logs. If not specified, encryption is not used.",
    }),
  ),
  CloudWatchEncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines whether to use encryption on the CloudWatch logs. If not specified, encryption will be off.",
    }),
  ),
  CloudWatchLogGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the CloudWatch log group to send logs to.\n  The CloudWatch log group must already be created.",
      }),
    ]),
  ),
  S3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "An optional folder in the S3 bucket to place logs in.",
    }),
  ),
  S3BucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the S3 bucket to send logs to.\n  The S3 bucket must already be created.",
    }),
  ),
}).annotate({
  description:
    "The log configuration for the results of the execute command actions. The logs can be sent to CloudWatch Logs or an Amazon S3 bucket.",
  identifier: "ExecuteCommandLogConfiguration",
});

interface ServiceConnectDefaults {
  readonly Namespace?: string;
}

const ServiceConnectDefaults = Schema.Struct({
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The namespace name or full Amazon Resource Name (ARN) of the CMAPlong namespace that\'s used when you create a service and don\'t specify a Service Connect configuration. The namespace name can include up to 1024 characters. The name is case-sensitive. The name can\'t include greater than (>), less than (<), double quotation marks ("), or slash (/).\n If you enter an existing namespace name or ARN, then that namespace will be used. Any namespace type is supported. The namespace must be in this account and this AWS Region.\n If you enter a new name, a CMAPlong namespace will be created. Amazon ECS creates a CMAP namespace with the "API calls" method of instance discovery only. This instance discovery method is the "HTTP" namespace type in the CLIlong. Other types of instance discovery aren\'t used by Service Connect.\n If you update the cluster with an empty string ``""`` for the namespace name, the cluster configuration for Service Connect is removed. Note that the namespace will remain in CMAP and must be deleted separately.\n For more information about CMAPlong, see [Working with Services](https://docs.aws.amazon.com/cloud-map/latest/dg/working-with-services.html) in the *Developer Guide*.',
    }),
  ),
}).annotate({
  description:
    "Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the ``enabled`` parameter to ``true`` in the ``ServiceConnectConfiguration``. You can set the namespace of each service individually in the ``ServiceConnectConfiguration`` to override this default parameter.\n Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see [Service Connect](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html) in the *Amazon Elastic Container Service Developer Guide*.",
  identifier: "ServiceConnectDefaults",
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
    "The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define them.\n The following basic restrictions apply to tags:\n  +  Maximum number of tags per resource - 50\n  +  For each resource, each tag key must be unique, and each tag key can have only one value.\n  +  Maximum key length - 128 Unicode characters in UTF-8\n  +  Maximum value length - 256 Unicode characters in UTF-8\n  +  If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.\n  +  Tag keys and values are case-sensitive.\n  +  Do not use ``aws:``, ``AWS:``, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for AWS use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.",
  identifier: "Tag",
});

interface ExecuteCommandLogConfiguration_1 {
  readonly S3EncryptionEnabled?: boolean;
  readonly CloudWatchEncryptionEnabled?: boolean;
  readonly CloudWatchLogGroupName?: string;
  readonly S3KeyPrefix?: string;
  readonly S3BucketName?: string;
}

const ExecuteCommandLogConfiguration_1 = Schema.Struct({
  S3EncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines whether to use encryption on the S3 logs. If not specified, encryption is not used.",
    }),
  ),
  CloudWatchEncryptionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines whether to use encryption on the CloudWatch logs. If not specified, encryption will be off.",
    }),
  ),
  CloudWatchLogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the CloudWatch log group to send logs to.\n  The CloudWatch log group must already be created.",
    }),
  ),
  S3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "An optional folder in the S3 bucket to place logs in.",
    }),
  ),
  S3BucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the S3 bucket to send logs to.\n  The S3 bucket must already be created.",
    }),
  ),
}).annotate({
  description:
    "The log configuration for the results of the execute command actions. The logs can be sent to CloudWatch Logs or an Amazon S3 bucket.",
  identifier: "ExecuteCommandLogConfiguration_1",
});

interface ExecuteCommandConfiguration {
  readonly Logging?: string;
  readonly KmsKeyId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kms";
        readonly resource: "key";
      }>
    | string;
  readonly LogConfiguration?: ExecuteCommandLogConfiguration;
}

const ExecuteCommandConfiguration = Schema.Struct({
  Logging: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The log setting to use for redirecting logs for your execute command results. The following log settings are available.\n  +  ``NONE``: The execute command session is not logged.\n  +  ``DEFAULT``: The ``awslogs`` configuration in the task definition is used. If no logging parameter is specified, it defaults to this value. If no ``awslogs`` log driver is configured in the task definition, the output won't be logged.\n  +  ``OVERRIDE``: Specify the logging details as a part of ``logConfiguration``. If the ``OVERRIDE`` logging option is specified, the ``logConfiguration`` is required.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kms"),
            resource: Schema.Literal("key"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "Specify an KMSlong key ID to encrypt the data between the local client and the container.",
      }),
    ]),
  ),
  LogConfiguration: Schema.optionalKey(ExecuteCommandLogConfiguration),
}).annotate({
  description: "The details of the execute command configuration.",
  identifier: "ExecuteCommandConfiguration",
});

interface ExecuteCommandConfiguration_1 {
  readonly Logging?: string;
  readonly KmsKeyId?: string;
  readonly LogConfiguration?: ExecuteCommandLogConfiguration_1;
}

const ExecuteCommandConfiguration_1 = Schema.Struct({
  Logging: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The log setting to use for redirecting logs for your execute command results. The following log settings are available.\n  +  ``NONE``: The execute command session is not logged.\n  +  ``DEFAULT``: The ``awslogs`` configuration in the task definition is used. If no logging parameter is specified, it defaults to this value. If no ``awslogs`` log driver is configured in the task definition, the output won't be logged.\n  +  ``OVERRIDE``: Specify the logging details as a part of ``logConfiguration``. If the ``OVERRIDE`` logging option is specified, the ``logConfiguration`` is required.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify an KMSlong key ID to encrypt the data between the local client and the container.",
    }),
  ),
  LogConfiguration: Schema.optionalKey(ExecuteCommandLogConfiguration_1),
}).annotate({
  description: "The details of the execute command configuration.",
  identifier: "ExecuteCommandConfiguration_1",
});

interface ClusterConfiguration {
  readonly ManagedStorageConfiguration?: ManagedStorageConfiguration;
  readonly ExecuteCommandConfiguration?: ExecuteCommandConfiguration;
}

const ClusterConfiguration = Schema.Struct({
  ManagedStorageConfiguration: Schema.optionalKey(ManagedStorageConfiguration),
  ExecuteCommandConfiguration: Schema.optionalKey(ExecuteCommandConfiguration),
}).annotate({
  description:
    "The execute command and managed storage configuration for the cluster.",
  identifier: "ClusterConfiguration",
});

interface ClusterConfiguration_1 {
  readonly ManagedStorageConfiguration?: ManagedStorageConfiguration;
  readonly ExecuteCommandConfiguration?: ExecuteCommandConfiguration_1;
}

const ClusterConfiguration_1 = Schema.Struct({
  ManagedStorageConfiguration: Schema.optionalKey(ManagedStorageConfiguration),
  ExecuteCommandConfiguration: Schema.optionalKey(
    ExecuteCommandConfiguration_1,
  ),
}).annotate({
  description:
    "The execute command and managed storage configuration for the cluster.",
  identifier: "ClusterConfiguration_1",
});

export interface AWSClusterProps {
  readonly ClusterSettings?: ReadonlyArray<ClusterSettings>;
  readonly DefaultCapacityProviderStrategy?: ReadonlyArray<CapacityProviderStrategyItem>;
  readonly Configuration?: ClusterConfiguration;
  readonly ServiceConnectDefaults?: ServiceConnectDefaults;
  readonly CapacityProviders?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "capacityprovider";
      }>
    | string
  >;
  readonly ClusterName?: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ecs",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ClusterName"]],
  },
  primaryIdentifier: ["/properties/ClusterName"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClusterSettings: Schema.optionalKey(
      Schema.Array(ClusterSettings).annotate({
        description:
          "The settings to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights with enhanced observability or CloudWatch Container Insights for a cluster.\n Container Insights with enhanced observability provides all the Container Insights metrics, plus additional task and container metrics. This version supports enhanced observability for Amazon ECS clusters using the Amazon EC2 and Fargate launch types. After you configure Container Insights with enhanced observability on Amazon ECS, Container Insights auto-collects detailed infrastructure telemetry from the cluster level down to the container level in your environment and displays these critical performance data in curated dashboards removing the heavy lifting in observability set-up. \n For more information, see [Monitor Amazon ECS containers using Container Insights with enhanced observability](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cloudwatch-container-insights.html) in the *Amazon Elastic Container Service Developer Guide*.",
      }),
    ),
    DefaultCapacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem).annotate({
        description:
          "The default capacity provider strategy for the cluster. When services or tasks are run in the cluster with no launch type or capacity provider strategy specified, the default capacity provider strategy is used.",
      }),
    ),
    Configuration: Schema.optionalKey(ClusterConfiguration),
    ServiceConnectDefaults: Schema.optionalKey(ServiceConnectDefaults),
    CapacityProviders: Schema.optionalKey(
      Schema.Array(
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
          Schema.String,
        ]),
      ).annotate({
        description:
          "The short name of one or more capacity providers to associate with the cluster. A capacity provider must be associated with a cluster before it can be included as part of the default capacity provider strategy of the cluster or used in a capacity provider strategy when calling the [CreateService](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateService.html) or [RunTask](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html) actions.\n If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must be created but not associated with another cluster. New Auto Scaling group capacity providers can be created with the [CreateCapacityProvider](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateCapacityProvider.html) API operation.\n To use a FARGATElong capacity provider, specify either the ``FARGATE`` or ``FARGATE_SPOT`` capacity providers. The FARGATElong capacity providers are available to all accounts and only need to be associated with a cluster to be used.\n The [PutCapacityProvider](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutCapacityProvider.html) API operation is used to update the list of available capacity providers for a cluster after the cluster is created.",
      }),
    ),
    ClusterName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A user-generated string that you use to identify your cluster. If you don't specify a name, CFNlong generates a unique physical ID for the name.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).annotate({
        description:
          "The metadata that you apply to the cluster to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.\n The following basic restrictions apply to tags:\n  +  Maximum number of tags per resource - 50\n  +  For each resource, each tag key must be unique, and each tag key can have only one value.\n  +  Maximum key length - 128 Unicode characters in UTF-8\n  +  Maximum value length - 256 Unicode characters in UTF-8\n  +  If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.\n  +  Tag keys and values are case-sensitive.\n  +  Do not use ``aws:``, ``AWS:``, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for AWS use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.",
      }),
    ),
  }),
  AWSClusterResourceSchema,
);

export interface AWSClusterOutputs {
  readonly Arn?: string;
  readonly ClusterName?: string;
}

export const AWSClusterOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ClusterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-generated string that you use to identify your cluster. If you don't specify a name, CFNlong generates a unique physical ID for the name.",
    }),
  ),
});

export interface AWSClusterRequest {
  readonly ClusterSettings?: ReadonlyArray<ClusterSettings>;
  readonly DefaultCapacityProviderStrategy?: ReadonlyArray<CapacityProviderStrategyItem>;
  readonly Configuration?: ClusterConfiguration_1;
  readonly ServiceConnectDefaults?: ServiceConnectDefaults;
  readonly CapacityProviders?: ReadonlyArray<string>;
  readonly ClusterName?: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSClusterRequestSchema = Schema.Struct({
  ClusterSettings: Schema.optionalKey(
    Schema.Array(ClusterSettings).annotate({
      description:
        "The settings to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights with enhanced observability or CloudWatch Container Insights for a cluster.\n Container Insights with enhanced observability provides all the Container Insights metrics, plus additional task and container metrics. This version supports enhanced observability for Amazon ECS clusters using the Amazon EC2 and Fargate launch types. After you configure Container Insights with enhanced observability on Amazon ECS, Container Insights auto-collects detailed infrastructure telemetry from the cluster level down to the container level in your environment and displays these critical performance data in curated dashboards removing the heavy lifting in observability set-up. \n For more information, see [Monitor Amazon ECS containers using Container Insights with enhanced observability](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cloudwatch-container-insights.html) in the *Amazon Elastic Container Service Developer Guide*.",
    }),
  ),
  DefaultCapacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem).annotate({
      description:
        "The default capacity provider strategy for the cluster. When services or tasks are run in the cluster with no launch type or capacity provider strategy specified, the default capacity provider strategy is used.",
    }),
  ),
  Configuration: Schema.optionalKey(ClusterConfiguration_1),
  ServiceConnectDefaults: Schema.optionalKey(ServiceConnectDefaults),
  CapacityProviders: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The short name of one or more capacity providers to associate with the cluster. A capacity provider must be associated with a cluster before it can be included as part of the default capacity provider strategy of the cluster or used in a capacity provider strategy when calling the [CreateService](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateService.html) or [RunTask](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html) actions.\n If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must be created but not associated with another cluster. New Auto Scaling group capacity providers can be created with the [CreateCapacityProvider](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateCapacityProvider.html) API operation.\n To use a FARGATElong capacity provider, specify either the ``FARGATE`` or ``FARGATE_SPOT`` capacity providers. The FARGATElong capacity providers are available to all accounts and only need to be associated with a cluster to be used.\n The [PutCapacityProvider](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutCapacityProvider.html) API operation is used to update the list of available capacity providers for a cluster after the cluster is created.",
    }),
  ),
  ClusterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-generated string that you use to identify your cluster. If you don't specify a name, CFNlong generates a unique physical ID for the name.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "The metadata that you apply to the cluster to help you categorize and organize them. Each tag consists of a key and an optional value. You define both.\n The following basic restrictions apply to tags:\n  +  Maximum number of tags per resource - 50\n  +  For each resource, each tag key must be unique, and each tag key can have only one value.\n  +  Maximum key length - 128 Unicode characters in UTF-8\n  +  Maximum value length - 256 Unicode characters in UTF-8\n  +  If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.\n  +  Tag keys and values are case-sensitive.\n  +  Do not use ``aws:``, ``AWS:``, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for AWS use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.",
    }),
  ),
});

/**
 * The AWSClusterRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSClusterRelationshipIssues = [];

export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ecs"),
  resource: Schema.Literal("cluster"),
});

/**
 * The AWSClusterResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSClusterResource<
  Props = AWSClusterProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ecs";
  readonly resource: "cluster";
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
        resource: "cluster",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSClusterOutputs>["Arn"] {
    const value: Required<AWSClusterOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSClusterOutputsSchema.fields.Arn),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ClusterName(): Required<AWSClusterOutputs>["ClusterName"] {
    const value: Required<AWSClusterOutputs>["ClusterName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ClusterName",
        Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterName),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSClusterDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterResource<Props> {
  const resource: AWSClusterResource<Props> = new AWSClusterResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSCluster resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSCluster = Effect.fn("AWSCluster")(function* (input: {
  logicalId: string;
  props: AWSClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSClusterPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSClusterResourceTypeSchema, {
    propsSchema: AWSClusterPropsSchema,
    requestSchema: AWSClusterRequestSchema,
    outputsSchema: AWSClusterOutputsSchema,
    props,
  });

  const resource: AWSClusterResource = createAWSClusterDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
