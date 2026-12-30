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

const TransitGatewayAttachmentBgpConfiguration = Schema.Struct({
  TransitGatewayAsn: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The transit gateway Autonomous System Number (ASN).",
    }).check(Schema.isFinite()),
  ),
  PeerAsn: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The peer Autonomous System Number (ASN).",
    }).check(Schema.isFinite()),
  ),
  TransitGatewayAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The interior BGP peer IP address for the transit gateway.",
    }),
  ),
  PeerAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The interior BGP peer IP address for the appliance.",
    }),
  ),
  BgpStatus: Schema.optionalKey(
    Schema.String.annotate({ description: "The BGP status." }),
  ),
}).annotate({ identifier: "TransitGatewayAttachmentBgpConfiguration" });

const TransitGatewayConnectPeerConfiguration = Schema.Struct({
  TransitGatewayAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Connect peer IP address on the transit gateway side of the tunnel.",
    }),
  ),
  PeerAddress: Schema.String.annotate({
    description:
      "The peer IP address (GRE outer IP address) on the appliance side of the Connect peer.",
  }),
  InsideCidrBlocks: Schema.Array(Schema.String).annotate({
    description: "The range of interior BGP peer IP addresses.",
  }),
  Protocol: Schema.optionalKey(
    Schema.String.annotate({ description: "The tunnel protocol." }),
  ),
  BgpConfigurations: Schema.optionalKey(
    Schema.Array(TransitGatewayAttachmentBgpConfiguration).annotate({
      description: "The BGP configuration details.",
    }),
  ),
}).annotate({ identifier: "TransitGatewayConnectPeerConfiguration" });

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of the tag. Constraints: Tag values are case-sensitive and accept a maximum of 256 Unicode characters.",
    }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key of the tag. Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with aws: .",
    }),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  TransitGatewayAttachmentId: Schema.String.annotate({
    description: "The ID of the Connect attachment.",
  }),
  ConnectPeerConfiguration: TransitGatewayConnectPeerConfiguration,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags for the Connect Peer.",
    }),
  ),
});

export type AWSTransitGatewayConnectPeerProps =
  typeof AWSTransitGatewayConnectPeerPropsSchema.Type;

export const AWSTransitGatewayConnectPeerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewayconnectpeer",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["TransitGatewayAttachmentId"],
        ["ConnectPeerConfiguration"],
        ["ConnectPeerConfiguration", "PeerAddress"],
        ["ConnectPeerConfiguration", "InsideCidrBlocks"],
        ["ConnectPeerConfiguration", "TransitGatewayAddress"],
        ["ConnectPeerConfiguration", "BgpConfigurations", "*", "PeerAsn"],
      ],
    },
    primaryIdentifier: ["/properties/TransitGatewayConnectPeerId"],
  });

export const AWSTransitGatewayConnectPeerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTransitGatewayConnectPeerResourceSchema,
);

export type AWSTransitGatewayConnectPeerOutputs =
  typeof AWSTransitGatewayConnectPeerOutputsSchema.Type;

export const AWSTransitGatewayConnectPeerOutputsSchema = Schema.Struct({
  TransitGatewayConnectPeerId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the Connect peer." }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of the Connect peer." }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The creation time." }),
  ),
});

export type AWSTransitGatewayConnectPeerRequest =
  typeof AWSTransitGatewayConnectPeerRequestSchema.Type;

export const AWSTransitGatewayConnectPeerRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTransitGatewayConnectPeerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayConnectPeerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("transitgatewayconnectpeer"),
});

/**
 * The AWSTransitGatewayConnectPeerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayConnectPeerResource<
  Props = AWSTransitGatewayConnectPeerProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayConnectPeerResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayConnectPeerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayConnectPeerId() {
    return this.readOutput(
      "TransitGatewayConnectPeerId",
      Schema.requiredKey(
        AWSTransitGatewayConnectPeerOutputsSchema.fields
          .TransitGatewayConnectPeerId,
      ),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(
        AWSTransitGatewayConnectPeerOutputsSchema.fields.State,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSTransitGatewayConnectPeerOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTransitGatewayConnectPeerOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayConnectPeerOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayConnectPeerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayConnectPeerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayConnectPeerResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayConnectPeerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayConnectPeerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayConnectPeerResource(fields);
}

/**
 * The AWSTransitGatewayConnectPeer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayConnectPeer = Effect.fn(
  "AWSTransitGatewayConnectPeer",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayConnectPeerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayConnectPeerPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayConnectPeerResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayConnectPeerPropsSchema,
      requestSchema: AWSTransitGatewayConnectPeerRequestSchema,
      outputsSchema: AWSTransitGatewayConnectPeerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayConnectPeerResource =
    createAWSTransitGatewayConnectPeerDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
