// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const RegistryId = Schema.String.annotate({
  description: "The registry id.",
}).check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "RegistryId",
  }),
);

export type AWSRegistryPolicyProps = typeof AWSRegistryPolicyPropsSchema.Type;

export const AWSRegistryPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecr",
    resource: "registrypolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RegistryId"],
  });

export const AWSRegistryPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyText: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "The JSON policy text for your registry.",
    }),
  }),
  AWSRegistryPolicyResourceSchema,
);

export type AWSRegistryPolicyOutputs =
  typeof AWSRegistryPolicyOutputsSchema.Type;

export const AWSRegistryPolicyOutputsSchema = Schema.Struct({
  RegistryId: Schema.optionalKey(RegistryId),
});

export type AWSRegistryPolicyRequest =
  typeof AWSRegistryPolicyRequestSchema.Type;

export const AWSRegistryPolicyRequestSchema = Schema.Struct({
  PolicyText: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ description: "The JSON policy text for your registry." }),
});

/**
 * The AWSRegistryPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRegistryPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecr"),
  resource: Schema.tag("registrypolicy"),
});

/**
 * The AWSRegistryPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRegistryPolicyResource<
  Props = AWSRegistryPolicyProps,
> extends ResourceDeclaration<
  typeof AWSRegistryPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The RegistryId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegistryId() {
    return this.readOutput(
      "RegistryId",
      Schema.requiredKey(AWSRegistryPolicyOutputsSchema.fields.RegistryId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRegistryPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRegistryPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRegistryPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRegistryPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRegistryPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegistryPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRegistryPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRegistryPolicyResource(fields);
}

/**
 * The AWSRegistryPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRegistryPolicy = Effect.fn("AWSRegistryPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRegistryPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRegistryPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRegistryPolicyResourceTypeSchema,
      {
        propsSchema: AWSRegistryPolicyPropsSchema,
        requestSchema: AWSRegistryPolicyRequestSchema,
        outputsSchema: AWSRegistryPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRegistryPolicyResource =
      createAWSRegistryPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
