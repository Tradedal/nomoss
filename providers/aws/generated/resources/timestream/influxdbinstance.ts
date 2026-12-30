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
  new globalThis.RegExp(
    "^(UTC|[A-Za-z_]+\\/[A-Za-z0-9_]+(\\/[A-Za-z0-9_]+)?)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|^(Mon|Tue|Wed|Thu|Fri|Sat|Sun):([01]\\d|2[0-3]):[0-5]\\d-(Mon|Tue|Wed|Thu|Fri|Sat|Sun):([01]\\d|2[0-3]):[0-5]\\d$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z]+[0-9a-z\\.\\-]*[0-9a-z]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp('^[^_][^"]*$', "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:timestream-influxdb:[a-z0-9\\-]+:[0-9]{12}:(db-instance)\\/[a-zA-Z0-9]{3,64}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z]*:secretsmanager:[a-z\\-0-9]*:[0-9]*:secret:[a-zA-Z0-9\\-]*",
    "u",
  ),
);

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const MaintenanceSchedule = Schema.Struct({
  Timezone: Schema.String.annotate({
    description: "The IANA timezone identifier for the maintenance schedule.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  PreferredMaintenanceWindow: Schema.String.annotate({
    description:
      "The preferred maintenance window in format ddd:HH:MM-ddd:HH:MM.",
  }).check(Schema.isMaxCodePoints(19), resourcePattern_2),
}).annotate({
  description: "The maintenance schedule for the InfluxDB instance.",
  identifier: "MaintenanceSchedule",
});

const ResourceInputProperties = Schema.Struct({
  Organization: Schema.optionalKey(
    Schema.String.annotate({
      description: "The organization for the InfluxDB instance.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The port number on which InfluxDB accepts connections.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1024),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  DbInstanceType: Schema.optionalKey(
    Schema.Literals([
      "db.influx.medium",
      "db.influx.large",
      "db.influx.xlarge",
      "db.influx.2xlarge",
      "db.influx.4xlarge",
      "db.influx.8xlarge",
      "db.influx.12xlarge",
      "db.influx.16xlarge",
      "db.influx.24xlarge",
    ]).annotate({
      description: "The compute instance of the InfluxDB instance.",
    }),
  ),
  VpcSubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "A list of EC2 subnet IDs for this InfluxDB instance.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(3)),
  ),
  DeploymentType: Schema.optionalKey(
    Schema.Literals(["SINGLE_AZ", "WITH_MULTIAZ_STANDBY"]).annotate({
      description: "Deployment type of the InfluxDB Instance.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique name that is associated with the InfluxDB instance.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(40),
      resourcePattern_3,
    ),
  ),
  VpcSecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of Amazon EC2 VPC security groups to associate with this InfluxDB instance.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  ),
  NetworkType: Schema.optionalKey(
    Schema.Literals(["IPV4", "DUAL"]).annotate({
      description: "Network type of the InfluxDB Instance.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this DB instance.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(200), Schema.isUnique()),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description: "The password for the InfluxDB instance.",
    }).check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  DbParameterGroupIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of an existing InfluxDB parameter group.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  AllocatedStorage: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The allocated storage for the InfluxDB instance.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(20),
      Schema.isLessThanOrEqualTo(16384),
    ),
  ),
  DbStorageType: Schema.optionalKey(
    Schema.Literals([
      "InfluxIOIncludedT1",
      "InfluxIOIncludedT2",
      "InfluxIOIncludedT3",
    ]).annotate({ description: "The storage type of the InfluxDB instance." }),
  ),
  LogDeliveryConfiguration: Schema.optionalKey(
    Schema.Struct({
      S3Configuration: Schema.Struct({
        BucketName: Schema.String.annotate({
          description:
            "The bucket name for logs to be sent from the InfluxDB instance",
        }).check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(63),
          resourcePattern_5,
        ),
        Enabled: Schema.Boolean.annotate({
          description:
            "Specifies whether logging to customer specified bucket is enabled.",
        }),
      }).annotate({
        description:
          "S3 configuration for sending logs to customer account from the InfluxDB instance.",
      }),
    }).annotate({
      description:
        "Configuration for sending logs to customer account from the InfluxDB instance.",
    }),
  ),
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description: "The username for the InfluxDB instance.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: "The bucket for the InfluxDB instance.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(64),
      resourcePattern_6,
    ),
  ),
  PubliclyAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Attach a public IP to the customer ENI.",
    }),
  ),
  MaintenanceSchedule: Schema.optionalKey(MaintenanceSchedule),
});

