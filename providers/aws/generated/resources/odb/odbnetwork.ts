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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., :, /, =, +, @, -, and \".",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that's 1 to 256 characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Availability Zone (AZ) where the ODB network is located.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  AvailabilityZoneId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AZ ID of the AZ where the ODB network is located.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  BackupSubnetCidr: Schema.optionalKey(
    Schema.String.annotate({
      description: "The CIDR range of the backup subnet in the ODB network.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  ClientSubnetCidr: Schema.optionalKey(
    Schema.String.annotate({
      description: "The CIDR range of the client subnet in the ODB network.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  CustomDomainName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The domain name to use for the resources in the ODB network.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  DefaultDnsPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The DNS prefix to the default DNS domain name. The default DNS domain name is oraclevcn.com.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  DeleteAssociatedResources: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to delete associated OCI networking resources along with the ODB network.",
    }),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user-friendly name of the ODB network.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  S3Access: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Specifies the configuration for Amazon S3 access from the ODB network.",
    }),
  ),
  S3PolicyDocument: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the endpoint policy for Amazon S3 access from the ODB network.",
    }),
  ),
  KmsAccess: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "The AWS Key Management Service (KMS) access configuration for the ODB network.",
    }),
  ),
  KmsPolicyDocument: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (KMS) policy document that defines permissions for key usage within the ODB network.",
    }),
  ),
  StsAccess: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "The AWS Security Token Service (STS) access configuration for the ODB network.",
    }),
  ),
  StsPolicyDocument: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Security Token Service (STS) policy document that defines permissions for token service usage within the ODB network.",
    }),
  ),
  CrossRegionS3RestoreSources: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The cross-Region Amazon S3 restore sources for the ODB network.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Tags to assign to the Odb Network.",
    }),
  ),
  ZeroEtlAccess: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Specifies the configuration for Zero-ETL access from the ODB network.",
    }),
  ),
});

const ManagedResourceStatus = Schema.Literals([
  "ENABLED",
  "ENABLING",
  "DISABLED",
  "DISABLING",
]).annotate({
  description: "The status of the managed resource access.",
  identifier: "ManagedResourceStatus",
});

const CrossRegionS3RestoreSourcesAccess = Schema.Struct({
  Status: Schema.optionalKey(ManagedResourceStatus),
  Ipv4Addresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The IPv4 addresses allowed for cross-Region Amazon S3 restore access.",
    }),
  ),
  Region: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS-Region for cross-Region Amazon S3 restore access.",
    }),
  ),
}).annotate({
  description:
    "The configuration access for the cross-Region Amazon S3 database restore source for the ODB network.",
  identifier: "CrossRegionS3RestoreSourcesAccess",
});

const ManagedServices = Schema.Struct({
  ServiceNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the service network.",
    }),
  ),
  ResourceGatewayArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the resource gateway.",
    }),
  ),
  ManagedServicesIpv4Cidrs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The IPv4 CIDR blocks for the managed services.",
    }),
  ),
  ServiceNetworkEndpoint: Schema.optionalKey(
    Schema.Struct({
      VpcEndpointId: Schema.optionalKey(
        Schema.String.annotate({
          description: "The identifier of the VPC endpoint.",
        }),
      ),
      VpcEndpointType: Schema.optionalKey(
        Schema.Literal("SERVICENETWORK").annotate({
          description: "The type of the VPC endpoint.",
        }),
      ),
    }).annotate({ description: "The service network endpoint configuration." }),
  ),
  ManagedS3BackupAccess: Schema.optionalKey(
    Schema.Struct({
      Status: Schema.optionalKey(ManagedResourceStatus),
      Ipv4Addresses: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The IPv4 addresses for the managed Amazon S3 backup access.",
        }),
      ),
    }).annotate({
      description: "The managed Amazon S3 backup access configuration.",
    }),
  ),
  ZeroEtlAccess: Schema.optionalKey(
    Schema.Struct({
      Status: Schema.optionalKey(ManagedResourceStatus),
      Cidr: Schema.optionalKey(
        Schema.String.annotate({
          description: "The CIDR block for the Zero-ETL access.",
        }),
      ),
    }).annotate({ description: "The Zero-ETL access configuration." }),
  ),
  S3Access: Schema.optionalKey(
    Schema.Struct({
      Status: Schema.optionalKey(ManagedResourceStatus),
      Ipv4Addresses: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "The IPv4 addresses for the Amazon S3 access.",
        }),
      ),
      DomainName: Schema.optionalKey(
        Schema.String.annotate({
          description: "The domain name for the Amazon S3 access.",
        }),
      ),
      S3PolicyDocument: Schema.optionalKey(
        Schema.String.annotate({
          description: "The endpoint policy for the Amazon S3 access.",
        }),
      ),
    }).annotate({ description: "The Amazon S3 access configuration." }),
  ),
  KmsAccess: Schema.optionalKey(
    Schema.Struct({
      Status: Schema.optionalKey(ManagedResourceStatus),
      Ipv4Addresses: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "The IPv4 addresses for the AWS KMS access.",
        }),
      ),
      DomainName: Schema.optionalKey(
        Schema.String.annotate({
          description: "The domain name for the AWS KMS access.",
        }),
      ),
      KmsPolicyDocument: Schema.optionalKey(
        Schema.String.annotate({
          description: "The endpoint policy for the AWS KMS access.",
        }),
      ),
    }).annotate({
      description: "The AWS Key Management Service (KMS) access configuration.",
    }),
  ),
  StsAccess: Schema.optionalKey(
    Schema.Struct({
      Status: Schema.optionalKey(ManagedResourceStatus),
      Ipv4Addresses: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "The IPv4 addresses for the AWS STS access.",
        }),
      ),
      DomainName: Schema.optionalKey(
        Schema.String.annotate({
          description: "The domain name for the AWS STS access.",
        }),
      ),
      StsPolicyDocument: Schema.optionalKey(
        Schema.String.annotate({
          description: "The endpoint policy for the AWS STS access.",
        }),
      ),
    }).annotate({
      description: "The AWS Security Token Service (STS) access configuration.",
    }),
  ),
  CrossRegionS3RestoreSourcesAccess: Schema.optionalKey(
    Schema.Array(CrossRegionS3RestoreSourcesAccess)
      .annotate({
        description:
          "The access configuration for the cross-Region Amazon S3 database restore source.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description: "The managed services configuration for the ODB network.",
  identifier: "ManagedServices",
});

export type AWSOdbNetworkProps = typeof AWSOdbNetworkPropsSchema.Type;

export const AWSOdbNetworkResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "odb",
  resource: "odbnetwork",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [
      ["AvailabilityZone"],
      ["AvailabilityZoneId"],
      ["BackupSubnetCidr"],
      ["ClientSubnetCidr"],
      ["CustomDomainName"],
      ["DefaultDnsPrefix"],
    ],
  },
  primaryIdentifier: ["/properties/OdbNetworkArn"],
});

