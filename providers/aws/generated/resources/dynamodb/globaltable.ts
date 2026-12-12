// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputAlternatives = Schema.Literals(["EVENTUAL", "STRONG"]);

const SSESpecification = Schema.Struct({
  SSEEnabled: Schema.Boolean,
  SSEType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SSESpecification" });

const StreamSpecification = Schema.Struct({
  StreamViewType: Schema.String,
}).annotate({ identifier: "StreamSpecification" });

const WarmThroughput = Schema.Union([
  Schema.Struct({
    ReadUnitsPerSecond: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
    WriteUnitsPerSecond: Schema.optionalKey(
      Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
    ),
  }),
  Schema.Struct({
    WriteUnitsPerSecond: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
    ReadUnitsPerSecond: Schema.optionalKey(
      Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
    ),
  }),
]).annotate({ identifier: "WarmThroughput" });

const ResourceInputAlternatives_1 = Schema.Union([
  Schema.String,
  Schema.String,
  Schema.String,
]);

const ReplicaSSESpecification = Schema.Struct({
  KMSMasterKeyId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("alias"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["AliasName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    ResourceInputAlternatives_1,
  ]),
}).annotate({ identifier: "ReplicaSSESpecification" });

const KinesisStreamSpecification = Schema.Struct({
  ApproximateCreationDateTimePrecision: Schema.optionalKey(
    Schema.Literals(["MICROSECOND", "MILLISECOND"]),
  ),
  StreamArn: Schema.String,
}).annotate({ identifier: "KinesisStreamSpecification" });

const ContributorInsightsSpecification = Schema.Struct({
  Mode: Schema.optionalKey(
    Schema.Literals(["ACCESSED_AND_THROTTLED_KEYS", "THROTTLED_KEYS"]),
  ),
  Enabled: Schema.Boolean,
}).annotate({ identifier: "ContributorInsightsSpecification" });

const ResourceInputAlternatives_2 = Schema.Literals(["ENABLED", "DISABLED"]);

const PointInTimeRecoverySpecification = Schema.Union([
  Schema.Struct({
    PointInTimeRecoveryEnabled: Schema.optionalKey(Schema.Boolean),
    RecoveryPeriodInDays: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(35),
      ),
    ),
  }).check(Schema.isMaxProperties(0)),
  Schema.Struct({
    PointInTimeRecoveryEnabled: Schema.Boolean,
    RecoveryPeriodInDays: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(35),
      ),
    ),
  }),
]).annotate({ identifier: "PointInTimeRecoverySpecification" });

const ResourcePolicy = Schema.Struct({
  PolicyDocument: Schema.Record(Schema.String, ResourceInputJsonSchema),
}).annotate({ identifier: "ResourcePolicy" });

const ReplicaStreamSpecification = Schema.Struct({
  ResourcePolicy: ResourcePolicy,
}).annotate({ identifier: "ReplicaStreamSpecification" });

const TargetTrackingScalingPolicyConfiguration = Schema.Struct({
  ScaleOutCooldown: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  TargetValue: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite(),
  ),
  DisableScaleIn: Schema.optionalKey(Schema.Boolean),
  ScaleInCooldown: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "TargetTrackingScalingPolicyConfiguration" });

const CapacityAutoScalingSettings = Schema.Struct({
  MinCapacity: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  SeedCapacity: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  TargetTrackingScalingPolicyConfiguration:
    TargetTrackingScalingPolicyConfiguration,
  MaxCapacity: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "CapacityAutoScalingSettings" });

const ReadProvisionedThroughputSettings = Schema.Struct({
  ReadCapacityUnits: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  ReadCapacityAutoScalingSettings: Schema.optionalKey(
    CapacityAutoScalingSettings,
  ),
}).annotate({ identifier: "ReadProvisionedThroughputSettings" });

const ReadOnDemandThroughputSettings = Schema.Struct({
  MaxReadRequestUnits: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({ identifier: "ReadOnDemandThroughputSettings" });

const ReplicaGlobalSecondaryIndexSpecification = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
  ),
  ContributorInsightsSpecification: Schema.optionalKey(
    ContributorInsightsSpecification,
  ),
  ReadProvisionedThroughputSettings: Schema.optionalKey(
    ReadProvisionedThroughputSettings,
  ),
  ReadOnDemandThroughputSettings: Schema.optionalKey(
    ReadOnDemandThroughputSettings,
  ),
}).annotate({ identifier: "ReplicaGlobalSecondaryIndexSpecification" });

