// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputItems = Schema.Array(
  Schema.Union([Schema.String, Schema.String]),
).annotate({
  description:
    "A list that contains the security groups to assign to the instances in the Auto Scaling group.",
});

const MetadataOptions = Schema.Struct({
  HttpPutResponseHopLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The desired HTTP PUT response hop limit for instance metadata requests.",
    }).check(Schema.isInt()),
  ),
  HttpTokens: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The state of token usage for your instance metadata requests.",
    }),
  ),
  HttpEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This parameter enables or disables the HTTP metadata endpoint on your instances.",
    }),
  ),
}).annotate({
  description:
    "MetadataOptions is a property of AWS::AutoScaling::LaunchConfiguration that describes metadata options for the instances.",
  identifier: "MetadataOptions",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "The IDs of one or more security groups for the VPC that you specified in the ClassicLinkVPCId property.",
});

const BlockDevice = Schema.Struct({
  SnapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The snapshot ID of the volume to use.",
    }),
  ),
  VolumeType: Schema.optionalKey(
    Schema.String.annotate({ description: "The volume type." }),
  ),
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Specifies whether the volume should be encrypted. ",
    }),
  ),
  Throughput: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The throughput (MiBps) to provision for a gp3 volume.",
    }).check(Schema.isInt()),
  ),
  Iops: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of input/output (I/O) operations per second (IOPS) to provision for the volume. ",
    }).check(Schema.isInt()),
  ),
  VolumeSize: Schema.optionalKey(
    Schema.Number.annotate({ description: "The volume size, in GiBs." }).check(
      Schema.isInt(),
    ),
  ),
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the volume is deleted on instance termination. ",
    }),
  ),
}).annotate({
  description:
    "BlockDevice is a subproperty of BlockDeviceMapping that describes an Amazon EBS volume.",
  identifier: "BlockDevice",
});

const BlockDeviceMapping = Schema.Struct({
  Ebs: Schema.optionalKey(BlockDevice),
  NoDevice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Setting this value to true suppresses the specified device included in the block device mapping of the AMI.",
    }),
  ),
  VirtualName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the virtual device." }),
  ),
  DeviceName: Schema.String.annotate({
    description:
      "The device name exposed to the EC2 instance (for example, /dev/sdh or xvdh). ",
  }),
}).annotate({
  description:
    "BlockDeviceMapping is a property of AWS::AutoScaling::LaunchConfiguration that describes a block device mapping for an Auto Scaling group.",
  identifier: "BlockDeviceMapping",
});

const ResourceInputItems_2 = Schema.Array(BlockDeviceMapping)
  .annotate({
    description:
      "Specifies how block devices are exposed to the instance. You can specify virtual devices and EBS volumes.",
  })
  .check(Schema.isUnique());

export type AWSLaunchConfigurationProps =
  typeof AWSLaunchConfigurationPropsSchema.Type;

export const AWSLaunchConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "autoscaling",
    resource: "launchconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["AssociatePublicIpAddress"],
        ["BlockDeviceMappings"],
        ["ClassicLinkVPCId"],
        ["ClassicLinkVPCSecurityGroups"],
        ["EbsOptimized"],
        ["IamInstanceProfile"],
        ["ImageId"],
        ["InstanceId"],
        ["InstanceMonitoring"],
        ["InstanceType"],
        ["KernelId"],
        ["KeyName"],
        ["LaunchConfigurationName"],
        ["MetadataOptions"],
        ["PlacementTenancy"],
        ["RamDiskId"],
        ["SecurityGroups"],
        ["SpotPrice"],
        ["UserData"],
      ],
    },
    primaryIdentifier: ["/properties/LaunchConfigurationName"],
  });

export const AWSLaunchConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PlacementTenancy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The tenancy of the instance, either default or dedicated.",
      }),
    ),
    SecurityGroups: Schema.optionalKey(ResourceInputItems),
    LaunchConfigurationName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the launch configuration. This name must be unique per Region per account.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    MetadataOptions: Schema.optionalKey(MetadataOptions),
    InstanceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the Amazon EC2 instance you want to use to create the launch configuration.",
      }),
    ),
    UserData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Base64-encoded user data to make available to the launched EC2 instances.",
      }).check(Schema.isMaxCodePoints(21847)),
    ),
    ClassicLinkVPCSecurityGroups: Schema.optionalKey(ResourceInputItems_1),
    BlockDeviceMappings: Schema.optionalKey(ResourceInputItems_2),
    IamInstanceProfile: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("instanceprofile"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["InstanceProfileName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "Provides the name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role.",
        }),
      ]),
    ),
    KernelId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Provides the ID of the kernel associated with the EC2 AMI.",
      }),
    ),
    AssociatePublicIpAddress: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "For Auto Scaling groups that are running in a virtual private cloud (VPC), specifies whether to assign a public IP address to the group's instances.",
      }),
    ),
    ClassicLinkVPCId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a ClassicLink-enabled VPC to link your EC2-Classic instances to.",
      }),
    ),
    EbsOptimized: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether the launch configuration is optimized for EBS I/O (true) or not (false).",
      }),
    ),
    KeyName: Schema.optionalKey(
      Schema.String.annotate({
        description: "Provides the name of the EC2 key pair.",
      }),
    ),
    SpotPrice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The maximum hourly price you are willing to pay for any Spot Instances launched to fulfill the request.",
      }),
    ),
    ImageId: Schema.String.annotate({
      description:
        "Provides the unique ID of the Amazon Machine Image (AMI) that was assigned during registration.",
    }),
    InstanceType: Schema.String.annotate({
      description: "Specifies the instance type of the EC2 instance.",
    }),
    RamDiskId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the RAM disk to select.",
      }),
    ),
    InstanceMonitoring: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Controls whether instances in this group are launched with detailed (true) or basic (false) monitoring.",
      }),
    ),
  }),
  AWSLaunchConfigurationResourceSchema,
);

