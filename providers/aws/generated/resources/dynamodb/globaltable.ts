// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

type ResourceInputAlternatives = "EVENTUAL" | "STRONG";
const ResourceInputAlternatives = Schema.Literals(["EVENTUAL", "STRONG"]);
interface SSESpecification {
  readonly SSEEnabled: boolean;
  readonly SSEType?: string;
}
const SSESpecification = Schema.Struct({
  SSEEnabled: Schema.Boolean,
  SSEType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SSESpecification" });
interface StreamSpecification {
  readonly StreamViewType: string;
}
const StreamSpecification = Schema.Struct({
  StreamViewType: Schema.String,
}).annotate({ identifier: "StreamSpecification" });
type WarmThroughput =
  | {
      readonly ReadUnitsPerSecond: number;
      readonly WriteUnitsPerSecond?: number;
    }
  | {
      readonly WriteUnitsPerSecond: number;
      readonly ReadUnitsPerSecond?: number;
    };
const WarmThroughput = Schema.Union([
  Schema.Struct({
    ReadUnitsPerSecond: Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    WriteUnitsPerSecond: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
  Schema.Struct({
    WriteUnitsPerSecond: Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ReadUnitsPerSecond: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
]).annotate({ identifier: "WarmThroughput" });
type ResourceInputAlternatives_1 = string | string | string;
const ResourceInputAlternatives_1 = Schema.Union([
  Schema.String,
  Schema.String,
  Schema.String,
]);
interface ReplicaSSESpecification {
  readonly KMSMasterKeyId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kms";
        readonly resource: "alias";
      }>
    | ResourceInputAlternatives_1;
}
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
interface KinesisStreamSpecification {
  readonly ApproximateCreationDateTimePrecision?: "MICROSECOND" | "MILLISECOND";
  readonly StreamArn: string;
}
const KinesisStreamSpecification = Schema.Struct({
  ApproximateCreationDateTimePrecision: Schema.optionalKey(
    Schema.Literals(["MICROSECOND", "MILLISECOND"]),
  ),
  StreamArn: Schema.String,
}).annotate({ identifier: "KinesisStreamSpecification" });
interface ContributorInsightsSpecification {
  readonly Mode?: "ACCESSED_AND_THROTTLED_KEYS" | "THROTTLED_KEYS";
  readonly Enabled: boolean;
}
const ContributorInsightsSpecification = Schema.Struct({
  Mode: Schema.optionalKey(
    Schema.Literals(["ACCESSED_AND_THROTTLED_KEYS", "THROTTLED_KEYS"]),
  ),
  Enabled: Schema.Boolean,
}).annotate({ identifier: "ContributorInsightsSpecification" });
type ResourceInputAlternatives_2 = "ENABLED" | "DISABLED";
const ResourceInputAlternatives_2 = Schema.Literals(["ENABLED", "DISABLED"]);
type PointInTimeRecoverySpecification =
  | {
      readonly PointInTimeRecoveryEnabled?: boolean;
      readonly RecoveryPeriodInDays?: number;
    }
  | {
      readonly PointInTimeRecoveryEnabled: boolean;
      readonly RecoveryPeriodInDays?: number;
    };
const PointInTimeRecoverySpecification = Schema.Union([
  Schema.Struct({
    PointInTimeRecoveryEnabled: Schema.optionalKey(Schema.Boolean),
    RecoveryPeriodInDays: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(35).annotate({
          expected: "a value less than or equal to 35",
        }),
      ),
    ),
  }).check(
    Schema.isMaxProperties(0).annotate({
      expected: "a value with at most 0 entries",
    }),
  ),
  Schema.Struct({
    PointInTimeRecoveryEnabled: Schema.Boolean,
    RecoveryPeriodInDays: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(35).annotate({
          expected: "a value less than or equal to 35",
        }),
      ),
    ),
  }),
]).annotate({ identifier: "PointInTimeRecoverySpecification" });
interface ResourcePolicy {
  readonly PolicyDocument: {
    readonly [x: string]: ResourceInputJson;
  };
}
const ResourcePolicy = Schema.Struct({
  PolicyDocument: Schema.Record(Schema.String, ResourceInputJsonSchema),
}).annotate({ identifier: "ResourcePolicy" });
interface ReplicaStreamSpecification {
  readonly ResourcePolicy: ResourcePolicy;
}
const ReplicaStreamSpecification = Schema.Struct({
  ResourcePolicy: ResourcePolicy,
}).annotate({ identifier: "ReplicaStreamSpecification" });
interface TargetTrackingScalingPolicyConfiguration {
  readonly ScaleOutCooldown?: number;
  readonly TargetValue: number;
  readonly DisableScaleIn?: boolean;
  readonly ScaleInCooldown?: number;
}
const TargetTrackingScalingPolicyConfiguration = Schema.Struct({
  ScaleOutCooldown: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  TargetValue: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  DisableScaleIn: Schema.optionalKey(Schema.Boolean),
  ScaleInCooldown: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
}).annotate({ identifier: "TargetTrackingScalingPolicyConfiguration" });
interface CapacityAutoScalingSettings {
  readonly MinCapacity: number;
  readonly SeedCapacity?: number;
  readonly TargetTrackingScalingPolicyConfiguration: TargetTrackingScalingPolicyConfiguration;
  readonly MaxCapacity: number;
}
const CapacityAutoScalingSettings = Schema.Struct({
  MinCapacity: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ),
  SeedCapacity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
  TargetTrackingScalingPolicyConfiguration:
    TargetTrackingScalingPolicyConfiguration,
  MaxCapacity: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ),
}).annotate({ identifier: "CapacityAutoScalingSettings" });
interface ReadProvisionedThroughputSettings {
  readonly ReadCapacityUnits?: number;
  readonly ReadCapacityAutoScalingSettings?: CapacityAutoScalingSettings;
}
const ReadProvisionedThroughputSettings = Schema.Struct({
  ReadCapacityUnits: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
  ReadCapacityAutoScalingSettings: Schema.optionalKey(
    CapacityAutoScalingSettings,
  ),
}).annotate({ identifier: "ReadProvisionedThroughputSettings" });
interface ReadOnDemandThroughputSettings {
  readonly MaxReadRequestUnits?: number;
}
const ReadOnDemandThroughputSettings = Schema.Struct({
  MaxReadRequestUnits: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
}).annotate({ identifier: "ReadOnDemandThroughputSettings" });
interface ReplicaGlobalSecondaryIndexSpecification {
  readonly IndexName: string;
  readonly ContributorInsightsSpecification?: ContributorInsightsSpecification;
  readonly ReadProvisionedThroughputSettings?: ReadProvisionedThroughputSettings;
  readonly ReadOnDemandThroughputSettings?: ReadOnDemandThroughputSettings;
}
const ReplicaGlobalSecondaryIndexSpecification = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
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
type ResourceInputItems =
  globalThis.ReadonlyArray<ReplicaGlobalSecondaryIndexSpecification>;
