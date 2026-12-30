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
  new globalThis.RegExp(
    "^((`[a-zA-Z0-9_\\- ]+`)|([a-zA-Z0-9_\\-]+))(\\.((`[a-zA-Z0-9_\\- ]+`)|([a-zA-Z0-9_\\-]+)))*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u"),
);

const Attribute = Schema.Struct({
  JsonPath: Schema.String.annotate({
    description:
      "An expression that specifies an attribute-value pair in a JSON structure. Use this to specify an attribute from the JSON payload that is made available by the input. Inputs are derived from messages sent to ITE (``BatchPutMessage``). Each such message contains a JSON payload. The attribute (and its paired value) specified here are available for use in the ``condition`` expressions used by detectors.\n Syntax: ``<field-name>.<field-name>...``",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
}).annotate({
  description:
    "The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the ITE system using ``BatchPutMessage``. Each such message contains a JSON payload. Those attributes (and their paired values) specified here are available for use in the ``condition`` expressions used by detectors.",
  identifier: "Attribute",
});

const InputDefinition = Schema.Struct({
  Attributes: Schema.Array(Attribute)
    .annotate({
      description:
        "The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the ITE system using ``BatchPutMessage``. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the ``condition`` expressions used by detectors that monitor this input.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(200), Schema.isUnique()),
}).annotate({
  description: "The definition of the input.",
  identifier: "InputDefinition",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }),
  Value: Schema.String.annotate({ description: "The tag's value." }),
}).annotate({
  description: "Metadata that can be used to manage the resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  InputDefinition: InputDefinition,
  InputDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A brief description of the input.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  InputName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the input." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
    }),
  ),
});

export type AWSInputProps = typeof AWSInputPropsSchema.Type;

export const AWSInputResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotevents",
  resource: "input",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["InputName"]],
  },
  primaryIdentifier: ["/properties/InputName"],
});

export const AWSInputPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInputResourceSchema,
);

export type AWSInputOutputs = typeof AWSInputOutputsSchema.Type;

export const AWSInputOutputsSchema = Schema.Struct({
  InputName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the input." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
});

export type AWSInputRequest = typeof AWSInputRequestSchema.Type;

export const AWSInputRequestSchema = ResourceInputProperties;

/**
 * The AWSInputResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInputResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotevents"),
  resource: Schema.tag("input"),
});

/**
 * The AWSInputResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInputResource<
  Props = AWSInputProps,
> extends ResourceDeclaration<typeof AWSInputResourceTypeSchema.Type, Props> {
  /**
   * The InputName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InputName() {
    return this.readOutput(
      "InputName",
      Schema.requiredKey(AWSInputOutputsSchema.fields.InputName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInputOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSInputOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInputDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInputDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSInputResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInputResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInputResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInputResource(fields);
}

/**
 * The AWSInput function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInput = Effect.fn("AWSInput")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInputProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSInputPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSInputResourceTypeSchema, {
    propsSchema: AWSInputPropsSchema,
    requestSchema: AWSInputRequestSchema,
    outputsSchema: AWSInputOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSInputResource = createAWSInputDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
