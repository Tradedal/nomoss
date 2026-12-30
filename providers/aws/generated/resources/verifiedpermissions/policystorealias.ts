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
  new globalThis.RegExp("^[a-zA-Z0-9-_/]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AliasName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
    resourcePattern_1,
  ),
  PolicyStoreId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_2,
  ),
});

export type AWSPolicyStoreAliasProps =
  typeof AWSPolicyStoreAliasPropsSchema.Type;

export const AWSPolicyStoreAliasResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "verifiedpermissions",
    resource: "policystorealias",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AliasName"], ["PolicyStoreId"]],
    },
    primaryIdentifier: ["/properties/AliasName"],
  });

export const AWSPolicyStoreAliasPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyStoreAliasResourceSchema,
);

export type AWSPolicyStoreAliasOutputs =
  typeof AWSPolicyStoreAliasOutputsSchema.Type;

export const AWSPolicyStoreAliasOutputsSchema = Schema.Struct({
  AliasName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
    resourcePattern_1,
  ),
});

export type AWSPolicyStoreAliasRequest =
  typeof AWSPolicyStoreAliasRequestSchema.Type;

export const AWSPolicyStoreAliasRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyStoreAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyStoreAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("verifiedpermissions"),
  resource: Schema.tag("policystorealias"),
});

/**
 * The AWSPolicyStoreAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyStoreAliasResource<
  Props = AWSPolicyStoreAliasProps,
> extends ResourceDeclaration<
  typeof AWSPolicyStoreAliasResourceTypeSchema.Type,
  Props
> {
  /**
   * The AliasName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AliasName() {
    return this.readOutput(
      "AliasName",
      AWSPolicyStoreAliasOutputsSchema.fields.AliasName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyStoreAliasOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPolicyStoreAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyStoreAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyStoreAliasDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPolicyStoreAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyStoreAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyStoreAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyStoreAliasResource(fields);
}

/**
 * The AWSPolicyStoreAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicyStoreAlias = Effect.fn("AWSPolicyStoreAlias")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPolicyStoreAliasProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPolicyStoreAliasPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPolicyStoreAliasResourceTypeSchema,
      {
        propsSchema: AWSPolicyStoreAliasPropsSchema,
        requestSchema: AWSPolicyStoreAliasRequestSchema,
        outputsSchema: AWSPolicyStoreAliasOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPolicyStoreAliasResource =
      createAWSPolicyStoreAliasDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
