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
    "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^d-[0-9a-f]{10}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const MemberId = Schema.Struct({
  UserId: Schema.String.annotate({
    description: "The identifier for a user in the identity store.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(47),
    resourcePattern_1,
  ),
}).annotate({
  title: "UserId",
  description: "An object containing the identifier of a group member.",
  identifier: "MemberId",
});

const ResourceInputProperties = Schema.Struct({
  GroupId: Schema.String.annotate({
    description: "The unique identifier for a group in the identity store.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(47),
    resourcePattern_1,
  ),
  IdentityStoreId: Schema.String.annotate({
    description: "The globally unique identifier for the identity store.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
  MemberId: MemberId,
});

export type AWSGroupMembershipProps = typeof AWSGroupMembershipPropsSchema.Type;

export const AWSGroupMembershipResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "identitystore",
    resource: "groupmembership",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IdentityStoreId"], ["GroupId"], ["MemberId"]],
    },
    primaryIdentifier: [
      "/properties/MembershipId",
      "/properties/IdentityStoreId",
    ],
  });

export const AWSGroupMembershipPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGroupMembershipResourceSchema,
);

export type AWSGroupMembershipOutputs =
  typeof AWSGroupMembershipOutputsSchema.Type;

export const AWSGroupMembershipOutputsSchema = Schema.Struct({
  MembershipId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier for a GroupMembership in the identity store.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(47),
      resourcePattern_1,
    ),
  ),
  IdentityStoreId: Schema.String.annotate({
    description: "The globally unique identifier for the identity store.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
});

export type AWSGroupMembershipRequest =
  typeof AWSGroupMembershipRequestSchema.Type;

export const AWSGroupMembershipRequestSchema = ResourceInputProperties;

/**
 * The AWSGroupMembershipResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGroupMembershipResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("identitystore"),
  resource: Schema.tag("groupmembership"),
});

/**
 * The AWSGroupMembershipResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGroupMembershipResource<
  Props = AWSGroupMembershipProps,
> extends ResourceDeclaration<
  typeof AWSGroupMembershipResourceTypeSchema.Type,
  Props
> {
  /**
   * The MembershipId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipId() {
    return this.readOutput(
      "MembershipId",
      Schema.requiredKey(AWSGroupMembershipOutputsSchema.fields.MembershipId),
    );
  }
  /**
   * The IdentityStoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityStoreId() {
    return this.readOutput(
      "IdentityStoreId",
      AWSGroupMembershipOutputsSchema.fields.IdentityStoreId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGroupMembershipOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGroupMembershipOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGroupMembershipDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGroupMembershipDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGroupMembershipResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGroupMembershipResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGroupMembershipResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGroupMembershipResource(fields);
}

/**
 * The AWSGroupMembership function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGroupMembership = Effect.fn("AWSGroupMembership")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGroupMembershipProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGroupMembershipPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGroupMembershipResourceTypeSchema,
      {
        propsSchema: AWSGroupMembershipPropsSchema,
        requestSchema: AWSGroupMembershipRequestSchema,
        outputsSchema: AWSGroupMembershipOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGroupMembershipResource =
      createAWSGroupMembershipDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
