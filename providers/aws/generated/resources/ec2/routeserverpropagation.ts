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
  RouteServerId: Schema.String.annotate({ description: "Route Server ID" }),
  RouteTableId: Schema.String.annotate({ description: "Route Table ID" }),
});

export type AWSRouteServerPropagationProps =
  typeof AWSRouteServerPropagationPropsSchema.Type;

export const AWSRouteServerPropagationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "routeserverpropagation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RouteServerId"], ["RouteTableId"]],
    },
    primaryIdentifier: [
      "/properties/RouteServerId",
      "/properties/RouteTableId",
    ],
  });

export const AWSRouteServerPropagationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouteServerPropagationResourceSchema,
);

export type AWSRouteServerPropagationOutputs =
  typeof AWSRouteServerPropagationOutputsSchema.Type;

export const AWSRouteServerPropagationOutputsSchema = Schema.Struct({
  RouteServerId: Schema.String.annotate({ description: "Route Server ID" }),
  RouteTableId: Schema.String.annotate({ description: "Route Table ID" }),
});

export type AWSRouteServerPropagationRequest =
  typeof AWSRouteServerPropagationRequestSchema.Type;

export const AWSRouteServerPropagationRequestSchema = ResourceInputProperties;

/**
 * The AWSRouteServerPropagationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteServerPropagationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("routeserverpropagation"),
});

/**
 * The AWSRouteServerPropagationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteServerPropagationResource<
  Props = AWSRouteServerPropagationProps,
> extends ResourceDeclaration<
  typeof AWSRouteServerPropagationResourceTypeSchema.Type,
  Props
> {
  /**
   * The RouteServerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteServerId() {
    return this.readOutput(
      "RouteServerId",
      AWSRouteServerPropagationOutputsSchema.fields.RouteServerId,
    );
  }
  /**
   * The RouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteTableId() {
    return this.readOutput(
      "RouteTableId",
      AWSRouteServerPropagationOutputsSchema.fields.RouteTableId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSRouteServerPropagationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRouteServerPropagationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRouteServerPropagationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteServerPropagationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouteServerPropagationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteServerPropagationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteServerPropagationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteServerPropagationResource(fields);
}

/**
 * The AWSRouteServerPropagation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouteServerPropagation = Effect.fn("AWSRouteServerPropagation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRouteServerPropagationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSRouteServerPropagationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRouteServerPropagationResourceTypeSchema,
      {
        propsSchema: AWSRouteServerPropagationPropsSchema,
        requestSchema: AWSRouteServerPropagationRequestSchema,
        outputsSchema: AWSRouteServerPropagationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRouteServerPropagationResource =
      createAWSRouteServerPropagationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
