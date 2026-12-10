// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

type ResourceInputAlternatives =
  | "ipv4"
  | "ipv6"
  | "dualstack"
  | "not-specified";
const ResourceInputAlternatives = Schema.Literals([
  "ipv4",
  "ipv6",
  "dualstack",
  "not-specified",
]).annotate({ description: "The supported IP address types." });
interface DnsOptionsSpecification {
  readonly PrivateDnsOnlyForInboundResolverEndpoint?:
    | "OnlyInboundResolver"
    | "AllResolvers"
    | "NotSpecified";
  readonly PrivateDnsSpecifiedDomains?: globalThis.ReadonlyArray<string>;
  readonly DnsRecordIpType?:
    | "ipv4"
    | "ipv6"
    | "dualstack"
    | "service-defined"
    | "not-specified";
  readonly PrivateDnsPreference?:
    | "VERIFIED_DOMAINS_ONLY"
    | "ALL_DOMAINS"
    | "VERIFIED_DOMAINS_AND_SPECIFIED_DOMAINS"
    | "SPECIFIED_DOMAINS_ONLY";
}
const DnsOptionsSpecification = Schema.Struct({
  PrivateDnsOnlyForInboundResolverEndpoint: Schema.optionalKey(
    Schema.Literals([
      "OnlyInboundResolver",
      "AllResolvers",
      "NotSpecified",
    ]).annotate({
      description:
        "Indicates whether to enable private DNS only for inbound endpoints. This option is available only for services that support both gateway and interface endpoints. It routes traffic that originates from the VPC to the gateway endpoint and traffic that originates from on-premises to the interface endpoint.",
    }),
  ),
  PrivateDnsSpecifiedDomains: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    )
      .annotate({
        description:
          "Indicates which of the private domains to create private hosted zones for and associate with the specified VPC. Only supported when private DNS is enabled and the private DNS preference is ``VERIFIED_DOMAINS_AND_SPECIFIED_DOMAINS`` or ``SPECIFIED_DOMAINS_ONLY``.",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  DnsRecordIpType: Schema.optionalKey(
    Schema.Literals([
      "ipv4",
      "ipv6",
      "dualstack",
      "service-defined",
      "not-specified",
    ]).annotate({ description: "The DNS records created for the endpoint." }),
  ),
  PrivateDnsPreference: Schema.optionalKey(
    Schema.Literals([
      "VERIFIED_DOMAINS_ONLY",
      "ALL_DOMAINS",
      "VERIFIED_DOMAINS_AND_SPECIFIED_DOMAINS",
      "SPECIFIED_DOMAINS_ONLY",
    ]).annotate({
      description:
        "The preference for which private domains have a private hosted zone created for and associated with the specified VPC. Only supported when private DNS is enabled and when the VPC endpoint type is ServiceNetwork or Resource.",
    }),
  ),
}).annotate({
  description: "Describes the DNS options for an endpoint.",
  identifier: "DnsOptionsSpecification",
});
type ResourceInputAlternatives_1 = string | string | string;
const ResourceInputAlternatives_1 = Schema.Union([
  Schema.String,
  Schema.String,
  Schema.String,
]);
type ResourceInputAlternatives_2 =
  | "Interface"
  | "Gateway"
  | "GatewayLoadBalancer"
  | "ServiceNetwork"
  | "Resource";
const ResourceInputAlternatives_2 = Schema.Literals([
  "Interface",
  "Gateway",
  "GatewayLoadBalancer",
  "ServiceNetwork",
  "Resource",
]).annotate({ description: "The type of endpoint.\n Default: Gateway" });
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value of the tag.\n Constraints: Tag values are case-sensitive and accept a maximum of 256 Unicode characters.",
  }),
  Key: Schema.String.annotate({
    description:
      "The key of the tag.\n Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with ``aws:``.",
  }),
}).annotate({ description: "Describes a tag.", identifier: "Tag" });
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "The tags to associate with the endpoint.",
});
export interface AWSVPCEndpointProps {
  readonly PrivateDnsEnabled?: boolean;
  readonly IpAddressType?: ResourceInputAlternatives;
  readonly ServiceRegion?: string;
  readonly DnsOptions?: DnsOptionsSpecification;
  readonly ResourceConfigurationArn?: string;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | ResourceInputAlternatives_1
  >;
  readonly SubnetIds?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string
  >;
  readonly ServiceNetworkArn?: string;
  readonly VpcId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly RouteTableIds?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "routetable";
      }>
    | string
  >;
  readonly ServiceName?: string;
  readonly PolicyDocument?:
    | string
    | {
        readonly [x: string]: ResourceInputJson;
      };
  readonly VpcEndpointType?: ResourceInputAlternatives_2;
  readonly Tags?: ResourceInputItems;
}
export const AWSVPCEndpointResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "ec2",
    resource: "vpcendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ServiceName"],
        ["VpcEndpointType"],
        ["VpcId"],
        ["ServiceNetworkArn"],
        ["ResourceConfigurationArn"],
        ["ServiceRegion"],
        ["DnsOptions", "PrivateDnsPreference"],
        ["DnsOptions", "PrivateDnsSpecifiedDomains"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);
