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
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_](?!.*--)[a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$", "u"),
);

const DataCollectionOptions = Schema.Struct({
  IsDiagnosticsEventsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether diagnostic collection is enabled for the VM cluster.",
    }),
  ),
  IsHealthMonitoringEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether health monitoring is enabled for the VM cluster.",
    }),
  ),
  IsIncidentLogsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether incident logs are enabled for the cloud VM cluster.",
    }),
  ),
}).annotate({
  description:
    "Information about the data collection options enabled for a VM cluster.",
  identifier: "DataCollectionOptions",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., :, /, =, +, @, -, and \".",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that's 1 to 256 characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const DbNode = Schema.Struct({
  DbNodeId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the DB node.",
    }),
  ),
  DbNodeArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the DB node.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current status of the DB node.",
    }),
  ),
  CpuCoreCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of CPU cores enabled on the DB node.",
    }).check(Schema.isInt()),
  ),
  MemorySizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of memory, in gigabytes (GB), that allocated on the DB node.",
    }).check(Schema.isInt()),
  ),
  DbNodeStorageSizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of local node storage, in gigabytes (GB), that's allocated on the DB node.",
    }).check(Schema.isInt()),
  ),
  Hostname: Schema.optionalKey(
    Schema.String.annotate({ description: "The host name for the DB node." }),
  ),
  DbServerId: Schema.String.annotate({
    description:
      "The unique identifier of the database server that's associated with the DB node.",
  }),
  Ocid: Schema.optionalKey(
    Schema.String.annotate({ description: "The OCID of the DB node." }),
  ),
  DbSystemId: Schema.optionalKey(
    Schema.String.annotate({ description: "The OCID of the DB system." }),
  ),
  BackupIpId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Oracle Cloud ID (OCID) of the backup IP address that's associated with the DB node.",
    }),
  ),
  BackupVnic2Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The OCID of the second backup virtual network interface card (VNIC) for the DB node.",
    }),
  ),
  VnicId: Schema.optionalKey(
    Schema.String.annotate({ description: "The OCID of the VNIC." }),
  ),
  Vnic2Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The OCID of the second VNIC." }),
  ),
  HostIpId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The OCID of the host IP address that's associated with the DB node.",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({
  description:
    "A DbNode is a virtual machine that hosts Oracle database instances and provides access to shared storage servers within a VM Cluster",
  identifier: "DbNode",
});

const IamRole = Schema.Struct({
  AwsIntegration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS integration configuration settings for the AWS Identity and Access Management (IAM) service role.",
    }),
  ),
  IamRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) service role.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current status of the AWS Identity and Access Management (IAM) service role.",
    }),
  ),
}).annotate({
  description:
    "An AWS Identity and Access Management (IAM) service role associated with the VM cluster.",
  identifier: "IamRole",
});

