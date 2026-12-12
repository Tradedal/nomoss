// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const TableBucketName = Schema.String.annotate({
  description: "A name for the table bucket.",
}).check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "TableBucketName",
  }),
);

const UnreferencedFileRemoval = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.Literals(["Enabled", "Disabled"]).annotate({
      description:
        "Indicates whether the Unreferenced File Removal maintenance action is enabled.",
    }),
  ),
  UnreferencedDays: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "For any object not referenced by your table and older than the UnreferencedDays property, S3 creates a delete marker and marks the object version as noncurrent.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  NoncurrentDays: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "S3 permanently deletes noncurrent objects after the number of days specified by the NoncurrentDays property.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({
  description:
    "Settings governing the Unreferenced File Removal maintenance action. Unreferenced file removal identifies and deletes all objects that are not referenced by any table snapshots.",
  identifier: "UnreferencedFileRemoval",
});

const EncryptionConfiguration = Schema.Struct({
  SSEAlgorithm: Schema.optionalKey(
    Schema.Literals(["AES256", "aws:kms"]).annotate({
      description: "Server-side encryption algorithm",
    }),
  ),
  KMSKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of the KMS key to use for encryption",
    }),
  ),
}).annotate({
  description: "Specifies encryption settings for the table bucket",
  identifier: "EncryptionConfiguration",
});

const MetricsConfiguration = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.Literals(["Enabled", "Disabled"]).annotate({
      description: "Indicates whether Metrics are enabled.",
    }),
  ),
}).annotate({
  description:
    "Settings governing the Metric configuration for the table bucket.",
  identifier: "MetricsConfiguration",
});

const StorageClassConfiguration = Schema.Struct({
  StorageClass: Schema.optionalKey(
    Schema.Literals(["STANDARD", "INTELLIGENT_TIERING"]).annotate({
      description: "The storage class for the table bucket",
    }),
  ),
}).annotate({
  description: "Specifies storage class settings for the table bucket",
  identifier: "StorageClassConfiguration",
});

const ReplicationDestination = Schema.Struct({
  DestinationTableBucketARN: Schema.String.annotate({
    description: "The ARN of the destination table bucket",
  }),
}).annotate({
  description: "A replication destination",
  identifier: "ReplicationDestination",
});

const ReplicationRule = Schema.Struct({
  Destinations: Schema.Array(ReplicationDestination)
    .annotate({ description: "List of replication destinations" })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
}).annotate({
  description: "A replication rule for the table bucket",
  identifier: "ReplicationRule",
});

const ReplicationConfiguration = Schema.Struct({
  Role: Schema.String.annotate({
    description: "The ARN of the IAM role to use for replication",
  }),
  Rules: Schema.Array(ReplicationRule)
    .annotate({ description: "List of replication rules" })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({
  description: "Specifies replication configuration for the table bucket",
  identifier: "ReplicationConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  TableBucketName: TableBucketName,
  UnreferencedFileRemoval: Schema.optionalKey(UnreferencedFileRemoval),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  MetricsConfiguration: Schema.optionalKey(MetricsConfiguration),
  StorageClassConfiguration: Schema.optionalKey(StorageClassConfiguration),
  ReplicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "User tags (key-value pairs) to associate with the table bucket.",
      })
      .check(Schema.isUnique()),
  ),
});

const TableBucketARN = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the specified table bucket.",
  examples: ["arn:aws:s3tables:us-west-2:123456789012:bucket/mytablebucket"],
  identifier: "TableBucketARN",
});

export type AWSTableBucketProps = typeof AWSTableBucketPropsSchema.Type;

export const AWSTableBucketResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3tables",
    resource: "tablebucket",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TableBucketName"]],
    },
    primaryIdentifier: ["/properties/TableBucketARN"],
  },
);

export const AWSTableBucketPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTableBucketResourceSchema,
);

export type AWSTableBucketOutputs = typeof AWSTableBucketOutputsSchema.Type;

export const AWSTableBucketOutputsSchema = Schema.Struct({
  TableBucketARN: Schema.optionalKey(TableBucketARN),
});

export type AWSTableBucketRequest = typeof AWSTableBucketRequestSchema.Type;

export const AWSTableBucketRequestSchema = ResourceInputProperties;

export const AWSTableBucketResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("s3tables"),
  resource: Schema.Literal("tablebucket"),
});

/**
 * The AWSTableBucketResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSTableBucketResource<
  Props = AWSTableBucketProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "s3tables";
  readonly resource: "tablebucket";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "s3tables",
        resource: "tablebucket",
      },
    });
  }
  /**
   * The TableBucketARN getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get TableBucketARN(): Required<AWSTableBucketOutputs>["TableBucketARN"] {
    const value: Required<AWSTableBucketOutputs>["TableBucketARN"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "TableBucketARN",
        Schema.requiredKey(AWSTableBucketOutputsSchema.fields.TableBucketARN),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSTableBucketOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSTableBucketOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSTableBucketDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSTableBucketDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTableBucketResource<Props> {
  const resource: AWSTableBucketResource<Props> =
    new AWSTableBucketResource<Props>(key, props, binding);
  return resource;
}

export const AWSTableBucket = Effect.fn("AWSTableBucket")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSTableBucketProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSTableBucketPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSTableBucketResourceTypeSchema, {
    propsSchema: AWSTableBucketPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSTableBucketRequestSchema,
    outputsSchema: AWSTableBucketOutputsSchema,
    props,
  });
  const resource: AWSTableBucketResource = createAWSTableBucketDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
