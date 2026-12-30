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
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\/[\\s\\S]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(\\/+[^\\/]+\\/*)+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^\\d+\\.\\d+\\.\\d+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_\\.@\\/:]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^sha256:[a-fA-F0-9]{64}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:.*:containergroupdefinition\\/[a-zA-Z0-9\\-]+(:[0-9]+)?$",
    "u",
  ),
);

const ContainerDependency = Schema.Struct({
  ContainerName: Schema.String.annotate({
    description:
      "A descriptive label for the container definition. The container being defined depends on this container's condition.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Condition: Schema.Literals([
    "START",
    "COMPLETE",
    "SUCCESS",
    "HEALTHY",
  ]).annotate({ description: "The type of dependency." }),
}).annotate({
  description: "A dependency that impacts a container's startup and shutdown.",
  identifier: "ContainerDependency",
});

const ContainerEnvironment = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The environment variable name.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description: "The environment variable value.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
}).annotate({
  description:
    "An environment variable to set inside a container, in the form of a key-value pair.",
  identifier: "ContainerEnvironment",
});

const ContainerPortRange = Schema.Struct({
  FromPort: Schema.Number.annotate({
    description: "A starting value for the range of allowed port numbers.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(60000),
  ),
  Protocol: Schema.Literals(["TCP", "UDP"]).annotate({
    description: "Defines the protocol of these ports.",
  }),
  ToPort: Schema.Number.annotate({
    description:
      "An ending value for the range of allowed port numbers. Port numbers are end-inclusive. This value must be equal to or greater than FromPort.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(60000),
  ),
}).annotate({
  description:
    "A set of one or more port numbers that can be opened on the container.",
  identifier: "ContainerPortRange",
});

const PortConfiguration = Schema.Struct({
  ContainerPortRanges: Schema.Array(ContainerPortRange)
    .annotate({
      description: "Specifies one or more ranges of ports on a container.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
}).annotate({
  description: "Defines the ports on a container.",
  identifier: "PortConfiguration",
});

const ContainerMountPoint = Schema.Struct({
  InstancePath: Schema.String.annotate({
    description: "The path on the host that will be mounted in the container.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_3,
  ),
  ContainerPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path inside the container where the mount is accessible.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_4,
    ),
  ),
  AccessLevel: Schema.optionalKey(
    Schema.Literals(["READ_ONLY", "READ_AND_WRITE"]).annotate({
      description: "The access permissions for the mounted path.",
    }),
  ),
}).annotate({
  description: "Defines the mount point configuration within a container.",
  identifier: "ContainerMountPoint",
});

const LinuxCapabilities = Schema.Struct({
  Include: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "AUDIT_CONTROL",
        "AUDIT_WRITE",
        "BLOCK_SUSPEND",
        "CHOWN",
        "DAC_OVERRIDE",
        "DAC_READ_SEARCH",
        "FOWNER",
        "FSETID",
        "IPC_LOCK",
        "IPC_OWNER",
        "KILL",
        "LEASE",
        "LINUX_IMMUTABLE",
        "MAC_ADMIN",
        "MAC_OVERRIDE",
        "MKNOD",
        "NET_ADMIN",
        "NET_BIND_SERVICE",
        "NET_BROADCAST",
        "NET_RAW",
        "SETFCAP",
        "SETGID",
        "SETPCAP",
        "SETUID",
        "SYS_ADMIN",
        "SYS_BOOT",
        "SYS_CHROOT",
        "SYS_MODULE",
        "SYS_NICE",
        "SYS_PACCT",
        "SYS_PTRACE",
        "SYS_RAWIO",
        "SYS_RESOURCE",
        "SYS_TIME",
        "SYS_TTY_CONFIG",
        "SYSLOG",
        "WAKE_ALARM",
      ]),
    )
      .annotate({
        description:
          "The list of Linux capabilities to add to the container's default configuration.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(37), Schema.isUnique()),
  ),
}).annotate({
  description:
    "A set of Linux capabilities that are added to a container's default Docker configuration. For more detailed information, see the capabilities(7) Linux manual page.",
  identifier: "LinuxCapabilities",
});

const GameServerContainerDefinition = Schema.Struct({
  ContainerName: Schema.String.annotate({
    description:
      "A descriptive label for the container definition. Container definition names must be unique with a container group definition.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  DependsOn: Schema.optionalKey(
    Schema.Array(ContainerDependency)
      .annotate({
        description:
          "A list of container dependencies that determines when this container starts up and shuts down. For container groups with multiple containers, dependencies let you define a startup/shutdown sequence across the containers.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
  ),
  ServerSdkVersion: Schema.String.annotate({
    description: "The version of the server SDK used in this container group",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_5),
  ImageUri: Schema.String.annotate({
    description: "Specifies the image URI of this container.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
  ResolvedImageDigest: Schema.optionalKey(
    Schema.String.annotate({
      description: "The digest of the container image.",
    }).check(resourcePattern_7),
  ),
  EnvironmentOverride: Schema.optionalKey(
    Schema.Array(ContainerEnvironment)
      .annotate({
        description: "The environment variables to pass to a container.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique()),
  ),
  PortConfiguration: Schema.optionalKey(PortConfiguration),
  MountPoints: Schema.optionalKey(
    Schema.Array(ContainerMountPoint)
      .annotate({
        description:
          "A list of mount point configurations to be used in a container.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
  ),
  LinuxCapabilities: Schema.optionalKey(LinuxCapabilities),
}).annotate({
  description:
    "Specifies the information required to run game servers with this container group",
  identifier: "GameServerContainerDefinition",
});

const ContainerHealthCheck = Schema.Struct({
  Command: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  )
    .annotate({
      description:
        "A string array representing the command that the container runs to determine if it is healthy.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
  Interval: Schema.optionalKey(
    Schema.Number.annotate({
      description: "How often (in seconds) the health is checked.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  Timeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "How many seconds the process manager allows the command to run before canceling it.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(30),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
  Retries: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "How many times the process manager will retry the command after a timeout. (The first run of the command does not count as a retry.)",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  StartPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The optional grace period (in seconds) to give a container time to boostrap before teh health check is declared failed.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
}).annotate({
  description:
    "Specifies how the process manager checks the health of containers.",
  identifier: "ContainerHealthCheck",
});

const SupportContainerDefinition = Schema.Struct({
  ContainerName: Schema.String.annotate({
    description: "A descriptive label for the container definition.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Vcpu: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of virtual CPUs to give to the support group",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0.125),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  DependsOn: Schema.optionalKey(
    Schema.Array(ContainerDependency)
      .annotate({
        description:
          "A list of container dependencies that determines when this container starts up and shuts down. For container groups with multiple containers, dependencies let you define a startup/shutdown sequence across the containers.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
  ),
  Essential: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies if the container is essential. If an essential container fails a health check, then all containers in the container group will be restarted. You must specify exactly 1 essential container in a container group.",
    }),
  ),
  ImageUri: Schema.String.annotate({
    description: "Specifies the image URI of this container.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
  ResolvedImageDigest: Schema.optionalKey(
    Schema.String.annotate({
      description: "The digest of the container image.",
    }).check(resourcePattern_7),
  ),
  MemoryHardLimitMebibytes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total memory limit of container groups following this definition in MiB",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(4),
      Schema.isLessThanOrEqualTo(1024000),
    ),
  ),
  EnvironmentOverride: Schema.optionalKey(
    Schema.Array(ContainerEnvironment)
      .annotate({
        description: "The environment variables to pass to a container.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique()),
  ),
  PortConfiguration: Schema.optionalKey(PortConfiguration),
  HealthCheck: Schema.optionalKey(ContainerHealthCheck),
  MountPoints: Schema.optionalKey(
    Schema.Array(ContainerMountPoint)
      .annotate({
        description:
          "A list of mount point configurations to be used in a container.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
  ),
  LinuxCapabilities: Schema.optionalKey(LinuxCapabilities),
}).annotate({
  description: "Supports the function of the main container group",
  identifier: "SupportContainerDefinition",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  OperatingSystem: Schema.Literal("AMAZON_LINUX_2023").annotate({
    description: "The operating system of the container group",
  }),
  Name: Schema.String.annotate({
    description: "A descriptive label for the container group definition.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  ContainerGroupType: Schema.optionalKey(
    Schema.Literals(["GAME_SERVER", "PER_INSTANCE"]).annotate({
      description: "The scope of the container group",
    }),
  ),
  TotalMemoryLimitMebibytes: Schema.Number.annotate({
    description:
      "The total memory limit of container groups following this definition in MiB",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(4),
    Schema.isLessThanOrEqualTo(1024000),
  ),
  TotalVcpuLimit: Schema.Number.annotate({
    description:
      "The total amount of virtual CPUs on the container group definition",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0.125),
    Schema.isLessThanOrEqualTo(10),
  ),
  GameServerContainerDefinition: Schema.optionalKey(
    GameServerContainerDefinition,
  ),
  SupportContainerDefinitions: Schema.optionalKey(
    Schema.Array(SupportContainerDefinition)
      .annotate({
        description:
          "A collection of support container definitions that define the containers in this group.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
  ),
  SourceVersionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "A specific ContainerGroupDefinition version to be updated",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  VersionDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of this version",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSContainerGroupDefinitionProps =
  typeof AWSContainerGroupDefinitionPropsSchema.Type;

export const AWSContainerGroupDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "gamelift",
    resource: "containergroupdefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["ContainerGroupType"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSContainerGroupDefinitionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContainerGroupDefinitionResourceSchema,
);

export type AWSContainerGroupDefinitionOutputs =
  typeof AWSContainerGroupDefinitionOutputsSchema.Type;

export const AWSContainerGroupDefinitionOutputsSchema = Schema.Struct({
  ContainerGroupDefinitionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift container group resource and uniquely identifies it across all AWS Regions.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_8,
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example "1469498468.057").',
    }),
  ),
  VersionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The version of this ContainerGroupDefinition",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["READY", "COPYING", "FAILED"]).annotate({
      description: "A string indicating ContainerGroupDefinition status.",
    }),
  ),
  StatusReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string indicating the reason for ContainerGroupDefinition status.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "A descriptive label for the container group definition.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
});

export type AWSContainerGroupDefinitionRequest =
  typeof AWSContainerGroupDefinitionRequestSchema.Type;

export const AWSContainerGroupDefinitionRequestSchema = ResourceInputProperties;

/**
 * The AWSContainerGroupDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContainerGroupDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("containergroupdefinition"),
});

/**
 * The AWSContainerGroupDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContainerGroupDefinitionResource<
  Props = AWSContainerGroupDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSContainerGroupDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ContainerGroupDefinitionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContainerGroupDefinitionArn() {
    return this.readOutput(
      "ContainerGroupDefinitionArn",
      Schema.requiredKey(
        AWSContainerGroupDefinitionOutputsSchema.fields
          .ContainerGroupDefinitionArn,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSContainerGroupDefinitionOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The VersionNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionNumber() {
    return this.readOutput(
      "VersionNumber",
      Schema.requiredKey(
        AWSContainerGroupDefinitionOutputsSchema.fields.VersionNumber,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(
        AWSContainerGroupDefinitionOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The StatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReason() {
    return this.readOutput(
      "StatusReason",
      Schema.requiredKey(
        AWSContainerGroupDefinitionOutputsSchema.fields.StatusReason,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSContainerGroupDefinitionOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSContainerGroupDefinitionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSContainerGroupDefinitionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSContainerGroupDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContainerGroupDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContainerGroupDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContainerGroupDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContainerGroupDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContainerGroupDefinitionResource(fields);
}

/**
 * The AWSContainerGroupDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContainerGroupDefinition = Effect.fn(
  "AWSContainerGroupDefinition",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSContainerGroupDefinitionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSContainerGroupDefinitionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSContainerGroupDefinitionResourceTypeSchema,
    {
      propsSchema: AWSContainerGroupDefinitionPropsSchema,
      requestSchema: AWSContainerGroupDefinitionRequestSchema,
      outputsSchema: AWSContainerGroupDefinitionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSContainerGroupDefinitionResource =
    createAWSContainerGroupDefinitionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
