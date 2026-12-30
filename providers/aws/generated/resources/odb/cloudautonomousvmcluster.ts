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
  new globalThis.RegExp("^[a-zA-Z_](?!.*--)[a-zA-Z0-9_-]*$", "u"),
);

const MaintenanceWindow = Schema.Struct({
  DaysOfWeek: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
        "SUNDAY",
      ]),
    ).annotate({
      description: "The days of the week when maintenance can be performed.",
    }),
  ),
  HoursOfDay: Schema.optionalKey(
    Schema.Array(Schema.Int).annotate({
      description: "The hours of the day when maintenance can be performed.",
    }),
  ),
  LeadTimeInWeeks: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The lead time in weeks before the maintenance window.",
    }).check(Schema.isInt()),
  ),
  Months: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "JANUARY",
        "FEBRUARY",
        "MARCH",
        "APRIL",
        "MAY",
        "JUNE",
        "JULY",
        "AUGUST",
        "SEPTEMBER",
        "OCTOBER",
        "NOVEMBER",
        "DECEMBER",
      ]),
    ).annotate({
      description: "The months when maintenance can be performed.",
    }),
  ),
  Preference: Schema.optionalKey(
    Schema.Literals(["NO_PREFERENCE", "CUSTOM_PREFERENCE"]).annotate({
      description: "The preference for the maintenance window scheduling.",
    }),
  ),
  WeeksOfMonth: Schema.optionalKey(
    Schema.Array(Schema.Int).annotate({
      description: "The weeks of the month when maintenance can be performed.",
    }),
  ),
}).annotate({
  description:
    "The scheduling details for the maintenance window. Patching and system updates take place during the maintenance window.",
  identifier: "MaintenanceWindow",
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
    "An AWS Identity and Access Management (IAM) service role associated with the Autonomous VM cluster.",
  identifier: "IamRole",
});

const ResourceInputProperties = Schema.Struct({
  OdbNetworkId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the ODB network associated with this Autonomous VM cluster.",
    }),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The display name of the Autonomous VM cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  CloudExadataInfrastructureId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the Cloud Exadata Infrastructure containing this Autonomous VM cluster.",
    }),
  ),
  AutonomousDataStorageSizeInTBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The data storage size allocated for Autonomous Databases in the Autonomous VM cluster, in TB.",
    }).check(Schema.isFinite()),
  ),
  CpuCoreCountPerNode: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of CPU cores enabled per node in the Autonomous VM cluster.",
    }).check(Schema.isInt()),
  ),
  DbServers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of database servers associated with the Autonomous VM cluster.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user-provided description of the Autonomous VM cluster.",
    }),
  ),
  IsMtlsEnabledVmCluster: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether mutual TLS (mTLS) authentication is enabled for the Autonomous VM cluster.",
    }),
  ),
  LicenseModel: Schema.optionalKey(
    Schema.Literals(["BRING_YOUR_OWN_LICENSE", "LICENSE_INCLUDED"]).annotate({
      description:
        "The Oracle license model that applies to the Autonomous VM cluster. Valid values are LICENSE_INCLUDED or BRING_YOUR_OWN_LICENSE.",
    }),
  ),
  MaintenanceWindow: Schema.optionalKey(MaintenanceWindow),
  MemoryPerOracleComputeUnitInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of memory allocated per Oracle Compute Unit, in GB.",
    }).check(Schema.isInt()),
  ),
  ScanListenerPortNonTls: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The SCAN listener port for non-TLS (TCP) protocol. The default is 1521.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1024),
      Schema.isLessThanOrEqualTo(8999),
    ),
  ),
  ScanListenerPortTls: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The SCAN listener port for TLS (TCP) protocol. The default is 2484.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1024),
      Schema.isLessThanOrEqualTo(8999),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags associated with the Autonomous VM cluster.",
    }),
  ),
  TimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time zone of the Autonomous VM cluster.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  TotalContainerDatabases: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total number of Autonomous Container Databases that can be created with the allocated local storage.",
    }).check(Schema.isInt()),
  ),
  IamRoles: Schema.optionalKey(
    Schema.Array(IamRole)
      .annotate({
        description:
          "The AWS Identity and Access Management (IAM) service roles associated with the Autonomous VM cluster.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSCloudAutonomousVmClusterProps =
  typeof AWSCloudAutonomousVmClusterPropsSchema.Type;

export const AWSCloudAutonomousVmClusterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "odb",
    resource: "cloudautonomousvmcluster",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["OdbNetworkId"],
        ["CloudExadataInfrastructureId"],
        ["DbServers"],
        ["IsMtlsEnabledVmCluster"],
        ["MemoryPerOracleComputeUnitInGBs"],
        ["ScanListenerPortNonTls"],
        ["ScanListenerPortTls"],
        ["TimeZone"],
        ["AutonomousDataStorageSizeInTBs"],
        ["DisplayName"],
        ["CpuCoreCountPerNode"],
        ["Description"],
        ["LicenseModel"],
        ["MaintenanceWindow"],
        ["TotalContainerDatabases"],
      ],
    },
    primaryIdentifier: ["/properties/CloudAutonomousVmClusterArn"],
  });

export const AWSCloudAutonomousVmClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCloudAutonomousVmClusterResourceSchema,
);

export type AWSCloudAutonomousVmClusterOutputs =
  typeof AWSCloudAutonomousVmClusterOutputsSchema.Type;

export const AWSCloudAutonomousVmClusterOutputsSchema = Schema.Struct({
  CloudAutonomousVmClusterId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the Autonomous VM cluster.",
    }),
  ),
  CloudAutonomousVmClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the Autonomous VM cluster.",
    }),
  ),
  OciResourceAnchorName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the OCI resource anchor associated with this Autonomous VM cluster.",
    }),
  ),
  AutonomousDataStoragePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of data storage currently in use for Autonomous Databases in the Autonomous VM cluster.",
    }).check(Schema.isFinite()),
  ),
  AvailableAutonomousDataStorageSizeInTBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The available data storage space for Autonomous Databases in the Autonomous VM cluster, in TB.",
    }).check(Schema.isFinite()),
  ),
  AvailableContainerDatabases: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of Autonomous CDBs that you can create with the currently available storage.",
    }).check(Schema.isInt()),
  ),
  AvailableCpus: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of CPU cores available for allocation to Autonomous Databases.",
    }).check(Schema.isFinite()),
  ),
  ComputeModel: Schema.optionalKey(
    Schema.Literals(["ECPU", "OCPU"]).annotate({
      description:
        "The compute model of the Autonomous VM cluster: ECPU or OCPU.",
    }),
  ),
  CpuCoreCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total number of CPU cores in the Autonomous VM cluster.",
    }).check(Schema.isInt()),
  ),
  CpuPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of total CPU cores currently in use in the Autonomous VM cluster.",
    }).check(Schema.isFinite()),
  ),
  DataStorageSizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total data storage allocated to the Autonomous VM cluster, in GB.",
    }).check(Schema.isFinite()),
  ),
  DataStorageSizeInTBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total data storage allocated to the Autonomous VM cluster, in TB.",
    }).check(Schema.isFinite()),
  ),
  DbNodeStorageSizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The local node storage allocated to the Autonomous VM cluster, in gigabytes (GB).",
    }).check(Schema.isInt()),
  ),
  Domain: Schema.optionalKey(
    Schema.String.annotate({
      description: "The domain name for the Autonomous VM cluster.",
    }),
  ),
  ExadataStorageInTBsLowestScaledValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum value to which you can scale down the Exadata storage, in TB.",
    }).check(Schema.isFinite()),
  ),
  Hostname: Schema.optionalKey(
    Schema.String.annotate({
      description: "The hostname for the Autonomous VM cluster.",
    }),
  ),
  Ocid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Oracle Cloud Identifier (OCID) of the Autonomous VM cluster.",
    }),
  ),
  OciUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL for accessing the OCI console page for this Autonomous VM cluster.",
    }),
  ),
  MaxAcdsLowestScaledValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum value to which you can scale down the maximum number of Autonomous CDBs.",
    }).check(Schema.isInt()),
  ),
  MemorySizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total amount of memory allocated to the Autonomous VM cluster, in gigabytes (GB).",
    }).check(Schema.isInt()),
  ),
  NodeCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of database server nodes in the Autonomous VM cluster.",
    }).check(Schema.isInt()),
  ),
  NonProvisionableAutonomousContainerDatabases: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of Autonomous CDBs that can't be provisioned because of resource constraints.",
    }).check(Schema.isInt()),
  ),
  ProvisionableAutonomousContainerDatabases: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of Autonomous CDBs that can be provisioned in the Autonomous VM cluster.",
    }).check(Schema.isInt()),
  ),
  ProvisionedAutonomousContainerDatabases: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of Autonomous CDBs currently provisioned in the Autonomous VM cluster.",
    }).check(Schema.isInt()),
  ),
  ProvisionedCpus: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of CPU cores currently provisioned in the Autonomous VM cluster.",
    }).check(Schema.isFinite()),
  ),
  ReclaimableCpus: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of CPU cores that can be reclaimed from terminated or scaled-down Autonomous Databases.",
    }).check(Schema.isFinite()),
  ),
  ReservedCpus: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of CPU cores reserved for system operations and redundancy.",
    }).check(Schema.isFinite()),
  ),
  Shape: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The shape of the Exadata infrastructure for the Autonomous VM cluster.",
    }),
  ),
});

