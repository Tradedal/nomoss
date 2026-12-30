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

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-]{1,64}$", "u"),
);

const SearchFilter = Schema.Struct({
  FilterString: Schema.String.check(Schema.isMaxCodePoints(2048)),
}).annotate({ identifier: "SearchFilter" });

const IncludedProperty = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1011),
  ),
}).annotate({ identifier: "IncludedProperty" });

const ResourceInputItems = Schema.Array(IncludedProperty);

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "TagMap" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({ identifier: "TagMap_1" });

export type AWSViewProps = typeof AWSViewPropsSchema.Type;

export const AWSViewResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "resourceexplorer2",
  resource: "view",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Scope"], ["ViewName"]],
  },
  primaryIdentifier: ["/properties/ViewArn"],
});

export const AWSViewPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Filters: Schema.optionalKey(SearchFilter),
    IncludedProperties: Schema.optionalKey(ResourceInputItems),
    Scope: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(TagMap),
    ViewName: Schema.String.check(resourcePattern_2),
  }),
  AWSViewResourceSchema,
);

export type AWSViewOutputs = typeof AWSViewOutputsSchema.Type;

export const AWSViewOutputsSchema = Schema.Struct({
  ViewArn: Schema.optionalKey(Schema.String),
});

export type AWSViewRequest = typeof AWSViewRequestSchema.Type;

export const AWSViewRequestSchema = Schema.Struct({
  Filters: Schema.optionalKey(SearchFilter),
  IncludedProperties: Schema.optionalKey(ResourceInputItems),
  Scope: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(TagMap_1),
  ViewName: Schema.String.check(resourcePattern_2),
});

/**
 * The AWSViewResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSViewResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resourceexplorer2"),
  resource: Schema.tag("view"),
});

/**
 * The AWSViewResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSViewResource<Props = AWSViewProps> extends ResourceDeclaration<
  typeof AWSViewResourceTypeSchema.Type,
  Props
> {
  /**
   * The ViewArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ViewArn() {
    return this.readOutput(
      "ViewArn",
      Schema.requiredKey(AWSViewOutputsSchema.fields.ViewArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSViewOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSViewOutputsSchema.fields, name);
  }
}

/**
 * The createAWSViewDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSViewDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSViewResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSViewResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSViewResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSViewResource(fields);
}

/**
 * The AWSView function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSView = Effect.fn("AWSView")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSViewProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSViewPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSViewResourceTypeSchema, {
    propsSchema: AWSViewPropsSchema,
    requestSchema: AWSViewRequestSchema,
    outputsSchema: AWSViewOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSViewResource = createAWSViewDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
