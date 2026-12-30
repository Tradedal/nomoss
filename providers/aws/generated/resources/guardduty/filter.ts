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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const Condition = Schema.Struct({
  Lt: Schema.optionalKey(Schema.Int),
  Gt: Schema.optionalKey(Schema.Int),
  Gte: Schema.optionalKey(Schema.Int),
  Neq: Schema.optionalKey(Schema.Array(Schema.String)),
  Eq: Schema.optionalKey(Schema.Array(Schema.String)),
  Lte: Schema.optionalKey(Schema.Int),
  Equals: Schema.optionalKey(Schema.Array(Schema.String)),
  GreaterThan: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  GreaterThanOrEqual: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  LessThan: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  LessThanOrEqual: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  NotEquals: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "Condition" });

const FindingCriteria = Schema.Struct({
  Criterion: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Condition),
  ),
}).annotate({ identifier: "FindingCriteria" });

const TagItem = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "TagItem" });

const ResourceInputProperties = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  DetectorId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(300),
  ),
  FindingCriteria: FindingCriteria,
  Rank: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Tags: Schema.optionalKey(Schema.Array(TagItem)),
});

export type AWSFilterProps = typeof AWSFilterPropsSchema.Type;

export const AWSFilterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "guardduty",
  resource: "filter",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DetectorId"], ["Name"]],
  },
  primaryIdentifier: ["/properties/DetectorId", "/properties/Name"],
});

export const AWSFilterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFilterResourceSchema,
);

export type AWSFilterOutputs = typeof AWSFilterOutputsSchema.Type;

export const AWSFilterOutputsSchema = Schema.Struct({
  DetectorId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(300),
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
});

export type AWSFilterRequest = typeof AWSFilterRequestSchema.Type;

export const AWSFilterRequestSchema = ResourceInputProperties;

/**
 * The AWSFilterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("guardduty"),
  resource: Schema.tag("filter"),
});

/**
 * The AWSFilterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFilterResource<
  Props = AWSFilterProps,
> extends ResourceDeclaration<typeof AWSFilterResourceTypeSchema.Type, Props> {
  /**
   * The DetectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DetectorId() {
    return this.readOutput(
      "DetectorId",
      AWSFilterOutputsSchema.fields.DetectorId,
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSFilterOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFilterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFilterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFilterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFilterDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFilterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFilterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFilterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFilterResource(fields);
}

/**
 * The AWSFilter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFilter = Effect.fn("AWSFilter")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFilterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFilterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFilterResourceTypeSchema,
    {
      propsSchema: AWSFilterPropsSchema,
      requestSchema: AWSFilterRequestSchema,
      outputsSchema: AWSFilterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFilterResource = createAWSFilterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
