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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-/_]*$", "u"),
);

const StaticPolicyDefinition = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(150)),
  ),
  Statement: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(10000),
  ),
}).annotate({ identifier: "StaticPolicyDefinition" });

const EntityIdentifier = Schema.Struct({
  EntityType: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
  EntityId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
}).annotate({ identifier: "EntityIdentifier" });

const TemplateLinkedPolicyDefinition = Schema.Struct({
  PolicyTemplateId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_2,
  ),
  Principal: Schema.optionalKey(EntityIdentifier),
  Resource: Schema.optionalKey(EntityIdentifier),
}).annotate({ identifier: "TemplateLinkedPolicyDefinition" });

const PolicyDefinition = Schema.Union(
  [
    Schema.Struct({ Static: StaticPolicyDefinition }).annotate({
      title: "Static",
    }),
    Schema.Struct({ TemplateLinked: TemplateLinkedPolicyDefinition }).annotate({
      title: "TemplateLinked",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PolicyDefinition" });

const ResourceInputProperties = Schema.Struct({
  Definition: PolicyDefinition,
  PolicyStoreId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_2,
  ),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(150), resourcePattern_3),
  ),
});

const PolicyType = Schema.Literals(["STATIC", "TEMPLATE_LINKED"]).annotate({
  identifier: "PolicyType",
});

export type AWSPolicyProps = typeof AWSPolicyPropsSchema.Type;

export const AWSPolicyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "verifiedpermissions",
  resource: "policy",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PolicyStoreId"]],
  },
  primaryIdentifier: ["/properties/PolicyId", "/properties/PolicyStoreId"],
});

export const AWSPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyResourceSchema,
);

export type AWSPolicyOutputs = typeof AWSPolicyOutputsSchema.Type;

export const AWSPolicyOutputsSchema = Schema.Struct({
  PolicyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_2,
    ),
  ),
  PolicyType: Schema.optionalKey(PolicyType),
  PolicyStoreId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_2,
  ),
});

export type AWSPolicyRequest = typeof AWSPolicyRequestSchema.Type;

export const AWSPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("verifiedpermissions"),
  resource: Schema.tag("policy"),
});

/**
 * The AWSPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyResource<
  Props = AWSPolicyProps,
> extends ResourceDeclaration<typeof AWSPolicyResourceTypeSchema.Type, Props> {
  /**
   * The PolicyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyId() {
    return this.readOutput(
      "PolicyId",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.PolicyId),
    );
  }
  /**
   * The PolicyType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyType() {
    return this.readOutput(
      "PolicyType",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.PolicyType),
    );
  }
  /**
   * The PolicyStoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyStoreId() {
    return this.readOutput(
      "PolicyStoreId",
      AWSPolicyOutputsSchema.fields.PolicyStoreId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyResource(fields);
}

/**
 * The AWSPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicy = Effect.fn("AWSPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPolicyPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPolicyResourceTypeSchema,
    {
      propsSchema: AWSPolicyPropsSchema,
      requestSchema: AWSPolicyRequestSchema,
      outputsSchema: AWSPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPolicyResource = createAWSPolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
