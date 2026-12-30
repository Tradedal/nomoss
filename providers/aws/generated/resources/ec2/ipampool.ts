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

const Cidr = Schema.String.annotate({
  description: "Represents a single IPv4 or IPv6 CIDR",
  identifier: "Cidr",
});

const ProvisionedCidr = Schema.Struct({ Cidr: Cidr }).annotate({
  description:
    "An address space to be inserted into this pool. All allocations must be made from this address space.",
  identifier: "ProvisionedCidr",
});

const SourceResource = Schema.Struct({
  ResourceId: Schema.String,
  ResourceType: Schema.String,
  ResourceRegion: Schema.String,
  ResourceOwner: Schema.String,
}).annotate({
  description:
    "The resource associated with this pool's space. Depending on the ResourceType, setting a SourceResource changes which space can be provisioned in this pool and which types of resources can receive allocations",
  identifier: "SourceResource",
});

const ResourceInputProperties = Schema.Struct({
  AddressFamily: Schema.String.annotate({
    description:
      "The address family of the address space in this pool. Either IPv4 or IPv6.",
  }),
  AllocationMinNetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum allowed netmask length for allocations made from this pool.",
    }).check(Schema.isInt()),
  ),
  AllocationDefaultNetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The default netmask length for allocations made from this pool. This value is used when the netmask length of an allocation isn't specified.",
    }).check(Schema.isInt()),
  ),
  AllocationMaxNetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum allowed netmask length for allocations made from this pool.",
    }).check(Schema.isInt()),
  ),
  AllocationResourceTags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "When specified, an allocation will not be allowed unless a resource has a matching set of tags.",
      })
      .check(Schema.isUnique()),
  ),
  AutoImport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines what to do if IPAM discovers resources that haven't been assigned an allocation. If set to true, an allocation will be made automatically.",
    }),
  ),
  AwsService: Schema.optionalKey(
    Schema.Literals(["ec2", "global-services"]).annotate({
      description:
        "Limits which service in Amazon Web Services that the pool can be used in.",
    }),
  ),
  Description: Schema.optionalKey(Schema.String),
  IpamScopeId: Schema.String.annotate({
    description: "The Id of the scope this pool is a part of.",
  }),
  Locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The region of this pool. If not set, this will default to "None" which will disable non-custom allocations. If the locale has been specified for the source pool, this value must match.',
    }),
  ),
  ProvisionedCidrs: Schema.optionalKey(
    Schema.Array(ProvisionedCidr)
      .annotate({
        description:
          "A list of cidrs representing the address space available for allocation in this pool.",
      })
      .check(Schema.isUnique()),
  ),
  PublicIpSource: Schema.optionalKey(
    Schema.Literals(["byoip", "amazon"]).annotate({
      description:
        "The IP address source for pools in the public scope. Only used for provisioning IP address CIDRs to pools in the public scope. Default is `byoip`.",
    }),
  ),
  PubliclyAdvertisable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines whether or not address space from this pool is publicly advertised. Must be set if and only if the pool is IPv6.",
    }),
  ),
  SourceIpamPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Id of this pool's source. If set, all space provisioned in this pool must be free space provisioned in the parent pool.",
    }),
  ),
  SourceResource: Schema.optionalKey(SourceResource),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSIPAMPoolProps = typeof AWSIPAMPoolPropsSchema.Type;

export const AWSIPAMPoolResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "ipampool",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["IpamScopeId"],
      ["SourceIpamPoolId"],
      ["Locale"],
      ["AddressFamily"],
      ["PubliclyAdvertisable"],
      ["PublicIpSource"],
      ["AwsService"],
      ["SourceResource"],
    ],
  },
  primaryIdentifier: ["/properties/IpamPoolId"],
});

export const AWSIPAMPoolPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIPAMPoolResourceSchema,
);

export type AWSIPAMPoolOutputs = typeof AWSIPAMPoolOutputsSchema.Type;

export const AWSIPAMPoolOutputsSchema = Schema.Struct({
  IpamPoolId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the IPAM Pool." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the IPAM Pool.",
    }),
  ),
  IpamScopeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the scope this pool is a part of.",
    }),
  ),
  IpamScopeType: Schema.optionalKey(
    Schema.Literals(["public", "private"]).annotate({
      description:
        "Determines whether this scope contains publicly routable space or space for a private network",
    }),
  ),
  IpamArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IPAM this pool is a part of.",
    }),
  ),
  PoolDepth: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The depth of this pool in the source pool hierarchy.",
    }).check(Schema.isInt()),
  ),
  State: Schema.optionalKey(
    Schema.Literals([
      "create-in-progress",
      "create-complete",
      "modify-in-progress",
      "modify-complete",
      "delete-in-progress",
      "delete-complete",
    ]).annotate({
      description:
        'The state of this pool. This can be one of the following values: "create-in-progress", "create-complete", "modify-in-progress", "modify-complete", "delete-in-progress", or "delete-complete"',
    }),
  ),
  StateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An explanation of how the pool arrived at it current state.",
    }),
  ),
});

export type AWSIPAMPoolRequest = typeof AWSIPAMPoolRequestSchema.Type;

export const AWSIPAMPoolRequestSchema = ResourceInputProperties;

/**
 * The AWSIPAMPoolResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPAMPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ipampool"),
});

/**
 * The AWSIPAMPoolResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPAMPoolResource<
  Props = AWSIPAMPoolProps,
> extends ResourceDeclaration<
  typeof AWSIPAMPoolResourceTypeSchema.Type,
  Props
> {
  /**
   * The IpamPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamPoolId() {
    return this.readOutput(
      "IpamPoolId",
      Schema.requiredKey(AWSIPAMPoolOutputsSchema.fields.IpamPoolId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSIPAMPoolOutputsSchema.fields.Arn),
    );
  }
  /**
   * The IpamScopeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamScopeArn() {
    return this.readOutput(
      "IpamScopeArn",
      Schema.requiredKey(AWSIPAMPoolOutputsSchema.fields.IpamScopeArn),
    );
  }
  /**
   * The IpamScopeType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamScopeType() {
    return this.readOutput(
      "IpamScopeType",
      Schema.requiredKey(AWSIPAMPoolOutputsSchema.fields.IpamScopeType),
    );
  }
  /**
   * The IpamArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamArn() {
    return this.readOutput(
      "IpamArn",
      Schema.requiredKey(AWSIPAMPoolOutputsSchema.fields.IpamArn),
    );
  }
  /**
   * The PoolDepth getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PoolDepth() {
    return this.readOutput(
      "PoolDepth",
      Schema.requiredKey(AWSIPAMPoolOutputsSchema.fields.PoolDepth),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSIPAMPoolOutputsSchema.fields.State),
    );
  }
  /**
   * The StateMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateMessage() {
    return this.readOutput(
      "StateMessage",
      Schema.requiredKey(AWSIPAMPoolOutputsSchema.fields.StateMessage),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIPAMPoolOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIPAMPoolOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIPAMPoolDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPAMPoolDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIPAMPoolResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPAMPoolResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPAMPoolResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPAMPoolResource(fields);
}

/**
 * The AWSIPAMPool function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPAMPool = Effect.fn("AWSIPAMPool")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIPAMPoolProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIPAMPoolPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIPAMPoolResourceTypeSchema,
    {
      propsSchema: AWSIPAMPoolPropsSchema,
      requestSchema: AWSIPAMPoolRequestSchema,
      outputsSchema: AWSIPAMPoolOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIPAMPoolResource = createAWSIPAMPoolDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
