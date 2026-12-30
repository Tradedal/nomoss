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
  new globalThis.RegExp("[0-9]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!aws:.*)([\\p{L}\\p{Z}\\p{N}_.:=+\\/\\-@%]*)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:=+\\/\\-@%]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][a-z0-9//.//-]*[a-z0-9]$", "u"),
);

const ServerSideEncryptionByDefault = Schema.Struct({
  KMSMasterKeyID: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description:
          "AWS Key Management Service (KMS) customer managed key ID to use for the default encryption. This parameter is allowed only if SSEAlgorithm is set to aws:kms. You can specify this parameter with the key ID or the Amazon Resource Name (ARN) of the KMS key",
      }),
      Schema.String.annotate({
        description:
          "AWS Key Management Service (KMS) customer managed key ID to use for the default encryption. This parameter is allowed only if SSEAlgorithm is set to aws:kms. You can specify this parameter with the key ID or the Amazon Resource Name (ARN) of the KMS key",
      }),
    ]),
  ),
  SSEAlgorithm: Schema.Literals(["aws:kms", "AES256"]),
}).annotate({
  description:
    "Specifies the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn't specify any server-side encryption, this default encryption will be applied.",
  identifier: "ServerSideEncryptionByDefault",
});

const ServerSideEncryptionRule = Schema.Struct({
  BucketKeyEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether Amazon S3 should use an S3 Bucket Key with server-side encryption using KMS (SSE-KMS) for new objects in the bucket. Existing objects are not affected. Amazon S3 Express One Zone uses an S3 Bucket Key with SSE-KMS and S3 Bucket Key cannot be disabled. It's only allowed to set the BucketKeyEnabled element to true.",
    }),
  ),
  ServerSideEncryptionByDefault: Schema.optionalKey(
    ServerSideEncryptionByDefault,
  ),
}).annotate({
  description: "Specifies the default server-side encryption configuration.",
  identifier: "ServerSideEncryptionRule",
});

const BucketEncryption = Schema.Struct({
  ServerSideEncryptionConfiguration: Schema.Array(ServerSideEncryptionRule)
    .annotate({
      description:
        "Specifies the default server-side-encryption configuration.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description:
    "Specifies default encryption for a bucket using server-side encryption with Amazon S3 managed keys (SSE-S3) or AWS KMS keys (SSE-KMS).",
  identifier: "BucketEncryption",
});

const AbortIncompleteMultipartUpload = Schema.Struct({
  DaysAfterInitiation: Schema.Number.annotate({
    description:
      "Specifies the number of days after which Amazon S3 aborts an incomplete multipart upload.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
}).annotate({
  description:
    "Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 will wait before permanently removing all parts of the upload.",
  identifier: "AbortIncompleteMultipartUpload",
});

const Rule = Schema.Struct({
  AbortIncompleteMultipartUpload: Schema.optionalKey(
    AbortIncompleteMultipartUpload,
  ),
  ExpirationInDays: Schema.optionalKey(Schema.Int),
  Id: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(255))),
  Prefix: Schema.optionalKey(Schema.String),
  Status: Schema.Literals(["Enabled", "Disabled"]),
  ObjectSizeGreaterThan: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(20), resourcePattern_1),
  ),
  ObjectSizeLessThan: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(20), resourcePattern_1),
  ),
}).annotate({
  description:
    "You must specify at least one of the following properties: AbortIncompleteMultipartUpload, or ExpirationInDays.",
  identifier: "Rule",
});

const LifecycleConfiguration = Schema.Struct({
  Rules: Schema.Array(Rule)
    .annotate({
      description:
        "A lifecycle rule for individual objects in an Amazon S3 Express bucket.",
    })
    .check(Schema.isUnique()),
}).annotate({ identifier: "LifecycleConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
}).annotate({ identifier: "Tag" });

const MetricsConfiguration = Schema.Struct({
  Id: Schema.String.annotate({
    description: "The ID used to identify the metrics configuration.",
  }),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The prefix used when evaluating a metrics filter.",
    }),
  ),
  AccessPointArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The access point ARN used when evaluating a metrics filter.",
    }),
  ),
}).annotate({
  description:
    "Specifies a metrics configuration for the CloudWatch request metrics from an Amazon S3 Express bucket.",
  identifier: "MetricsConfiguration",
});

const Destination = Schema.Struct({
  BucketArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the destination Amazon S3 bucket to which data is exported.",
  }),
  BucketAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The account ID that owns the destination S3 bucket. ",
    }),
  ),
  Format: Schema.Literals(["CSV", "ORC", "Parquet"]).annotate({
    description:
      "Specifies the file format used when exporting data to Amazon S3.",
  }),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The prefix to use when exporting data. The prefix is prepended to all results.",
    }),
  ),
}).annotate({
  description:
    "Specifies information about where to publish inventory reports for an Amazon S3 Express bucket.",
  identifier: "Destination",
});

