// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9\\-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

export const CacheClusterNotFoundFault = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type CacheClusterNotFoundFault = typeof CacheClusterNotFoundFault.Type;

export const CacheParameterGroupNotFoundFault = CacheClusterNotFoundFault;

export type CacheParameterGroupNotFoundFault =
  typeof CacheParameterGroupNotFoundFault.Type;

export const CacheSecurityGroupNotFoundFault = CacheClusterNotFoundFault;

export type CacheSecurityGroupNotFoundFault =
  typeof CacheSecurityGroupNotFoundFault.Type;

export const CacheSubnetGroupNotFoundFault = CacheClusterNotFoundFault;

export type CacheSubnetGroupNotFoundFault =
  typeof CacheSubnetGroupNotFoundFault.Type;

export const GlobalReplicationGroupNotFoundFault = CacheClusterNotFoundFault;

export type GlobalReplicationGroupNotFoundFault =
  typeof GlobalReplicationGroupNotFoundFault.Type;

export const InvalidARNFault = CacheClusterNotFoundFault;

export type InvalidARNFault = typeof InvalidARNFault.Type;

export const InvalidParameterValueException = CacheClusterNotFoundFault;

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const InvalidReplicationGroupStateFault = CacheClusterNotFoundFault;

export type InvalidReplicationGroupStateFault =
  typeof InvalidReplicationGroupStateFault.Type;

export const InvalidServerlessCacheSnapshotStateFault =
  CacheClusterNotFoundFault;

export type InvalidServerlessCacheSnapshotStateFault =
  typeof InvalidServerlessCacheSnapshotStateFault.Type;

export const InvalidServerlessCacheStateFault = CacheClusterNotFoundFault;

export type InvalidServerlessCacheStateFault =
  typeof InvalidServerlessCacheStateFault.Type;

export const ReplicationGroupNotFoundFault = CacheClusterNotFoundFault;

export type ReplicationGroupNotFoundFault =
  typeof ReplicationGroupNotFoundFault.Type;

export const ReservedCacheNodeNotFoundFault = CacheClusterNotFoundFault;

export type ReservedCacheNodeNotFoundFault =
  typeof ReservedCacheNodeNotFoundFault.Type;

export const ServerlessCacheNotFoundFault = CacheClusterNotFoundFault;

export type ServerlessCacheNotFoundFault =
  typeof ServerlessCacheNotFoundFault.Type;

export const ServerlessCacheSnapshotNotFoundFault = CacheClusterNotFoundFault;

export type ServerlessCacheSnapshotNotFoundFault =
  typeof ServerlessCacheSnapshotNotFoundFault.Type;

export const SnapshotNotFoundFault = CacheClusterNotFoundFault;

export type SnapshotNotFoundFault = typeof SnapshotNotFoundFault.Type;

export const TagQuotaPerResourceExceeded = CacheClusterNotFoundFault;

export type TagQuotaPerResourceExceeded =
  typeof TagQuotaPerResourceExceeded.Type;

export const UserGroupNotFoundFault = CacheClusterNotFoundFault;

export type UserGroupNotFoundFault = typeof UserGroupNotFoundFault.Type;

export const UserNotFoundFault = CacheClusterNotFoundFault;

export type UserNotFoundFault = typeof UserNotFoundFault.Type;

export const AuthorizeCacheSecurityGroupIngressMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CacheSecurityGroupName: Schema_String,
      EC2SecurityGroupName: Schema_String,
      EC2SecurityGroupOwnerId: Schema_String,
    }),
  );

export type AuthorizeCacheSecurityGroupIngressMessage =
  typeof AuthorizeCacheSecurityGroupIngressMessage.Type;

export const AuthorizationAlreadyExistsFault = CacheClusterNotFoundFault;

export type AuthorizationAlreadyExistsFault =
  typeof AuthorizationAlreadyExistsFault.Type;

export const InvalidCacheSecurityGroupStateFault = CacheClusterNotFoundFault;

export type InvalidCacheSecurityGroupStateFault =
  typeof InvalidCacheSecurityGroupStateFault.Type;

export const InvalidParameterCombinationException = CacheClusterNotFoundFault;

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationException.Type;

export const BatchApplyUpdateActionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationGroupIds: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
          "member",
          true,
        ),
      ),
      CacheClusterIds: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
          "member",
          true,
        ),
      ),
      ServiceUpdateName: Schema_String,
    }),
);

export type BatchApplyUpdateActionMessage =
  typeof BatchApplyUpdateActionMessage.Type;

export const ServiceUpdateNotFoundFault = CacheClusterNotFoundFault;

export type ServiceUpdateNotFoundFault = typeof ServiceUpdateNotFoundFault.Type;

export const BatchStopUpdateActionMessage = BatchApplyUpdateActionMessage;

export type BatchStopUpdateActionMessage =
  typeof BatchStopUpdateActionMessage.Type;

export const CompleteMigrationMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReplicationGroupId: Schema_optionalKey(Schema_String),
      ServerlessCacheName: Schema_optionalKey(Schema_String),
      Force: Schema_optionalKey(Schema_Boolean),
    }),
  ),
);

export type CompleteMigrationMessage = typeof CompleteMigrationMessage.Type;

export const InvalidCacheClusterStateFault = CacheClusterNotFoundFault;

export type InvalidCacheClusterStateFault =
  typeof InvalidCacheClusterStateFault.Type;

export const MigrationHealthFault = CacheClusterNotFoundFault;

export type MigrationHealthFault = typeof MigrationHealthFault.Type;

export const ReplicationGroupNotUnderMigrationFault = CacheClusterNotFoundFault;

export type ReplicationGroupNotUnderMigrationFault =
  typeof ReplicationGroupNotUnderMigrationFault.Type;

export const ServerlessCacheNotUnderMigrationFault = CacheClusterNotFoundFault;

export type ServerlessCacheNotUnderMigrationFault =
  typeof ServerlessCacheNotUnderMigrationFault.Type;

export const ServerlessCacheSnapshotAlreadyExistsFault =
  CacheClusterNotFoundFault;

export type ServerlessCacheSnapshotAlreadyExistsFault =
  typeof ServerlessCacheSnapshotAlreadyExistsFault.Type;

export const ServerlessCacheSnapshotQuotaExceededFault =
  CacheClusterNotFoundFault;

export type ServerlessCacheSnapshotQuotaExceededFault =
  typeof ServerlessCacheSnapshotQuotaExceededFault.Type;

export const ServiceLinkedRoleNotFoundFault = CacheClusterNotFoundFault;

export type ServiceLinkedRoleNotFoundFault =
  typeof ServiceLinkedRoleNotFoundFault.Type;

export const InvalidSnapshotStateFault = CacheClusterNotFoundFault;

export type InvalidSnapshotStateFault = typeof InvalidSnapshotStateFault.Type;

export const SnapshotAlreadyExistsFault = CacheClusterNotFoundFault;

export type SnapshotAlreadyExistsFault = typeof SnapshotAlreadyExistsFault.Type;

export const SnapshotQuotaExceededFault = CacheClusterNotFoundFault;

export type SnapshotQuotaExceededFault = typeof SnapshotQuotaExceededFault.Type;

export const CacheClusterAlreadyExistsFault = CacheClusterNotFoundFault;

export type CacheClusterAlreadyExistsFault =
  typeof CacheClusterAlreadyExistsFault.Type;

export const ClusterQuotaForCustomerExceededFault = CacheClusterNotFoundFault;

export type ClusterQuotaForCustomerExceededFault =
  typeof ClusterQuotaForCustomerExceededFault.Type;

export const InsufficientCacheClusterCapacityFault = CacheClusterNotFoundFault;

export type InsufficientCacheClusterCapacityFault =
  typeof InsufficientCacheClusterCapacityFault.Type;

export const InvalidVPCNetworkStateFault = CacheClusterNotFoundFault;

export type InvalidVPCNetworkStateFault =
  typeof InvalidVPCNetworkStateFault.Type;

export const NodeQuotaForClusterExceededFault = CacheClusterNotFoundFault;

export type NodeQuotaForClusterExceededFault =
  typeof NodeQuotaForClusterExceededFault.Type;

export const NodeQuotaForCustomerExceededFault = CacheClusterNotFoundFault;

export type NodeQuotaForCustomerExceededFault =
  typeof NodeQuotaForCustomerExceededFault.Type;

export const CacheParameterGroupAlreadyExistsFault = CacheClusterNotFoundFault;

export type CacheParameterGroupAlreadyExistsFault =
  typeof CacheParameterGroupAlreadyExistsFault.Type;

export const CacheParameterGroupQuotaExceededFault = CacheClusterNotFoundFault;

export type CacheParameterGroupQuotaExceededFault =
  typeof CacheParameterGroupQuotaExceededFault.Type;

export const InvalidCacheParameterGroupStateFault = CacheClusterNotFoundFault;

export type InvalidCacheParameterGroupStateFault =
  typeof InvalidCacheParameterGroupStateFault.Type;

export const CacheSecurityGroupAlreadyExistsFault = CacheClusterNotFoundFault;

export type CacheSecurityGroupAlreadyExistsFault =
  typeof CacheSecurityGroupAlreadyExistsFault.Type;

export const CacheSecurityGroupQuotaExceededFault = CacheClusterNotFoundFault;

export type CacheSecurityGroupQuotaExceededFault =
  typeof CacheSecurityGroupQuotaExceededFault.Type;

export const CacheSubnetGroupAlreadyExistsFault = CacheClusterNotFoundFault;

export type CacheSubnetGroupAlreadyExistsFault =
  typeof CacheSubnetGroupAlreadyExistsFault.Type;

export const CacheSubnetGroupQuotaExceededFault = CacheClusterNotFoundFault;

export type CacheSubnetGroupQuotaExceededFault =
  typeof CacheSubnetGroupQuotaExceededFault.Type;

export const CacheSubnetQuotaExceededFault = CacheClusterNotFoundFault;

export type CacheSubnetQuotaExceededFault =
  typeof CacheSubnetQuotaExceededFault.Type;

export const InvalidSubnet = CacheClusterNotFoundFault;

export type InvalidSubnet = typeof InvalidSubnet.Type;

export const SubnetNotAllowedFault = CacheClusterNotFoundFault;

export type SubnetNotAllowedFault = typeof SubnetNotAllowedFault.Type;

export const GlobalReplicationGroupAlreadyExistsFault =
  CacheClusterNotFoundFault;

export type GlobalReplicationGroupAlreadyExistsFault =
  typeof GlobalReplicationGroupAlreadyExistsFault.Type;

export const InvalidGlobalReplicationGroupStateFault =
  CacheClusterNotFoundFault;

export type InvalidGlobalReplicationGroupStateFault =
  typeof InvalidGlobalReplicationGroupStateFault.Type;

export const InvalidUserGroupStateFault = CacheClusterNotFoundFault;

export type InvalidUserGroupStateFault = typeof InvalidUserGroupStateFault.Type;

export const NodeGroupsPerReplicationGroupQuotaExceededFault =
  CacheClusterNotFoundFault;

export type NodeGroupsPerReplicationGroupQuotaExceededFault =
  typeof NodeGroupsPerReplicationGroupQuotaExceededFault.Type;

export const ReplicationGroupAlreadyExistsFault = CacheClusterNotFoundFault;

export type ReplicationGroupAlreadyExistsFault =
  typeof ReplicationGroupAlreadyExistsFault.Type;

export const InvalidCredentialsException = CacheClusterNotFoundFault;

export type InvalidCredentialsException =
  typeof InvalidCredentialsException.Type;

export const ServerlessCacheAlreadyExistsFault = CacheClusterNotFoundFault;

export type ServerlessCacheAlreadyExistsFault =
  typeof ServerlessCacheAlreadyExistsFault.Type;

export const ServerlessCacheQuotaForCustomerExceededFault =
  CacheClusterNotFoundFault;

export type ServerlessCacheQuotaForCustomerExceededFault =
  typeof ServerlessCacheQuotaForCustomerExceededFault.Type;

export const SnapshotFeatureNotSupportedFault = CacheClusterNotFoundFault;

export type SnapshotFeatureNotSupportedFault =
  typeof SnapshotFeatureNotSupportedFault.Type;

export const DuplicateUserNameFault = CacheClusterNotFoundFault;

export type DuplicateUserNameFault = typeof DuplicateUserNameFault.Type;

export const UserAlreadyExistsFault = CacheClusterNotFoundFault;

export type UserAlreadyExistsFault = typeof UserAlreadyExistsFault.Type;

export const UserQuotaExceededFault = CacheClusterNotFoundFault;

export type UserQuotaExceededFault = typeof UserQuotaExceededFault.Type;

export const DefaultUserRequired = CacheClusterNotFoundFault;

export type DefaultUserRequired = typeof DefaultUserRequired.Type;

export const UserGroupAlreadyExistsFault = CacheClusterNotFoundFault;

export type UserGroupAlreadyExistsFault =
  typeof UserGroupAlreadyExistsFault.Type;

export const UserGroupQuotaExceededFault = CacheClusterNotFoundFault;

export type UserGroupQuotaExceededFault =
  typeof UserGroupQuotaExceededFault.Type;

export const DecreaseNodeGroupsInGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalReplicationGroupId: Schema_String,
      NodeGroupCount: Schema_Number.check(Schema_isFinite()),
      GlobalNodeGroupsToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "GlobalNodeGroupId", true),
      ),
      GlobalNodeGroupsToRetain: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "GlobalNodeGroupId", true),
      ),
      ApplyImmediately: Schema_Boolean,
    }),
  );

export type DecreaseNodeGroupsInGlobalReplicationGroupMessage =
  typeof DecreaseNodeGroupsInGlobalReplicationGroupMessage.Type;

export const NoOperationFault = CacheClusterNotFoundFault;

export type NoOperationFault = typeof NoOperationFault.Type;

export const DeleteCacheClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CacheClusterId: Schema_String,
    FinalSnapshotIdentifier: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteCacheClusterMessage = typeof DeleteCacheClusterMessage.Type;

export const DeleteCacheParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CacheParameterGroupName: Schema_String,
    }),
  );

export type DeleteCacheParameterGroupMessage =
  typeof DeleteCacheParameterGroupMessage.Type;

export const DeleteCacheSecurityGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CacheSecurityGroupName: Schema_String,
    }),
);

export type DeleteCacheSecurityGroupMessage =
  typeof DeleteCacheSecurityGroupMessage.Type;

export const DeleteCacheSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CacheSubnetGroupName: Schema_String,
    }),
);

export type DeleteCacheSubnetGroupMessage =
  typeof DeleteCacheSubnetGroupMessage.Type;

export const CacheSubnetGroupInUse = CacheClusterNotFoundFault;

export type CacheSubnetGroupInUse = typeof CacheSubnetGroupInUse.Type;

export const DeleteGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalReplicationGroupId: Schema_String,
      RetainPrimaryReplicationGroup: Schema_Boolean,
    }),
  );

export type DeleteGlobalReplicationGroupMessage =
  typeof DeleteGlobalReplicationGroupMessage.Type;

export const DeleteReplicationGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationGroupId: Schema_String,
      RetainPrimaryCluster: Schema_optionalKey(Schema_Boolean),
      FinalSnapshotIdentifier: Schema_optionalKey(Schema_String),
    }),
);

export type DeleteReplicationGroupMessage =
  typeof DeleteReplicationGroupMessage.Type;

export const DeleteServerlessCacheRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerlessCacheName: Schema_String,
      FinalSnapshotName: Schema_optionalKey(Schema_String),
    }),
);

export type DeleteServerlessCacheRequest =
  typeof DeleteServerlessCacheRequest.Type;

export const DeleteServerlessCacheSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServerlessCacheSnapshotName: Schema_String,
    }),
  );

export type DeleteServerlessCacheSnapshotRequest =
  typeof DeleteServerlessCacheSnapshotRequest.Type;

export const DeleteSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotName: Schema_String,
  }),
);

export type DeleteSnapshotMessage = typeof DeleteSnapshotMessage.Type;

export const DefaultUserAssociatedToUserGroupFault = CacheClusterNotFoundFault;

export type DefaultUserAssociatedToUserGroupFault =
  typeof DefaultUserAssociatedToUserGroupFault.Type;

export const InvalidUserStateFault = CacheClusterNotFoundFault;

export type InvalidUserStateFault = typeof InvalidUserStateFault.Type;

export const DeleteUserGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserGroupId: Schema_String,
  }),
);

export type DeleteUserGroupMessage = typeof DeleteUserGroupMessage.Type;

export const DescribeCacheClustersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        CacheClusterId: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
        ShowCacheNodeInfo: Schema_optionalKey(Schema_Boolean),
        ShowCacheClustersNotInReplicationGroups:
          Schema_optionalKey(Schema_Boolean),
      }),
    ),
);

export type DescribeCacheClustersMessage =
  typeof DescribeCacheClustersMessage.Type;

export const DescribeCacheEngineVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Engine: Schema_optionalKey(Schema_String),
        EngineVersion: Schema_optionalKey(Schema_String),
        CacheParameterGroupFamily: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
        DefaultOnly: Schema_optionalKey(Schema_Boolean),
      }),
    ),
  );

export type DescribeCacheEngineVersionsMessage =
  typeof DescribeCacheEngineVersionsMessage.Type;

export const DescribeCacheParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        CacheParameterGroupName: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeCacheParameterGroupsMessage =
  typeof DescribeCacheParameterGroupsMessage.Type;

export const DescribeCacheParametersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CacheParameterGroupName: Schema_String,
      Source: Schema_optionalKey(Schema_String),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeCacheParametersMessage =
  typeof DescribeCacheParametersMessage.Type;

export const DescribeCacheSecurityGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        CacheSecurityGroupName: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeCacheSecurityGroupsMessage =
  typeof DescribeCacheSecurityGroupsMessage.Type;

export const DescribeCacheSubnetGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        CacheSubnetGroupName: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeCacheSubnetGroupsMessage =
  typeof DescribeCacheSubnetGroupsMessage.Type;

export const DescribeEngineDefaultParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CacheParameterGroupFamily: Schema_String,
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeEngineDefaultParametersMessage =
  typeof DescribeEngineDefaultParametersMessage.Type;

export const DescribeGlobalReplicationGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        GlobalReplicationGroupId: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
        ShowMemberInfo: Schema_optionalKey(Schema_Boolean),
      }),
    ),
  );

export type DescribeGlobalReplicationGroupsMessage =
  typeof DescribeGlobalReplicationGroupsMessage.Type;

export const DescribeReplicationGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ReplicationGroupId: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeReplicationGroupsMessage =
  typeof DescribeReplicationGroupsMessage.Type;

export const DescribeReservedCacheNodesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ReservedCacheNodeId: Schema_optionalKey(Schema_String),
        ReservedCacheNodesOfferingId: Schema_optionalKey(Schema_String),
        CacheNodeType: Schema_optionalKey(Schema_String),
        Duration: Schema_optionalKey(Schema_String),
        ProductDescription: Schema_optionalKey(Schema_String),
        OfferingType: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeReservedCacheNodesMessage =
  typeof DescribeReservedCacheNodesMessage.Type;

export const DescribeReservedCacheNodesOfferingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ReservedCacheNodesOfferingId: Schema_optionalKey(Schema_String),
        CacheNodeType: Schema_optionalKey(Schema_String),
        Duration: Schema_optionalKey(Schema_String),
        ProductDescription: Schema_optionalKey(Schema_String),
        OfferingType: Schema_optionalKey(Schema_String),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeReservedCacheNodesOfferingsMessage =
  typeof DescribeReservedCacheNodesOfferingsMessage.Type;

export const ReservedCacheNodesOfferingNotFoundFault =
  CacheClusterNotFoundFault;

export type ReservedCacheNodesOfferingNotFoundFault =
  typeof ReservedCacheNodesOfferingNotFoundFault.Type;

export const DescribeServerlessCacheSnapshotsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ServerlessCacheName: Schema_optionalKey(Schema_String),
        ServerlessCacheSnapshotName: Schema_optionalKey(Schema_String),
        SnapshotType: Schema_optionalKey(Schema_String),
        NextToken: Schema_optionalKey(Schema_String),
        MaxResults: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
  );

export type DescribeServerlessCacheSnapshotsRequest =
  typeof DescribeServerlessCacheSnapshotsRequest.Type;

export const DescribeServerlessCachesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ServerlessCacheName: Schema_optionalKey(Schema_String),
        MaxResults: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeServerlessCachesRequest =
  typeof DescribeServerlessCachesRequest.Type;

export const DescribeSnapshotsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReplicationGroupId: Schema_optionalKey(Schema_String),
      CacheClusterId: Schema_optionalKey(Schema_String),
      SnapshotName: Schema_optionalKey(Schema_String),
      SnapshotSource: Schema_optionalKey(Schema_String),
      Marker: Schema_optionalKey(Schema_String),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      ShowNodeGroupConfig: Schema_optionalKey(Schema_Boolean),
    }),
  ),
);

export type DescribeSnapshotsMessage = typeof DescribeSnapshotsMessage.Type;

export const DescribeUserGroupsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UserGroupId: Schema_optionalKey(Schema_String),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeUserGroupsMessage = typeof DescribeUserGroupsMessage.Type;

export const DisassociateGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalReplicationGroupId: Schema_String,
      ReplicationGroupId: Schema_String,
      ReplicationGroupRegion: Schema_String,
    }),
  );

export type DisassociateGlobalReplicationGroupMessage =
  typeof DisassociateGlobalReplicationGroupMessage.Type;

export const ExportServerlessCacheSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServerlessCacheSnapshotName: Schema_String,
      S3BucketName: Schema_String,
    }),
  );

export type ExportServerlessCacheSnapshotRequest =
  typeof ExportServerlessCacheSnapshotRequest.Type;

export const FailoverGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalReplicationGroupId: Schema_String,
      PrimaryRegion: Schema_String,
      PrimaryReplicationGroupId: Schema_String,
    }),
  );

export type FailoverGlobalReplicationGroupMessage =
  typeof FailoverGlobalReplicationGroupMessage.Type;

export const InvalidKMSKeyFault = CacheClusterNotFoundFault;

export type InvalidKMSKeyFault = typeof InvalidKMSKeyFault.Type;

export const ListAllowedNodeTypeModificationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        CacheClusterId: Schema_optionalKey(Schema_String),
        ReplicationGroupId: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type ListAllowedNodeTypeModificationsMessage =
  typeof ListAllowedNodeTypeModificationsMessage.Type;

export const AllowedNodeTypeModificationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ScaleUpModifications: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        ScaleDownModifications: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }),
    ),
  );

export type AllowedNodeTypeModificationsMessage =
  typeof AllowedNodeTypeModificationsMessage.Type;

export const ListTagsForResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: Schema_String,
  }),
);

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessage.Type;

export const CacheParameterGroupNameMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        CacheParameterGroupName: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type CacheParameterGroupNameMessage =
  typeof CacheParameterGroupNameMessage.Type;

export const ModifyCacheSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CacheSubnetGroupName: Schema_String,
      CacheSubnetGroupDescription: Schema_optionalKey(Schema_String),
      SubnetIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SubnetIdentifier", true),
      ),
    }),
);

export type ModifyCacheSubnetGroupMessage =
  typeof ModifyCacheSubnetGroupMessage.Type;

export const SubnetInUse = CacheClusterNotFoundFault;

export type SubnetInUse = typeof SubnetInUse.Type;

export const ModifyGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalReplicationGroupId: Schema_String,
      ApplyImmediately: Schema_Boolean,
      CacheNodeType: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      CacheParameterGroupName: Schema_optionalKey(Schema_String),
      GlobalReplicationGroupDescription: Schema_optionalKey(Schema_String),
      AutomaticFailoverEnabled: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type ModifyGlobalReplicationGroupMessage =
  typeof ModifyGlobalReplicationGroupMessage.Type;

export const ServerlessCacheAlreadyUnderMigrationFault =
  CacheClusterNotFoundFault;

export type ServerlessCacheAlreadyUnderMigrationFault =
  typeof ServerlessCacheAlreadyUnderMigrationFault.Type;

export const ReservedCacheNodeAlreadyExistsFault = CacheClusterNotFoundFault;

export type ReservedCacheNodeAlreadyExistsFault =
  typeof ReservedCacheNodeAlreadyExistsFault.Type;

export const ReservedCacheNodeQuotaExceededFault = CacheClusterNotFoundFault;

export type ReservedCacheNodeQuotaExceededFault =
  typeof ReservedCacheNodeQuotaExceededFault.Type;

export const RebalanceSlotsInGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalReplicationGroupId: Schema_String,
      ApplyImmediately: Schema_Boolean,
    }),
  );

export type RebalanceSlotsInGlobalReplicationGroupMessage =
  typeof RebalanceSlotsInGlobalReplicationGroupMessage.Type;

export const RebootCacheClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CacheClusterId: Schema_String,
    CacheNodeIdsToReboot: awsXmlList(
      Schema_Array(Schema_String),
      "CacheNodeId",
      true,
    ),
  }),
);

export type RebootCacheClusterMessage = typeof RebootCacheClusterMessage.Type;

export const RemoveTagsFromResourceMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceName: Schema_String,
      TagKeys: awsXmlList(Schema_Array(Schema_String), "member", true),
    }),
);

export type RemoveTagsFromResourceMessage =
  typeof RemoveTagsFromResourceMessage.Type;

export const TagNotFoundFault = CacheClusterNotFoundFault;

export type TagNotFoundFault = typeof TagNotFoundFault.Type;

export const RevokeCacheSecurityGroupIngressMessage =
  AuthorizeCacheSecurityGroupIngressMessage;

export type RevokeCacheSecurityGroupIngressMessage =
  typeof RevokeCacheSecurityGroupIngressMessage.Type;

export const AuthorizationNotFoundFault = CacheClusterNotFoundFault;

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFault.Type;

export const ReplicationGroupAlreadyUnderMigrationFault =
  CacheClusterNotFoundFault;

export type ReplicationGroupAlreadyUnderMigrationFault =
  typeof ReplicationGroupAlreadyUnderMigrationFault.Type;

