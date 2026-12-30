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
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-_]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("arn:([a-z\\d-]+):personalize:.*:.*:.+", "u"),
);

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name for the schema." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  Schema: Schema.String.annotate({
    description: "A schema in Avro JSON format.",
  }).check(Schema.isMaxCodePoints(10000)),
  Domain: Schema.optionalKey(
    Schema.Literals(["ECOMMERCE", "VIDEO_ON_DEMAND"]).annotate({
      description: "The domain of a Domain dataset group.",
    }),
  ),
});

export type AWSSchemaProps = typeof AWSSchemaPropsSchema.Type;

export const AWSSchemaResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "personalize",
  resource: "schema",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Schema"], ["Domain"]],
  },
  primaryIdentifier: ["/properties/SchemaArn"],
});

export const AWSSchemaPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSchemaResourceSchema,
);

export type AWSSchemaOutputs = typeof AWSSchemaOutputsSchema.Type;

export const AWSSchemaOutputsSchema = Schema.Struct({
  SchemaArn: Schema.optionalKey(
    Schema.String.annotate({ description: "Arn for the schema." }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
});

export type AWSSchemaRequest = typeof AWSSchemaRequestSchema.Type;

export const AWSSchemaRequestSchema = ResourceInputProperties;

/**
 * The AWSSchemaResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSchemaResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("personalize"),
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
