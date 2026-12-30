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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[-a-z]*:iam::[0-9]{12}:role\\/.+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:kms:[-a-z0-9]+:[0-9]{12}:key\\/.+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:configured-model-algorithm\\/[-a-zA-Z0-9_/.]+$",
    "u",
  ),
);

const MetricDefinition = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  Regex: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500),
    resourcePattern_1,
  ),
}).annotate({ identifier: "MetricDefinition" });

const ContainerConfig = Schema.Struct({
  ImageUri: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  Entrypoint: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  ),
  Arguments: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  ),
  MetricDefinitions: Schema.optionalKey(
    Schema.Array(MetricDefinition).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(40),
    ),
  ),
}).annotate({ identifier: "ContainerConfig" });

const InferenceContainerConfig = Schema.Struct({
  ImageUri: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
}).annotate({ identifier: "InferenceContainerConfig" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_4),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
  TrainingContainerConfig: Schema.optionalKey(ContainerConfig),
  InferenceContainerConfig: Schema.optionalKey(InferenceContainerConfig),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this cleanrooms-ml configured model algorithm.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSConfiguredModelAlgorithmProps =
  typeof AWSConfiguredModelAlgorithmPropsSchema.Type;

export const AWSConfiguredModelAlgorithmResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanroomsml",
    resource: "configuredmodelalgorithm",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Description"],
        ["RoleArn"],
        ["TrainingContainerConfig"],
        ["InferenceContainerConfig"],
        ["KmsKeyArn"],
      ],
    },
    primaryIdentifier: ["/properties/ConfiguredModelAlgorithmArn"],
  });

export const AWSConfiguredModelAlgorithmPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfiguredModelAlgorithmResourceSchema,
);

export type AWSConfiguredModelAlgorithmOutputs =
  typeof AWSConfiguredModelAlgorithmOutputsSchema.Type;

export const AWSConfiguredModelAlgorithmOutputsSchema = Schema.Struct({
  ConfiguredModelAlgorithmArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
});

export type AWSConfiguredModelAlgorithmRequest =
  typeof AWSConfiguredModelAlgorithmRequestSchema.Type;

export const AWSConfiguredModelAlgorithmRequestSchema = ResourceInputProperties;

/**
 * The AWSConfiguredModelAlgorithmResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfiguredModelAlgorithmResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanroomsml"),
  resource: Schema.tag("configuredmodelalgorithm"),
});

/**
 * The AWSConfiguredModelAlgorithmResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfiguredModelAlgorithmResource<
  Props = AWSConfiguredModelAlgorithmProps,
> extends ResourceDeclaration<
  typeof AWSConfiguredModelAlgorithmResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfiguredModelAlgorithmArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfiguredModelAlgorithmArn() {
    return this.readOutput(
      "ConfiguredModelAlgorithmArn",
      Schema.requiredKey(
        AWSConfiguredModelAlgorithmOutputsSchema.fields
          .ConfiguredModelAlgorithmArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSConfiguredModelAlgorithmOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConfiguredModelAlgorithmOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfiguredModelAlgorithmDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfiguredModelAlgorithmDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfiguredModelAlgorithmResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfiguredModelAlgorithmResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfiguredModelAlgorithmResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfiguredModelAlgorithmResource(fields);
}

/**
 * The AWSConfiguredModelAlgorithm function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfiguredModelAlgorithm = Effect.fn(
  "AWSConfiguredModelAlgorithm",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConfiguredModelAlgorithmProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSConfiguredModelAlgorithmPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConfiguredModelAlgorithmResourceTypeSchema,
    {
      propsSchema: AWSConfiguredModelAlgorithmPropsSchema,
      requestSchema: AWSConfiguredModelAlgorithmRequestSchema,
      outputsSchema: AWSConfiguredModelAlgorithmOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConfiguredModelAlgorithmResource =
    createAWSConfiguredModelAlgorithmDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
