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
  DestinationCidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description: "The CIDR block used for destination matches.",
    }),
  ),
  LocalGatewayRouteTableId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the local gateway route table.",
    }),
  ),
  LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the virtual interface group.",
    }),
  ),
  NetworkInterfaceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the network interface." }),
  ),
});

export type AWSLocalGatewayRouteProps =
  typeof AWSLocalGatewayRoutePropsSchema.Type;

export const AWSLocalGatewayRouteResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "localgatewayroute",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DestinationCidrBlock"], ["LocalGatewayRouteTableId"]],
    },
    primaryIdentifier: [
      "/properties/DestinationCidrBlock",
      "/properties/LocalGatewayRouteTableId",
    ],
  });

export const AWSLocalGatewayRoutePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocalGatewayRouteResourceSchema,
);

export type AWSLocalGatewayRouteOutputs =
  typeof AWSLocalGatewayRouteOutputsSchema.Type;

export const AWSLocalGatewayRouteOutputsSchema = Schema.Struct({
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of the route." }),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ description: "The route type." }),
  ),
  DestinationCidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description: "The CIDR block used for destination matches.",
    }),
  ),
  LocalGatewayRouteTableId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the local gateway route table.",
    }),
  ),
});

export type AWSLocalGatewayRouteRequest =
  typeof AWSLocalGatewayRouteRequestSchema.Type;

export const AWSLocalGatewayRouteRequestSchema = ResourceInputProperties;

/**
 * The AWSLocalGatewayRouteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocalGatewayRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("localgatewayroute"),
});

/**
 * The AWSLocalGatewayRouteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocalGatewayRouteResource<
  Props = AWSLocalGatewayRouteProps,
> extends ResourceDeclaration<
  typeof AWSLocalGatewayRouteResourceTypeSchema.Type,
  Props
> {
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSLocalGatewayRouteOutputsSchema.fields.State),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSLocalGatewayRouteOutputsSchema.fields.Type),
    );
  }
  /**
   * The DestinationCidrBlock getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DestinationCidrBlock() {
    return this.readOutput(
      "DestinationCidrBlock",
      Schema.requiredKey(
        AWSLocalGatewayRouteOutputsSchema.fields.DestinationCidrBlock,
      ),
    );
  }
  /**
   * The LocalGatewayRouteTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayRouteTableId() {
    return this.readOutput(
      "LocalGatewayRouteTableId",
      Schema.requiredKey(
        AWSLocalGatewayRouteOutputsSchema.fields.LocalGatewayRouteTableId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocalGatewayRouteOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocalGatewayRouteOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocalGatewayRouteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocalGatewayRouteDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocalGatewayRouteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocalGatewayRouteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocalGatewayRouteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocalGatewayRouteResource(fields);
}

/**
 * The AWSLocalGatewayRoute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocalGatewayRoute = Effect.fn("AWSLocalGatewayRoute")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLocalGatewayRouteProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLocalGatewayRoutePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLocalGatewayRouteResourceTypeSchema,
      {
        propsSchema: AWSLocalGatewayRoutePropsSchema,
        requestSchema: AWSLocalGatewayRouteRequestSchema,
        outputsSchema: AWSLocalGatewayRouteOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLocalGatewayRouteResource =
      createAWSLocalGatewayRouteDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