export const StopMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerlessCacheName: Schema_String,
  }),
);

export type StopMigrationRequest = typeof StopMigrationRequest.Type;

export const APICallRateForCustomerExceededFault = CacheClusterNotFoundFault;

export type APICallRateForCustomerExceededFault =
  typeof APICallRateForCustomerExceededFault.Type;

export const NodeGroupNotFoundFault = CacheClusterNotFoundFault;

export type NodeGroupNotFoundFault = typeof NodeGroupNotFoundFault.Type;

export const TestFailoverNotAvailableFault = CacheClusterNotFoundFault;

export type TestFailoverNotAvailableFault =
  typeof TestFailoverNotAvailableFault.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(Schema_String),
      Value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const UnprocessedUpdateAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReplicationGroupId: Schema_optionalKey(Schema_String),
      CacheClusterId: Schema_optionalKey(Schema_String),
      ServiceUpdateName: Schema_optionalKey(Schema_String),
      ErrorType: Schema_optionalKey(Schema_String),
      ErrorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "UnprocessedUpdateAction" }),
  ),
);

export type UnprocessedUpdateAction = typeof UnprocessedUpdateAction.Type;

export const AZMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("single-az"),
    Schema_Literal("cross-az"),
  ]).annotate({ identifier: "AZMode" }),
);

export type AZMode = typeof AZMode.Type;

export const OutpostMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("single-outpost"),
    Schema_Literal("cross-outpost"),
  ]).annotate({ identifier: "OutpostMode" }),
);

export type OutpostMode = typeof OutpostMode.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ipv4"),
    Schema_Literal("ipv6"),
    Schema_Literal("dual_stack"),
  ]).annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const IpDiscovery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ipv4"), Schema_Literal("ipv6")]).annotate({
    identifier: "IpDiscovery",
  }),
);

export type IpDiscovery = typeof IpDiscovery.Type;

export const CacheParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheParameterGroupName: Schema_optionalKey(Schema_String),
      CacheParameterGroupFamily: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      IsGlobal: Schema_optionalKey(Schema_Boolean),
      ARN: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CacheParameterGroup" }),
  ),
);

export type CacheParameterGroup = typeof CacheParameterGroup.Type;

export const UserGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    schemaPattern.annotate({ identifier: "UserGroupId" }),
  ),
);

export type UserGroupId = typeof UserGroupId.Type;

export const TransitEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("preferred"),
    Schema_Literal("required"),
  ]).annotate({ identifier: "TransitEncryptionMode" }),
);

export type TransitEncryptionMode = typeof TransitEncryptionMode.Type;

export const ClusterMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
    Schema_Literal("compatible"),
  ]).annotate({ identifier: "ClusterMode" }),
);

export type ClusterMode = typeof ClusterMode.Type;

export const Durability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("default"),
    Schema_Literal("async"),
    Schema_Literal("sync"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "Durability" }),
);

export type Durability = typeof Durability.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("vpc"), Schema_Literal("public")]).annotate({
    identifier: "ConnectionType",
  }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const UserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    schemaPattern.annotate({ identifier: "UserId" }),
  ),
);

export type UserId = typeof UserId.Type;

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof UserName.Type;

export const EngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "EngineType" })),
);

export type EngineType = typeof EngineType.Type;

export const AccessString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "AccessString" })),
);

export type AccessString = typeof AccessString.Type;

export const CacheEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      CacheParameterGroupFamily: Schema_optionalKey(Schema_String),
      CacheEngineDescription: Schema_optionalKey(Schema_String),
      CacheEngineVersionDescription: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CacheEngineVersion" }),
  ),
);

export type CacheEngineVersion = typeof CacheEngineVersion.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("cache-cluster"),
    Schema_Literal("cache-parameter-group"),
    Schema_Literal("cache-security-group"),
    Schema_Literal("cache-subnet-group"),
    Schema_Literal("replication-group"),
    Schema_Literal("serverless-cache"),
    Schema_Literal("serverless-cache-snapshot"),
    Schema_Literal("user"),
    Schema_Literal("user-group"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const ServiceUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("available"),
    Schema_Literal("cancelled"),
    Schema_Literal("expired"),
  ]).annotate({ identifier: "ServiceUpdateStatus" }),
);

export type ServiceUpdateStatus = typeof ServiceUpdateStatus.Type;

export const TimeRangeFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "TimeRangeFilter" }),
  ),
);

export type TimeRangeFilter = typeof TimeRangeFilter.Type;

export const UpdateActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("not-applied"),
    Schema_Literal("waiting-to-start"),
    Schema_Literal("in-progress"),
    Schema_Literal("stopping"),
    Schema_Literal("stopped"),
    Schema_Literal("complete"),
    Schema_Literal("scheduling"),
    Schema_Literal("scheduled"),
    Schema_Literal("not-applicable"),
  ]).annotate({ identifier: "UpdateActionStatus" }),
);

export type UpdateActionStatus = typeof UpdateActionStatus.Type;

export const AuthTokenUpdateStrategyType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("SET"),
      Schema_Literal("ROTATE"),
      Schema_Literal("DELETE"),
    ]).annotate({ identifier: "AuthTokenUpdateStrategyType" }),
);

export type AuthTokenUpdateStrategyType =
  typeof AuthTokenUpdateStrategyType.Type;

export const ScaleConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ScalePercentage: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ScaleIntervalMinutes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ScaleConfig" }),
  ),
);

export type ScaleConfig = typeof ScaleConfig.Type;

export const ParameterNameValue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ParameterName: Schema_optionalKey(Schema_String),
      ParameterValue: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ParameterNameValue" }),
  ),
);

export type ParameterNameValue = typeof ParameterNameValue.Type;

export const AllowedNodeGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4),
    schemaPattern_4.annotate({ identifier: "AllowedNodeGroupId" }),
  ),
);

export type AllowedNodeGroupId = typeof AllowedNodeGroupId.Type;

export const CustomerNodeEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Address: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "CustomerNodeEndpoint" }),
  ),
);

export type CustomerNodeEndpoint = typeof CustomerNodeEndpoint.Type;

export const EC2SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Status: Schema_optionalKey(Schema_String),
      EC2SecurityGroupName: Schema_optionalKey(Schema_String),
      EC2SecurityGroupOwnerId: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "EC2SecurityGroup" }),
  ),
);

export type EC2SecurityGroup = typeof EC2SecurityGroup.Type;

export const GlobalReplicationGroupInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      GlobalReplicationGroupId: Schema_optionalKey(Schema_String),
      GlobalReplicationGroupMemberRole: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "GlobalReplicationGroupInfo" }),
  ),
);

export type GlobalReplicationGroupInfo = typeof GlobalReplicationGroupInfo.Type;

export const AutomaticFailoverStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
    Schema_Literal("enabling"),
    Schema_Literal("disabling"),
  ]).annotate({ identifier: "AutomaticFailoverStatus" }),
);

export type AutomaticFailoverStatus = typeof AutomaticFailoverStatus.Type;

export const MultiAZStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "MultiAZStatus" }),
);

export type MultiAZStatus = typeof MultiAZStatus.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Address: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const StorageEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("none"),
    Schema_Literal("sse-elasticache"),
    Schema_Literal("sse-kms"),
  ]).annotate({ identifier: "StorageEncryptionType" }),
);

export type StorageEncryptionType = typeof StorageEncryptionType.Type;

export const DataTieringStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "DataTieringStatus" }),
);

export type DataTieringStatus = typeof DataTieringStatus.Type;

export const EffectiveDurability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("async"),
    Schema_Literal("sync"),
    Schema_Literal("disabled"),
  ]).annotate({ identifier: "EffectiveDurability" }),
);

export type EffectiveDurability = typeof EffectiveDurability.Type;

export const ServerlessCacheConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ServerlessCacheName: Schema_optionalKey(Schema_String),
        Engine: Schema_optionalKey(Schema_String),
        MajorEngineVersion: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "ServerlessCacheConfiguration" }),
    ),
);

export type ServerlessCacheConfiguration =
  typeof ServerlessCacheConfiguration.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("slow-log"),
    Schema_Literal("engine-log"),
  ]).annotate({ identifier: "LogType" }),
);

export type LogType = typeof LogType.Type;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("cloudwatch-logs"),
    Schema_Literal("kinesis-firehose"),
  ]).annotate({ identifier: "DestinationType" }),
);

export type DestinationType = typeof DestinationType.Type;

export const LogFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("text"), Schema_Literal("json")]).annotate({
    identifier: "LogFormat",
  }),
);

export type LogFormat = typeof LogFormat.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TopicArn: Schema_optionalKey(Schema_String),
      TopicStatus: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "NotificationConfiguration" }),
  ),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const CacheSecurityGroupMembership = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        CacheSecurityGroupName: Schema_optionalKey(Schema_String),
        Status: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "CacheSecurityGroupMembership" }),
    ),
);

export type CacheSecurityGroupMembership =
  typeof CacheSecurityGroupMembership.Type;

export const CacheParameterGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheParameterGroupName: Schema_optionalKey(Schema_String),
      ParameterApplyStatus: Schema_optionalKey(Schema_String),
      CacheNodeIdsToReboot: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "CacheNodeId", true),
      ),
    }).annotate({ identifier: "CacheParameterGroupStatus" }),
  ),
);

export type CacheParameterGroupStatus = typeof CacheParameterGroupStatus.Type;

export const SecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SecurityGroupId: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "SecurityGroupMembership" }),
  ),
);

export type SecurityGroupMembership = typeof SecurityGroupMembership.Type;

export const GlobalNodeGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      GlobalNodeGroupId: Schema_optionalKey(Schema_String),
      Slots: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "GlobalNodeGroup" }),
  ),
);

export type GlobalNodeGroup = typeof GlobalNodeGroup.Type;

export const ECPUPerSecond = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Maximum: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Minimum: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ECPUPerSecond" }),
  ),
);

export type ECPUPerSecond = typeof ECPUPerSecond.Type;

export const InputAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("password"),
    Schema_Literal("no-password-required"),
    Schema_Literal("iam"),
  ]).annotate({ identifier: "InputAuthenticationType" }),
);

export type InputAuthenticationType = typeof InputAuthenticationType.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("password"),
    Schema_Literal("no-password"),
    Schema_Literal("iam"),
  ]).annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const ChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("immediate"),
    Schema_Literal("requires-reboot"),
  ]).annotate({ identifier: "ChangeType" }),
);

export type ChangeType = typeof ChangeType.Type;

export const CacheNodeTypeSpecificValue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheNodeType: Schema_optionalKey(Schema_String),
      Value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CacheNodeTypeSpecificValue" }),
  ),
);

export type CacheNodeTypeSpecificValue = typeof CacheNodeTypeSpecificValue.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      RecurringChargeAmount: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RecurringChargeFrequency: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RecurringCharge" }),
  ),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const ServiceUpdateSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("critical"),
    Schema_Literal("important"),
    Schema_Literal("medium"),
    Schema_Literal("low"),
  ]).annotate({ identifier: "ServiceUpdateSeverity" }),
);

export type ServiceUpdateSeverity = typeof ServiceUpdateSeverity.Type;

export const ServiceUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("security-update").annotate({
    identifier: "ServiceUpdateType",
  }),
);

export type ServiceUpdateType = typeof ServiceUpdateType.Type;

export const SlaMet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("yes"),
    Schema_Literal("no"),
    Schema_Literal("n/a"),
  ]).annotate({ identifier: "SlaMet" }),
);

export type SlaMet = typeof SlaMet.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "FilterName" })),
);

export type FilterName = typeof FilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "FilterValue" })),
);

export type FilterValue = typeof FilterValue.Type;

export const SecretManagerAuthConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SecretArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "SecretManagerAuthConfig" }),
  ),
);

export type SecretManagerAuthConfig = typeof SecretManagerAuthConfig.Type;

export const TlsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("none"), Schema_Literal("verify-ca")]).annotate({
    identifier: "TlsMode",
  }),
);

export type TlsMode = typeof TlsMode.Type;

export const PendingAutomaticFailoverStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("enabled"),
      Schema_Literal("disabled"),
    ]).annotate({ identifier: "PendingAutomaticFailoverStatus" }),
);

export type PendingAutomaticFailoverStatus =
  typeof PendingAutomaticFailoverStatus.Type;

export const AuthTokenUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SETTING"),
    Schema_Literal("ROTATING"),
  ]).annotate({ identifier: "AuthTokenUpdateStatus" }),
);

export type AuthTokenUpdateStatus = typeof AuthTokenUpdateStatus.Type;

export const LogDeliveryConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("active"),
      Schema_Literal("enabling"),
      Schema_Literal("modifying"),
      Schema_Literal("disabling"),
      Schema_Literal("error"),
    ]).annotate({ identifier: "LogDeliveryConfigurationStatus" }),
);

export type LogDeliveryConfigurationStatus =
  typeof LogDeliveryConfigurationStatus.Type;

export const CloudWatchLogsDestinationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        LogGroup: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "CloudWatchLogsDestinationDetails" }),
    ),
  );

export type CloudWatchLogsDestinationDetails =
  typeof CloudWatchLogsDestinationDetails.Type;

export const KinesisFirehoseDestinationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DeliveryStream: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "KinesisFirehoseDestinationDetails" }),
    ),
  );

export type KinesisFirehoseDestinationDetails =
  typeof KinesisFirehoseDestinationDetails.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const SubnetOutpost = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SubnetOutpostArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "SubnetOutpost" }),
  ),
);

export type SubnetOutpost = typeof SubnetOutpost.Type;

export const DataStorageUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("GB").annotate({ identifier: "DataStorageUnit" }),
);

export type DataStorageUnit = typeof DataStorageUnit.Type;

export const NodeUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("not-applied"),
    Schema_Literal("waiting-to-start"),
    Schema_Literal("in-progress"),
    Schema_Literal("stopping"),
    Schema_Literal("stopped"),
    Schema_Literal("complete"),
  ]).annotate({ identifier: "NodeUpdateStatus" }),
);

export type NodeUpdateStatus = typeof NodeUpdateStatus.Type;

export const NodeUpdateInitiatedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("system"), Schema_Literal("customer")]).annotate(
    { identifier: "NodeUpdateInitiatedBy" },
  ),
);

export type NodeUpdateInitiatedBy = typeof NodeUpdateInitiatedBy.Type;

export const SlotMigration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ProgressPercentage: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "SlotMigration" }),
  ),
);

export type SlotMigration = typeof SlotMigration.Type;

export const AddTagsToResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: Schema_String,
    Tags: awsXmlList(Schema_Array(Tag), "Tag", true),
  }),
);

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessage.Type;

export const TagListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TagList: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type TagListMessage = typeof TagListMessage.Type;

export const CopyServerlessCacheSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceServerlessCacheSnapshotName: Schema_String,
      TargetServerlessCacheSnapshotName: Schema_String,
      KmsKeyId: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CopyServerlessCacheSnapshotRequest =
  typeof CopyServerlessCacheSnapshotRequest.Type;

export const CopySnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceSnapshotName: Schema_String,
    TargetSnapshotName: Schema_String,
    TargetBucket: Schema_optionalKey(Schema_String),
    KmsKeyId: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CopySnapshotMessage = typeof CopySnapshotMessage.Type;

export const CreateCacheParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CacheParameterGroupName: Schema_String,
      CacheParameterGroupFamily: Schema_String,
      Description: Schema_String,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateCacheParameterGroupMessage =
  typeof CreateCacheParameterGroupMessage.Type;

export const CreateCacheSecurityGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CacheSecurityGroupName: Schema_String,
      Description: Schema_String,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateCacheSecurityGroupMessage =
  typeof CreateCacheSecurityGroupMessage.Type;

export const CreateCacheSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CacheSubnetGroupName: Schema_String,
      CacheSubnetGroupDescription: Schema_String,
      SubnetIds: awsXmlList(
        Schema_Array(Schema_String),
        "SubnetIdentifier",
        true,
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateCacheSubnetGroupMessage =
  typeof CreateCacheSubnetGroupMessage.Type;

export const CreateGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalReplicationGroupIdSuffix: Schema_String,
      GlobalReplicationGroupDescription: Schema_optionalKey(Schema_String),
      PrimaryReplicationGroupId: Schema_String,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateGlobalReplicationGroupMessage =
  typeof CreateGlobalReplicationGroupMessage.Type;

export const CreateServerlessCacheSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServerlessCacheSnapshotName: Schema_String,
      ServerlessCacheName: Schema_String,
      KmsKeyId: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateServerlessCacheSnapshotRequest =
  typeof CreateServerlessCacheSnapshotRequest.Type;

export const CreateSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationGroupId: Schema_optionalKey(Schema_String),
    CacheClusterId: Schema_optionalKey(Schema_String),
    SnapshotName: Schema_String,
    KmsKeyId: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateSnapshotMessage = typeof CreateSnapshotMessage.Type;

export const PurchaseReservedCacheNodesOfferingMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedCacheNodesOfferingId: Schema_String,
      ReservedCacheNodeId: Schema_optionalKey(Schema_String),
      CacheNodeCount: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type PurchaseReservedCacheNodesOfferingMessage =
  typeof PurchaseReservedCacheNodesOfferingMessage.Type;

export const CreateCacheParameterGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        CacheParameterGroup: Schema_optionalKey(CacheParameterGroup),
      }),
    ),
);

export type CreateCacheParameterGroupResult =
  typeof CreateCacheParameterGroupResult.Type;

export const CacheParameterGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(Schema_String),
        CacheParameterGroups: Schema_optionalKey(
          awsXmlList(
            Schema_Array(CacheParameterGroup),
            "CacheParameterGroup",
            true,
          ),
        ),
      }),
    ),
);

export type CacheParameterGroupsMessage =
  typeof CacheParameterGroupsMessage.Type;

export const UserGroupsUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UserGroupIdsToAdd: Schema_optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      UserGroupIdsToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
    }).annotate({ identifier: "UserGroupsUpdateStatus" }),
  ),
);

export type UserGroupsUpdateStatus = typeof UserGroupsUpdateStatus.Type;

export const DeleteUserMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: UserId,
  }),
);

export type DeleteUserMessage = typeof DeleteUserMessage.Type;

export const UserGroupPendingChanges = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UserIdsToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(UserId), "member", true),
      ),
      UserIdsToAdd: Schema_optionalKey(
        awsXmlList(Schema_Array(UserId), "member", true),
      ),
    }).annotate({ identifier: "UserGroupPendingChanges" }),
  ),
);

export type UserGroupPendingChanges = typeof UserGroupPendingChanges.Type;

export const CreateUserGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserGroupId: Schema_String,
    Engine: EngineType,
    UserIds: Schema_optionalKey(
      awsXmlList(
        Schema_Array(UserId).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateUserGroupMessage = typeof CreateUserGroupMessage.Type;

export const ModifyUserGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserGroupId: Schema_String,
    UserIdsToAdd: Schema_optionalKey(
      awsXmlList(
        Schema_Array(UserId).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
    UserIdsToRemove: Schema_optionalKey(
      awsXmlList(
        Schema_Array(UserId).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
    Engine: Schema_optionalKey(EngineType),
  }),
);

export type ModifyUserGroupMessage = typeof ModifyUserGroupMessage.Type;

export const CacheEngineVersionMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      CacheEngineVersions: Schema_optionalKey(
        awsXmlList(
          Schema_Array(CacheEngineVersion),
          "CacheEngineVersion",
          true,
        ),
      ),
    }),
  ),
);

export type CacheEngineVersionMessage = typeof CacheEngineVersionMessage.Type;

export const DescribeEventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SourceIdentifier: Schema_optionalKey(Schema_String),
      SourceType: Schema_optionalKey(SourceType),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Duration: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SourceIdentifier: Schema_optionalKey(Schema_String),
      SourceType: Schema_optionalKey(SourceType),
      Message: Schema_optionalKey(Schema_String),
      Date: Schema_optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "Event" }),
  ),
);

export type Event = typeof Event.Type;

export const DescribeServiceUpdatesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ServiceUpdateName: Schema_optionalKey(Schema_String),
        ServiceUpdateStatus: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ServiceUpdateStatus).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(3),
            ),
            "member",
            true,
          ),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeServiceUpdatesMessage =
  typeof DescribeServiceUpdatesMessage.Type;

export const DescribeUpdateActionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ServiceUpdateName: Schema_optionalKey(Schema_String),
        ReplicationGroupIds: Schema_optionalKey(
          awsXmlList(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
            "member",
            true,
          ),
        ),
        CacheClusterIds: Schema_optionalKey(
          awsXmlList(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
            "member",
            true,
          ),
        ),
        Engine: Schema_optionalKey(Schema_String),
        ServiceUpdateStatus: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ServiceUpdateStatus).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(3),
            ),
            "member",
            true,
          ),
        ),
        ServiceUpdateTimeRange: Schema_optionalKey(TimeRangeFilter),
        UpdateActionStatus: Schema_optionalKey(
          awsXmlList(
            Schema_Array(UpdateActionStatus).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(9),
            ),
            "member",
            true,
          ),
        ),
        ShowNodeLevelUpdateStatus: Schema_optionalKey(Schema_Boolean),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeUpdateActionsMessage =
  typeof DescribeUpdateActionsMessage.Type;

export const ProcessedUpdateAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReplicationGroupId: Schema_optionalKey(Schema_String),
      CacheClusterId: Schema_optionalKey(Schema_String),
      ServiceUpdateName: Schema_optionalKey(Schema_String),
      UpdateActionStatus: Schema_optionalKey(UpdateActionStatus),
    }).annotate({ identifier: "ProcessedUpdateAction" }),
  ),
);

export type ProcessedUpdateAction = typeof ProcessedUpdateAction.Type;

export const ModifyCacheParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CacheParameterGroupName: Schema_String,
      ParameterNameValues: awsXmlList(
        Schema_Array(ParameterNameValue),
        "ParameterNameValue",
        true,
      ),
    }),
  );

export type ModifyCacheParameterGroupMessage =
  typeof ModifyCacheParameterGroupMessage.Type;

export const ResetCacheParameterGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CacheParameterGroupName: Schema_String,
      ResetAllParameters: Schema_optionalKey(Schema_Boolean),
      ParameterNameValues: Schema_optionalKey(
        awsXmlList(
          Schema_Array(ParameterNameValue),
          "ParameterNameValue",
          true,
        ),
      ),
    }),
);

export type ResetCacheParameterGroupMessage =
  typeof ResetCacheParameterGroupMessage.Type;

export const TestFailoverMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationGroupId: Schema_String,
    NodeGroupId: AllowedNodeGroupId,
  }),
);

export type TestFailoverMessage = typeof TestFailoverMessage.Type;

export const NodeGroupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NodeGroupId: Schema_optionalKey(AllowedNodeGroupId),
      Slots: Schema_optionalKey(Schema_String),
      ReplicaCount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      PrimaryAvailabilityZone: Schema_optionalKey(Schema_String),
      ReplicaAvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      PrimaryOutpostArn: Schema_optionalKey(Schema_String),
      ReplicaOutpostArns: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "OutpostArn", true),
      ),
    }).annotate({ identifier: "NodeGroupConfiguration" }),
  ),
);

export type NodeGroupConfiguration = typeof NodeGroupConfiguration.Type;

export const ConfigureShard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NodeGroupId: AllowedNodeGroupId,
    NewReplicaCount: Schema_Number.check(Schema_isFinite()),
    PreferredAvailabilityZones: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Schema_String),
        "PreferredAvailabilityZone",
        true,
      ),
    ),
    PreferredOutpostArns: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "PreferredOutpostArn", true),
    ),
  }).annotate({ identifier: "ConfigureShard" }),
);

export type ConfigureShard = typeof ConfigureShard.Type;

export const ReshardingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NodeGroupId: Schema_optionalKey(AllowedNodeGroupId),
      PreferredAvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
    }).annotate({ identifier: "ReshardingConfiguration" }),
  ),
);

export type ReshardingConfiguration = typeof ReshardingConfiguration.Type;

export const StartMigrationMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ServerlessCacheName: Schema_optionalKey(Schema_String),
      ReplicationGroupId: Schema_optionalKey(Schema_String),
      CustomerNodeEndpointList: Schema_optionalKey(
        awsXmlList(Schema_Array(CustomerNodeEndpoint), "member", true),
      ),
      AutoCutover: Schema_optionalKey(Schema_Boolean),
      ClearTargetCacheData: Schema_optionalKey(Schema_Boolean),
    }),
  ),
);

export type StartMigrationMessage = typeof StartMigrationMessage.Type;

export const TestMigrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationGroupId: Schema_String,
    CustomerNodeEndpointList: awsXmlList(
      Schema_Array(CustomerNodeEndpoint),
      "member",
      true,
    ),
  }),
);

export type TestMigrationMessage = typeof TestMigrationMessage.Type;

export const CacheSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      OwnerId: Schema_optionalKey(Schema_String),
      CacheSecurityGroupName: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      EC2SecurityGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(EC2SecurityGroup), "EC2SecurityGroup", true),
      ),
      ARN: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CacheSecurityGroup" }),
  ),
);

export type CacheSecurityGroup = typeof CacheSecurityGroup.Type;

export const GlobalReplicationGroupMember = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ReplicationGroupId: Schema_optionalKey(Schema_String),
        ReplicationGroupRegion: Schema_optionalKey(Schema_String),
        Role: Schema_optionalKey(Schema_String),
        AutomaticFailover: Schema_optionalKey(AutomaticFailoverStatus),
        Status: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "GlobalReplicationGroupMember" }),
    ),
);

export type GlobalReplicationGroupMember =
  typeof GlobalReplicationGroupMember.Type;

export const MigrationSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Status: Schema_optionalKey(Schema_String),
      MigrationEndpoint: Schema_optionalKey(Endpoint),
      CutoverMode: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "MigrationSummary" }),
  ),
);

export type MigrationSummary = typeof MigrationSummary.Type;