const ResourceInputProperties = Schema.Struct({
  CloudExadataInfrastructureId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the Exadata infrastructure that this VM cluster belongs to.",
    }),
  ),
  ClusterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Grid Infrastructure (GI) cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(11),
      resourcePattern_1,
    ),
  ),
  CpuCoreCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of CPU cores enabled on the VM cluster.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(368),
    ),
  ),
  DataCollectionOptions: Schema.optionalKey(DataCollectionOptions),
  DataStorageSizeInTBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size of the data disk group, in terabytes (TB), that's allocated for the VM cluster.",
    }).check(Schema.isFinite()),
  ),
  DbNodeStorageSizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of local node storage, in gigabytes (GB), that's allocated for the VM cluster.",
    }).check(Schema.isInt()),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user-friendly name for the VM cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
  GiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The software version of the Oracle Grid Infrastructure (GI) for the VM cluster.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Hostname: Schema.optionalKey(
    Schema.String.annotate({
      description: "The host name for the VM cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(12),
      resourcePattern_3,
    ),
  ),
  IsLocalBackupEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether database backups to local Exadata storage is enabled for the VM cluster.",
    }),
  ),
  IsSparseDiskgroupEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the VM cluster is configured with a sparse disk group.",
    }),
  ),
  LicenseModel: Schema.optionalKey(
    Schema.Literals(["BRING_YOUR_OWN_LICENSE", "LICENSE_INCLUDED"]).annotate({
      description: "The Oracle license model applied to the VM cluster.",
    }),
  ),
  MemorySizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of memory, in gigabytes (GB), that's allocated for the VM cluster.",
    }).check(Schema.isInt()),
  ),
  OdbNetworkId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the ODB network for the VM cluster.",
    }),
  ),
  ScanListenerPortTcp: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Property description not available.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1024),
      Schema.isLessThanOrEqualTo(8999),
    ),
  ),
  SshPublicKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The public key portion of one or more key pairs used for SSH access to the VM cluster.",
    }),
  ),
  SystemVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The operating system version of the image chosen for the VM cluster.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Tags to assign to the Vm Cluster.",
    }),
  ),
  TimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time zone of the VM cluster.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  DbServers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The list of database servers for the VM cluster.",
    }),
  ),
  DbNodes: Schema.optionalKey(
    Schema.Array(DbNode)
      .annotate({
        description:
          "The DB nodes that are implicitly created and managed as part of this VM Cluster.",
      })
      .check(Schema.isUnique()),
  ),
  IamRoles: Schema.optionalKey(
    Schema.Array(IamRole)
      .annotate({
        description:
          "The AWS Identity and Access Management (IAM) service roles associated with the VM cluster.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSCloudVmClusterProps = typeof AWSCloudVmClusterPropsSchema.Type;

export const AWSCloudVmClusterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "odb",
    resource: "cloudvmcluster",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["CloudExadataInfrastructureId"],
        ["DataCollectionOptions"],
        ["DataStorageSizeInTBs"],
        ["DbNodeStorageSizeInGBs"],
        ["OdbNetworkId"],
        ["GiVersion"],
        ["ClusterName"],
        ["LicenseModel"],
        ["Hostname"],
        ["IsLocalBackupEnabled"],
        ["IsSparseDiskgroupEnabled"],
        ["SystemVersion"],
        ["TimeZone"],
        ["ScanListenerPortTcp"],
        ["SshPublicKeys"],
        ["CpuCoreCount"],
        ["DisplayName"],
        ["MemorySizeInGBs"],
        ["DbServers"],
        ["DbNodes", "*", "DbServerId"],
      ],
    },
    primaryIdentifier: ["/properties/CloudVmClusterArn"],
  });

export const AWSCloudVmClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCloudVmClusterResourceSchema,
);

export type AWSCloudVmClusterOutputs =
  typeof AWSCloudVmClusterOutputsSchema.Type;

export const AWSCloudVmClusterOutputsSchema = Schema.Struct({
  CloudVmClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the VM cluster.",
    }),
  ),
  CloudVmClusterId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the VM cluster.",
    }),
  ),
  ComputeModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The OCI model compute model used when you create or clone an instance: ECPU or OCPU. An ECPU is an abstracted measure of compute resources. ECPUs are based on the number of cores elastically allocated from a pool of compute and storage servers. An OCPU is a legacy physical measure of compute resources. OCPUs are based on the physical core of a processor with hyper-threading enabled.",
    }),
  ),
  DiskRedundancy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of redundancy configured for the VM cluster. NORMAL is 2-way redundancy. HIGH is 3-way redundancy.",
    }),
  ),
  Domain: Schema.optionalKey(
    Schema.String.annotate({ description: "The domain of the VM cluster." }),
  ),
  ListenerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port number configured for the listener on the VM cluster.",
    }).check(Schema.isInt()),
  ),
  NodeCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of nodes in the VM cluster.",
    }).check(Schema.isInt()),
  ),
  Ocid: Schema.optionalKey(
    Schema.String.annotate({ description: "The OCID of the VM cluster." }),
  ),
  OciResourceAnchorName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the OCI resource anchor for the VM cluster.",
    }),
  ),
  OciUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The HTTPS link to the VM cluster in OCI.",
    }),
  ),
  ScanDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The FQDN of the DNS record for the Single Client Access Name (SCAN) IP addresses that are associated with the VM cluster.",
    }),
  ),
  ScanIpIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The OCID of the SCAN IP addresses that are associated with the VM cluster.",
    }),
  ),
  Shape: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The hardware model name of the Exadata infrastructure that's running the VM cluster.",
    }),
  ),
  StorageSizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of local node storage, in gigabytes (GB), that's allocated to the VM cluster.",
    }).check(Schema.isInt()),
  ),
  VipIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The virtual IP (VIP) addresses that are associated with the VM cluster. Oracle's Cluster Ready Services (CRS) creates and maintains one VIP address for each node in the VM cluster to enable failover. If one node fails, the VIP is reassigned to another active node in the cluster.",
    }),
  ),
});

