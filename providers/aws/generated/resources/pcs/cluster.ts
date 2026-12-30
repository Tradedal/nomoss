// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(pcs_[a-zA-Z0-9]+|[A-Za-z][A-Za-z0-9-]{1,40})$", "u"),
);

const SecurityGroupId = Schema.String.annotate({
  description: "A VPC security group ID.",
  identifier: "SecurityGroupId",
});

const SubnetId = Schema.String.annotate({
  description: "A VPC subnet ID.",
  identifier: "SubnetId",
});

const ResourceInputProperties = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(SecurityGroupId).annotate({
      description:
        "The list of security group IDs associated with the Elastic Network Interface (ENI) created in subnets.",
    }),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(SubnetId).annotate({
      description:
        "The list of subnet IDs where AWS PCS creates an Elastic Network Interface (ENI) to enable communication between managed controllers and AWS PCS resources. The subnet must have an available IP address, cannot reside in AWS Outposts, AWS Wavelength, or an AWS Local Zone. AWS PCS currently supports only 1 subnet in this list.",
    }),
  ),
  NetworkType: Schema.optionalKey(
    Schema.Literals(["IPV4", "IPV6"]).annotate({
      description: "The IP of the cluster (IPV4 or IPV6)",
    }),
  ),
}).annotate({
  description: "The networking configuration for the cluster's control plane.",
});

const ResourceInputProperties_1 = Schema.Struct({
  Type: Schema.Literal("SLURM").annotate({
    description:
      "The software AWS PCS uses to manage cluster scaling and job scheduling.",
  }),
  Version: Schema.String.annotate({
    description:
      "The version of the specified scheduling software that AWS PCS uses to manage cluster scaling and job scheduling.",
  }),
}).annotate({
  description:
    "The cluster management and job scheduling software associated with the cluster.",
});

const ResourceInputAlternatives = Schema.Literals([
  "SMALL",
  "MEDIUM",
  "LARGE",
]).annotate({ description: "The size of the cluster." });

const ResourceInputAlternatives_1 = Schema.Literals([
  "STANDARD",
  "NONE",
]).annotate({
  description:
    "The default value is `NONE`. A value of `STANDARD` means that Slurm accounting is enabled.",
});

const Accounting = Schema.StructWithRest(
  Schema.Struct({
    DefaultPurgeTimeInDays: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The default value for all purge settings for `slurmdbd.conf`. For more information, see the [slurmdbd.conf documentation at SchedMD](https://slurm.schedmd.com/slurmdbd.conf.html). The default value is `-1`. A value of `-1` means there is no purge time and records persist as long as the cluster exists.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(10000),
      ),
    ),
    Mode: ResourceInputAlternatives_1,
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "The accounting configuration includes configurable settings for Slurm accounting.",
  identifier: "Accounting",
});

const SlurmRest = Schema.Struct({
  Mode: Schema.Literals(["STANDARD", "NONE"]).annotate({
    description:
      "The default value is `NONE`. A value of `STANDARD` means that Slurm Rest is enabled.",
  }),
}).annotate({
  description:
    "The SlurmRest configuration includes configurable settings for Slurm Rest.",
  identifier: "SlurmRest",
});

const AuthKey = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the the shared Slurm key.",
  }),
  SecretVersion: Schema.String.annotate({
    description: "The version of the shared Slurm key.",
  }),
}).annotate({
  description:
    "The shared Slurm key for authentication, also known as the cluster secret.",
  identifier: "AuthKey",
});

const JwtKey = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the JWT key secret.",
  }),
  SecretVersion: Schema.String.annotate({
    description: "The version of the JWT key secret.",
  }),
}).annotate({ description: "JWT key configuration.", identifier: "JwtKey" });

const JwtAuth = Schema.Struct({ JwtKey: Schema.optionalKey(JwtKey) }).annotate({
  description: "JWT authentication configuration for Slurm.",
  identifier: "JwtAuth",
});

const SlurmCustomSetting = Schema.Struct({
  ParameterName: Schema.String.annotate({
    description:
      "AWS PCS supports configuration of the following Slurm parameters for clusters: Prolog, Epilog, and SelectTypeParameters.",
  }),
  ParameterValue: Schema.String.annotate({
    description: "The value for the configured Slurm setting.",
  }),
}).annotate({
  description: "Additional settings that directly map to Slurm settings.",
  identifier: "SlurmCustomSetting",
});

const ResourceInputItems = Schema.Array(SlurmCustomSetting).annotate({
  description:
    "Additional Slurm-specific configuration that directly maps to Slurm settings.",
});

const CgroupCustomSetting = Schema.Struct({
  ParameterName: Schema.String.annotate({
    description: "The cgroup.conf parameter name.",
  }),
  ParameterValue: Schema.String.annotate({
    description: "The value for the cgroup.conf parameter.",
  }),
}).annotate({
  description: "Additional cgroup configuration settings.",
  identifier: "CgroupCustomSetting",
});

const ResourceInputItems_1 = Schema.Array(CgroupCustomSetting).annotate({
  description:
    "Additional cgroup-specific configuration that directly maps to cgroup.conf settings.",
});

const SlurmdbdCustomSetting = Schema.Struct({
  ParameterName: Schema.String.annotate({
    description: "The slurmdbd.conf parameter name.",
  }),
  ParameterValue: Schema.String.annotate({
    description: "The value for the slurmdbd.conf parameter.",
  }),
}).annotate({
  description: "Additional slurmdbd configuration settings.",
  identifier: "SlurmdbdCustomSetting",
});

