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
  new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[a-z-]*:directconnect::[0-9]{12}:dx-gateway\\/)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[\\w \\-_,\\/]{1,100}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[a-z-]*:ec2:[a-z0-9-]+:[0-9]{12}:vpn-gateway\\/)?vgw-[a-zA-Z0-9]{8,32}$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:directconnect:[a-z0-9-]+:[0-9]{12}:dxvif\\/dxvif-[a-z0-9]{8}$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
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
  AllocatePrivateVirtualInterfaceRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the role to allocate the private virtual interface. Needs directconnect:AllocatePrivateVirtualInterface permissions and tag permissions if applicable.",
    }).check(resourcePattern_7),
  ),
  DirectConnectGatewayId: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description: "The ID or ARN of the Direct Connect gateway.",
      }).check(resourcePattern_8),
      Schema.String.annotate({
        description: "The ID or ARN of the Direct Connect gateway.",
      }).check(resourcePattern_8),
    ]),
  ),
  EnableSiteLink: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether to enable or disable SiteLink.",
    }),
  ),
  VirtualInterfaceName: Schema.String.annotate({
    description:
      "The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).",
  }).check(resourcePattern_9),
  Vlan: Schema.Number.annotate({ description: "The ID of the VLAN." }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(4095),
  ),
  VirtualGatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID or ARN of the virtual private gateway.",
    }).check(resourcePattern_10),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags associated with the private virtual interface.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  Mtu: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.",
    }).check(Schema.isInt()),
  ),
});

export type AWSPrivateVirtualInterfaceProps =
  typeof AWSPrivateVirtualInterfacePropsSchema.Type;

export const AWSPrivateVirtualInterfaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "directconnect",
    resource: "privatevirtualinterface",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["AllocatePrivateVirtualInterfaceRoleArn"],
        ["DirectConnectGatewayId"],
        ["VirtualGatewayId"],
        ["Vlan"],
      ],
    },
    primaryIdentifier: ["/properties/VirtualInterfaceArn"],
  });

export const AWSPrivateVirtualInterfacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPrivateVirtualInterfaceResourceSchema,
);

export type AWSPrivateVirtualInterfaceOutputs =
  typeof AWSPrivateVirtualInterfaceOutputsSchema.Type;

export const AWSPrivateVirtualInterfaceOutputsSchema = Schema.Struct({
  VirtualInterfaceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the virtual interface.",
    }).check(resourcePattern_11),
  ),
  VirtualInterfaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the virtual interface.",
    }).check(resourcePattern_12),
  ),
});

export type AWSPrivateVirtualInterfaceRequest =
  typeof AWSPrivateVirtualInterfaceRequestSchema.Type;

export const AWSPrivateVirtualInterfaceRequestSchema = ResourceInputProperties;

/**
 * The AWSPrivateVirtualInterfaceRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSPrivateVirtualInterfaceRelationshipIssues = [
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
  {
    propertyPath: ["DirectConnectGatewayId"],
    sourceType: "AWS::DirectConnect::DirectConnectGateway",
    sourceProperties: [["DirectConnectGatewayId"], ["DirectConnectGatewayArn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSPrivateVirtualInterfaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPrivateVirtualInterfaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("directconnect"),
  resource: Schema.tag("privatevirtualinterface"),
});

/**
 * The AWSPrivateVirtualInterfaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPrivateVirtualInterfaceResource<
  Props = AWSPrivateVirtualInterfaceProps,
> extends ResourceDeclaration<
  typeof AWSPrivateVirtualInterfaceResourceTypeSchema.Type,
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
        AWSPrivateVirtualInterfaceOutputsSchema.fields.VirtualInterfaceArn,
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
        AWSPrivateVirtualInterfaceOutputsSchema.fields.VirtualInterfaceId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPrivateVirtualInterfaceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPrivateVirtualInterfaceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPrivateVirtualInterfaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPrivateVirtualInterfaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPrivateVirtualInterfaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPrivateVirtualInterfaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPrivateVirtualInterfaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPrivateVirtualInterfaceResource(fields);
}

/**
 * The AWSPrivateVirtualInterface function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPrivateVirtualInterface = Effect.fn(
  "AWSPrivateVirtualInterface",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPrivateVirtualInterfaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSPrivateVirtualInterfacePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPrivateVirtualInterfaceResourceTypeSchema,
    {
      propsSchema: AWSPrivateVirtualInterfacePropsSchema,
      requestSchema: AWSPrivateVirtualInterfaceRequestSchema,
      outputsSchema: AWSPrivateVirtualInterfaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPrivateVirtualInterfaceResource =
    createAWSPrivateVirtualInterfaceDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