export const CacheNode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheNodeId: Schema_optionalKey(Schema_String),
      CacheNodeStatus: Schema_optionalKey(Schema_String),
      CacheNodeCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Endpoint: Schema_optionalKey(Endpoint),
      ParameterGroupStatus: Schema_optionalKey(Schema_String),
      SourceCacheNodeId: Schema_optionalKey(Schema_String),
      CustomerAvailabilityZone: Schema_optionalKey(Schema_String),
      CustomerOutpostArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CacheNode" }),
  ),
);

export type CacheNode = typeof CacheNode.Type;

export const NodeGroupMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheClusterId: Schema_optionalKey(Schema_String),
      CacheNodeId: Schema_optionalKey(Schema_String),
      ReadEndpoint: Schema_optionalKey(Endpoint),
      PreferredAvailabilityZone: Schema_optionalKey(Schema_String),
      PreferredOutpostArn: Schema_optionalKey(Schema_String),
      CurrentRole: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "NodeGroupMember" }),
  ),
);

export type NodeGroupMember = typeof NodeGroupMember.Type;

export const ServerlessCacheSnapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ServerlessCacheSnapshotName: Schema_optionalKey(Schema_String),
      ARN: Schema_optionalKey(Schema_String),
      KmsKeyId: Schema_optionalKey(Schema_String),
      SnapshotType: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      CreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ExpiryTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      BytesUsedForCache: Schema_optionalKey(Schema_String),
      ServerlessCacheConfiguration: Schema_optionalKey(
        ServerlessCacheConfiguration,
      ),
    }).annotate({ identifier: "ServerlessCacheSnapshot" }),
  ),
);

export type ServerlessCacheSnapshot = typeof ServerlessCacheSnapshot.Type;

export const AuthenticationMode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Type: Schema_optionalKey(InputAuthenticationType),
      Passwords: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String).check(Schema_isMinLength(1)),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "AuthenticationMode" }),
  ),
);

export type AuthenticationMode = typeof AuthenticationMode.Type;

export const Authentication = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Type: Schema_optionalKey(AuthenticationType),
      PasswordCount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Authentication" }),
  ),
);

export type Authentication = typeof Authentication.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ParameterName: Schema_optionalKey(Schema_String),
      ParameterValue: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      Source: Schema_optionalKey(Schema_String),
      DataType: Schema_optionalKey(Schema_String),
      AllowedValues: Schema_optionalKey(Schema_String),
      IsModifiable: Schema_optionalKey(Schema_Boolean),
      MinimumEngineVersion: Schema_optionalKey(Schema_String),
      ChangeType: Schema_optionalKey(ChangeType),
    }).annotate({ identifier: "Parameter" }),
  ),
);

export type Parameter = typeof Parameter.Type;

export const CacheNodeTypeSpecificParameter = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ParameterName: Schema_optionalKey(Schema_String),
        Description: Schema_optionalKey(Schema_String),
        Source: Schema_optionalKey(Schema_String),
        DataType: Schema_optionalKey(Schema_String),
        AllowedValues: Schema_optionalKey(Schema_String),
        IsModifiable: Schema_optionalKey(Schema_Boolean),
        MinimumEngineVersion: Schema_optionalKey(Schema_String),
        CacheNodeTypeSpecificValues: Schema_optionalKey(
          awsXmlList(
            Schema_Array(CacheNodeTypeSpecificValue),
            "CacheNodeTypeSpecificValue",
            true,
          ),
        ),
        ChangeType: Schema_optionalKey(ChangeType),
      }).annotate({ identifier: "CacheNodeTypeSpecificParameter" }),
    ),
);

export type CacheNodeTypeSpecificParameter =
  typeof CacheNodeTypeSpecificParameter.Type;

export const ReservedCacheNode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReservedCacheNodeId: Schema_optionalKey(Schema_String),
      ReservedCacheNodesOfferingId: Schema_optionalKey(Schema_String),
      CacheNodeType: Schema_optionalKey(Schema_String),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Duration: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      FixedPrice: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UsagePrice: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CacheNodeCount: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ProductDescription: Schema_optionalKey(Schema_String),
      OfferingType: Schema_optionalKey(Schema_String),
      State: Schema_optionalKey(Schema_String),
      RecurringCharges: Schema_optionalKey(
        awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
      ),
      ReservationARN: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ReservedCacheNode" }),
  ),
);

export type ReservedCacheNode = typeof ReservedCacheNode.Type;

export const ReservedCacheNodesOffering = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReservedCacheNodesOfferingId: Schema_optionalKey(Schema_String),
      CacheNodeType: Schema_optionalKey(Schema_String),
      Duration: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      FixedPrice: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UsagePrice: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ProductDescription: Schema_optionalKey(Schema_String),
      OfferingType: Schema_optionalKey(Schema_String),
      RecurringCharges: Schema_optionalKey(
        awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
      ),
    }).annotate({ identifier: "ReservedCacheNodesOffering" }),
  ),
);

export type ReservedCacheNodesOffering = typeof ReservedCacheNodesOffering.Type;

export const ServiceUpdate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ServiceUpdateName: Schema_optionalKey(Schema_String),
      ServiceUpdateReleaseDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateEndDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateSeverity: Schema_optionalKey(ServiceUpdateSeverity),
      ServiceUpdateRecommendedApplyByDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateStatus: Schema_optionalKey(ServiceUpdateStatus),
      ServiceUpdateDescription: Schema_optionalKey(Schema_String),
      ServiceUpdateType: Schema_optionalKey(ServiceUpdateType),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      AutoUpdateAfterRecommendedApplyByDate: Schema_optionalKey(Schema_Boolean),
      EstimatedUpdateTime: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ServiceUpdate" }),
  ),
);

export type ServiceUpdate = typeof ServiceUpdate.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: FilterName,
    Values: awsXmlList(
      Schema_Array(FilterValue).check(Schema_isMinLength(1)),
      "member",
      true,
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const SourceAuthenticationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        SecretManagerConfig: Schema_optionalKey(SecretManagerAuthConfig),
      }).annotate({ identifier: "SourceAuthenticationConfiguration" }),
    ),
  );

export type SourceAuthenticationConfiguration =
  typeof SourceAuthenticationConfiguration.Type;

export const SourceTlsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SourceTlsMode: Schema_optionalKey(TlsMode),
      SourceTlsCertificate: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "SourceTlsConfiguration" }),
  ),
);

export type SourceTlsConfiguration = typeof SourceTlsConfiguration.Type;

export const DestinationDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CloudWatchLogsDetails: Schema_optionalKey(
        CloudWatchLogsDestinationDetails,
      ),
      KinesisFirehoseDetails: Schema_optionalKey(
        KinesisFirehoseDestinationDetails,
      ),
    }).annotate({ identifier: "DestinationDetails" }),
  ),
);

export type DestinationDetails = typeof DestinationDetails.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SubnetIdentifier: Schema_optionalKey(Schema_String),
      SubnetAvailabilityZone: Schema_optionalKey(AvailabilityZone),
      SubnetOutpost: Schema_optionalKey(SubnetOutpost),
      SupportedNetworkTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(NetworkType), "member", true),
      ),
    }).annotate({ identifier: "Subnet" }),
  ),
);

export type Subnet = typeof Subnet.Type;

export const DataStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Maximum: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    Minimum: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    Unit: DataStorageUnit,
  }).annotate({ identifier: "DataStorage" }),
);

export type DataStorage = typeof DataStorage.Type;

export const CacheNodeUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheNodeId: Schema_optionalKey(Schema_String),
      NodeUpdateStatus: Schema_optionalKey(NodeUpdateStatus),
      NodeDeletionDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NodeUpdateStartDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NodeUpdateEndDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NodeUpdateInitiatedBy: Schema_optionalKey(NodeUpdateInitiatedBy),
      NodeUpdateInitiatedDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NodeUpdateStatusModifiedDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "CacheNodeUpdateStatus" }),
  ),
);

export type CacheNodeUpdateStatus = typeof CacheNodeUpdateStatus.Type;

export const NodeGroupMemberUpdateStatus = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        CacheClusterId: Schema_optionalKey(Schema_String),
        CacheNodeId: Schema_optionalKey(Schema_String),
        NodeUpdateStatus: Schema_optionalKey(NodeUpdateStatus),
        NodeDeletionDate: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NodeUpdateStartDate: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NodeUpdateEndDate: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NodeUpdateInitiatedBy: Schema_optionalKey(NodeUpdateInitiatedBy),
        NodeUpdateInitiatedDate: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NodeUpdateStatusModifiedDate: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "NodeGroupMemberUpdateStatus" }),
    ),
);

export type NodeGroupMemberUpdateStatus =
  typeof NodeGroupMemberUpdateStatus.Type;

export const ReshardingStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SlotMigration: Schema_optionalKey(SlotMigration),
    }).annotate({ identifier: "ReshardingStatus" }),
  ),
);

export type ReshardingStatus = typeof ReshardingStatus.Type;

export const UserGroup1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UserGroupId: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(EngineType),
      UserIds: Schema_optionalKey(
        awsXmlList(Schema_Array(UserId), "member", true),
      ),
      MinimumEngineVersion: Schema_optionalKey(Schema_String),
      PendingChanges: Schema_optionalKey(UserGroupPendingChanges),
      ReplicationGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ServerlessCaches: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ARN: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type UserGroup1 = typeof UserGroup1.Type;

export const UserGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UserGroupId: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(EngineType),
      UserIds: Schema_optionalKey(
        awsXmlList(Schema_Array(UserId), "member", true),
      ),
      MinimumEngineVersion: Schema_optionalKey(Schema_String),
      PendingChanges: Schema_optionalKey(UserGroupPendingChanges),
      ReplicationGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ServerlessCaches: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ARN: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "UserGroup" }),
  ),
);

export type UserGroup = typeof UserGroup.Type;

export const EventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      Events: Schema_optionalKey(
        awsXmlList(Schema_Array(Event), "Event", true),
      ),
    }),
  ),
);

export type EventsMessage = typeof EventsMessage.Type;

export const UpdateActionResultsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ProcessedUpdateActions: Schema_optionalKey(
        awsXmlList(
          Schema_Array(ProcessedUpdateAction),
          "ProcessedUpdateAction",
          true,
        ),
      ),
      UnprocessedUpdateActions: Schema_optionalKey(
        awsXmlList(
          Schema_Array(UnprocessedUpdateAction),
          "UnprocessedUpdateAction",
          true,
        ),
      ),
    }),
  ),
);

export type UpdateActionResultsMessage = typeof UpdateActionResultsMessage.Type;

export const NodeSnapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheClusterId: Schema_optionalKey(Schema_String),
      NodeGroupId: Schema_optionalKey(Schema_String),
      CacheNodeId: Schema_optionalKey(Schema_String),
      NodeGroupConfiguration: Schema_optionalKey(NodeGroupConfiguration),
      CacheSize: Schema_optionalKey(Schema_String),
      CacheNodeCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SnapshotCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "NodeSnapshot" }),
  ),
);

export type NodeSnapshot = typeof NodeSnapshot.Type;

export const DecreaseReplicaCountMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationGroupId: Schema_String,
      NewReplicaCount: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ReplicaConfiguration: Schema_optionalKey(
        awsXmlList(Schema_Array(ConfigureShard), "ConfigureShard", true),
      ),
      ReplicasToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ApplyImmediately: Schema_Boolean,
    }),
);

export type DecreaseReplicaCountMessage =
  typeof DecreaseReplicaCountMessage.Type;

export const IncreaseReplicaCountMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationGroupId: Schema_String,
      NewReplicaCount: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ReplicaConfiguration: Schema_optionalKey(
        awsXmlList(Schema_Array(ConfigureShard), "ConfigureShard", true),
      ),
      ApplyImmediately: Schema_Boolean,
    }),
);

export type IncreaseReplicaCountMessage =
  typeof IncreaseReplicaCountMessage.Type;

export const ModifyReplicationGroupShardConfigurationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationGroupId: Schema_String,
      NodeGroupCount: Schema_Number.check(Schema_isFinite()),
      ApplyImmediately: Schema_Boolean,
      ReshardingConfiguration: Schema_optionalKey(
        awsXmlList(
          Schema_Array(ReshardingConfiguration),
          "ReshardingConfiguration",
          true,
        ),
      ),
      NodeGroupsToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(AllowedNodeGroupId), "NodeGroupToRemove", true),
      ),
      NodeGroupsToRetain: Schema_optionalKey(
        awsXmlList(Schema_Array(AllowedNodeGroupId), "NodeGroupToRetain", true),
      ),
    }),
  );

export type ModifyReplicationGroupShardConfigurationMessage =
  typeof ModifyReplicationGroupShardConfigurationMessage.Type;

export const RegionalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationGroupId: Schema_String,
    ReplicationGroupRegion: Schema_String,
    ReshardingConfiguration: awsXmlList(
      Schema_Array(ReshardingConfiguration),
      "ReshardingConfiguration",
      true,
    ),
  }).annotate({ identifier: "RegionalConfiguration" }),
);

export type RegionalConfiguration = typeof RegionalConfiguration.Type;

export const AuthorizeCacheSecurityGroupIngressResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        CacheSecurityGroup: Schema_optionalKey(CacheSecurityGroup),
      }),
    ),
  );

