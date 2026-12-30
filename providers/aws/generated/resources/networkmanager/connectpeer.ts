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
  PeerAsn: Schema.optionalKey(Schema.Finite),
}).annotate({ description: "Bgp options", identifier: "BgpOptions" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  PeerAddress: Schema.String.annotate({
    description: "The IP address of the Connect peer.",
  }),
  CoreNetworkAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP address of a core network.",
    }),
  ),
  BgpOptions: Schema.optionalKey(BgpOptions),
  InsideCidrBlocks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The inside IP addresses used for a Connect peer configuration.",
    }),
  ),
  ConnectAttachmentId: Schema.String.annotate({
    description: "The ID of the attachment to connect.",
  }),
  SubnetArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The subnet ARN for the connect peer.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

const TunnelProtocol = Schema.String.annotate({
  description: "The protocol used for a Connect peer configuration.",
  identifier: "TunnelProtocol",
});

const ConnectPeerBgpConfiguration = Schema.Struct({
  CoreNetworkAsn: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The ASN of the Coret Network.",
    }).check(Schema.isFinite()),
  ),
  PeerAsn: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The ASN of the Connect peer.",
    }).check(Schema.isFinite()),
  ),
  CoreNetworkAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "The address of a core network." }),
  ),
  PeerAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address of a core network Connect peer.",
    }),
  ),
}).annotate({
  description: "Bgp configuration for connect peer",
  identifier: "ConnectPeerBgpConfiguration",
});

const ConnectPeerConfiguration = Schema.Struct({
  CoreNetworkAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP address of a core network.",
    }),
  ),
  PeerAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP address of the Connect peer.",
    }),
  ),
  InsideCidrBlocks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The inside IP addresses used for a Connect peer configuration.",
    }),
  ),
  Protocol: Schema.optionalKey(TunnelProtocol),
  BgpConfigurations: Schema.optionalKey(
    Schema.Array(ConnectPeerBgpConfiguration),
  ),
}).annotate({ identifier: "ConnectPeerConfiguration" });

export type AWSConnectPeerProps = typeof AWSConnectPeerPropsSchema.Type;

export const AWSConnectPeerResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "networkmanager",
    resource: "connectpeer",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["PeerAddress"],
        ["CoreNetworkAddress"],
        ["BgpOptions"],
        ["InsideCidrBlocks"],
        ["ConnectAttachmentId"],
        ["SubnetArn"],
      ],
    },
    primaryIdentifier: ["/properties/ConnectPeerId"],
  },
);

export const AWSConnectPeerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConnectPeerResourceSchema,
);

export type AWSConnectPeerOutputs = typeof AWSConnectPeerOutputsSchema.Type;

export const AWSConnectPeerOutputsSchema = Schema.Struct({
  ConnectPeerId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the Connect peer." }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "State of the connect peer." }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Connect peer creation time." }),
  ),
  Configuration: Schema.optionalKey(ConnectPeerConfiguration),
  CoreNetworkId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the core network." }),
  ),
  EdgeLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Connect peer Regions where edges are located.",
    }),
  ),
  LastModificationErrors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Errors from the last modification of the connect peer.",
    }),
  ),
});

export type AWSConnectPeerRequest = typeof AWSConnectPeerRequestSchema.Type;

export const AWSConnectPeerRequestSchema = ResourceInputProperties;

/**
 * The AWSConnectPeerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectPeerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("connectpeer"),
});

/**
 * The AWSConnectPeerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectPeerResource<
  Props = AWSConnectPeerProps,
> extends ResourceDeclaration<
  typeof AWSConnectPeerResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectPeerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectPeerId() {
    return this.readOutput(
      "ConnectPeerId",
      Schema.requiredKey(AWSConnectPeerOutputsSchema.fields.ConnectPeerId),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSConnectPeerOutputsSchema.fields.State),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSConnectPeerOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Configuration getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Configuration() {
    return this.readOutput(
      "Configuration",
      Schema.requiredKey(AWSConnectPeerOutputsSchema.fields.Configuration),
    );
  }
  /**
   * The CoreNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CoreNetworkId() {
    return this.readOutput(
      "CoreNetworkId",
      Schema.requiredKey(AWSConnectPeerOutputsSchema.fields.CoreNetworkId),
    );
  }
  /**
   * The EdgeLocation getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EdgeLocation() {
    return this.readOutput(
      "EdgeLocation",
      Schema.requiredKey(AWSConnectPeerOutputsSchema.fields.EdgeLocation),
    );
  }
  /**
   * The LastModificationErrors getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModificationErrors() {
    return this.readOutput(
      "LastModificationErrors",
      Schema.requiredKey(
        AWSConnectPeerOutputsSchema.fields.LastModificationErrors,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectPeerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectPeerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectPeerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectPeerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectPeerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectPeerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectPeerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectPeerResource(fields);
}

/**
 * The AWSConnectPeer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnectPeer = Effect.fn("AWSConnectPeer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectPeerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectPeerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectPeerResourceTypeSchema,
    {
      propsSchema: AWSConnectPeerPropsSchema,
      requestSchema: AWSConnectPeerRequestSchema,
      outputsSchema: AWSConnectPeerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectPeerResource = createAWSConnectPeerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
