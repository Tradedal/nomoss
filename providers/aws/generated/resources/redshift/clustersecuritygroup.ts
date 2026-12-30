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

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSClusterSecurityGroupProps =
  typeof AWSClusterSecurityGroupPropsSchema.Type;

export const AWSClusterSecurityGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "redshift",
    resource: "clustersecuritygroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Description"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSClusterSecurityGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClusterSecurityGroupResourceSchema,
);

export type AWSClusterSecurityGroupOutputs =
  typeof AWSClusterSecurityGroupOutputsSchema.Type;

export const AWSClusterSecurityGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSClusterSecurityGroupRequest =
  typeof AWSClusterSecurityGroupRequestSchema.Type;

export const AWSClusterSecurityGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSClusterSecurityGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterSecurityGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshift"),
  resource: Schema.tag("clustersecuritygroup"),
});

/**
 * The AWSClusterSecurityGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterSecurityGroupResource<
  Props = AWSClusterSecurityGroupProps,
> extends ResourceDeclaration<
  typeof AWSClusterSecurityGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClusterSecurityGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterSecurityGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSClusterSecurityGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSClusterSecurityGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterSecurityGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterSecurityGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterSecurityGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterSecurityGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterSecurityGroupResource(fields);
}

/**
 * The AWSClusterSecurityGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClusterSecurityGroup = Effect.fn("AWSClusterSecurityGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSClusterSecurityGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSClusterSecurityGroupPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSClusterSecurityGroupResourceTypeSchema,
      {
        propsSchema: AWSClusterSecurityGroupPropsSchema,
        requestSchema: AWSClusterSecurityGroupRequestSchema,
        outputsSchema: AWSClusterSecurityGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSClusterSecurityGroupResource =
      createAWSClusterSecurityGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