export type AuthorizeCacheSecurityGroupIngressResult =
  typeof AuthorizeCacheSecurityGroupIngressResult.Type;

export const CreateCacheSecurityGroupResult =
  AuthorizeCacheSecurityGroupIngressResult;

export type CreateCacheSecurityGroupResult =
  typeof CreateCacheSecurityGroupResult.Type;

export const CacheSecurityGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      CacheSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(CacheSecurityGroup),
          "CacheSecurityGroup",
          true,
        ),
      ),
    }),
  ),
);

export type CacheSecurityGroupMessage = typeof CacheSecurityGroupMessage.Type;

export const RevokeCacheSecurityGroupIngressResult =
  AuthorizeCacheSecurityGroupIngressResult;

export type RevokeCacheSecurityGroupIngressResult =
  typeof RevokeCacheSecurityGroupIngressResult.Type;

export const GlobalReplicationGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      GlobalReplicationGroupId: Schema_optionalKey(Schema_String),
      GlobalReplicationGroupDescription: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      CacheNodeType: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      Members: Schema_optionalKey(
        awsXmlList(
          Schema_Array(GlobalReplicationGroupMember),
          "GlobalReplicationGroupMember",
          true,
        ),
      ),
      ClusterEnabled: Schema_optionalKey(Schema_Boolean),
      GlobalNodeGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(GlobalNodeGroup), "GlobalNodeGroup", true),
      ),
      AuthTokenEnabled: Schema_optionalKey(Schema_Boolean),
      TransitEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      AtRestEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      ARN: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "GlobalReplicationGroup" }),
  ),
);

export type GlobalReplicationGroup = typeof GlobalReplicationGroup.Type;

export const NodeGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NodeGroupId: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      PrimaryEndpoint: Schema_optionalKey(Endpoint),
      ReaderEndpoint: Schema_optionalKey(Endpoint),
      Slots: Schema_optionalKey(Schema_String),
      NodeGroupMembers: Schema_optionalKey(
        awsXmlList(Schema_Array(NodeGroupMember), "NodeGroupMember", true),
      ),
    }).annotate({ identifier: "NodeGroup" }),
  ),
);

export type NodeGroup = typeof NodeGroup.Type;

export const CopyServerlessCacheSnapshotResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ServerlessCacheSnapshot: Schema_optionalKey(ServerlessCacheSnapshot),
      }),
    ),
  );

export type CopyServerlessCacheSnapshotResponse =
  typeof CopyServerlessCacheSnapshotResponse.Type;

export const CreateServerlessCacheSnapshotResponse =
  CopyServerlessCacheSnapshotResponse;

export type CreateServerlessCacheSnapshotResponse =
  typeof CreateServerlessCacheSnapshotResponse.Type;

export const DeleteServerlessCacheSnapshotResponse =
  CopyServerlessCacheSnapshotResponse;

export type DeleteServerlessCacheSnapshotResponse =
  typeof DeleteServerlessCacheSnapshotResponse.Type;

export const DescribeServerlessCacheSnapshotsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        NextToken: Schema_optionalKey(Schema_String),
        ServerlessCacheSnapshots: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ServerlessCacheSnapshot),
            "ServerlessCacheSnapshot",
            true,
          ),
        ),
      }),
    ),
  );

export type DescribeServerlessCacheSnapshotsResponse =
  typeof DescribeServerlessCacheSnapshotsResponse.Type;

export const ExportServerlessCacheSnapshotResponse =
  CopyServerlessCacheSnapshotResponse;

export type ExportServerlessCacheSnapshotResponse =
  typeof ExportServerlessCacheSnapshotResponse.Type;

export const CreateUserMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: UserId,
    UserName: UserName,
    Engine: EngineType,
    Passwords: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
    AccessString: AccessString,
    NoPasswordRequired: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    AuthenticationMode: Schema_optionalKey(AuthenticationMode),
  }),
);

export type CreateUserMessage = typeof CreateUserMessage.Type;

export const ModifyUserMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: UserId,
    AccessString: Schema_optionalKey(AccessString),
    AppendAccessString: Schema_optionalKey(AccessString),
    Passwords: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
    NoPasswordRequired: Schema_optionalKey(Schema_Boolean),
    AuthenticationMode: Schema_optionalKey(AuthenticationMode),
    Engine: Schema_optionalKey(EngineType),
  }),
);

export type ModifyUserMessage = typeof ModifyUserMessage.Type;

export const User1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UserId: Schema_optionalKey(Schema_String),
      UserName: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(EngineType),
      MinimumEngineVersion: Schema_optionalKey(Schema_String),
      AccessString: Schema_optionalKey(Schema_String),
      UserGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      Authentication: Schema_optionalKey(Authentication),
      ARN: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type User1 = typeof User1.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UserId: Schema_optionalKey(Schema_String),
      UserName: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(EngineType),
      MinimumEngineVersion: Schema_optionalKey(Schema_String),
      AccessString: Schema_optionalKey(Schema_String),
      UserGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      Authentication: Schema_optionalKey(Authentication),
      ARN: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "User" }),
  ),
);

export type User = typeof User.Type;

export const CacheParameterGroupDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      Parameters: Schema_optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
      CacheNodeTypeSpecificParameters: Schema_optionalKey(
        awsXmlList(
          Schema_Array(CacheNodeTypeSpecificParameter),
          "CacheNodeTypeSpecificParameter",
          true,
        ),
      ),
    }),
  ),
);

export type CacheParameterGroupDetails = typeof CacheParameterGroupDetails.Type;

export const EngineDefaults = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheParameterGroupFamily: Schema_optionalKey(Schema_String),
      Marker: Schema_optionalKey(Schema_String),
      Parameters: Schema_optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
      CacheNodeTypeSpecificParameters: Schema_optionalKey(
        awsXmlList(
          Schema_Array(CacheNodeTypeSpecificParameter),
          "CacheNodeTypeSpecificParameter",
          true,
        ),
      ),
    }).annotate({ identifier: "EngineDefaults" }),
  ),
);

export type EngineDefaults = typeof EngineDefaults.Type;

export const ReservedCacheNodeMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      ReservedCacheNodes: Schema_optionalKey(
        awsXmlList(Schema_Array(ReservedCacheNode), "ReservedCacheNode", true),
      ),
    }),
  ),
);

export type ReservedCacheNodeMessage = typeof ReservedCacheNodeMessage.Type;

export const PurchaseReservedCacheNodesOfferingResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ReservedCacheNode: Schema_optionalKey(ReservedCacheNode),
      }),
    ),
  );

export type PurchaseReservedCacheNodesOfferingResult =
  typeof PurchaseReservedCacheNodesOfferingResult.Type;

export const ReservedCacheNodesOfferingMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(Schema_String),
        ReservedCacheNodesOfferings: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ReservedCacheNodesOffering),
            "ReservedCacheNodesOffering",
            true,
          ),
        ),
      }),
    ),
  );

export type ReservedCacheNodesOfferingMessage =
  typeof ReservedCacheNodesOfferingMessage.Type;

export const ServiceUpdatesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      ServiceUpdates: Schema_optionalKey(
        awsXmlList(Schema_Array(ServiceUpdate), "ServiceUpdate", true),
      ),
    }),
  ),
);

export type ServiceUpdatesMessage = typeof ServiceUpdatesMessage.Type;

export const DescribeUsersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Engine: Schema_optionalKey(EngineType),
      UserId: Schema_optionalKey(UserId),
      Filters: Schema_optionalKey(
        awsXmlList(Schema_Array(Filter), "member", true),
      ),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeUsersMessage = typeof DescribeUsersMessage.Type;

export const PrepareMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerlessCacheName: Schema_String,
    CustomerNodeEndpointList: awsXmlList(
      Schema_Array(CustomerNodeEndpoint),
      "member",
      true,
    ),
    SourceAuthenticationConfiguration: Schema_optionalKey(
      SourceAuthenticationConfiguration,
    ),
    SourceTlsConfiguration: Schema_optionalKey(SourceTlsConfiguration),
  }),
);

export type PrepareMigrationRequest = typeof PrepareMigrationRequest.Type;

export const LogDeliveryConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        LogType: Schema_optionalKey(LogType),
        DestinationType: Schema_optionalKey(DestinationType),
        DestinationDetails: Schema_optionalKey(DestinationDetails),
        LogFormat: Schema_optionalKey(LogFormat),
        Enabled: Schema_optionalKey(Schema_Boolean),
      }).annotate({ identifier: "LogDeliveryConfigurationRequest" }),
    ),
);

export type LogDeliveryConfigurationRequest =
  typeof LogDeliveryConfigurationRequest.Type;

export const LogDeliveryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LogType: Schema_optionalKey(LogType),
      DestinationType: Schema_optionalKey(DestinationType),
      DestinationDetails: Schema_optionalKey(DestinationDetails),
      LogFormat: Schema_optionalKey(LogFormat),
      Status: Schema_optionalKey(LogDeliveryConfigurationStatus),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LogDeliveryConfiguration" }),
  ),
);

export type LogDeliveryConfiguration = typeof LogDeliveryConfiguration.Type;

export const PendingLogDeliveryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        LogType: Schema_optionalKey(LogType),
        DestinationType: Schema_optionalKey(DestinationType),
        DestinationDetails: Schema_optionalKey(DestinationDetails),
        LogFormat: Schema_optionalKey(LogFormat),
      }).annotate({ identifier: "PendingLogDeliveryConfiguration" }),
    ),
);

export type PendingLogDeliveryConfiguration =
  typeof PendingLogDeliveryConfiguration.Type;

export const CacheSubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheSubnetGroupName: Schema_optionalKey(Schema_String),
      CacheSubnetGroupDescription: Schema_optionalKey(Schema_String),
      VpcId: Schema_optionalKey(Schema_String),
      Subnets: Schema_optionalKey(
        awsXmlList(Schema_Array(Subnet), "Subnet", true),
      ),
      ARN: Schema_optionalKey(Schema_String),
      SupportedNetworkTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(NetworkType), "member", true),
      ),
    }).annotate({ identifier: "CacheSubnetGroup" }),
  ),
);

export type CacheSubnetGroup = typeof CacheSubnetGroup.Type;

export const CacheUsageLimits = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DataStorage: Schema_optionalKey(DataStorage),
      ECPUPerSecond: Schema_optionalKey(ECPUPerSecond),
    }).annotate({ identifier: "CacheUsageLimits" }),
  ),
);

export type CacheUsageLimits = typeof CacheUsageLimits.Type;

export const NodeGroupUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NodeGroupId: Schema_optionalKey(Schema_String),
      NodeGroupMemberUpdateStatus: Schema_optionalKey(
        awsXmlList(
          Schema_Array(NodeGroupMemberUpdateStatus),
          "NodeGroupMemberUpdateStatus",
          true,
        ),
      ),
    }).annotate({ identifier: "NodeGroupUpdateStatus" }),
  ),
);

export type NodeGroupUpdateStatus = typeof NodeGroupUpdateStatus.Type;

export const DescribeUserGroupsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UserGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(UserGroup), "member", true),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeUserGroupsResult = typeof DescribeUserGroupsResult.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SnapshotName: Schema_optionalKey(Schema_String),
      ReplicationGroupId: Schema_optionalKey(Schema_String),
      ReplicationGroupDescription: Schema_optionalKey(Schema_String),
      CacheClusterId: Schema_optionalKey(Schema_String),
      SnapshotStatus: Schema_optionalKey(Schema_String),
      SnapshotSource: Schema_optionalKey(Schema_String),
      CacheNodeType: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      NumCacheNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      PreferredAvailabilityZone: Schema_optionalKey(Schema_String),
      PreferredOutpostArn: Schema_optionalKey(Schema_String),
      CacheClusterCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      TopicArn: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      CacheParameterGroupName: Schema_optionalKey(Schema_String),
      CacheSubnetGroupName: Schema_optionalKey(Schema_String),
      VpcId: Schema_optionalKey(Schema_String),
      AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      SnapshotRetentionLimit: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: Schema_optionalKey(Schema_String),
      NumNodeGroups: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      AutomaticFailover: Schema_optionalKey(AutomaticFailoverStatus),
      NodeSnapshots: Schema_optionalKey(
        awsXmlList(Schema_Array(NodeSnapshot), "NodeSnapshot", true),
      ),
      KmsKeyId: Schema_optionalKey(Schema_String),
      ARN: Schema_optionalKey(Schema_String),
      DataTiering: Schema_optionalKey(DataTieringStatus),
      Durability: Schema_optionalKey(Durability),
    }).annotate({ identifier: "Snapshot" }),
  ),
);

export type Snapshot = typeof Snapshot.Type;

export const IncreaseNodeGroupsInGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalReplicationGroupId: Schema_String,
      NodeGroupCount: Schema_Number.check(Schema_isFinite()),
      RegionalConfigurations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(RegionalConfiguration),
          "RegionalConfiguration",
          true,
        ),
      ),
      ApplyImmediately: Schema_Boolean,
    }),
  );

export type IncreaseNodeGroupsInGlobalReplicationGroupMessage =
  typeof IncreaseNodeGroupsInGlobalReplicationGroupMessage.Type;

export const CreateGlobalReplicationGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        GlobalReplicationGroup: Schema_optionalKey(GlobalReplicationGroup),
      }),
    ),
  );

