// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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
    }).check(Schema.isInt()),
  ),
  QuicServerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Server ID used by targets when using QUIC or TCP_QUIC protocols.",
    }),
  ),
}).annotate({ identifier: "TargetDescription" });

const TargetGroupAttribute = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the attribute." }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({ description: "The value of the attribute." }),
  ),
}).annotate({ identifier: "TargetGroupAttribute" });

const ResourceInputItems = Schema.Array(TargetGroupAttribute)
  .annotate({ description: "The attributes." })
  .check(Schema.isUnique());

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The key name of the tag. " }),
  Key: Schema.String.annotate({ description: "The value for the tag. " }),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).annotate({
  description: "The tags.",
});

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
    }).check(Schema.isInt()),
  ),
  QuicServerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Server ID used by targets when using QUIC or TCP_QUIC protocols.",
    }),
  ),
}).annotate({ identifier: "TargetDescription_1" });

export type AWSTargetGroupProps = typeof AWSTargetGroupPropsSchema.Type;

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
        ["TargetControlPort"],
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
      }).check(Schema.isInt()),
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
      }).check(Schema.isInt()),
    ),
    Targets: Schema.optionalKey(
      Schema.Array(TargetDescription)
        .annotate({ description: "The targets." })
        .check(Schema.isUnique()),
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
      }).check(Schema.isInt()),
    ),
    HealthCheckTimeoutSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The amount of time, in seconds, during which no response from a target means a failed health check.",
      }).check(Schema.isInt()),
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
      }).check(Schema.isInt()),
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
      }).check(Schema.isInt()),
    ),
  }),
  AWSTargetGroupResourceSchema,
);

export type AWSTargetGroupOutputs = typeof AWSTargetGroupOutputsSchema.Type;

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

export type AWSTargetGroupRequest = typeof AWSTargetGroupRequestSchema.Type;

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
    }).check(Schema.isInt()),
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
    }).check(Schema.isInt()),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(TargetDescription_1)
      .annotate({ description: "The targets." })
      .check(Schema.isUnique()),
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
    }).check(Schema.isInt()),
  ),
  HealthCheckTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time, in seconds, during which no response from a target means a failed health check.",
    }).check(Schema.isInt()),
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
    }).check(Schema.isInt()),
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
    }).check(Schema.isInt()),
  ),
});

/**
 * The AWSTargetGroupRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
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

/**
 * The AWSTargetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTargetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticloadbalancingv2"),
  resource: Schema.tag("targetgroup"),
});

/**
 * The AWSTargetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTargetGroupResource<
  Props = AWSTargetGroupProps,
> extends ResourceDeclaration<
  typeof AWSTargetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The LoadBalancerArns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LoadBalancerArns() {
    return this.readOutput(
      "LoadBalancerArns",
      Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.LoadBalancerArns),
    );
  }
  /**
   * The TargetGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetGroupArn() {
    return this.readOutput(
      "TargetGroupArn",
      Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.TargetGroupArn),
    );
  }
  /**
   * The TargetGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetGroupName() {
    return this.readOutput(
      "TargetGroupName",
      Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.TargetGroupName),
    );
  }
  /**
   * The TargetGroupFullName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetGroupFullName() {
    return this.readOutput(
      "TargetGroupFullName",
      Schema.requiredKey(
        AWSTargetGroupOutputsSchema.fields.TargetGroupFullName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTargetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTargetGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTargetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTargetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTargetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTargetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTargetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTargetGroupResource(fields);
}

/**
 * The AWSTargetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTargetGroup = Effect.fn("AWSTargetGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTargetGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTargetGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTargetGroupResourceTypeSchema,
    {
      propsSchema: AWSTargetGroupPropsSchema,
      requestSchema: AWSTargetGroupRequestSchema,
      outputsSchema: AWSTargetGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTargetGroupResource = createAWSTargetGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