const ResourceInputItems_2 = Schema.Array(SlurmdbdCustomSetting).annotate({
  description:
    "Additional slurmdbd-specific configuration that directly maps to slurmdbd.conf settings.",
});

const ResourceInputItems_3 = Schema.Array(
  Schema.Json.annotate({ expected: "JSON value" }),
);

const Endpoint = Schema.Struct({
  Port: Schema.String.annotate({
    description: "The endpoint's connection port number.",
  }),
  PrivateIpAddress: Schema.String.annotate({
    description: "The endpoint's private IP address.",
  }),
  Ipv6Address: Schema.optionalKey(
    Schema.String.annotate({ description: "The endpoint's IPv6 address." }),
  ),
  Type: Schema.Literals(["SLURMCTLD", "SLURMDBD", "SLURMRESTD"]).annotate({
    description:
      "Indicates the type of endpoint running at the specific IP address.",
  }),
  PublicIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The endpoint's public IP address.",
    }),
  ),
}).annotate({
  description: "An endpoint available for interaction with the scheduler.",
  identifier: "Endpoint",
});

const ErrorInfo = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.String.annotate({ description: "The short-form error code." }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: "The detailed error information." }),
  ),
}).annotate({
  description: "An error that occurred during resource provisioning.",
  identifier: "ErrorInfo",
});

const Accounting_1 = Schema.StructWithRest(
  Schema.Struct({
    DefaultPurgeTimeInDays: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The default value for all purge settings for `slurmdbd.conf`. For more information, see the [slurmdbd.conf documentation at SchedMD](https://slurm.schedmd.com/slurmdbd.conf.html). The default value is `-1`. A value of `-1` means there is no purge time and records persist as long as the cluster exists.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(10000),
      ),
    ),
    Mode: ResourceInputAlternatives_1,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "The accounting configuration includes configurable settings for Slurm accounting.",
  identifier: "Accounting_1",
});

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pcs",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Networking"], ["Size"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name that identifies the cluster.",
      }),
    ),
    Networking: ResourceInputProperties,
    Scheduler: ResourceInputProperties_1,
    Size: ResourceInputAlternatives,
    SlurmConfiguration: Schema.optionalKey(
      Schema.Struct({
        Accounting: Schema.optionalKey(Accounting),
        SlurmRest: Schema.optionalKey(SlurmRest),
        AuthKey: Schema.optionalKey(AuthKey),
        JwtAuth: Schema.optionalKey(JwtAuth),
        ScaleDownIdleTimeInSeconds: Schema.optionalKey(
          Schema.Number.annotate({
            description: "The time before an idle node is scaled down.",
          }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
        SlurmCustomSettings: Schema.optionalKey(ResourceInputItems),
        CgroupCustomSettings: Schema.optionalKey(ResourceInputItems_1),
        SlurmdbdCustomSettings: Schema.optionalKey(ResourceInputItems_2),
      }).annotate({
        description: "Additional options related to the Slurm scheduler.",
      }),
    ),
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
        ResourceInputItems_3,
      ]).annotate({
        description:
          "1 or more tags added to the resource. Each tag consists of a tag key and tag value. The tag value is optional and can be an empty string.",
      }),
    ),
  }),
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique Amazon Resource Name (ARN) of the cluster.",
    }),
  ),
  Endpoints: Schema.optionalKey(
    Schema.Array(Endpoint).annotate({
      description:
        "The list of endpoints available for interaction with the scheduler.",
    }),
  ),
  ErrorInfo: Schema.optionalKey(
    Schema.Array(ErrorInfo).annotate({
      description:
        "The list of errors that occurred during cluster provisioning.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The generated unique ID of the cluster.",
    }).check(resourcePattern_2),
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
        "The provisioning status of the cluster. The provisioning status doesn't indicate the overall health of the cluster.",
    }),
  ),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name that identifies the cluster.",
    }),
  ),
  Networking: ResourceInputProperties,
  Scheduler: ResourceInputProperties_1,
  Size: ResourceInputAlternatives,
  SlurmConfiguration: Schema.optionalKey(
    Schema.Struct({
      Accounting: Schema.optionalKey(Accounting_1),
      SlurmRest: Schema.optionalKey(SlurmRest),
      AuthKey: Schema.optionalKey(AuthKey),
      JwtAuth: Schema.optionalKey(JwtAuth),
      ScaleDownIdleTimeInSeconds: Schema.optionalKey(
        Schema.Number.annotate({
          description: "The time before an idle node is scaled down.",
        }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      SlurmCustomSettings: Schema.optionalKey(ResourceInputItems),
      CgroupCustomSettings: Schema.optionalKey(ResourceInputItems_1),
      SlurmdbdCustomSettings: Schema.optionalKey(ResourceInputItems_2),
    }).annotate({
      description: "Additional options related to the Slurm scheduler.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
      ResourceInputItems_3,
    ]).annotate({
      description:
        "1 or more tags added to the resource. Each tag consists of a tag key and tag value. The tag value is optional and can be an empty string.",
    }),
  ),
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
  service: Schema.tag("pcs"),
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
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Endpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoints() {
    return this.readOutput(
      "Endpoints",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Endpoints),
    );
  }
  /**
   * The ErrorInfo getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ErrorInfo() {
    return this.readOutput(
      "ErrorInfo",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ErrorInfo),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Status),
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
