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

const AccessLoggingPolicy = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "Specifies whether access logs are enabled for the load balancer.",
  }),
  S3BucketName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The name of the Amazon S3 bucket where the access logs are stored.",
    }),
  ]),
  EmitInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.\n\nDefault: 60 minutes",
    }).check(Schema.isInt()),
  ),
  S3BucketPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The logical hierarchy you created for your Amazon S3 bucket, for example `my-bucket-prefix/prod`. If the prefix is not provided, the log is placed at the root level of the bucket.",
    }),
  ),
}).annotate({
  description:
    "Information about where and how access logs are stored for the load balancer.",
  identifier: "AccessLoggingPolicy",
});

const AppCookieStickinessPolicy = Schema.Struct({
  CookieName: Schema.String.annotate({
    description: "The name of the application cookie used for stickiness.",
  }),
  PolicyName: Schema.String.annotate({
    description:
      "The mnemonic name for the policy being created. The name must be unique within a set of policies for this load balancer.",
  }),
}).annotate({
  description:
    "Information about a policy for application-controlled session stickiness.",
  identifier: "AppCookieStickinessPolicy",
});

const ResourceInputItems = Schema.Array(AppCookieStickinessPolicy).annotate({
  description:
    "Information about a policy for application-controlled session stickiness.",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "The Availability Zones for a load balancer in a default VPC. For a load balancer in a nondefault VPC, specify Subnets instead.",
});

const ConnectionDrainingPolicy = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "Specifies whether connection draining is enabled for the load balancer.",
  }),
  Timeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time, in seconds, to keep the existing connections open before deregistering the instances.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "If enabled, the load balancer allows existing requests to complete before the load balancer shifts traffic away from a deregistered or unhealthy instance.",
  identifier: "ConnectionDrainingPolicy",
});

const ConnectionSettings = Schema.Struct({
  IdleTimeout: Schema.Number.annotate({
    description:
      "The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.",
  }).check(Schema.isInt()),
}).annotate({
  description:
    "If enabled, the load balancer allows the connections to remain idle (no data is sent over the connection) for the specified duration.",
  identifier: "ConnectionSettings",
});

const HealthCheck = Schema.Struct({
  Target: Schema.String.annotate({
    description: "The instance being checked.",
  }),
  UnhealthyThreshold: Schema.String.annotate({
    description:
      "The number of consecutive health check failures required before moving the instance to the `Unhealthy` state.",
  }),
  Timeout: Schema.String.annotate({
    description:
      "The amount of time, in seconds, during which no response means a failed health check.\n\nThis value must be less than the `Interval` value.",
  }),
  HealthyThreshold: Schema.String.annotate({
    description:
      "The number of consecutive health checks successes required before moving the instance to the `Healthy` state.",
  }),
  Interval: Schema.String.annotate({
    description:
      "The approximate interval, in seconds, between health checks of an individual instance.",
  }),
}).annotate({
  description:
    "The health check settings to use when evaluating the health of your EC2 instances.\n\nUpdate requires replacement if you did not previously specify health check settings or if you are removing the health check settings. Otherwise, update requires no interruption.",
  identifier: "HealthCheck",
});

const LBCookieStickinessPolicy = Schema.Struct({
  CookieExpirationPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time period, in seconds, after which the cookie should be considered stale. If this parameter is not specified, the stickiness session lasts for the duration of the browser session.",
    }),
  ),
  PolicyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the policy. This name must be unique within the set of policies for this load balancer.",
    }),
  ),
}).annotate({
  description:
    "Information about a policy for duration-based session stickiness.",
  identifier: "LBCookieStickinessPolicy",
});

const ResourceInputItems_2 = Schema.Array(LBCookieStickinessPolicy).annotate({
  description:
    "Information about a policy for duration-based session stickiness.",
});

const Listeners = Schema.Struct({
  PolicyNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The names of the policies to associate with the listener.",
    }),
  ),
  InstancePort: Schema.String.annotate({
    description: "The port on which the instance is listening.",
  }),
  LoadBalancerPort: Schema.String.annotate({
    description:
      "The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.",
  }),
  Protocol: Schema.String.annotate({
    description:
      "The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL.",
  }),
  SSLCertificateId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the server certificate.",
    }),
  ),
  InstanceProtocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL.\n\nIf the front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS.\n\nIf there is another listener with the same `InstancePort` whose `InstanceProtocol` is secure, (HTTPS or SSL), the listener's `InstanceProtocol` must also be secure.\n\nIf there is another listener with the same `InstancePort` whose `InstanceProtocol` is HTTP or TCP, the listener's `InstanceProtocol` must be HTTP or TCP.",
    }),
  ),
}).annotate({ identifier: "Listeners" });

