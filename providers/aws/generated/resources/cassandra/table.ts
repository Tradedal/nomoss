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
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_]{1,47}$", "u"),
);

const Column = Schema.Struct({
  ColumnName: Schema.String.check(resourcePattern_1),
  ColumnType: Schema.String,
}).annotate({ identifier: "Column" });

const ClusteringKeyColumn = Schema.Struct({
  Column: Column,
  OrderBy: Schema.optionalKey(Schema.Literals(["ASC", "DESC"])),
}).annotate({ identifier: "ClusteringKeyColumn" });

const Mode = Schema.Literals(["PROVISIONED", "ON_DEMAND"]).annotate({
  description: "Capacity mode for the specified table",
  identifier: "Mode",
});

const ProvisionedThroughput = Schema.Struct({
  ReadCapacityUnits: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  WriteCapacityUnits: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({
  description:
    "Throughput for the specified table, which consists of values for ReadCapacityUnits and WriteCapacityUnits",
  identifier: "ProvisionedThroughput",
});

const BillingMode = Schema.Struct({
  Mode: Mode,
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
}).annotate({ identifier: "BillingMode" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to apply to the resource",
  identifier: "Tag",
});

const EncryptionType = Schema.Literals([
  "AWS_OWNED_KMS_KEY",
  "CUSTOMER_MANAGED_KMS_KEY",
]).annotate({
  description: "Server-side encryption type",
  identifier: "EncryptionType",
});

const KmsKeyIdentifier = Schema.String.annotate({
  description:
    "The AWS KMS customer master key (CMK) that should be used for the AWS KMS encryption. To specify a CMK, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. ",
  identifier: "KmsKeyIdentifier",
});

const EncryptionSpecification = Schema.Struct({
  EncryptionType: EncryptionType,
  KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
}).annotate({
  description: "Represents the settings used to enable server-side encryption",
  identifier: "EncryptionSpecification",
});

const TargetTrackingScalingPolicyConfiguration = Schema.Struct({
  DisableScaleIn: Schema.optionalKey(Schema.Boolean),
  ScaleInCooldown: Schema.optionalKey(Schema.Int),
  ScaleOutCooldown: Schema.optionalKey(Schema.Int),
  TargetValue: Schema.Int,
}).annotate({
  description: "Represents configuration for target tracking scaling policy.",
  identifier: "TargetTrackingScalingPolicyConfiguration",
});

const ScalingPolicy = Schema.Struct({
  TargetTrackingScalingPolicyConfiguration: Schema.optionalKey(
    TargetTrackingScalingPolicyConfiguration,
  ),
}).annotate({
  description: "Represents scaling policy.",
  identifier: "ScalingPolicy",
});

const AutoScalingSetting = Schema.Struct({
  AutoScalingDisabled: Schema.optionalKey(Schema.Boolean),
  MinimumUnits: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  MaximumUnits: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  ScalingPolicy: Schema.optionalKey(ScalingPolicy),
}).annotate({
  description: "Represents configuration for auto scaling.",
  identifier: "AutoScalingSetting",
});

const AutoScalingSpecification = Schema.Struct({
  WriteCapacityAutoScaling: Schema.optionalKey(AutoScalingSetting),
  ReadCapacityAutoScaling: Schema.optionalKey(AutoScalingSetting),
}).annotate({
  description: "Represents the read and write settings used for AutoScaling.",
  identifier: "AutoScalingSpecification",
});

const CdcStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "Indicates whether CDC is enabled or disabled for the table",
  identifier: "CdcStatus",
});

const CdcViewType = Schema.Literals([
  "NEW_IMAGE",
  "OLD_IMAGE",
  "KEYS_ONLY",
  "NEW_AND_OLD_IMAGES",
]).annotate({
  description:
    "Specifies what data should be captured in the change data stream",
  identifier: "CdcViewType",
});

const CdcSpecification = Schema.Struct({
  Status: CdcStatus,
  ViewType: Schema.optionalKey(CdcViewType),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An array of key-value pairs to apply to the CDC stream resource",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
}).annotate({
  description: "Represents the CDC configuration for the table",
  identifier: "CdcSpecification",
});

