// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_]{0,47}$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:(aws[a-zA-Z0-9-]*):cassandra:.+", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9]{1,3}(?:[.][0-9]{1,2})?%$", "u"),
  ),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const KeyspaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(48),
    schemaPattern.annotate({ identifier: "KeyspaceName" }),
  ),
);

export type KeyspaceName = typeof KeyspaceName.Type;

export const ARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(1000),
    schemaPattern_2.annotate({ identifier: "ARN" }),
  ),
);

export type ARN = typeof ARN.Type;

export const TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(48),
    schemaPattern.annotate({ identifier: "TableName" }),
  ),
);

export type TableName = typeof TableName.Type;

export const Comment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "Comment" }),
);

export type Comment = typeof Comment.Type;

export const WarmThroughputSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      readUnitsPerSecond: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      writeUnitsPerSecond: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "WarmThroughputSpecification" }),
);

export type WarmThroughputSpecification =
  typeof WarmThroughputSpecification.Type;

export const TypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(48).annotate({ identifier: "TypeName" }),
  ),
);

export type TypeName = typeof TypeName.Type;

export const FieldDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    type: Schema_String,
  }).annotate({ identifier: "FieldDefinition" }),
);

export type FieldDefinition = typeof FieldDefinition.Type;

export const Rs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SINGLE_REGION"),
    Schema_Literal("MULTI_REGION"),
  ]).annotate({ identifier: "rs" }),
);

export type Rs = typeof Rs.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(25).annotate({ identifier: "region" }),
  ),
);

export type Region = typeof Region.Type;

export const TableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETED"),
    Schema_Literal("RESTORING"),
    Schema_Literal("INACCESSIBLE_ENCRYPTION_CREDENTIALS"),
  ]).annotate({ identifier: "TableStatus" }),
);

export type TableStatus = typeof TableStatus.Type;

export const StreamArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "StreamArn" }),
  ),
);

export type StreamArn = typeof StreamArn.Type;

export const TypeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("CREATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("RESTORING"),
  ]).annotate({ identifier: "TypeStatus" }),
);

export type TypeStatus = typeof TypeStatus.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ColumnDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    type: Schema_String,
  }).annotate({ identifier: "ColumnDefinition" }),
);

export type ColumnDefinition = typeof ColumnDefinition.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const PartitionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
  }).annotate({ identifier: "PartitionKey" }),
);

export type PartitionKey = typeof PartitionKey.Type;

export const StaticColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
  }).annotate({ identifier: "StaticColumn" }),
);

export type StaticColumn = typeof StaticColumn.Type;

export const ThroughputMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PAY_PER_REQUEST"),
    Schema_Literal("PROVISIONED"),
  ]).annotate({ identifier: "ThroughputMode" }),
);

export type ThroughputMode = typeof ThroughputMode.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOMER_MANAGED_KMS_KEY"),
    Schema_Literal("AWS_OWNED_KMS_KEY"),
  ]).annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const KmsKeyARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(5096).annotate({ identifier: "kmsKeyARN" }),
  ),
);

export type KmsKeyARN = typeof KmsKeyARN.Type;

export const PointInTimeRecoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "PointInTimeRecoveryStatus" }),
);

export type PointInTimeRecoveryStatus = typeof PointInTimeRecoveryStatus.Type;

export const TimeToLiveStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ENABLED").annotate({ identifier: "TimeToLiveStatus" }),
);

export type TimeToLiveStatus = typeof TimeToLiveStatus.Type;

export const ClientSideTimestampsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ENABLED").annotate({
    identifier: "ClientSideTimestampsStatus",
  }),
);

export type ClientSideTimestampsStatus = typeof ClientSideTimestampsStatus.Type;

export const CdcStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("ENABLING"),
    Schema_Literal("DISABLED"),
    Schema_Literal("DISABLING"),
  ]).annotate({ identifier: "CdcStatus" }),
);

export type CdcStatus = typeof CdcStatus.Type;

export const ViewType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEW_IMAGE"),
    Schema_Literal("OLD_IMAGE"),
    Schema_Literal("KEYS_ONLY"),
    Schema_Literal("NEW_AND_OLD_IMAGES"),
  ]).annotate({ identifier: "ViewType" }),
);

export type ViewType = typeof ViewType.Type;

export const CdcPropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TABLE"), Schema_Literal("NONE")]).annotate({
    identifier: "CdcPropagateTags",
  }),
);

