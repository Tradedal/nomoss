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

const EcrConfiguration = Schema.Struct({
  ContainerTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Tags for Image Builder to apply the output container image that is scanned. Tags can help you identify and manage your scanned images.",
    }),
  ),
  RepositoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the container repository that Amazon Inspector scans to identify findings for your container images. The name includes the path for the repository location. If you don’t provide this information, Image Builder creates a repository in your account named image-builder-image-scanning-repository to use for vulnerability scans for your output container images.",
    }),
  ),
}).annotate({
  description:
    "Settings for Image Builder to configure the ECR repository and output container images that are scanned.",
  identifier: "EcrConfiguration",
});

const ImageScanningConfiguration = Schema.Struct({
  EcrConfiguration: Schema.optionalKey(EcrConfiguration),
  ImageScanningEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This sets whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.",
    }),
  ),
}).annotate({
  description:
    "Contains settings for Image Builder image resource and container image scans.",
  identifier: "ImageScanningConfiguration",
});

const WorkflowParameterValue = Schema.String.annotate({
  description: "The value associated with the workflow parameter",
  identifier: "WorkflowParameterValue",
});

const WorkflowParameter = Schema.Struct({
  Value: Schema.optionalKey(Schema.Array(WorkflowParameterValue)),
  Name: Schema.optionalKey(Schema.String),
}).annotate({
  description: "A parameter associated with the workflow",
  identifier: "WorkflowParameter",
});

const WorkflowConfiguration = Schema.Struct({
  ParallelGroup: Schema.optionalKey(
    Schema.String.annotate({ description: "The parallel group name" }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(WorkflowParameter).annotate({
      description: "The parameters associated with the workflow",
    }),
  ),
  WorkflowArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the workflow",
    }),
  ),
  OnFailure: Schema.optionalKey(
    Schema.Literals(["CONTINUE", "ABORT"]).annotate({
      description: "Define execution decision in case of workflow failure",
    }),
  ),
}).annotate({
  description: "The workflow configuration of the image",
  identifier: "WorkflowConfiguration",
});

const ResourceInputItems = Schema.Array(WorkflowConfiguration).annotate({
  description: "Workflows to define the image build process",
});

const ImagePipelineExecutionSettings = Schema.Struct({
  DeploymentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The deployment ID of the pipeline, used to trigger new image pipeline executions.",
    }),
  ),
  OnUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to trigger the image pipeline when the pipeline is updated. False by default.",
    }),
  ),
}).annotate({
  description: "The settings for starting an image pipeline execution.",
  identifier: "ImagePipelineExecutionSettings",
});

const DeletionSettings = Schema.Struct({
  ExecutionRole: Schema.String.annotate({
    description:
      "The execution role to use for deleting the image, as well as underlying resources.",
  }),
}).annotate({
  description:
    "The deletion settings of the image, indicating whether to delete the underlying resources in addition to the image.",
  identifier: "DeletionSettings",
});

const ImageLoggingConfiguration = Schema.Struct({
  LogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the log group for image build logs.",
    }),
  ),
}).annotate({
  description: "The logging configuration settings for the image.",
  identifier: "ImageLoggingConfiguration",
});

const ImageTestsConfiguration = Schema.Struct({
  TimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({ description: "TimeoutMinutes" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(1440),
    ),
  ),
  ImageTestsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "ImageTestsEnabled" }),
  ),
}).annotate({
  description: "The image tests configuration used when creating this image.",
  identifier: "ImageTestsConfiguration",
});

const LatestVersion = Schema.Struct({
  Major: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created image, with the same major version.",
    }),
  ),
  Minor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created image, with the same minor version.",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The latest version ARN of the created image.",
    }),
  ),
  Patch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created image, with the same patch version.",
    }),
  ),
}).annotate({
  description: "The latest version references of the image.",
  identifier: "LatestVersion",
});

export type AWSImageProps = typeof AWSImagePropsSchema.Type;

