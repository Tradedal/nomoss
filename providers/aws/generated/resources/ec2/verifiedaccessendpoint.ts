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

const SecurityGroupId = Schema.String.annotate({
  description: "The ID of a security group for the endpoint.",
  identifier: "SecurityGroupId",
});

const PortRange = Schema.Struct({
  FromPort: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The first port in the range.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  ToPort: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The last port in the range.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
}).annotate({ description: "The IP port range.", identifier: "PortRange" });

const NetworkInterfaceOptions = Schema.Struct({
  NetworkInterfaceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the network interface." }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({ description: "The IP port number." }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  PortRanges: Schema.optionalKey(
    Schema.Array(PortRange)
      .annotate({ description: "The list of port ranges." })
      .check(Schema.isUnique()),
  ),
  Protocol: Schema.optionalKey(
    Schema.String.annotate({ description: "The IP protocol." }),
  ),
}).annotate({
  description: "The options for network-interface type endpoint.",
  identifier: "NetworkInterfaceOptions",
});

const SubnetId = Schema.String.annotate({
  description: "The IDs of the subnet.",
  identifier: "SubnetId",
});

const LoadBalancerOptions = Schema.Struct({
  LoadBalancerArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the load balancer." }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({ description: "The IP port number." }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  PortRanges: Schema.optionalKey(
    Schema.Array(PortRange)
      .annotate({ description: "The list of port range." })
      .check(Schema.isUnique()),
  ),
  Protocol: Schema.optionalKey(
    Schema.String.annotate({ description: "The IP protocol." }),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(SubnetId)
      .annotate({ description: "The IDs of the subnets." })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The load balancer details if creating the AWS Verified Access endpoint as load-balancertype.",
  identifier: "LoadBalancerOptions",
});

const RdsOptions = Schema.Struct({
  Protocol: Schema.optionalKey(
    Schema.String.annotate({ description: "The IP protocol." }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({ description: "The IP port number." }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  RdsDbInstanceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the RDS DB instance." }),
  ),
  RdsDbClusterArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the RDS DB cluster." }),
  ),
  RdsDbProxyArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the RDS DB proxy." }),
  ),
  RdsEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The RDS endpoint." }),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(SubnetId)
      .annotate({ description: "The IDs of the subnets." })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description: "The options for rds type endpoint.",
  identifier: "RdsOptions",
});

const CidrOptions = Schema.Struct({
  Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP address range, in CIDR notation.",
    }),
  ),
  PortRanges: Schema.optionalKey(
    Schema.Array(PortRange)
      .annotate({ description: "The list of port range." })
      .check(Schema.isUnique()),
  ),
  Protocol: Schema.optionalKey(
    Schema.String.annotate({ description: "The IP protocol." }),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(SubnetId)
      .annotate({ description: "The IDs of the subnets." })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description: "The options for cidr type endpoint.",
  identifier: "CidrOptions",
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

const SseSpecification = Schema.Struct({
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "KMS Key Arn used to encrypt the group policy",
    }),
  ),
  CustomerManagedKeyEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to encrypt the policy with the provided key or disable encryption",
    }),
  ),
}).annotate({
  description:
    "The configuration options for customer provided KMS encryption.",
  identifier: "SseSpecification",
});

const ResourceInputProperties = Schema.Struct({
  VerifiedAccessGroupId: Schema.String.annotate({
    description: "The ID of the AWS Verified Access group.",
  }),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(SecurityGroupId)
      .annotate({
        description: "The IDs of the security groups for the endpoint.",
      })
      .check(Schema.isUnique()),
  ),
  NetworkInterfaceOptions: Schema.optionalKey(NetworkInterfaceOptions),
  LoadBalancerOptions: Schema.optionalKey(LoadBalancerOptions),
  RdsOptions: Schema.optionalKey(RdsOptions),
  CidrOptions: Schema.optionalKey(CidrOptions),
  EndpointType: Schema.String.annotate({
    description:
      "The type of AWS Verified Access endpoint. Incoming application requests will be sent to an IP address, load balancer or a network interface depending on the endpoint type specified.The type of AWS Verified Access endpoint. Incoming application requests will be sent to an IP address, load balancer or a network interface depending on the endpoint type specified.",
  }),
  EndpointDomainPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A custom identifier that gets prepended to a DNS name that is generated for the endpoint.",
    }),
  ),
  DomainCertificateArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of a public TLS/SSL certificate imported into or created with ACM.",
    }),
  ),
  AttachmentType: Schema.String.annotate({
    description:
      "The type of attachment used to provide connectivity between the AWS Verified Access endpoint and the application.",
  }),
  ApplicationDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: "The DNS name for users to reach your application.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the AWS Verified Access endpoint.",
    }),
  ),
  PolicyDocument: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Verified Access policy document.",
    }),
  ),
  PolicyEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The status of the Verified Access policy.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
  SseSpecification: Schema.optionalKey(SseSpecification),
});

