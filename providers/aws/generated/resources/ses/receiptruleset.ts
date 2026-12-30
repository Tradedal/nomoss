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

const ResourceInputProperties = Schema.Struct({
  RuleSetName: Schema.optionalKey(Schema.String),
});

export type AWSReceiptRuleSetProps = typeof AWSReceiptRuleSetPropsSchema.Type;

export const AWSReceiptRuleSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "receiptruleset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RuleSetName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSReceiptRuleSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReceiptRuleSetResourceSchema,
);

export type AWSReceiptRuleSetOutputs =
  typeof AWSReceiptRuleSetOutputsSchema.Type;

export const AWSReceiptRuleSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSReceiptRuleSetRequest =
  typeof AWSReceiptRuleSetRequestSchema.Type;

export const AWSReceiptRuleSetRequestSchema = ResourceInputProperties;

/**
 * The AWSReceiptRuleSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReceiptRuleSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("receiptruleset"),
});

/**
 * The AWSReceiptRuleSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReceiptRuleSetResource<
  Props = AWSReceiptRuleSetProps,
> extends ResourceDeclaration<
  typeof AWSReceiptRuleSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSReceiptRuleSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReceiptRuleSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReceiptRuleSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReceiptRuleSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReceiptRuleSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReceiptRuleSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReceiptRuleSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReceiptRuleSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReceiptRuleSetResource(fields);
}

/**
 * The AWSReceiptRuleSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReceiptRuleSet = Effect.fn("AWSReceiptRuleSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReceiptRuleSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReceiptRuleSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReceiptRuleSetResourceTypeSchema,
      {
        propsSchema: AWSReceiptRuleSetPropsSchema,
        requestSchema: AWSReceiptRuleSetRequestSchema,
        outputsSchema: AWSReceiptRuleSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReceiptRuleSetResource =
      createAWSReceiptRuleSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