export type AWSCloudAutonomousVmClusterRequest =
  typeof AWSCloudAutonomousVmClusterRequestSchema.Type;

export const AWSCloudAutonomousVmClusterRequestSchema = ResourceInputProperties;

/**
 * The AWSCloudAutonomousVmClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCloudAutonomousVmClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("odb"),
  resource: Schema.tag("cloudautonomousvmcluster"),
});

/**
 * The AWSCloudAutonomousVmClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCloudAutonomousVmClusterResource<
  Props = AWSCloudAutonomousVmClusterProps,
> extends ResourceDeclaration<
  typeof AWSCloudAutonomousVmClusterResourceTypeSchema.Type,
  Props
> {
  /**
   * The CloudAutonomousVmClusterId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloudAutonomousVmClusterId() {
    return this.readOutput(
      "CloudAutonomousVmClusterId",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .CloudAutonomousVmClusterId,
      ),
    );
  }
  /**
   * The CloudAutonomousVmClusterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloudAutonomousVmClusterArn() {
    return this.readOutput(
      "CloudAutonomousVmClusterArn",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .CloudAutonomousVmClusterArn,
      ),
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
        AWSCloudAutonomousVmClusterOutputsSchema.fields.OciResourceAnchorName,
      ),
    );
  }
  /**
   * The AutonomousDataStoragePercentage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutonomousDataStoragePercentage() {
    return this.readOutput(
      "AutonomousDataStoragePercentage",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .AutonomousDataStoragePercentage,
      ),
    );
  }
  /**
   * The AvailableAutonomousDataStorageSizeInTBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailableAutonomousDataStorageSizeInTBs() {
    return this.readOutput(
      "AvailableAutonomousDataStorageSizeInTBs",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .AvailableAutonomousDataStorageSizeInTBs,
      ),
    );
  }
  /**
   * The AvailableContainerDatabases getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailableContainerDatabases() {
    return this.readOutput(
      "AvailableContainerDatabases",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .AvailableContainerDatabases,
      ),
    );
  }
  /**
   * The AvailableCpus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailableCpus() {
    return this.readOutput(
      "AvailableCpus",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.AvailableCpus,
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
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.ComputeModel,
      ),
    );
  }
  /**
   * The CpuCoreCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CpuCoreCount() {
    return this.readOutput(
      "CpuCoreCount",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.CpuCoreCount,
      ),
    );
  }
  /**
   * The CpuPercentage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CpuPercentage() {
    return this.readOutput(
      "CpuPercentage",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.CpuPercentage,
      ),
    );
  }
  /**
   * The DataStorageSizeInGBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataStorageSizeInGBs() {
    return this.readOutput(
      "DataStorageSizeInGBs",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.DataStorageSizeInGBs,
      ),
    );
  }
  /**
   * The DataStorageSizeInTBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataStorageSizeInTBs() {
    return this.readOutput(
      "DataStorageSizeInTBs",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.DataStorageSizeInTBs,
      ),
    );
  }
  /**
   * The DbNodeStorageSizeInGBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DbNodeStorageSizeInGBs() {
    return this.readOutput(
      "DbNodeStorageSizeInGBs",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.DbNodeStorageSizeInGBs,
      ),
    );
  }
  /**
   * The Domain getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Domain() {
    return this.readOutput(
      "Domain",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.Domain,
      ),
    );
  }
  /**
   * The ExadataStorageInTBsLowestScaledValue getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExadataStorageInTBsLowestScaledValue() {
    return this.readOutput(
      "ExadataStorageInTBsLowestScaledValue",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .ExadataStorageInTBsLowestScaledValue,
      ),
    );
  }
  /**
   * The Hostname getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Hostname() {
    return this.readOutput(
      "Hostname",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.Hostname,
      ),
    );
  }
  /**
   * The Ocid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Ocid() {
    return this.readOutput(
      "Ocid",
      Schema.requiredKey(AWSCloudAutonomousVmClusterOutputsSchema.fields.Ocid),
    );
  }
  /**
   * The OciUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OciUrl() {
    return this.readOutput(
      "OciUrl",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.OciUrl,
      ),
    );
  }
  /**
   * The MaxAcdsLowestScaledValue getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaxAcdsLowestScaledValue() {
    return this.readOutput(
      "MaxAcdsLowestScaledValue",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .MaxAcdsLowestScaledValue,
      ),
    );
  }
  /**
   * The MemorySizeInGBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemorySizeInGBs() {
    return this.readOutput(
      "MemorySizeInGBs",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.MemorySizeInGBs,
      ),
    );
  }
  /**
   * The NodeCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NodeCount() {
    return this.readOutput(
      "NodeCount",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.NodeCount,
      ),
    );
  }
  /**
   * The NonProvisionableAutonomousContainerDatabases getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NonProvisionableAutonomousContainerDatabases() {
    return this.readOutput(
      "NonProvisionableAutonomousContainerDatabases",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .NonProvisionableAutonomousContainerDatabases,
      ),
    );
  }
  /**
   * The ProvisionableAutonomousContainerDatabases getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProvisionableAutonomousContainerDatabases() {
    return this.readOutput(
      "ProvisionableAutonomousContainerDatabases",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .ProvisionableAutonomousContainerDatabases,
      ),
    );
  }
  /**
   * The ProvisionedAutonomousContainerDatabases getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProvisionedAutonomousContainerDatabases() {
    return this.readOutput(
      "ProvisionedAutonomousContainerDatabases",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields
          .ProvisionedAutonomousContainerDatabases,
      ),
    );
  }
  /**
   * The ProvisionedCpus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProvisionedCpus() {
    return this.readOutput(
      "ProvisionedCpus",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.ProvisionedCpus,
      ),
    );
  }
  /**
   * The ReclaimableCpus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReclaimableCpus() {
    return this.readOutput(
      "ReclaimableCpus",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.ReclaimableCpus,
      ),
    );
  }
  /**
   * The ReservedCpus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReservedCpus() {
    return this.readOutput(
      "ReservedCpus",
      Schema.requiredKey(
        AWSCloudAutonomousVmClusterOutputsSchema.fields.ReservedCpus,
      ),
    );
  }
  /**
   * The Shape getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Shape() {
    return this.readOutput(
      "Shape",
      Schema.requiredKey(AWSCloudAutonomousVmClusterOutputsSchema.fields.Shape),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCloudAutonomousVmClusterOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCloudAutonomousVmClusterOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCloudAutonomousVmClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCloudAutonomousVmClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCloudAutonomousVmClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCloudAutonomousVmClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCloudAutonomousVmClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCloudAutonomousVmClusterResource(fields);
}

/**
 * The AWSCloudAutonomousVmCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCloudAutonomousVmCluster = Effect.fn(
  "AWSCloudAutonomousVmCluster",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCloudAutonomousVmClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCloudAutonomousVmClusterPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCloudAutonomousVmClusterResourceTypeSchema,
    {
      propsSchema: AWSCloudAutonomousVmClusterPropsSchema,
      requestSchema: AWSCloudAutonomousVmClusterRequestSchema,
      outputsSchema: AWSCloudAutonomousVmClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCloudAutonomousVmClusterResource =
    createAWSCloudAutonomousVmClusterDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