const ResourceInputItems_3 = Schema.Array(Listeners).annotate({
  description:
    "The Listeners for the load balancer. You can specify at most one listener per port.",
});

const PolicyItem = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PolicyItem" });

const Policies = Schema.Struct({
  Attributes: Schema.Array(PolicyItem).annotate({
    description: "The policy attributes.",
  }),
  PolicyType: Schema.String.annotate({
    description: "The name of the policy type.",
  }),
  LoadBalancerPorts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The load balancer ports for the policy. Required only for some policy types.",
    }),
  ),
  PolicyName: Schema.String.annotate({
    description: "The name of the policy.",
  }),
  InstancePorts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The instance ports for the policy. Required only for some policy types.",
    }),
  ),
}).annotate({ identifier: "Policies" });

const ResourceInputItems_4 = Schema.Array(Policies).annotate({
  description:
    "The policies defined for your Classic Load Balancer. Specify only back-end server policies.",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that's 1 to 256 characters in length.",
  }),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that's 1 to 128 Unicode characters in length and can't be prefixed with `aws:`. You can use any of the following characters: the set of Unicode letters, digits, whitespace, `_`, `.`, `/`, `=`, `+`, and `-`.",
  }),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_5 = Schema.Array(Tag).annotate({
  description: "The tags associated with a load balancer.",
});

const SourceSecurityGroup = Schema.Struct({
  GroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the security group that you can use as part of your inbound rules for your load balancer's back-end instances.",
    }),
  ),
  OwnerAlias: Schema.optionalKey(
    Schema.String.annotate({
      description: "The owner of the source security group.",
    }),
  ),
}).annotate({ identifier: "SourceSecurityGroup" });

const AccessLoggingPolicy_1 = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "Specifies whether access logs are enabled for the load balancer.",
  }),
  S3BucketName: Schema.String.annotate({
    description:
      "The name of the Amazon S3 bucket where the access logs are stored.",
  }),
  EmitInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.\n\nDefault: 60 minutes",
    }).check(Schema.isInt()),
  ),
  S3BucketPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The logical hierarchy you created for your Amazon S3 bucket, for example `my-bucket-prefix/prod`. If the prefix is not provided, the log is placed at the root level of the bucket.",
    }),
  ),
}).annotate({
  description:
    "Information about where and how access logs are stored for the load balancer.",
  identifier: "AccessLoggingPolicy_1",
});

export type AWSLoadBalancerProps = typeof AWSLoadBalancerPropsSchema.Type;

export const AWSLoadBalancerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticloadbalancing",
    resource: "loadbalancer",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LoadBalancerName"], ["Scheme"]],
    },
    primaryIdentifier: ["/properties/LoadBalancerName"],
  });

export const AWSLoadBalancerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AccessLoggingPolicy: Schema.optionalKey(AccessLoggingPolicy),
    AppCookieStickinessPolicy: Schema.optionalKey(ResourceInputItems),
    AvailabilityZones: Schema.optionalKey(ResourceInputItems_1),
    ConnectionDrainingPolicy: Schema.optionalKey(ConnectionDrainingPolicy),
    ConnectionSettings: Schema.optionalKey(ConnectionSettings),
    CrossZone: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.",
      }),
    ),
    HealthCheck: Schema.optionalKey(HealthCheck),
    Instances: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("instance"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["InstanceId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ).annotate({
        description: "The IDs of the instances for the load balancer.",
      }),
    ),
    LBCookieStickinessPolicy: Schema.optionalKey(ResourceInputItems_2),
    Listeners: ResourceInputItems_3,
    LoadBalancerName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the load balancer. This name must be unique within your set of load balancers for the region.",
      }),
    ),
    Policies: Schema.optionalKey(ResourceInputItems_4),
    Scheme: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of load balancer. Valid only for load balancers in a VPC.",
      }),
    ),
    SecurityGroups: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("securitygroup"),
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
          Schema.String,
        ]),
      ).annotate({
        description:
          "The security groups for the load balancer. Valid only for load balancers in a VPC.",
      }),
    ),
    Subnets: Schema.optionalKey(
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
      ).annotate({
        description:
          "The IDs of the subnets for the load balancer. You can specify at most one subnet per Availability Zone.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_5),
  }),
  AWSLoadBalancerResourceSchema,
);