export type CreateGlobalReplicationGroupResult =
  typeof CreateGlobalReplicationGroupResult.Type;

export const DecreaseNodeGroupsInGlobalReplicationGroupResult =
  CreateGlobalReplicationGroupResult;

export type DecreaseNodeGroupsInGlobalReplicationGroupResult =
  typeof DecreaseNodeGroupsInGlobalReplicationGroupResult.Type;

export const DeleteGlobalReplicationGroupResult =
  CreateGlobalReplicationGroupResult;

export type DeleteGlobalReplicationGroupResult =
  typeof DeleteGlobalReplicationGroupResult.Type;

export const DescribeGlobalReplicationGroupsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(Schema_String),
        GlobalReplicationGroups: Schema_optionalKey(
          awsXmlList(
            Schema_Array(GlobalReplicationGroup),
            "GlobalReplicationGroup",
            true,
          ),
        ),
      }),
    ),
  );

export type DescribeGlobalReplicationGroupsResult =
  typeof DescribeGlobalReplicationGroupsResult.Type;

export const DisassociateGlobalReplicationGroupResult =
  CreateGlobalReplicationGroupResult;

export type DisassociateGlobalReplicationGroupResult =
  typeof DisassociateGlobalReplicationGroupResult.Type;

export const FailoverGlobalReplicationGroupResult =
  CreateGlobalReplicationGroupResult;

export type FailoverGlobalReplicationGroupResult =
  typeof FailoverGlobalReplicationGroupResult.Type;

export const IncreaseNodeGroupsInGlobalReplicationGroupResult =
  CreateGlobalReplicationGroupResult;

export type IncreaseNodeGroupsInGlobalReplicationGroupResult =
  typeof IncreaseNodeGroupsInGlobalReplicationGroupResult.Type;

export const ModifyGlobalReplicationGroupResult =
  CreateGlobalReplicationGroupResult;

export type ModifyGlobalReplicationGroupResult =
  typeof ModifyGlobalReplicationGroupResult.Type;

export const RebalanceSlotsInGlobalReplicationGroupResult =
  CreateGlobalReplicationGroupResult;

export type RebalanceSlotsInGlobalReplicationGroupResult =
  typeof RebalanceSlotsInGlobalReplicationGroupResult.Type;

export const DescribeUsersResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Users: Schema_optionalKey(awsXmlList(Schema_Array(User), "member", true)),
      Marker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeUsersResult = typeof DescribeUsersResult.Type;

export const DescribeEngineDefaultParametersResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        EngineDefaults: Schema_optionalKey(EngineDefaults),
      }),
    ),
  );

export type DescribeEngineDefaultParametersResult =
  typeof DescribeEngineDefaultParametersResult.Type;

export const CreateCacheClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CacheClusterId: Schema_String,
    ReplicationGroupId: Schema_optionalKey(Schema_String),
    AZMode: Schema_optionalKey(AZMode),
    PreferredAvailabilityZone: Schema_optionalKey(Schema_String),
    PreferredAvailabilityZones: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Schema_String),
        "PreferredAvailabilityZone",
        true,
      ),
    ),
    NumCacheNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    CacheNodeType: Schema_optionalKey(Schema_String),
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    CacheParameterGroupName: Schema_optionalKey(Schema_String),
    CacheSubnetGroupName: Schema_optionalKey(Schema_String),
    CacheSecurityGroupNames: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "CacheSecurityGroupName", true),
    ),
    SecurityGroupIds: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
    ),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    SnapshotArns: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "SnapshotArn", true),
    ),
    SnapshotName: Schema_optionalKey(Schema_String),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    NotificationTopicArn: Schema_optionalKey(Schema_String),
    AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    SnapshotRetentionLimit: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    SnapshotWindow: Schema_optionalKey(Schema_String),
    AuthToken: Schema_optionalKey(Schema_String),
    OutpostMode: Schema_optionalKey(OutpostMode),
    PreferredOutpostArn: Schema_optionalKey(Schema_String),
    PreferredOutpostArns: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "PreferredOutpostArn", true),
    ),
    LogDeliveryConfigurations: Schema_optionalKey(
      awsXmlList(
        Schema_Array(LogDeliveryConfigurationRequest),
        "LogDeliveryConfigurationRequest",
        true,
      ),
    ),
    TransitEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
    NetworkType: Schema_optionalKey(NetworkType),
    IpDiscovery: Schema_optionalKey(IpDiscovery),
  }),
);

export type CreateCacheClusterMessage = typeof CreateCacheClusterMessage.Type;

export const CreateReplicationGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationGroupId: Schema_String,
      ReplicationGroupDescription: Schema_String,
      GlobalReplicationGroupId: Schema_optionalKey(Schema_String),
      PrimaryClusterId: Schema_optionalKey(Schema_String),
      AutomaticFailoverEnabled: Schema_optionalKey(Schema_Boolean),
      MultiAZEnabled: Schema_optionalKey(Schema_Boolean),
      NumCacheClusters: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      PreferredCacheClusterAZs: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      NumNodeGroups: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      ReplicasPerNodeGroup: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      NodeGroupConfiguration: Schema_optionalKey(
        awsXmlList(
          Schema_Array(NodeGroupConfiguration),
          "NodeGroupConfiguration",
          true,
        ),
      ),
      CacheNodeType: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      CacheParameterGroupName: Schema_optionalKey(Schema_String),
      CacheSubnetGroupName: Schema_optionalKey(Schema_String),
      CacheSecurityGroupNames: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "CacheSecurityGroupName", true),
      ),
      SecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SnapshotArns: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SnapshotArn", true),
      ),
      SnapshotName: Schema_optionalKey(Schema_String),
      PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      NotificationTopicArn: Schema_optionalKey(Schema_String),
      AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      SnapshotRetentionLimit: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: Schema_optionalKey(Schema_String),
      AuthToken: Schema_optionalKey(Schema_String),
      TransitEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      AtRestEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      KmsKeyId: Schema_optionalKey(Schema_String),
      UserGroupIds: Schema_optionalKey(
        awsXmlList(
          Schema_Array(UserGroupId).check(Schema_isMinLength(1)),
          "member",
          true,
        ),
      ),
      LogDeliveryConfigurations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(LogDeliveryConfigurationRequest),
          "LogDeliveryConfigurationRequest",
          true,
        ),
      ),
      DataTieringEnabled: Schema_optionalKey(Schema_Boolean),
      NetworkType: Schema_optionalKey(NetworkType),
      IpDiscovery: Schema_optionalKey(IpDiscovery),
      TransitEncryptionMode: Schema_optionalKey(TransitEncryptionMode),
      ClusterMode: Schema_optionalKey(ClusterMode),
      ServerlessCacheSnapshotName: Schema_optionalKey(Schema_String),
      Durability: Schema_optionalKey(Durability),
    }),
);

export type CreateReplicationGroupMessage =
  typeof CreateReplicationGroupMessage.Type;

export const ModifyCacheClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CacheClusterId: Schema_String,
    NumCacheNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    CacheNodeIdsToRemove: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "CacheNodeId", true),
    ),
    AZMode: Schema_optionalKey(AZMode),
    NewAvailabilityZones: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Schema_String),
        "PreferredAvailabilityZone",
        true,
      ),
    ),
    CacheSecurityGroupNames: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "CacheSecurityGroupName", true),
    ),
    SecurityGroupIds: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
    ),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    NotificationTopicArn: Schema_optionalKey(Schema_String),
    CacheParameterGroupName: Schema_optionalKey(Schema_String),
    NotificationTopicStatus: Schema_optionalKey(Schema_String),
    ApplyImmediately: Schema_optionalKey(Schema_Boolean),
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    SnapshotRetentionLimit: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    SnapshotWindow: Schema_optionalKey(Schema_String),
    CacheNodeType: Schema_optionalKey(Schema_String),
    AuthToken: Schema_optionalKey(Schema_String),
    AuthTokenUpdateStrategy: Schema_optionalKey(AuthTokenUpdateStrategyType),
    LogDeliveryConfigurations: Schema_optionalKey(
      awsXmlList(
        Schema_Array(LogDeliveryConfigurationRequest),
        "LogDeliveryConfigurationRequest",
        true,
      ),
    ),
    IpDiscovery: Schema_optionalKey(IpDiscovery),
    ScaleConfig: Schema_optionalKey(ScaleConfig),
  }),
);

export type ModifyCacheClusterMessage = typeof ModifyCacheClusterMessage.Type;

export const ModifyReplicationGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationGroupId: Schema_String,
      ReplicationGroupDescription: Schema_optionalKey(Schema_String),
      PrimaryClusterId: Schema_optionalKey(Schema_String),
      SnapshottingClusterId: Schema_optionalKey(Schema_String),
      AutomaticFailoverEnabled: Schema_optionalKey(Schema_Boolean),
      MultiAZEnabled: Schema_optionalKey(Schema_Boolean),
      NodeGroupId: Schema_optionalKey(Schema_String),
      CacheSecurityGroupNames: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "CacheSecurityGroupName", true),
      ),
      SecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      NotificationTopicArn: Schema_optionalKey(Schema_String),
      CacheParameterGroupName: Schema_optionalKey(Schema_String),
      NotificationTopicStatus: Schema_optionalKey(Schema_String),
      ApplyImmediately: Schema_optionalKey(Schema_Boolean),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      SnapshotRetentionLimit: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: Schema_optionalKey(Schema_String),
      CacheNodeType: Schema_optionalKey(Schema_String),
      AuthToken: Schema_optionalKey(Schema_String),
      AuthTokenUpdateStrategy: Schema_optionalKey(AuthTokenUpdateStrategyType),
      UserGroupIdsToAdd: Schema_optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      UserGroupIdsToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      RemoveUserGroups: Schema_optionalKey(Schema_Boolean),
      LogDeliveryConfigurations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(LogDeliveryConfigurationRequest),
          "LogDeliveryConfigurationRequest",
          true,
        ),
      ),
      IpDiscovery: Schema_optionalKey(IpDiscovery),
      TransitEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      TransitEncryptionMode: Schema_optionalKey(TransitEncryptionMode),
      ClusterMode: Schema_optionalKey(ClusterMode),
      Durability: Schema_optionalKey(Durability),
    }),
);

export type ModifyReplicationGroupMessage =
  typeof ModifyReplicationGroupMessage.Type;

export const ReplicationGroupPendingModifiedValues =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        PrimaryClusterId: Schema_optionalKey(Schema_String),
        AutomaticFailoverStatus: Schema_optionalKey(
          PendingAutomaticFailoverStatus,
        ),
        Resharding: Schema_optionalKey(ReshardingStatus),
        AuthTokenStatus: Schema_optionalKey(AuthTokenUpdateStatus),
        UserGroups: Schema_optionalKey(UserGroupsUpdateStatus),
        LogDeliveryConfigurations: Schema_optionalKey(
          awsXmlList(
            Schema_Array(PendingLogDeliveryConfiguration),
            "member",
            true,
          ),
        ),
        TransitEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
        TransitEncryptionMode: Schema_optionalKey(TransitEncryptionMode),
        ClusterMode: Schema_optionalKey(ClusterMode),
      }).annotate({ identifier: "ReplicationGroupPendingModifiedValues" }),
    ),
  );

export type ReplicationGroupPendingModifiedValues =
  typeof ReplicationGroupPendingModifiedValues.Type;

export const PendingModifiedValues = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NumCacheNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      CacheNodeIdsToRemove: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "CacheNodeId", true),
      ),
      EngineVersion: Schema_optionalKey(Schema_String),
      CacheNodeType: Schema_optionalKey(Schema_String),
      AuthTokenStatus: Schema_optionalKey(AuthTokenUpdateStatus),
      LogDeliveryConfigurations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(PendingLogDeliveryConfiguration),
          "member",
          true,
        ),
      ),
      TransitEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      TransitEncryptionMode: Schema_optionalKey(TransitEncryptionMode),
      ScaleConfig: Schema_optionalKey(ScaleConfig),
    }).annotate({ identifier: "PendingModifiedValues" }),
  ),
);

export type PendingModifiedValues = typeof PendingModifiedValues.Type;

export const CreateCacheSubnetGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        CacheSubnetGroup: Schema_optionalKey(CacheSubnetGroup),
      }),
    ),
);

export type CreateCacheSubnetGroupResult =
  typeof CreateCacheSubnetGroupResult.Type;

export const CacheSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      CacheSubnetGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(CacheSubnetGroup), "CacheSubnetGroup", true),
      ),
    }),
  ),
);

export type CacheSubnetGroupMessage = typeof CacheSubnetGroupMessage.Type;

export const ModifyCacheSubnetGroupResult = CreateCacheSubnetGroupResult;

export type ModifyCacheSubnetGroupResult =
  typeof ModifyCacheSubnetGroupResult.Type;

