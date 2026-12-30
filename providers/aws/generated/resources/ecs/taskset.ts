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

const LoadBalancer = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The full Amazon Resource Name (ARN) of the Elastic Load Balancing target group or groups associated with a service or task set. A target group ARN is only specified when using an Application Load Balancer or Network Load Balancer. If you are using a Classic Load Balancer this should be omitted. For services using the ECS deployment controller, you can specify one or multiple target groups. For more information, see https://docs.aws.amazon.com/AmazonECS/latest/developerguide/register-multiple-targetgroups.html in the Amazon Elastic Container Service Developer Guide. For services using the CODE_DEPLOY deployment controller, you are required to define two target groups for the load balancer. For more information, see https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html in the Amazon Elastic Container Service Developer Guide. If your service's task definition uses the awsvpc network mode (which is required for the Fargate launch type), you must choose ip as the target type, not instance, when creating your target groups because tasks that use the awsvpc network mode are associated with an elastic network interface, not an Amazon EC2 instance.",
    }),
  ),
  ContainerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the container (as it appears in a container definition) to associate with the load balancer.",
    }),
  ),
  ContainerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port on the container to associate with the load balancer. This port must correspond to a containerPort in the task definition the tasks in the service are using. For tasks that use the EC2 launch type, the container instance they are launched on must allow ingress traffic on the hostPort of the port mapping.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "A load balancer object representing the load balancer to use with the task set. The supported load balancer types are either an Application Load Balancer or a Network Load Balancer. ",
  identifier: "LoadBalancer",
});

const Scale = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The value, specified as a percent total of a service's desiredCount, to scale the task set. Accepted values are numbers between 0 and 100.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  Unit: Schema.optionalKey(
    Schema.Literal("PERCENT").annotate({
      description: "The unit of measure for the scale value.",
    }),
  ),
}).annotate({ identifier: "Scale" });

const ServiceRegistry = Schema.Struct({
  ContainerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The container name value, already specified in the task definition, to be used for your service discovery service. If the task definition that your service task specifies uses the bridge or host network mode, you must specify a containerName and containerPort combination from the task definition. If the task definition that your service task specifies uses the awsvpc network mode and a type SRV DNS record is used, you must specify either a containerName and containerPort combination or a port value, but not both.",
    }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port value used if your service discovery service specified an SRV record. This field may be used if both the awsvpc network mode and SRV records are used.",
    }).check(Schema.isInt()),
  ),
  ContainerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port value, already specified in the task definition, to be used for your service discovery service. If the task definition your service task specifies uses the bridge or host network mode, you must specify a containerName and containerPort combination from the task definition. If the task definition your service task specifies uses the awsvpc network mode and a type SRV DNS record is used, you must specify either a containerName and containerPort combination or a port value, but not both.",
    }).check(Schema.isInt()),
  ),
  RegistryArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the service registry. The currently supported service registry is AWS Cloud Map. For more information, see https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html",
    }),
  ),
}).annotate({ identifier: "ServiceRegistry" });

const CapacityProviderStrategyItem = Schema.Struct({
  CapacityProvider: Schema.optionalKey(Schema.String),
  Base: Schema.optionalKey(Schema.Int),
  Weight: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "CapacityProviderStrategyItem" });

const AwsVpcConfiguration = Schema.Struct({
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The security groups associated with the task or service. If you do not specify a security group, the default security group for the VPC is used. There is a limit of 5 security groups that can be specified per AwsVpcConfiguration.",
      })
      .check(Schema.isMaxLength(5)),
  ),
  Subnets: Schema.Array(Schema.String)
    .annotate({
      description:
        "The subnets associated with the task or service. There is a limit of 16 subnets that can be specified per AwsVpcConfiguration.",
    })
    .check(Schema.isMaxLength(16)),
  AssignPublicIp: Schema.optionalKey(
    Schema.Literals(["DISABLED", "ENABLED"]).annotate({
      description:
        "Whether the task's elastic network interface receives a public IP address. The default value is DISABLED.",
    }),
  ),
}).annotate({
  description:
    "The VPC subnets and security groups associated with a task. All specified subnets and security groups must be from the same VPC.",
  identifier: "AwsVpcConfiguration",
});

