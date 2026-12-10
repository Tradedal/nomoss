// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface Matcher {
  readonly GrpcCode?: string;
  readonly HttpCode?: string;
}
const Matcher = Schema.Struct({
  GrpcCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "You can specify values between 0 and 99. You can specify multiple values, or a range of values. The default value is 12.",
    }),
  ),
  HttpCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For Application Load Balancers, you can specify values between 200 and 499, and the default value is 200. You can specify multiple values or a range of values. ",
    }),
  ),
}).annotate({ identifier: "Matcher" });
interface TargetDescription {
  readonly AvailabilityZone?: string;
  readonly Id:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "loadbalancer";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | string;
  readonly Port?: number;
  readonly QuicServerId?: string;
}
const TargetDescription = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An Availability Zone or all. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.",
    }),
  ),
  Id: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancingv2"),
          resource: Schema.Literal("loadbalancer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["LoadBalancerArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("function"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("alias"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The ID of the target. If the target type of the target group is instance, specify an instance ID. If the target type is ip, specify an IP address. If the target type is lambda, specify the ARN of the Lambda function. If the target type is alb, specify the ARN of the Application Load Balancer target. ",
    }),
  ]),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is alb, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  QuicServerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Server ID used by targets when using QUIC or TCP_QUIC protocols.",
    }),
  ),
}).annotate({ identifier: "TargetDescription" });
interface TargetGroupAttribute {
  readonly Value?: string;
  readonly Key?: string;
}
const TargetGroupAttribute = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the attribute." }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({ description: "The value of the attribute." }),
  ),
}).annotate({ identifier: "TargetGroupAttribute" });
type ResourceInputItems = globalThis.ReadonlyArray<TargetGroupAttribute>;
const ResourceInputItems = Schema.Array(TargetGroupAttribute)
  .annotate({ description: "The attributes." })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The key name of the tag. " }),
  Key: Schema.String.annotate({ description: "The value for the tag. " }),
}).annotate({ identifier: "Tag" });
type ResourceInputItems_1 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_1 = Schema.Array(Tag).annotate({
  description: "The tags.",
});
interface TargetDescription_1 {
  readonly AvailabilityZone?: string;
  readonly Id: string;
  readonly Port?: number;
  readonly QuicServerId?: string;
}
const TargetDescription_1 = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An Availability Zone or all. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.",
    }),
  ),
  Id: Schema.String.annotate({
    description:
      "The ID of the target. If the target type of the target group is instance, specify an instance ID. If the target type is ip, specify an IP address. If the target type is lambda, specify the ARN of the Lambda function. If the target type is alb, specify the ARN of the Application Load Balancer target. ",
  }),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is alb, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  QuicServerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Server ID used by targets when using QUIC or TCP_QUIC protocols.",
    }),
  ),
}).annotate({ identifier: "TargetDescription_1" });
export interface AWSTargetGroupProps {
  readonly IpAddressType?: string;
  readonly HealthCheckIntervalSeconds?: number;
  readonly Matcher?: Matcher;
  readonly HealthCheckPath?: string;
  readonly Port?: number;
  readonly Targets?: globalThis.ReadonlyArray<TargetDescription>;
  readonly HealthCheckEnabled?: boolean;
  readonly ProtocolVersion?: string;
  readonly UnhealthyThresholdCount?: number;
  readonly HealthCheckTimeoutSeconds?: number;
  readonly Name?: string;
  readonly VpcId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly HealthyThresholdCount?: number;
  readonly HealthCheckProtocol?: string;
  readonly TargetGroupAttributes?: ResourceInputItems;
  readonly TargetType?: string;
  readonly HealthCheckPort?: string;
  readonly Protocol?: string;
  readonly Tags?: ResourceInputItems_1;
  readonly TargetControlPort?: number;
}
export const AWSTargetGroupResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "elasticloadbalancingv2",
    resource: "targetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["TargetType"],
        ["ProtocolVersion"],
        ["Port"],
        ["Name"],
        ["VpcId"],
        ["Protocol"],
        ["IpAddressType"],
      ],
    },
    primaryIdentifier: ["/properties/TargetGroupArn"],
  },
);
export const AWSTargetGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IpAddressType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of IP address used for this target group. The possible values are ipv4 and ipv6. ",
      }),
    ),
    HealthCheckIntervalSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The approximate amount of time, in seconds, between health checks of an individual target.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    Matcher: Schema.optionalKey(Matcher),
    HealthCheckPath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "[HTTP/HTTPS health checks] The destination for health checks on the targets. [HTTP1 or HTTP2 protocol version] The ping path. The default is /. [GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /AWS.ALB/healthcheck.",
      }),
    ),
    Port: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    Targets: Schema.optionalKey(
      Schema.Array(TargetDescription)
        .annotate({ description: "The targets." })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    HealthCheckEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether health checks are enabled. If the target type is lambda, health checks are disabled by default but can be enabled. If the target type is instance, ip, or alb, health checks are always enabled and cannot be disabled.",
      }),
    ),
    ProtocolVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "[HTTP/HTTPS protocol] The protocol version. The possible values are GRPC, HTTP1, and HTTP2.",
      }),
    ),
    UnhealthyThresholdCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of consecutive health check failures required before considering a target unhealthy.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    HealthCheckTimeoutSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The amount of time, in seconds, during which no response from a target means a failed health check.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the target group." }),
    ),
    VpcId: Schema.optionalKey(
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
                  source: ["VpcId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply.",
        }),
      ]),
    ),
    HealthyThresholdCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of consecutive health checks successes required before considering an unhealthy target healthy. ",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    HealthCheckProtocol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The protocol the load balancer uses when performing health checks on targets. ",
      }),
    ),
    TargetGroupAttributes: Schema.optionalKey(ResourceInputItems),
    TargetType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.",
      }),
    ),
    HealthCheckPort: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The port the load balancer uses when performing health checks on targets. ",
      }),
    ),
    Protocol: Schema.optionalKey(
      Schema.String.annotate({
        description: "The protocol to use for routing traffic to the targets.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    TargetControlPort: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The port that the target control agent uses to communicate the available capacity of targets to the load balancer.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
  }),
  AWSTargetGroupResourceSchema,
);
export interface AWSTargetGroupOutputs {
  readonly LoadBalancerArns?: globalThis.ReadonlyArray<string>;
  readonly TargetGroupArn?: string;
  readonly TargetGroupName?: string;
  readonly TargetGroupFullName?: string;
}
export const AWSTargetGroupOutputsSchema = Schema.Struct({
  LoadBalancerArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The Amazon Resource Names (ARNs) of the load balancers that route traffic to this target group.",
    }),
  ),
  TargetGroupArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the Target Group" }),
  ),
  TargetGroupName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the target group." }),
  ),
  TargetGroupFullName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The full name of the target group.",
    }),
  ),
});
export interface AWSTargetGroupRequest {
  readonly IpAddressType?: string;
  readonly HealthCheckIntervalSeconds?: number;
  readonly Matcher?: Matcher;
  readonly HealthCheckPath?: string;
  readonly Port?: number;
  readonly Targets?: globalThis.ReadonlyArray<TargetDescription_1>;
  readonly HealthCheckEnabled?: boolean;
  readonly ProtocolVersion?: string;
  readonly UnhealthyThresholdCount?: number;
  readonly HealthCheckTimeoutSeconds?: number;
  readonly Name?: string;
  readonly VpcId?: string;
  readonly HealthyThresholdCount?: number;
  readonly HealthCheckProtocol?: string;
  readonly TargetGroupAttributes?: ResourceInputItems;
  readonly TargetType?: string;
  readonly HealthCheckPort?: string;
  readonly Protocol?: string;
  readonly Tags?: ResourceInputItems_1;
  readonly TargetControlPort?: number;
}
export const AWSTargetGroupRequestSchema = Schema.Struct({
  IpAddressType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of IP address used for this target group. The possible values are ipv4 and ipv6. ",
    }),
  ),
  HealthCheckIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The approximate amount of time, in seconds, between health checks of an individual target.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Matcher: Schema.optionalKey(Matcher),
  HealthCheckPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[HTTP/HTTPS health checks] The destination for health checks on the targets. [HTTP1 or HTTP2 protocol version] The ping path. The default is /. [GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /AWS.ALB/healthcheck.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(TargetDescription_1)
      .annotate({ description: "The targets." })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  HealthCheckEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether health checks are enabled. If the target type is lambda, health checks are disabled by default but can be enabled. If the target type is instance, ip, or alb, health checks are always enabled and cannot be disabled.",
    }),
  ),
  ProtocolVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[HTTP/HTTPS protocol] The protocol version. The possible values are GRPC, HTTP1, and HTTP2.",
    }),
  ),
  UnhealthyThresholdCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of consecutive health check failures required before considering a target unhealthy.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  HealthCheckTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time, in seconds, during which no response from a target means a failed health check.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the target group." }),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply.",
    }),
  ),
  HealthyThresholdCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of consecutive health checks successes required before considering an unhealthy target healthy. ",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  HealthCheckProtocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The protocol the load balancer uses when performing health checks on targets. ",
    }),
  ),
  TargetGroupAttributes: Schema.optionalKey(ResourceInputItems),
  TargetType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.",
    }),
  ),
  HealthCheckPort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The port the load balancer uses when performing health checks on targets. ",
    }),
  ),
  Protocol: Schema.optionalKey(
    Schema.String.annotate({
      description: "The protocol to use for routing traffic to the targets.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  TargetControlPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port that the target control agent uses to communicate the available capacity of targets to the load balancer.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
});
/**
 * The AWSTargetGroupRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSTargetGroupRelationshipIssues = [
  {
    propertyPath: ["Targets", "*", "Id"],
    sourceType: "AWS::EC2::Instance",
    sourceProperties: [["InstanceId"], ["PrivateIp"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];
export const AWSTargetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("elasticloadbalancingv2"),
  resource: Schema.Literal("targetgroup"),
});
/**
 * The AWSTargetGroupResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSTargetGroupResource<
  Props = AWSTargetGroupProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "elasticloadbalancingv2";
  readonly resource: "targetgroup";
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
        service: "elasticloadbalancingv2",
        resource: "targetgroup",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LoadBalancerArns(): Required<AWSTargetGroupOutputs>["LoadBalancerArns"] {
    const value: Required<AWSTargetGroupOutputs>["LoadBalancerArns"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LoadBalancerArns",
        Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.LoadBalancerArns),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get TargetGroupArn(): Required<AWSTargetGroupOutputs>["TargetGroupArn"] {
    const value: Required<AWSTargetGroupOutputs>["TargetGroupArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "TargetGroupArn",
        Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.TargetGroupArn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get TargetGroupName(): Required<AWSTargetGroupOutputs>["TargetGroupName"] {
    const value: Required<AWSTargetGroupOutputs>["TargetGroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "TargetGroupName",
        Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.TargetGroupName),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get TargetGroupFullName(): Required<AWSTargetGroupOutputs>["TargetGroupFullName"] {
    const value: Required<AWSTargetGroupOutputs>["TargetGroupFullName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "TargetGroupFullName",
        Schema.requiredKey(
          AWSTargetGroupOutputsSchema.fields.TargetGroupFullName,
        ),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSTargetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSTargetGroupOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSTargetGroupDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTargetGroupResource<Props> {
  const resource: AWSTargetGroupResource<Props> =
    new AWSTargetGroupResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSTargetGroup resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSTargetGroup = Effect.fn("AWSTargetGroup")(function* (input: {
  logicalId: string;
  props: AWSTargetGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSTargetGroupPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSTargetGroupResourceTypeSchema, {
    propsSchema: AWSTargetGroupPropsSchema,
    requestSchema: AWSTargetGroupRequestSchema,
    outputsSchema: AWSTargetGroupOutputsSchema,
    props,
  });
  const resource: AWSTargetGroupResource = createAWSTargetGroupDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
