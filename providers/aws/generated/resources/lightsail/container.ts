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
  new globalThis.RegExp("^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$", "u"),
);

const PublicDomainName = Schema.Struct({
  CertificateName: Schema.optionalKey(Schema.String),
  DomainNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "An object that describes the configuration for the containers of the deployment.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The public domain name to use with the container service, such as example.com and www.example.com.",
  identifier: "PublicDomainName",
});

const EnvironmentVariable = Schema.Struct({
  Variable: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EnvironmentVariable" });

const PortInfo = Schema.Struct({
  Port: Schema.optionalKey(Schema.String),
  Protocol: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PortInfo" });

const Container = Schema.Struct({
  ContainerName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the container." }),
  ),
  Command: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "The launch command for the container." })
      .check(Schema.isUnique()),
  ),
  Environment: Schema.optionalKey(
    Schema.Array(EnvironmentVariable)
      .annotate({ description: "The environment variables of the container." })
      .check(Schema.isUnique()),
  ),
  Image: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the image used for the container.",
    }),
  ),
  Ports: Schema.optionalKey(
    Schema.Array(PortInfo)
      .annotate({ description: "The open firewall ports of the container." })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Describes the settings of a container that will be launched, or that is launched, to an Amazon Lightsail container service.",
  identifier: "Container",
});

const HealthCheckConfig = Schema.Struct({
  HealthyThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of consecutive health checks successes required before moving the container to the Healthy state. The default value is 2.",
    }).check(Schema.isInt()),
  ),
  IntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The approximate interval, in seconds, between health checks of an individual container. You can specify between 5 and 300 seconds. The default value is 5.",
    }).check(Schema.isInt()),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path on the container on which to perform the health check. The default value is /.",
    }),
  ),
  SuccessCodes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The HTTP codes to use when checking for a successful response from a container. You can specify values between 200 and 499. You can specify multiple values (for example, 200,202) or a range of values (for example, 200-299).",
    }),
  ),
  TimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The amount of time, in seconds, during which no response means a failed health check. You can specify between 2 and 60 seconds. The default value is 2.",
    }).check(Schema.isInt()),
  ),
  UnhealthyThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of consecutive health check failures required before moving the container to the Unhealthy state. The default value is 2.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Describes the health check configuration of an Amazon Lightsail container service.",
  identifier: "HealthCheckConfig",
});

const PublicEndpoint = Schema.Struct({
  ContainerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the container for the endpoint.",
    }),
  ),
  ContainerPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port of the container to which traffic is forwarded to.",
    }).check(Schema.isInt()),
  ),
  HealthCheckConfig: Schema.optionalKey(HealthCheckConfig),
}).annotate({
  description:
    "Describes the settings of a public endpoint for an Amazon Lightsail container service.",
  identifier: "PublicEndpoint",
});

const ContainerServiceDeployment = Schema.Struct({
  Containers: Schema.optionalKey(
    Schema.Array(Container)
      .annotate({
        description:
          "An object that describes the configuration for the containers of the deployment.",
      })
      .check(Schema.isUnique()),
  ),
  PublicEndpoint: Schema.optionalKey(PublicEndpoint),
}).annotate({
  description:
    "Describes a container deployment configuration of an Amazon Lightsail container service.",
  identifier: "ContainerServiceDeployment",
});

const PrivateRegistryAccess = Schema.Struct({
  EcrImagePullerRole: Schema.optionalKey(
    Schema.Struct({
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "A Boolean value that indicates whether to activate the role.",
        }),
      ),
      PrincipalArn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the role, if it is activated.",
        }),
      ),
    }).annotate({
      description:
        "An object to describe a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.",
    }),
  ),
}).annotate({
  description:
    "An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.",
  identifier: "PrivateRegistryAccess",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ServiceName: Schema.String.annotate({
    description: "The name for the container service.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  Power: Schema.String.annotate({
    description: "The power specification for the container service.",
  }),
  Scale: Schema.Number.annotate({
    description: "The scale specification for the container service.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(20),
  ),
  PublicDomainNames: Schema.optionalKey(
    Schema.Array(PublicDomainName)
      .annotate({
        description:
          "The public domain names to use with the container service, such as example.com and www.example.com.",
      })
      .check(Schema.isUnique()),
  ),
  ContainerServiceDeployment: Schema.optionalKey(ContainerServiceDeployment),
  IsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value to indicate whether the container service is disabled.",
    }),
  ),
  PrivateRegistryAccess: Schema.optionalKey(PrivateRegistryAccess),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSContainerProps = typeof AWSContainerPropsSchema.Type;

export const AWSContainerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lightsail",
  resource: "container",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ServiceName"]],
  },
  primaryIdentifier: ["/properties/ServiceName"],
});

export const AWSContainerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContainerResourceSchema,
);

export type AWSContainerOutputs = typeof AWSContainerOutputsSchema.Type;

export const AWSContainerOutputsSchema = Schema.Struct({
  ContainerArn: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The publicly accessible URL of the container service.",
    }),
  ),
  PrincipalArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The principal ARN of the container service.",
    }),
  ),
  ServiceName: Schema.String.annotate({
    description: "The name for the container service.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
});

export type AWSContainerRequest = typeof AWSContainerRequestSchema.Type;

export const AWSContainerRequestSchema = ResourceInputProperties;

/**
 * The AWSContainerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContainerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("container"),
});

/**
 * The AWSContainerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContainerResource<
  Props = AWSContainerProps,
> extends ResourceDeclaration<
  typeof AWSContainerResourceTypeSchema.Type,
  Props
> {
  /**
   * The ContainerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContainerArn() {
    return this.readOutput(
      "ContainerArn",
      Schema.requiredKey(AWSContainerOutputsSchema.fields.ContainerArn),
    );
  }
  /**
   * The Url getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Url() {
    return this.readOutput(
      "Url",
      Schema.requiredKey(AWSContainerOutputsSchema.fields.Url),
    );
  }
  /**
   * The PrincipalArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrincipalArn() {
    return this.readOutput(
      "PrincipalArn",
      Schema.requiredKey(AWSContainerOutputsSchema.fields.PrincipalArn),
    );
  }
  /**
   * The ServiceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceName() {
    return this.readOutput(
      "ServiceName",
      AWSContainerOutputsSchema.fields.ServiceName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContainerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSContainerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSContainerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContainerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContainerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContainerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContainerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContainerResource(fields);
}

/**
 * The AWSContainer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContainer = Effect.fn("AWSContainer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSContainerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSContainerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSContainerResourceTypeSchema,
    {
      propsSchema: AWSContainerPropsSchema,
      requestSchema: AWSContainerRequestSchema,
      outputsSchema: AWSContainerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSContainerResource = createAWSContainerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
