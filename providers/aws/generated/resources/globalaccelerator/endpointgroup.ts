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

const EndpointConfiguration = Schema.Struct({
  EndpointId: Schema.Union([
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
    ]),
    Schema.String.annotate({
      description:
        "Id of the endpoint. For Network/Application Load Balancer this value is the ARN.  For EIP, this value is the allocation ID.  For EC2 instances, this is the EC2 instance ID",
    }),
  ]),
  AttachmentArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Attachment ARN that provides access control to the cross account endpoint. Not required for resources hosted in the same account as the endpoint group.",
    }),
  ),
  Weight: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The weight for the endpoint.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(255),
    ),
  ),
  ClientIPPreservationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "true if client ip should be preserved",
    }),
  ),
}).annotate({
  description: "The configuration for a given endpoint",
  identifier: "EndpointConfiguration",
});

const ResourceInputAlternatives = Schema.Literals([
  "TCP",
  "HTTP",
  "HTTPS",
]).annotate({
  description:
    "The protocol that AWS Global Accelerator uses to check the health of endpoints in this endpoint group.",
});

const Port = Schema.Number.annotate({
  description: "A network port number",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535).annotate({
    expected: "a value less than or equal to 65535",
    identifier: "Port",
  }),
);

const PortOverride = Schema.Struct({
  ListenerPort: Port,
  EndpointPort: Port,
}).annotate({
  description: "listener to endpoint port mapping.",
  identifier: "PortOverride",
});

const ResourceInputItems = Schema.Array(PortOverride);

const EndpointConfiguration_1 = Schema.Struct({
  EndpointId: Schema.String.annotate({
    description:
      "Id of the endpoint. For Network/Application Load Balancer this value is the ARN.  For EIP, this value is the allocation ID.  For EC2 instances, this is the EC2 instance ID",
  }),
  AttachmentArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Attachment ARN that provides access control to the cross account endpoint. Not required for resources hosted in the same account as the endpoint group.",
    }),
  ),
  Weight: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The weight for the endpoint.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(255),
    ),
  ),
  ClientIPPreservationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "true if client ip should be preserved",
    }),
  ),
}).annotate({
  description: "The configuration for a given endpoint",
  identifier: "EndpointConfiguration_1",
});

export type AWSEndpointGroupProps = typeof AWSEndpointGroupPropsSchema.Type;

export const AWSEndpointGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "globalaccelerator",
    resource: "endpointgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EndpointGroupRegion"], ["ListenerArn"]],
    },
    primaryIdentifier: ["/properties/EndpointGroupArn"],
  });

export const AWSEndpointGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ListenerArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("globalaccelerator"),
            resource: Schema.Literal("listener"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ListenerArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the listener",
      }),
    ]),
    EndpointGroupRegion: Schema.String.annotate({
      description:
        "The name of the AWS Region where the endpoint group is located",
    }),
    EndpointConfigurations: Schema.optionalKey(
      Schema.Array(EndpointConfiguration).annotate({
        description: "The list of endpoint objects.",
      }),
    ),
    TrafficDialPercentage: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The percentage of traffic to sent to an AWS Region",
      }).check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ),
    HealthCheckPort: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The port that AWS Global Accelerator uses to check the health of endpoints in this endpoint group.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
    HealthCheckProtocol: Schema.optionalKey(ResourceInputAlternatives),
    HealthCheckPath: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    HealthCheckIntervalSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The time in seconds between each health check for an endpoint. Must be a value of 10 or 30",
      }).check(Schema.isInt()),
    ),
    ThresholdCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of consecutive health checks required to set the state of the endpoint to unhealthy.",
      }).check(Schema.isInt()),
    ),
    PortOverrides: Schema.optionalKey(ResourceInputItems),
  }),
  AWSEndpointGroupResourceSchema,
);

export type AWSEndpointGroupOutputs = typeof AWSEndpointGroupOutputsSchema.Type;

export const AWSEndpointGroupOutputsSchema = Schema.Struct({
  EndpointGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the endpoint group",
    }),
  ),
});

export type AWSEndpointGroupRequest = typeof AWSEndpointGroupRequestSchema.Type;

export const AWSEndpointGroupRequestSchema = Schema.Struct({
  ListenerArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the listener",
  }),
  EndpointGroupRegion: Schema.String.annotate({
    description:
      "The name of the AWS Region where the endpoint group is located",
  }),
  EndpointConfigurations: Schema.optionalKey(
    Schema.Array(EndpointConfiguration_1).annotate({
      description: "The list of endpoint objects.",
    }),
  ),
  TrafficDialPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The percentage of traffic to sent to an AWS Region",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  HealthCheckPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port that AWS Global Accelerator uses to check the health of endpoints in this endpoint group.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  HealthCheckProtocol: Schema.optionalKey(ResourceInputAlternatives),
  HealthCheckPath: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  HealthCheckIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time in seconds between each health check for an endpoint. Must be a value of 10 or 30",
    }).check(Schema.isInt()),
  ),
  ThresholdCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of consecutive health checks required to set the state of the endpoint to unhealthy.",
    }).check(Schema.isInt()),
  ),
  PortOverrides: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSEndpointGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEndpointGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("globalaccelerator"),
  resource: Schema.tag("endpointgroup"),
});

/**
 * The AWSEndpointGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEndpointGroupResource<
  Props = AWSEndpointGroupProps,
> extends ResourceDeclaration<
  typeof AWSEndpointGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The EndpointGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointGroupArn() {
    return this.readOutput(
      "EndpointGroupArn",
      Schema.requiredKey(AWSEndpointGroupOutputsSchema.fields.EndpointGroupArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEndpointGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEndpointGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEndpointGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEndpointGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEndpointGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEndpointGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEndpointGroupResource(fields);
}

/**
 * The AWSEndpointGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEndpointGroup = Effect.fn("AWSEndpointGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEndpointGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEndpointGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEndpointGroupResourceTypeSchema,
      {
        propsSchema: AWSEndpointGroupPropsSchema,
        requestSchema: AWSEndpointGroupRequestSchema,
        outputsSchema: AWSEndpointGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEndpointGroupResource =
      createAWSEndpointGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
