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

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DomainName: Schema.optionalKey(
    Schema.String.annotate({
      description: "This value is used to complete unqualified DNS hostnames.",
    }),
  ),
  DomainNameServers: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The IPv4 addresses of up to four domain name servers, or AmazonProvidedDNS.",
      })
      .check(Schema.isUnique()),
  ),
  NetbiosNameServers: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "The IPv4 addresses of up to four NetBIOS name servers.",
      })
      .check(Schema.isUnique()),
  ),
  NetbiosNodeType: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The NetBIOS node type (1, 2, 4, or 8).",
    }).check(Schema.isInt()),
  ),
  NtpServers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The IPv4 addresses of up to four Network Time Protocol (NTP) servers.",
    }),
  ),
  Ipv6AddressPreferredLeaseTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The preferred Lease Time for ipV6 address in seconds.",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Any tags assigned to the DHCP options set.",
    }),
  ),
});

export type AWSDHCPOptionsProps = typeof AWSDHCPOptionsPropsSchema.Type;

export const AWSDHCPOptionsResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "ec2",
    resource: "dhcpoptions",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["NetbiosNameServers"],
        ["NetbiosNodeType"],
        ["NtpServers"],
        ["DomainName"],
        ["DomainNameServers"],
        ["Ipv6AddressPreferredLeaseTime"],
      ],
    },
    primaryIdentifier: ["/properties/DhcpOptionsId"],
  },
);

export const AWSDHCPOptionsPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDHCPOptionsResourceSchema,
);

export type AWSDHCPOptionsOutputs = typeof AWSDHCPOptionsOutputsSchema.Type;

export const AWSDHCPOptionsOutputsSchema = Schema.Struct({
  DhcpOptionsId: Schema.optionalKey(Schema.String),
});

export type AWSDHCPOptionsRequest = typeof AWSDHCPOptionsRequestSchema.Type;

export const AWSDHCPOptionsRequestSchema = ResourceInputProperties;

/**
 * The AWSDHCPOptionsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDHCPOptionsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("dhcpoptions"),
});

/**
 * The AWSDHCPOptionsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDHCPOptionsResource<
  Props = AWSDHCPOptionsProps,
> extends ResourceDeclaration<
  typeof AWSDHCPOptionsResourceTypeSchema.Type,
  Props
> {
  /**
   * The DhcpOptionsId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DhcpOptionsId() {
    return this.readOutput(
      "DhcpOptionsId",
      Schema.requiredKey(AWSDHCPOptionsOutputsSchema.fields.DhcpOptionsId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDHCPOptionsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDHCPOptionsOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDHCPOptionsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDHCPOptionsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDHCPOptionsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDHCPOptionsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDHCPOptionsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDHCPOptionsResource(fields);
}

/**
 * The AWSDHCPOptions function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDHCPOptions = Effect.fn("AWSDHCPOptions")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDHCPOptionsProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDHCPOptionsPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDHCPOptionsResourceTypeSchema,
    {
      propsSchema: AWSDHCPOptionsPropsSchema,
      requestSchema: AWSDHCPOptionsRequestSchema,
      outputsSchema: AWSDHCPOptionsOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDHCPOptionsResource = createAWSDHCPOptionsDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
