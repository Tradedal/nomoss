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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[^\\x00]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "([0-9]{12}.dkr.ecr.[a-z\\-]+-[0-9]{1}.amazonaws.com\\/.*)|(^public\\.ecr\\.aws\\/.+\\/.+)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/[\\w+=,.@-]{1,64}",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[\\w]+)*:[a-z0-9-\\\\.]{0,63}:[a-z0-9-\\\\.]{0,63}:[0-9]{12}:(\\w|\\/|-){1,1011}",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("256|512|1024|2048|4096|(0.25|0.5|1|2|4) vCPU", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "512|1024|2048|3072|4096|6144|8192|10240|12288|(0.5|1|2|3|4|6|8|10|12) GB",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[\\w]+)*:kms:[a-z\\-]+-[0-9]{1}:[0-9]{12}:key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[\\w]+)*:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[0-9]{12}:(\\w|\\/|-){1,1011}",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9][A-Za-z0-9-_]{3,39}", "u"),
);

const SourceCodeVersion = Schema.Struct({
  Type: Schema.Literal("BRANCH").annotate({
    description: "Source Code Version Type",
  }),
  Value: Schema.String.annotate({ description: "Source Code Version Value" }),
}).annotate({
  description: "Source Code Version",
  identifier: "SourceCodeVersion",
});

const KeyValuePair = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KeyValuePair" });

const CodeConfigurationValues = Schema.Struct({
  Runtime: Schema.Literals([
    "PYTHON_3",
    "NODEJS_12",
    "NODEJS_14",
    "CORRETTO_8",
    "CORRETTO_11",
    "NODEJS_16",
    "GO_1",
    "DOTNET_6",
    "PHP_81",
    "RUBY_31",
    "PYTHON_311",
    "NODEJS_18",
    "NODEJS_22",
  ]).annotate({ description: "Runtime" }),
  BuildCommand: Schema.optionalKey(
    Schema.String.annotate({ description: "Build Command" }),
  ),
  StartCommand: Schema.optionalKey(
    Schema.String.annotate({ description: "Start Command" }),
  ),
  Port: Schema.optionalKey(Schema.String.annotate({ description: "Port" })),
  RuntimeEnvironmentVariables: Schema.optionalKey(Schema.Array(KeyValuePair)),
  RuntimeEnvironmentSecrets: Schema.optionalKey(
    Schema.Array(KeyValuePair).annotate({
      description:
        "The secrets and parameters that get referenced by your service as environment variables",
    }),
  ),
}).annotate({
  description: "Code Configuration Values",
  identifier: "CodeConfigurationValues",
});

const CodeConfiguration = Schema.Struct({
  ConfigurationSource: Schema.Literals(["REPOSITORY", "API"]).annotate({
    description: "Configuration Source",
  }),
  CodeConfigurationValues: Schema.optionalKey(CodeConfigurationValues),
}).annotate({
  description: "Code Configuration",
  identifier: "CodeConfiguration",
});

const CodeRepository = Schema.Struct({
  RepositoryUrl: Schema.String.annotate({ description: "Repository Url" }),
  SourceCodeVersion: SourceCodeVersion,
  CodeConfiguration: Schema.optionalKey(CodeConfiguration),
  SourceDirectory: Schema.optionalKey(
    Schema.String.annotate({ description: "Source Directory" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(4096),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "Source Code Repository",
  identifier: "CodeRepository",
});

const ImageConfiguration = Schema.Struct({
  StartCommand: Schema.optionalKey(
    Schema.String.annotate({ description: "Start Command" }),
  ),
  Port: Schema.optionalKey(Schema.String.annotate({ description: "Port" })),
  RuntimeEnvironmentVariables: Schema.optionalKey(Schema.Array(KeyValuePair)),
  RuntimeEnvironmentSecrets: Schema.optionalKey(
    Schema.Array(KeyValuePair).annotate({
      description:
        "The secrets and parameters that get referenced by your service as environment variables",
    }),
  ),
}).annotate({
  description: "Image Configuration",
  identifier: "ImageConfiguration",
});

const ImageRepository = Schema.Struct({
  ImageIdentifier: Schema.String.annotate({
    description: "Image Identifier",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_2,
  ),
  ImageConfiguration: Schema.optionalKey(ImageConfiguration),
  ImageRepositoryType: Schema.Literals(["ECR", "ECR_PUBLIC"]).annotate({
    description: "Image Repository Type",
  }),
}).annotate({ description: "Image Repository", identifier: "ImageRepository" });

const RoleArn = Schema.String.check(
  Schema.isMinCodePoints(29),
  Schema.isMaxCodePoints(1024),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/[\\w+=,.@-]{1,64}",
    identifier: "RoleArn",
  }),
);

const AuthenticationConfiguration = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.annotate({ description: "Connection Arn" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_4,
    ),
  ),
  AccessRoleArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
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
      ]),
      RoleArn,
    ]),
  ),
}).annotate({
  description: "Authentication Configuration",
  identifier: "AuthenticationConfiguration",
});