export const AWSVPCEndpointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PrivateDnsEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicate whether to associate a private hosted zone with the specified VPC. The private hosted zone contains a record set for the default public DNS name for the service for the Region (for example, ``kinesis.us-east-1.amazonaws.com``), which resolves to the private IP addresses of the endpoint network interfaces in the VPC. This enables you to make requests to the default public DNS name for the service instead of the public DNS names that are automatically generated by the VPC endpoint service.\n To use a private hosted zone, you must set the following VPC attributes to ``true``: ``enableDnsHostnames`` and ``enableDnsSupport``.\n This property is supported only for interface endpoints.\n Default: ``false``",
      }),
    ),
    IpAddressType: Schema.optionalKey(ResourceInputAlternatives),
    ServiceRegion: Schema.optionalKey(
      Schema.String.annotate({ description: "Describes a Region." }),
    ),
    DnsOptions: Schema.optionalKey(DnsOptionsSpecification),
    ResourceConfigurationArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the resource configuration.",
      }),
    ),
    SecurityGroupIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("vpc"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["DefaultSecurityGroup"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          ResourceInputAlternatives_1,
        ]),
      )
        .annotate({
          description:
            "The IDs of the security groups to associate with the endpoint network interfaces. If this parameter is not specified, we use the default security group for the VPC. Security groups are supported only for interface endpoints.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    SubnetIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("subnet"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["SubnetId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      )
        .annotate({
          description:
            "The IDs of the subnets in which to create endpoint network interfaces. You must specify this property for an interface endpoint or a Gateway Load Balancer endpoint. You can't specify this property for a gateway endpoint. For a Gateway Load Balancer endpoint, you can specify only one subnet.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    ServiceNetworkArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the service network.",
      }),
    ),
    VpcId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The ID of the VPC." }),
    ]),
    RouteTableIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("routetable"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["RouteTableId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      )
        .annotate({
          description:
            "The IDs of the route tables. Routing is supported only for gateway endpoints.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    ServiceName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the endpoint service.",
      }),
    ),
    PolicyDocument: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Record(Schema.String, ResourceInputJsonSchema),
      ]).annotate({
        description: `An endpoint policy, which controls access to the service from the VPC. The default endpoint policy allows full access to the service. Endpoint policies are supported only for gateway and interface endpoints.
 For CloudFormation templates in YAML, you can provide the policy in JSON or YAML format. For example, if you have a JSON policy, you can convert it to YAML before including it in the YAML template, and CFNlong converts the policy to JSON format before calling the API actions for privatelink. Alternatively, you can include the JSON directly in the YAML, as shown in the following \`\`Properties\`\` section:
 \`\`Properties: VpcEndpointType: 'Interface' ServiceName: !Sub 'com.amazonaws.\${AWS::Region}.logs' PolicyDocument: '{ "Version":"2012-10-17", "Statement": [{ "Effect":"Allow", "Principal":"*", "Action":["logs:Describe*","logs:Get*","logs:List*","logs:FilterLogEvents"], "Resource":"*" }] }'\`\``,
      }),
    ),
    VpcEndpointType: Schema.optionalKey(ResourceInputAlternatives_2),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSVPCEndpointResourceSchema,
);
export interface AWSVPCEndpointOutputs {
  readonly NetworkInterfaceIds?: globalThis.ReadonlyArray<string>;
  readonly CreationTimestamp?: string;
  readonly DnsEntries?: globalThis.ReadonlyArray<string>;
  readonly Id?: string;
}
export const AWSVPCEndpointOutputsSchema = Schema.Struct({
  NetworkInterfaceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "" }),
  ),
  CreationTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  DnsEntries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "" }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSVPCEndpointRequest {
  readonly PrivateDnsEnabled?: boolean;
  readonly IpAddressType?: ResourceInputAlternatives;
  readonly ServiceRegion?: string;
  readonly DnsOptions?: DnsOptionsSpecification;
  readonly ResourceConfigurationArn?: string;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<ResourceInputAlternatives_1>;
  readonly SubnetIds?: globalThis.ReadonlyArray<string>;
  readonly ServiceNetworkArn?: string;
  readonly VpcId: string;
  readonly RouteTableIds?: globalThis.ReadonlyArray<string>;
  readonly ServiceName?: string;
  readonly PolicyDocument?:
    | string
    | {
        readonly [x: string]: Schema.Json;
      };
  readonly VpcEndpointType?: ResourceInputAlternatives_2;
  readonly Tags?: ResourceInputItems;
}
export const AWSVPCEndpointRequestSchema = Schema.Struct({
  PrivateDnsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicate whether to associate a private hosted zone with the specified VPC. The private hosted zone contains a record set for the default public DNS name for the service for the Region (for example, ``kinesis.us-east-1.amazonaws.com``), which resolves to the private IP addresses of the endpoint network interfaces in the VPC. This enables you to make requests to the default public DNS name for the service instead of the public DNS names that are automatically generated by the VPC endpoint service.\n To use a private hosted zone, you must set the following VPC attributes to ``true``: ``enableDnsHostnames`` and ``enableDnsSupport``.\n This property is supported only for interface endpoints.\n Default: ``false``",
    }),
  ),
  IpAddressType: Schema.optionalKey(ResourceInputAlternatives),
  ServiceRegion: Schema.optionalKey(
    Schema.String.annotate({ description: "Describes a Region." }),
  ),
  DnsOptions: Schema.optionalKey(DnsOptionsSpecification),
  ResourceConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the resource configuration.",
    }),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(ResourceInputAlternatives_1)
      .annotate({
        description:
          "The IDs of the security groups to associate with the endpoint network interfaces. If this parameter is not specified, we use the default security group for the VPC. Security groups are supported only for interface endpoints.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The IDs of the subnets in which to create endpoint network interfaces. You must specify this property for an interface endpoint or a Gateway Load Balancer endpoint. You can't specify this property for a gateway endpoint. For a Gateway Load Balancer endpoint, you can specify only one subnet.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  ServiceNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the service network.",
    }),
  ),
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
  RouteTableIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The IDs of the route tables. Routing is supported only for gateway endpoints.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  ServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the endpoint service.",
    }),
  ),
  PolicyDocument: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]).annotate({
      description: `An endpoint policy, which controls access to the service from the VPC. The default endpoint policy allows full access to the service. Endpoint policies are supported only for gateway and interface endpoints.
 For CloudFormation templates in YAML, you can provide the policy in JSON or YAML format. For example, if you have a JSON policy, you can convert it to YAML before including it in the YAML template, and CFNlong converts the policy to JSON format before calling the API actions for privatelink. Alternatively, you can include the JSON directly in the YAML, as shown in the following \`\`Properties\`\` section:
 \`\`Properties: VpcEndpointType: 'Interface' ServiceName: !Sub 'com.amazonaws.\${AWS::Region}.logs' PolicyDocument: '{ "Version":"2012-10-17", "Statement": [{ "Effect":"Allow", "Principal":"*", "Action":["logs:Describe*","logs:Get*","logs:List*","logs:FilterLogEvents"], "Resource":"*" }] }'\`\``,
    }),
  ),
  VpcEndpointType: Schema.optionalKey(ResourceInputAlternatives_2),
  Tags: Schema.optionalKey(ResourceInputItems),
});
/**
 * The AWSVPCEndpointRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSVPCEndpointRelationshipIssues = [
  {
    propertyPath: ["SecurityGroupIds", "*"],
    sourceType: "AWS::EC2::SecurityGroup",
    sourceProperties: [["GroupId"], ["Id"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];
export const AWSVPCEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("vpcendpoint"),
});
/**
 * The AWSVPCEndpointResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSVPCEndpointResource<
  Props = AWSVPCEndpointProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "vpcendpoint";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ec2",
        resource: "vpcendpoint",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get NetworkInterfaceIds(): Required<AWSVPCEndpointOutputs>["NetworkInterfaceIds"] {
    const value: Required<AWSVPCEndpointOutputs>["NetworkInterfaceIds"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "NetworkInterfaceIds",
        Schema.requiredKey(
          AWSVPCEndpointOutputsSchema.fields.NetworkInterfaceIds,
        ),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get CreationTimestamp(): Required<AWSVPCEndpointOutputs>["CreationTimestamp"] {
    const value: Required<AWSVPCEndpointOutputs>["CreationTimestamp"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CreationTimestamp",
        Schema.requiredKey(
          AWSVPCEndpointOutputsSchema.fields.CreationTimestamp,
        ),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DnsEntries(): Required<AWSVPCEndpointOutputs>["DnsEntries"] {
    const value: Required<AWSVPCEndpointOutputs>["DnsEntries"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DnsEntries",
        Schema.requiredKey(AWSVPCEndpointOutputsSchema.fields.DnsEntries),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSVPCEndpointOutputs>["Id"] {
    const value: Required<AWSVPCEndpointOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSVPCEndpointOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSVPCEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSVPCEndpointOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSVPCEndpointDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCEndpointResource<Props> {
  const resource: AWSVPCEndpointResource<Props> =
    new AWSVPCEndpointResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSVPCEndpoint resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSVPCEndpoint = Effect.fn("AWSVPCEndpoint")(function* (input: {
  logicalId: string;
  props: AWSVPCEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSVPCEndpointPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSVPCEndpointResourceTypeSchema, {
    propsSchema: AWSVPCEndpointPropsSchema,
    requestSchema: AWSVPCEndpointRequestSchema,
    outputsSchema: AWSVPCEndpointOutputsSchema,
    props,
  });
  const resource: AWSVPCEndpointResource = createAWSVPCEndpointDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
