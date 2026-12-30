// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_](?!.*--)[a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+\\/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with aws:. You can use any of the following characters: Unicode letters, digits, whitespace, _, ., :, /, =, +, @, -, and \".",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that's 1 to 256 characters in length. You can use any of the following characters: Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AdditionalPeerNetworkCidrs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The additional CIDR blocks for the ODB peering connection.",
    }),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the ODB peering connection.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  OdbNetworkId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the ODB network.",
    }).check(
      Schema.isMinCodePoints(6),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  PeerNetworkId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the peer network.",
    }).check(
      Schema.isMinCodePoints(6),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  PeerNetworkRouteTableIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The unique identifier of the VPC route table for which a route to the ODB network is automatically created during peering connection establishment.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Tags to assign to the Odb peering connection.",
    }),
  ),
});

export type AWSOdbPeeringConnectionProps =
  typeof AWSOdbPeeringConnectionPropsSchema.Type;

export const AWSOdbPeeringConnectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "odb",
    resource: "odbpeeringconnection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["OdbNetworkId"],
        ["PeerNetworkId"],
        ["PeerNetworkRouteTableIds"],
      ],
    },
    primaryIdentifier: ["/properties/OdbPeeringConnectionArn"],
  });

export const AWSOdbPeeringConnectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOdbPeeringConnectionResourceSchema,
);

export type AWSOdbPeeringConnectionOutputs =
  typeof AWSOdbPeeringConnectionOutputsSchema.Type;

export const AWSOdbPeeringConnectionOutputsSchema = Schema.Struct({
  OdbPeeringConnectionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the ODB peering connection.",
    }),
  ),
  OdbPeeringConnectionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the ODB peering connection.",
    }),
  ),
  OdbNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the ODB network.",
    }),
  ),
  PeerNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the peer network.",
    }),
  ),
  PeerNetworkCidrs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The CIDR blocks for the ODB peering connection.",
    }),
  ),
});

export type AWSOdbPeeringConnectionRequest =
  typeof AWSOdbPeeringConnectionRequestSchema.Type;

export const AWSOdbPeeringConnectionRequestSchema = ResourceInputProperties;

/**
 * The AWSOdbPeeringConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOdbPeeringConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("odb"),
  resource: Schema.tag("odbpeeringconnection"),
});

/**
 * The AWSOdbPeeringConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOdbPeeringConnectionResource<
  Props = AWSOdbPeeringConnectionProps,
> extends ResourceDeclaration<
  typeof AWSOdbPeeringConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The OdbPeeringConnectionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OdbPeeringConnectionArn() {
    return this.readOutput(
      "OdbPeeringConnectionArn",
      Schema.requiredKey(
        AWSOdbPeeringConnectionOutputsSchema.fields.OdbPeeringConnectionArn,
      ),
    );
  }
  /**
   * The OdbPeeringConnectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OdbPeeringConnectionId() {
    return this.readOutput(
      "OdbPeeringConnectionId",
      Schema.requiredKey(
        AWSOdbPeeringConnectionOutputsSchema.fields.OdbPeeringConnectionId,
      ),
    );
  }
  /**
   * The OdbNetworkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OdbNetworkArn() {
    return this.readOutput(
      "OdbNetworkArn",
      Schema.requiredKey(
        AWSOdbPeeringConnectionOutputsSchema.fields.OdbNetworkArn,
      ),
    );
  }
  /**
   * The PeerNetworkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PeerNetworkArn() {
    return this.readOutput(
      "PeerNetworkArn",
      Schema.requiredKey(
        AWSOdbPeeringConnectionOutputsSchema.fields.PeerNetworkArn,
      ),
    );
  }
  /**
   * The PeerNetworkCidrs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PeerNetworkCidrs() {
    return this.readOutput(
      "PeerNetworkCidrs",
      Schema.requiredKey(
        AWSOdbPeeringConnectionOutputsSchema.fields.PeerNetworkCidrs,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOdbPeeringConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSOdbPeeringConnectionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOdbPeeringConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOdbPeeringConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOdbPeeringConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOdbPeeringConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOdbPeeringConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOdbPeeringConnectionResource(fields);
}

/**
 * The AWSOdbPeeringConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOdbPeeringConnection = Effect.fn("AWSOdbPeeringConnection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOdbPeeringConnectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSOdbPeeringConnectionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOdbPeeringConnectionResourceTypeSchema,
      {
        propsSchema: AWSOdbPeeringConnectionPropsSchema,
        requestSchema: AWSOdbPeeringConnectionRequestSchema,
        outputsSchema: AWSOdbPeeringConnectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOdbPeeringConnectionResource =
      createAWSOdbPeeringConnectionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
