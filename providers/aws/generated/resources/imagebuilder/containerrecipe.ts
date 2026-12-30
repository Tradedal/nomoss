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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".{1,}", "u"));

const ComponentParameter = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the component parameter to set.",
  }),
  Value: Schema.Array(Schema.String).annotate({
    description: "Sets the value for the named component parameter.",
  }),
}).annotate({
  description:
    "Contains a key/value pair that sets the named component parameter.",
  identifier: "ComponentParameter",
});

const ComponentConfiguration = Schema.Struct({
  ComponentArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the component.",
    }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(ComponentParameter).annotate({
      description:
        "A group of parameter settings that are used to configure the component for a specific recipe.",
    }),
  ),
}).annotate({
  description: "Configuration details of the component.",
  identifier: "ComponentConfiguration",
});

const ResourceInputItems = Schema.Array(ComponentConfiguration).annotate({
  description:
    "Components for build and test that are included in the container recipe.",
});

const EbsInstanceBlockDeviceSpecification = Schema.Struct({
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Use to configure device encryption.",
    }),
  ),
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Use to configure delete on termination of the associated device.",
    }),
  ),
  Iops: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Use to configure device IOPS.",
    }).check(Schema.isInt()),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Use to configure the KMS key to use when encrypting the device.",
    }),
  ),
  SnapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The snapshot that defines the device contents.",
    }),
  ),
  Throughput: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "For GP3 volumes only - The throughput in MiB/s that the volume supports.",
    }).check(Schema.isInt()),
  ),
  VolumeSize: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Use to override the device's volume size.",
    }).check(Schema.isInt()),
  ),
  VolumeType: Schema.optionalKey(
    Schema.Literals([
      "standard",
      "io1",
      "io2",
      "gp2",
      "gp3",
      "sc1",
      "st1",
    ]).annotate({ description: "Use to override the device's volume type." }),
  ),
}).annotate({
  description: "Amazon EBS-specific block device mapping specifications. ",
  identifier: "EbsInstanceBlockDeviceSpecification",
});

const InstanceBlockDeviceMapping = Schema.Struct({
  DeviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The device to which these mappings apply.",
    }),
  ),
  VirtualName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Use to manage instance ephemeral devices.",
    }),
  ),
  NoDevice: Schema.optionalKey(
    Schema.String.annotate({
      description: "Use to remove a mapping from the parent image.",
    }),
  ),
  Ebs: Schema.optionalKey(EbsInstanceBlockDeviceSpecification),
}).annotate({
  description:
    "Defines block device mappings for the instance used to configure your image. ",
  identifier: "InstanceBlockDeviceMapping",
});

const InstanceConfiguration = Schema.Struct({
  Image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.",
    }),
  ),
  BlockDeviceMappings: Schema.optionalKey(
    Schema.Array(InstanceBlockDeviceMapping).annotate({
      description:
        "Defines the block devices to attach for building an instance from this Image Builder AMI.",
    }),
  ),
}).annotate({
  description:
    "A group of options that can be used to configure an instance for building and testing container images.",
  identifier: "InstanceConfiguration",
});

const ResourceInputAlternatives = Schema.Literals([
  "Windows",
  "Linux",
]).annotate({
  description:
    "Specifies the operating system platform when you use a custom source image.",
});

const TargetContainerRepository = Schema.Struct({
  Service: Schema.optionalKey(
    Schema.Literal("ECR").annotate({
      description: "Specifies the service in which this image was registered.",
    }),
  ),
  RepositoryName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ecr"),
            resource: Schema.Literal("repository"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RepositoryName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the container repository where the output container image is stored. This name is prefixed by the repository location.",
      }),
    ]),
  ),
}).annotate({
  description:
    "The container repository where the output container image is stored.",
  identifier: "TargetContainerRepository",
});

const LatestVersion = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The latest version ARN of the created container recipe.",
    }),
  ),
  Major: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created container recipe, with the same major version.",
    }),
  ),
  Minor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created container recipe, with the same minor version.",
    }),
  ),
  Patch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created container recipe, with the same patch version.",
    }),
  ),
}).annotate({
  description: "The latest version references of the container recipe.",
  identifier: "LatestVersion",
});

const TargetContainerRepository_1 = Schema.Struct({
  Service: Schema.optionalKey(
    Schema.Literal("ECR").annotate({
      description: "Specifies the service in which this image was registered.",
    }),
  ),
  RepositoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the container repository where the output container image is stored. This name is prefixed by the repository location.",
    }),
  ),
}).annotate({
  description:
    "The container repository where the output container image is stored.",
  identifier: "TargetContainerRepository_1",
});

export type AWSContainerRecipeProps = typeof AWSContainerRecipePropsSchema.Type;