const InventoryConfiguration = Schema.Struct({
  Destination: Destination,
  Enabled: Schema.Boolean.annotate({
    description: "Specifies whether the inventory is enabled or disabled.",
  }),
  Id: Schema.String.annotate({
    description: "The ID used to identify the inventory configuration.",
  }),
  IncludedObjectVersions: Schema.Literals(["All", "Current"]).annotate({
    description: "Object versions to include in the inventory list.",
  }),
  OptionalFields: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "Size",
        "LastModifiedDate",
        "StorageClass",
        "ETag",
        "IsMultipartUploaded",
        "EncryptionStatus",
        "BucketKeyStatus",
        "ChecksumAlgorithm",
        "LifecycleExpirationDate",
      ]),
    )
      .annotate({
        description:
          "Contains the optional fields that are included in the inventory results.",
      })
      .check(Schema.isUnique()),
  ),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The prefix that is prepended to all inventory results.",
    }),
  ),
  ScheduleFrequency: Schema.Literals(["Daily", "Weekly"]).annotate({
    description: "Specifies the schedule for generating inventory results.",
  }),
}).annotate({
  description:
    "Specifies an inventory configuration for an Amazon S3 Express bucket",
  identifier: "InventoryConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  BucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies a name for the bucket. The bucket name must contain only lowercase letters, numbers, and hyphens (-). A directory bucket name must be unique in the chosen Availability Zone or Local Zone. The bucket name must also follow the format 'bucket_base_name--zone_id--x-s3'. The zone_id can be the ID of an Availability Zone or a Local Zone. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the bucket name.",
    }).check(Schema.isMaxCodePoints(63), resourcePattern_4),
  ),
  LocationName: Schema.String.annotate({
    description:
      "Specifies the Zone ID of the Availability Zone or Local Zone where the directory bucket will be created. An example Availability Zone ID value is 'use1-az5'.",
  }),
  DataRedundancy: Schema.Literals([
    "SingleAvailabilityZone",
    "SingleLocalZone",
  ]).annotate({
    description:
      "Specifies the number of Availability Zone or Local Zone that's used for redundancy for the bucket.",
  }),
  BucketEncryption: Schema.optionalKey(BucketEncryption),
  LifecycleConfiguration: Schema.optionalKey(LifecycleConfiguration),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
  MetricsConfigurations: Schema.optionalKey(
    Schema.Array(MetricsConfiguration)
      .annotate({
        description:
          "Specifies the metrics configurations for the Amazon S3 Express bucket.",
      })
      .check(Schema.isUnique()),
  ),
  InventoryConfigurations: Schema.optionalKey(
    Schema.Array(InventoryConfiguration)
      .annotate({
        description:
          "The inventory configuration for an Amazon S3 Express bucket.",
      })
      .check(Schema.isUnique()),
  ),
});

const Arn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the specified bucket.",
  identifier: "Arn",
});

export type AWSDirectoryBucketProps = typeof AWSDirectoryBucketPropsSchema.Type;

export const AWSDirectoryBucketResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3express",
    resource: "directorybucket",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["BucketName"], ["LocationName"], ["DataRedundancy"]],
    },
    primaryIdentifier: ["/properties/BucketName"],
  });

export const AWSDirectoryBucketPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDirectoryBucketResourceSchema,
);

export type AWSDirectoryBucketOutputs =
  typeof AWSDirectoryBucketOutputsSchema.Type;

export const AWSDirectoryBucketOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  AvailabilityZoneName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Returns the code for the Availability Zone or Local Zone where the directory bucket was created. An example for the code of an Availability Zone is 'us-east-1f'.",
      examples: ["us-east-1f"],
    }),
  ),
  BucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies a name for the bucket. The bucket name must contain only lowercase letters, numbers, and hyphens (-). A directory bucket name must be unique in the chosen Availability Zone or Local Zone. The bucket name must also follow the format 'bucket_base_name--zone_id--x-s3'. The zone_id can be the ID of an Availability Zone or a Local Zone. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the bucket name.",
    }).check(Schema.isMaxCodePoints(63), resourcePattern_4),
  ),
});

export type AWSDirectoryBucketRequest =
  typeof AWSDirectoryBucketRequestSchema.Type;

export const AWSDirectoryBucketRequestSchema = ResourceInputProperties;

/**
 * The AWSDirectoryBucketRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSDirectoryBucketRelationshipIssues = [
  {
    propertyPath: [
      "BucketEncryption",
      "ServerSideEncryptionConfiguration",
      "*",
      "ServerSideEncryptionByDefault",
      "KMSMasterKeyID",
    ],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["KeyId"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSDirectoryBucketResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDirectoryBucketResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3express"),
  resource: Schema.tag("directorybucket"),
});

/**
 * The AWSDirectoryBucketResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDirectoryBucketResource<
  Props = AWSDirectoryBucketProps,
> extends ResourceDeclaration<
  typeof AWSDirectoryBucketResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDirectoryBucketOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AvailabilityZoneName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailabilityZoneName() {
    return this.readOutput(
      "AvailabilityZoneName",
      Schema.requiredKey(
        AWSDirectoryBucketOutputsSchema.fields.AvailabilityZoneName,
      ),
    );
  }
  /**
   * The BucketName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BucketName() {
    return this.readOutput(
      "BucketName",
      Schema.requiredKey(AWSDirectoryBucketOutputsSchema.fields.BucketName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDirectoryBucketOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDirectoryBucketOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDirectoryBucketDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDirectoryBucketDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDirectoryBucketResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDirectoryBucketResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDirectoryBucketResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDirectoryBucketResource(fields);
}

/**
 * The AWSDirectoryBucket function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDirectoryBucket = Effect.fn("AWSDirectoryBucket")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDirectoryBucketProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDirectoryBucketPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDirectoryBucketResourceTypeSchema,
      {
        propsSchema: AWSDirectoryBucketPropsSchema,
        requestSchema: AWSDirectoryBucketRequestSchema,
        outputsSchema: AWSDirectoryBucketOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDirectoryBucketResource =
      createAWSDirectoryBucketDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