const ResourceInputItems = Schema.Array(
  ReplicaGlobalSecondaryIndexSpecification,
).check(Schema.isUnique());

const ResourcePolicy_1 = Schema.Struct({
  PolicyDocument: Schema.Record(Schema.String, ResourceInputJsonSchema),
}).annotate({ identifier: "ResourcePolicy_1" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).check(Schema.isUnique());

const ReplicaSpecification = Schema.Struct({
  SSESpecification: Schema.optionalKey(ReplicaSSESpecification),
  KinesisStreamSpecification: Schema.optionalKey(KinesisStreamSpecification),
  ContributorInsightsSpecification: Schema.optionalKey(
    ContributorInsightsSpecification,
  ),
  GlobalTableSettingsReplicationMode: Schema.optionalKey(
    ResourceInputAlternatives_2,
  ),
  PointInTimeRecoverySpecification: Schema.optionalKey(
    PointInTimeRecoverySpecification,
  ),
  ReplicaStreamSpecification: Schema.optionalKey(ReplicaStreamSpecification),
  GlobalSecondaryIndexes: Schema.optionalKey(ResourceInputItems),
  Region: Schema.String,
  ResourcePolicy: Schema.optionalKey(ResourcePolicy_1),
  ReadProvisionedThroughputSettings: Schema.optionalKey(
    ReadProvisionedThroughputSettings,
  ),
  TableClass: Schema.optionalKey(Schema.String),
  DeletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  ReadOnDemandThroughputSettings: Schema.optionalKey(
    ReadOnDemandThroughputSettings,
  ),
}).annotate({ identifier: "ReplicaSpecification" });

const WriteProvisionedThroughputSettings = Schema.Struct({
  WriteCapacityAutoScalingSettings: Schema.optionalKey(
    CapacityAutoScalingSettings,
  ),
}).annotate({ identifier: "WriteProvisionedThroughputSettings" });

const WriteOnDemandThroughputSettings = Schema.Struct({
  MaxWriteRequestUnits: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({ identifier: "WriteOnDemandThroughputSettings" });

const GlobalTableWitness = Schema.Struct({
  Region: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GlobalTableWitness" });

const ResourceInputItems_2 = Schema.Array(GlobalTableWitness).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(1),
  Schema.isUnique(),
);

const AttributeDefinition = Schema.Struct({
  AttributeType: Schema.String,
  AttributeName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
}).annotate({ identifier: "AttributeDefinition" });

const ResourceInputItems_3 = Schema.Array(AttributeDefinition).check(
  Schema.isMinLength(1),
  Schema.isUnique(),
);

const Projection = Schema.Struct({
  NonKeyAttributes: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMaxLength(20),
      Schema.isUnique(),
    ),
  ),
  ProjectionType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Projection" });

const KeySchema = Schema.Struct({
  KeyType: Schema.String,
  AttributeName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
}).annotate({ identifier: "KeySchema" });

const GlobalReadProvisionedThroughputSettings = Schema.Struct({
  ReadCapacityUnits: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({ identifier: "GlobalReadProvisionedThroughputSettings" });

const GlobalSecondaryIndex = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
  ),
  Projection: Projection,
  KeySchema: Schema.Array(KeySchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(8),
    Schema.isUnique(),
  ),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
  ReadProvisionedThroughputSettings: Schema.optionalKey(
    GlobalReadProvisionedThroughputSettings,
  ),
  WriteProvisionedThroughputSettings: Schema.optionalKey(
    WriteProvisionedThroughputSettings,
  ),
  ReadOnDemandThroughputSettings: Schema.optionalKey(
    ReadOnDemandThroughputSettings,
  ),
  WriteOnDemandThroughputSettings: Schema.optionalKey(
    WriteOnDemandThroughputSettings,
  ),
}).annotate({ identifier: "GlobalSecondaryIndex" });

const ResourceInputItems_4 = Schema.Array(GlobalSecondaryIndex).check(
  Schema.isUnique(),
);

const ResourceInputItems_5 = Schema.Array(KeySchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(2),
  Schema.isUnique(),
);

const LocalSecondaryIndex = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
  ),
  Projection: Projection,
  KeySchema: Schema.Array(KeySchema).check(
    Schema.isMaxLength(2),
    Schema.isUnique(),
  ),
}).annotate({ identifier: "LocalSecondaryIndex" });

