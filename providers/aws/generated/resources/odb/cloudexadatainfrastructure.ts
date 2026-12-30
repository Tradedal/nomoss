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
  new globalThis.RegExp("^[a-zA-Z0-9_\\/.=-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_](?!.*--)[a-zA-Z0-9_-]*$", "u"),
);

const MaintenanceWindow = Schema.Struct({
  CustomActionTimeoutInMins: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The timeout duration for custom actions in minutes.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(15),
      Schema.isLessThanOrEqualTo(120),
    ),
  ),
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
    )
      .annotate({
        description: "The days of the week when maintenance can be performed.",
      })
      .check(Schema.isUnique()),
  ),
  HoursOfDay: Schema.optionalKey(
    Schema.Array(Schema.Int)
      .annotate({
        description: "The hours of the day when maintenance can be performed.",
      })
      .check(Schema.isUnique()),
  ),
  IsCustomActionTimeoutEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether custom action timeout is enabled.",
    }),
  ),
  LeadTimeInWeeks: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The lead time in weeks before the maintenance window.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4),
    ),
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
    )
      .annotate({
        description: "The months when maintenance can be performed.",
      })
      .check(Schema.isUnique()),
  ),
  PatchingMode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The patching mode for the maintenance window.",
    }),
  ),
  Preference: Schema.optionalKey(
    Schema.String.annotate({
      description: "The preference for the maintenance window scheduling.",
    }),
  ),
  WeeksOfMonth: Schema.optionalKey(
    Schema.Array(Schema.Int)
      .annotate({
        description:
          "The weeks of the month when maintenance can be performed.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The scheduling details for the maintenance window. Patching and system updates take place during the maintenance window.",
  identifier: "MaintenanceWindow",
});

const CustomerContact = Schema.Struct({
  Email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The email address of the contact.",
    }),
  ),
}).annotate({
  description:
    "A contact to receive notification from Oracle about maintenance updates for a specific Exadata infrastructure.",
  identifier: "CustomerContact",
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

const ResourceInputProperties = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Availability Zone (AZ) where the Exadata infrastructure is located.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  AvailabilityZoneId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AZ ID of the AZ where the Exadata infrastructure is located.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  MaintenanceWindow: Schema.optionalKey(MaintenanceWindow),
  ComputeCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of database servers for the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  CustomerContactsToSendToOCI: Schema.optionalKey(
    Schema.Array(CustomerContact).annotate({
      description:
        "The email addresses of contacts to receive notification from Oracle about maintenance updates for the Exadata infrastructure.",
    }),
  ),
  DatabaseServerType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The database server model type of the Exadata infrastructure. For the list of valid model names, use the ListDbSystemShapes operation.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user-friendly name for the Exadata infrastructure.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
  Shape: Schema.optionalKey(
    Schema.String.annotate({
      description: "The model name of the Exadata infrastructure.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  StorageCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of storage servers that are activated for the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  StorageServerType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The storage server model type of the Exadata infrastructure. For the list of valid model names, use the ListDbSystemShapes operation.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Tags to assign to the Exadata Infrastructure.",
    }),
  ),
});

export type AWSCloudExadataInfrastructureProps =
  typeof AWSCloudExadataInfrastructurePropsSchema.Type;

export const AWSCloudExadataInfrastructureResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "odb",
    resource: "cloudexadatainfrastructure",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["AvailabilityZone"],
        ["AvailabilityZoneId"],
        ["Shape"],
        ["DatabaseServerType"],
        ["StorageServerType"],
        ["DisplayName"],
        ["ComputeCount"],
        ["CustomerContactsToSendToOCI"],
        ["StorageCount"],
      ],
    },
    primaryIdentifier: ["/properties/CloudExadataInfrastructureArn"],
  });

export const AWSCloudExadataInfrastructurePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCloudExadataInfrastructureResourceSchema,
);

export type AWSCloudExadataInfrastructureOutputs =
  typeof AWSCloudExadataInfrastructureOutputsSchema.Type;

export const AWSCloudExadataInfrastructureOutputsSchema = Schema.Struct({
  ActivatedStorageCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of storage servers requested for the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  AdditionalStorageCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of storage servers requested for the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  AvailableStorageSizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of available storage, in gigabytes (GB), for the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  CloudExadataInfrastructureArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the Exadata infrastructure.",
    }),
  ),
  CloudExadataInfrastructureId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the Exadata infrastructure.",
    }),
  ),
  ComputeModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The OCI model compute model used when you create or clone an instance: ECPU or OCPU. An ECPU is an abstracted measure of compute resources. ECPUs are based on the number of cores elastically allocated from a pool of compute and storage servers. An OCPU is a legacy physical measure of compute resources. OCPUs are based on the physical core of a processor with hyper-threading enabled.",
    }),
  ),
  CpuCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total number of CPU cores that are allocated to the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  DataStorageSizeInTBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size of the Exadata infrastructure's data disk group, in terabytes (TB).",
    }).check(Schema.isFinite()),
  ),
  DbNodeStorageSizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size of the Exadata infrastructure's local node storage, in gigabytes (GB).",
    }).check(Schema.isInt()),
  ),
  DbServerVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The software version of the database servers (dom0) in the Exadata infrastructure.",
    }),
  ),
  MaxCpuCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total number of CPU cores available on the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  MaxDataStorageInTBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total amount of data disk group storage, in terabytes (TB), that's available on the Exadata infrastructure.",
    }).check(Schema.isFinite()),
  ),
  MaxDbNodeStorageSizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total amount of local node storage, in gigabytes (GB), that's available on the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  MaxMemoryInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total amount of memory, in gigabytes (GB), that's available on the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  MemorySizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of memory, in gigabytes (GB), that's allocated on the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  OciResourceAnchorName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the OCI resource anchor for the Exadata infrastructure.",
    }),
  ),
  OciUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The HTTPS link to the Exadata infrastructure in OCI.",
    }),
  ),
  Ocid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The OCID of the Exadata infrastructure.",
    }),
  ),
  StorageServerVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The software version of the storage servers on the Exadata infrastructure.",
    }),
  ),
  TotalStorageSizeInGBs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total amount of storage, in gigabytes (GB), on the the Exadata infrastructure.",
    }).check(Schema.isInt()),
  ),
  DbServerIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of database server identifiers for the Exadata infrastructure.",
    }),
  ),
});