export const CreateServerlessCacheRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerlessCacheName: Schema_String,
      Description: Schema_optionalKey(Schema_String),
      Engine: Schema_String,
      MajorEngineVersion: Schema_optionalKey(Schema_String),
      CacheUsageLimits: Schema_optionalKey(CacheUsageLimits),
      KmsKeyId: Schema_optionalKey(Schema_String),
      SecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      SnapshotArnsToRestore: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SnapshotArn", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      UserGroupId: Schema_optionalKey(Schema_String),
      SubnetIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SubnetId", true),
      ),
      SnapshotRetentionLimit: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DailySnapshotTime: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(NetworkType),
      ConnectionType: Schema_optionalKey(ConnectionType),
    }),
);

export type CreateServerlessCacheRequest =
  typeof CreateServerlessCacheRequest.Type;

export const ModifyServerlessCacheRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerlessCacheName: Schema_String,
      Description: Schema_optionalKey(Schema_String),
      CacheUsageLimits: Schema_optionalKey(CacheUsageLimits),
      RemoveUserGroup: Schema_optionalKey(Schema_Boolean),
      UserGroupId: Schema_optionalKey(Schema_String),
      SecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      SnapshotRetentionLimit: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DailySnapshotTime: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      MajorEngineVersion: Schema_optionalKey(Schema_String),
    }),
);

export type ModifyServerlessCacheRequest =
  typeof ModifyServerlessCacheRequest.Type;

export const ServerlessCache = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ServerlessCacheName: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      CreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Status: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      MajorEngineVersion: Schema_optionalKey(Schema_String),
      FullEngineVersion: Schema_optionalKey(Schema_String),
      CacheUsageLimits: Schema_optionalKey(CacheUsageLimits),
      KmsKeyId: Schema_optionalKey(Schema_String),
      StorageEncryptionType: Schema_optionalKey(StorageEncryptionType),
      SecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      Endpoint: Schema_optionalKey(Endpoint),
      ReaderEndpoint: Schema_optionalKey(Endpoint),
      ARN: Schema_optionalKey(Schema_String),
      UserGroupId: Schema_optionalKey(Schema_String),
      SubnetIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SubnetId", true),
      ),
      SnapshotRetentionLimit: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DailySnapshotTime: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(NetworkType),
      ConnectionType: Schema_optionalKey(ConnectionType),
      Migration: Schema_optionalKey(MigrationSummary),
    }).annotate({ identifier: "ServerlessCache" }),
  ),
);

export type ServerlessCache = typeof ServerlessCache.Type;

export const UpdateAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReplicationGroupId: Schema_optionalKey(Schema_String),
      CacheClusterId: Schema_optionalKey(Schema_String),
      ServiceUpdateName: Schema_optionalKey(Schema_String),
      ServiceUpdateReleaseDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateSeverity: Schema_optionalKey(ServiceUpdateSeverity),
      ServiceUpdateStatus: Schema_optionalKey(ServiceUpdateStatus),
      ServiceUpdateRecommendedApplyByDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateType: Schema_optionalKey(ServiceUpdateType),
      UpdateActionAvailableDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      UpdateActionStatus: Schema_optionalKey(UpdateActionStatus),
      NodesUpdated: Schema_optionalKey(Schema_String),
      UpdateActionStatusModifiedDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SlaMet: Schema_optionalKey(SlaMet),
      NodeGroupUpdateStatus: Schema_optionalKey(
        awsXmlList(
          Schema_Array(NodeGroupUpdateStatus),
          "NodeGroupUpdateStatus",
          true,
        ),
      ),
      CacheNodeUpdateStatus: Schema_optionalKey(
        awsXmlList(
          Schema_Array(CacheNodeUpdateStatus),
          "CacheNodeUpdateStatus",
          true,
        ),
      ),
      EstimatedUpdateTime: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "UpdateAction" }),
  ),
);

export type UpdateAction = typeof UpdateAction.Type;

export const CopySnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Snapshot: Schema_optionalKey(Snapshot),
    }),
  ),
);

export type CopySnapshotResult = typeof CopySnapshotResult.Type;

export const CreateSnapshotResult = CopySnapshotResult;

export type CreateSnapshotResult = typeof CreateSnapshotResult.Type;

export const DeleteSnapshotResult = CopySnapshotResult;

export type DeleteSnapshotResult = typeof DeleteSnapshotResult.Type;

export const DescribeSnapshotsListMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(Schema_String),
        Snapshots: Schema_optionalKey(
          awsXmlList(Schema_Array(Snapshot), "Snapshot", true),
        ),
      }),
    ),
);

export type DescribeSnapshotsListMessage =
  typeof DescribeSnapshotsListMessage.Type;

export const ReplicationGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReplicationGroupId: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      GlobalReplicationGroupInfo: Schema_optionalKey(
        GlobalReplicationGroupInfo,
      ),
      Status: Schema_optionalKey(Schema_String),
      PendingModifiedValues: Schema_optionalKey(
        ReplicationGroupPendingModifiedValues,
      ),
      MemberClusters: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "ClusterId", true),
      ),
      NodeGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(NodeGroup), "NodeGroup", true),
      ),
      SnapshottingClusterId: Schema_optionalKey(Schema_String),
      AutomaticFailover: Schema_optionalKey(AutomaticFailoverStatus),
      MultiAZ: Schema_optionalKey(MultiAZStatus),
      ConfigurationEndpoint: Schema_optionalKey(Endpoint),
      SnapshotRetentionLimit: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: Schema_optionalKey(Schema_String),
      ClusterEnabled: Schema_optionalKey(Schema_Boolean),
      CacheNodeType: Schema_optionalKey(Schema_String),
      AuthTokenEnabled: Schema_optionalKey(Schema_Boolean),
      AuthTokenLastModifiedDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TransitEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      AtRestEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      MemberClustersOutpostArns: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String),
          "ReplicationGroupOutpostArn",
          true,
        ),
      ),
      KmsKeyId: Schema_optionalKey(Schema_String),
      StorageEncryptionType: Schema_optionalKey(StorageEncryptionType),
      ARN: Schema_optionalKey(Schema_String),
      UserGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      LogDeliveryConfigurations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(LogDeliveryConfiguration),
          "LogDeliveryConfiguration",
          true,
        ),
      ),
      ReplicationGroupCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DataTiering: Schema_optionalKey(DataTieringStatus),
      AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      NetworkType: Schema_optionalKey(NetworkType),
      IpDiscovery: Schema_optionalKey(IpDiscovery),
      TransitEncryptionMode: Schema_optionalKey(TransitEncryptionMode),
      ClusterMode: Schema_optionalKey(ClusterMode),
      Engine: Schema_optionalKey(Schema_String),
      Durability: Schema_optionalKey(Durability),
      EffectiveDurability: Schema_optionalKey(EffectiveDurability),
    }).annotate({ identifier: "ReplicationGroup" }),
  ),
);

export type ReplicationGroup = typeof ReplicationGroup.Type;

export const CacheCluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheClusterId: Schema_optionalKey(Schema_String),
      ConfigurationEndpoint: Schema_optionalKey(Endpoint),
      ClientDownloadLandingPage: Schema_optionalKey(Schema_String),
      CacheNodeType: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      CacheClusterStatus: Schema_optionalKey(Schema_String),
      NumCacheNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      PreferredAvailabilityZone: Schema_optionalKey(Schema_String),
      PreferredOutpostArn: Schema_optionalKey(Schema_String),
      CacheClusterCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      PendingModifiedValues: Schema_optionalKey(PendingModifiedValues),
      NotificationConfiguration: Schema_optionalKey(NotificationConfiguration),
      CacheSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(CacheSecurityGroupMembership),
          "CacheSecurityGroup",
          true,
        ),
      ),
      CacheParameterGroup: Schema_optionalKey(CacheParameterGroupStatus),
      CacheSubnetGroupName: Schema_optionalKey(Schema_String),
      CacheNodes: Schema_optionalKey(
        awsXmlList(Schema_Array(CacheNode), "CacheNode", true),
      ),
      AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      SecurityGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(SecurityGroupMembership), "member", true),
      ),
      ReplicationGroupId: Schema_optionalKey(Schema_String),
      SnapshotRetentionLimit: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: Schema_optionalKey(Schema_String),
      AuthTokenEnabled: Schema_optionalKey(Schema_Boolean),
      AuthTokenLastModifiedDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TransitEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      AtRestEncryptionEnabled: Schema_optionalKey(Schema_Boolean),
      ARN: Schema_optionalKey(Schema_String),
      ReplicationGroupLogDeliveryEnabled: Schema_optionalKey(Schema_Boolean),
      LogDeliveryConfigurations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(LogDeliveryConfiguration),
          "LogDeliveryConfiguration",
          true,
        ),
      ),
      NetworkType: Schema_optionalKey(NetworkType),
      IpDiscovery: Schema_optionalKey(IpDiscovery),
      TransitEncryptionMode: Schema_optionalKey(TransitEncryptionMode),
    }).annotate({ identifier: "CacheCluster" }),
  ),
);

export type CacheCluster = typeof CacheCluster.Type;

export const CreateServerlessCacheResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ServerlessCache: Schema_optionalKey(ServerlessCache),
      }),
    ),
);

export type CreateServerlessCacheResponse =
  typeof CreateServerlessCacheResponse.Type;

export const DeleteServerlessCacheResponse = CreateServerlessCacheResponse;

export type DeleteServerlessCacheResponse =
  typeof DeleteServerlessCacheResponse.Type;

export const DescribeServerlessCachesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        NextToken: Schema_optionalKey(Schema_String),
        ServerlessCaches: Schema_optionalKey(
          awsXmlList(Schema_Array(ServerlessCache), "member", true),
        ),
      }),
    ),
  );

export type DescribeServerlessCachesResponse =
  typeof DescribeServerlessCachesResponse.Type;

export const ModifyServerlessCacheResponse = CreateServerlessCacheResponse;

export type ModifyServerlessCacheResponse =
  typeof ModifyServerlessCacheResponse.Type;

export const PrepareMigrationResponse = CreateServerlessCacheResponse;

export type PrepareMigrationResponse = typeof PrepareMigrationResponse.Type;

export const StopMigrationResponse = CreateServerlessCacheResponse;

export type StopMigrationResponse = typeof StopMigrationResponse.Type;

export const UpdateActionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      UpdateActions: Schema_optionalKey(
        awsXmlList(Schema_Array(UpdateAction), "UpdateAction", true),
      ),
    }),
  ),
);

export type UpdateActionsMessage = typeof UpdateActionsMessage.Type;

export const CompleteMigrationResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReplicationGroup: Schema_optionalKey(ReplicationGroup),
      ServerlessCache: Schema_optionalKey(ServerlessCache),
    }),
  ),
);

export type CompleteMigrationResponse = typeof CompleteMigrationResponse.Type;

export const CreateReplicationGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ReplicationGroup: Schema_optionalKey(ReplicationGroup),
      }),
    ),
);

export type CreateReplicationGroupResult =
  typeof CreateReplicationGroupResult.Type;

export const DecreaseReplicaCountResult = CreateReplicationGroupResult;

export type DecreaseReplicaCountResult = typeof DecreaseReplicaCountResult.Type;

export const DeleteReplicationGroupResult = CreateReplicationGroupResult;

export type DeleteReplicationGroupResult =
  typeof DeleteReplicationGroupResult.Type;

export const ReplicationGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      ReplicationGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(ReplicationGroup), "ReplicationGroup", true),
      ),
    }),
  ),
);

export type ReplicationGroupMessage = typeof ReplicationGroupMessage.Type;

export const IncreaseReplicaCountResult = CreateReplicationGroupResult;

export type IncreaseReplicaCountResult = typeof IncreaseReplicaCountResult.Type;

export const ModifyReplicationGroupResult = CreateReplicationGroupResult;

export type ModifyReplicationGroupResult =
  typeof ModifyReplicationGroupResult.Type;

export const ModifyReplicationGroupShardConfigurationResult =
  CreateReplicationGroupResult;

export type ModifyReplicationGroupShardConfigurationResult =
  typeof ModifyReplicationGroupShardConfigurationResult.Type;

export const StartMigrationResponse = CompleteMigrationResponse;

export type StartMigrationResponse = typeof StartMigrationResponse.Type;

export const TestFailoverResult = CreateReplicationGroupResult;

export type TestFailoverResult = typeof TestFailoverResult.Type;

export const TestMigrationResponse = CreateReplicationGroupResult;

export type TestMigrationResponse = typeof TestMigrationResponse.Type;

export const CreateCacheClusterResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CacheCluster: Schema_optionalKey(CacheCluster),
    }),
  ),
);

export type CreateCacheClusterResult = typeof CreateCacheClusterResult.Type;

export const DeleteCacheClusterResult = CreateCacheClusterResult;

export type DeleteCacheClusterResult = typeof DeleteCacheClusterResult.Type;

export const CacheClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      CacheClusters: Schema_optionalKey(
        awsXmlList(Schema_Array(CacheCluster), "CacheCluster", true),
      ),
    }),
  ),
);

export type CacheClusterMessage = typeof CacheClusterMessage.Type;

export const ModifyCacheClusterResult = CreateCacheClusterResult;

export type ModifyCacheClusterResult = typeof ModifyCacheClusterResult.Type;

export const RebootCacheClusterResult = CreateCacheClusterResult;

export type RebootCacheClusterResult = typeof RebootCacheClusterResult.Type;
