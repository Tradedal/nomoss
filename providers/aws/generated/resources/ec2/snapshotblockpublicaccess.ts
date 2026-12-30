// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ResourceInputProperties = Schema.Struct({
  State: Schema.Literals(["block-all-sharing", "block-new-sharing"]).annotate({
    description: "The state of EBS Snapshot Block Public Access.",
  }),
});

export type AWSSnapshotBlockPublicAccessProps =
  typeof AWSSnapshotBlockPublicAccessPropsSchema.Type;

export const AWSSnapshotBlockPublicAccessResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "snapshotblockpublicaccess",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSSnapshotBlockPublicAccessPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSnapshotBlockPublicAccessResourceSchema,
);

export type AWSSnapshotBlockPublicAccessOutputs =
  typeof AWSSnapshotBlockPublicAccessOutputsSchema.Type;

export const AWSSnapshotBlockPublicAccessOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier for the specified AWS account.",
    }),
  ),
});

export type AWSSnapshotBlockPublicAccessRequest =
  typeof AWSSnapshotBlockPublicAccessRequestSchema.Type;

export const AWSSnapshotBlockPublicAccessRequestSchema =
  ResourceInputProperties;

/**
 * The AWSSnapshotBlockPublicAccessResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSnapshotBlockPublicAccessResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("snapshotblockpublicaccess"),
});

/**
 * The AWSSnapshotBlockPublicAccessResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSnapshotBlockPublicAccessResource<
  Props = AWSSnapshotBlockPublicAccessProps,
> extends ResourceDeclaration<
  typeof AWSSnapshotBlockPublicAccessResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(
        AWSSnapshotBlockPublicAccessOutputsSchema.fields.AccountId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSnapshotBlockPublicAccessOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSnapshotBlockPublicAccessOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSnapshotBlockPublicAccessDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSnapshotBlockPublicAccessDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSSnapshotBlockPublicAccessResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSnapshotBlockPublicAccessResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSnapshotBlockPublicAccessResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSnapshotBlockPublicAccessResource(fields);
}

/**
 * The AWSSnapshotBlockPublicAccess function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSnapshotBlockPublicAccess = Effect.fn(
  "AWSSnapshotBlockPublicAccess",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSnapshotBlockPublicAccessProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSnapshotBlockPublicAccessPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSnapshotBlockPublicAccessResourceTypeSchema,
    {
      propsSchema: AWSSnapshotBlockPublicAccessPropsSchema,
      requestSchema: AWSSnapshotBlockPublicAccessRequestSchema,
      outputsSchema: AWSSnapshotBlockPublicAccessOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSnapshotBlockPublicAccessResource =
    createAWSSnapshotBlockPublicAccessDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
