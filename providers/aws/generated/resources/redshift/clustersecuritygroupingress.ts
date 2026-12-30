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
  CIDRIP: Schema.optionalKey(Schema.String),
  ClusterSecurityGroupName: Schema.String,
  EC2SecurityGroupName: Schema.optionalKey(Schema.String),
  EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
});

export type AWSClusterSecurityGroupIngressProps =
  typeof AWSClusterSecurityGroupIngressPropsSchema.Type;

export const AWSClusterSecurityGroupIngressResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "redshift",
    resource: "clustersecuritygroupingress",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ClusterSecurityGroupName"],
        ["CIDRIP"],
        ["EC2SecurityGroupOwnerId"],
        ["EC2SecurityGroupName"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSClusterSecurityGroupIngressPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClusterSecurityGroupIngressResourceSchema,
);

export type AWSClusterSecurityGroupIngressOutputs =
  typeof AWSClusterSecurityGroupIngressOutputsSchema.Type;

export const AWSClusterSecurityGroupIngressOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSClusterSecurityGroupIngressRequest =
  typeof AWSClusterSecurityGroupIngressRequestSchema.Type;

export const AWSClusterSecurityGroupIngressRequestSchema =
  ResourceInputProperties;

/**
 * The AWSClusterSecurityGroupIngressResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterSecurityGroupIngressResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshift"),
  resource: Schema.tag("clustersecuritygroupingress"),
});

/**
 * The AWSClusterSecurityGroupIngressResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterSecurityGroupIngressResource<
  Props = AWSClusterSecurityGroupIngressProps,
> extends ResourceDeclaration<
  typeof AWSClusterSecurityGroupIngressResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClusterSecurityGroupIngressOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSClusterSecurityGroupIngressOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSClusterSecurityGroupIngressOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSClusterSecurityGroupIngressDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterSecurityGroupIngressDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSClusterSecurityGroupIngressResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterSecurityGroupIngressResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterSecurityGroupIngressResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterSecurityGroupIngressResource(fields);
}

/**
 * The AWSClusterSecurityGroupIngress function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClusterSecurityGroupIngress = Effect.fn(
  "AWSClusterSecurityGroupIngress",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterSecurityGroupIngressProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSClusterSecurityGroupIngressPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterSecurityGroupIngressResourceTypeSchema,
    {
      propsSchema: AWSClusterSecurityGroupIngressPropsSchema,
      requestSchema: AWSClusterSecurityGroupIngressRequestSchema,
      outputsSchema: AWSClusterSecurityGroupIngressOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterSecurityGroupIngressResource =
    createAWSClusterSecurityGroupIngressDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
