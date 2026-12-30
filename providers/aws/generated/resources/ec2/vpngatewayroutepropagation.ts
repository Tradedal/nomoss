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
  RouteTableIds: Schema.Array(Schema.String).annotate({
    description:
      "The ID of the route table. The routing table must be associated with the same VPC that the virtual private gateway is attached to",
  }),
  VpnGatewayId: Schema.String.annotate({
    description:
      "The ID of the virtual private gateway that is attached to a VPC. The virtual private gateway must be attached to the same VPC that the routing tables are associated with",
  }),
});

export type AWSVPNGatewayRoutePropagationProps =
  typeof AWSVPNGatewayRoutePropagationPropsSchema.Type;

export const AWSVPNGatewayRoutePropagationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpngatewayroutepropagation",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSVPNGatewayRoutePropagationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVPNGatewayRoutePropagationResourceSchema,
);

export type AWSVPNGatewayRoutePropagationOutputs =
  typeof AWSVPNGatewayRoutePropagationOutputsSchema.Type;

export const AWSVPNGatewayRoutePropagationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSVPNGatewayRoutePropagationRequest =
  typeof AWSVPNGatewayRoutePropagationRequestSchema.Type;

export const AWSVPNGatewayRoutePropagationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSVPNGatewayRoutePropagationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPNGatewayRoutePropagationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpngatewayroutepropagation"),
});

/**
 * The AWSVPNGatewayRoutePropagationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPNGatewayRoutePropagationResource<
  Props = AWSVPNGatewayRoutePropagationProps,
> extends ResourceDeclaration<
  typeof AWSVPNGatewayRoutePropagationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVPNGatewayRoutePropagationOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSVPNGatewayRoutePropagationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSVPNGatewayRoutePropagationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPNGatewayRoutePropagationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPNGatewayRoutePropagationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSVPNGatewayRoutePropagationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPNGatewayRoutePropagationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPNGatewayRoutePropagationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPNGatewayRoutePropagationResource(fields);
}

/**
 * The AWSVPNGatewayRoutePropagation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPNGatewayRoutePropagation = Effect.fn(
  "AWSVPNGatewayRoutePropagation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVPNGatewayRoutePropagationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSVPNGatewayRoutePropagationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVPNGatewayRoutePropagationResourceTypeSchema,
    {
      propsSchema: AWSVPNGatewayRoutePropagationPropsSchema,
      requestSchema: AWSVPNGatewayRoutePropagationRequestSchema,
      outputsSchema: AWSVPNGatewayRoutePropagationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVPNGatewayRoutePropagationResource =
    createAWSVPNGatewayRoutePropagationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
