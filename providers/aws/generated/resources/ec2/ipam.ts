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
    "The regions IPAM is enabled for. Allows pools to be created in these regions, as well as enabling monitoring",
  identifier: "IpamOperatingRegion",
});

const IpamOrganizationalUnitExclusion = Schema.Struct({
  OrganizationsEntityPath: Schema.String.annotate({
    description:
      "An AWS Organizations entity path. Build the path for the OU(s) using AWS Organizations IDs separated by a '/'. Include all child OUs by ending the path with '/*'.",
  }).check(Schema.isMinLength(1)),
}).annotate({
  description:
    "If your IPAM is integrated with AWS Organizations and you add an organizational unit (OU) exclusion, IPAM will not manage the IP addresses in accounts in that OU exclusion.",
  identifier: "IpamOrganizationalUnitExclusion",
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
  Description: Schema.optionalKey(Schema.String),
  OperatingRegions: Schema.optionalKey(
    Schema.Array(IpamOperatingRegion)
      .annotate({
        description:
          "The regions IPAM is enabled for. Allows pools to be created in these regions, as well as enabling monitoring",
      })
      .check(Schema.isUnique()),
  ),
  Tier: Schema.optionalKey(
    Schema.Literals(["free", "advanced"]).annotate({
      description: "The tier of the IPAM.",
    }),
  ),
  EnablePrivateGua: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enable provisioning of GUA space in private pools.",
    }),
  ),
  MeteredAccount: Schema.optionalKey(
    Schema.Literals(["ipam-owner", "resource-owner"]).annotate({
      description:
        "A metered account is an account that is charged for active IP addresses managed in IPAM",
    }),
  ),
  DefaultResourceDiscoveryOrganizationalUnitExclusions: Schema.optionalKey(
    Schema.Array(IpamOrganizationalUnitExclusion)
      .annotate({
        description:
          "A set of organizational unit (OU) exclusions for the default resource discovery, created with this IPAM.",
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

export type AWSIPAMProps = typeof AWSIPAMPropsSchema.Type;

export const AWSIPAMResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "ipam",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/IpamId"],
});

export const AWSIPAMPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIPAMResourceSchema,
);

export type AWSIPAMOutputs = typeof AWSIPAMOutputsSchema.Type;

export const AWSIPAMOutputsSchema = Schema.Struct({
  IpamId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the IPAM." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the IPAM.",
    }),
  ),
  PublicDefaultScopeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Id of the default scope for publicly routable IP space, created with this IPAM.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  PrivateDefaultScopeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Id of the default scope for publicly routable IP space, created with this IPAM.",
    }),
  ),
  ScopeCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of scopes that currently exist in this IPAM.",
    }).check(Schema.isInt()),
  ),
  ResourceDiscoveryAssociationCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The count of resource discoveries associated with this IPAM.",
    }).check(Schema.isInt()),
  ),
  DefaultResourceDiscoveryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Id of the default resource discovery, created with this IPAM.",
    }),
  ),
  DefaultResourceDiscoveryAssociationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Id of the default association to the default resource discovery, created with this IPAM.",
    }),
  ),
});

export type AWSIPAMRequest = typeof AWSIPAMRequestSchema.Type;

export const AWSIPAMRequestSchema = ResourceInputProperties;

/**
 * The AWSIPAMResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPAMResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ipam"),
});

/**
 * The AWSIPAMResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPAMResource<Props = AWSIPAMProps> extends ResourceDeclaration<
  typeof AWSIPAMResourceTypeSchema.Type,
  Props
> {
  /**
   * The IpamId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamId() {
    return this.readOutput(
      "IpamId",
      Schema.requiredKey(AWSIPAMOutputsSchema.fields.IpamId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSIPAMOutputsSchema.fields.Arn),
    );
  }
  /**
   * The PublicDefaultScopeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublicDefaultScopeId() {
    return this.readOutput(
      "PublicDefaultScopeId",
      Schema.requiredKey(AWSIPAMOutputsSchema.fields.PublicDefaultScopeId),
    );
  }
  /**
   * The PrivateDefaultScopeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrivateDefaultScopeId() {
    return this.readOutput(
      "PrivateDefaultScopeId",
      Schema.requiredKey(AWSIPAMOutputsSchema.fields.PrivateDefaultScopeId),
    );
  }
  /**
   * The ScopeCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScopeCount() {
    return this.readOutput(
      "ScopeCount",
      Schema.requiredKey(AWSIPAMOutputsSchema.fields.ScopeCount),
    );
  }
  /**
   * The ResourceDiscoveryAssociationCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceDiscoveryAssociationCount() {
    return this.readOutput(
      "ResourceDiscoveryAssociationCount",
      Schema.requiredKey(
        AWSIPAMOutputsSchema.fields.ResourceDiscoveryAssociationCount,
      ),
    );
  }
  /**
   * The DefaultResourceDiscoveryId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DefaultResourceDiscoveryId() {
    return this.readOutput(
      "DefaultResourceDiscoveryId",
      Schema.requiredKey(
        AWSIPAMOutputsSchema.fields.DefaultResourceDiscoveryId,
      ),
    );
  }
  /**
   * The DefaultResourceDiscoveryAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DefaultResourceDiscoveryAssociationId() {
    return this.readOutput(
      "DefaultResourceDiscoveryAssociationId",
      Schema.requiredKey(
        AWSIPAMOutputsSchema.fields.DefaultResourceDiscoveryAssociationId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIPAMOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSIPAMOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIPAMDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPAMDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSIPAMResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPAMResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPAMResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPAMResource(fields);
}

/**
 * The AWSIPAM function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPAM = Effect.fn("AWSIPAM")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIPAMProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIPAMPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSIPAMResourceTypeSchema, {
    propsSchema: AWSIPAMPropsSchema,
    requestSchema: AWSIPAMRequestSchema,
    outputsSchema: AWSIPAMOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSIPAMResource = createAWSIPAMDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
