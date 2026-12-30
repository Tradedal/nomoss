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

const EnhancedMetric = Schema.Literals([
  "IncomingBytes",
  "IncomingRecords",
  "OutgoingBytes",
  "OutgoingRecords",
  "WriteProvisionedThroughputExceeded",
  "ReadProvisionedThroughputExceeded",
  "IteratorAgeMilliseconds",
  "ALL",
]).annotate({
  description: "Value of an enhanced metric",
  identifier: "EnhancedMetric",
});

const ResourceInputItems = Schema.Array(EnhancedMetric)
  .annotate({ description: "The final list of shard-level metrics" })
  .check(Schema.isMaxLength(7), Schema.isUnique());

const StreamModeDetails = Schema.Struct({
  StreamMode: Schema.Literals(["ON_DEMAND", "PROVISIONED"]).annotate({
    description: "The mode of the stream",
  }),
}).annotate({
  description:
    "When specified, enables or updates the mode of stream. Default is PROVISIONED.",
  identifier: "StreamModeDetails",
});

const StreamEncryption = Schema.Struct({
  EncryptionType: Schema.Literal("KMS").annotate({
    description: "The encryption type to use. The only valid value is KMS. ",
  }),
  KeyId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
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
        'The GUID for the customer-managed AWS KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias aws/kinesis.',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ]),
}).annotate({
  description:
    "When specified, enables or updates server-side encryption using an AWS KMS key for a specified stream. Removing this property from your stack template and updating your stack disables encryption.",
  identifier: "StreamEncryption",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(255)),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) to associate with the Kinesis stream.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description:
      "An arbitrary set of tags (key-value pairs) to associate with the Kinesis stream.",
  })
  .check(Schema.isMaxLength(50));

const WarmThroughputObject = Schema.Struct({
  TargetMiBps: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Target warm throughput in MiB/s that a customer can write to a stream at any given time",
    }).check(Schema.isInt()),
  ),
  CurrentMiBps: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Current warm throughput in MiB/s",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Warm throughput configuration details for the stream. Only present for ON_DEMAND streams.",
  identifier: "WarmThroughputObject",
});

const StreamEncryption_1 = Schema.Struct({
  EncryptionType: Schema.Literal("KMS").annotate({
    description: "The encryption type to use. The only valid value is KMS. ",
  }),
  KeyId: Schema.String.annotate({
    description:
      'The GUID for the customer-managed AWS KMS key to use for encryption. This value can be a globally unique identifier, a fully specified Amazon Resource Name (ARN) to either an alias or a key, or an alias name prefixed by "alias/".You can also use a master key owned by Kinesis Data Streams by specifying the alias aws/kinesis.',
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
}).annotate({
  description:
    "When specified, enables or updates server-side encryption using an AWS KMS key for a specified stream. Removing this property from your stack template and updating your stack disables encryption.",
  identifier: "StreamEncryption_1",
});

export type AWSStreamProps = typeof AWSStreamPropsSchema.Type;

export const AWSStreamResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "kinesis",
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
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the Kinesis stream.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
    ),
    DesiredShardLevelMetrics: Schema.optionalKey(ResourceInputItems),
    RetentionPeriodHours: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of hours for the data records that are stored in shards to remain accessible.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(24)),
    ),
    ShardCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of shards that the stream uses. Required when StreamMode = PROVISIONED is passed.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
    StreamModeDetails: Schema.optionalKey(StreamModeDetails),
    StreamEncryption: Schema.optionalKey(StreamEncryption),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    MaxRecordSizeInKiB: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Maximum size of a data record in KiB allowed to be put into Kinesis stream.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1024),
        Schema.isLessThanOrEqualTo(10240),
      ),
    ),
    WarmThroughputMiBps: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Target warm throughput in MiB/s for the stream. This property can ONLY be set when StreamMode is ON_DEMAND.",
      }).check(Schema.isInt()),
    ),
  }),
  AWSStreamResourceSchema,
);

export type AWSStreamOutputs = typeof AWSStreamOutputsSchema.Type;

export const AWSStreamOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon resource name (ARN) of the Kinesis stream",
    }),
  ),
  WarmThroughputObject: Schema.optionalKey(WarmThroughputObject),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Kinesis stream.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSStreamRequest = typeof AWSStreamRequestSchema.Type;

export const AWSStreamRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Kinesis stream.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  DesiredShardLevelMetrics: Schema.optionalKey(ResourceInputItems),
  RetentionPeriodHours: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of hours for the data records that are stored in shards to remain accessible.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(24)),
  ),
  ShardCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of shards that the stream uses. Required when StreamMode = PROVISIONED is passed.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  StreamModeDetails: Schema.optionalKey(StreamModeDetails),
  StreamEncryption: Schema.optionalKey(StreamEncryption_1),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  MaxRecordSizeInKiB: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Maximum size of a data record in KiB allowed to be put into Kinesis stream.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1024),
      Schema.isLessThanOrEqualTo(10240),
    ),
  ),
  WarmThroughputMiBps: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Target warm throughput in MiB/s for the stream. This property can ONLY be set when StreamMode is ON_DEMAND.",
    }).check(Schema.isInt()),
  ),
});

/**
 * The AWSStreamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kinesis"),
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
   * The WarmThroughputObject getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WarmThroughputObject() {
    return this.readOutput(
      "WarmThroughputObject",
      Schema.requiredKey(AWSStreamOutputsSchema.fields.WarmThroughputObject),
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
