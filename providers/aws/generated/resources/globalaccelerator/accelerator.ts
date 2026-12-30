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
  new globalThis.RegExp("^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{0,64}$", "u"),
);

const IpAddress = Schema.String.annotate({
  description: "An IPV4 address",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$",
    identifier: "IpAddress",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "Key of the tag. Value can be 1 to 127 characters.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description: "Value for the tag. Value can be 1 to 255 characters.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "Tag is a key-value pair associated with accelerator.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of accelerator." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  IpAddressType: Schema.optionalKey(
    Schema.Literals(["IPV4", "DUAL_STACK"]).annotate({
      description: "IP Address type.",
    }),
  ),
  IpAddresses: Schema.optionalKey(
    Schema.Array(IpAddress).annotate({
      description: "The IP addresses from BYOIP Prefix pool.",
    }),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether an accelerator is enabled. The value is true or false.",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSAcceleratorProps = typeof AWSAcceleratorPropsSchema.Type;

export const AWSAcceleratorResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "globalaccelerator",
    resource: "accelerator",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AcceleratorArn"],
  },
);

export const AWSAcceleratorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAcceleratorResourceSchema,
);

export type AWSAcceleratorOutputs = typeof AWSAcceleratorOutputsSchema.Type;

export const AWSAcceleratorOutputsSchema = Schema.Struct({
  AcceleratorArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the accelerator.",
    }),
  ),
  DnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Domain Name System (DNS) name that Global Accelerator creates that points to your accelerator's static IPv4 addresses.",
    }),
  ),
  Ipv4Addresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The IPv4 addresses assigned to the accelerator.",
    }),
  ),
  Ipv6Addresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The IPv6 addresses assigned if the accelerator is dualstack",
    }),
  ),
  DualStackDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Domain Name System (DNS) name that Global Accelerator creates that points to your accelerator's static IPv4 and IPv6 addresses.",
    }),
  ),
});

export type AWSAcceleratorRequest = typeof AWSAcceleratorRequestSchema.Type;

export const AWSAcceleratorRequestSchema = ResourceInputProperties;

/**
 * The AWSAcceleratorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAcceleratorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("globalaccelerator"),
  resource: Schema.tag("accelerator"),
});

/**
 * The AWSAcceleratorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAcceleratorResource<
  Props = AWSAcceleratorProps,
> extends ResourceDeclaration<
  typeof AWSAcceleratorResourceTypeSchema.Type,
  Props
> {
  /**
   * The AcceleratorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AcceleratorArn() {
    return this.readOutput(
      "AcceleratorArn",
      Schema.requiredKey(AWSAcceleratorOutputsSchema.fields.AcceleratorArn),
    );
  }
  /**
   * The DnsName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DnsName() {
    return this.readOutput(
      "DnsName",
      Schema.requiredKey(AWSAcceleratorOutputsSchema.fields.DnsName),
    );
  }
  /**
   * The Ipv4Addresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Ipv4Addresses() {
    return this.readOutput(
      "Ipv4Addresses",
      Schema.requiredKey(AWSAcceleratorOutputsSchema.fields.Ipv4Addresses),
    );
  }
  /**
   * The Ipv6Addresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Ipv6Addresses() {
    return this.readOutput(
      "Ipv6Addresses",
      Schema.requiredKey(AWSAcceleratorOutputsSchema.fields.Ipv6Addresses),
    );
  }
  /**
   * The DualStackDnsName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DualStackDnsName() {
    return this.readOutput(
      "DualStackDnsName",
      Schema.requiredKey(AWSAcceleratorOutputsSchema.fields.DualStackDnsName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAcceleratorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAcceleratorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAcceleratorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAcceleratorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAcceleratorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAcceleratorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAcceleratorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAcceleratorResource(fields);
}

/**
 * The AWSAccelerator function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccelerator = Effect.fn("AWSAccelerator")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAcceleratorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAcceleratorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAcceleratorResourceTypeSchema,
    {
      propsSchema: AWSAcceleratorPropsSchema,
      requestSchema: AWSAcceleratorRequestSchema,
      outputsSchema: AWSAcceleratorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAcceleratorResource = createAWSAcceleratorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