export type AWSCloudExadataInfrastructureRequest =
  typeof AWSCloudExadataInfrastructureRequestSchema.Type;

export const AWSCloudExadataInfrastructureRequestSchema =
  ResourceInputProperties;

/**
 * The AWSCloudExadataInfrastructureResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCloudExadataInfrastructureResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("odb"),
  resource: Schema.tag("cloudexadatainfrastructure"),
});

/**
 * The AWSCloudExadataInfrastructureResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCloudExadataInfrastructureResource<
  Props = AWSCloudExadataInfrastructureProps,
> extends ResourceDeclaration<
  typeof AWSCloudExadataInfrastructureResourceTypeSchema.Type,
  Props
> {
  /**
   * The ActivatedStorageCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ActivatedStorageCount() {
    return this.readOutput(
      "ActivatedStorageCount",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.ActivatedStorageCount,
      ),
    );
  }
  /**
   * The AdditionalStorageCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AdditionalStorageCount() {
    return this.readOutput(
      "AdditionalStorageCount",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields
          .AdditionalStorageCount,
      ),
    );
  }
  /**
   * The AvailableStorageSizeInGBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailableStorageSizeInGBs() {
    return this.readOutput(
      "AvailableStorageSizeInGBs",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields
          .AvailableStorageSizeInGBs,
      ),
    );
  }
  /**
   * The CloudExadataInfrastructureArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloudExadataInfrastructureArn() {
    return this.readOutput(
      "CloudExadataInfrastructureArn",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields
          .CloudExadataInfrastructureArn,
      ),
    );
  }
  /**
   * The CloudExadataInfrastructureId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloudExadataInfrastructureId() {
    return this.readOutput(
      "CloudExadataInfrastructureId",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields
          .CloudExadataInfrastructureId,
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
        AWSCloudExadataInfrastructureOutputsSchema.fields.ComputeModel,
      ),
    );
  }
  /**
   * The CpuCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CpuCount() {
    return this.readOutput(
      "CpuCount",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.CpuCount,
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
        AWSCloudExadataInfrastructureOutputsSchema.fields.DataStorageSizeInTBs,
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
        AWSCloudExadataInfrastructureOutputsSchema.fields
          .DbNodeStorageSizeInGBs,
      ),
    );
  }
  /**
   * The DbServerVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DbServerVersion() {
    return this.readOutput(
      "DbServerVersion",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.DbServerVersion,
      ),
    );
  }
  /**
   * The MaxCpuCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaxCpuCount() {
    return this.readOutput(
      "MaxCpuCount",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.MaxCpuCount,
      ),
    );
  }
  /**
   * The MaxDataStorageInTBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaxDataStorageInTBs() {
    return this.readOutput(
      "MaxDataStorageInTBs",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.MaxDataStorageInTBs,
      ),
    );
  }
  /**
   * The MaxDbNodeStorageSizeInGBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaxDbNodeStorageSizeInGBs() {
    return this.readOutput(
      "MaxDbNodeStorageSizeInGBs",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields
          .MaxDbNodeStorageSizeInGBs,
      ),
    );
  }
  /**
   * The MaxMemoryInGBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaxMemoryInGBs() {
    return this.readOutput(
      "MaxMemoryInGBs",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.MaxMemoryInGBs,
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
        AWSCloudExadataInfrastructureOutputsSchema.fields.MemorySizeInGBs,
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
        AWSCloudExadataInfrastructureOutputsSchema.fields.OciResourceAnchorName,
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
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.OciUrl,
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
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.Ocid,
      ),
    );
  }
  /**
   * The StorageServerVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StorageServerVersion() {
    return this.readOutput(
      "StorageServerVersion",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.StorageServerVersion,
      ),
    );
  }
  /**
   * The TotalStorageSizeInGBs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TotalStorageSizeInGBs() {
    return this.readOutput(
      "TotalStorageSizeInGBs",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.TotalStorageSizeInGBs,
      ),
    );
  }
  /**
   * The DbServerIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DbServerIds() {
    return this.readOutput(
      "DbServerIds",
      Schema.requiredKey(
        AWSCloudExadataInfrastructureOutputsSchema.fields.DbServerIds,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCloudExadataInfrastructureOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCloudExadataInfrastructureOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCloudExadataInfrastructureDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCloudExadataInfrastructureDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCloudExadataInfrastructureResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCloudExadataInfrastructureResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCloudExadataInfrastructureResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCloudExadataInfrastructureResource(fields);
}

/**
 * The AWSCloudExadataInfrastructure function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCloudExadataInfrastructure = Effect.fn(
  "AWSCloudExadataInfrastructure",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCloudExadataInfrastructureProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCloudExadataInfrastructurePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCloudExadataInfrastructureResourceTypeSchema,
    {
      propsSchema: AWSCloudExadataInfrastructurePropsSchema,
      requestSchema: AWSCloudExadataInfrastructureRequestSchema,
      outputsSchema: AWSCloudExadataInfrastructureOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCloudExadataInfrastructureResource =
    createAWSCloudExadataInfrastructureDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
