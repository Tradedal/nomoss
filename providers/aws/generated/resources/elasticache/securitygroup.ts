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
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Description: Schema.String,
});

export type AWSSecurityGroupProps = typeof AWSSecurityGroupPropsSchema.Type;

export const AWSSecurityGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticache",
    resource: "securitygroup",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSecurityGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecurityGroupResourceSchema,
);

export type AWSSecurityGroupOutputs = typeof AWSSecurityGroupOutputsSchema.Type;

export const AWSSecurityGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSecurityGroupRequest = typeof AWSSecurityGroupRequestSchema.Type;

export const AWSSecurityGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSSecurityGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticache"),
  resource: Schema.tag("securitygroup"),
});

/**
 * The AWSSecurityGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityGroupResource<
  Props = AWSSecurityGroupProps,
> extends ResourceDeclaration<
  typeof AWSSecurityGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSecurityGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSecurityGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSecurityGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityGroupResource(fields);
}

/**
 * The AWSSecurityGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityGroup = Effect.fn("AWSSecurityGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSecurityGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityGroupResourceTypeSchema,
      {
        propsSchema: AWSSecurityGroupPropsSchema,
        requestSchema: AWSSecurityGroupRequestSchema,
        outputsSchema: AWSSecurityGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityGroupResource =
      createAWSSecurityGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