export type AWSLoadBalancerOutputs = typeof AWSLoadBalancerOutputsSchema.Type;

export const AWSLoadBalancerOutputsSchema = Schema.Struct({
  CanonicalHostedZoneName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Route 53 hosted zone that is associated with the load balancer. Internal-facing load balancers.",
    }),
  ),
  CanonicalHostedZoneNameID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Route 53 hosted zone name that is associated with the load balancer.",
    }),
  ),
  SourceSecurityGroup: Schema.optionalKey(SourceSecurityGroup),
  DNSName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The DNS name for the load balancer",
    }),
  ),
  LoadBalancerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the load balancer. This name must be unique within your set of load balancers for the region.",
    }),
  ),
});

export type AWSLoadBalancerRequest = typeof AWSLoadBalancerRequestSchema.Type;

export const AWSLoadBalancerRequestSchema = Schema.Struct({
  AccessLoggingPolicy: Schema.optionalKey(AccessLoggingPolicy_1),
  AppCookieStickinessPolicy: Schema.optionalKey(ResourceInputItems),
  AvailabilityZones: Schema.optionalKey(ResourceInputItems_1),
  ConnectionDrainingPolicy: Schema.optionalKey(ConnectionDrainingPolicy),
  ConnectionSettings: Schema.optionalKey(ConnectionSettings),
  CrossZone: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.",
    }),
  ),
  HealthCheck: Schema.optionalKey(HealthCheck),
  Instances: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The IDs of the instances for the load balancer.",
    }),
  ),
  LBCookieStickinessPolicy: Schema.optionalKey(ResourceInputItems_2),
  Listeners: ResourceInputItems_3,
  LoadBalancerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the load balancer. This name must be unique within your set of load balancers for the region.",
    }),
  ),
  Policies: Schema.optionalKey(ResourceInputItems_4),
  Scheme: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of load balancer. Valid only for load balancers in a VPC.",
    }),
  ),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The security groups for the load balancer. Valid only for load balancers in a VPC.",
    }),
  ),
  Subnets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The IDs of the subnets for the load balancer. You can specify at most one subnet per Availability Zone.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_5),
});

/**
 * The AWSLoadBalancerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLoadBalancerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticloadbalancing"),
  resource: Schema.tag("loadbalancer"),
});

/**
 * The AWSLoadBalancerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLoadBalancerResource<
  Props = AWSLoadBalancerProps,
> extends ResourceDeclaration<
  typeof AWSLoadBalancerResourceTypeSchema.Type,
  Props
> {
  /**
   * The CanonicalHostedZoneName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CanonicalHostedZoneName() {
    return this.readOutput(
      "CanonicalHostedZoneName",
      Schema.requiredKey(
        AWSLoadBalancerOutputsSchema.fields.CanonicalHostedZoneName,
      ),
    );
  }
  /**
   * The CanonicalHostedZoneNameID getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CanonicalHostedZoneNameID() {
    return this.readOutput(
      "CanonicalHostedZoneNameID",
      Schema.requiredKey(
        AWSLoadBalancerOutputsSchema.fields.CanonicalHostedZoneNameID,
      ),
    );
  }
  /**
   * The SourceSecurityGroup getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceSecurityGroup() {
    return this.readOutput(
      "SourceSecurityGroup",
      Schema.requiredKey(
        AWSLoadBalancerOutputsSchema.fields.SourceSecurityGroup,
      ),
    );
  }
  /**
   * The DNSName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DNSName() {
    return this.readOutput(
      "DNSName",
      Schema.requiredKey(AWSLoadBalancerOutputsSchema.fields.DNSName),
    );
  }
  /**
   * The LoadBalancerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LoadBalancerName() {
    return this.readOutput(
      "LoadBalancerName",
      Schema.requiredKey(AWSLoadBalancerOutputsSchema.fields.LoadBalancerName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLoadBalancerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLoadBalancerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLoadBalancerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLoadBalancerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLoadBalancerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLoadBalancerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLoadBalancerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLoadBalancerResource(fields);
}

/**
 * The AWSLoadBalancer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLoadBalancer = Effect.fn("AWSLoadBalancer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLoadBalancerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLoadBalancerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLoadBalancerResourceTypeSchema,
    {
      propsSchema: AWSLoadBalancerPropsSchema,
      requestSchema: AWSLoadBalancerRequestSchema,
      outputsSchema: AWSLoadBalancerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLoadBalancerResource = createAWSLoadBalancerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
