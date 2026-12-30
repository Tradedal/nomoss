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
  new globalThis.RegExp("[a-zA-Z0-9_.-]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. Specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. The following characters can be used: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. Specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.  The following characters can be used: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Kinesis Video Signaling Channel.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  Type: Schema.optionalKey(
    Schema.Literal("SINGLE_MASTER").annotate({
      description:
        "The type of the Kinesis Video Signaling Channel to create. Currently, SINGLE_MASTER is the only supported channel type.",
    }),
  ),
  MessageTtlSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The period of time a signaling channel retains undelivered messages before they are discarded.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(120),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
});

export type AWSSignalingChannelProps =
  typeof AWSSignalingChannelPropsSchema.Type;

export const AWSSignalingChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "kinesisvideo",
    resource: "signalingchannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSSignalingChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSignalingChannelResourceSchema,
);

export type AWSSignalingChannelOutputs =
  typeof AWSSignalingChannelOutputsSchema.Type;

export const AWSSignalingChannelOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Kinesis Video Signaling Channel.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Kinesis Video Signaling Channel.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
});

export type AWSSignalingChannelRequest =
  typeof AWSSignalingChannelRequestSchema.Type;

export const AWSSignalingChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSSignalingChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSignalingChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kinesisvideo"),
  resource: Schema.tag("signalingchannel"),
});

/**
 * The AWSSignalingChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSignalingChannelResource<
  Props = AWSSignalingChannelProps,
> extends ResourceDeclaration<
  typeof AWSSignalingChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSignalingChannelOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSSignalingChannelOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSignalingChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSignalingChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSignalingChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSignalingChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSignalingChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSignalingChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSignalingChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSignalingChannelResource(fields);
}

/**
 * The AWSSignalingChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSignalingChannel = Effect.fn("AWSSignalingChannel")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSignalingChannelProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSignalingChannelPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSignalingChannelResourceTypeSchema,
      {
        propsSchema: AWSSignalingChannelPropsSchema,
        requestSchema: AWSSignalingChannelRequestSchema,
        outputsSchema: AWSSignalingChannelOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSignalingChannelResource =
      createAWSSignalingChannelDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