const ReplicaSpecification = Schema.Struct({
  Region: Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(25),
  ),
  ReadCapacityUnits: Schema.optionalKey(Schema.Int),
  ReadCapacityAutoScaling: Schema.optionalKey(AutoScalingSetting),
}).annotate({
  description: "Represents replica specifications.",
  identifier: "ReplicaSpecification",
});

const WarmThroughput = Schema.Struct({
  ReadUnitsPerSecond: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  WriteUnitsPerSecond: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({
  description: "Warm throughput configuration for the table",
  identifier: "WarmThroughput",
});

const ResourceInputProperties = Schema.Struct({
  KeyspaceName: Schema.String.annotate({
    description: "Name for Cassandra keyspace",
  }).check(resourcePattern_1),
  TableName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name for Cassandra table" }).check(
      resourcePattern_1,
    ),
  ),
  RegularColumns: Schema.optionalKey(
    Schema.Array(Column)
      .annotate({ description: "Non-key columns of the table" })
      .check(Schema.isUnique()),
  ),
  PartitionKeyColumns: Schema.Array(Column)
    .annotate({ description: "Partition key columns of the table" })
    .check(Schema.isMinLength(1), Schema.isUnique()),
  ClusteringKeyColumns: Schema.optionalKey(
    Schema.Array(ClusteringKeyColumn)
      .annotate({ description: "Clustering key columns of the table" })
      .check(Schema.isUnique()),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
  PointInTimeRecoveryEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether point in time recovery is enabled (true) or disabled (false) on the table",
    }),
  ),
  ClientSideTimestampsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether client side timestamps are enabled (true) or disabled (false) on the table. False by default, once it is enabled it cannot be disabled again.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
  DefaultTimeToLive: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Default TTL (Time To Live) in seconds, where zero is disabled. If the value is greater than zero, TTL is enabled for the entire table and an expiration timestamp is added to each column.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  EncryptionSpecification: Schema.optionalKey(EncryptionSpecification),
  AutoScalingSpecifications: Schema.optionalKey(AutoScalingSpecification),
  CdcSpecification: Schema.optionalKey(CdcSpecification),
  ReplicaSpecifications: Schema.optionalKey(
    Schema.Array(ReplicaSpecification).check(
      Schema.isMinLength(1),
      Schema.isUnique(),
    ),
  ),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
});

export type AWSTableProps = typeof AWSTablePropsSchema.Type;

export const AWSTableResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cassandra",
  resource: "table",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["KeyspaceName"],
      ["TableName"],
      ["PartitionKeyColumns"],
      ["ClusteringKeyColumns"],
      ["ClientSideTimestampsEnabled"],
    ],
  },
  primaryIdentifier: ["/properties/KeyspaceName", "/properties/TableName"],
});

export const AWSTablePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTableResourceSchema,
);

export type AWSTableOutputs = typeof AWSTableOutputsSchema.Type;

export const AWSTableOutputsSchema = Schema.Struct({
  KeyspaceName: Schema.String.annotate({
    description: "Name for Cassandra keyspace",
  }).check(resourcePattern_1),
  TableName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name for Cassandra table" }).check(
      resourcePattern_1,
    ),
  ),
});

export type AWSTableRequest = typeof AWSTableRequestSchema.Type;

export const AWSTableRequestSchema = ResourceInputProperties;

/**
 * The AWSTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cassandra"),
  resource: Schema.tag("table"),
});

/**
 * The AWSTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTableResource<
  Props = AWSTableProps,
> extends ResourceDeclaration<typeof AWSTableResourceTypeSchema.Type, Props> {
  /**
   * The KeyspaceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyspaceName() {
    return this.readOutput(
      "KeyspaceName",
      AWSTableOutputsSchema.fields.KeyspaceName,
    );
  }
  /**
   * The TableName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableName() {
    return this.readOutput(
      "TableName",
      Schema.requiredKey(AWSTableOutputsSchema.fields.TableName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTableOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTableOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTableDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTableResource(fields);
}

/**
 * The AWSTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTable = Effect.fn("AWSTable")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTablePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTableResourceTypeSchema, {
    propsSchema: AWSTablePropsSchema,
    requestSchema: AWSTableRequestSchema,
    outputsSchema: AWSTableOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTableResource = createAWSTableDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