export type AWSVerifiedAccessEndpointProps =
  typeof AWSVerifiedAccessEndpointPropsSchema.Type;

export const AWSVerifiedAccessEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "verifiedaccessendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ApplicationDomain"],
        ["AttachmentType"],
        ["DomainCertificateArn"],
        ["EndpointDomainPrefix"],
        ["EndpointType"],
        ["SecurityGroupIds"],
        ["NetworkInterfaceOptions", "NetworkInterfaceId"],
        ["LoadBalancerOptions", "LoadBalancerArn"],
        ["RdsOptions", "Protocol"],
        ["RdsOptions", "RdsDbInstanceArn"],
        ["RdsOptions", "RdsDbClusterArn"],
        ["RdsOptions", "RdsDbProxyArn"],
        ["CidrOptions", "Cidr"],
        ["CidrOptions", "Protocol"],
        ["CidrOptions", "SubnetIds"],
      ],
    },
    primaryIdentifier: ["/properties/VerifiedAccessEndpointId"],
  });

export const AWSVerifiedAccessEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVerifiedAccessEndpointResourceSchema,
);

export type AWSVerifiedAccessEndpointOutputs =
  typeof AWSVerifiedAccessEndpointOutputsSchema.Type;

export const AWSVerifiedAccessEndpointOutputsSchema = Schema.Struct({
  VerifiedAccessEndpointId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the AWS Verified Access endpoint.",
    }),
  ),
  EndpointDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: "A DNS name that is generated for the endpoint.",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The creation time." }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The last updated time." }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({ description: "The endpoint status." }),
  ),
  DeviceValidationDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: "Returned if endpoint has a device trust provider attached.",
    }),
  ),
  VerifiedAccessInstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the AWS Verified Access instance.",
    }),
  ),
});

export type AWSVerifiedAccessEndpointRequest =
  typeof AWSVerifiedAccessEndpointRequestSchema.Type;

export const AWSVerifiedAccessEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSVerifiedAccessEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVerifiedAccessEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("verifiedaccessendpoint"),
});

/**
 * The AWSVerifiedAccessEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVerifiedAccessEndpointResource<
  Props = AWSVerifiedAccessEndpointProps,
> extends ResourceDeclaration<
  typeof AWSVerifiedAccessEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The VerifiedAccessEndpointId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerifiedAccessEndpointId() {
    return this.readOutput(
      "VerifiedAccessEndpointId",
      Schema.requiredKey(
        AWSVerifiedAccessEndpointOutputsSchema.fields.VerifiedAccessEndpointId,
      ),
    );
  }
  /**
   * The EndpointDomain getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointDomain() {
    return this.readOutput(
      "EndpointDomain",
      Schema.requiredKey(
        AWSVerifiedAccessEndpointOutputsSchema.fields.EndpointDomain,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSVerifiedAccessEndpointOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSVerifiedAccessEndpointOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSVerifiedAccessEndpointOutputsSchema.fields.Status),
    );
  }
  /**
   * The DeviceValidationDomain getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeviceValidationDomain() {
    return this.readOutput(
      "DeviceValidationDomain",
      Schema.requiredKey(
        AWSVerifiedAccessEndpointOutputsSchema.fields.DeviceValidationDomain,
      ),
    );
  }
  /**
   * The VerifiedAccessInstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerifiedAccessInstanceId() {
    return this.readOutput(
      "VerifiedAccessInstanceId",
      Schema.requiredKey(
        AWSVerifiedAccessEndpointOutputsSchema.fields.VerifiedAccessInstanceId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSVerifiedAccessEndpointOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSVerifiedAccessEndpointOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVerifiedAccessEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVerifiedAccessEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVerifiedAccessEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVerifiedAccessEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVerifiedAccessEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVerifiedAccessEndpointResource(fields);
}

/**
 * The AWSVerifiedAccessEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVerifiedAccessEndpoint = Effect.fn("AWSVerifiedAccessEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVerifiedAccessEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSVerifiedAccessEndpointPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVerifiedAccessEndpointResourceTypeSchema,
      {
        propsSchema: AWSVerifiedAccessEndpointPropsSchema,
        requestSchema: AWSVerifiedAccessEndpointRequestSchema,
        outputsSchema: AWSVerifiedAccessEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVerifiedAccessEndpointResource =
      createAWSVerifiedAccessEndpointDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
