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
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-9A-Za-z][A-Za-z0-9\\-_]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9._/-]+", "u"),
);

const EMREKSConfiguration = Schema.Struct({
  Classification: Schema.String,
  Properties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<EMREKSConfiguration> => EMREKSConfiguration,
      ),
    ).check(Schema.isMaxLength(100)),
  ),
}).annotate({ identifier: "EMREKSConfiguration" });

const ContainerLogRotationConfiguration = Schema.Struct({
  RotationSize: Schema.String,
  MaxFilesToKeep: Schema.Int,
}).annotate({ identifier: "ContainerLogRotationConfiguration" });

const CloudWatchMonitoringConfiguration = Schema.Struct({
  LogGroupName: Schema.String,
  LogStreamNamePrefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CloudWatchMonitoringConfiguration" });

const S3MonitoringConfiguration = Schema.Struct({
  LogUri: Schema.String,
}).annotate({ identifier: "S3MonitoringConfiguration" });

const MonitoringConfiguration = Schema.Struct({
  PersistentAppUI: Schema.optionalKey(Schema.Literals(["ENABLED", "DISABLED"])),
  ContainerLogRotationConfiguration: Schema.optionalKey(
    ContainerLogRotationConfiguration,
  ),
  CloudWatchMonitoringConfiguration: Schema.optionalKey(
    CloudWatchMonitoringConfiguration,
  ),
  S3MonitoringConfiguration: Schema.optionalKey(S3MonitoringConfiguration),
}).annotate({ identifier: "MonitoringConfiguration" });

const ConfigurationOverrides = Schema.Struct({
  ApplicationConfiguration: Schema.optionalKey(
    Schema.Array(EMREKSConfiguration).check(Schema.isMaxLength(100)),
  ),
  MonitoringConfiguration: Schema.optionalKey(MonitoringConfiguration),
}).annotate({ identifier: "ConfigurationOverrides" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A user-defined key, which is the minimum required information for a valid tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "A user-defined value, which is optional in a tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "An array of key-value pairs to apply to this managed endpoint.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const Certificate = Schema.Struct({
  CertificateArn: Schema.optionalKey(Schema.String),
  CertificateData: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Certificate" });

const EMREKSConfiguration_1 = Schema.Struct({
  Classification: Schema.String,
  Properties: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  Configurations: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<EMREKSConfiguration_1> => EMREKSConfiguration_1,
      ),
    ).check(Schema.isMaxLength(100)),
  ),
}).annotate({ identifier: "EMREKSConfiguration_1" });

const ConfigurationOverrides_1 = Schema.Struct({
  ApplicationConfiguration: Schema.optionalKey(
    Schema.Array(EMREKSConfiguration_1).check(Schema.isMaxLength(100)),
  ),
  MonitoringConfiguration: Schema.optionalKey(MonitoringConfiguration),
}).annotate({ identifier: "ConfigurationOverrides_1" });

export type AWSEndpointProps = typeof AWSEndpointPropsSchema.Type;

export const AWSEndpointResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "emrcontainers",
  resource: "endpoint",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["VirtualClusterId"],
      ["Type"],
      ["ReleaseLabel"],
      ["ExecutionRoleArn"],
      ["ConfigurationOverrides"],
      ["SessionIdleTimeoutInMinutes"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSEndpointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the managed endpoint.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_2,
      ),
    ),
    VirtualClusterId: Schema.String.annotate({
      description:
        "The ID of the virtual cluster for which the managed endpoint is created.",
    }),
    Type: Schema.String.annotate({
      description: "The type of the managed endpoint.",
    }),
    ReleaseLabel: Schema.String.annotate({
      description: "The Amazon EMR release label.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
    ExecutionRoleArn: Schema.String.annotate({
      description: "The execution role ARN for the managed endpoint.",
    }),
    ConfigurationOverrides: Schema.optionalKey(ConfigurationOverrides),
    Tags: Schema.optionalKey(ResourceInputItems),
    SessionIdleTimeoutInMinutes: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The idle timeout in minutes for sessions on the managed endpoint.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(1440),
      ),
    ),
  }),
  AWSEndpointResourceSchema,
);

export type AWSEndpointOutputs = typeof AWSEndpointOutputsSchema.Type;