export type CdcPropagateTags = typeof CdcPropagateTags.Type;

export const KeyspaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "KeyspaceStatus" }),
);

export type KeyspaceStatus = typeof KeyspaceStatus.Type;

export const TablesReplicationProgress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(7),
    schemaPattern_3.annotate({ identifier: "TablesReplicationProgress" }),
  ),
);

export type TablesReplicationProgress = typeof TablesReplicationProgress.Type;

export const WarmThroughputStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "WarmThroughputStatus" }),
);

export type WarmThroughputStatus = typeof WarmThroughputStatus.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ASC"), Schema_Literal("DESC")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const TargetTrackingScalingPolicyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      disableScaleIn: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      scaleInCooldown: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      scaleOutCooldown: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      targetValue: Schema_Number.annotate({
        format: "double",
        default: 0,
      }).check(Schema_isFinite()),
    }).annotate({ identifier: "TargetTrackingScalingPolicyConfiguration" }),
  );

export type TargetTrackingScalingPolicyConfiguration =
  typeof TargetTrackingScalingPolicyConfiguration.Type;

export const DeleteKeyspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
  }),
);

export type DeleteKeyspaceRequest = typeof DeleteKeyspaceRequest.Type;

export const GetKeyspaceRequest = DeleteKeyspaceRequest;

export type GetKeyspaceRequest = typeof GetKeyspaceRequest.Type;

export const CreateKeyspaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ARN,
  }),
);

export type CreateKeyspaceResponse = typeof CreateKeyspaceResponse.Type;

export const CreateTableResponse = CreateKeyspaceResponse;

export type CreateTableResponse = typeof CreateTableResponse.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
    resourceArn: Schema_optionalKey(ARN),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const RestoreTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    restoredTableARN: ARN,
  }),
);

export type RestoreTableResponse = typeof RestoreTableResponse.Type;

export const UpdateKeyspaceResponse = CreateKeyspaceResponse;

export type UpdateKeyspaceResponse = typeof UpdateKeyspaceResponse.Type;

export const UpdateTableResponse = CreateKeyspaceResponse;

export type UpdateTableResponse = typeof UpdateTableResponse.Type;

export const DeleteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    tableName: TableName,
  }),
);

export type DeleteTableRequest = typeof DeleteTableRequest.Type;

export const GetTableRequest = DeleteTableRequest;

export type GetTableRequest = typeof GetTableRequest.Type;

export const GetTableAutoScalingSettingsRequest = DeleteTableRequest;

export type GetTableAutoScalingSettingsRequest =
  typeof GetTableAutoScalingSettingsRequest.Type;

export const TableSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    tableName: TableName,
    resourceArn: ARN,
  }).annotate({ identifier: "TableSummary" }),
);

export type TableSummary = typeof TableSummary.Type;

export const CreateTypeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceArn: ARN,
    typeName: TypeName,
  }),
);

export type CreateTypeResponse = typeof CreateTypeResponse.Type;

export const DeleteTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    typeName: TypeName,
  }),
);

export type DeleteTypeRequest = typeof DeleteTypeRequest.Type;

export const DeleteTypeResponse = CreateTypeResponse;

export type DeleteTypeResponse = typeof DeleteTypeResponse.Type;

export const GetTypeRequest = DeleteTypeRequest;

export type GetTypeRequest = typeof GetTypeRequest.Type;

export const CreateTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    typeName: TypeName,
    fieldDefinitions: Schema_Array(FieldDefinition).check(
      Schema_isMinLength(1),
    ),
  }),
);

export type CreateTypeRequest = typeof CreateTypeRequest.Type;

export const ReplicationSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    replicationStrategy: Rs,
    regionList: Schema_optionalKey(
      Schema_Array(Region).check(Schema_isMinLength(2)),
    ),
  }).annotate({ identifier: "ReplicationSpecification" }),
);

export type ReplicationSpecification = typeof ReplicationSpecification.Type;

export const KeyspaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    resourceArn: ARN,
    replicationStrategy: Rs,
    replicationRegions: Schema_optionalKey(
      Schema_Array(Region).check(Schema_isMinLength(2)),
    ),
  }).annotate({ identifier: "KeyspaceSummary" }),
);

export type KeyspaceSummary = typeof KeyspaceSummary.Type;

