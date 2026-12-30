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
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:kinesis:[-a-z0-9]*:[0-9]{12}:stream\\/[-a-zA-Z0-9_.]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:firehose:[-a-z0-9]*:[0-9]{12}:deliverystream\\/[-a-zA-Z0-9_.]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[-a-z0-9]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const InstanceStorageResourceType = Schema.Literals([
  "CHAT_TRANSCRIPTS",
  "CALL_RECORDINGS",
  "SCHEDULED_REPORTS",
  "MEDIA_STREAMS",
  "CONTACT_TRACE_RECORDS",
  "AGENT_EVENTS",
  "REAL_TIME_CONTACT_ANALYSIS_SEGMENTS",
  "ATTACHMENTS",
  "CONTACT_EVALUATIONS",
  "SCREEN_RECORDINGS",
  "REAL_TIME_CONTACT_ANALYSIS_CHAT_SEGMENTS",
  "REAL_TIME_CONTACT_ANALYSIS_VOICE_SEGMENTS",
  "EMAIL_MESSAGES",
]).annotate({
  description:
    "Specifies the type of storage resource available for the instance",
  identifier: "InstanceStorageResourceType",
});

const StorageType = Schema.Literals([
  "S3",
  "KINESIS_VIDEO_STREAM",
  "KINESIS_STREAM",
  "KINESIS_FIREHOSE",
]).annotate({
  description: "Specifies the storage type to be associated with the instance",
  identifier: "StorageType",
});

const BucketName = Schema.String.annotate({
  description: "A name for the S3 Bucket",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "BucketName",
  }),
);

const Prefix = Schema.String.annotate({
  description: "Prefixes are used to infer logical hierarchy",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "Prefix",
  }),
);

const EncryptionType = Schema.Literal("KMS").annotate({
  description: "Specifies default encryption using AWS KMS-Managed Keys",
  identifier: "EncryptionType",
});

const KeyId = Schema.String.annotate({
  description: "Specifies the encryption key id",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "KeyId",
  }),
);

const EncryptionConfig = Schema.Struct({
  EncryptionType: EncryptionType,
  KeyId: KeyId,
}).annotate({ identifier: "EncryptionConfig" });

const S3Config = Schema.Struct({
  BucketName: BucketName,
  BucketPrefix: Prefix,
  EncryptionConfig: Schema.optionalKey(EncryptionConfig),
}).annotate({ identifier: "S3Config" });

const Hours = Schema.Number.annotate({ description: "Number of hours" }).check(
  Schema.isFinite().annotate({
    expected: "a finite number",
    identifier: "Hours",
  }),
);

const KinesisVideoStreamConfig = Schema.Struct({
  Prefix: Prefix,
  RetentionPeriodHours: Hours,
  EncryptionConfig: EncryptionConfig,
}).annotate({ identifier: "KinesisVideoStreamConfig" });

const KinesisStreamArn = Schema.String.annotate({
  description: "An ARN is a unique AWS resource identifier.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:kinesis:[-a-z0-9]*:[0-9]{12}:stream\\/[-a-zA-Z0-9_.]*$",
    identifier: "KinesisStreamArn",
  }),
);

const KinesisStreamConfig = Schema.Struct({
  StreamArn: KinesisStreamArn,
}).annotate({ identifier: "KinesisStreamConfig" });

const FirehoseDeliveryStreamArn = Schema.String.annotate({
  description: "An ARN is a unique AWS resource identifier.",
}).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:firehose:[-a-z0-9]*:[0-9]{12}:deliverystream\\/[-a-zA-Z0-9_.]*$",
    identifier: "FirehoseDeliveryStreamArn",
  }),
);

const KinesisFirehoseConfig = Schema.Struct({
  FirehoseArn: FirehoseDeliveryStreamArn,
}).annotate({ identifier: "KinesisFirehoseConfig" });

const AssociationId = Schema.String.annotate({
  description:
    "An associationID is automatically generated when a storage config is associated with an instance",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[-a-z0-9]*$",
    identifier: "AssociationId",
  }),
);

export type AWSInstanceStorageConfigProps =
  typeof AWSInstanceStorageConfigPropsSchema.Type;

export const AWSInstanceStorageConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "instancestorageconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceArn"], ["ResourceType"]],
    },
    primaryIdentifier: [
      "/properties/InstanceArn",
      "/properties/AssociationId",
      "/properties/ResourceType",
    ],
  });

export const AWSInstanceStorageConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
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
          "Connect Instance ID with which the storage config will be associated",
      }).check(resourcePattern_4),
    ]),
    ResourceType: InstanceStorageResourceType,
    StorageType: StorageType,
    S3Config: Schema.optionalKey(S3Config),
    KinesisVideoStreamConfig: Schema.optionalKey(KinesisVideoStreamConfig),
    KinesisStreamConfig: Schema.optionalKey(KinesisStreamConfig),
    KinesisFirehoseConfig: Schema.optionalKey(KinesisFirehoseConfig),
  }),
  AWSInstanceStorageConfigResourceSchema,
);

export type AWSInstanceStorageConfigOutputs =
  typeof AWSInstanceStorageConfigOutputsSchema.Type;

export const AWSInstanceStorageConfigOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(AssociationId),
  InstanceArn: Schema.String.annotate({
    description:
      "Connect Instance ID with which the storage config will be associated",
  }).check(resourcePattern_4),
  ResourceType: InstanceStorageResourceType,
});

export type AWSInstanceStorageConfigRequest =
  typeof AWSInstanceStorageConfigRequestSchema.Type;

export const AWSInstanceStorageConfigRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description:
      "Connect Instance ID with which the storage config will be associated",
  }).check(resourcePattern_4),
  ResourceType: InstanceStorageResourceType,
  StorageType: StorageType,
  S3Config: Schema.optionalKey(S3Config),
  KinesisVideoStreamConfig: Schema.optionalKey(KinesisVideoStreamConfig),
  KinesisStreamConfig: Schema.optionalKey(KinesisStreamConfig),
  KinesisFirehoseConfig: Schema.optionalKey(KinesisFirehoseConfig),
});

/**
 * The AWSInstanceStorageConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceStorageConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("instancestorageconfig"),
});

/**
 * The AWSInstanceStorageConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceStorageConfigResource<
  Props = AWSInstanceStorageConfigProps,
> extends ResourceDeclaration<
  typeof AWSInstanceStorageConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationId() {
    return this.readOutput(
      "AssociationId",
      Schema.requiredKey(
        AWSInstanceStorageConfigOutputsSchema.fields.AssociationId,
      ),
    );
  }
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      AWSInstanceStorageConfigOutputsSchema.fields.InstanceArn,
    );
  }
  /**
   * The ResourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceType() {
    return this.readOutput(
      "ResourceType",
      AWSInstanceStorageConfigOutputsSchema.fields.ResourceType,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSInstanceStorageConfigOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSInstanceStorageConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInstanceStorageConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceStorageConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceStorageConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceStorageConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceStorageConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceStorageConfigResource(fields);
}

/**
 * The AWSInstanceStorageConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstanceStorageConfig = Effect.fn("AWSInstanceStorageConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInstanceStorageConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSInstanceStorageConfigPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInstanceStorageConfigResourceTypeSchema,
      {
        propsSchema: AWSInstanceStorageConfigPropsSchema,
        requestSchema: AWSInstanceStorageConfigRequestSchema,
        outputsSchema: AWSInstanceStorageConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInstanceStorageConfigResource =
      createAWSInstanceStorageConfigDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
