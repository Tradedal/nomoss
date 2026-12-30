// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const TagsEntry = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "TagsEntry" });

const ResourceInputItems = Schema.Array(TagsEntry).annotate({
  description: "Tags associated with the resource.",
});

export type AWSSchemaProps = typeof AWSSchemaPropsSchema.Type;

export const AWSSchemaResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eventschemas",
  resource: "schema",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["SchemaName"], ["RegistryName"]],
  },
  primaryIdentifier: ["/properties/SchemaArn"],
});

export const AWSSchemaPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Type: Schema.String.annotate({
      description:
        "The type of schema. Valid types include OpenApi3 and JSONSchemaDraft4.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description of the schema." }),
    ),
    Content: Schema.String.annotate({
      description: "The source of the schema definition.",
    }),
    RegistryName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("eventschemas"),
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
        description: "The name of the schema registry.",
      }),
    ]),
    SchemaName: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the schema." }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSchemaResourceSchema,
);

export type AWSSchemaOutputs = typeof AWSSchemaOutputsSchema.Type;

export const AWSSchemaOutputsSchema = Schema.Struct({
  SchemaArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the schema." }),
  ),
  LastModified: Schema.optionalKey(
    Schema.String.annotate({
      description: "The last modified time of the schema.",
    }),
  ),
  VersionCreatedDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date the schema version was created.",
    }),
  ),
  SchemaVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version number of the schema.",
    }),
  ),
});

export type AWSSchemaRequest = typeof AWSSchemaRequestSchema.Type;

export const AWSSchemaRequestSchema = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The type of schema. Valid types include OpenApi3 and JSONSchemaDraft4.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the schema." }),
  ),
  Content: Schema.String.annotate({
    description: "The source of the schema definition.",
  }),
  RegistryName: Schema.String.annotate({
    description: "The name of the schema registry.",
  }),
  SchemaName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the schema." }),
  ),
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
  service: Schema.tag("eventschemas"),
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
   * The SchemaArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SchemaArn() {
    return this.readOutput(
      "SchemaArn",
      Schema.requiredKey(AWSSchemaOutputsSchema.fields.SchemaArn),
    );
  }
  /**
   * The LastModified getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModified() {
    return this.readOutput(
      "LastModified",
      Schema.requiredKey(AWSSchemaOutputsSchema.fields.LastModified),
    );
  }
  /**
   * The VersionCreatedDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionCreatedDate() {
    return this.readOutput(
      "VersionCreatedDate",
      Schema.requiredKey(AWSSchemaOutputsSchema.fields.VersionCreatedDate),
    );
  }
  /**
   * The SchemaVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SchemaVersion() {
    return this.readOutput(
      "SchemaVersion",
      Schema.requiredKey(AWSSchemaOutputsSchema.fields.SchemaVersion),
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
