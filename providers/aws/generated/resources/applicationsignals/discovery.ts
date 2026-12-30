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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const ResourceInputProperties = Schema.Record(Schema.String, Schema.Never);

const AccountId = Schema.String.annotate({
  description: "The identifier for the specified AWS account.",
}).check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "AccountId",
  }),
);

export type AWSDiscoveryProps = typeof AWSDiscoveryPropsSchema.Type;

export const AWSDiscoveryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "applicationsignals",
  resource: "discovery",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/AccountId"],
});

export const AWSDiscoveryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDiscoveryResourceSchema,
);

export type AWSDiscoveryOutputs = typeof AWSDiscoveryOutputsSchema.Type;

export const AWSDiscoveryOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(AccountId),
});

export type AWSDiscoveryRequest = typeof AWSDiscoveryRequestSchema.Type;

export const AWSDiscoveryRequestSchema = ResourceInputProperties;

/**
 * The AWSDiscoveryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDiscoveryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("applicationsignals"),
  resource: Schema.tag("discovery"),
});

/**
 * The AWSDiscoveryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDiscoveryResource<
  Props = AWSDiscoveryProps,
> extends ResourceDeclaration<
  typeof AWSDiscoveryResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSDiscoveryOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDiscoveryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDiscoveryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDiscoveryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDiscoveryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDiscoveryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDiscoveryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDiscoveryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDiscoveryResource(fields);
}

/**
 * The AWSDiscovery function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDiscovery = Effect.fn("AWSDiscovery")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDiscoveryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDiscoveryPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDiscoveryResourceTypeSchema,
    {
      propsSchema: AWSDiscoveryPropsSchema,
      requestSchema: AWSDiscoveryRequestSchema,
      outputsSchema: AWSDiscoveryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDiscoveryResource = createAWSDiscoveryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
