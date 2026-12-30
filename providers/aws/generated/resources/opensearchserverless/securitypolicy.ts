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
  new globalThis.RegExp(
    "[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z][a-z0-9-]{2,31}$", "u"),
);

const SecurityPolicyType = Schema.Literals(["encryption", "network"]).annotate({
  description: "The possible types for the network policy",
  identifier: "SecurityPolicyType",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the policy",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  Policy: Schema.String.annotate({
    description: "The JSON policy document that is the content for the policy",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20480),
    resourcePattern_1,
  ),
  Name: Schema.String.annotate({ description: "The name of the policy" }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(32),
    resourcePattern_2,
  ),
  Type: SecurityPolicyType,
});

export type AWSSecurityPolicyProps = typeof AWSSecurityPolicyPropsSchema.Type;

export const AWSSecurityPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "opensearchserverless",
    resource: "securitypolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Type"], ["Name"]],
    },
    primaryIdentifier: ["/properties/Type", "/properties/Name"],
  });

export const AWSSecurityPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecurityPolicyResourceSchema,
);

export type AWSSecurityPolicyOutputs =
  typeof AWSSecurityPolicyOutputsSchema.Type;

export const AWSSecurityPolicyOutputsSchema = Schema.Struct({
  Type: SecurityPolicyType,
  Name: Schema.String.annotate({ description: "The name of the policy" }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(32),
    resourcePattern_2,
  ),
});

export type AWSSecurityPolicyRequest =
  typeof AWSSecurityPolicyRequestSchema.Type;

export const AWSSecurityPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSSecurityPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchserverless"),
  resource: Schema.tag("securitypolicy"),
});

/**
 * The AWSSecurityPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityPolicyResource<
  Props = AWSSecurityPolicyProps,
> extends ResourceDeclaration<
  typeof AWSSecurityPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput("Type", AWSSecurityPolicyOutputsSchema.fields.Type);
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSSecurityPolicyOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSecurityPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSecurityPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityPolicyResource(fields);
}

/**
 * The AWSSecurityPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityPolicy = Effect.fn("AWSSecurityPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSecurityPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityPolicyResourceTypeSchema,
      {
        propsSchema: AWSSecurityPolicyPropsSchema,
        requestSchema: AWSSecurityPolicyRequestSchema,
        outputsSchema: AWSSecurityPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityPolicyResource =
      createAWSSecurityPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