export const AWSOdbNetworkPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOdbNetworkResourceSchema,
);

export type AWSOdbNetworkOutputs = typeof AWSOdbNetworkOutputsSchema.Type;

export const AWSOdbNetworkOutputsSchema = Schema.Struct({
  ManagedServices: Schema.optionalKey(ManagedServices),
  OciNetworkAnchorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the OCI network anchor for the ODB network.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  OciResourceAnchorName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the OCI resource anchor that's associated with the ODB network.",
    }),
  ),
  OciVcnUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL for the VCN that's associated with the ODB network.",
    }),
  ),
  OdbNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the ODB network.",
    }),
  ),
  OdbNetworkId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the ODB network.",
    }),
  ),
  Ec2PlacementGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of EC2 placement group IDs associated with your ODB network.",
    }),
  ),
});

export type AWSOdbNetworkRequest = typeof AWSOdbNetworkRequestSchema.Type;

export const AWSOdbNetworkRequestSchema = ResourceInputProperties;

/**
 * The AWSOdbNetworkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOdbNetworkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("odb"),
  resource: Schema.tag("odbnetwork"),
});

/**
 * The AWSOdbNetworkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOdbNetworkResource<
  Props = AWSOdbNetworkProps,
> extends ResourceDeclaration<
  typeof AWSOdbNetworkResourceTypeSchema.Type,
  Props
> {
  /**
   * The ManagedServices getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedServices() {
    return this.readOutput(
      "ManagedServices",
      Schema.requiredKey(AWSOdbNetworkOutputsSchema.fields.ManagedServices),
    );
  }
  /**
   * The OciNetworkAnchorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OciNetworkAnchorId() {
    return this.readOutput(
      "OciNetworkAnchorId",
      Schema.requiredKey(AWSOdbNetworkOutputsSchema.fields.OciNetworkAnchorId),
    );
  }
  /**
   * The OciResourceAnchorName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OciResourceAnchorName() {
    return this.readOutput(
      "OciResourceAnchorName",
      Schema.requiredKey(
        AWSOdbNetworkOutputsSchema.fields.OciResourceAnchorName,
      ),
    );
  }
  /**
   * The OciVcnUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OciVcnUrl() {
    return this.readOutput(
      "OciVcnUrl",
      Schema.requiredKey(AWSOdbNetworkOutputsSchema.fields.OciVcnUrl),
    );
  }
  /**
   * The OdbNetworkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OdbNetworkArn() {
    return this.readOutput(
      "OdbNetworkArn",
      Schema.requiredKey(AWSOdbNetworkOutputsSchema.fields.OdbNetworkArn),
    );
  }
  /**
   * The OdbNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OdbNetworkId() {
    return this.readOutput(
      "OdbNetworkId",
      Schema.requiredKey(AWSOdbNetworkOutputsSchema.fields.OdbNetworkId),
    );
  }
  /**
   * The Ec2PlacementGroupIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Ec2PlacementGroupIds() {
    return this.readOutput(
      "Ec2PlacementGroupIds",
      Schema.requiredKey(
        AWSOdbNetworkOutputsSchema.fields.Ec2PlacementGroupIds,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOdbNetworkOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSOdbNetworkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOdbNetworkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOdbNetworkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOdbNetworkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOdbNetworkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOdbNetworkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOdbNetworkResource(fields);
}

/**
 * The AWSOdbNetwork function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOdbNetwork = Effect.fn("AWSOdbNetwork")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOdbNetworkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSOdbNetworkPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOdbNetworkResourceTypeSchema,
    {
      propsSchema: AWSOdbNetworkPropsSchema,
      requestSchema: AWSOdbNetworkRequestSchema,
      outputsSchema: AWSOdbNetworkOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOdbNetworkResource = createAWSOdbNetworkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
