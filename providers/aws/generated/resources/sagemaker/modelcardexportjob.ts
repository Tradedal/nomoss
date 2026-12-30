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
  new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:model-card\\/.*)?([a-zA-Z0-9](-*[a-zA-Z0-9]){0,62})$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-card\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/export-job\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
    "u",
  ),
);

const ModelCardExportOutputConfig = Schema.Struct({
  S3OutputPath: Schema.String.annotate({
    description: "The Amazon S3 output path to export your model card PDF.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_1),
}).annotate({
  description:
    "Configure the export output details for an Amazon SageMaker Model Card.",
  identifier: "ModelCardExportOutputConfig",
});

const ResourceInputProperties = Schema.Struct({
  ModelCardExportJobName: Schema.String.annotate({
    description: "The name of the model card export job.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_2,
  ),
  ModelCardName: Schema.String.annotate({
    description:
      "The name or Amazon Resource Name (ARN) of the model card to export.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  ModelCardVersion: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The version of the model card to export. If a version is not provided, then the latest version of the model card is exported.",
    }).check(Schema.isInt()),
  ),
  OutputConfig: ModelCardExportOutputConfig,
});

const ModelCardExportArtifacts = Schema.Struct({
  S3ExportArtifacts: Schema.String.annotate({
    description: "The Amazon S3 URI of the exported model artifacts.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_1),
}).annotate({
  description: "The artifacts of the model card export job.",
  identifier: "ModelCardExportArtifacts",
});

export type AWSModelCardExportJobProps =
  typeof AWSModelCardExportJobPropsSchema.Type;

export const AWSModelCardExportJobResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "modelcardexportjob",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ModelCardExportJobName"],
        ["ModelCardName"],
        ["ModelCardVersion"],
        ["OutputConfig"],
      ],
    },
    primaryIdentifier: ["/properties/ModelCardExportJobArn"],
  });

export const AWSModelCardExportJobPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSModelCardExportJobResourceSchema,
);

export type AWSModelCardExportJobOutputs =
  typeof AWSModelCardExportJobOutputsSchema.Type;

export const AWSModelCardExportJobOutputsSchema = Schema.Struct({
  ModelCardExportJobArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the model card export job.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["InProgress", "Completed", "Failed"]).annotate({
      description: "The completion status of the model card export job.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time that the model card export job was created.",
      format: "date-time",
    }),
  ),
  LastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time that the model card export job was last modified.",
      format: "date-time",
    }),
  ),
  ExportArtifacts: Schema.optionalKey(ModelCardExportArtifacts),
});

export type AWSModelCardExportJobRequest =
  typeof AWSModelCardExportJobRequestSchema.Type;

export const AWSModelCardExportJobRequestSchema = ResourceInputProperties;

/**
 * The AWSModelCardExportJobResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSModelCardExportJobResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("modelcardexportjob"),
});

/**
 * The AWSModelCardExportJobResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSModelCardExportJobResource<
  Props = AWSModelCardExportJobProps,
> extends ResourceDeclaration<
  typeof AWSModelCardExportJobResourceTypeSchema.Type,
  Props
> {
  /**
   * The ModelCardExportJobArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModelCardExportJobArn() {
    return this.readOutput(
      "ModelCardExportJobArn",
      Schema.requiredKey(
        AWSModelCardExportJobOutputsSchema.fields.ModelCardExportJobArn,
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
      Schema.requiredKey(AWSModelCardExportJobOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSModelCardExportJobOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedAt() {
    return this.readOutput(
      "LastModifiedAt",
      Schema.requiredKey(
        AWSModelCardExportJobOutputsSchema.fields.LastModifiedAt,
      ),
    );
  }
  /**
   * The ExportArtifacts getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExportArtifacts() {
    return this.readOutput(
      "ExportArtifacts",
      Schema.requiredKey(
        AWSModelCardExportJobOutputsSchema.fields.ExportArtifacts,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSModelCardExportJobOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSModelCardExportJobOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSModelCardExportJobDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSModelCardExportJobDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSModelCardExportJobResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelCardExportJobResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSModelCardExportJobResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSModelCardExportJobResource(fields);
}

/**
 * The AWSModelCardExportJob function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSModelCardExportJob = Effect.fn("AWSModelCardExportJob")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSModelCardExportJobProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSModelCardExportJobPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSModelCardExportJobResourceTypeSchema,
      {
        propsSchema: AWSModelCardExportJobPropsSchema,
        requestSchema: AWSModelCardExportJobRequestSchema,
        outputsSchema: AWSModelCardExportJobOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSModelCardExportJobResource =
      createAWSModelCardExportJobDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
