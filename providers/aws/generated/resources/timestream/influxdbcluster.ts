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
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp('^[^_][^"]*$', "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z]+[0-9a-z\\.\\-]*[0-9a-z]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:timestream-influxdb:[a-z0-9\\-]+:[0-9]{12}:(db-instance|db-cluster|db-parameter-group)\\/[a-zA-Z0-9]{3,64}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z]*:secretsmanager:[a-z\\-0-9]*:[0-9]*:secret:[a-zA-Z0-9\\-]*",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description: "The username for the InfluxDB cluster.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description: "The password for the InfluxDB cluster.",
    }).check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Organization: Schema.optionalKey(
    Schema.String.annotate({
      description: "The organization for the InfluxDB cluster.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: "The bucket for the InfluxDB cluster.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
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
      description: "The compute instance of the InfluxDB cluster.",
    }),
  ),
  VpcSubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "A list of EC2 subnet IDs for this InfluxDB cluster.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(3)),
  ),
  VpcSecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of Amazon EC2 VPC security groups to associate with this InfluxDB cluster.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  ),
  PubliclyAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Attach a public IP to the customer ENI.",
    }),
  ),
  DbStorageType: Schema.optionalKey(
    Schema.Literals([
      "InfluxIOIncludedT1",
      "InfluxIOIncludedT2",
      "InfluxIOIncludedT3",
    ]).annotate({ description: "The storage type of the InfluxDB cluster." }),
  ),
  AllocatedStorage: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The allocated storage for the InfluxDB cluster.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(20),
      Schema.isLessThanOrEqualTo(15360),
    ),
  ),
  DbParameterGroupIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of an existing InfluxDB parameter group.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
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
  LogDeliveryConfiguration: Schema.optionalKey(
    Schema.Struct({
      S3Configuration: Schema.Struct({
        BucketName: Schema.String.annotate({
          description:
            "The bucket name for logs to be sent from the InfluxDB cluster",
        }).check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(63),
          resourcePattern_3,
        ),
        Enabled: Schema.Boolean.annotate({
          description:
            "Specifies whether logging to customer specified bucket is enabled.",
        }),
      }).annotate({
        description:
          "S3 configuration for sending logs to customer account from the InfluxDB cluster.",
      }),
    }).annotate({
      description:
        "Configuration for sending logs to customer account from the InfluxDB cluster.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique name that is associated with the InfluxDB cluster.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(40),
      resourcePattern_4,
    ),
  ),
  DeploymentType: Schema.optionalKey(
    Schema.Literal("MULTI_NODE_READ_REPLICAS").annotate({
      description: "Deployment type of the InfluxDB cluster.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this DB cluster.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(200), Schema.isUnique()),
  ),
  NetworkType: Schema.optionalKey(
    Schema.Literals(["IPV4", "DUAL"]).annotate({
      description: "Network type of the InfluxDB cluster.",
    }),
  ),
  FailoverMode: Schema.optionalKey(
    Schema.Literals(["AUTOMATIC", "NO_FAILOVER"]).annotate({
      description: "Failover mode of the InfluxDB cluster.",
    }),
  ),
});

export type AWSInfluxDBClusterProps = typeof AWSInfluxDBClusterPropsSchema.Type;

export const AWSInfluxDBClusterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "timestream",
    resource: "influxdbcluster",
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
        ["DbStorageType"],
        ["AllocatedStorage"],
        ["DeploymentType"],
        ["NetworkType"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSInfluxDBClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInfluxDBClusterResourceSchema,
);

export type AWSInfluxDBClusterOutputs =
  typeof AWSInfluxDBClusterOutputsSchema.Type;

export const AWSInfluxDBClusterOutputsSchema = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "UPDATING",
      "UPDATING_INSTANCE_TYPE",
      "MAINTENANCE",
      "DELETING",
      "AVAILABLE",
      "REBOOTING",
      "REBOOT_FAILED",
      "PARTIALLY_AVAILABLE",
      "FAILED",
      "DELETED",
    ]).annotate({ description: "Status of the InfluxDB cluster." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is associated with the InfluxDB cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_5,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The service generated unique identifier for InfluxDB cluster.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "The connection endpoint for the InfluxDB cluster.",
    }),
  ),
  ReaderEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "The reader endpoint for the InfluxDB cluster.",
    }),
  ),
  InfluxAuthParametersSecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Auth parameters secret Amazon Resource name (ARN) that is associated with the InfluxDB cluster.",
    }).check(resourcePattern_6),
  ),
  EngineType: Schema.optionalKey(
    Schema.Literals([
      "INFLUXDB_V2",
      "INFLUXDB_V3_CORE",
      "INFLUXDB_V3_ENTERPRISE",
    ]).annotate({ description: "The engine type for the InfluxDB cluster." }),
  ),
});

export type AWSInfluxDBClusterRequest =
  typeof AWSInfluxDBClusterRequestSchema.Type;

export const AWSInfluxDBClusterRequestSchema = ResourceInputProperties;

/**
 * The AWSInfluxDBClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInfluxDBClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("timestream"),
  resource: Schema.tag("influxdbcluster"),
});

/**
 * The AWSInfluxDBClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInfluxDBClusterResource<
  Props = AWSInfluxDBClusterProps,
> extends ResourceDeclaration<
  typeof AWSInfluxDBClusterResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSInfluxDBClusterOutputsSchema.fields.Status),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInfluxDBClusterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSInfluxDBClusterOutputsSchema.fields.Id),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSInfluxDBClusterOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The ReaderEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReaderEndpoint() {
    return this.readOutput(
      "ReaderEndpoint",
      Schema.requiredKey(AWSInfluxDBClusterOutputsSchema.fields.ReaderEndpoint),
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
        AWSInfluxDBClusterOutputsSchema.fields.InfluxAuthParametersSecretArn,
      ),
    );
  }
  /**
   * The EngineType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EngineType() {
    return this.readOutput(
      "EngineType",
      Schema.requiredKey(AWSInfluxDBClusterOutputsSchema.fields.EngineType),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInfluxDBClusterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInfluxDBClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInfluxDBClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInfluxDBClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInfluxDBClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInfluxDBClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInfluxDBClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInfluxDBClusterResource(fields);
}

/**
 * The AWSInfluxDBCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInfluxDBCluster = Effect.fn("AWSInfluxDBCluster")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInfluxDBClusterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInfluxDBClusterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInfluxDBClusterResourceTypeSchema,
      {
        propsSchema: AWSInfluxDBClusterPropsSchema,
        requestSchema: AWSInfluxDBClusterRequestSchema,
        outputsSchema: AWSInfluxDBClusterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInfluxDBClusterResource =
      createAWSInfluxDBClusterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
