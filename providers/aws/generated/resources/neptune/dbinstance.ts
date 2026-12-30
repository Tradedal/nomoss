// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AllowMajorVersionUpgrade: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates that major version upgrades are allowed. Changing this parameter doesn't result in an outage and the change is asynchronously applied as soon as possible. This parameter must be set to true when specifying a value for the EngineVersion parameter that is a different major version than the DB instance's current version.",
    }),
  ),
  AutoMinorVersionUpgrade: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates that minor version patches are applied automatically.\n\nWhen updating this property, some interruptions may occur.",
    }),
  ),
  PubliclyAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates that public accessibility is enabled. This should be enabled in combination with IAM Auth enabled on the DBCluster",
    }),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the name of the Availability Zone the DB instance is located in.",
    }),
  ),
  DBClusterIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the DB instance is a member of a DB cluster, contains the name of the DB cluster that the DB instance is a member of.",
    }),
  ),
  DBInstanceClass: Schema.String.annotate({
    description:
      "Contains the name of the compute and memory capacity class of the DB instance.\n\nIf you update this property, some interruptions may occur.",
  }),
  DBInstanceIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Contains a user-supplied database identifier. This identifier is the unique key that identifies a DB instance.",
    }),
  ),
  DBParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an existing DB parameter group or a reference to an AWS::Neptune::DBParameterGroup resource created in the template. If any of the data members of the referenced parameter group are changed during an update, the DB instance might need to be restarted, which causes some interruption. If the parameter group contains static parameters, whether they were changed or not, an update triggers a reboot.",
    }),
  ),
  DBSnapshotIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This parameter is not supported.\n\n`AWS::Neptune::DBInstance` does not support restoring from snapshots.\n\n`AWS::Neptune::DBCluster` does support restoring from snapshots.\n\n",
    }),
  ),
  DBSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A DB subnet group to associate with the DB instance. If you update this value, the new subnet group must be a subnet group in a new virtual private cloud (VPC).",
    }),
  ),
  PreferredMaintenanceWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this DB instance.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSDBInstanceProps = typeof AWSDBInstancePropsSchema.Type;

export const AWSDBInstanceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "neptune",
  resource: "dbinstance",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AvailabilityZone"],
      ["DBClusterIdentifier"],
      ["DBInstanceIdentifier"],
      ["DBSnapshotIdentifier"],
      ["DBSubnetGroupName"],
    ],
  },
  primaryIdentifier: ["/properties/DBInstanceIdentifier"],
});

export const AWSDBInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDBInstanceResourceSchema,
);

export type AWSDBInstanceOutputs = typeof AWSDBInstanceOutputsSchema.Type;

export const AWSDBInstanceOutputsSchema = Schema.Struct({
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The connection endpoint for the database. For example: `mystack-mydb-1apw1j4phylrk.cg034hpkmmjt.us-east-2.rds.amazonaws.com`.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The port number on which the database accepts connections. For example: `8182`.",
    }),
  ),
  DBInstanceIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Contains a user-supplied database identifier. This identifier is the unique key that identifies a DB instance.",
    }),
  ),
});

export type AWSDBInstanceRequest = typeof AWSDBInstanceRequestSchema.Type;

export const AWSDBInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSDBInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("neptune"),
  resource: Schema.tag("dbinstance"),
});

/**
 * The AWSDBInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBInstanceResource<
  Props = AWSDBInstanceProps,
> extends ResourceDeclaration<
  typeof AWSDBInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSDBInstanceOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The Port getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Port() {
    return this.readOutput(
      "Port",
      Schema.requiredKey(AWSDBInstanceOutputsSchema.fields.Port),
    );
  }
  /**
   * The DBInstanceIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBInstanceIdentifier() {
    return this.readOutput(
      "DBInstanceIdentifier",
      Schema.requiredKey(
        AWSDBInstanceOutputsSchema.fields.DBInstanceIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBInstanceResource(fields);
}

/**
 * The AWSDBInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBInstance = Effect.fn("AWSDBInstance")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDBInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDBInstancePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDBInstanceResourceTypeSchema,
    {
      propsSchema: AWSDBInstancePropsSchema,
      requestSchema: AWSDBInstanceRequestSchema,
      outputsSchema: AWSDBInstanceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDBInstanceResource = createAWSDBInstanceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
