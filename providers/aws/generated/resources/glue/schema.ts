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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("arn:aws(-(cn|us-gov|iso(-[bef])?))?:glue:.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}",
    "u",
  ),
);

const Registry = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the registry in which the schema will be created.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Arn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("registry"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "Amazon Resource Name for the Registry.",
      }).check(resourcePattern_1),
    ]),
  ),
}).annotate({
  description: "Identifier for the registry which the schema is part of.",
  identifier: "Registry",
});

const ResourceInputAlternatives = Schema.Literals([
  "AVRO",
  "JSON",
  "PROTOBUF",
]).annotate({
  description:
    "Data format name to use for the schema. Accepted values: 'AVRO', 'JSON', 'PROTOBUF'",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "NONE",
  "DISABLED",
  "BACKWARD",
  "BACKWARD_ALL",
  "FORWARD",
  "FORWARD_ALL",
  "FULL",
  "FULL_ALL",
]).annotate({ description: "Compatibility setting for the schema." });

const SchemaVersion = Schema.Struct({
  IsLatest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates if the latest version needs to be updated.",
    }),
  ),
  VersionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Indicates the version number in the schema to update.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
}).annotate({
  description:
    "Specify checkpoint version for update. This is only required to update the Compatibility.",
  identifier: "SchemaVersion",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A key to identify the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "Corresponding tag value for the key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "List of tags to tag the schema" })
  .check(Schema.isMinLength(0), Schema.isMaxLength(10));

const Registry_1 = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the registry in which the schema will be created.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name for the Registry.",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description: "Identifier for the registry which the schema is part of.",
  identifier: "Registry_1",
});

export type AWSSchemaProps = typeof AWSSchemaPropsSchema.Type;

export const AWSSchemaResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "schema",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Registry"], ["Name"], ["DataFormat"], ["SchemaDefinition"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSSchemaPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Registry: Schema.optionalKey(Registry),
    Name: Schema.String.annotate({ description: "Name of the schema." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A description of the schema. If description is not provided, there will not be any default value for this.",
      }).check(Schema.isMaxCodePoints(1000)),
    ),
    DataFormat: ResourceInputAlternatives,
    Compatibility: ResourceInputAlternatives_1,
    SchemaDefinition: Schema.optionalKey(
      Schema.String.annotate({
        description: "Definition for the initial schema version in plain-text.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(170000)),
    ),
    CheckpointVersion: Schema.optionalKey(SchemaVersion),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSchemaResourceSchema,
);

export type AWSSchemaOutputs = typeof AWSSchemaOutputsSchema.Type;

export const AWSSchemaOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name for the Schema.",
    }).check(resourcePattern_1),
  ),
  InitialSchemaVersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Represents the version ID associated with the initial schema version.",
    }).check(resourcePattern_2),
  ),
});

export type AWSSchemaRequest = typeof AWSSchemaRequestSchema.Type;

export const AWSSchemaRequestSchema = Schema.Struct({
  Registry: Schema.optionalKey(Registry_1),
  Name: Schema.String.annotate({ description: "Name of the schema." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description of the schema. If description is not provided, there will not be any default value for this.",
    }).check(Schema.isMaxCodePoints(1000)),
  ),
  DataFormat: ResourceInputAlternatives,
  Compatibility: ResourceInputAlternatives_1,
  SchemaDefinition: Schema.optionalKey(
    Schema.String.annotate({
      description: "Definition for the initial schema version in plain-text.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(170000)),
  ),
  CheckpointVersion: Schema.optionalKey(SchemaVersion),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSSchemaResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSchemaResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("schema"),
});

/**
 * The AWSSchemaResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSchemaResource<
  Props = AWSSchemaProps,
> extends ResourceDeclaration<typeof AWSSchemaResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSchemaOutputsSchema.fields.Arn),
    );
  }
  /**
   * The InitialSchemaVersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InitialSchemaVersionId() {
    return this.readOutput(
      "InitialSchemaVersionId",
      Schema.requiredKey(AWSSchemaOutputsSchema.fields.InitialSchemaVersionId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSchemaOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSchemaOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSchemaDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSchemaDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSSchemaResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSchemaResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSchemaResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSchemaResource(fields);
}

/**
 * The AWSSchema function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSchema = Effect.fn("AWSSchema")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSchemaProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSchemaPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSchemaResourceTypeSchema,
    {
      propsSchema: AWSSchemaPropsSchema,
      requestSchema: AWSSchemaRequestSchema,
      outputsSchema: AWSSchemaOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSchemaResource = createAWSSchemaDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
