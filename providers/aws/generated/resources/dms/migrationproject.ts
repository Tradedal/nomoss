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

const DataProviderDescriptor = Schema.Struct({
  DataProviderIdentifier: Schema.optionalKey(Schema.String),
  DataProviderName: Schema.optionalKey(Schema.String),
  DataProviderArn: Schema.optionalKey(Schema.String),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "It is an object that describes Source and Target DataProviders and credentials for connecting to databases that are used in MigrationProject",
  identifier: "DataProviderDescriptor",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, , and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, , and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  MigrationProjectName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes a name to identify the migration project.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  MigrationProjectIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes an identifier for the migration project. It is used for describing/deleting/modifying can be name/arn",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  MigrationProjectCreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes a creating time of the migration project.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(40)),
  ),
  InstanceProfileIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes an instance profile identifier for the migration project. For create",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  InstanceProfileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes an instance profile name for the migration project. For read",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  InstanceProfileArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes an instance profile arn for the migration project. For read",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  TransformationRules: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes transformation rules for the migration project.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The optional description of the migration project.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  SchemaConversionApplicationAttributes: Schema.optionalKey(
    Schema.Struct({
      S3BucketPath: Schema.optionalKey(Schema.String),
      S3BucketRoleArn: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        "The property describes schema conversion application attributes for the migration project.",
    }),
  ),
  SourceDataProviderDescriptors: Schema.optionalKey(
    Schema.Array(DataProviderDescriptor)
      .annotate({
        description:
          "The property describes source data provider descriptors for the migration project.",
      })
      .check(Schema.isUnique()),
  ),
  TargetDataProviderDescriptors: Schema.optionalKey(
    Schema.Array(DataProviderDescriptor)
      .annotate({
        description:
          "The property describes target data provider descriptors for the migration project.",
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

export type AWSMigrationProjectProps =
  typeof AWSMigrationProjectPropsSchema.Type;

export const AWSMigrationProjectResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dms",
    resource: "migrationproject",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/MigrationProjectArn"],
  });

export const AWSMigrationProjectPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMigrationProjectResourceSchema,
);

export type AWSMigrationProjectOutputs =
  typeof AWSMigrationProjectOutputsSchema.Type;

export const AWSMigrationProjectOutputsSchema = Schema.Struct({
  MigrationProjectArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The property describes an ARN of the migration project.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
});

export type AWSMigrationProjectRequest =
  typeof AWSMigrationProjectRequestSchema.Type;

export const AWSMigrationProjectRequestSchema = ResourceInputProperties;

/**
 * The AWSMigrationProjectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMigrationProjectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("migrationproject"),
});

/**
 * The AWSMigrationProjectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMigrationProjectResource<
  Props = AWSMigrationProjectProps,
> extends ResourceDeclaration<
  typeof AWSMigrationProjectResourceTypeSchema.Type,
  Props
> {
  /**
   * The MigrationProjectArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MigrationProjectArn() {
    return this.readOutput(
      "MigrationProjectArn",
      Schema.requiredKey(
        AWSMigrationProjectOutputsSchema.fields.MigrationProjectArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMigrationProjectOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMigrationProjectOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMigrationProjectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMigrationProjectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMigrationProjectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMigrationProjectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMigrationProjectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMigrationProjectResource(fields);
}

/**
 * The AWSMigrationProject function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMigrationProject = Effect.fn("AWSMigrationProject")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMigrationProjectProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMigrationProjectPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMigrationProjectResourceTypeSchema,
      {
        propsSchema: AWSMigrationProjectPropsSchema,
        requestSchema: AWSMigrationProjectRequestSchema,
        outputsSchema: AWSMigrationProjectOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMigrationProjectResource =
      createAWSMigrationProjectDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
