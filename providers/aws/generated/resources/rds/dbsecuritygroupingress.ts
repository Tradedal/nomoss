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
  DBSecurityGroupName: Schema.String,
  EC2SecurityGroupId: Schema.optionalKey(Schema.String),
  EC2SecurityGroupName: Schema.optionalKey(Schema.String),
  EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
});

export type AWSDBSecurityGroupIngressProps =
  typeof AWSDBSecurityGroupIngressPropsSchema.Type;

export const AWSDBSecurityGroupIngressResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "dbsecuritygroupingress",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDBSecurityGroupIngressPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDBSecurityGroupIngressResourceSchema,
);

export type AWSDBSecurityGroupIngressOutputs =
  typeof AWSDBSecurityGroupIngressOutputsSchema.Type;

export const AWSDBSecurityGroupIngressOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDBSecurityGroupIngressRequest =
  typeof AWSDBSecurityGroupIngressRequestSchema.Type;

export const AWSDBSecurityGroupIngressRequestSchema = ResourceInputProperties;

/**
 * The AWSDBSecurityGroupIngressResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBSecurityGroupIngressResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("dbsecuritygroupingress"),
});

/**
 * The AWSDBSecurityGroupIngressResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBSecurityGroupIngressResource<
  Props = AWSDBSecurityGroupIngressProps,
> extends ResourceDeclaration<
  typeof AWSDBSecurityGroupIngressResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDBSecurityGroupIngressOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDBSecurityGroupIngressOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDBSecurityGroupIngressOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDBSecurityGroupIngressDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBSecurityGroupIngressDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBSecurityGroupIngressResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBSecurityGroupIngressResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBSecurityGroupIngressResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBSecurityGroupIngressResource(fields);
}

/**
 * The AWSDBSecurityGroupIngress function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBSecurityGroupIngress = Effect.fn("AWSDBSecurityGroupIngress")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDBSecurityGroupIngressProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSDBSecurityGroupIngressPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDBSecurityGroupIngressResourceTypeSchema,
      {
        propsSchema: AWSDBSecurityGroupIngressPropsSchema,
        requestSchema: AWSDBSecurityGroupIngressRequestSchema,
        outputsSchema: AWSDBSecurityGroupIngressOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDBSecurityGroupIngressResource =
      createAWSDBSecurityGroupIngressDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