export const GetTypeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    typeName: TypeName,
    fieldDefinitions: Schema_optionalKey(
      Schema_Array(FieldDefinition).check(Schema_isMinLength(1)),
    ),
    lastModifiedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(TypeStatus),
    directReferringTables: Schema_optionalKey(Schema_Array(TableName)),
    directParentTypes: Schema_optionalKey(Schema_Array(TypeName)),
    maxNestingDepth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    keyspaceArn: ARN,
  }),
);

export type GetTypeResponse = typeof GetTypeResponse.Type;

export const ListKeyspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListKeyspacesRequest = typeof ListKeyspacesRequest.Type;

export const ListTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    keyspaceName: KeyspaceName,
  }),
);

export type ListTablesRequest = typeof ListTablesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ARN,
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTypesRequest = ListTablesRequest;

export type ListTypesRequest = typeof ListTypesRequest.Type;

export const ListTypesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    types: Schema_Array(TypeName),
  }),
);

export type ListTypesResponse = typeof ListTypesResponse.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CapacitySpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    throughputMode: ThroughputMode,
    readCapacityUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    writeCapacityUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "CapacitySpecification" }),
);

export type CapacitySpecification = typeof CapacitySpecification.Type;

export const CapacitySpecificationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      throughputMode: ThroughputMode,
      readCapacityUnits: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      writeCapacityUnits: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      lastUpdateToPayPerRequestTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "CapacitySpecificationSummary" }),
);

export type CapacitySpecificationSummary =
  typeof CapacitySpecificationSummary.Type;

export const EncryptionSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: EncryptionType,
    kmsKeyIdentifier: Schema_optionalKey(KmsKeyARN),
  }).annotate({ identifier: "EncryptionSpecification" }),
);

export type EncryptionSpecification = typeof EncryptionSpecification.Type;

export const PointInTimeRecovery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: PointInTimeRecoveryStatus,
  }).annotate({ identifier: "PointInTimeRecovery" }),
);

export type PointInTimeRecovery = typeof PointInTimeRecovery.Type;

export const PointInTimeRecoverySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: PointInTimeRecoveryStatus,
    earliestRestorableTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PointInTimeRecoverySummary" }),
);

export type PointInTimeRecoverySummary = typeof PointInTimeRecoverySummary.Type;

export const TimeToLive = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: TimeToLiveStatus,
  }).annotate({ identifier: "TimeToLive" }),
);

export type TimeToLive = typeof TimeToLive.Type;

export const ClientSideTimestamps = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: ClientSideTimestampsStatus,
  }).annotate({ identifier: "ClientSideTimestamps" }),
);

export type ClientSideTimestamps = typeof ClientSideTimestamps.Type;

export const CdcSpecificationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: CdcStatus,
    viewType: Schema_optionalKey(ViewType),
  }).annotate({ identifier: "CdcSpecificationSummary" }),
);

export type CdcSpecificationSummary = typeof CdcSpecificationSummary.Type;

export const ReplicationGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Region,
    keyspaceStatus: KeyspaceStatus,
    tablesReplicationProgress: Schema_optionalKey(TablesReplicationProgress),
  }).annotate({ identifier: "ReplicationGroupStatus" }),
);

export type ReplicationGroupStatus = typeof ReplicationGroupStatus.Type;

export const WarmThroughputSpecificationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      readUnitsPerSecond: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
      writeUnitsPerSecond: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
      status: WarmThroughputStatus,
    }).annotate({ identifier: "WarmThroughputSpecificationSummary" }),
  );

export type WarmThroughputSpecificationSummary =
  typeof WarmThroughputSpecificationSummary.Type;

export const ClusteringKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    orderBy: SortOrder,
  }).annotate({ identifier: "ClusteringKey" }),
);

export type ClusteringKey = typeof ClusteringKey.Type;

export const AutoScalingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetTrackingScalingPolicyConfiguration: Schema_optionalKey(
      TargetTrackingScalingPolicyConfiguration,
    ),
  }).annotate({ identifier: "AutoScalingPolicy" }),
);

export type AutoScalingPolicy = typeof AutoScalingPolicy.Type;

export const ListTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    tables: Schema_optionalKey(Schema_Array(TableSummary)),
  }),
);

export type ListTablesResponse = typeof ListTablesResponse.Type;

export const ListKeyspacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    keyspaces: Schema_Array(KeyspaceSummary),
  }),
);

