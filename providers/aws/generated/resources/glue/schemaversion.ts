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
  new globalThis.RegExp("arn:(aws|aws-us-gov|aws-cn):glue:.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}",
    "u",
  ),
);

const Schema1 = Schema.Struct({
  SchemaArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("schema"),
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
        description:
          "Amazon Resource Name for the Schema. This attribute can be used to uniquely represent the Schema.",
      }).check(resourcePattern_1),
    ]),
  ),
  SchemaName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the schema. This parameter requires RegistryName to be provided.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  RegistryName: Schema.optionalKey(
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
                source: ["RegistryName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "Name of the registry to identify where the Schema is located.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ]),
  ),
}).annotate({
  description:
    "Identifier for the schema where the schema version will be created.",
  identifier: "Schema",
});

const Schema_1 = Schema.Struct({
  SchemaArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Amazon Resource Name for the Schema. This attribute can be used to uniquely represent the Schema.",
    }).check(resourcePattern_1),
  ),
  SchemaName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the schema. This parameter requires RegistryName to be provided.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  RegistryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the registry to identify where the Schema is located.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description:
    "Identifier for the schema where the schema version will be created.",
  identifier: "Schema_1",
});

export type AWSSchemaVersionProps = typeof AWSSchemaVersionPropsSchema.Type;

export const AWSSchemaVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "glue",
    resource: "schemaversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Schema"], ["SchemaDefinition"]],
    },
    primaryIdentifier: ["/properties/VersionId"],
  });

export const AWSSchemaVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Schema: Schema1,
    SchemaDefinition: Schema.String.annotate({
      description: "Complete definition of the schema in plain-text.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(170000)),
  }),
  AWSSchemaVersionResourceSchema,
);

export type AWSSchemaVersionOutputs = typeof AWSSchemaVersionOutputsSchema.Type;

export const AWSSchemaVersionOutputsSchema = Schema.Struct({
  VersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Represents the version ID associated with the schema version.",
    }).check(resourcePattern_2),
  ),
});

export type AWSSchemaVersionRequest = typeof AWSSchemaVersionRequestSchema.Type;

export const AWSSchemaVersionRequestSchema = Schema.Struct({
  Schema: Schema_1,
  SchemaDefinition: Schema.String.annotate({
    description: "Complete definition of the schema in plain-text.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(170000)),
});

/**
 * The AWSSchemaVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSchemaVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("schemaversion"),
});

/**
 * The AWSSchemaVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSchemaVersionResource<
  Props = AWSSchemaVersionProps,
> extends ResourceDeclaration<
  typeof AWSSchemaVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The VersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionId() {
    return this.readOutput(
      "VersionId",
      Schema.requiredKey(AWSSchemaVersionOutputsSchema.fields.VersionId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSchemaVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSchemaVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSchemaVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSchemaVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSchemaVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSchemaVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSchemaVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSchemaVersionResource(fields);
}

/**
 * The AWSSchemaVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSchemaVersion = Effect.fn("AWSSchemaVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSchemaVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSchemaVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSchemaVersionResourceTypeSchema,
      {
        propsSchema: AWSSchemaVersionPropsSchema,
        requestSchema: AWSSchemaVersionRequestSchema,
        outputsSchema: AWSSchemaVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSchemaVersionResource =
      createAWSSchemaVersionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
