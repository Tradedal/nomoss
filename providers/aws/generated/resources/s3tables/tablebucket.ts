// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

type TableBucketName = string;
const TableBucketName = Schema.String.annotate({
  description: "A name for the table bucket.",
})
  .check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
  .check(
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
      identifier: "TableBucketName",
    }),
  );
interface UnreferencedFileRemoval {
  readonly Status?: "Enabled" | "Disabled";
  readonly UnreferencedDays?: number;
  readonly NoncurrentDays?: number;
}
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
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  NoncurrentDays: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "S3 permanently deletes noncurrent objects after the number of days specified by the NoncurrentDays property.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
}).annotate({
  description:
    "Settings governing the Unreferenced File Removal maintenance action. Unreferenced file removal identifies and deletes all objects that are not referenced by any table snapshots.",
  identifier: "UnreferencedFileRemoval",
});
interface EncryptionConfiguration {
  readonly SSEAlgorithm?: "AES256" | "aws:kms";
  readonly KMSKeyArn?: string;
}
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
interface MetricsConfiguration {
  readonly Status?: "Enabled" | "Disabled";
}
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
interface StorageClassConfiguration {
  readonly StorageClass?: "STANDARD" | "INTELLIGENT_TIERING";
}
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
interface ReplicationDestination {
  readonly DestinationTableBucketARN: string;
}
const ReplicationDestination = Schema.Struct({
  DestinationTableBucketARN: Schema.String.annotate({
    description: "The ARN of the destination table bucket",
  }),
}).annotate({
  description: "A replication destination",
  identifier: "ReplicationDestination",
});
interface ReplicationRule {
  readonly Destinations: globalThis.ReadonlyArray<ReplicationDestination>;
}
const ReplicationRule = Schema.Struct({
  Destinations: Schema.Array(ReplicationDestination)
    .annotate({ description: "List of replication destinations" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
}).annotate({
  description: "A replication rule for the table bucket",
  identifier: "ReplicationRule",
});
interface ReplicationConfiguration {
  readonly Role: string;
  readonly Rules: globalThis.ReadonlyArray<ReplicationRule>;
}
const ReplicationConfiguration = Schema.Struct({
  Role: Schema.String.annotate({
    description: "The ARN of the IAM role to use for replication",
  }),
  Rules: Schema.Array(ReplicationRule)
    .annotate({ description: "List of replication rules" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
}).annotate({
  description: "Specifies replication configuration for the table bucket",
  identifier: "ReplicationConfiguration",
});
interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.String.annotate({
    description:
      "Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.",
  }).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });
interface ResourceInputProperties {
  readonly TableBucketName: TableBucketName;
  readonly UnreferencedFileRemoval?: UnreferencedFileRemoval;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
  readonly MetricsConfiguration?: MetricsConfiguration;
  readonly StorageClassConfiguration?: StorageClassConfiguration;
  readonly ReplicationConfiguration?: ReplicationConfiguration;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
}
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
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
});
type TableBucketARN = string;
const TableBucketARN = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the specified table bucket.",
  examples: ["arn:aws:s3tables:us-west-2:123456789012:bucket/mytablebucket"],
  identifier: "TableBucketARN",
});
export type AWSTableBucketProps = ResourceInputProperties;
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
export interface AWSTableBucketOutputs {
  readonly TableBucketARN?: TableBucketARN;
}
export const AWSTableBucketOutputsSchema = Schema.Struct({
  TableBucketARN: Schema.optionalKey(TableBucketARN),
});
export type AWSTableBucketRequest = ResourceInputProperties;
export const AWSTableBucketRequestSchema = ResourceInputProperties;
/**
 * The AWSTableBucketRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSTableBucketRelationshipIssues = [];
export const AWSTableBucketResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("s3tables"),
  resource: Schema.Literal("tablebucket"),
});
/**
 * The AWSTableBucketResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSTableBucket resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSTableBucket = Effect.fn("AWSTableBucket")(function* (input: {
  logicalId: string;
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