export type AWSCloudVmClusterRequest =
  typeof AWSCloudVmClusterRequestSchema.Type;

export const AWSCloudVmClusterRequestSchema = ResourceInputProperties;

/**
 * The AWSCloudVmClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCloudVmClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("odb"),
  resource: Schema.tag("cloudvmcluster"),
});

/**
 * The AWSCloudVmClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCloudVmClusterResource<
  Props = AWSCloudVmClusterProps,
> extends ResourceDeclaration<
  typeof AWSCloudVmClusterResourceTypeSchema.Type,
  Props
> {
  /**
   * The CloudVmClusterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloudVmClusterArn() {
    return this.readOutput(
      "CloudVmClusterArn",
      Schema.requiredKey(
        AWSCloudVmClusterOutputsSchema.fields.CloudVmClusterArn,
      ),
    );
  }
  /**
   * The CloudVmClusterId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloudVmClusterId() {
    return this.readOutput(
      "CloudVmClusterId",
      Schema.requiredKey(
        AWSCloudVmClusterOutputsSchema.fields.CloudVmClusterId,
      ),
    );
  }
  /**
   * The ComputeModel getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ComputeModel() {
    return this.readOutput(
      "ComputeModel",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.ComputeModel),
    );
  }
  /**
   * The DiskRedundancy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DiskRedundancy() {
    return this.readOutput(
      "DiskRedundancy",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.DiskRedundancy),
    );
  }
  /**
   * The Domain getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Domain() {
    return this.readOutput(
      "Domain",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.Domain),
    );
  }
  /**
   * The ListenerPort getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ListenerPort() {
    return this.readOutput(
      "ListenerPort",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.ListenerPort),
    );
  }
  /**
   * The NodeCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NodeCount() {
    return this.readOutput(
      "NodeCount",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.NodeCount),
    );
  }
  /**
   * The Ocid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Ocid() {
    return this.readOutput(
      "Ocid",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.Ocid),
    );
  }
  /**
   * The OciResourceAnchorName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OciResourceAnchorName() {
    return this.readOutput(
      "OciResourceAnchorName",
      Schema.requiredKey(
        AWSCloudVmClusterOutputsSchema.fields.OciResourceAnchorName,
      ),
    );
  }
  /**
   * The OciUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OciUrl() {
    return this.readOutput(
      "OciUrl",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.OciUrl),
    );
  }
  /**
   * The ScanDnsName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScanDnsName() {
    return this.readOutput(
      "ScanDnsName",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.ScanDnsName),
    );
  }
  /**
   * The ScanIpIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScanIpIds() {
    return this.readOutput(
      "ScanIpIds",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.ScanIpIds),
    );
  }
  /**
   * The Shape getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Shape() {
    return this.readOutput(
      "Shape",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.Shape),
    );
  }
  /**
   * The StorageSizeInGBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StorageSizeInGBs() {
    return this.readOutput(
      "StorageSizeInGBs",
      Schema.requiredKey(
        AWSCloudVmClusterOutputsSchema.fields.StorageSizeInGBs,
      ),
    );
  }
  /**
   * The VipIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VipIds() {
    return this.readOutput(
      "VipIds",
      Schema.requiredKey(AWSCloudVmClusterOutputsSchema.fields.VipIds),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCloudVmClusterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCloudVmClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCloudVmClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCloudVmClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCloudVmClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCloudVmClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCloudVmClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCloudVmClusterResource(fields);
}

/**
 * The AWSCloudVmCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCloudVmCluster = Effect.fn("AWSCloudVmCluster")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCloudVmClusterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCloudVmClusterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCloudVmClusterResourceTypeSchema,
      {
        propsSchema: AWSCloudVmClusterPropsSchema,
        requestSchema: AWSCloudVmClusterRequestSchema,
        outputsSchema: AWSCloudVmClusterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCloudVmClusterResource =
      createAWSCloudVmClusterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
