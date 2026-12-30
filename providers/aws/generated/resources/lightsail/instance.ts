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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][\\w\\-.]*[a-zA-Z0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{2}:00$", "u"),
);

const Location = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.",
    }),
  ),
  RegionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Region Name in which to create your instance.",
    }),
  ),
}).annotate({ description: "Location of a resource.", identifier: "Location" });

const Disk = Schema.Struct({
  DiskName: Schema.String.annotate({
    description: "The names to use for your new Lightsail disk.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(254),
    resourcePattern_1,
  ),
  SizeInGb: Schema.optionalKey(
    Schema.String.annotate({
      description: "Size of the disk attached to the Instance.",
    }),
  ),
  IsSystemDisk: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Is the Attached disk is the system disk of the Instance.",
    }),
  ),
  IOPS: Schema.optionalKey(
    Schema.Number.annotate({ description: "IOPS of disk." }).check(
      Schema.isInt(),
    ),
  ),
  Path: Schema.String.annotate({
    description: "Path of the disk attached to the instance.",
  }),
  AttachedTo: Schema.optionalKey(
    Schema.String.annotate({ description: "Instance attached to the disk." }),
  ),
  AttachmentState: Schema.optionalKey(
    Schema.String.annotate({ description: "Attachment state of the disk." }),
  ),
}).annotate({
  description: "Disk associated with the Instance.",
  identifier: "Disk",
});

const Hardware = Schema.Struct({
  CpuCount: Schema.optionalKey(
    Schema.Number.annotate({ description: "CPU count of the Instance." }).check(
      Schema.isInt(),
    ),
  ),
  RamSizeInGb: Schema.optionalKey(
    Schema.Number.annotate({ description: "RAM Size of the Instance." }).check(
      Schema.isInt(),
    ),
  ),
  Disks: Schema.optionalKey(
    Schema.Array(Disk)
      .annotate({ description: "Disks attached to the Instance." })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description: "Hardware of the Instance.",
  identifier: "Hardware",
});

const State = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Status code of the Instance.",
    }).check(Schema.isInt()),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Status code of the Instance." }),
  ),
}).annotate({
  description: "Current State of the Instance.",
  identifier: "State",
});

const Ipv6Cidrs = Schema.Array(Schema.String).annotate({
  description: "IPv6 Cidrs",
  identifier: "ipv6Cidrs",
});

const CidrListAliases = Schema.Array(Schema.String).annotate({
  description: "cidr List Aliases",
  identifier: "cidrListAliases",
});

const Cidrs = Schema.Array(Schema.String).annotate({
  description: "cidrs",
  identifier: "cidrs",
});

const Port = Schema.Struct({
  FromPort: Schema.optionalKey(
    Schema.Number.annotate({ description: "From Port of the Instance." }).check(
      Schema.isInt(),
    ),
  ),
  ToPort: Schema.optionalKey(
    Schema.Number.annotate({ description: "To Port of the Instance." }).check(
      Schema.isInt(),
    ),
  ),
  Protocol: Schema.optionalKey(
    Schema.String.annotate({ description: "Port Protocol of the Instance." }),
  ),
  AccessFrom: Schema.optionalKey(
    Schema.String.annotate({
      description: "Access From Protocol of the Instance.",
    }),
  ),
  AccessType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Access Type Protocol of the Instance.",
    }),
  ),
  CommonName: Schema.optionalKey(
    Schema.String.annotate({
      description: "CommonName for Protocol of the Instance.",
    }),
  ),
  AccessDirection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Access Direction for Protocol of the Instance(inbound/outbound).",
    }),
  ),
  Ipv6Cidrs: Schema.optionalKey(Ipv6Cidrs),
  CidrListAliases: Schema.optionalKey(CidrListAliases),
  Cidrs: Schema.optionalKey(Cidrs),
}).annotate({ description: "Port of the Instance.", identifier: "Port" });

const MonthlyTransfer = Schema.Struct({
  GbPerMonthAllocated: Schema.optionalKey(
    Schema.String.annotate({
      description: "GbPerMonthAllocated of the Instance.",
    }),
  ),
}).annotate({
  description: "Monthly Transfer of the Instance.",
  identifier: "MonthlyTransfer",
});

const Networking = Schema.Struct({
  Ports: Schema.Array(Port)
    .annotate({ description: "Ports to the Instance." })
    .check(Schema.isUnique()),
  MonthlyTransfer: Schema.optionalKey(MonthlyTransfer),
}).annotate({
  description: "Networking of the Instance.",
  identifier: "Networking",
});

const AutoSnapshotAddOn = Schema.Struct({
  SnapshotTimeOfDay: Schema.optionalKey(
    Schema.String.annotate({
      description: "The daily time when an automatic snapshot will be created.",
    }).check(resourcePattern_2),
  ),
}).annotate({
  description:
    "An object that represents additional parameters when enabling or modifying the automatic snapshot add-on",
  identifier: "AutoSnapshotAddOn",
});

