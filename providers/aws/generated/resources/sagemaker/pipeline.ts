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
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const S3Location = Schema.Struct({
  Bucket: Schema.String.annotate({
    description:
      "The name of the S3 bucket where the PipelineDefinition file is stored.",
  }),
  Key: Schema.String.annotate({
    description:
      "The file name of the PipelineDefinition file (Amazon S3 object name).",
  }),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For versioning-enabled buckets, a specific version of the PipelineDefinition file.",
    }),
  ),
  ETag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon S3 ETag (a file checksum) of the PipelineDefinition file. If you don't specify a value, SageMaker skips ETag validation of your PipelineDefinition file.",
    }),
  ),
}).annotate({ identifier: "S3Location" });

const ResourceInputAlternatives = Schema.Union(
  [
    Schema.Struct({
      PipelineDefinitionBody: Schema.String.annotate({
        description:
          "A specification that defines the pipeline in JSON format.",
      }),
    }),
    Schema.Struct({ PipelineDefinitionS3Location: S3Location }),
  ],
  { mode: "oneOf" },
);

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

const ResourceInputProperties = Schema.Struct({
  MaxParallelExecutionSteps: Schema.Number.annotate({
    description: "Maximum parallel execution steps",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
});

export type AWSPipelineProps = typeof AWSPipelinePropsSchema.Type;

export const AWSPipelineResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "pipeline",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PipelineName"]],
  },
  primaryIdentifier: ["/properties/PipelineName"],
});

export const AWSPipelinePropsSchema = annotateResourceSchema(
  Schema.Struct({
    PipelineName: Schema.String.annotate({
      description: "The name of the Pipeline.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    PipelineDisplayName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The display name of the Pipeline.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_1,
      ),
    ),
    PipelineDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the Pipeline.",
      }).check(Schema.isMaxCodePoints(3072)),
    ),
    PipelineDefinition: ResourceInputAlternatives,
    RoleArn: Schema.Union([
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
      Schema.String.annotate({ description: "Role Arn" }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
    ParallelismConfiguration: Schema.optionalKey(ResourceInputProperties),
  }),
  AWSPipelineResourceSchema,
);

export type AWSPipelineOutputs = typeof AWSPipelineOutputsSchema.Type;

export const AWSPipelineOutputsSchema = Schema.Struct({
  PipelineName: Schema.String.annotate({
    description: "The name of the Pipeline.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSPipelineRequest = typeof AWSPipelineRequestSchema.Type;

export const AWSPipelineRequestSchema = Schema.Struct({
  PipelineName: Schema.String.annotate({
    description: "The name of the Pipeline.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  PipelineDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The display name of the Pipeline.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  PipelineDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the Pipeline.",
    }).check(Schema.isMaxCodePoints(3072)),
  ),
  PipelineDefinition: ResourceInputAlternatives,
  RoleArn: Schema.String.annotate({ description: "Role Arn" }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  ParallelismConfiguration: Schema.optionalKey(ResourceInputProperties),
});

/**
 * The AWSPipelineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPipelineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("pipeline"),
});

/**
 * The AWSPipelineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPipelineResource<
  Props = AWSPipelineProps,
> extends ResourceDeclaration<
  typeof AWSPipelineResourceTypeSchema.Type,
  Props
> {
  /**
   * The PipelineName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PipelineName() {
    return this.readOutput(
      "PipelineName",
      AWSPipelineOutputsSchema.fields.PipelineName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPipelineOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPipelineOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPipelineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPipelineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPipelineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPipelineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPipelineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPipelineResource(fields);
}

/**
 * The AWSPipeline function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPipeline = Effect.fn("AWSPipeline")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPipelineProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPipelinePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPipelineResourceTypeSchema,
    {
      propsSchema: AWSPipelinePropsSchema,
      requestSchema: AWSPipelineRequestSchema,
      outputsSchema: AWSPipelineOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPipelineResource = createAWSPipelineDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
