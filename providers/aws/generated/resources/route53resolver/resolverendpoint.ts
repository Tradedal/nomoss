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

const IpAddressRequest = Schema.Struct({
  Ip: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IPv4 address that you want to use for DNS queries.",
    }),
  ),
  Ipv6: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IPv6 address that you want to use for DNS queries.",
    }),
  ),
  SubnetId: Schema.String.annotate({
    description: "The ID of the subnet that contains the IP address.",
  }),
}).annotate({ identifier: "IpAddressRequest" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The name for the tag. For example, if you want to associate Resolver resources with the account IDs of your customers for billing purposes, the value of Key might be account-id.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. For example, if Key is account-id, then Value might be the ID of the customer account that you're creating the resource for.",
  }),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Direction: Schema.String.annotate({
    description:
      "Indicates whether the Resolver endpoint allows inbound or outbound DNS queries:\n- INBOUND: allows DNS queries to your VPC from your network\n- OUTBOUND: allows DNS queries from your VPC to your network\n- INBOUND_DELEGATION: allows DNS queries to your VPC from your network with authoritative answers from private hosted zones",
  }),
  IpAddresses: Schema.Array(IpAddressRequest).annotate({
    description:
      "The subnets and IP addresses in your VPC that DNS queries originate from (for outbound endpoints) or that you forward DNS queries to (for inbound endpoints). The subnet ID uniquely identifies a VPC.",
  }),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A friendly name that lets you easily find a configuration in the Resolver dashboard in the Route 53 console.",
    }),
  ),
  OutpostArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN (Amazon Resource Name) for the Outpost.",
    }),
  ),
  PreferredInstanceType: Schema.optionalKey(
    Schema.String.annotate({ description: "The Amazon EC2 instance type." }),
  ),
  TargetNameServerMetricsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether target name server metrics are enabled for the Outbound Resolver Endpoint. When set to true, one-minute granular metrics are published in CloudWatch for each target name server associated with this endpoint. When set to false, metrics are not published. Default is false.",
    }),
  ),
  RniEnhancedMetricsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether RNI enhanced metrics are enabled for the Resolver Endpoints. When set to true, one-minute granular metrics are published in CloudWatch for each RNI associated with this endpoint. When set to false, metrics are not published. Default is false.",
    }),
  ),
  Dns64Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether DNS64 is enabled for the Inbound Resolver Endpoint. When set to true, if a DNS AAAA query is made for a domain that has only an A (IPv4) record, the resolver automatically synthesizes an AAAA (IPv6) response by embedding the IPv4 address into the well-known prefix 64:ff9b::/96. Default is false.",
    }),
  ),
  Ipv6InternetAccessEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether IPv6 Internet Gateway access is enabled through the Outbound Resolver Endpoint. When set to true, this property allows your Endpoint ENIs to reach public IPv6 target nameservers through an internet gateway. Default is false.",
    }),
  ),
  Protocols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Protocols used for the endpoint. DoH-FIPS is applicable for inbound endpoints only.",
    }),
  ),
  ResolverEndpointType: Schema.optionalKey(
    Schema.Literals(["IPV6", "IPV4", "DUALSTACK"]).annotate({
      description: "The Resolver endpoint IP address type.",
    }),
  ),
  SecurityGroupIds: Schema.Array(Schema.String).annotate({
    description:
      "The ID of one or more security groups that control access to this VPC. The security group must include one or more inbound rules (for inbound endpoints) or outbound rules (for outbound endpoints). Inbound and outbound rules must allow TCP and UDP access. For inbound access, open port 53. For outbound access, open the port that you're using for DNS queries on your network.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSResolverEndpointProps =
  typeof AWSResolverEndpointPropsSchema.Type;

export const AWSResolverEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "resolverendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Direction"],
        ["OutpostArn"],
        ["PreferredInstanceType"],
        ["SecurityGroupIds"],
      ],
    },
    primaryIdentifier: ["/properties/ResolverEndpointId"],
  });

export const AWSResolverEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResolverEndpointResourceSchema,
);

export type AWSResolverEndpointOutputs =
  typeof AWSResolverEndpointOutputsSchema.Type;

export const AWSResolverEndpointOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the resolver endpoint, such as arn:aws:route53resolver:us-east-1:123456789012:resolver-endpoint/resolver-endpoint-a1bzhi.",
    }),
  ),
  HostVPCId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the VPC that you want to create the resolver endpoint in.",
    }),
  ),
  IpAddressCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The number of IP addresses that the resolver endpoint can use for DNS queries.",
    }),
  ),
  ResolverEndpointId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the resolver endpoint." }),
  ),
});

export type AWSResolverEndpointRequest =
  typeof AWSResolverEndpointRequestSchema.Type;

export const AWSResolverEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSResolverEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResolverEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53resolver"),
  resource: Schema.tag("resolverendpoint"),
});

/**
 * The AWSResolverEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResolverEndpointResource<
  Props = AWSResolverEndpointProps,
> extends ResourceDeclaration<
  typeof AWSResolverEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResolverEndpointOutputsSchema.fields.Arn),
    );
  }
  /**
   * The HostVPCId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HostVPCId() {
    return this.readOutput(
      "HostVPCId",
      Schema.requiredKey(AWSResolverEndpointOutputsSchema.fields.HostVPCId),
    );
  }
  /**
   * The IpAddressCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpAddressCount() {
    return this.readOutput(
      "IpAddressCount",
      Schema.requiredKey(
        AWSResolverEndpointOutputsSchema.fields.IpAddressCount,
      ),
    );
  }
  /**
   * The ResolverEndpointId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResolverEndpointId() {
    return this.readOutput(
      "ResolverEndpointId",
      Schema.requiredKey(
        AWSResolverEndpointOutputsSchema.fields.ResolverEndpointId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResolverEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResolverEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResolverEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResolverEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResolverEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResolverEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResolverEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResolverEndpointResource(fields);
}

/**
 * The AWSResolverEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResolverEndpoint = Effect.fn("AWSResolverEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResolverEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResolverEndpointPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResolverEndpointResourceTypeSchema,
      {
        propsSchema: AWSResolverEndpointPropsSchema,
        requestSchema: AWSResolverEndpointRequestSchema,
        outputsSchema: AWSResolverEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResolverEndpointResource =
      createAWSResolverEndpointDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
