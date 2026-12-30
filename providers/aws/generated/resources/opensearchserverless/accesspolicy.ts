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
  new globalThis.RegExp("^[a-z][a-z0-9-]{2,31}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+",
    "u",
  ),
);

const AccessPolicyType = Schema.Literal("data").annotate({
  description: "The possible types for the access policy",
  identifier: "AccessPolicyType",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the policy" }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(32),
    resourcePattern_1,
  ),
  Type: AccessPolicyType,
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
    resourcePattern_2,
  ),
});

export type AWSAccessPolicyProps = typeof AWSAccessPolicyPropsSchema.Type;

export const AWSAccessPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "opensearchserverless",
    resource: "accesspolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Type"], ["Name"]],
    },
    primaryIdentifier: ["/properties/Type", "/properties/Name"],
  });

export const AWSAccessPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessPolicyResourceSchema,
);

export type AWSAccessPolicyOutputs = typeof AWSAccessPolicyOutputsSchema.Type;

export const AWSAccessPolicyOutputsSchema = Schema.Struct({
  Type: AccessPolicyType,
  Name: Schema.String.annotate({ description: "The name of the policy" }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(32),
    resourcePattern_1,
  ),
});

export type AWSAccessPolicyRequest = typeof AWSAccessPolicyRequestSchema.Type;

export const AWSAccessPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchserverless"),
  resource: Schema.tag("accesspolicy"),
});

/**
 * The AWSAccessPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessPolicyResource<
  Props = AWSAccessPolicyProps,
> extends ResourceDeclaration<
  typeof AWSAccessPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput("Type", AWSAccessPolicyOutputsSchema.fields.Type);
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSAccessPolicyOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessPolicyResource(fields);
}

/**
 * The AWSAccessPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessPolicy = Effect.fn("AWSAccessPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessPolicyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessPolicyResourceTypeSchema,
    {
      propsSchema: AWSAccessPolicyPropsSchema,
      requestSchema: AWSAccessPolicyRequestSchema,
      outputsSchema: AWSAccessPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessPolicyResource = createAWSAccessPolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