export const AWSContainerRecipeResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "imagebuilder",
    resource: "containerrecipe",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Version"],
        ["ContainerType"],
        ["TargetRepository"],
        ["InstanceConfiguration"],
        ["ParentImage"],
        ["Description"],
        ["DockerfileTemplateUri"],
        ["DockerfileTemplateData"],
        ["ImageOsVersionOverride"],
        ["KmsKeyId"],
        ["PlatformOverride"],
        ["WorkingDirectory"],
        ["Components"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSContainerRecipePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the container recipe.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the container recipe.",
      }),
    ),
    Version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The semantic version of the container recipe (<major>.<minor>.<patch>).",
      }),
    ),
    Components: Schema.optionalKey(ResourceInputItems),
    InstanceConfiguration: Schema.optionalKey(InstanceConfiguration),
    DockerfileTemplateData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Dockerfiles are text documents that are used to build Docker containers, and ensure that they contain all of the elements required by the application running inside. The template data consists of contextual variables where Image Builder places build information or scripts, based on your container image recipe.",
      }),
    ),
    DockerfileTemplateUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The S3 URI for the Dockerfile that will be used to build your container image.",
      }),
    ),
    PlatformOverride: Schema.optionalKey(ResourceInputAlternatives),
    ContainerType: Schema.optionalKey(
      Schema.Literal("DOCKER").annotate({
        description: "Specifies the type of container, such as Docker.",
      }),
    ),
    ImageOsVersionOverride: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the operating system version for the source image.",
      }),
    ),
    TargetRepository: Schema.optionalKey(TargetContainerRepository),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Identifies which KMS key is used to encrypt the container image.",
      }),
    ),
    ParentImage: Schema.optionalKey(
      Schema.String.annotate({
        description: "The source image for the container recipe.",
      }),
    ),
    WorkingDirectory: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The working directory to be used during build and test workflows.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description: "Tags that are attached to the container recipe.",
      }),
    ),
  }),
  AWSContainerRecipeResourceSchema,
);

export type AWSContainerRecipeOutputs =
  typeof AWSContainerRecipeOutputsSchema.Type;

export const AWSContainerRecipeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the container recipe.",
    }),
  ),
  LatestVersion: Schema.optionalKey(LatestVersion),
});

export type AWSContainerRecipeRequest =
  typeof AWSContainerRecipeRequestSchema.Type;

export const AWSContainerRecipeRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the container recipe.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the container recipe.",
    }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The semantic version of the container recipe (<major>.<minor>.<patch>).",
    }),
  ),
  Components: Schema.optionalKey(ResourceInputItems),
  InstanceConfiguration: Schema.optionalKey(InstanceConfiguration),
  DockerfileTemplateData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Dockerfiles are text documents that are used to build Docker containers, and ensure that they contain all of the elements required by the application running inside. The template data consists of contextual variables where Image Builder places build information or scripts, based on your container image recipe.",
    }),
  ),
  DockerfileTemplateUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The S3 URI for the Dockerfile that will be used to build your container image.",
    }),
  ),
  PlatformOverride: Schema.optionalKey(ResourceInputAlternatives),
  ContainerType: Schema.optionalKey(
    Schema.Literal("DOCKER").annotate({
      description: "Specifies the type of container, such as Docker.",
    }),
  ),
  ImageOsVersionOverride: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the operating system version for the source image.",
    }),
  ),
  TargetRepository: Schema.optionalKey(TargetContainerRepository_1),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifies which KMS key is used to encrypt the container image.",
    }),
  ),
  ParentImage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The source image for the container recipe.",
    }),
  ),
  WorkingDirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The working directory to be used during build and test workflows.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "Tags that are attached to the container recipe.",
    }),
  ),
});

/**
 * The AWSContainerRecipeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContainerRecipeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("imagebuilder"),
  resource: Schema.tag("containerrecipe"),
});

/**
 * The AWSContainerRecipeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContainerRecipeResource<
  Props = AWSContainerRecipeProps,
> extends ResourceDeclaration<
  typeof AWSContainerRecipeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSContainerRecipeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The LatestVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersion() {
    return this.readOutput(
      "LatestVersion",
      Schema.requiredKey(AWSContainerRecipeOutputsSchema.fields.LatestVersion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContainerRecipeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSContainerRecipeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSContainerRecipeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContainerRecipeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContainerRecipeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContainerRecipeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContainerRecipeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContainerRecipeResource(fields);
}

/**
 * The AWSContainerRecipe function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContainerRecipe = Effect.fn("AWSContainerRecipe")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSContainerRecipeProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSContainerRecipePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSContainerRecipeResourceTypeSchema,
      {
        propsSchema: AWSContainerRecipePropsSchema,
        requestSchema: AWSContainerRecipeRequestSchema,
        outputsSchema: AWSContainerRecipeOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSContainerRecipeResource =
      createAWSContainerRecipeDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
