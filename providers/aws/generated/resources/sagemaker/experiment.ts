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
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,119}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:experiment\\/",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  ExperimentName: Schema.String.annotate({
    description:
      "The name of the experiment. Must be unique in your AWS account and is not case-sensitive.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(120),
    resourcePattern_1,
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the experiment as displayed. The name does not need to be unique.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(120),
      resourcePattern_1,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the experiment.",
    }).check(Schema.isMaxCodePoints(3072)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Key: Schema.String.annotate({ description: "The tag key." }).check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          resourcePattern_2,
        ),
        Value: Schema.String.annotate({ description: "The tag value." }).check(
          Schema.isMaxCodePoints(256),
          resourcePattern_2,
        ),
      }),
    )
      .annotate({
        description: "A list of tags to associate with the experiment.",
      })
      .check(Schema.isMaxLength(50)),
  ),
});

export type AWSExperimentProps = typeof AWSExperimentPropsSchema.Type;

export const AWSExperimentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "experiment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ExperimentName"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSExperimentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSExperimentResourceSchema,
);

export type AWSExperimentOutputs = typeof AWSExperimentOutputsSchema.Type;

export const AWSExperimentOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the experiment.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the experiment was created.",
      format: "date-time",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the experiment was last modified.",
      format: "date-time",
    }),
  ),
});

export type AWSExperimentRequest = typeof AWSExperimentRequestSchema.Type;

export const AWSExperimentRequestSchema = ResourceInputProperties;

/**
 * The AWSExperimentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSExperimentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("experiment"),
});

/**
 * The AWSExperimentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSExperimentResource<
  Props = AWSExperimentProps,
> extends ResourceDeclaration<
  typeof AWSExperimentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSExperimentOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSExperimentOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSExperimentOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSExperimentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSExperimentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSExperimentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSExperimentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSExperimentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSExperimentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSExperimentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSExperimentResource(fields);
}

/**
 * The AWSExperiment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSExperiment = Effect.fn("AWSExperiment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSExperimentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSExperimentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSExperimentResourceTypeSchema,
    {
      propsSchema: AWSExperimentPropsSchema,
      requestSchema: AWSExperimentRequestSchema,
      outputsSchema: AWSExperimentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSExperimentResource = createAWSExperimentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