export type ListKeyspacesResponse = typeof ListKeyspacesResponse.Type;

export const CreateKeyspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(60)),
    ),
    replicationSpecification: Schema_optionalKey(ReplicationSpecification),
  }),
);

export type CreateKeyspaceRequest = typeof CreateKeyspaceRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(60)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ARN,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(60),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UntagResourceRequest = TagResourceRequest;

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const CdcSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: CdcStatus,
    viewType: Schema_optionalKey(ViewType),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(60)),
    ),
    propagateTags: Schema_optionalKey(CdcPropagateTags),
  }).annotate({ identifier: "CdcSpecification" }),
);

export type CdcSpecification = typeof CdcSpecification.Type;

export const UpdateKeyspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    replicationSpecification: ReplicationSpecification,
    clientSideTimestamps: Schema_optionalKey(ClientSideTimestamps),
  }),
);

export type UpdateKeyspaceRequest = typeof UpdateKeyspaceRequest.Type;

export const GetKeyspaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    resourceArn: ARN,
    replicationStrategy: Rs,
    replicationRegions: Schema_optionalKey(
      Schema_Array(Region).check(Schema_isMinLength(2)),
    ),
    replicationGroupStatuses: Schema_optionalKey(
      Schema_Array(ReplicationGroupStatus).check(Schema_isMinLength(2)),
    ),
  }),
);

export type GetKeyspaceResponse = typeof GetKeyspaceResponse.Type;

export const ReplicaSpecificationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      region: Schema_optionalKey(Region),
      status: Schema_optionalKey(TableStatus),
      capacitySpecification: Schema_optionalKey(CapacitySpecificationSummary),
      warmThroughputSpecification: Schema_optionalKey(
        WarmThroughputSpecificationSummary,
      ),
    }).annotate({ identifier: "ReplicaSpecificationSummary" }),
);

export type ReplicaSpecificationSummary =
  typeof ReplicaSpecificationSummary.Type;

export const SchemaDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allColumns: Schema_Array(ColumnDefinition).check(Schema_isMinLength(1)),
    partitionKeys: Schema_Array(PartitionKey).check(Schema_isMinLength(1)),
    clusteringKeys: Schema_optionalKey(Schema_Array(ClusteringKey)),
    staticColumns: Schema_optionalKey(Schema_Array(StaticColumn)),
  }).annotate({ identifier: "SchemaDefinition" }),
);

export type SchemaDefinition = typeof SchemaDefinition.Type;

export const AutoScalingSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autoScalingDisabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    minimumUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    maximumUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    scalingPolicy: Schema_optionalKey(AutoScalingPolicy),
  }).annotate({ identifier: "AutoScalingSettings" }),
);

export type AutoScalingSettings = typeof AutoScalingSettings.Type;

export const GetTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    tableName: TableName,
    resourceArn: ARN,
    creationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(TableStatus),
    schemaDefinition: Schema_optionalKey(SchemaDefinition),
    capacitySpecification: Schema_optionalKey(CapacitySpecificationSummary),
    encryptionSpecification: Schema_optionalKey(EncryptionSpecification),
    pointInTimeRecovery: Schema_optionalKey(PointInTimeRecoverySummary),
    ttl: Schema_optionalKey(TimeToLive),
    defaultTimeToLive: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(630720000).annotate({
          expected: "a value less than or equal to 630720000",
        }),
      ),
    ),
    comment: Schema_optionalKey(Comment),
    clientSideTimestamps: Schema_optionalKey(ClientSideTimestamps),
    replicaSpecifications: Schema_optionalKey(
      Schema_Array(ReplicaSpecificationSummary).check(Schema_isMinLength(0)),
    ),
    latestStreamArn: Schema_optionalKey(StreamArn),
    cdcSpecification: Schema_optionalKey(CdcSpecificationSummary),
    warmThroughputSpecification: Schema_optionalKey(
      WarmThroughputSpecificationSummary,
    ),
  }),
);

export type GetTableResponse = typeof GetTableResponse.Type;

export const AutoScalingSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    writeCapacityAutoScaling: Schema_optionalKey(AutoScalingSettings),
    readCapacityAutoScaling: Schema_optionalKey(AutoScalingSettings),
  }).annotate({ identifier: "AutoScalingSpecification" }),
);

export type AutoScalingSpecification = typeof AutoScalingSpecification.Type;

