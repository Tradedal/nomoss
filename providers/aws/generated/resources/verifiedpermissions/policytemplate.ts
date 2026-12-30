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
  new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-/_]*$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(150)),
  ),
  PolicyStoreId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
  Statement: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(10000),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(150), resourcePattern_2),
  ),
});

export type AWSPolicyTemplateProps = typeof AWSPolicyTemplatePropsSchema.Type;

export const AWSPolicyTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "verifiedpermissions",
    resource: "policytemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PolicyStoreId"]],
    },
    primaryIdentifier: [
      "/properties/PolicyStoreId",
      "/properties/PolicyTemplateId",
    ],
  });

export const AWSPolicyTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyTemplateResourceSchema,
);

export type AWSPolicyTemplateOutputs =
  typeof AWSPolicyTemplateOutputsSchema.Type;

export const AWSPolicyTemplateOutputsSchema = Schema.Struct({
  PolicyTemplateId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_1,
    ),
  ),
  PolicyStoreId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
});

export type AWSPolicyTemplateRequest =
  typeof AWSPolicyTemplateRequestSchema.Type;

export const AWSPolicyTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("verifiedpermissions"),
  resource: Schema.tag("policytemplate"),
});

/**
 * The AWSPolicyTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyTemplateResource<
  Props = AWSPolicyTemplateProps,
> extends ResourceDeclaration<
  typeof AWSPolicyTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The PolicyTemplateId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyTemplateId() {
    return this.readOutput(
      "PolicyTemplateId",
      Schema.requiredKey(
        AWSPolicyTemplateOutputsSchema.fields.PolicyTemplateId,
      ),
    );
  }
  /**
   * The PolicyStoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyStoreId() {
    return this.readOutput(
      "PolicyStoreId",
      AWSPolicyTemplateOutputsSchema.fields.PolicyStoreId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPolicyTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPolicyTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyTemplateResource(fields);
}

/**
 * The AWSPolicyTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicyTemplate = Effect.fn("AWSPolicyTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPolicyTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPolicyTemplatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPolicyTemplateResourceTypeSchema,
      {
        propsSchema: AWSPolicyTemplatePropsSchema,
        requestSchema: AWSPolicyTemplateRequestSchema,
        outputsSchema: AWSPolicyTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPolicyTemplateResource =
      createAWSPolicyTemplateDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
