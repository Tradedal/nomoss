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

const BgpOptions = Schema.Struct({
  PeerAsn: Schema.optionalKey(
    Schema.Number.annotate({
      description: "BGP ASN of the Route Server Peer",
      format: "int64",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4294967294),
    ),
  ),
  PeerLivenessDetection: Schema.optionalKey(
    Schema.Literals(["bfd", "bgp-keepalive"]).annotate({
      description: "BGP Liveness Detection",
    }),
  ),
}).annotate({ description: "BGP Options", identifier: "BgpOptions" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  RouteServerEndpointId: Schema.String.annotate({
    description: "Route Server Endpoint ID",
  }),
  PeerAddress: Schema.String.annotate({
    description: "IP address of the Route Server Peer",
  }),
  BgpOptions: BgpOptions,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSRouteServerPeerProps = typeof AWSRouteServerPeerPropsSchema.Type;

export const AWSRouteServerPeerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "routeserverpeer",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RouteServerEndpointId"], ["PeerAddress"], ["BgpOptions"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSRouteServerPeerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouteServerPeerResourceSchema,
);

export type AWSRouteServerPeerOutputs =
  typeof AWSRouteServerPeerOutputsSchema.Type;

export const AWSRouteServerPeerOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the Route Server Peer.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the Route Server Peer." }),
  ),
  RouteServerId: Schema.optionalKey(
    Schema.String.annotate({ description: "Route Server ID" }),
  ),
  EndpointEniId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Elastic Network Interface ID owned by the Route Server Endpoint",
    }),
  ),
  EndpointEniAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Elastic Network Interface IP address owned by the Route Server Endpoint",
    }),
  ),
  SubnetId: Schema.optionalKey(
    Schema.String.annotate({ description: "Subnet ID" }),
  ),
  VpcId: Schema.optionalKey(Schema.String.annotate({ description: "VPC ID" })),
});

export type AWSRouteServerPeerRequest =
  typeof AWSRouteServerPeerRequestSchema.Type;

export const AWSRouteServerPeerRequestSchema = ResourceInputProperties;

/**
 * The AWSRouteServerPeerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteServerPeerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("routeserverpeer"),
});

/**
 * The AWSRouteServerPeerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteServerPeerResource<
  Props = AWSRouteServerPeerProps,
> extends ResourceDeclaration<
  typeof AWSRouteServerPeerResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRouteServerPeerOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRouteServerPeerOutputsSchema.fields.Id),
    );
  }
  /**
   * The RouteServerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteServerId() {
    return this.readOutput(
      "RouteServerId",
      Schema.requiredKey(AWSRouteServerPeerOutputsSchema.fields.RouteServerId),
    );
  }
  /**
   * The EndpointEniId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointEniId() {
    return this.readOutput(
      "EndpointEniId",
      Schema.requiredKey(AWSRouteServerPeerOutputsSchema.fields.EndpointEniId),
    );
  }
  /**
   * The EndpointEniAddress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointEniAddress() {
    return this.readOutput(
      "EndpointEniAddress",
      Schema.requiredKey(
        AWSRouteServerPeerOutputsSchema.fields.EndpointEniAddress,
      ),
    );
  }
  /**
   * The SubnetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubnetId() {
    return this.readOutput(
      "SubnetId",
      Schema.requiredKey(AWSRouteServerPeerOutputsSchema.fields.SubnetId),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      Schema.requiredKey(AWSRouteServerPeerOutputsSchema.fields.VpcId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteServerPeerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRouteServerPeerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouteServerPeerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteServerPeerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouteServerPeerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteServerPeerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteServerPeerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteServerPeerResource(fields);
}

/**
 * The AWSRouteServerPeer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouteServerPeer = Effect.fn("AWSRouteServerPeer")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRouteServerPeerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRouteServerPeerPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRouteServerPeerResourceTypeSchema,
      {
        propsSchema: AWSRouteServerPeerPropsSchema,
        requestSchema: AWSRouteServerPeerRequestSchema,
        outputsSchema: AWSRouteServerPeerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRouteServerPeerResource =
      createAWSRouteServerPeerDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