export const ReplicaSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Region,
    readCapacityUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    readCapacityAutoScaling: Schema_optionalKey(AutoScalingSettings),
  }).annotate({ identifier: "ReplicaSpecification" }),
);

export type ReplicaSpecification = typeof ReplicaSpecification.Type;

export const ReplicaAutoScalingSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      region: Schema_optionalKey(Region),
      autoScalingSpecification: Schema_optionalKey(AutoScalingSpecification),
    }).annotate({ identifier: "ReplicaAutoScalingSpecification" }),
);

export type ReplicaAutoScalingSpecification =
  typeof ReplicaAutoScalingSpecification.Type;

export const CreateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    tableName: TableName,
    schemaDefinition: SchemaDefinition,
    comment: Schema_optionalKey(Comment),
    capacitySpecification: Schema_optionalKey(CapacitySpecification),
    encryptionSpecification: Schema_optionalKey(EncryptionSpecification),
    pointInTimeRecovery: Schema_optionalKey(PointInTimeRecovery),
    ttl: Schema_optionalKey(TimeToLive),
    defaultTimeToLive: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(630720000).annotate({
          expected: "a value less than or equal to 630720000",
        }),
      ),
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(60)),
    ),
    clientSideTimestamps: Schema_optionalKey(ClientSideTimestamps),
    autoScalingSpecification: Schema_optionalKey(AutoScalingSpecification),
    replicaSpecifications: Schema_optionalKey(
      Schema_Array(ReplicaSpecification).check(Schema_isMinLength(1)),
    ),
    cdcSpecification: Schema_optionalKey(CdcSpecification),
    warmThroughputSpecification: Schema_optionalKey(
      WarmThroughputSpecification,
    ),
  }),
);

export type CreateTableRequest = typeof CreateTableRequest.Type;

export const RestoreTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceKeyspaceName: KeyspaceName,
    sourceTableName: TableName,
    targetKeyspaceName: KeyspaceName,
    targetTableName: TableName,
    restoreTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    capacitySpecificationOverride: Schema_optionalKey(CapacitySpecification),
    encryptionSpecificationOverride: Schema_optionalKey(
      EncryptionSpecification,
    ),
    pointInTimeRecoveryOverride: Schema_optionalKey(PointInTimeRecovery),
    tagsOverride: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(60)),
    ),
    autoScalingSpecification: Schema_optionalKey(AutoScalingSpecification),
    replicaSpecifications: Schema_optionalKey(
      Schema_Array(ReplicaSpecification).check(Schema_isMinLength(1)),
    ),
  }),
);

export type RestoreTableRequest = typeof RestoreTableRequest.Type;

export const UpdateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: KeyspaceName,
    tableName: TableName,
    addColumns: Schema_optionalKey(
      Schema_Array(ColumnDefinition).check(Schema_isMinLength(1)),
    ),
    capacitySpecification: Schema_optionalKey(CapacitySpecification),
    encryptionSpecification: Schema_optionalKey(EncryptionSpecification),
    pointInTimeRecovery: Schema_optionalKey(PointInTimeRecovery),
    ttl: Schema_optionalKey(TimeToLive),
    defaultTimeToLive: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(630720000).annotate({
          expected: "a value less than or equal to 630720000",
        }),
      ),
    ),
    clientSideTimestamps: Schema_optionalKey(ClientSideTimestamps),
    autoScalingSpecification: Schema_optionalKey(AutoScalingSpecification),
    replicaSpecifications: Schema_optionalKey(
      Schema_Array(ReplicaSpecification).check(Schema_isMinLength(1)),
    ),
    cdcSpecification: Schema_optionalKey(CdcSpecification),
    warmThroughputSpecification: Schema_optionalKey(
      WarmThroughputSpecification,
    ),
  }),
);

export type UpdateTableRequest = typeof UpdateTableRequest.Type;

export const GetTableAutoScalingSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      keyspaceName: KeyspaceName,
      tableName: TableName,
      resourceArn: ARN,
      autoScalingSpecification: Schema_optionalKey(AutoScalingSpecification),
      replicaSpecifications: Schema_optionalKey(
        Schema_Array(ReplicaAutoScalingSpecification).check(
          Schema_isMinLength(0),
        ),
      ),
    }),
  );

export type GetTableAutoScalingSettingsResponse =
  typeof GetTableAutoScalingSettingsResponse.Type;
