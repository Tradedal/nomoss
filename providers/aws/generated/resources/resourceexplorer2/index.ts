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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "TagMap" });

const IndexType = Schema.Literals(["LOCAL", "AGGREGATOR"]).annotate({
  identifier: "IndexType",
});

const IndexState = Schema.Literals([
  "ACTIVE",
  "CREATING",
  "DELETING",
  "DELETED",
  "UPDATING",
]).annotate({ identifier: "IndexState" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({ identifier: "TagMap_1" });

export type AWSIndexProps = typeof AWSIndexPropsSchema.Type;

export const AWSIndexResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "resourceexplorer2",
  resource: "index",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSIndexPropsSchema = annotateResourceSchema(
  Schema.Struct({ Tags: Schema.optionalKey(TagMap), Type: IndexType }),
  AWSIndexResourceSchema,
);

export type AWSIndexOutputs = typeof AWSIndexOutputsSchema.Type;

export const AWSIndexOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  IndexState: Schema.optionalKey(IndexState),
});

export type AWSIndexRequest = typeof AWSIndexRequestSchema.Type;

export const AWSIndexRequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(TagMap_1),
  Type: IndexType,
});

/**
 * The AWSIndexResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIndexResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resourceexplorer2"),
  resource: Schema.tag("index"),
});

/**
 * The AWSIndexResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIndexResource<
  Props = AWSIndexProps,
> extends ResourceDeclaration<typeof AWSIndexResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.Arn),
    );
  }
  /**
   * The IndexState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexState() {
    return this.readOutput(
      "IndexState",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.IndexState),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIndexOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSIndexOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIndexDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIndexDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSIndexResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIndexResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIndexResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIndexResource(fields);
}

/**
 * The AWSIndex function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIndex = Effect.fn("AWSIndex")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIndexProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIndexPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSIndexResourceTypeSchema, {
    propsSchema: AWSIndexPropsSchema,
    requestSchema: AWSIndexRequestSchema,
    outputsSchema: AWSIndexOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSIndexResource = createAWSIndexDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
