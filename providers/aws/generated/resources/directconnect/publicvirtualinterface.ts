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
  new globalThis.RegExp("^dxpeer-[a-z0-9]{8}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[A-Za-z0-9\\\\!\"#$%&'()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~]{6,80}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(ipv4)|(ipv6)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-fA-F:.]+\\/[0-9]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[1-9][0-9]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^((arn:aws[a-z-]*:directconnect:[a-z0-9-]+:[0-9]{12}:(dxcon\\/dxcon|dxlag\\/dxlag))|dx(con|lag))-[a-z0-9A-Z]{8,21}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[\\w \\-_,\\/]{1,100}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:directconnect:[a-z0-9-]+:[0-9]{12}:dxvif\\/dxvif-[a-z0-9]{8}$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^dxvif-[a-z0-9]{8}$", "u"),
);

const BgpPeer = Schema.Struct({
  BgpPeerId: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  AuthKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximum length of 80 characters.",
    }).check(resourcePattern_2),
  ),
  AddressFamily: Schema.String.annotate({
    description: "The address family for the BGP peer.",
  }).check(resourcePattern_3),
  AmazonAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP address assigned to the Amazon interface.",
    }).check(resourcePattern_4),
  ),
  Asn: Schema.String.annotate({
    description:
      "The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.",
  }).check(resourcePattern_5),
  CustomerAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP address assigned to the customer interface.",
    }).check(resourcePattern_4),
  ),
}).annotate({
  description: "Information about a BGP peer.",
  identifier: "BgpPeer",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  BgpPeers: Schema.Array(BgpPeer)
    .annotate({
      description: "The BGP peers configured on this virtual interface.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(2), Schema.isUnique()),
  ConnectionId: Schema.Union([
    Schema.String.annotate({
      description: "The ID or ARN of the connection or LAG.",
    }).check(resourcePattern_6),
    Schema.String.annotate({
      description: "The ID or ARN of the connection or LAG.",
    }).check(resourcePattern_6),
    Schema.String.annotate({
      description: "The ID or ARN of the connection or LAG.",
    }).check(resourcePattern_6),
    Schema.String.annotate({
      description: "The ID or ARN of the connection or LAG.",
    }).check(resourcePattern_6),
  ]),
  RouteFilterPrefixes: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          "A CIDR block for the advertised route. An IPv6 CIDR must use /64 or shorter.",
      }).check(resourcePattern_4),
    )
      .annotate({
        description:
          "The routes to be advertised to the AWS network in this region.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  VirtualInterfaceName: Schema.String.annotate({
    description:
      "The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).",
  }).check(resourcePattern_7),
  Vlan: Schema.Number.annotate({ description: "The ID of the VLAN." }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(4095),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags associated with the public virtual interface.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  AllocatePublicVirtualInterfaceRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the role to allocate the public virtual interface. Needs directconnect:AllocatePublicVirtualInterface permissions and tag permissions if applicable.",
    }).check(resourcePattern_8),
  ),
});

export type AWSPublicVirtualInterfaceProps =
  typeof AWSPublicVirtualInterfacePropsSchema.Type;

export const AWSPublicVirtualInterfaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "directconnect",
    resource: "publicvirtualinterface",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["AllocatePublicVirtualInterfaceRoleArn"],
        ["RouteFilterPrefixes"],
        ["Vlan"],
      ],
    },
    primaryIdentifier: ["/properties/VirtualInterfaceArn"],
  });

export const AWSPublicVirtualInterfacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPublicVirtualInterfaceResourceSchema,
);

export type AWSPublicVirtualInterfaceOutputs =
  typeof AWSPublicVirtualInterfaceOutputsSchema.Type;

export const AWSPublicVirtualInterfaceOutputsSchema = Schema.Struct({
  VirtualInterfaceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the virtual interface.",
    }).check(resourcePattern_9),
  ),
  VirtualInterfaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the virtual interface.",
    }).check(resourcePattern_10),
  ),
});

export type AWSPublicVirtualInterfaceRequest =
  typeof AWSPublicVirtualInterfaceRequestSchema.Type;

export const AWSPublicVirtualInterfaceRequestSchema = ResourceInputProperties;

/**
 * The AWSPublicVirtualInterfaceRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSPublicVirtualInterfaceRelationshipIssues = [
  {
    propertyPath: ["ConnectionId"],
    sourceType: "AWS::DirectConnect::Connection",
    sourceProperties: [["ConnectionId"], ["ConnectionArn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["ConnectionId"],
    sourceType: "AWS::DirectConnect::Lag",
    sourceProperties: [["LagId"], ["LagArn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSPublicVirtualInterfaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPublicVirtualInterfaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("directconnect"),
  resource: Schema.tag("publicvirtualinterface"),
});

/**
 * The AWSPublicVirtualInterfaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPublicVirtualInterfaceResource<
  Props = AWSPublicVirtualInterfaceProps,
> extends ResourceDeclaration<
  typeof AWSPublicVirtualInterfaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The VirtualInterfaceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VirtualInterfaceArn() {
    return this.readOutput(
      "VirtualInterfaceArn",
      Schema.requiredKey(
        AWSPublicVirtualInterfaceOutputsSchema.fields.VirtualInterfaceArn,
      ),
    );
  }
  /**
   * The VirtualInterfaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VirtualInterfaceId() {
    return this.readOutput(
      "VirtualInterfaceId",
      Schema.requiredKey(
        AWSPublicVirtualInterfaceOutputsSchema.fields.VirtualInterfaceId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPublicVirtualInterfaceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPublicVirtualInterfaceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPublicVirtualInterfaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPublicVirtualInterfaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPublicVirtualInterfaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPublicVirtualInterfaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPublicVirtualInterfaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPublicVirtualInterfaceResource(fields);
}

/**
 * The AWSPublicVirtualInterface function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPublicVirtualInterface = Effect.fn("AWSPublicVirtualInterface")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPublicVirtualInterfaceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSPublicVirtualInterfacePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPublicVirtualInterfaceResourceTypeSchema,
      {
        propsSchema: AWSPublicVirtualInterfacePropsSchema,
        requestSchema: AWSPublicVirtualInterfaceRequestSchema,
        outputsSchema: AWSPublicVirtualInterfaceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPublicVirtualInterfaceResource =
      createAWSPublicVirtualInterfaceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