export const AWSImageResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "imagebuilder",
  resource: "image",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ImageRecipeArn"],
      ["ContainerRecipeArn"],
      ["InfrastructureConfigurationArn"],
      ["Workflows"],
      ["DistributionConfigurationArn"],
      ["ImageTestsConfiguration"],
      ["ImageScanningConfiguration"],
      ["EnhancedImageMetadataEnabled"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSImagePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ImageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
    ContainerRecipeArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.",
      }),
    ),
    Workflows: Schema.optionalKey(ResourceInputItems),
    ImagePipelineExecutionSettings: Schema.optionalKey(
      ImagePipelineExecutionSettings,
    ),
    DeletionSettings: Schema.optionalKey(DeletionSettings),
    InfrastructureConfigurationArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("imagebuilder"),
              resource: Schema.Literal("infrastructureconfiguration"),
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
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the infrastructure configuration.",
        }),
      ]),
    ),
    ImageRecipeArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("imagebuilder"),
              resource: Schema.Literal("imagerecipe"),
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
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.",
        }),
      ]),
    ),
    DistributionConfigurationArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("imagebuilder"),
              resource: Schema.Literal("distributionconfiguration"),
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
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the distribution configuration.",
        }),
      ]),
    ),
    LoggingConfiguration: Schema.optionalKey(ImageLoggingConfiguration),
    ImageTestsConfiguration: Schema.optionalKey(ImageTestsConfiguration),
    EnhancedImageMetadataEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Collects additional information about the image being created, including the operating system (OS) version and package list.",
      }),
    ),
    ExecutionRole: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The execution role name/ARN for the image build, if provided",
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
      ).annotate({ description: "The tags associated with the image." }),
    ),
  }),
  AWSImageResourceSchema,
);

export type AWSImageOutputs = typeof AWSImageOutputsSchema.Type;

export const AWSImageOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the image.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the image." }),
  ),
  ImageId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AMI ID of the EC2 AMI in current region.",
    }),
  ),
  ImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URI for containers created in current Region with default ECR image tag",
    }),
  ),
  LatestVersion: Schema.optionalKey(LatestVersion),
});

export type AWSImageRequest = typeof AWSImageRequestSchema.Type;

export const AWSImageRequestSchema = Schema.Struct({
  ImageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
  ContainerRecipeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.",
    }),
  ),
  Workflows: Schema.optionalKey(ResourceInputItems),
  ImagePipelineExecutionSettings: Schema.optionalKey(
    ImagePipelineExecutionSettings,
  ),
  DeletionSettings: Schema.optionalKey(DeletionSettings),
  InfrastructureConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the infrastructure configuration.",
    }),
  ),
  ImageRecipeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.",
    }),
  ),
  DistributionConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the distribution configuration.",
    }),
  ),
  LoggingConfiguration: Schema.optionalKey(ImageLoggingConfiguration),
  ImageTestsConfiguration: Schema.optionalKey(ImageTestsConfiguration),
  EnhancedImageMetadataEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Collects additional information about the image being created, including the operating system (OS) version and package list.",
    }),
  ),
  ExecutionRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The execution role name/ARN for the image build, if provided",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "The tags associated with the image." }),
  ),
});

/**
 * The AWSImageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSImageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("imagebuilder"),
  resource: Schema.tag("image"),
});

/**
 * The AWSImageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSImageResource<
  Props = AWSImageProps,
> extends ResourceDeclaration<typeof AWSImageResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSImageOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSImageOutputsSchema.fields.Name),
    );
  }
  /**
   * The ImageId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ImageId() {
    return this.readOutput(
      "ImageId",
      Schema.requiredKey(AWSImageOutputsSchema.fields.ImageId),
    );
  }
  /**
   * The ImageUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ImageUri() {
    return this.readOutput(
      "ImageUri",
      Schema.requiredKey(AWSImageOutputsSchema.fields.ImageUri),
    );
  }
  /**
   * The LatestVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersion() {
    return this.readOutput(
      "LatestVersion",
      Schema.requiredKey(AWSImageOutputsSchema.fields.LatestVersion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSImageOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSImageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSImageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSImageDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSImageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSImageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSImageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSImageResource(fields);
}

/**
 * The AWSImage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSImage = Effect.fn("AWSImage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSImageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSImagePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSImageResourceTypeSchema, {
    propsSchema: AWSImagePropsSchema,
    requestSchema: AWSImageRequestSchema,
    outputsSchema: AWSImageOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSImageResource = createAWSImageDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
