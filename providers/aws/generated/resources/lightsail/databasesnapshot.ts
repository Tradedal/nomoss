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
  new globalThis.RegExp("^\\w[\\w\\-]*\\w$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(".*\\S.*", "u"),
);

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
    description: "The name of the database on which to base your new snapshot.",
  }).check(resourcePattern_1),
  RelationalDatabaseSnapshotName: Schema.String.annotate({
    description: "The name for your new database snapshot.",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSDatabaseSnapshotProps =
  typeof AWSDatabaseSnapshotPropsSchema.Type;

export const AWSDatabaseSnapshotResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lightsail",
    resource: "databasesnapshot",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["RelationalDatabaseSnapshotName"],
        ["RelationalDatabaseName"],
      ],
    },
    primaryIdentifier: ["/properties/RelationalDatabaseSnapshotName"],
  });

export const AWSDatabaseSnapshotPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDatabaseSnapshotResourceSchema,
);

export type AWSDatabaseSnapshotOutputs =
  typeof AWSDatabaseSnapshotOutputsSchema.Type;

export const AWSDatabaseSnapshotOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the database snapshot.",
    }).check(resourcePattern_2),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the database snapshot was created.",
      format: "date-time",
    }),
  ),
  Engine: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The software of the database snapshot (for example, MySQL).",
    }).check(resourcePattern_2),
  ),
  EngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The database engine version for the database snapshot (for example, 5.7.23).",
    }).check(resourcePattern_2),
  ),
  FromRelationalDatabaseArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the database from which the database snapshot was created.",
    }).check(resourcePattern_2),
  ),
  FromRelationalDatabaseBlueprintId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The blueprint ID of the database from which the database snapshot was created. A blueprint describes the major engine version of a database.",
    }),
  ),
  FromRelationalDatabaseBundleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The bundle ID of the database from which the database snapshot was created.",
    }),
  ),
  FromRelationalDatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the source database from which the database snapshot was created.",
    }).check(resourcePattern_2),
  ),
  Location: Schema.optionalKey(
    Schema.Struct({
      AvailabilityZone: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The Availability Zone where the database snapshot was created.",
        }),
      ),
      RegionName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The AWS Region where the database snapshot was created.",
        }),
      ),
    }).annotate({
      description:
        "The Region name and Availability Zone where the database snapshot is located.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the database snapshot.",
    }).check(resourcePattern_1),
  ),
  ResourceType: Schema.optionalKey(
    Schema.Literal("RelationalDatabaseSnapshot").annotate({
      description: "The Lightsail resource type.",
    }),
  ),
  SizeInGb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The size of the disk in GB (for example, 32) for the database snapshot.",
    }).check(Schema.isInt()),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the database snapshot.",
    }).check(resourcePattern_2),
  ),
  SupportCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The support code for the database snapshot. Include this code in your email to support when you have questions about a database snapshot in Lightsail. This code enables our support team to look up your Lightsail information more easily.",
    }),
  ),
  RelationalDatabaseSnapshotName: Schema.String.annotate({
    description: "The name for your new database snapshot.",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
});

export type AWSDatabaseSnapshotRequest =
  typeof AWSDatabaseSnapshotRequestSchema.Type;

export const AWSDatabaseSnapshotRequestSchema = ResourceInputProperties;

/**
 * The AWSDatabaseSnapshotResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatabaseSnapshotResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("databasesnapshot"),
});

/**
 * The AWSDatabaseSnapshotResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatabaseSnapshotResource<
  Props = AWSDatabaseSnapshotProps,
> extends ResourceDeclaration<
  typeof AWSDatabaseSnapshotResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Engine getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Engine() {
    return this.readOutput(
      "Engine",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.Engine),
    );
  }
  /**
   * The EngineVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EngineVersion() {
    return this.readOutput(
      "EngineVersion",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.EngineVersion),
    );
  }
  /**
   * The FromRelationalDatabaseArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FromRelationalDatabaseArn() {
    return this.readOutput(
      "FromRelationalDatabaseArn",
      Schema.requiredKey(
        AWSDatabaseSnapshotOutputsSchema.fields.FromRelationalDatabaseArn,
      ),
    );
  }
  /**
   * The FromRelationalDatabaseBlueprintId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FromRelationalDatabaseBlueprintId() {
    return this.readOutput(
      "FromRelationalDatabaseBlueprintId",
      Schema.requiredKey(
        AWSDatabaseSnapshotOutputsSchema.fields
          .FromRelationalDatabaseBlueprintId,
      ),
    );
  }
  /**
   * The FromRelationalDatabaseBundleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FromRelationalDatabaseBundleId() {
    return this.readOutput(
      "FromRelationalDatabaseBundleId",
      Schema.requiredKey(
        AWSDatabaseSnapshotOutputsSchema.fields.FromRelationalDatabaseBundleId,
      ),
    );
  }
  /**
   * The FromRelationalDatabaseName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FromRelationalDatabaseName() {
    return this.readOutput(
      "FromRelationalDatabaseName",
      Schema.requiredKey(
        AWSDatabaseSnapshotOutputsSchema.fields.FromRelationalDatabaseName,
      ),
    );
  }
  /**
   * The Location getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Location() {
    return this.readOutput(
      "Location",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.Location),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.Name),
    );
  }
  /**
   * The ResourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceType() {
    return this.readOutput(
      "ResourceType",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.ResourceType),
    );
  }
  /**
   * The SizeInGb getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SizeInGb() {
    return this.readOutput(
      "SizeInGb",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.SizeInGb),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.State),
    );
  }
  /**
   * The SupportCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SupportCode() {
    return this.readOutput(
      "SupportCode",
      Schema.requiredKey(AWSDatabaseSnapshotOutputsSchema.fields.SupportCode),
    );
  }
  /**
   * The RelationalDatabaseSnapshotName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RelationalDatabaseSnapshotName() {
    return this.readOutput(
      "RelationalDatabaseSnapshotName",
      AWSDatabaseSnapshotOutputsSchema.fields.RelationalDatabaseSnapshotName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatabaseSnapshotOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDatabaseSnapshotOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatabaseSnapshotDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatabaseSnapshotDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatabaseSnapshotResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatabaseSnapshotResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatabaseSnapshotResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatabaseSnapshotResource(fields);
}

/**
 * The AWSDatabaseSnapshot function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDatabaseSnapshot = Effect.fn("AWSDatabaseSnapshot")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDatabaseSnapshotProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDatabaseSnapshotPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDatabaseSnapshotResourceTypeSchema,
      {
        propsSchema: AWSDatabaseSnapshotPropsSchema,
        requestSchema: AWSDatabaseSnapshotRequestSchema,
        outputsSchema: AWSDatabaseSnapshotOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDatabaseSnapshotResource =
      createAWSDatabaseSnapshotDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
