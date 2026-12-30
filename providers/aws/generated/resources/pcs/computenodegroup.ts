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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^ami-[a-z0-9]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-zA-Z-]{0,10})?:iam::[0-9]{12}:instance-profile\\/.{1,128}$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(
    Schema.Literals([
      "lowest-price",
      "capacity-optimized",
      "price-capacity-optimized",
    ]).annotate({
      description:
        "The Amazon EC2 allocation strategy AWS PCS uses to provision EC2 instances. AWS PCS supports lowest price, capacity optimized, and price capacity optimized. If you don't provide this option, it defaults to price capacity optimized.",
    }),
  ),
}).annotate({
  description:
    "Additional configuration when you specify SPOT as the purchase option.",
});

const SlurmCustomSetting = Schema.Struct({
  ParameterValue: Schema.String.annotate({
    description: "The value for the configured Slurm setting.",
  }),
  ParameterName: Schema.String.annotate({
    description:
      "AWS PCS supports configuration of the following Slurm parameters for compute node groups: Weight and RealMemory.",
  }),
}).annotate({
  description: "Additional settings that directly map to Slurm settings.",
  identifier: "SlurmCustomSetting",
});

const ResourceInputProperties_1 = Schema.Struct({
  ScaleDownIdleTimeInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The time before an idle node is scaled down.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000000),
    ),
  ),
  SlurmCustomSettings: Schema.optionalKey(
    Schema.Array(SlurmCustomSetting).annotate({
      description:
        "Additional Slurm-specific configuration that directly maps to Slurm settings.",
    }),
  ),
}).annotate({
  description: "Additional options related to the Slurm scheduler.",
});

const SubnetId = Schema.String.annotate({
  description: "A VPC subnet ID.",
  identifier: "SubnetId",
});

const ResourceInputItems = Schema.Array(SubnetId).annotate({
  description:
    "The list of subnet IDs where instances are provisioned by the compute node group. The subnets must be in the same VPC as the cluster.",
});

const ResourceInputProperties_2 = Schema.Struct({
  MaxInstanceCount: Schema.Number.annotate({
    description:
      "The upper bound of the number of instances allowed in the compute fleet.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  MinInstanceCount: Schema.Number.annotate({
    description:
      "The lower bound of the number of instances allowed in the compute fleet.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
}).annotate({
  description:
    "Specifies the boundaries of the compute node group auto scaling.",
});

const InstanceConfig = Schema.Struct({
  InstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The EC2 instance type that AWS PCS can provision in the compute node group.",
    }),
  ),
}).annotate({
  description:
    "An EC2 instance configuration AWS PCS uses to launch compute nodes.",
  identifier: "InstanceConfig",
});

const ResourceInputItems_1 = Schema.Array(InstanceConfig).annotate({
  description:
    "A list of EC2 instance configurations that AWS PCS can provision in the compute node group.",
});

const ResourceInputAlternatives = Schema.Literals([
  "ONDEMAND",
  "SPOT",
  "CAPACITY_BLOCK",
  "INTERRUPTIBLE_CAPACITY_RESERVATION",
]).annotate({
  description:
    "Specifies how EC2 instances are purchased on your behalf. AWS PCS supports On-Demand, Spot, Capacity Block, and Interruptible Capacity Reservation instances. For more information, see Instance purchasing options in the Amazon Elastic Compute Cloud User Guide. If you don't provide this option, it defaults to On-Demand.",
});

const ResourceInputProperties_3 = Schema.Struct({
  Version: Schema.String.annotate({
    description:
      "The version of the EC2 launch template to use to provision instances.",
  }),
  TemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the EC2 launch template to use to provision instances.",
    }),
  ),
}).annotate({
  description:
    "An Amazon EC2 launch template AWS PCS uses to launch compute nodes.",
});

const ResourceInputItems_2 = Schema.Array(
  Schema.Json.annotate({ expected: "JSON value" }),
);

const ErrorInfo = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: "The detailed error information." }),
  ),
  Code: Schema.optionalKey(
    Schema.String.annotate({ description: "The short-form error code." }),
  ),
}).annotate({
  description: "An error that occurred during resource provisioning.",
  identifier: "ErrorInfo",
});

export type AWSComputeNodeGroupProps =
  typeof AWSComputeNodeGroupPropsSchema.Type;

