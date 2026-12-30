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

const ImageTestsConfiguration = Schema.Struct({
  ImageTestsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Defines if tests should be executed when building this image.",
    }),
  ),
  TimeoutMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time in minutes that tests are permitted to run.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(1440),
    ),
  ),
}).annotate({
  description: "Image tests configuration.",
  identifier: "ImageTestsConfiguration",
});

const ResourceInputAlternatives = Schema.Literals([
  "DISABLED",
  "ENABLED",
]).annotate({ description: "The status of the image pipeline." });

const AutoDisablePolicy = Schema.Struct({
  FailureCount: Schema.Number.annotate({
    description:
      "The number of consecutive failures after which the pipeline should be automatically disabled.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
}).annotate({
  description: "The auto-disable policy configuration for the image pipeline.",
  identifier: "AutoDisablePolicy",
});

const Schedule = Schema.Struct({
  ScheduleExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The expression determines how often EC2 Image Builder evaluates your pipelineExecutionStartCondition.",
    }),
  ),
  PipelineExecutionStartCondition: Schema.optionalKey(
    Schema.Literals([
      "EXPRESSION_MATCH_ONLY",
      "EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE",
    ]).annotate({
      description:
        "The condition configures when the pipeline should trigger a new image build.",
    }),
  ),
  AutoDisablePolicy: Schema.optionalKey(AutoDisablePolicy),
}).annotate({
  description: "The schedule of the image pipeline.",
  identifier: "Schedule",
});

const WorkflowParameterValue = Schema.String.annotate({
  description: "The value associated with the workflow parameter",
  identifier: "WorkflowParameterValue",
});

const WorkflowParameter = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.Array(WorkflowParameterValue)),
}).annotate({
  description: "A parameter associated with the workflow",
  identifier: "WorkflowParameter",
});

const WorkflowConfiguration = Schema.Struct({
  WorkflowArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the workflow",
    }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(WorkflowParameter).annotate({
      description: "The parameters associated with the workflow",
    }),
  ),
  ParallelGroup: Schema.optionalKey(
    Schema.String.annotate({ description: "The parallel group name" }),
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
        "The name of the container repository that Amazon Inspector scans to identify findings for your container images. The name includes the path for the repository location. If you don't provide this information, Image Builder creates a repository in your account named image-builder-image-scanning-repository to use for vulnerability scans for your output container images.",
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
    "Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.",
  identifier: "ImageScanningConfiguration",
});

const PipelineLoggingConfiguration = Schema.Struct({
  ImageLogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the log group for image build logs.",
    }),
  ),
  PipelineLogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the log group for pipeline execution logs.",
    }),
  ),
}).annotate({
  description: "The logging configuration settings for the image pipeline.",
  identifier: "PipelineLoggingConfiguration",
});

export type AWSImagePipelineProps = typeof AWSImagePipelinePropsSchema.Type;

export const AWSImagePipelineResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "imagebuilder",
    resource: "imagepipeline",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSImagePipelinePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the image pipeline.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the image pipeline.",
      }),
    ),
    ImageTestsConfiguration: Schema.optionalKey(ImageTestsConfiguration),
    Status: Schema.optionalKey(ResourceInputAlternatives),
    Schedule: Schema.optionalKey(Schedule),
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
    ContainerRecipeArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("imagebuilder"),
              resource: Schema.Literal("containerrecipe"),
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
            "The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.",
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
            "The Amazon Resource Name (ARN) of the distribution configuration associated with this image pipeline.",
        }),
      ]),
    ),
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
            "The Amazon Resource Name (ARN) of the infrastructure configuration associated with this image pipeline.",
        }),
      ]),
    ),
    Workflows: Schema.optionalKey(ResourceInputItems),
    EnhancedImageMetadataEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Collects additional information about the image being created, including the operating system (OS) version and package list.",
      }),
    ),
    ImageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
    ExecutionRole: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The execution role name/ARN for the image build, if provided",
      }),
    ),
    LoggingConfiguration: Schema.optionalKey(PipelineLoggingConfiguration),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "The tags of this image pipeline." }),
    ),
    ImageTags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "The tags to be applied to images created by this pipeline.",
      }),
    ),
  }),
  AWSImagePipelineResourceSchema,
);

export type AWSImagePipelineOutputs = typeof AWSImagePipelineOutputsSchema.Type;

export const AWSImagePipelineOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the image pipeline.",
    }),
  ),
  DeploymentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The deployment ID of the pipeline, used for resource create/update triggers.",
    }),
  ),
});

export type AWSImagePipelineRequest = typeof AWSImagePipelineRequestSchema.Type;

export const AWSImagePipelineRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the image pipeline." }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the image pipeline.",
    }),
  ),
  ImageTestsConfiguration: Schema.optionalKey(ImageTestsConfiguration),
  Status: Schema.optionalKey(ResourceInputAlternatives),
  Schedule: Schema.optionalKey(Schedule),
  ImageRecipeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.",
    }),
  ),
  ContainerRecipeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.",
    }),
  ),
  DistributionConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the distribution configuration associated with this image pipeline.",
    }),
  ),
  InfrastructureConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the infrastructure configuration associated with this image pipeline.",
    }),
  ),
  Workflows: Schema.optionalKey(ResourceInputItems),
  EnhancedImageMetadataEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Collects additional information about the image being created, including the operating system (OS) version and package list.",
    }),
  ),
  ImageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
  ExecutionRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The execution role name/ARN for the image build, if provided",
    }),
  ),
  LoggingConfiguration: Schema.optionalKey(PipelineLoggingConfiguration),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "The tags of this image pipeline." }),
  ),
  ImageTags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "The tags to be applied to images created by this pipeline.",
    }),
  ),
});

/**
 * The AWSImagePipelineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSImagePipelineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("imagebuilder"),
  resource: Schema.tag("imagepipeline"),
});

/**
 * The AWSImagePipelineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSImagePipelineResource<
  Props = AWSImagePipelineProps,
> extends ResourceDeclaration<
  typeof AWSImagePipelineResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSImagePipelineOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DeploymentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentId() {
    return this.readOutput(
      "DeploymentId",
      Schema.requiredKey(AWSImagePipelineOutputsSchema.fields.DeploymentId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSImagePipelineOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSImagePipelineOutputsSchema.fields, name);
  }
}

/**
 * The createAWSImagePipelineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSImagePipelineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSImagePipelineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSImagePipelineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSImagePipelineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSImagePipelineResource(fields);
}

/**
 * The AWSImagePipeline function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSImagePipeline = Effect.fn("AWSImagePipeline")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSImagePipelineProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSImagePipelinePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSImagePipelineResourceTypeSchema,
      {
        propsSchema: AWSImagePipelinePropsSchema,
        requestSchema: AWSImagePipelineRequestSchema,
        outputsSchema: AWSImagePipelineOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSImagePipelineResource =
      createAWSImagePipelineDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