const ResourceInputItems_6 = Schema.Array(LocalSecondaryIndex).check(
  Schema.isUnique(),
);

const TimeToLiveSpecification = Schema.Struct({
  Enabled: Schema.Boolean,
  AttributeName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TimeToLiveSpecification" });

const ReplicaSSESpecification_1 = Schema.Struct({
  KMSMasterKeyId: ResourceInputAlternatives_1,
}).annotate({ identifier: "ReplicaSSESpecification_1" });

const ResourcePolicy_2 = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
}).annotate({ identifier: "ResourcePolicy_2" });

const ReplicaStreamSpecification_1 = Schema.Struct({
  ResourcePolicy: ResourcePolicy_2,
}).annotate({ identifier: "ReplicaStreamSpecification_1" });

const ReplicaSpecification_1 = Schema.Struct({
  SSESpecification: Schema.optionalKey(ReplicaSSESpecification_1),
  KinesisStreamSpecification: Schema.optionalKey(KinesisStreamSpecification),
  ContributorInsightsSpecification: Schema.optionalKey(
    ContributorInsightsSpecification,
  ),
  GlobalTableSettingsReplicationMode: Schema.optionalKey(
    ResourceInputAlternatives_2,
  ),
  PointInTimeRecoverySpecification: Schema.optionalKey(
    PointInTimeRecoverySpecification,
  ),
  ReplicaStreamSpecification: Schema.optionalKey(ReplicaStreamSpecification_1),
  GlobalSecondaryIndexes: Schema.optionalKey(ResourceInputItems),
  Region: Schema.String,
  ResourcePolicy: Schema.optionalKey(ResourcePolicy_2),
  ReadProvisionedThroughputSettings: Schema.optionalKey(
    ReadProvisionedThroughputSettings,
  ),
  TableClass: Schema.optionalKey(Schema.String),
  DeletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  ReadOnDemandThroughputSettings: Schema.optionalKey(
    ReadOnDemandThroughputSettings,
  ),
}).annotate({ identifier: "ReplicaSpecification_1" });

export type AWSGlobalTableProps = typeof AWSGlobalTablePropsSchema.Type;

export const AWSGlobalTableResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "dynamodb",
    resource: "globaltable",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TableName"]],
    },
    primaryIdentifier: ["/properties/TableName"],
  },
);

export const AWSGlobalTablePropsSchema = annotateResourceSchema(
  Schema.Struct({
    MultiRegionConsistency: Schema.optionalKey(ResourceInputAlternatives),
    SSESpecification: Schema.optionalKey(SSESpecification),
    StreamSpecification: Schema.optionalKey(StreamSpecification),
    WarmThroughput: Schema.optionalKey(WarmThroughput),
    Replicas: Schema.Array(ReplicaSpecification).check(
      Schema.isMinLength(1),
      Schema.isUnique(),
    ),
    WriteProvisionedThroughputSettings: Schema.optionalKey(
      WriteProvisionedThroughputSettings,
    ),
    GlobalTableSourceArn: Schema.optionalKey(Schema.String),
    WriteOnDemandThroughputSettings: Schema.optionalKey(
      WriteOnDemandThroughputSettings,
    ),
    GlobalTableWitnesses: Schema.optionalKey(ResourceInputItems_2),
    TableName: Schema.optionalKey(Schema.String),
    AttributeDefinitions: Schema.optionalKey(ResourceInputItems_3),
    BillingMode: Schema.optionalKey(Schema.String),
    GlobalSecondaryIndexes: Schema.optionalKey(ResourceInputItems_4),
    KeySchema: Schema.optionalKey(ResourceInputItems_5),
    LocalSecondaryIndexes: Schema.optionalKey(ResourceInputItems_6),
    ReadProvisionedThroughputSettings: Schema.optionalKey(
      GlobalReadProvisionedThroughputSettings,
    ),
    ReadOnDemandThroughputSettings: Schema.optionalKey(
      ReadOnDemandThroughputSettings,
    ),
    TimeToLiveSpecification: Schema.optionalKey(TimeToLiveSpecification),
  }),
  AWSGlobalTableResourceSchema,
);