const ResourceInputItems = Schema.Array(
  ReplicaGlobalSecondaryIndexSpecification,
).check(Schema.isUnique().annotate({ expected: "an array with unique items" }));
interface ResourcePolicy_1 {
  readonly PolicyDocument: {
    readonly [x: string]: ResourceInputJson;
  };
}
const ResourcePolicy_1 = Schema.Struct({
  PolicyDocument: Schema.Record(Schema.String, ResourceInputJsonSchema),
}).annotate({ identifier: "ResourcePolicy_1" });
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });
type ResourceInputItems_1 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_1 = Schema.Array(Tag).check(
  Schema.isUnique().annotate({ expected: "an array with unique items" }),
);
interface ReplicaSpecification {
  readonly SSESpecification?: ReplicaSSESpecification;
  readonly KinesisStreamSpecification?: KinesisStreamSpecification;
  readonly ContributorInsightsSpecification?: ContributorInsightsSpecification;
  readonly GlobalTableSettingsReplicationMode?: ResourceInputAlternatives_2;
  readonly PointInTimeRecoverySpecification?: PointInTimeRecoverySpecification;
  readonly ReplicaStreamSpecification?: ReplicaStreamSpecification;
  readonly GlobalSecondaryIndexes?: ResourceInputItems;
  readonly Region: string;
  readonly ResourcePolicy?: ResourcePolicy_1;
  readonly ReadProvisionedThroughputSettings?: ReadProvisionedThroughputSettings;
  readonly TableClass?: string;
  readonly DeletionProtectionEnabled?: boolean;
  readonly Tags?: ResourceInputItems_1;
  readonly ReadOnDemandThroughputSettings?: ReadOnDemandThroughputSettings;
}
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
interface WriteProvisionedThroughputSettings {
  readonly WriteCapacityAutoScalingSettings?: CapacityAutoScalingSettings;
}
const WriteProvisionedThroughputSettings = Schema.Struct({
  WriteCapacityAutoScalingSettings: Schema.optionalKey(
    CapacityAutoScalingSettings,
  ),
}).annotate({ identifier: "WriteProvisionedThroughputSettings" });
interface WriteOnDemandThroughputSettings {
  readonly MaxWriteRequestUnits?: number;
}
const WriteOnDemandThroughputSettings = Schema.Struct({
  MaxWriteRequestUnits: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
}).annotate({ identifier: "WriteOnDemandThroughputSettings" });
interface GlobalTableWitness {
  readonly Region?: string;
}
const GlobalTableWitness = Schema.Struct({
  Region: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GlobalTableWitness" });
type ResourceInputItems_2 = globalThis.ReadonlyArray<GlobalTableWitness>;
const ResourceInputItems_2 = Schema.Array(GlobalTableWitness)
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
    }),
  )
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface AttributeDefinition {
  readonly AttributeType: string;
  readonly AttributeName: string;
}
const AttributeDefinition = Schema.Struct({
  AttributeType: Schema.String,
  AttributeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
}).annotate({ identifier: "AttributeDefinition" });
type ResourceInputItems_3 = globalThis.ReadonlyArray<AttributeDefinition>;
const ResourceInputItems_3 = Schema.Array(AttributeDefinition)
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface Projection {
  readonly NonKeyAttributes?: globalThis.ReadonlyArray<string>;
  readonly ProjectionType?: string;
}
const Projection = Schema.Struct({
  NonKeyAttributes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  ProjectionType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Projection" });
interface KeySchema {
  readonly KeyType: string;
  readonly AttributeName: string;
}
const KeySchema = Schema.Struct({
  KeyType: Schema.String,
  AttributeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
}).annotate({ identifier: "KeySchema" });
interface GlobalReadProvisionedThroughputSettings {
  readonly ReadCapacityUnits?: number;
}
const GlobalReadProvisionedThroughputSettings = Schema.Struct({
  ReadCapacityUnits: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
}).annotate({ identifier: "GlobalReadProvisionedThroughputSettings" });
interface GlobalSecondaryIndex {
  readonly IndexName: string;
  readonly Projection: Projection;
  readonly KeySchema: globalThis.ReadonlyArray<KeySchema>;
  readonly WarmThroughput?: WarmThroughput;
  readonly ReadProvisionedThroughputSettings?: GlobalReadProvisionedThroughputSettings;
  readonly WriteProvisionedThroughputSettings?: WriteProvisionedThroughputSettings;
  readonly ReadOnDemandThroughputSettings?: ReadOnDemandThroughputSettings;
  readonly WriteOnDemandThroughputSettings?: WriteOnDemandThroughputSettings;
}
const GlobalSecondaryIndex = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Projection: Projection,
  KeySchema: Schema.Array(KeySchema)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(8).annotate({
        expected: "a value with a length of at most 8",
      }),
    )
    .check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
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
type ResourceInputItems_4 = globalThis.ReadonlyArray<GlobalSecondaryIndex>;
const ResourceInputItems_4 = Schema.Array(GlobalSecondaryIndex).check(
  Schema.isUnique().annotate({ expected: "an array with unique items" }),
);
type ResourceInputItems_5 = globalThis.ReadonlyArray<KeySchema>;
const ResourceInputItems_5 = Schema.Array(KeySchema)
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxLength(2).annotate({
      expected: "a value with a length of at most 2",
    }),
  )
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface LocalSecondaryIndex {
  readonly IndexName: string;
  readonly Projection: Projection;
  readonly KeySchema: globalThis.ReadonlyArray<KeySchema>;
}
const LocalSecondaryIndex = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Projection: Projection,
  KeySchema: Schema.Array(KeySchema)
    .check(
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    )
    .check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
}).annotate({ identifier: "LocalSecondaryIndex" });
type ResourceInputItems_6 = globalThis.ReadonlyArray<LocalSecondaryIndex>;
const ResourceInputItems_6 = Schema.Array(LocalSecondaryIndex).check(
  Schema.isUnique().annotate({ expected: "an array with unique items" }),
);
interface TimeToLiveSpecification {
  readonly Enabled: boolean;
  readonly AttributeName?: string;
}
const TimeToLiveSpecification = Schema.Struct({
  Enabled: Schema.Boolean,
  AttributeName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TimeToLiveSpecification" });
interface ReplicaSSESpecification_1 {
  readonly KMSMasterKeyId: ResourceInputAlternatives_1;
}
const ReplicaSSESpecification_1 = Schema.Struct({
  KMSMasterKeyId: ResourceInputAlternatives_1,
}).annotate({ identifier: "ReplicaSSESpecification_1" });
interface ResourcePolicy_2 {
  readonly PolicyDocument: {
    readonly [x: string]: Schema.Json;
  };
}
const ResourcePolicy_2 = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
}).annotate({ identifier: "ResourcePolicy_2" });
interface ReplicaStreamSpecification_1 {
  readonly ResourcePolicy: ResourcePolicy_2;
}
const ReplicaStreamSpecification_1 = Schema.Struct({
  ResourcePolicy: ResourcePolicy_2,
}).annotate({ identifier: "ReplicaStreamSpecification_1" });
interface ReplicaSpecification_1 {
  readonly SSESpecification?: ReplicaSSESpecification_1;
  readonly KinesisStreamSpecification?: KinesisStreamSpecification;
  readonly ContributorInsightsSpecification?: ContributorInsightsSpecification;
  readonly GlobalTableSettingsReplicationMode?: ResourceInputAlternatives_2;
  readonly PointInTimeRecoverySpecification?: PointInTimeRecoverySpecification;
  readonly ReplicaStreamSpecification?: ReplicaStreamSpecification_1;
  readonly GlobalSecondaryIndexes?: ResourceInputItems;
  readonly Region: string;
  readonly ResourcePolicy?: ResourcePolicy_2;
  readonly ReadProvisionedThroughputSettings?: ReadProvisionedThroughputSettings;
  readonly TableClass?: string;
  readonly DeletionProtectionEnabled?: boolean;
  readonly Tags?: ResourceInputItems_1;
  readonly ReadOnDemandThroughputSettings?: ReadOnDemandThroughputSettings;
}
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
export interface AWSGlobalTableProps {
  readonly MultiRegionConsistency?: ResourceInputAlternatives;
  readonly SSESpecification?: SSESpecification;
  readonly StreamSpecification?: StreamSpecification;
  readonly WarmThroughput?: WarmThroughput;
  readonly Replicas: globalThis.ReadonlyArray<ReplicaSpecification>;
  readonly WriteProvisionedThroughputSettings?: WriteProvisionedThroughputSettings;
  readonly GlobalTableSourceArn?: string;
  readonly WriteOnDemandThroughputSettings?: WriteOnDemandThroughputSettings;
  readonly GlobalTableWitnesses?: ResourceInputItems_2;
  readonly TableName?: string;
  readonly AttributeDefinitions?: ResourceInputItems_3;
  readonly BillingMode?: string;
  readonly GlobalSecondaryIndexes?: ResourceInputItems_4;
  readonly KeySchema?: ResourceInputItems_5;
  readonly LocalSecondaryIndexes?: ResourceInputItems_6;
  readonly ReadProvisionedThroughputSettings?: GlobalReadProvisionedThroughputSettings;
  readonly ReadOnDemandThroughputSettings?: ReadOnDemandThroughputSettings;
  readonly TimeToLiveSpecification?: TimeToLiveSpecification;
}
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
    Replicas: Schema.Array(ReplicaSpecification)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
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
export interface AWSGlobalTableOutputs {
  readonly Arn?: string;
  readonly StreamArn?: string;
  readonly TableId?: string;
  readonly TableName?: string;
}
export const AWSGlobalTableOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  StreamArn: Schema.optionalKey(Schema.String),
  TableId: Schema.optionalKey(Schema.String),
  TableName: Schema.optionalKey(Schema.String),
});
export interface AWSGlobalTableRequest {
  readonly MultiRegionConsistency?: ResourceInputAlternatives;
  readonly SSESpecification?: SSESpecification;
  readonly StreamSpecification?: StreamSpecification;
  readonly WarmThroughput?: WarmThroughput;
  readonly Replicas: globalThis.ReadonlyArray<ReplicaSpecification_1>;
  readonly WriteProvisionedThroughputSettings?: WriteProvisionedThroughputSettings;
  readonly GlobalTableSourceArn?: string;
  readonly WriteOnDemandThroughputSettings?: WriteOnDemandThroughputSettings;
  readonly GlobalTableWitnesses?: ResourceInputItems_2;
  readonly TableName?: string;
  readonly AttributeDefinitions?: ResourceInputItems_3;
  readonly BillingMode?: string;
  readonly GlobalSecondaryIndexes?: ResourceInputItems_4;
  readonly KeySchema?: ResourceInputItems_5;
  readonly LocalSecondaryIndexes?: ResourceInputItems_6;
  readonly ReadProvisionedThroughputSettings?: GlobalReadProvisionedThroughputSettings;
  readonly ReadOnDemandThroughputSettings?: ReadOnDemandThroughputSettings;
  readonly TimeToLiveSpecification?: TimeToLiveSpecification;
}
export const AWSGlobalTableRequestSchema = Schema.Struct({
  MultiRegionConsistency: Schema.optionalKey(ResourceInputAlternatives),
  SSESpecification: Schema.optionalKey(SSESpecification),
  StreamSpecification: Schema.optionalKey(StreamSpecification),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
  Replicas: Schema.Array(ReplicaSpecification_1)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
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
 * The AWSGlobalTableRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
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
 * The AWSGlobalTableResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSGlobalTable resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSGlobalTable = Effect.fn("AWSGlobalTable")(function* (input: {
  logicalId: string;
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
