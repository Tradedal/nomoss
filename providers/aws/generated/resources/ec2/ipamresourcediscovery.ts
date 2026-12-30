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

const IpamOperatingRegion = Schema.Struct({
  RegionName: Schema.String.annotate({
    description: "The name of the region.",
  }),
}).annotate({
  description:
    "The regions IPAM Resource Discovery is enabled for. Allows for monitoring.",
  identifier: "IpamOperatingRegion",
});

const IpamResourceDiscoveryOrganizationalUnitExclusion = Schema.Struct({
  OrganizationsEntityPath: Schema.String.annotate({
    description:
      "An AWS Organizations entity path. Build the path for the OU(s) using AWS Organizations IDs separated by a '/'. Include all child OUs by ending the path with '/*'.",
  }).check(Schema.isMinLength(1)),
}).annotate({
  description:
    "If your IPAM is integrated with AWS Organizations and you add an organizational unit (OU) exclusion, IPAM will not manage the IP addresses in accounts in that OU exclusion.",
  identifier: "IpamResourceDiscoveryOrganizationalUnitExclusion",
});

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
  OperatingRegions: Schema.optionalKey(
    Schema.Array(IpamOperatingRegion)
      .annotate({
        description:
          "The regions Resource Discovery is enabled for. Allows resource discoveries to be created in these regions, as well as enabling monitoring",
      })
      .check(Schema.isUnique()),
  ),
  Description: Schema.optionalKey(Schema.String),
  OrganizationalUnitExclusions: Schema.optionalKey(
    Schema.Array(IpamResourceDiscoveryOrganizationalUnitExclusion)
      .annotate({
        description:
          "A set of organizational unit (OU) exclusions for this resource.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSIPAMResourceDiscoveryProps =
  typeof AWSIPAMResourceDiscoveryPropsSchema.Type;

export const AWSIPAMResourceDiscoveryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "ipamresourcediscovery",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/IpamResourceDiscoveryId"],
  });

export const AWSIPAMResourceDiscoveryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIPAMResourceDiscoveryResourceSchema,
);

export type AWSIPAMResourceDiscoveryOutputs =
  typeof AWSIPAMResourceDiscoveryOutputsSchema.Type;

export const AWSIPAMResourceDiscoveryOutputsSchema = Schema.Struct({
  IpamResourceDiscoveryId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the IPAM Pool." }),
  ),
  IpamResourceDiscoveryArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (Arn) for the Resource Discovery.",
    }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Owner Account ID of the Resource Discovery",
    }),
  ),
  IpamResourceDiscoveryRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The region the resource discovery is setup in. ",
    }),
  ),
  IsDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines whether or not address space from this pool is publicly advertised. Must be set if and only if the pool is IPv6.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of this Resource Discovery.",
    }),
  ),
});

export type AWSIPAMResourceDiscoveryRequest =
  typeof AWSIPAMResourceDiscoveryRequestSchema.Type;

export const AWSIPAMResourceDiscoveryRequestSchema = ResourceInputProperties;

/**
 * The AWSIPAMResourceDiscoveryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPAMResourceDiscoveryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ipamresourcediscovery"),
});

/**
 * The AWSIPAMResourceDiscoveryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPAMResourceDiscoveryResource<
  Props = AWSIPAMResourceDiscoveryProps,
> extends ResourceDeclaration<
  typeof AWSIPAMResourceDiscoveryResourceTypeSchema.Type,
  Props
> {
  /**
   * The IpamResourceDiscoveryId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamResourceDiscoveryId() {
    return this.readOutput(
      "IpamResourceDiscoveryId",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryOutputsSchema.fields.IpamResourceDiscoveryId,
      ),
    );
  }
  /**
   * The IpamResourceDiscoveryArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamResourceDiscoveryArn() {
    return this.readOutput(
      "IpamResourceDiscoveryArn",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryOutputsSchema.fields.IpamResourceDiscoveryArn,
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
      Schema.requiredKey(AWSIPAMResourceDiscoveryOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The IpamResourceDiscoveryRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamResourceDiscoveryRegion() {
    return this.readOutput(
      "IpamResourceDiscoveryRegion",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryOutputsSchema.fields
          .IpamResourceDiscoveryRegion,
      ),
    );
  }
  /**
   * The IsDefault getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsDefault() {
    return this.readOutput(
      "IsDefault",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryOutputsSchema.fields.IsDefault,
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
      Schema.requiredKey(AWSIPAMResourceDiscoveryOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSIPAMResourceDiscoveryOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIPAMResourceDiscoveryOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIPAMResourceDiscoveryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPAMResourceDiscoveryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIPAMResourceDiscoveryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPAMResourceDiscoveryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPAMResourceDiscoveryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPAMResourceDiscoveryResource(fields);
}

/**
 * The AWSIPAMResourceDiscovery function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPAMResourceDiscovery = Effect.fn("AWSIPAMResourceDiscovery")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIPAMResourceDiscoveryProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSIPAMResourceDiscoveryPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIPAMResourceDiscoveryResourceTypeSchema,
      {
        propsSchema: AWSIPAMResourceDiscoveryPropsSchema,
        requestSchema: AWSIPAMResourceDiscoveryRequestSchema,
        outputsSchema: AWSIPAMResourceDiscoveryOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIPAMResourceDiscoveryResource =
      createAWSIPAMResourceDiscoveryDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
