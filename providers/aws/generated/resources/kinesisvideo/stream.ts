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

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "[\\w\\-\\.\\+]+\\/[\\w\\-\\.\\+]+(,[\\w\\-\\.\\+]+\\/[\\w\\-\\.\\+]+)*",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. Specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. The following characters can be used: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. Specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. The following characters can be used: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associated with the Kinesis Video Stream.",
  identifier: "Tag",
});

const StreamStorageConfiguration = Schema.Struct({
  DefaultStorageTier: Schema.optionalKey(
    Schema.Literals(["HOT", "WARM"]).annotate({
      description:
        "The storage tier for the Kinesis Video Stream. Determines the storage class used for stream data.",
    }),
  ),
}).annotate({
  description:
    "Configuration for the storage tier of the Kinesis Video Stream.",
  identifier: "StreamStorageConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Kinesis Video stream.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  DataRetentionInHours: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of hours till which Kinesis Video will retain the data in the stream",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(87600),
    ),
  ),
  DeviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the device that is writing to the stream.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "AWS KMS key ID that Kinesis Video Streams uses to encrypt stream data.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  MediaType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The media type of the stream. Consumers of the stream can use this information when processing the stream.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An array of key-value pairs associated with the Kinesis Video Stream.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
  StreamStorageConfiguration: Schema.optionalKey(StreamStorageConfiguration),
});

export type AWSStreamProps = typeof AWSStreamPropsSchema.Type;

export const AWSStreamResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "kinesisvideo",
  resource: "stream",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSStreamPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStreamResourceSchema,
);

export type AWSStreamOutputs = typeof AWSStreamOutputsSchema.Type;

export const AWSStreamOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Kinesis Video stream.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Kinesis Video stream.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
});

export type AWSStreamRequest = typeof AWSStreamRequestSchema.Type;

export const AWSStreamRequestSchema = ResourceInputProperties;

/**
 * The AWSStreamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kinesisvideo"),
  resource: Schema.tag("stream"),
});

/**
 * The AWSStreamResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStreamResource<
  Props = AWSStreamProps,
> extends ResourceDeclaration<typeof AWSStreamResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStreamOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSStreamOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStreamOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSStreamOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStreamDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStreamDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSStreamResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStreamResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStreamResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStreamResource(fields);
}

/**
 * The AWSStream function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStream = Effect.fn("AWSStream")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStreamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStreamPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStreamResourceTypeSchema,
    {
      propsSchema: AWSStreamPropsSchema,
      requestSchema: AWSStreamRequestSchema,
      outputsSchema: AWSStreamOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStreamResource = createAWSStreamDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