export type AWSGlobalTableOutputs = typeof AWSGlobalTableOutputsSchema.Type;

export const AWSGlobalTableOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  StreamArn: Schema.optionalKey(Schema.String),
  TableId: Schema.optionalKey(Schema.String),
  TableName: Schema.optionalKey(Schema.String),
});

export type AWSGlobalTableRequest = typeof AWSGlobalTableRequestSchema.Type;

export const AWSGlobalTableRequestSchema = Schema.Struct({
  MultiRegionConsistency: Schema.optionalKey(ResourceInputAlternatives),
  SSESpecification: Schema.optionalKey(SSESpecification),
  StreamSpecification: Schema.optionalKey(StreamSpecification),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
  Replicas: Schema.Array(ReplicaSpecification_1).check(
    Schema.isMinLength(1),
    Schema.isUnique(),
  ),
  WriteProvisionedThroughputSettings: Schema.optionalKey(
    WriteProvisionedThroughputSettings,
  ),
  GlobalTableSourceArn: Schema.optionalKey(Schema.String),
  WriteOnDemandThroughputSettings: Schema.optionalKey(
    WriteOnDemandThroughputSettings,
  ),
  GlobalTableWitnesses: Schema.optionalKey(ResourceInputItems_2),
  TableName: Schema.optionalKey(Schema.String),
  AttributeDefinitions: Schema.optionalKey(ResourceInputItems_3),
  BillingMode: Schema.optionalKey(Schema.String),
  GlobalSecondaryIndexes: Schema.optionalKey(ResourceInputItems_4),
  KeySchema: Schema.optionalKey(ResourceInputItems_5),
  LocalSecondaryIndexes: Schema.optionalKey(ResourceInputItems_6),
  ReadProvisionedThroughputSettings: Schema.optionalKey(
    GlobalReadProvisionedThroughputSettings,
  ),
  ReadOnDemandThroughputSettings: Schema.optionalKey(
    ReadOnDemandThroughputSettings,
  ),
  TimeToLiveSpecification: Schema.optionalKey(TimeToLiveSpecification),
});

/**
 * The AWSGlobalTableRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSGlobalTableRelationshipIssues = [
  {
    propertyPath: ["Replicas", "*", "SSESpecification", "KMSMasterKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSGlobalTableResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("dynamodb"),
  resource: Schema.Literal("globaltable"),
});

/**
 * The AWSGlobalTableResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSGlobalTableResource<
  Props = AWSGlobalTableProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "dynamodb";
  readonly resource: "globaltable";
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
        service: "dynamodb",
        resource: "globaltable",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSGlobalTableOutputs>["Arn"] {
    const value: Required<AWSGlobalTableOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSGlobalTableOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The StreamArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get StreamArn(): Required<AWSGlobalTableOutputs>["StreamArn"] {
    const value: Required<AWSGlobalTableOutputs>["StreamArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "StreamArn",
        Schema.requiredKey(AWSGlobalTableOutputsSchema.fields.StreamArn),
      );
    return value;
  }
  /**
   * The TableId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get TableId(): Required<AWSGlobalTableOutputs>["TableId"] {
    const value: Required<AWSGlobalTableOutputs>["TableId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "TableId",
        Schema.requiredKey(AWSGlobalTableOutputsSchema.fields.TableId),
      );
    return value;
  }
  /**
   * The TableName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get TableName(): Required<AWSGlobalTableOutputs>["TableName"] {
    const value: Required<AWSGlobalTableOutputs>["TableName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "TableName",
        Schema.requiredKey(AWSGlobalTableOutputsSchema.fields.TableName),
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
  output<Name extends keyof typeof AWSGlobalTableOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSGlobalTableOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSGlobalTableDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSGlobalTableDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGlobalTableResource<Props> {
  const resource: AWSGlobalTableResource<Props> =
    new AWSGlobalTableResource<Props>(key, props, binding);
  return resource;
}

export const AWSGlobalTable = Effect.fn("AWSGlobalTable")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSGlobalTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSGlobalTablePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSGlobalTableResourceTypeSchema, {
    propsSchema: AWSGlobalTablePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSGlobalTableRequestSchema,
    outputsSchema: AWSGlobalTableOutputsSchema,
    props,
  });
  const resource: AWSGlobalTableResource = createAWSGlobalTableDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