export const AWSComputeNodeGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pcs",
    resource: "computenodegroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["ClusterId"], ["InstanceConfigs"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSComputeNodeGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClusterId: Schema.String.annotate({
      description: "The ID of the cluster of the compute node group.",
    }),
    SpotOptions: Schema.optionalKey(ResourceInputProperties),
    SlurmConfiguration: Schema.optionalKey(ResourceInputProperties_1),
    SubnetIds: ResourceInputItems,
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name that identifies the compute node group.",
      }),
    ),
    ScalingConfiguration: ResourceInputProperties_2,
    InstanceConfigs: ResourceInputItems_1,
    PurchaseOption: Schema.optionalKey(ResourceInputAlternatives),
    CustomLaunchTemplate: ResourceInputProperties_3,
    Tags: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        Schema.String,
        Schema.Finite,
        Schema.Boolean,
        Schema.Record(
          Schema.String.check(resourcePattern_1),
          Schema.Union([
            Schema.String,
            ResourceOutputSchema(Schema.String).annotate({
              expected: "ResourceOutput",
            }),
          ]),
        ),
        ResourceInputItems_2,
      ]).annotate({
        description:
          "1 or more tags added to the resource. Each tag consists of a tag key and tag value. The tag value is optional and can be an empty string.",
      }),
    ),
    AmiId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the Amazon Machine Image (AMI) that AWS PCS uses to launch instances. If not provided, AWS PCS uses the AMI ID specified in the custom launch template.",
      }).check(resourcePattern_2),
    ),
    IamInstanceProfileArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM instance profile used to pass an IAM role when launching EC2 instances. The role contained in your instance profile must have pcs:RegisterComputeNodeGroupInstance permissions attached to provision instances correctly.",
    }).check(resourcePattern_3),
  }),
  AWSComputeNodeGroupResourceSchema,
);

export type AWSComputeNodeGroupOutputs =
  typeof AWSComputeNodeGroupOutputsSchema.Type;

export const AWSComputeNodeGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique Amazon Resource Name (ARN) of the compute node group.",
    }),
  ),
  ErrorInfo: Schema.optionalKey(
    Schema.Array(ErrorInfo).annotate({
      description:
        "The list of errors that occurred during compute node group provisioning.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The generated unique ID of the compute node group.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "ACTIVE",
      "UPDATING",
      "DELETING",
      "CREATE_FAILED",
      "DELETE_FAILED",
      "UPDATE_FAILED",
    ]).annotate({
      description:
        "The provisioning status of the compute node group. The provisioning status doesn't indicate the overall health of the compute node group.",
    }),
  ),
});

export type AWSComputeNodeGroupRequest =
  typeof AWSComputeNodeGroupRequestSchema.Type;

export const AWSComputeNodeGroupRequestSchema = Schema.Struct({
  ClusterId: Schema.String.annotate({
    description: "The ID of the cluster of the compute node group.",
  }),
  SpotOptions: Schema.optionalKey(ResourceInputProperties),
  SlurmConfiguration: Schema.optionalKey(ResourceInputProperties_1),
  SubnetIds: ResourceInputItems,
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name that identifies the compute node group.",
    }),
  ),
  ScalingConfiguration: ResourceInputProperties_2,
  InstanceConfigs: ResourceInputItems_1,
  PurchaseOption: Schema.optionalKey(ResourceInputAlternatives),
  CustomLaunchTemplate: ResourceInputProperties_3,
  Tags: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
      ResourceInputItems_2,
    ]).annotate({
      description:
        "1 or more tags added to the resource. Each tag consists of a tag key and tag value. The tag value is optional and can be an empty string.",
    }),
  ),
  AmiId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon Machine Image (AMI) that AWS PCS uses to launch instances. If not provided, AWS PCS uses the AMI ID specified in the custom launch template.",
    }).check(resourcePattern_2),
  ),
  IamInstanceProfileArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM instance profile used to pass an IAM role when launching EC2 instances. The role contained in your instance profile must have pcs:RegisterComputeNodeGroupInstance permissions attached to provision instances correctly.",
  }).check(resourcePattern_3),
});

/**
 * The AWSComputeNodeGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSComputeNodeGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pcs"),
  resource: Schema.tag("computenodegroup"),
});

/**
 * The AWSComputeNodeGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSComputeNodeGroupResource<
  Props = AWSComputeNodeGroupProps,
> extends ResourceDeclaration<
  typeof AWSComputeNodeGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSComputeNodeGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ErrorInfo getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ErrorInfo() {
    return this.readOutput(
      "ErrorInfo",
      Schema.requiredKey(AWSComputeNodeGroupOutputsSchema.fields.ErrorInfo),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSComputeNodeGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSComputeNodeGroupOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSComputeNodeGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSComputeNodeGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSComputeNodeGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSComputeNodeGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSComputeNodeGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSComputeNodeGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSComputeNodeGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSComputeNodeGroupResource(fields);
}

/**
 * The AWSComputeNodeGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSComputeNodeGroup = Effect.fn("AWSComputeNodeGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSComputeNodeGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSComputeNodeGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSComputeNodeGroupResourceTypeSchema,
      {
        propsSchema: AWSComputeNodeGroupPropsSchema,
        requestSchema: AWSComputeNodeGroupRequestSchema,
        outputsSchema: AWSComputeNodeGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSComputeNodeGroupResource =
      createAWSComputeNodeGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
