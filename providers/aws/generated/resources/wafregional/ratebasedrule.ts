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
  Type: Schema.String,
  DataId: Schema.String,
  Negated: Schema.Boolean,
}).annotate({ identifier: "Predicate" });

const ResourceInputProperties = Schema.Struct({
  MetricName: Schema.String,
  RateLimit: Schema.Int,
  MatchPredicates: Schema.optionalKey(Schema.Array(Predicate)),
  RateKey: Schema.String,
  Name: Schema.String,
});

export type AWSRateBasedRuleProps = typeof AWSRateBasedRulePropsSchema.Type;

export const AWSRateBasedRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wafregional",
    resource: "ratebasedrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MetricName"], ["RateKey"], ["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSRateBasedRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRateBasedRuleResourceSchema,
);

export type AWSRateBasedRuleOutputs = typeof AWSRateBasedRuleOutputsSchema.Type;

export const AWSRateBasedRuleOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSRateBasedRuleRequest = typeof AWSRateBasedRuleRequestSchema.Type;

export const AWSRateBasedRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSRateBasedRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRateBasedRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafregional"),
  resource: Schema.tag("ratebasedrule"),
});

/**
 * The AWSRateBasedRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRateBasedRuleResource<
  Props = AWSRateBasedRuleProps,
> extends ResourceDeclaration<
  typeof AWSRateBasedRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRateBasedRuleOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRateBasedRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRateBasedRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRateBasedRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRateBasedRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRateBasedRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRateBasedRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRateBasedRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRateBasedRuleResource(fields);
}

/**
 * The AWSRateBasedRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRateBasedRule = Effect.fn("AWSRateBasedRule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRateBasedRuleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRateBasedRulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRateBasedRuleResourceTypeSchema,
      {
        propsSchema: AWSRateBasedRulePropsSchema,
        requestSchema: AWSRateBasedRuleRequestSchema,
        outputsSchema: AWSRateBasedRuleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRateBasedRuleResource =
      createAWSRateBasedRuleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
