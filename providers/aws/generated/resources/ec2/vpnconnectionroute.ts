// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSVPNConnectionRouteProps =
  typeof AWSVPNConnectionRoutePropsSchema.Type;

export const AWSVPNConnectionRouteResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpnconnectionroute",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DestinationCidrBlock"], ["VpnConnectionId"]],
    },
    primaryIdentifier: [
      "/properties/DestinationCidrBlock",
      "/properties/VpnConnectionId",
    ],
  });

export const AWSVPNConnectionRoutePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DestinationCidrBlock: Schema.String.annotate({
      description:
        "The CIDR block associated with the local subnet of the customer network.",
    }),
    VpnConnectionId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpnconnection"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpnConnectionId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The ID of the VPN connection." }),
    ]),
  }),
  AWSVPNConnectionRouteResourceSchema,
);

export type AWSVPNConnectionRouteOutputs =
  typeof AWSVPNConnectionRouteOutputsSchema.Type;

export const AWSVPNConnectionRouteOutputsSchema = Schema.Struct({
  DestinationCidrBlock: Schema.String.annotate({
    description:
      "The CIDR block associated with the local subnet of the customer network.",
  }),
  VpnConnectionId: Schema.String.annotate({
    description: "The ID of the VPN connection.",
  }),
});

export type AWSVPNConnectionRouteRequest =
  typeof AWSVPNConnectionRouteRequestSchema.Type;

export const AWSVPNConnectionRouteRequestSchema = Schema.Struct({
  DestinationCidrBlock: Schema.String.annotate({
    description:
      "The CIDR block associated with the local subnet of the customer network.",
  }),
  VpnConnectionId: Schema.String.annotate({
    description: "The ID of the VPN connection.",
  }),
});

/**
 * The AWSVPNConnectionRouteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPNConnectionRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpnconnectionroute"),
});

/**
 * The AWSVPNConnectionRouteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPNConnectionRouteResource<
  Props = AWSVPNConnectionRouteProps,
> extends ResourceDeclaration<
  typeof AWSVPNConnectionRouteResourceTypeSchema.Type,
  Props
> {
  /**
   * The DestinationCidrBlock getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DestinationCidrBlock() {
    return this.readOutput(
      "DestinationCidrBlock",
      AWSVPNConnectionRouteOutputsSchema.fields.DestinationCidrBlock,
    );
  }
  /**
   * The VpnConnectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpnConnectionId() {
    return this.readOutput(
      "VpnConnectionId",
      AWSVPNConnectionRouteOutputsSchema.fields.VpnConnectionId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPNConnectionRouteOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSVPNConnectionRouteOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPNConnectionRouteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPNConnectionRouteDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPNConnectionRouteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPNConnectionRouteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPNConnectionRouteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPNConnectionRouteResource(fields);
}

/**
 * The AWSVPNConnectionRoute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPNConnectionRoute = Effect.fn("AWSVPNConnectionRoute")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVPNConnectionRouteProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVPNConnectionRoutePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVPNConnectionRouteResourceTypeSchema,
      {
        propsSchema: AWSVPNConnectionRoutePropsSchema,
        requestSchema: AWSVPNConnectionRouteRequestSchema,
        outputsSchema: AWSVPNConnectionRouteOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVPNConnectionRouteResource =
      createAWSVPNConnectionRouteDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
