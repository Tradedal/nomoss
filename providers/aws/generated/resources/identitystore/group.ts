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
    "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  ]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^d-[0-9a-f]{10}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A string containing the description of the group.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_1,
    ),
  ),
  DisplayName: Schema.String.annotate({
    description:
      "A string containing the name of the group. This value is commonly displayed when the group is referenced.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_2,
  ),
  IdentityStoreId: Schema.String.annotate({
    description: "The globally unique identifier for the identity store.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(36),
    resourcePattern_3,
  ),
});

export type AWSGroupProps = typeof AWSGroupPropsSchema.Type;

export const AWSGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "identitystore",
  resource: "group",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["IdentityStoreId"]],
  },
  primaryIdentifier: ["/properties/GroupId", "/properties/IdentityStoreId"],
});

export const AWSGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGroupResourceSchema,
);

export type AWSGroupOutputs = typeof AWSGroupOutputsSchema.Type;

export const AWSGroupOutputsSchema = Schema.Struct({
  GroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for a group in the identity store.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(47),
      resourcePattern_4,
    ),
  ),
  IdentityStoreId: Schema.String.annotate({
    description: "The globally unique identifier for the identity store.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(36),
    resourcePattern_3,
  ),
});

export type AWSGroupRequest = typeof AWSGroupRequestSchema.Type;

export const AWSGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("identitystore"),
  resource: Schema.tag("group"),
});

/**
 * The AWSGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGroupResource<
  Props = AWSGroupProps,
> extends ResourceDeclaration<typeof AWSGroupResourceTypeSchema.Type, Props> {
  /**
   * The GroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupId() {
    return this.readOutput(
      "GroupId",
      Schema.requiredKey(AWSGroupOutputsSchema.fields.GroupId),
    );
  }
  /**
   * The IdentityStoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityStoreId() {
    return this.readOutput(
      "IdentityStoreId",
      AWSGroupOutputsSchema.fields.IdentityStoreId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGroupOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGroupDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGroupResource(fields);
}

/**
 * The AWSGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGroup = Effect.fn("AWSGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGroupPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSGroupResourceTypeSchema, {
    propsSchema: AWSGroupPropsSchema,
    requestSchema: AWSGroupRequestSchema,
    outputsSchema: AWSGroupOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSGroupResource = createAWSGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