export const AWSEndpointOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the managed endpoint." }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the managed endpoint." }),
  ),
  ServerUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The server URL of the managed endpoint.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the managed endpoint.",
    }),
  ),
  StateDetails: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Additional details about the state of the managed endpoint.",
    }),
  ),
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description: "The reason for a failed managed endpoint.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time when the managed endpoint was created.",
    }),
  ),
  SecurityGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: "The security group associated with the managed endpoint.",
    }),
  ),
  CertificateAuthority: Schema.optionalKey(Certificate),
  AuthProxyUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The auth proxy URL for Spark Connect connections.",
    }),
  ),
});

export type AWSEndpointRequest = typeof AWSEndpointRequestSchema.Type;

export const AWSEndpointRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the managed endpoint.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  VirtualClusterId: Schema.String.annotate({
    description:
      "The ID of the virtual cluster for which the managed endpoint is created.",
  }),
  Type: Schema.String.annotate({
    description: "The type of the managed endpoint.",
  }),
  ReleaseLabel: Schema.String.annotate({
    description: "The Amazon EMR release label.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  ExecutionRoleArn: Schema.String.annotate({
    description: "The execution role ARN for the managed endpoint.",
  }),
  ConfigurationOverrides: Schema.optionalKey(ConfigurationOverrides_1),
  Tags: Schema.optionalKey(ResourceInputItems),
  SessionIdleTimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The idle timeout in minutes for sessions on the managed endpoint.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1440),
    ),
  ),
});

/**
 * The AWSEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emrcontainers"),
  resource: Schema.tag("endpoint"),
});

/**
 * The AWSEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEndpointResource<
  Props = AWSEndpointProps,
> extends ResourceDeclaration<
  typeof AWSEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.Id),
    );
  }
  /**
   * The ServerUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServerUrl() {
    return this.readOutput(
      "ServerUrl",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.ServerUrl),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.State),
    );
  }
  /**
   * The StateDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateDetails() {
    return this.readOutput(
      "StateDetails",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.StateDetails),
    );
  }
  /**
   * The FailureReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReason() {
    return this.readOutput(
      "FailureReason",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.FailureReason),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The SecurityGroup getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecurityGroup() {
    return this.readOutput(
      "SecurityGroup",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.SecurityGroup),
    );
  }
  /**
   * The CertificateAuthority getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateAuthority() {
    return this.readOutput(
      "CertificateAuthority",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.CertificateAuthority),
    );
  }
  /**
   * The AuthProxyUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthProxyUrl() {
    return this.readOutput(
      "AuthProxyUrl",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.AuthProxyUrl),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEndpointResource(fields);
}

/**
 * The AWSEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEndpoint = Effect.fn("AWSEndpoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEndpointPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEndpointResourceTypeSchema,
    {
      propsSchema: AWSEndpointPropsSchema,
      requestSchema: AWSEndpointRequestSchema,
      outputsSchema: AWSEndpointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEndpointResource = createAWSEndpointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type EMREKSConfiguration = {
  readonly Classification: string;
  readonly Properties?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly Configurations?: globalThis.ReadonlyArray<EMREKSConfiguration>;
};

type ContainerLogRotationConfiguration = {
  readonly RotationSize: string;
  readonly MaxFilesToKeep: number;
};

type CloudWatchMonitoringConfiguration = {
  readonly LogGroupName: string;
  readonly LogStreamNamePrefix?: string;
};

type S3MonitoringConfiguration = {
  readonly LogUri: string;
};

type MonitoringConfiguration = {
  readonly PersistentAppUI?: "ENABLED" | "DISABLED";
  readonly ContainerLogRotationConfiguration?: ContainerLogRotationConfiguration;
  readonly CloudWatchMonitoringConfiguration?: CloudWatchMonitoringConfiguration;
  readonly S3MonitoringConfiguration?: S3MonitoringConfiguration;
};

type ConfigurationOverrides = {
  readonly ApplicationConfiguration?: globalThis.ReadonlyArray<EMREKSConfiguration>;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
};

type Tag = {
  readonly Key: string;
  readonly Value: string;
};

type ResourceInputItems = globalThis.ReadonlyArray<Tag>;

type Certificate = {
  readonly CertificateArn?: string;
  readonly CertificateData?: string;
};

type EMREKSConfiguration_1 = {
  readonly Classification: string;
  readonly Properties?: {
    readonly [x: string]: string;
  };
  readonly Configurations?: globalThis.ReadonlyArray<EMREKSConfiguration_1>;
};

type ConfigurationOverrides_1 = {
  readonly ApplicationConfiguration?: globalThis.ReadonlyArray<EMREKSConfiguration_1>;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
};