export type AWSInfluxDBInstanceProps =
  typeof AWSInfluxDBInstancePropsSchema.Type;

export const AWSInfluxDBInstanceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "timestream",
    resource: "influxdbinstance",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Username"],
        ["Password"],
        ["Organization"],
        ["Bucket"],
        ["VpcSubnetIds"],
        ["VpcSecurityGroupIds"],
        ["PubliclyAccessible"],
        ["NetworkType"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSInfluxDBInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInfluxDBInstanceResourceSchema,
);

export type AWSInfluxDBInstanceOutputs =
  typeof AWSInfluxDBInstanceOutputsSchema.Type;

export const AWSInfluxDBInstanceOutputsSchema = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "AVAILABLE",
      "DELETING",
      "MODIFYING",
      "MAINTENANCE",
      "UPDATING",
      "UPDATING_DEPLOYMENT_TYPE",
      "UPDATING_INSTANCE_TYPE",
      "REBOOTING",
      "REBOOT_FAILED",
      "DELETED",
      "FAILED",
    ]).annotate({ description: "Status of the InfluxDB Instance." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is associated with the InfluxDB instance.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_7,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The service generated unique identifier for InfluxDB instance.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone (AZ) where the InfluxDB instance is created.",
    }),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "The connection endpoint for the InfluxDB instance.",
    }),
  ),
  SecondaryAvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Secondary Availability Zone (AZ) where the InfluxDB instance is created, if DeploymentType is set as WITH_MULTIAZ_STANDBY.",
    }),
  ),
  InfluxAuthParametersSecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Auth parameters secret Amazon Resource name (ARN) that is associated with the InfluxDB instance.",
    }).check(resourcePattern_8),
  ),
  NextMaintenanceTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the next scheduled maintenance event.",
      format: "date-time",
    }),
  ),
});

export type AWSInfluxDBInstanceRequest =
  typeof AWSInfluxDBInstanceRequestSchema.Type;

export const AWSInfluxDBInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSInfluxDBInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInfluxDBInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("timestream"),
  resource: Schema.tag("influxdbinstance"),
});

/**
 * The AWSInfluxDBInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInfluxDBInstanceResource<
  Props = AWSInfluxDBInstanceProps,
> extends ResourceDeclaration<
  typeof AWSInfluxDBInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSInfluxDBInstanceOutputsSchema.fields.Status),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInfluxDBInstanceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSInfluxDBInstanceOutputsSchema.fields.Id),
    );
  }
  /**
   * The AvailabilityZone getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailabilityZone() {
    return this.readOutput(
      "AvailabilityZone",
      Schema.requiredKey(
        AWSInfluxDBInstanceOutputsSchema.fields.AvailabilityZone,
      ),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSInfluxDBInstanceOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The SecondaryAvailabilityZone getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecondaryAvailabilityZone() {
    return this.readOutput(
      "SecondaryAvailabilityZone",
      Schema.requiredKey(
        AWSInfluxDBInstanceOutputsSchema.fields.SecondaryAvailabilityZone,
      ),
    );
  }
  /**
   * The InfluxAuthParametersSecretArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InfluxAuthParametersSecretArn() {
    return this.readOutput(
      "InfluxAuthParametersSecretArn",
      Schema.requiredKey(
        AWSInfluxDBInstanceOutputsSchema.fields.InfluxAuthParametersSecretArn,
      ),
    );
  }
  /**
   * The NextMaintenanceTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NextMaintenanceTime() {
    return this.readOutput(
      "NextMaintenanceTime",
      Schema.requiredKey(
        AWSInfluxDBInstanceOutputsSchema.fields.NextMaintenanceTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInfluxDBInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInfluxDBInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInfluxDBInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInfluxDBInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInfluxDBInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInfluxDBInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInfluxDBInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInfluxDBInstanceResource(fields);
}

/**
 * The AWSInfluxDBInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInfluxDBInstance = Effect.fn("AWSInfluxDBInstance")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInfluxDBInstanceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInfluxDBInstancePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInfluxDBInstanceResourceTypeSchema,
      {
        propsSchema: AWSInfluxDBInstancePropsSchema,
        requestSchema: AWSInfluxDBInstanceRequestSchema,
        outputsSchema: AWSInfluxDBInstanceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInfluxDBInstanceResource =
      createAWSInfluxDBInstanceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
