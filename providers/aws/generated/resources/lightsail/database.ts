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
  new globalThis.RegExp("\\w[\\w\\-]*\\w", "u"),
);

const RelationalDatabaseParameter = Schema.Struct({
  AllowedValues: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the valid range of values for the parameter.",
    }),
  ),
  ApplyMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates when parameter updates are applied. Can be immediate or pending-reboot.",
    }),
  ),
  ApplyType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the engine-specific parameter type.",
    }),
  ),
  DataType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the valid data type for the parameter.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Provides a description of the parameter.",
    }),
  ),
  IsModifiable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value indicating whether the parameter can be modified.",
    }),
  ),
  ParameterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the name of the parameter.",
    }),
  ),
  ParameterValue: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the value of the parameter.",
    }),
  ),
}).annotate({
  description: "Describes the parameters of the database.",
  identifier: "RelationalDatabaseParameter",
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
  RelationalDatabaseName: Schema.String.annotate({
    description: "The name to use for your new Lightsail database resource.",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone in which to create your new database. Use the us-east-2a case-sensitive format.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  RelationalDatabaseBlueprintId: Schema.String.annotate({
    description:
      "The blueprint ID for your new database. A blueprint describes the major engine version of a database.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  RelationalDatabaseBundleId: Schema.String.annotate({
    description:
      "The bundle ID for your new database. A bundle describes the performance specifications for your database.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  MasterDatabaseName: Schema.String.annotate({
    description:
      "The name of the database to create when the Lightsail database resource is created. For MySQL, if this parameter isn't specified, no database is created in the database resource. For PostgreSQL, if this parameter isn't specified, a database named postgres is created in the database resource.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  MasterUsername: Schema.String.annotate({
    description: "The name for the master user.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  MasterUserPassword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The password for the master user. The password can include any printable ASCII character except "/", """, or "@". It cannot contain spaces.',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  ),
  PreferredBackupWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The daily time range during which automated backups are created for your new database if automated backups are enabled.",
    }),
  ),
  PreferredMaintenanceWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The weekly time range during which system maintenance can occur on your new database.",
    }),
  ),
  PubliclyAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies the accessibility options for your new database. A value of true specifies a database that is available to resources outside of your Lightsail account. A value of false specifies a database that is available only to your Lightsail resources in the same region as your database.",
    }),
  ),
  CaCertificateIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the certificate that needs to be associated with the database.",
    }),
  ),
  BackupRetention: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true, enables automated backup retention for your database. Updates are applied during the next maintenance window because this can result in an outage.",
    }),
  ),
  RotateMasterUserPassword: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true, the master user password is changed to a new strong password generated by Lightsail. Use the get relational database master user password operation to get the new password.",
    }),
  ),
  RelationalDatabaseParameters: Schema.optionalKey(
    Schema.Array(RelationalDatabaseParameter)
      .annotate({
        description:
          "Update one or more parameters of the relational database.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSDatabaseProps = typeof AWSDatabasePropsSchema.Type;

export const AWSDatabaseResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lightsail",
  resource: "database",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["RelationalDatabaseName"],
      ["AvailabilityZone"],
      ["RelationalDatabaseBlueprintId"],
      ["RelationalDatabaseBundleId"],
      ["MasterDatabaseName"],
      ["MasterUsername"],
    ],
  },
  primaryIdentifier: ["/properties/RelationalDatabaseName"],
});

export const AWSDatabasePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDatabaseResourceSchema,
);

export type AWSDatabaseOutputs = typeof AWSDatabaseOutputsSchema.Type;

export const AWSDatabaseOutputsSchema = Schema.Struct({
  DatabaseArn: Schema.optionalKey(Schema.String),
  RelationalDatabaseName: Schema.String.annotate({
    description: "The name to use for your new Lightsail database resource.",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
});

export type AWSDatabaseRequest = typeof AWSDatabaseRequestSchema.Type;

export const AWSDatabaseRequestSchema = ResourceInputProperties;

/**
 * The AWSDatabaseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatabaseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("database"),
});

/**
 * The AWSDatabaseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatabaseResource<
  Props = AWSDatabaseProps,
> extends ResourceDeclaration<
  typeof AWSDatabaseResourceTypeSchema.Type,
  Props
> {
  /**
   * The DatabaseArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatabaseArn() {
    return this.readOutput(
      "DatabaseArn",
      Schema.requiredKey(AWSDatabaseOutputsSchema.fields.DatabaseArn),
    );
  }
  /**
   * The RelationalDatabaseName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RelationalDatabaseName() {
    return this.readOutput(
      "RelationalDatabaseName",
      AWSDatabaseOutputsSchema.fields.RelationalDatabaseName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatabaseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDatabaseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatabaseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatabaseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatabaseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatabaseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatabaseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatabaseResource(fields);
}

/**
 * The AWSDatabase function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDatabase = Effect.fn("AWSDatabase")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatabaseProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatabasePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatabaseResourceTypeSchema,
    {
      propsSchema: AWSDatabasePropsSchema,
      requestSchema: AWSDatabaseRequestSchema,
      outputsSchema: AWSDatabaseOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatabaseResource = createAWSDatabaseDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
