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
  new globalThis.RegExp("^(?!aws:.*)", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  LocalGatewayVirtualInterfaceGroupId: Schema.String.annotate({
    description: "The ID of the virtual interface group",
  }),
  OutpostLagId: Schema.String.annotate({ description: "The Outpost LAG ID." }),
  Vlan: Schema.Number.annotate({ description: "The ID of the VLAN." }).check(
    Schema.isInt(),
  ),
  LocalAddress: Schema.String.annotate({ description: "The local address." }),
  PeerAddress: Schema.String.annotate({ description: "The peer address." }),
  PeerBgpAsn: Schema.optionalKey(
    Schema.Number.annotate({ description: "The peer BGP ASN." }).check(
      Schema.isInt(),
    ),
  ),
  PeerBgpAsnExtended: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The extended 32-bit ASN of the BGP peer for use with larger ASN values.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSLocalGatewayVirtualInterfaceProps =
  typeof AWSLocalGatewayVirtualInterfacePropsSchema.Type;

export const AWSLocalGatewayVirtualInterfaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "localgatewayvirtualinterface",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["LocalGatewayVirtualInterfaceGroupId"],
        ["OutpostLagId"],
        ["Vlan"],
        ["LocalAddress"],
        ["PeerAddress"],
        ["PeerBgpAsn"],
        ["PeerBgpAsnExtended"],
      ],
    },
    primaryIdentifier: ["/properties/LocalGatewayVirtualInterfaceId"],
  });

export const AWSLocalGatewayVirtualInterfacePropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSLocalGatewayVirtualInterfaceResourceSchema,
  );

export type AWSLocalGatewayVirtualInterfaceOutputs =
  typeof AWSLocalGatewayVirtualInterfaceOutputsSchema.Type;

export const AWSLocalGatewayVirtualInterfaceOutputsSchema = Schema.Struct({
  LocalGatewayVirtualInterfaceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the virtual interface" }),
  ),
  LocalGatewayId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the local gateway" }),
  ),
  LocalBgpAsn: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The Autonomous System Number(ASN) for the local Border Gateway Protocol (BGP)",
    }).check(Schema.isInt()),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon Web Services account that owns the local gateway virtual interface group",
    }),
  ),
  ConfigurationState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current state of the local gateway virtual interface",
    }),
  ),
});

export type AWSLocalGatewayVirtualInterfaceRequest =
  typeof AWSLocalGatewayVirtualInterfaceRequestSchema.Type;

export const AWSLocalGatewayVirtualInterfaceRequestSchema =
  ResourceInputProperties;

/**
 * The AWSLocalGatewayVirtualInterfaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocalGatewayVirtualInterfaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("localgatewayvirtualinterface"),
});

/**
 * The AWSLocalGatewayVirtualInterfaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocalGatewayVirtualInterfaceResource<
  Props = AWSLocalGatewayVirtualInterfaceProps,
> extends ResourceDeclaration<
  typeof AWSLocalGatewayVirtualInterfaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocalGatewayVirtualInterfaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayVirtualInterfaceId() {
    return this.readOutput(
      "LocalGatewayVirtualInterfaceId",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceOutputsSchema.fields
          .LocalGatewayVirtualInterfaceId,
      ),
    );
  }
  /**
   * The LocalGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayId() {
    return this.readOutput(
      "LocalGatewayId",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceOutputsSchema.fields.LocalGatewayId,
      ),
    );
  }
  /**
   * The LocalBgpAsn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalBgpAsn() {
    return this.readOutput(
      "LocalBgpAsn",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceOutputsSchema.fields.LocalBgpAsn,
      ),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceOutputsSchema.fields.OwnerId,
      ),
    );
  }
  /**
   * The ConfigurationState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationState() {
    return this.readOutput(
      "ConfigurationState",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceOutputsSchema.fields.ConfigurationState,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSLocalGatewayVirtualInterfaceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLocalGatewayVirtualInterfaceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLocalGatewayVirtualInterfaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocalGatewayVirtualInterfaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSLocalGatewayVirtualInterfaceResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocalGatewayVirtualInterfaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocalGatewayVirtualInterfaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocalGatewayVirtualInterfaceResource(fields);
}

/**
 * The AWSLocalGatewayVirtualInterface function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocalGatewayVirtualInterface = Effect.fn(
  "AWSLocalGatewayVirtualInterface",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLocalGatewayVirtualInterfaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLocalGatewayVirtualInterfacePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLocalGatewayVirtualInterfaceResourceTypeSchema,
    {
      propsSchema: AWSLocalGatewayVirtualInterfacePropsSchema,
      requestSchema: AWSLocalGatewayVirtualInterfaceRequestSchema,
      outputsSchema: AWSLocalGatewayVirtualInterfaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLocalGatewayVirtualInterfaceResource =
    createAWSLocalGatewayVirtualInterfaceDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
