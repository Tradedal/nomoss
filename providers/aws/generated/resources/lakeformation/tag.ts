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
  new globalThis.RegExp("^([{a-zA-Z}{\\s}{0-9}_.:\\/=+\\-@%]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([{a-zA-Z}{\\s}{0-9}_.:\\*\\/=+\\-@%]*)$", "u"),
);

const CatalogIdString = Schema.String.check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12).annotate({
    expected: "a string with at most 12 code points",
    identifier: "CatalogIdString",
  }),
);

const LFTagKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^([{a-zA-Z}{\\s}{0-9}_.:\\/=+\\-@%]*)$",
    identifier: "LFTagKey",
  }),
);

const LFTagValue = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^([{a-zA-Z}{\\s}{0-9}_.:\\*\\/=+\\-@%]*)$",
    identifier: "LFTagValue",
  }),
);

const TagValueList = Schema.Array(LFTagValue).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(1000).annotate({
    expected: "a value with a length of at most 1000",
    identifier: "TagValueList",
  }),
);

const ResourceInputProperties = Schema.Struct({
  CatalogId: Schema.optionalKey(CatalogIdString),
  TagKey: LFTagKey,
  TagValues: TagValueList,
});

export type AWSTagProps = typeof AWSTagPropsSchema.Type;

export const AWSTagResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lakeformation",
  resource: "tag",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["CatalogId"], ["TagKey"]],
  },
  primaryIdentifier: ["/properties/TagKey"],
});

export const AWSTagPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTagResourceSchema,
);

export type AWSTagOutputs = typeof AWSTagOutputsSchema.Type;

export const AWSTagOutputsSchema = Schema.Struct({ TagKey: LFTagKey });

export type AWSTagRequest = typeof AWSTagRequestSchema.Type;

export const AWSTagRequestSchema = ResourceInputProperties;

/**
 * The AWSTagResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTagResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lakeformation"),
  resource: Schema.tag("tag"),
});

/**
 * The AWSTagResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTagResource<Props = AWSTagProps> extends ResourceDeclaration<
  typeof AWSTagResourceTypeSchema.Type,
  Props
> {
  /**
   * The TagKey getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TagKey() {
    return this.readOutput("TagKey", AWSTagOutputsSchema.fields.TagKey);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTagOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTagOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTagDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTagDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTagResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTagResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTagResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTagResource(fields);
}

/**
 * The AWSTag function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTag = Effect.fn("AWSTag")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTagProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTagPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTagResourceTypeSchema, {
    propsSchema: AWSTagPropsSchema,
    requestSchema: AWSTagRequestSchema,
    outputsSchema: AWSTagOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTagResource = createAWSTagDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