const SourceConfiguration = Schema.Struct({
  CodeRepository: Schema.optionalKey(CodeRepository),
  ImageRepository: Schema.optionalKey(ImageRepository),
  AutoDeploymentsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Auto Deployment enabled" }),
  ),
  AuthenticationConfiguration: Schema.optionalKey(AuthenticationConfiguration),
}).annotate({
  description: "Source Code configuration",
  identifier: "SourceConfiguration",
});

const InstanceConfiguration = Schema.Struct({
  Cpu: Schema.optionalKey(
    Schema.String.annotate({ description: "CPU" }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(9),
      resourcePattern_5,
    ),
  ),
  Memory: Schema.optionalKey(
    Schema.String.annotate({ description: "Memory" }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(6),
      resourcePattern_6,
    ),
  ),
  InstanceRoleArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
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
      ]),
      RoleArn,
    ]),
  ),
}).annotate({
  description: "Instance Configuration",
  identifier: "InstanceConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

const EncryptionConfiguration = Schema.Struct({
  KmsKey: Schema.String.annotate({ description: "The KMS Key" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_7,
  ),
}).annotate({
  description: "Encryption configuration (KMS key)",
  identifier: "EncryptionConfiguration",
});

const HealthCheckConfiguration = Schema.Struct({
  Protocol: Schema.optionalKey(
    Schema.Literals(["TCP", "HTTP"]).annotate({
      description: "Health Check Protocol",
    }),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({ description: "Health check Path" }),
  ),
  Interval: Schema.optionalKey(
    Schema.Number.annotate({ description: "Health check Interval" }).check(
      Schema.isInt(),
    ),
  ),
  Timeout: Schema.optionalKey(
    Schema.Number.annotate({ description: "Health check Timeout" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20),
    ),
  ),
  HealthyThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Health check Healthy Threshold",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20),
    ),
  ),
  UnhealthyThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Health check Unhealthy Threshold",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20),
    ),
  ),
}).annotate({
  description: "Health check configuration",
  identifier: "HealthCheckConfiguration",
});

const ServiceObservabilityConfiguration = Schema.Struct({
  ObservabilityEnabled: Schema.Boolean.annotate({
    description: "Observability enabled",
  }),
  ObservabilityConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the App Runner ObservabilityConfiguration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_8,
    ),
  ),
}).annotate({
  description: "Service observability configuration",
  identifier: "ServiceObservabilityConfiguration",
});

const ResourceInputAlternatives = Schema.Literals(["DEFAULT", "VPC"]).annotate({
  description: "Network egress type.",
});

const EgressConfiguration = Schema.Struct({
  EgressType: ResourceInputAlternatives,
  VpcConnectorArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apprunner"),
            resource: Schema.Literal("vpcconnector"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcConnectorArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the App Runner VpcConnector.",
      }).check(
        Schema.isMinCodePoints(44),
        Schema.isMaxCodePoints(1011),
        resourcePattern_4,
      ),
    ]),
  ),
}).annotate({
  description: "Network egress configuration",
  identifier: "EgressConfiguration",
});

const IngressConfiguration = Schema.Struct({
  IsPubliclyAccessible: Schema.Boolean.annotate({
    description:
      "It's set to true if the Apprunner service is publicly accessible. It's set to false otherwise.",
  }),
}).annotate({
  description: "Network ingress configuration",
  identifier: "IngressConfiguration",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "IPV4",
  "DUAL_STACK",
]).annotate({ description: "App Runner service endpoint IP address type" });

const NetworkConfiguration = Schema.Struct({
  EgressConfiguration: Schema.optionalKey(EgressConfiguration),
  IngressConfiguration: Schema.optionalKey(IngressConfiguration),
  IpAddressType: Schema.optionalKey(ResourceInputAlternatives_1),
}).annotate({
  description: "Network configuration",
  identifier: "NetworkConfiguration",
});

const AuthenticationConfiguration_1 = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.annotate({ description: "Connection Arn" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_4,
    ),
  ),
  AccessRoleArn: Schema.optionalKey(RoleArn),
}).annotate({
  description: "Authentication Configuration",
  identifier: "AuthenticationConfiguration_1",
});

const SourceConfiguration_1 = Schema.Struct({
  CodeRepository: Schema.optionalKey(CodeRepository),
  ImageRepository: Schema.optionalKey(ImageRepository),
  AutoDeploymentsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Auto Deployment enabled" }),
  ),
  AuthenticationConfiguration: Schema.optionalKey(
    AuthenticationConfiguration_1,
  ),
}).annotate({
  description: "Source Code configuration",
  identifier: "SourceConfiguration_1",
});

