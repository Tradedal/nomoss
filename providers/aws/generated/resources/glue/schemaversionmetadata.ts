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
  new globalThis.RegExp(
    "[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}",
    "u",
  ),
);

export type AWSSchemaVersionMetadataProps =
  typeof AWSSchemaVersionMetadataPropsSchema.Type;

export const AWSSchemaVersionMetadataResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "glue",
    resource: "schemaversionmetadata",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SchemaVersionId"], ["Key"], ["Value"]],
    },
    primaryIdentifier: [
      "/properties/SchemaVersionId",
      "/properties/Key",
      "/properties/Value",
    ],
  });

export const AWSSchemaVersionMetadataPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SchemaVersionId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("schemaversion"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VersionId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "Represents the version ID associated with the schema version.",
      }).check(resourcePattern_1),
    ]),
    Key: Schema.String.annotate({ description: "Metadata key" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
    ),
    Value: Schema.String.annotate({ description: "Metadata value" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
  }),
  AWSSchemaVersionMetadataResourceSchema,
);

export type AWSSchemaVersionMetadataOutputs =
  typeof AWSSchemaVersionMetadataOutputsSchema.Type;

export const AWSSchemaVersionMetadataOutputsSchema = Schema.Struct({
  SchemaVersionId: Schema.String.annotate({
    description:
      "Represents the version ID associated with the schema version.",
  }).check(resourcePattern_1),
  Key: Schema.String.annotate({ description: "Metadata key" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "Metadata value" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
});

export type AWSSchemaVersionMetadataRequest =
  typeof AWSSchemaVersionMetadataRequestSchema.Type;

export const AWSSchemaVersionMetadataRequestSchema = Schema.Struct({
  SchemaVersionId: Schema.String.annotate({
    description:
      "Represents the version ID associated with the schema version.",
  }).check(resourcePattern_1),
  Key: Schema.String.annotate({ description: "Metadata key" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "Metadata value" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
});

/**
 * The AWSSchemaVersionMetadataResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSchemaVersionMetadataResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("schemaversionmetadata"),
});

/**
 * The AWSSchemaVersionMetadataResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSchemaVersionMetadataResource<
  Props = AWSSchemaVersionMetadataProps,
> extends ResourceDeclaration<
  typeof AWSSchemaVersionMetadataResourceTypeSchema.Type,
  Props
> {
  /**
   * The SchemaVersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SchemaVersionId() {
    return this.readOutput(
      "SchemaVersionId",
      AWSSchemaVersionMetadataOutputsSchema.fields.SchemaVersionId,
    );
  }
  /**
   * The Key getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Key() {
    return this.readOutput(
      "Key",
      AWSSchemaVersionMetadataOutputsSchema.fields.Key,
    );
  }
  /**
   * The Value getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Value() {
    return this.readOutput(
      "Value",
      AWSSchemaVersionMetadataOutputsSchema.fields.Value,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSchemaVersionMetadataOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSchemaVersionMetadataOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSchemaVersionMetadataDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSchemaVersionMetadataDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSchemaVersionMetadataResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSchemaVersionMetadataResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSchemaVersionMetadataResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSchemaVersionMetadataResource(fields);
}

/**
 * The AWSSchemaVersionMetadata function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSchemaVersionMetadata = Effect.fn("AWSSchemaVersionMetadata")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSchemaVersionMetadataProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSchemaVersionMetadataPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSchemaVersionMetadataResourceTypeSchema,
      {
        propsSchema: AWSSchemaVersionMetadataPropsSchema,
        requestSchema: AWSSchemaVersionMetadataRequestSchema,
        outputsSchema: AWSSchemaVersionMetadataOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSchemaVersionMetadataResource =
      createAWSSchemaVersionMetadataDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