const AddOn = Schema.Struct({
  AddOnType: Schema.String.annotate({ description: "The add-on type" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "Enabling",
      "Disabling",
      "Enabled",
      "Terminating",
      "Terminated",
      "Disabled",
      "Failed",
    ]).annotate({ description: "Status of the Addon" }),
  ),
  AutoSnapshotAddOnRequest: Schema.optionalKey(AutoSnapshotAddOn),
}).annotate({
  description: "A addon associate with a resource.",
  identifier: "AddOn",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Location: Schema.optionalKey(Location),
  Hardware: Schema.optionalKey(Hardware),
  State: Schema.optionalKey(State),
  Networking: Schema.optionalKey(Networking),
  InstanceName: Schema.String.annotate({
    description: "The names to use for your new Lightsail instance.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(254),
    resourcePattern_1,
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  BundleId: Schema.String.annotate({
    description:
      "The bundle of specification information for your virtual private server (or instance ), including the pricing plan (e.g., micro_1_0 ).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  BlueprintId: Schema.String.annotate({
    description:
      "The ID for a virtual private server image (e.g., app_wordpress_4_4 or app_lamp_7_0 ). Use the get blueprints operation to return a list of available images (or blueprints ).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  AddOns: Schema.optionalKey(
    Schema.Array(AddOn).annotate({
      description:
        "An array of objects representing the add-ons to enable for the new instance.",
    }),
  ),
  UserData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A launch script you can create that configures a server with additional user data. For example, you might want to run apt-get -y update.",
    }),
  ),
  KeyPairName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of your key pair." }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSInstanceProps = typeof AWSInstancePropsSchema.Type;

export const AWSInstanceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lightsail",
  resource: "instance",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["InstanceName"],
      ["BlueprintId"],
      ["BundleId"],
      ["AvailabilityZone"],
    ],
  },
  primaryIdentifier: ["/properties/InstanceName"],
});

export const AWSInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInstanceResourceSchema,
);

export type AWSInstanceOutputs = typeof AWSInstanceOutputsSchema.Type;

export const AWSInstanceOutputsSchema = Schema.Struct({
  InstanceArn: Schema.optionalKey(Schema.String),
  SshKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description: "SSH Key Name of the  Lightsail instance.",
    }),
  ),
  SupportCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "Support code to help identify any issues",
    }),
  ),
  ResourceType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Resource type of Lightsail instance.",
    }),
  ),
  IsStaticIp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Is the IP Address of the Instance is the static IP",
    }),
  ),
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "Private IP Address of the Instance",
    }),
  ),
  PublicIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "Public IP Address of the Instance",
    }),
  ),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "IPv6 addresses of the instance",
    }),
  ),
  UserName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Username of the  Lightsail instance.",
    }),
  ),
  InstanceName: Schema.String.annotate({
    description: "The names to use for your new Lightsail instance.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(254),
    resourcePattern_1,
  ),
});

export type AWSInstanceRequest = typeof AWSInstanceRequestSchema.Type;

export const AWSInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("instance"),
});

/**
 * The AWSInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceResource<
  Props = AWSInstanceProps,
> extends ResourceDeclaration<
  typeof AWSInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.InstanceArn),
    );
  }
  /**
   * The SshKeyName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SshKeyName() {
    return this.readOutput(
      "SshKeyName",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.SshKeyName),
    );
  }
  /**
   * The SupportCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SupportCode() {
    return this.readOutput(
      "SupportCode",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.SupportCode),
    );
  }
  /**
   * The ResourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceType() {
    return this.readOutput(
      "ResourceType",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.ResourceType),
    );
  }
  /**
   * The IsStaticIp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsStaticIp() {
    return this.readOutput(
      "IsStaticIp",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.IsStaticIp),
    );
  }
  /**
   * The PrivateIpAddress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrivateIpAddress() {
    return this.readOutput(
      "PrivateIpAddress",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.PrivateIpAddress),
    );
  }
  /**
   * The PublicIpAddress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublicIpAddress() {
    return this.readOutput(
      "PublicIpAddress",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.PublicIpAddress),
    );
  }
  /**
   * The Ipv6Addresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Ipv6Addresses() {
    return this.readOutput(
      "Ipv6Addresses",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.Ipv6Addresses),
    );
  }
  /**
   * The UserName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserName() {
    return this.readOutput(
      "UserName",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.UserName),
    );
  }
  /**
   * The InstanceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceName() {
    return this.readOutput(
      "InstanceName",
      AWSInstanceOutputsSchema.fields.InstanceName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceResource(fields);
}

/**
 * The AWSInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstance = Effect.fn("AWSInstance")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSInstancePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSInstanceResourceTypeSchema,
    {
      propsSchema: AWSInstancePropsSchema,
      requestSchema: AWSInstanceRequestSchema,
      outputsSchema: AWSInstanceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSInstanceResource = createAWSInstanceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
