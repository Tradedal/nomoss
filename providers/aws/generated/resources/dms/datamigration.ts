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

const DataMigrationSettings = Schema.Struct({
  CloudwatchLogsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The property specifies whether to enable the CloudWatch log.",
    }),
  ),
  NumberOfJobs: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of parallel jobs that trigger parallel threads to unload the tables from the source, and then load them to the target.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ),
  ),
  SelectionRules: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property specifies the rules of selecting objects for data migration.",
    }),
  ),
}).annotate({ identifier: "DataMigrationSettings" });

const SourceDataSettings = Schema.Struct({
  CDCStartPosition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property is a point in the database engine's log that defines a time where you can begin CDC.",
    }).check(Schema.isMaxCodePoints(40)),
  ),
  CDCStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property indicates the start time for a change data capture (CDC) operation. The value is server time in UTC format.",
    }).check(Schema.isMaxCodePoints(40)),
  ),
  CDCStopTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property indicates the stop time for a change data capture (CDC) operation. The value is server time in UTC format.",
    }).check(Schema.isMaxCodePoints(40)),
  ),
  SlotName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property sets the name of a previously created logical replication slot for a change data capture (CDC) load of the source instance.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "SourceDataSettings" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DataMigrationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes a name to identify the data migration.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(300)),
  ),
  DataMigrationIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The property describes an ARN of the data migration.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(300)),
  ),
  ServiceAccessRoleArn: Schema.String.annotate({
    description:
      "The property describes Amazon Resource Name (ARN) of the service access role.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(300)),
  MigrationProjectIdentifier: Schema.String.annotate({
    description:
      "The property describes an identifier for the migration project. It is used for describing/deleting/modifying can be name/arn",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  DataMigrationType: Schema.Literals([
    "full-load",
    "cdc",
    "full-load-and-cdc",
  ]).annotate({ description: "The property describes the type of migration." }),
  DataMigrationSettings: Schema.optionalKey(DataMigrationSettings),
  SourceDataSettings: Schema.optionalKey(
    Schema.Array(SourceDataSettings)
      .annotate({
        description:
          "The property describes the settings for the data migration.",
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

export type AWSDataMigrationProps = typeof AWSDataMigrationPropsSchema.Type;

export const AWSDataMigrationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dms",
    resource: "datamigration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/DataMigrationArn"],
  });

export const AWSDataMigrationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataMigrationResourceSchema,
);

export type AWSDataMigrationOutputs = typeof AWSDataMigrationOutputsSchema.Type;

export const AWSDataMigrationOutputsSchema = Schema.Struct({
  DataMigrationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The property describes an ARN of the data migration.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(300)),
  ),
  DataMigrationCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes the create time of the data migration.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(40)),
  ),
});

export type AWSDataMigrationRequest = typeof AWSDataMigrationRequestSchema.Type;

export const AWSDataMigrationRequestSchema = ResourceInputProperties;

/**
 * The AWSDataMigrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataMigrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("datamigration"),
});

/**
 * The AWSDataMigrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataMigrationResource<
  Props = AWSDataMigrationProps,
> extends ResourceDeclaration<
  typeof AWSDataMigrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The DataMigrationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataMigrationArn() {
    return this.readOutput(
      "DataMigrationArn",
      Schema.requiredKey(AWSDataMigrationOutputsSchema.fields.DataMigrationArn),
    );
  }
  /**
   * The DataMigrationCreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataMigrationCreateTime() {
    return this.readOutput(
      "DataMigrationCreateTime",
      Schema.requiredKey(
        AWSDataMigrationOutputsSchema.fields.DataMigrationCreateTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataMigrationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataMigrationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataMigrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataMigrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataMigrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataMigrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataMigrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataMigrationResource(fields);
}

/**
 * The AWSDataMigration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataMigration = Effect.fn("AWSDataMigration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataMigrationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDataMigrationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataMigrationResourceTypeSchema,
      {
        propsSchema: AWSDataMigrationPropsSchema,
        requestSchema: AWSDataMigrationRequestSchema,
        outputsSchema: AWSDataMigrationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataMigrationResource =
      createAWSDataMigrationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
