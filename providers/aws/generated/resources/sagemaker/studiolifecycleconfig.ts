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
  new globalThis.RegExp("[\\S\\s]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:studio-lifecycle-config\\/.*",
    "u",
  ),
);

const Tag = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  StudioLifecycleConfigAppType: Schema.Literals([
    "JupyterServer",
    "KernelGateway",
    "CodeEditor",
    "JupyterLab",
  ]).annotate({
    description:
      "The App type that the Lifecycle Configuration is attached to.",
  }),
  StudioLifecycleConfigContent: Schema.String.annotate({
    description:
      "The content of your Amazon SageMaker Studio Lifecycle Configuration script. This content must be base64 encoded.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16384),
    resourcePattern_1,
  ),
  StudioLifecycleConfigName: Schema.String.annotate({
    description:
      "The name of the Amazon SageMaker Studio Lifecycle Configuration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Tags to be associated with the Lifecycle Configuration. Each tag consists of a key and an optional value. Tag keys must be unique per resource. Tags are searchable using the Search API.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSStudioLifecycleConfigProps =
  typeof AWSStudioLifecycleConfigPropsSchema.Type;

export const AWSStudioLifecycleConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "studiolifecycleconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["StudioLifecycleConfigAppType"],
        ["StudioLifecycleConfigContent"],
        ["StudioLifecycleConfigName"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/StudioLifecycleConfigName"],
  });

export const AWSStudioLifecycleConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStudioLifecycleConfigResourceSchema,
);

export type AWSStudioLifecycleConfigOutputs =
  typeof AWSStudioLifecycleConfigOutputsSchema.Type;

export const AWSStudioLifecycleConfigOutputsSchema = Schema.Struct({
  StudioLifecycleConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Lifecycle Configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  StudioLifecycleConfigName: Schema.String.annotate({
    description:
      "The name of the Amazon SageMaker Studio Lifecycle Configuration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_2,
  ),
});

export type AWSStudioLifecycleConfigRequest =
  typeof AWSStudioLifecycleConfigRequestSchema.Type;

export const AWSStudioLifecycleConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSStudioLifecycleConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStudioLifecycleConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("studiolifecycleconfig"),
});

/**
 * The AWSStudioLifecycleConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStudioLifecycleConfigResource<
  Props = AWSStudioLifecycleConfigProps,
> extends ResourceDeclaration<
  typeof AWSStudioLifecycleConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The StudioLifecycleConfigArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StudioLifecycleConfigArn() {
    return this.readOutput(
      "StudioLifecycleConfigArn",
      Schema.requiredKey(
        AWSStudioLifecycleConfigOutputsSchema.fields.StudioLifecycleConfigArn,
      ),
    );
  }
  /**
   * The StudioLifecycleConfigName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StudioLifecycleConfigName() {
    return this.readOutput(
      "StudioLifecycleConfigName",
      AWSStudioLifecycleConfigOutputsSchema.fields.StudioLifecycleConfigName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSStudioLifecycleConfigOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSStudioLifecycleConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSStudioLifecycleConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStudioLifecycleConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStudioLifecycleConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStudioLifecycleConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStudioLifecycleConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStudioLifecycleConfigResource(fields);
}

/**
 * The AWSStudioLifecycleConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStudioLifecycleConfig = Effect.fn("AWSStudioLifecycleConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStudioLifecycleConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSStudioLifecycleConfigPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStudioLifecycleConfigResourceTypeSchema,
      {
        propsSchema: AWSStudioLifecycleConfigPropsSchema,
        requestSchema: AWSStudioLifecycleConfigRequestSchema,
        outputsSchema: AWSStudioLifecycleConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStudioLifecycleConfigResource =
      createAWSStudioLifecycleConfigDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
