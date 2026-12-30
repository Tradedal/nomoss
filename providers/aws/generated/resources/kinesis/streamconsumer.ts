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
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws.*:kinesis:.*:\\d{12}:stream\\/\\S+", "u"),
);

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(255)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) to associate with the Kinesis consumer.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "An arbitrary set of tags (key–value pairs) to associate with the Kinesis consumer.",
  })
  .check(Schema.isMaxLength(50));

export type AWSStreamConsumerProps = typeof AWSStreamConsumerPropsSchema.Type;

export const AWSStreamConsumerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "kinesis",
    resource: "streamconsumer",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["ConsumerName"], ["StreamARN"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/ConsumerARN"],
  });

export const AWSStreamConsumerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ConsumerName: Schema.String.annotate({
      description:
        "The name of the Kinesis Stream Consumer. For a given Kinesis data stream, each consumer must have a unique name. However, consumer names don't have to be unique across data streams.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
    StreamARN: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kinesis"),
            resource: Schema.Literal("stream"),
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
          "The Amazon resource name (ARN) of the Kinesis data stream that you want to register the consumer with.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSStreamConsumerResourceSchema,
);

export type AWSStreamConsumerOutputs =
  typeof AWSStreamConsumerOutputsSchema.Type;

export const AWSStreamConsumerOutputsSchema = Schema.Struct({
  ConsumerARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN returned by Kinesis Data Streams when you registered the consumer. If you don't know the ARN of the consumer that you want to deregister, you can use the ListStreamConsumers operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its ARN.",
    }),
  ),
  ConsumerStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A consumer can't read data while in the CREATING or DELETING states. Valid Values: CREATING | DELETING | ACTIVE",
    }),
  ),
  ConsumerCreationTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the consumer was created.",
    }),
  ),
});

export type AWSStreamConsumerRequest =
  typeof AWSStreamConsumerRequestSchema.Type;

export const AWSStreamConsumerRequestSchema = Schema.Struct({
  ConsumerName: Schema.String.annotate({
    description:
      "The name of the Kinesis Stream Consumer. For a given Kinesis data stream, each consumer must have a unique name. However, consumer names don't have to be unique across data streams.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  StreamARN: Schema.String.annotate({
    description:
      "The Amazon resource name (ARN) of the Kinesis data stream that you want to register the consumer with.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSStreamConsumerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStreamConsumerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kinesis"),
  resource: Schema.tag("streamconsumer"),
});

/**
 * The AWSStreamConsumerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStreamConsumerResource<
  Props = AWSStreamConsumerProps,
> extends ResourceDeclaration<
  typeof AWSStreamConsumerResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConsumerARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConsumerARN() {
    return this.readOutput(
      "ConsumerARN",
      Schema.requiredKey(AWSStreamConsumerOutputsSchema.fields.ConsumerARN),
    );
  }
  /**
   * The ConsumerStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConsumerStatus() {
    return this.readOutput(
      "ConsumerStatus",
      Schema.requiredKey(AWSStreamConsumerOutputsSchema.fields.ConsumerStatus),
    );
  }
  /**
   * The ConsumerCreationTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConsumerCreationTimestamp() {
    return this.readOutput(
      "ConsumerCreationTimestamp",
      Schema.requiredKey(
        AWSStreamConsumerOutputsSchema.fields.ConsumerCreationTimestamp,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStreamConsumerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStreamConsumerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStreamConsumerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStreamConsumerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStreamConsumerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStreamConsumerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStreamConsumerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStreamConsumerResource(fields);
}

/**
 * The AWSStreamConsumer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStreamConsumer = Effect.fn("AWSStreamConsumer")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStreamConsumerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSStreamConsumerPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStreamConsumerResourceTypeSchema,
      {
        propsSchema: AWSStreamConsumerPropsSchema,
        requestSchema: AWSStreamConsumerRequestSchema,
        outputsSchema: AWSStreamConsumerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStreamConsumerResource =
      createAWSStreamConsumerDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
