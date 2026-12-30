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
  CacheSecurityGroupName: Schema.String,
  EC2SecurityGroupName: Schema.String,
  EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
});

export type AWSSecurityGroupIngressProps =
  typeof AWSSecurityGroupIngressPropsSchema.Type;

export const AWSSecurityGroupIngressResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticache",
    resource: "securitygroupingress",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSecurityGroupIngressPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecurityGroupIngressResourceSchema,
);

export type AWSSecurityGroupIngressOutputs =
  typeof AWSSecurityGroupIngressOutputsSchema.Type;

export const AWSSecurityGroupIngressOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSecurityGroupIngressRequest =
  typeof AWSSecurityGroupIngressRequestSchema.Type;

export const AWSSecurityGroupIngressRequestSchema = ResourceInputProperties;

/**
 * The AWSSecurityGroupIngressResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityGroupIngressResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticache"),
  resource: Schema.tag("securitygroupingress"),
});

/**
 * The AWSSecurityGroupIngressResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityGroupIngressResource<
  Props = AWSSecurityGroupIngressProps,
> extends ResourceDeclaration<
  typeof AWSSecurityGroupIngressResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSecurityGroupIngressOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityGroupIngressOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSSecurityGroupIngressOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSecurityGroupIngressDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityGroupIngressDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityGroupIngressResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityGroupIngressResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityGroupIngressResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityGroupIngressResource(fields);
}

/**
 * The AWSSecurityGroupIngress function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityGroupIngress = Effect.fn("AWSSecurityGroupIngress")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityGroupIngressProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSecurityGroupIngressPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityGroupIngressResourceTypeSchema,
      {
        propsSchema: AWSSecurityGroupIngressPropsSchema,
        requestSchema: AWSSecurityGroupIngressRequestSchema,
        outputsSchema: AWSSecurityGroupIngressOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityGroupIngressResource =
      createAWSSecurityGroupIngressDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
