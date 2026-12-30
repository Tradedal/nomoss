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

const Predicate = Schema.Struct({
  DataId: Schema.String,
  Negated: Schema.Boolean,
  Type: Schema.String,
}).annotate({ identifier: "Predicate" });

const ResourceInputProperties = Schema.Struct({
  MetricName: Schema.String,
  Name: Schema.String,
  Predicates: Schema.optionalKey(
    Schema.Array(Predicate).check(Schema.isUnique()),
  ),
});

export type AWSRuleProps = typeof AWSRulePropsSchema.Type;

export const AWSRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "waf",
  resource: "rule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["MetricName"], ["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRuleResourceSchema,
);

export type AWSRuleOutputs = typeof AWSRuleOutputsSchema.Type;

export const AWSRuleOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSRuleRequest = typeof AWSRuleRequestSchema.Type;

export const AWSRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("waf"),
  resource: Schema.tag("rule"),
});

/**
 * The AWSRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRuleResource<Props = AWSRuleProps> extends ResourceDeclaration<
  typeof AWSRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRuleOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRuleOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRuleDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRuleResource(fields);
}

/**
 * The AWSRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRule = Effect.fn("AWSRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRulePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRuleResourceTypeSchema, {
    propsSchema: AWSRulePropsSchema,
    requestSchema: AWSRuleRequestSchema,
    outputsSchema: AWSRuleOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRuleResource = createAWSRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