const InstanceConfiguration_1 = Schema.Struct({
  Cpu: Schema.optionalKey(
    Schema.String.annotate({ description: "CPU" }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(9),
      resourcePattern_5,
    ),
  ),
  Memory: Schema.optionalKey(
    Schema.String.annotate({ description: "Memory" }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(6),
      resourcePattern_6,
    ),
  ),
  InstanceRoleArn: Schema.optionalKey(RoleArn),
}).annotate({
  description: "Instance Configuration",
  identifier: "InstanceConfiguration_1",
});

const EgressConfiguration_1 = Schema.Struct({
  EgressType: ResourceInputAlternatives,
  VpcConnectorArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the App Runner VpcConnector.",
    }).check(
      Schema.isMinCodePoints(44),
      Schema.isMaxCodePoints(1011),
      resourcePattern_4,
    ),
  ),
}).annotate({
  description: "Network egress configuration",
  identifier: "EgressConfiguration_1",
});

const NetworkConfiguration_1 = Schema.Struct({
  EgressConfiguration: Schema.optionalKey(EgressConfiguration_1),
  IngressConfiguration: Schema.optionalKey(IngressConfiguration),
  IpAddressType: Schema.optionalKey(ResourceInputAlternatives_1),
}).annotate({
  description: "Network configuration",
  identifier: "NetworkConfiguration_1",
});

export type AWSServiceProps = typeof AWSServicePropsSchema.Type;

export const AWSServiceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apprunner",
  resource: "service",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ServiceName"], ["EncryptionConfiguration"], ["Tags"]],
  },
  primaryIdentifier: ["/properties/ServiceArn"],
});

export const AWSServicePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ServiceName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The AppRunner Service Name.",
      }).check(
        Schema.isMinCodePoints(4),
        Schema.isMaxCodePoints(40),
        resourcePattern_9,
      ),
    ),
    SourceConfiguration: SourceConfiguration,
    InstanceConfiguration: Schema.optionalKey(InstanceConfiguration),
    Tags: Schema.optionalKey(ResourceInputItems),
    EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
    HealthCheckConfiguration: Schema.optionalKey(HealthCheckConfiguration),
    ObservabilityConfiguration: Schema.optionalKey(
      ServiceObservabilityConfiguration,
    ),
    AutoScalingConfigurationArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "Autoscaling configuration ARN",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1011),
        resourcePattern_4,
      ),
    ),
    NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  }),
  AWSServiceResourceSchema,
);

export type AWSServiceOutputs = typeof AWSServiceOutputsSchema.Type;

export const AWSServiceOutputsSchema = Schema.Struct({
  ServiceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the AppRunner Service.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_4,
    ),
  ),
  ServiceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The AppRunner Service Id" }).check(
      Schema.isMinCodePoints(32),
      Schema.isMaxCodePoints(32),
    ),
  ),
  ServiceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Service Url of the AppRunner Service.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({ description: "AppRunner Service status." }),
  ),
});

export type AWSServiceRequest = typeof AWSServiceRequestSchema.Type;

export const AWSServiceRequestSchema = Schema.Struct({
  ServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AppRunner Service Name.",
    }).check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(40),
      resourcePattern_9,
    ),
  ),
  SourceConfiguration: SourceConfiguration_1,
  InstanceConfiguration: Schema.optionalKey(InstanceConfiguration_1),
  Tags: Schema.optionalKey(ResourceInputItems),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  HealthCheckConfiguration: Schema.optionalKey(HealthCheckConfiguration),
  ObservabilityConfiguration: Schema.optionalKey(
    ServiceObservabilityConfiguration,
  ),
  AutoScalingConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Autoscaling configuration ARN",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_4,
    ),
  ),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration_1),
});

/**
 * The AWSServiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apprunner"),
  resource: Schema.tag("service"),
});

/**
 * The AWSServiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceResource<
  Props = AWSServiceProps,
> extends ResourceDeclaration<typeof AWSServiceResourceTypeSchema.Type, Props> {
  /**
   * The ServiceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceArn() {
    return this.readOutput(
      "ServiceArn",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.ServiceArn),
    );
  }
  /**
   * The ServiceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceId() {
    return this.readOutput(
      "ServiceId",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.ServiceId),
    );
  }
  /**
   * The ServiceUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceUrl() {
    return this.readOutput(
      "ServiceUrl",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.ServiceUrl),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSServiceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceResource(fields);
}

/**
 * The AWSService function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSService = Effect.fn("AWSService")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSServicePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceResourceTypeSchema,
    {
      propsSchema: AWSServicePropsSchema,
      requestSchema: AWSServiceRequestSchema,
      outputsSchema: AWSServiceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceResource = createAWSServiceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
