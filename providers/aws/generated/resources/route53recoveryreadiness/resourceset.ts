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

const NLBResource = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A Network Load Balancer resource Amazon Resource Name (ARN).",
    }),
  ),
}).annotate({
  description:
    "The Network Load Balancer resource that a DNS target resource points to.",
  identifier: "NLBResource",
});

const R53ResourceRecord = Schema.Struct({
  DomainName: Schema.optionalKey(
    Schema.String.annotate({ description: "The DNS target domain name." }),
  ),
  RecordSetId: Schema.optionalKey(
    Schema.String.annotate({ description: "The Resource Record set id." }),
  ),
}).annotate({
  description:
    "The Route 53 resource that a DNS target resource record points to.",
  identifier: "R53ResourceRecord",
});

const TargetResource = Schema.Union(
  [
    Schema.Struct({
      NLBResource: NLBResource,
      R53Resource: Schema.optionalKey(R53ResourceRecord),
    }).annotate({
      description: "The target resource that the Route 53 record points to.",
    }),
    Schema.Struct({
      NLBResource: Schema.optionalKey(NLBResource),
      R53Resource: R53ResourceRecord,
    }).annotate({
      description: "The target resource that the Route 53 record points to.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TargetResource" });

const DNSTargetResource = Schema.Struct({
  DomainName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The domain name that acts as an ingress point to a portion of the customer application.",
    }),
  ),
  RecordSetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Route 53 record set ID that will uniquely identify a DNS record, given a name and a type.",
    }),
  ),
  HostedZoneArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The hosted zone Amazon Resource Name (ARN) that contains the DNS record with the provided name of the target resource.",
    }),
  ),
  RecordType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of DNS record of the target resource.",
    }),
  ),
  TargetResource: Schema.optionalKey(TargetResource),
}).annotate({
  description: "A component for DNS/routing control readiness checks.",
  identifier: "DNSTargetResource",
});

const Resource = Schema.Struct({
  ResourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the AWS resource.",
    }),
  ),
  ComponentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The component identifier of the resource, generated when DNS target resource is used.",
    }),
  ),
  DnsTargetResource: Schema.optionalKey(DNSTargetResource),
  ReadinessScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of recovery group Amazon Resource Names (ARNs) and cell ARNs that this resource is contained within.",
    }),
  ),
}).annotate({
  description: "The resource element of a ResourceSet",
  identifier: "Resource",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ResourceSetName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the resource set to create.",
    }),
  ),
  Resources: Schema.Array(Resource)
    .annotate({
      description: "A list of resource objects in the resource set.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(6)),
  ResourceSetType: Schema.String.annotate({
    description:
      "The resource type of the resources in the resource set. Enter one of the following values for resource type:\n\nAWS: :AutoScaling: :AutoScalingGroup, AWS: :CloudWatch: :Alarm, AWS: :EC2: :CustomerGateway, AWS: :DynamoDB: :Table, AWS: :EC2: :Volume, AWS: :ElasticLoadBalancing: :LoadBalancer, AWS: :ElasticLoadBalancingV2: :LoadBalancer, AWS: :MSK: :Cluster, AWS: :RDS: :DBCluster, AWS: :Route53: :HealthCheck, AWS: :SQS: :Queue, AWS: :SNS: :Topic, AWS: :SNS: :Subscription, AWS: :EC2: :VPC, AWS: :EC2: :VPNConnection, AWS: :EC2: :VPNGateway, AWS::Route53RecoveryReadiness::DNSTargetResource",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A tag to associate with the parameters for a resource set.",
    }),
  ),
});

export type AWSResourceSetProps = typeof AWSResourceSetPropsSchema.Type;

export const AWSResourceSetResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "route53recoveryreadiness",
    resource: "resourceset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceSetName"], ["ResourceSetType"]],
    },
    primaryIdentifier: ["/properties/ResourceSetName"],
  },
);

export const AWSResourceSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceSetResourceSchema,
);

export type AWSResourceSetOutputs = typeof AWSResourceSetOutputsSchema.Type;

export const AWSResourceSetOutputsSchema = Schema.Struct({
  ResourceSetArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the resource set.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  ResourceSetName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the resource set to create.",
    }),
  ),
});

export type AWSResourceSetRequest = typeof AWSResourceSetRequestSchema.Type;

export const AWSResourceSetRequestSchema = ResourceInputProperties;

/**
 * The AWSResourceSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53recoveryreadiness"),
  resource: Schema.tag("resourceset"),
});

/**
 * The AWSResourceSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceSetResource<
  Props = AWSResourceSetProps,
> extends ResourceDeclaration<
  typeof AWSResourceSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceSetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceSetArn() {
    return this.readOutput(
      "ResourceSetArn",
      Schema.requiredKey(AWSResourceSetOutputsSchema.fields.ResourceSetArn),
    );
  }
  /**
   * The ResourceSetName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceSetName() {
    return this.readOutput(
      "ResourceSetName",
      Schema.requiredKey(AWSResourceSetOutputsSchema.fields.ResourceSetName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResourceSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResourceSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceSetResource(fields);
}

/**
 * The AWSResourceSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceSet = Effect.fn("AWSResourceSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResourceSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSResourceSetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResourceSetResourceTypeSchema,
    {
      propsSchema: AWSResourceSetPropsSchema,
      requestSchema: AWSResourceSetRequestSchema,
      outputsSchema: AWSResourceSetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResourceSetResource = createAWSResourceSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