const NetworkConfiguration = Schema.Struct({
  AwsVpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
}).annotate({
  description:
    "An object representing the network configuration for a task or service.",
  identifier: "NetworkConfiguration",
});

const Tag = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Key: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  PlatformVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The platform version that the tasks in the task set should use. A platform version is specified only for tasks using the Fargate launch type. If one isn't specified, the LATEST platform version is used by default.",
    }),
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional non-unique tag that identifies this task set in external systems. If the task set is associated with a service discovery registry, the tasks in this task set will have the ECS_TASK_SET_EXTERNAL_ID AWS Cloud Map attribute set to the provided value. ",
    }),
  ),
  Cluster: Schema.String.annotate({
    description:
      "The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to create the task set in.",
  }),
  LoadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
  Service: Schema.String.annotate({
    description:
      "The short name or full Amazon Resource Name (ARN) of the service to create the task set in.",
  }),
  Scale: Schema.optionalKey(Scale),
  ServiceRegistries: Schema.optionalKey(
    Schema.Array(ServiceRegistry).annotate({
      description:
        "The details of the service discovery registries to assign to this task set. For more information, see https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html.",
    }),
  ),
  CapacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem),
  ),
  LaunchType: Schema.optionalKey(
    Schema.Literals(["EC2", "FARGATE"]).annotate({
      description:
        "The launch type that new tasks in the task set will use. For more information, see https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html in the Amazon Elastic Container Service Developer Guide. ",
    }),
  ),
  TaskDefinition: Schema.String.annotate({
    description:
      "The short name or full Amazon Resource Name (ARN) of the task definition for the tasks in the task set to use.",
  }),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSTaskSetProps = typeof AWSTaskSetPropsSchema.Type;

export const AWSTaskSetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ecs",
  resource: "taskset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Cluster"],
      ["ExternalId"],
      ["LaunchType"],
      ["LoadBalancers"],
      ["NetworkConfiguration"],
      ["PlatformVersion"],
      ["Service"],
      ["ServiceRegistries"],
      ["TaskDefinition"],
      ["CapacityProviderStrategy"],
    ],
  },
  primaryIdentifier: [
    "/properties/Cluster",
    "/properties/Service",
    "/properties/Id",
  ],
});

export const AWSTaskSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTaskSetResourceSchema,
);

export type AWSTaskSetOutputs = typeof AWSTaskSetOutputsSchema.Type;

export const AWSTaskSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the task set." }),
  ),
  Cluster: Schema.String.annotate({
    description:
      "The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to create the task set in.",
  }),
  Service: Schema.String.annotate({
    description:
      "The short name or full Amazon Resource Name (ARN) of the service to create the task set in.",
  }),
});

export type AWSTaskSetRequest = typeof AWSTaskSetRequestSchema.Type;

export const AWSTaskSetRequestSchema = ResourceInputProperties;

/**
 * The AWSTaskSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTaskSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecs"),
  resource: Schema.tag("taskset"),
});

/**
 * The AWSTaskSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTaskSetResource<
  Props = AWSTaskSetProps,
> extends ResourceDeclaration<typeof AWSTaskSetResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTaskSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The Cluster getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Cluster() {
    return this.readOutput("Cluster", AWSTaskSetOutputsSchema.fields.Cluster);
  }
  /**
   * The Service getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Service() {
    return this.readOutput("Service", AWSTaskSetOutputsSchema.fields.Service);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTaskSetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTaskSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTaskSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTaskSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTaskSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTaskSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTaskSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTaskSetResource(fields);
}

/**
 * The AWSTaskSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTaskSet = Effect.fn("AWSTaskSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTaskSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTaskSetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTaskSetResourceTypeSchema,
    {
      propsSchema: AWSTaskSetPropsSchema,
      requestSchema: AWSTaskSetRequestSchema,
      outputsSchema: AWSTaskSetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTaskSetResource = createAWSTaskSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