export type AWSLaunchConfigurationOutputs =
  typeof AWSLaunchConfigurationOutputsSchema.Type;

export const AWSLaunchConfigurationOutputsSchema = Schema.Struct({
  LaunchConfigurationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the launch configuration. This name must be unique per Region per account.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
});

export type AWSLaunchConfigurationRequest =
  typeof AWSLaunchConfigurationRequestSchema.Type;

export const AWSLaunchConfigurationRequestSchema = Schema.Struct({
  PlacementTenancy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tenancy of the instance, either default or dedicated.",
    }),
  ),
  SecurityGroups: Schema.optionalKey(ResourceInputItems),
  LaunchConfigurationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the launch configuration. This name must be unique per Region per account.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  MetadataOptions: Schema.optionalKey(MetadataOptions),
  InstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon EC2 instance you want to use to create the launch configuration.",
    }),
  ),
  UserData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Base64-encoded user data to make available to the launched EC2 instances.",
    }).check(Schema.isMaxCodePoints(21847)),
  ),
  ClassicLinkVPCSecurityGroups: Schema.optionalKey(ResourceInputItems_1),
  BlockDeviceMappings: Schema.optionalKey(ResourceInputItems_2),
  IamInstanceProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Provides the name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role.",
    }),
  ),
  KernelId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Provides the ID of the kernel associated with the EC2 AMI.",
    }),
  ),
  AssociatePublicIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "For Auto Scaling groups that are running in a virtual private cloud (VPC), specifies whether to assign a public IP address to the group's instances.",
    }),
  ),
  ClassicLinkVPCId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of a ClassicLink-enabled VPC to link your EC2-Classic instances to.",
    }),
  ),
  EbsOptimized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the launch configuration is optimized for EBS I/O (true) or not (false).",
    }),
  ),
  KeyName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Provides the name of the EC2 key pair.",
    }),
  ),
  SpotPrice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum hourly price you are willing to pay for any Spot Instances launched to fulfill the request.",
    }),
  ),
  ImageId: Schema.String.annotate({
    description:
      "Provides the unique ID of the Amazon Machine Image (AMI) that was assigned during registration.",
  }),
  InstanceType: Schema.String.annotate({
    description: "Specifies the instance type of the EC2 instance.",
  }),
  RamDiskId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the RAM disk to select.",
    }),
  ),
  InstanceMonitoring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Controls whether instances in this group are launched with detailed (true) or basic (false) monitoring.",
    }),
  ),
});

/**
 * The AWSLaunchConfigurationRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSLaunchConfigurationRelationshipIssues = [
  {
    propertyPath: ["SecurityGroups", "*"],
    sourceType: "AWS::EC2::SecurityGroup",
    sourceProperties: [["GroupId"], ["Id"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSLaunchConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLaunchConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("autoscaling"),
  resource: Schema.tag("launchconfiguration"),
});

/**
 * The AWSLaunchConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLaunchConfigurationResource<
  Props = AWSLaunchConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSLaunchConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The LaunchConfigurationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LaunchConfigurationName() {
    return this.readOutput(
      "LaunchConfigurationName",
      Schema.requiredKey(
        AWSLaunchConfigurationOutputsSchema.fields.LaunchConfigurationName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLaunchConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSLaunchConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLaunchConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLaunchConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLaunchConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLaunchConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLaunchConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLaunchConfigurationResource(fields);
}

/**
 * The AWSLaunchConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLaunchConfiguration = Effect.fn("AWSLaunchConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLaunchConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLaunchConfigurationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLaunchConfigurationResourceTypeSchema,
      {
        propsSchema: AWSLaunchConfigurationPropsSchema,
        requestSchema: AWSLaunchConfigurationRequestSchema,
        outputsSchema: AWSLaunchConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLaunchConfigurationResource =
      createAWSLaunchConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
