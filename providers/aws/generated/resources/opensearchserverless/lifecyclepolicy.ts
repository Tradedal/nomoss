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
  new globalThis.RegExp("^[a-z][a-z0-9-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+",
    "u",
  ),
);

const LifecyclePolicyType = Schema.Literal("retention").annotate({
  description: "The type of lifecycle policy",
  identifier: "LifecyclePolicyType",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the policy" }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(32),
    resourcePattern_1,
  ),
  Type: LifecyclePolicyType,
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the policy",
    }).check(Schema.isMaxCodePoints(1000)),
  ),
  Policy: Schema.String.annotate({
    description: "The JSON policy document that is the content for the policy",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20480),
    resourcePattern_2,
  ),
});

export type AWSLifecyclePolicyProps = typeof AWSLifecyclePolicyPropsSchema.Type;

export const AWSLifecyclePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "opensearchserverless",
    resource: "lifecyclepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Type"], ["Name"]],
    },
    primaryIdentifier: ["/properties/Type", "/properties/Name"],
  });

export const AWSLifecyclePolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLifecyclePolicyResourceSchema,
);

export type AWSLifecyclePolicyOutputs =
  typeof AWSLifecyclePolicyOutputsSchema.Type;

export const AWSLifecyclePolicyOutputsSchema = Schema.Struct({
  Type: LifecyclePolicyType,
  Name: Schema.String.annotate({ description: "The name of the policy" }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(32),
    resourcePattern_1,
  ),
});

export type AWSLifecyclePolicyRequest =
  typeof AWSLifecyclePolicyRequestSchema.Type;

export const AWSLifecyclePolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSLifecyclePolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLifecyclePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchserverless"),
  resource: Schema.tag("lifecyclepolicy"),
});

/**
 * The AWSLifecyclePolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLifecyclePolicyResource<
  Props = AWSLifecyclePolicyProps,
> extends ResourceDeclaration<
  typeof AWSLifecyclePolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput("Type", AWSLifecyclePolicyOutputsSchema.fields.Type);
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSLifecyclePolicyOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLifecyclePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLifecyclePolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLifecyclePolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLifecyclePolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLifecyclePolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLifecyclePolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLifecyclePolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLifecyclePolicyResource(fields);
}

/**
 * The AWSLifecyclePolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLifecyclePolicy = Effect.fn("AWSLifecyclePolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLifecyclePolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLifecyclePolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLifecyclePolicyResourceTypeSchema,
      {
        propsSchema: AWSLifecyclePolicyPropsSchema,
        requestSchema: AWSLifecyclePolicyRequestSchema,
        outputsSchema: AWSLifecyclePolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLifecyclePolicyResource =
      createAWSLifecyclePolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
