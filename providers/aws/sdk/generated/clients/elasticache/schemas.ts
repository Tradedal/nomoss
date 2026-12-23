// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isMaxCodePoints,
  isMaxLength,
  isMinLength,
  isPattern,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9\\-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

export const CacheClusterNotFoundFault = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      message: optionalKey(Schema_String),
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
    Struct({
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
    Struct({
      ReplicationGroupIds: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(20)),
          "member",
          true,
        ),
      ),
      CacheClusterIds: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(20)),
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
    Struct({
      ReplicationGroupId: optionalKey(Schema_String),
      ServerlessCacheName: optionalKey(Schema_String),
      Force: optionalKey(Schema_Boolean),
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
    Struct({
      GlobalReplicationGroupId: Schema_String,
      NodeGroupCount: Schema_Number.check(Schema_isFinite()),
      GlobalNodeGroupsToRemove: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "GlobalNodeGroupId", true),
      ),
      GlobalNodeGroupsToRetain: optionalKey(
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
  Struct({
    CacheClusterId: Schema_String,
    FinalSnapshotIdentifier: optionalKey(Schema_String),
  }),
);

export type DeleteCacheClusterMessage = typeof DeleteCacheClusterMessage.Type;

export const DeleteCacheParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CacheParameterGroupName: Schema_String,
    }),
  );

export type DeleteCacheParameterGroupMessage =
  typeof DeleteCacheParameterGroupMessage.Type;

export const DeleteCacheSecurityGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CacheSecurityGroupName: Schema_String,
    }),
);

export type DeleteCacheSecurityGroupMessage =
  typeof DeleteCacheSecurityGroupMessage.Type;

export const DeleteCacheSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CacheSubnetGroupName: Schema_String,
    }),
);

export type DeleteCacheSubnetGroupMessage =
  typeof DeleteCacheSubnetGroupMessage.Type;

export const CacheSubnetGroupInUse = CacheClusterNotFoundFault;

export type CacheSubnetGroupInUse = typeof CacheSubnetGroupInUse.Type;

export const DeleteGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalReplicationGroupId: Schema_String,
      RetainPrimaryReplicationGroup: Schema_Boolean,
    }),
  );

export type DeleteGlobalReplicationGroupMessage =
  typeof DeleteGlobalReplicationGroupMessage.Type;

export const DeleteReplicationGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReplicationGroupId: Schema_String,
      RetainPrimaryCluster: optionalKey(Schema_Boolean),
      FinalSnapshotIdentifier: optionalKey(Schema_String),
    }),
);

export type DeleteReplicationGroupMessage =
  typeof DeleteReplicationGroupMessage.Type;

export const DeleteServerlessCacheRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServerlessCacheName: Schema_String,
      FinalSnapshotName: optionalKey(Schema_String),
    }),
);

export type DeleteServerlessCacheRequest =
  typeof DeleteServerlessCacheRequest.Type;

export const DeleteServerlessCacheSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServerlessCacheSnapshotName: Schema_String,
    }),
  );

export type DeleteServerlessCacheSnapshotRequest =
  typeof DeleteServerlessCacheSnapshotRequest.Type;

export const DeleteSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    UserGroupId: Schema_String,
  }),
);

export type DeleteUserGroupMessage = typeof DeleteUserGroupMessage.Type;

export const DescribeCacheClustersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        CacheClusterId: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
        ShowCacheNodeInfo: optionalKey(Schema_Boolean),
        ShowCacheClustersNotInReplicationGroups: optionalKey(Schema_Boolean),
      }),
    ),
);

export type DescribeCacheClustersMessage =
  typeof DescribeCacheClustersMessage.Type;

export const DescribeCacheEngineVersionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Engine: optionalKey(Schema_String),
        EngineVersion: optionalKey(Schema_String),
        CacheParameterGroupFamily: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
        DefaultOnly: optionalKey(Schema_Boolean),
      }),
    ),
  );

export type DescribeCacheEngineVersionsMessage =
  typeof DescribeCacheEngineVersionsMessage.Type;

export const DescribeCacheParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        CacheParameterGroupName: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeCacheParameterGroupsMessage =
  typeof DescribeCacheParameterGroupsMessage.Type;

export const DescribeCacheParametersMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CacheParameterGroupName: Schema_String,
      Source: optionalKey(Schema_String),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
);

export type DescribeCacheParametersMessage =
  typeof DescribeCacheParametersMessage.Type;

export const DescribeCacheSecurityGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        CacheSecurityGroupName: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeCacheSecurityGroupsMessage =
  typeof DescribeCacheSecurityGroupsMessage.Type;

export const DescribeCacheSubnetGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        CacheSubnetGroupName: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeCacheSubnetGroupsMessage =
  typeof DescribeCacheSubnetGroupsMessage.Type;

export const DescribeEngineDefaultParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CacheParameterGroupFamily: Schema_String,
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  );

export type DescribeEngineDefaultParametersMessage =
  typeof DescribeEngineDefaultParametersMessage.Type;

export const DescribeGlobalReplicationGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        GlobalReplicationGroupId: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
        ShowMemberInfo: optionalKey(Schema_Boolean),
      }),
    ),
  );

export type DescribeGlobalReplicationGroupsMessage =
  typeof DescribeGlobalReplicationGroupsMessage.Type;

export const DescribeReplicationGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReplicationGroupId: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeReplicationGroupsMessage =
  typeof DescribeReplicationGroupsMessage.Type;

export const DescribeReservedCacheNodesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReservedCacheNodeId: optionalKey(Schema_String),
        ReservedCacheNodesOfferingId: optionalKey(Schema_String),
        CacheNodeType: optionalKey(Schema_String),
        Duration: optionalKey(Schema_String),
        ProductDescription: optionalKey(Schema_String),
        OfferingType: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeReservedCacheNodesMessage =
  typeof DescribeReservedCacheNodesMessage.Type;

export const DescribeReservedCacheNodesOfferingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReservedCacheNodesOfferingId: optionalKey(Schema_String),
        CacheNodeType: optionalKey(Schema_String),
        Duration: optionalKey(Schema_String),
        ProductDescription: optionalKey(Schema_String),
        OfferingType: optionalKey(Schema_String),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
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
      Struct({
        ServerlessCacheName: optionalKey(Schema_String),
        ServerlessCacheSnapshotName: optionalKey(Schema_String),
        SnapshotType: optionalKey(Schema_String),
        NextToken: optionalKey(Schema_String),
        MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
  );

export type DescribeServerlessCacheSnapshotsRequest =
  typeof DescribeServerlessCacheSnapshotsRequest.Type;

export const DescribeServerlessCachesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ServerlessCacheName: optionalKey(Schema_String),
        MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
        NextToken: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeServerlessCachesRequest =
  typeof DescribeServerlessCachesRequest.Type;

export const DescribeSnapshotsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicationGroupId: optionalKey(Schema_String),
      CacheClusterId: optionalKey(Schema_String),
      SnapshotName: optionalKey(Schema_String),
      SnapshotSource: optionalKey(Schema_String),
      Marker: optionalKey(Schema_String),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      ShowNodeGroupConfig: optionalKey(Schema_Boolean),
    }),
  ),
);

export type DescribeSnapshotsMessage = typeof DescribeSnapshotsMessage.Type;

export const DescribeUserGroupsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserGroupId: optionalKey(Schema_String),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeUserGroupsMessage = typeof DescribeUserGroupsMessage.Type;

export const DisassociateGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalReplicationGroupId: Schema_String,
      ReplicationGroupId: Schema_String,
      ReplicationGroupRegion: Schema_String,
    }),
  );

export type DisassociateGlobalReplicationGroupMessage =
  typeof DisassociateGlobalReplicationGroupMessage.Type;

export const ExportServerlessCacheSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServerlessCacheSnapshotName: Schema_String,
      S3BucketName: Schema_String,
    }),
  );

export type ExportServerlessCacheSnapshotRequest =
  typeof ExportServerlessCacheSnapshotRequest.Type;

export const FailoverGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
      Struct({
        CacheClusterId: optionalKey(Schema_String),
        ReplicationGroupId: optionalKey(Schema_String),
      }),
    ),
  );

export type ListAllowedNodeTypeModificationsMessage =
  typeof ListAllowedNodeTypeModificationsMessage.Type;

export const AllowedNodeTypeModificationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ScaleUpModifications: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        ScaleDownModifications: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }),
    ),
  );

export type AllowedNodeTypeModificationsMessage =
  typeof AllowedNodeTypeModificationsMessage.Type;

export const ListTagsForResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceName: Schema_String,
  }),
);

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessage.Type;

export const CacheParameterGroupNameMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        CacheParameterGroupName: optionalKey(Schema_String),
      }),
    ),
);

export type CacheParameterGroupNameMessage =
  typeof CacheParameterGroupNameMessage.Type;

export const ModifyCacheSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CacheSubnetGroupName: Schema_String,
      CacheSubnetGroupDescription: optionalKey(Schema_String),
      SubnetIds: optionalKey(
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
    Struct({
      GlobalReplicationGroupId: Schema_String,
      ApplyImmediately: Schema_Boolean,
      CacheNodeType: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      CacheParameterGroupName: optionalKey(Schema_String),
      GlobalReplicationGroupDescription: optionalKey(Schema_String),
      AutomaticFailoverEnabled: optionalKey(Schema_Boolean),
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
    Struct({
      GlobalReplicationGroupId: Schema_String,
      ApplyImmediately: Schema_Boolean,
    }),
  );

export type RebalanceSlotsInGlobalReplicationGroupMessage =
  typeof RebalanceSlotsInGlobalReplicationGroupMessage.Type;

export const RebootCacheClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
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
  Struct({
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
    Struct({
      Key: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const UnprocessedUpdateAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicationGroupId: optionalKey(Schema_String),
      CacheClusterId: optionalKey(Schema_String),
      ServiceUpdateName: optionalKey(Schema_String),
      ErrorType: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "UnprocessedUpdateAction" }),
  ),
);

export type UnprocessedUpdateAction = typeof UnprocessedUpdateAction.Type;

export const AZMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("single-az"), Literal("cross-az")]).annotate({
    identifier: "AZMode",
  }),
);

export type AZMode = typeof AZMode.Type;

export const OutpostMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("single-outpost"), Literal("cross-outpost")]).annotate({
    identifier: "OutpostMode",
  }),
);

export type OutpostMode = typeof OutpostMode.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6"), Literal("dual_stack")]).annotate({
    identifier: "NetworkType",
  }),
);

export type NetworkType = typeof NetworkType.Type;

export const IpDiscovery = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "IpDiscovery",
  }),
);

export type IpDiscovery = typeof IpDiscovery.Type;

export const CacheParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CacheParameterGroupName: optionalKey(Schema_String),
      CacheParameterGroupFamily: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      IsGlobal: optionalKey(Schema_Boolean),
      ARN: optionalKey(Schema_String),
    }).annotate({ identifier: "CacheParameterGroup" }),
  ),
);

export type CacheParameterGroup = typeof CacheParameterGroup.Type;

export const UserGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern.annotate({ identifier: "UserGroupId" }),
  ),
);

export type UserGroupId = typeof UserGroupId.Type;

export const TransitEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("preferred"), Literal("required")]).annotate({
    identifier: "TransitEncryptionMode",
  }),
);

export type TransitEncryptionMode = typeof TransitEncryptionMode.Type;

export const ClusterMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enabled"),
    Literal("disabled"),
    Literal("compatible"),
  ]).annotate({ identifier: "ClusterMode" }),
);

export type ClusterMode = typeof ClusterMode.Type;

export const Durability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("default"),
    Literal("async"),
    Literal("sync"),
    Literal("disabled"),
  ]).annotate({ identifier: "Durability" }),
);

export type Durability = typeof Durability.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("vpc"), Literal("public")]).annotate({
    identifier: "ConnectionType",
  }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const UserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern.annotate({ identifier: "UserId" }),
  ),
);

export type UserId = typeof UserId.Type;

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "UserName" })),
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
    Struct({
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      CacheParameterGroupFamily: optionalKey(Schema_String),
      CacheEngineDescription: optionalKey(Schema_String),
      CacheEngineVersionDescription: optionalKey(Schema_String),
    }).annotate({ identifier: "CacheEngineVersion" }),
  ),
);

export type CacheEngineVersion = typeof CacheEngineVersion.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("cache-cluster"),
    Literal("cache-parameter-group"),
    Literal("cache-security-group"),
    Literal("cache-subnet-group"),
    Literal("replication-group"),
    Literal("serverless-cache"),
    Literal("serverless-cache-snapshot"),
    Literal("user"),
    Literal("user-group"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const ServiceUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("cancelled"),
    Literal("expired"),
  ]).annotate({ identifier: "ServiceUpdateStatus" }),
);

export type ServiceUpdateStatus = typeof ServiceUpdateStatus.Type;

export const TimeRangeFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "TimeRangeFilter" }),
  ),
);

export type TimeRangeFilter = typeof TimeRangeFilter.Type;

export const UpdateActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("not-applied"),
    Literal("waiting-to-start"),
    Literal("in-progress"),
    Literal("stopping"),
    Literal("stopped"),
    Literal("complete"),
    Literal("scheduling"),
    Literal("scheduled"),
    Literal("not-applicable"),
  ]).annotate({ identifier: "UpdateActionStatus" }),
);

export type UpdateActionStatus = typeof UpdateActionStatus.Type;

export const AuthTokenUpdateStrategyType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("SET"), Literal("ROTATE"), Literal("DELETE")]).annotate({
      identifier: "AuthTokenUpdateStrategyType",
    }),
);

export type AuthTokenUpdateStrategyType =
  typeof AuthTokenUpdateStrategyType.Type;

export const ScaleConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ScalePercentage: optionalKey(Schema_Number.check(Schema_isFinite())),
      ScaleIntervalMinutes: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ScaleConfig" }),
  ),
);

export type ScaleConfig = typeof ScaleConfig.Type;

export const ParameterNameValue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterName: optionalKey(Schema_String),
      ParameterValue: optionalKey(Schema_String),
    }).annotate({ identifier: "ParameterNameValue" }),
  ),
);

export type ParameterNameValue = typeof ParameterNameValue.Type;

export const AllowedNodeGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4),
    schemaPattern_4.annotate({ identifier: "AllowedNodeGroupId" }),
  ),
);

export type AllowedNodeGroupId = typeof AllowedNodeGroupId.Type;

export const CustomerNodeEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Address: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "CustomerNodeEndpoint" }),
  ),
);

export type CustomerNodeEndpoint = typeof CustomerNodeEndpoint.Type;

export const EC2SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(Schema_String),
      EC2SecurityGroupName: optionalKey(Schema_String),
      EC2SecurityGroupOwnerId: optionalKey(Schema_String),
    }).annotate({ identifier: "EC2SecurityGroup" }),
  ),
);

export type EC2SecurityGroup = typeof EC2SecurityGroup.Type;

export const GlobalReplicationGroupInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      GlobalReplicationGroupId: optionalKey(Schema_String),
      GlobalReplicationGroupMemberRole: optionalKey(Schema_String),
    }).annotate({ identifier: "GlobalReplicationGroupInfo" }),
  ),
);

export type GlobalReplicationGroupInfo = typeof GlobalReplicationGroupInfo.Type;

export const AutomaticFailoverStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enabled"),
    Literal("disabled"),
    Literal("enabling"),
    Literal("disabling"),
  ]).annotate({ identifier: "AutomaticFailoverStatus" }),
);

export type AutomaticFailoverStatus = typeof AutomaticFailoverStatus.Type;

export const MultiAZStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "MultiAZStatus",
  }),
);

export type MultiAZStatus = typeof MultiAZStatus.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Address: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const StorageEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("none"),
    Literal("sse-elasticache"),
    Literal("sse-kms"),
  ]).annotate({ identifier: "StorageEncryptionType" }),
);

export type StorageEncryptionType = typeof StorageEncryptionType.Type;

export const DataTieringStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "DataTieringStatus",
  }),
);

export type DataTieringStatus = typeof DataTieringStatus.Type;

export const EffectiveDurability = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("async"), Literal("sync"), Literal("disabled")]).annotate({
    identifier: "EffectiveDurability",
  }),
);

export type EffectiveDurability = typeof EffectiveDurability.Type;

export const ServerlessCacheConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ServerlessCacheName: optionalKey(Schema_String),
        Engine: optionalKey(Schema_String),
        MajorEngineVersion: optionalKey(Schema_String),
      }).annotate({ identifier: "ServerlessCacheConfiguration" }),
    ),
);

export type ServerlessCacheConfiguration =
  typeof ServerlessCacheConfiguration.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("slow-log"), Literal("engine-log")]).annotate({
    identifier: "LogType",
  }),
);

export type LogType = typeof LogType.Type;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("cloudwatch-logs"), Literal("kinesis-firehose")]).annotate({
    identifier: "DestinationType",
  }),
);

export type DestinationType = typeof DestinationType.Type;

export const LogFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("text"), Literal("json")]).annotate({
    identifier: "LogFormat",
  }),
);

export type LogFormat = typeof LogFormat.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TopicArn: optionalKey(Schema_String),
      TopicStatus: optionalKey(Schema_String),
    }).annotate({ identifier: "NotificationConfiguration" }),
  ),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const CacheSecurityGroupMembership = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        CacheSecurityGroupName: optionalKey(Schema_String),
        Status: optionalKey(Schema_String),
      }).annotate({ identifier: "CacheSecurityGroupMembership" }),
    ),
);

export type CacheSecurityGroupMembership =
  typeof CacheSecurityGroupMembership.Type;

export const CacheParameterGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CacheParameterGroupName: optionalKey(Schema_String),
      ParameterApplyStatus: optionalKey(Schema_String),
      CacheNodeIdsToReboot: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "CacheNodeId", true),
      ),
    }).annotate({ identifier: "CacheParameterGroupStatus" }),
  ),
);

export type CacheParameterGroupStatus = typeof CacheParameterGroupStatus.Type;

export const SecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SecurityGroupId: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
    }).annotate({ identifier: "SecurityGroupMembership" }),
  ),
);

export type SecurityGroupMembership = typeof SecurityGroupMembership.Type;

export const GlobalNodeGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      GlobalNodeGroupId: optionalKey(Schema_String),
      Slots: optionalKey(Schema_String),
    }).annotate({ identifier: "GlobalNodeGroup" }),
  ),
);

export type GlobalNodeGroup = typeof GlobalNodeGroup.Type;

export const ECPUPerSecond = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Maximum: optionalKey(Schema_Number.check(Schema_isFinite())),
      Minimum: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ECPUPerSecond" }),
  ),
);

export type ECPUPerSecond = typeof ECPUPerSecond.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("dynamodb").annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const InputAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("password"),
    Literal("no-password-required"),
    Literal("iam"),
  ]).annotate({ identifier: "InputAuthenticationType" }),
);

export type InputAuthenticationType = typeof InputAuthenticationType.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("password"), Literal("no-password"), Literal("iam")]).annotate(
    { identifier: "AuthenticationType" },
  ),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const ChangeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("immediate"), Literal("requires-reboot")]).annotate({
    identifier: "ChangeType",
  }),
);

export type ChangeType = typeof ChangeType.Type;

export const CacheNodeTypeSpecificValue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CacheNodeType: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "CacheNodeTypeSpecificValue" }),
  ),
);

export type CacheNodeTypeSpecificValue = typeof CacheNodeTypeSpecificValue.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RecurringChargeAmount: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RecurringChargeFrequency: optionalKey(Schema_String),
    }).annotate({ identifier: "RecurringCharge" }),
  ),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const ServiceUpdateSeverity = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("critical"),
    Literal("important"),
    Literal("medium"),
    Literal("low"),
  ]).annotate({ identifier: "ServiceUpdateSeverity" }),
);

export type ServiceUpdateSeverity = typeof ServiceUpdateSeverity.Type;

export const ServiceUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Literal("security-update").annotate({ identifier: "ServiceUpdateType" }),
);

export type ServiceUpdateType = typeof ServiceUpdateType.Type;

export const SlaMet = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("yes"), Literal("no"), Literal("n/a")]).annotate({
    identifier: "SlaMet",
  }),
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
    Struct({
      SecretArn: optionalKey(Schema_String),
    }).annotate({ identifier: "SecretManagerAuthConfig" }),
  ),
);

export type SecretManagerAuthConfig = typeof SecretManagerAuthConfig.Type;

export const TlsMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("none"), Literal("verify-ca")]).annotate({
    identifier: "TlsMode",
  }),
);

export type TlsMode = typeof TlsMode.Type;

export const PendingAutomaticFailoverStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("enabled"), Literal("disabled")]).annotate({
      identifier: "PendingAutomaticFailoverStatus",
    }),
);

export type PendingAutomaticFailoverStatus =
  typeof PendingAutomaticFailoverStatus.Type;

export const AuthTokenUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SETTING"), Literal("ROTATING")]).annotate({
    identifier: "AuthTokenUpdateStatus",
  }),
);

export type AuthTokenUpdateStatus = typeof AuthTokenUpdateStatus.Type;

export const LogDeliveryConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("active"),
      Literal("enabling"),
      Literal("modifying"),
      Literal("disabling"),
      Literal("error"),
    ]).annotate({ identifier: "LogDeliveryConfigurationStatus" }),
);

export type LogDeliveryConfigurationStatus =
  typeof LogDeliveryConfigurationStatus.Type;

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enabled"),
    Literal("disabled"),
    Literal("enabling"),
    Literal("disabling"),
    Literal("failed"),
  ]).annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = typeof IntegrationStatus.Type;

export const CloudWatchLogsDestinationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        LogGroup: optionalKey(Schema_String),
      }).annotate({ identifier: "CloudWatchLogsDestinationDetails" }),
    ),
  );

export type CloudWatchLogsDestinationDetails =
  typeof CloudWatchLogsDestinationDetails.Type;

export const KinesisFirehoseDestinationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DeliveryStream: optionalKey(Schema_String),
      }).annotate({ identifier: "KinesisFirehoseDestinationDetails" }),
    ),
  );

export type KinesisFirehoseDestinationDetails =
  typeof KinesisFirehoseDestinationDetails.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const SubnetOutpost = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SubnetOutpostArn: optionalKey(Schema_String),
    }).annotate({ identifier: "SubnetOutpost" }),
  ),
);

export type SubnetOutpost = typeof SubnetOutpost.Type;

export const DataStorageUnit = /* @__PURE__ */ initializeSchema(() =>
  Literal("GB").annotate({ identifier: "DataStorageUnit" }),
);

export type DataStorageUnit = typeof DataStorageUnit.Type;

export const NodeUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("not-applied"),
    Literal("waiting-to-start"),
    Literal("in-progress"),
    Literal("stopping"),
    Literal("stopped"),
    Literal("complete"),
  ]).annotate({ identifier: "NodeUpdateStatus" }),
);

export type NodeUpdateStatus = typeof NodeUpdateStatus.Type;

export const NodeUpdateInitiatedBy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("system"), Literal("customer")]).annotate({
    identifier: "NodeUpdateInitiatedBy",
  }),
);

export type NodeUpdateInitiatedBy = typeof NodeUpdateInitiatedBy.Type;

export const SlotMigration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ProgressPercentage: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "SlotMigration" }),
  ),
);

export type SlotMigration = typeof SlotMigration.Type;

export const AddTagsToResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceName: Schema_String,
    Tags: awsXmlList(Schema_Array(Tag), "Tag", true),
  }),
);

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessage.Type;

export const TagListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type TagListMessage = typeof TagListMessage.Type;

export const CopyServerlessCacheSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceServerlessCacheSnapshotName: Schema_String,
      TargetServerlessCacheSnapshotName: Schema_String,
      KmsKeyId: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CopyServerlessCacheSnapshotRequest =
  typeof CopyServerlessCacheSnapshotRequest.Type;

export const CopySnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceSnapshotName: Schema_String,
    TargetSnapshotName: Schema_String,
    TargetBucket: optionalKey(Schema_String),
    KmsKeyId: optionalKey(Schema_String),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CopySnapshotMessage = typeof CopySnapshotMessage.Type;

export const CreateCacheParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CacheParameterGroupName: Schema_String,
      CacheParameterGroupFamily: Schema_String,
      Description: Schema_String,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateCacheParameterGroupMessage =
  typeof CreateCacheParameterGroupMessage.Type;

export const CreateCacheSecurityGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CacheSecurityGroupName: Schema_String,
      Description: Schema_String,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateCacheSecurityGroupMessage =
  typeof CreateCacheSecurityGroupMessage.Type;

export const CreateCacheSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CacheSubnetGroupName: Schema_String,
      CacheSubnetGroupDescription: Schema_String,
      SubnetIds: awsXmlList(
        Schema_Array(Schema_String),
        "SubnetIdentifier",
        true,
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateCacheSubnetGroupMessage =
  typeof CreateCacheSubnetGroupMessage.Type;

export const CreateGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalReplicationGroupIdSuffix: Schema_String,
      GlobalReplicationGroupDescription: optionalKey(Schema_String),
      PrimaryReplicationGroupId: Schema_String,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateGlobalReplicationGroupMessage =
  typeof CreateGlobalReplicationGroupMessage.Type;

export const CreateServerlessCacheSnapshotRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServerlessCacheSnapshotName: Schema_String,
      ServerlessCacheName: Schema_String,
      KmsKeyId: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateServerlessCacheSnapshotRequest =
  typeof CreateServerlessCacheSnapshotRequest.Type;

export const CreateSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplicationGroupId: optionalKey(Schema_String),
    CacheClusterId: optionalKey(Schema_String),
    SnapshotName: Schema_String,
    KmsKeyId: optionalKey(Schema_String),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateSnapshotMessage = typeof CreateSnapshotMessage.Type;

export const PurchaseReservedCacheNodesOfferingMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedCacheNodesOfferingId: Schema_String,
      ReservedCacheNodeId: optionalKey(Schema_String),
      CacheNodeCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type PurchaseReservedCacheNodesOfferingMessage =
  typeof PurchaseReservedCacheNodesOfferingMessage.Type;

export const CreateCacheParameterGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        CacheParameterGroup: optionalKey(CacheParameterGroup),
      }),
    ),
);

export type CreateCacheParameterGroupResult =
  typeof CreateCacheParameterGroupResult.Type;

export const CacheParameterGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(Schema_String),
        CacheParameterGroups: optionalKey(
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
    Struct({
      UserGroupIdsToAdd: optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      UserGroupIdsToRemove: optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
    }).annotate({ identifier: "UserGroupsUpdateStatus" }),
  ),
);

export type UserGroupsUpdateStatus = typeof UserGroupsUpdateStatus.Type;

export const DeleteUserMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserId: UserId,
  }),
);

export type DeleteUserMessage = typeof DeleteUserMessage.Type;

export const UserGroupPendingChanges = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserIdsToRemove: optionalKey(
        awsXmlList(Schema_Array(UserId), "member", true),
      ),
      UserIdsToAdd: optionalKey(
        awsXmlList(Schema_Array(UserId), "member", true),
      ),
    }).annotate({ identifier: "UserGroupPendingChanges" }),
  ),
);

export type UserGroupPendingChanges = typeof UserGroupPendingChanges.Type;

export const CreateUserGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserGroupId: Schema_String,
    Engine: EngineType,
    UserIds: optionalKey(
      awsXmlList(Schema_Array(UserId).check(isMinLength(1)), "member", true),
    ),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateUserGroupMessage = typeof CreateUserGroupMessage.Type;

export const ModifyUserGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserGroupId: Schema_String,
    UserIdsToAdd: optionalKey(
      awsXmlList(Schema_Array(UserId).check(isMinLength(1)), "member", true),
    ),
    UserIdsToRemove: optionalKey(
      awsXmlList(Schema_Array(UserId).check(isMinLength(1)), "member", true),
    ),
    Engine: optionalKey(EngineType),
  }),
);

export type ModifyUserGroupMessage = typeof ModifyUserGroupMessage.Type;

export const CacheEngineVersionMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      CacheEngineVersions: optionalKey(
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
    Struct({
      SourceIdentifier: optionalKey(Schema_String),
      SourceType: optionalKey(SourceType),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourceIdentifier: optionalKey(Schema_String),
      SourceType: optionalKey(SourceType),
      Message: optionalKey(Schema_String),
      Date: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "Event" }),
  ),
);

export type Event = typeof Event.Type;

export const DescribeServiceUpdatesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ServiceUpdateName: optionalKey(Schema_String),
        ServiceUpdateStatus: optionalKey(
          awsXmlList(
            Schema_Array(ServiceUpdateStatus).check(
              isMinLength(0),
              isMaxLength(3),
            ),
            "member",
            true,
          ),
        ),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeServiceUpdatesMessage =
  typeof DescribeServiceUpdatesMessage.Type;

export const DescribeUpdateActionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ServiceUpdateName: optionalKey(Schema_String),
        ReplicationGroupIds: optionalKey(
          awsXmlList(
            Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(20)),
            "member",
            true,
          ),
        ),
        CacheClusterIds: optionalKey(
          awsXmlList(
            Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(20)),
            "member",
            true,
          ),
        ),
        Engine: optionalKey(Schema_String),
        ServiceUpdateStatus: optionalKey(
          awsXmlList(
            Schema_Array(ServiceUpdateStatus).check(
              isMinLength(0),
              isMaxLength(3),
            ),
            "member",
            true,
          ),
        ),
        ServiceUpdateTimeRange: optionalKey(TimeRangeFilter),
        UpdateActionStatus: optionalKey(
          awsXmlList(
            Schema_Array(UpdateActionStatus).check(
              isMinLength(0),
              isMaxLength(9),
            ),
            "member",
            true,
          ),
        ),
        ShowNodeLevelUpdateStatus: optionalKey(Schema_Boolean),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeUpdateActionsMessage =
  typeof DescribeUpdateActionsMessage.Type;

export const ProcessedUpdateAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicationGroupId: optionalKey(Schema_String),
      CacheClusterId: optionalKey(Schema_String),
      ServiceUpdateName: optionalKey(Schema_String),
      UpdateActionStatus: optionalKey(UpdateActionStatus),
    }).annotate({ identifier: "ProcessedUpdateAction" }),
  ),
);

export type ProcessedUpdateAction = typeof ProcessedUpdateAction.Type;

export const ModifyCacheParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      CacheParameterGroupName: Schema_String,
      ResetAllParameters: optionalKey(Schema_Boolean),
      ParameterNameValues: optionalKey(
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
  Struct({
    ReplicationGroupId: Schema_String,
    NodeGroupId: AllowedNodeGroupId,
  }),
);

export type TestFailoverMessage = typeof TestFailoverMessage.Type;

export const NodeGroupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NodeGroupId: optionalKey(AllowedNodeGroupId),
      Slots: optionalKey(Schema_String),
      ReplicaCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      PrimaryAvailabilityZone: optionalKey(Schema_String),
      ReplicaAvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      PrimaryOutpostArn: optionalKey(Schema_String),
      ReplicaOutpostArns: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "OutpostArn", true),
      ),
    }).annotate({ identifier: "NodeGroupConfiguration" }),
  ),
);

export type NodeGroupConfiguration = typeof NodeGroupConfiguration.Type;

export const ConfigureShard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NodeGroupId: AllowedNodeGroupId,
    NewReplicaCount: Schema_Number.check(Schema_isFinite()),
    PreferredAvailabilityZones: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String),
        "PreferredAvailabilityZone",
        true,
      ),
    ),
    PreferredOutpostArns: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "PreferredOutpostArn", true),
    ),
  }).annotate({ identifier: "ConfigureShard" }),
);

export type ConfigureShard = typeof ConfigureShard.Type;

export const ReshardingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NodeGroupId: optionalKey(AllowedNodeGroupId),
      PreferredAvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
    }).annotate({ identifier: "ReshardingConfiguration" }),
  ),
);

export type ReshardingConfiguration = typeof ReshardingConfiguration.Type;

export const StartMigrationMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ServerlessCacheName: optionalKey(Schema_String),
      ReplicationGroupId: optionalKey(Schema_String),
      CustomerNodeEndpointList: optionalKey(
        awsXmlList(Schema_Array(CustomerNodeEndpoint), "member", true),
      ),
      AutoCutover: optionalKey(Schema_Boolean),
      ClearTargetCacheData: optionalKey(Schema_Boolean),
    }),
  ),
);

export type StartMigrationMessage = typeof StartMigrationMessage.Type;

export const TestMigrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      OwnerId: optionalKey(Schema_String),
      CacheSecurityGroupName: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      EC2SecurityGroups: optionalKey(
        awsXmlList(Schema_Array(EC2SecurityGroup), "EC2SecurityGroup", true),
      ),
      ARN: optionalKey(Schema_String),
    }).annotate({ identifier: "CacheSecurityGroup" }),
  ),
);

export type CacheSecurityGroup = typeof CacheSecurityGroup.Type;

export const GlobalReplicationGroupMember = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ReplicationGroupId: optionalKey(Schema_String),
        ReplicationGroupRegion: optionalKey(Schema_String),
        Role: optionalKey(Schema_String),
        AutomaticFailover: optionalKey(AutomaticFailoverStatus),
        Status: optionalKey(Schema_String),
      }).annotate({ identifier: "GlobalReplicationGroupMember" }),
    ),
);

export type GlobalReplicationGroupMember =
  typeof GlobalReplicationGroupMember.Type;

export const MigrationSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(Schema_String),
      MigrationEndpoint: optionalKey(Endpoint),
      CutoverMode: optionalKey(Schema_String),
    }).annotate({ identifier: "MigrationSummary" }),
  ),
);

export type MigrationSummary = typeof MigrationSummary.Type;

export const CacheNode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CacheNodeId: optionalKey(Schema_String),
      CacheNodeStatus: optionalKey(Schema_String),
      CacheNodeCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Endpoint: optionalKey(Endpoint),
      ParameterGroupStatus: optionalKey(Schema_String),
      SourceCacheNodeId: optionalKey(Schema_String),
      CustomerAvailabilityZone: optionalKey(Schema_String),
      CustomerOutpostArn: optionalKey(Schema_String),
    }).annotate({ identifier: "CacheNode" }),
  ),
);

export type CacheNode = typeof CacheNode.Type;

export const NodeGroupMember = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CacheClusterId: optionalKey(Schema_String),
      CacheNodeId: optionalKey(Schema_String),
      ReadEndpoint: optionalKey(Endpoint),
      PreferredAvailabilityZone: optionalKey(Schema_String),
      PreferredOutpostArn: optionalKey(Schema_String),
      CurrentRole: optionalKey(Schema_String),
    }).annotate({ identifier: "NodeGroupMember" }),
  ),
);

export type NodeGroupMember = typeof NodeGroupMember.Type;

export const ServerlessCacheSnapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ServerlessCacheSnapshotName: optionalKey(Schema_String),
      ARN: optionalKey(Schema_String),
      KmsKeyId: optionalKey(Schema_String),
      SnapshotType: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ExpiryTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      BytesUsedForCache: optionalKey(Schema_String),
      ServerlessCacheConfiguration: optionalKey(ServerlessCacheConfiguration),
    }).annotate({ identifier: "ServerlessCacheSnapshot" }),
  ),
);

export type ServerlessCacheSnapshot = typeof ServerlessCacheSnapshot.Type;

export const IntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IntegrationType: optionalKey(IntegrationType),
    }).annotate({ identifier: "IntegrationRequest" }),
  ),
);

export type IntegrationRequest = typeof IntegrationRequest.Type;

export const AuthenticationMode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(InputAuthenticationType),
      Passwords: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String).check(isMinLength(1)),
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
    Struct({
      Type: optionalKey(AuthenticationType),
      PasswordCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Authentication" }),
  ),
);

export type Authentication = typeof Authentication.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterName: optionalKey(Schema_String),
      ParameterValue: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      Source: optionalKey(Schema_String),
      DataType: optionalKey(Schema_String),
      AllowedValues: optionalKey(Schema_String),
      IsModifiable: optionalKey(Schema_Boolean),
      MinimumEngineVersion: optionalKey(Schema_String),
      ChangeType: optionalKey(ChangeType),
    }).annotate({ identifier: "Parameter" }),
  ),
);

export type Parameter = typeof Parameter.Type;

export const CacheNodeTypeSpecificParameter = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ParameterName: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        Source: optionalKey(Schema_String),
        DataType: optionalKey(Schema_String),
        AllowedValues: optionalKey(Schema_String),
        IsModifiable: optionalKey(Schema_Boolean),
        MinimumEngineVersion: optionalKey(Schema_String),
        CacheNodeTypeSpecificValues: optionalKey(
          awsXmlList(
            Schema_Array(CacheNodeTypeSpecificValue),
            "CacheNodeTypeSpecificValue",
            true,
          ),
        ),
        ChangeType: optionalKey(ChangeType),
      }).annotate({ identifier: "CacheNodeTypeSpecificParameter" }),
    ),
);

export type CacheNodeTypeSpecificParameter =
  typeof CacheNodeTypeSpecificParameter.Type;

export const ReservedCacheNode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReservedCacheNodeId: optionalKey(Schema_String),
      ReservedCacheNodesOfferingId: optionalKey(Schema_String),
      CacheNodeType: optionalKey(Schema_String),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      FixedPrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UsagePrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CacheNodeCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ProductDescription: optionalKey(Schema_String),
      OfferingType: optionalKey(Schema_String),
      State: optionalKey(Schema_String),
      RecurringCharges: optionalKey(
        awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
      ),
      ReservationARN: optionalKey(Schema_String),
    }).annotate({ identifier: "ReservedCacheNode" }),
  ),
);

export type ReservedCacheNode = typeof ReservedCacheNode.Type;

export const ReservedCacheNodesOffering = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReservedCacheNodesOfferingId: optionalKey(Schema_String),
      CacheNodeType: optionalKey(Schema_String),
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      FixedPrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UsagePrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ProductDescription: optionalKey(Schema_String),
      OfferingType: optionalKey(Schema_String),
      RecurringCharges: optionalKey(
        awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
      ),
    }).annotate({ identifier: "ReservedCacheNodesOffering" }),
  ),
);

export type ReservedCacheNodesOffering = typeof ReservedCacheNodesOffering.Type;

export const ServiceUpdate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ServiceUpdateName: optionalKey(Schema_String),
      ServiceUpdateReleaseDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateEndDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateSeverity: optionalKey(ServiceUpdateSeverity),
      ServiceUpdateRecommendedApplyByDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateStatus: optionalKey(ServiceUpdateStatus),
      ServiceUpdateDescription: optionalKey(Schema_String),
      ServiceUpdateType: optionalKey(ServiceUpdateType),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      AutoUpdateAfterRecommendedApplyByDate: optionalKey(Schema_Boolean),
      EstimatedUpdateTime: optionalKey(Schema_String),
    }).annotate({ identifier: "ServiceUpdate" }),
  ),
);

export type ServiceUpdate = typeof ServiceUpdate.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: FilterName,
    Values: awsXmlList(
      Schema_Array(FilterValue).check(isMinLength(1)),
      "member",
      true,
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const SourceAuthenticationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        SecretManagerConfig: optionalKey(SecretManagerAuthConfig),
      }).annotate({ identifier: "SourceAuthenticationConfiguration" }),
    ),
  );

export type SourceAuthenticationConfiguration =
  typeof SourceAuthenticationConfiguration.Type;

export const SourceTlsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourceTlsMode: optionalKey(TlsMode),
      SourceTlsCertificate: optionalKey(Schema_String),
    }).annotate({ identifier: "SourceTlsConfiguration" }),
  ),
);

export type SourceTlsConfiguration = typeof SourceTlsConfiguration.Type;

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IntegrationType: optionalKey(IntegrationType),
      Status: optionalKey(IntegrationStatus),
    }).annotate({ identifier: "Integration" }),
  ),
);

export type Integration = typeof Integration.Type;

export const DestinationDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CloudWatchLogsDetails: optionalKey(CloudWatchLogsDestinationDetails),
      KinesisFirehoseDetails: optionalKey(KinesisFirehoseDestinationDetails),
    }).annotate({ identifier: "DestinationDetails" }),
  ),
);

export type DestinationDetails = typeof DestinationDetails.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SubnetIdentifier: optionalKey(Schema_String),
      SubnetAvailabilityZone: optionalKey(AvailabilityZone),
      SubnetOutpost: optionalKey(SubnetOutpost),
      SupportedNetworkTypes: optionalKey(
        awsXmlList(Schema_Array(NetworkType), "member", true),
      ),
    }).annotate({ identifier: "Subnet" }),
  ),
);

export type Subnet = typeof Subnet.Type;

export const DataStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Maximum: optionalKey(Schema_Number.check(Schema_isFinite())),
    Minimum: optionalKey(Schema_Number.check(Schema_isFinite())),
    Unit: DataStorageUnit,
  }).annotate({ identifier: "DataStorage" }),
);

export type DataStorage = typeof DataStorage.Type;

export const CacheNodeUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CacheNodeId: optionalKey(Schema_String),
      NodeUpdateStatus: optionalKey(NodeUpdateStatus),
      NodeDeletionDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NodeUpdateStartDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NodeUpdateEndDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NodeUpdateInitiatedBy: optionalKey(NodeUpdateInitiatedBy),
      NodeUpdateInitiatedDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NodeUpdateStatusModifiedDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "CacheNodeUpdateStatus" }),
  ),
);

export type CacheNodeUpdateStatus = typeof CacheNodeUpdateStatus.Type;

export const NodeGroupMemberUpdateStatus = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        CacheClusterId: optionalKey(Schema_String),
        CacheNodeId: optionalKey(Schema_String),
        NodeUpdateStatus: optionalKey(NodeUpdateStatus),
        NodeDeletionDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NodeUpdateStartDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NodeUpdateEndDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NodeUpdateInitiatedBy: optionalKey(NodeUpdateInitiatedBy),
        NodeUpdateInitiatedDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NodeUpdateStatusModifiedDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "NodeGroupMemberUpdateStatus" }),
    ),
);

export type NodeGroupMemberUpdateStatus =
  typeof NodeGroupMemberUpdateStatus.Type;

export const ReshardingStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SlotMigration: optionalKey(SlotMigration),
    }).annotate({ identifier: "ReshardingStatus" }),
  ),
);

export type ReshardingStatus = typeof ReshardingStatus.Type;

export const UserGroup1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserGroupId: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      Engine: optionalKey(EngineType),
      UserIds: optionalKey(awsXmlList(Schema_Array(UserId), "member", true)),
      MinimumEngineVersion: optionalKey(Schema_String),
      PendingChanges: optionalKey(UserGroupPendingChanges),
      ReplicationGroups: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ServerlessCaches: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ARN: optionalKey(Schema_String),
    }),
  ),
);

export type UserGroup1 = typeof UserGroup1.Type;

export const UserGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserGroupId: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      Engine: optionalKey(EngineType),
      UserIds: optionalKey(awsXmlList(Schema_Array(UserId), "member", true)),
      MinimumEngineVersion: optionalKey(Schema_String),
      PendingChanges: optionalKey(UserGroupPendingChanges),
      ReplicationGroups: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ServerlessCaches: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ARN: optionalKey(Schema_String),
    }).annotate({ identifier: "UserGroup" }),
  ),
);

export type UserGroup = typeof UserGroup.Type;

export const EventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      Events: optionalKey(awsXmlList(Schema_Array(Event), "Event", true)),
    }),
  ),
);

export type EventsMessage = typeof EventsMessage.Type;

export const UpdateActionResultsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ProcessedUpdateActions: optionalKey(
        awsXmlList(
          Schema_Array(ProcessedUpdateAction),
          "ProcessedUpdateAction",
          true,
        ),
      ),
      UnprocessedUpdateActions: optionalKey(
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
    Struct({
      CacheClusterId: optionalKey(Schema_String),
      NodeGroupId: optionalKey(Schema_String),
      CacheNodeId: optionalKey(Schema_String),
      NodeGroupConfiguration: optionalKey(NodeGroupConfiguration),
      CacheSize: optionalKey(Schema_String),
      CacheNodeCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SnapshotCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "NodeSnapshot" }),
  ),
);

export type NodeSnapshot = typeof NodeSnapshot.Type;

export const DecreaseReplicaCountMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReplicationGroupId: Schema_String,
      NewReplicaCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ReplicaConfiguration: optionalKey(
        awsXmlList(Schema_Array(ConfigureShard), "ConfigureShard", true),
      ),
      ReplicasToRemove: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ApplyImmediately: Schema_Boolean,
    }),
);

export type DecreaseReplicaCountMessage =
  typeof DecreaseReplicaCountMessage.Type;

export const IncreaseReplicaCountMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReplicationGroupId: Schema_String,
      NewReplicaCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ReplicaConfiguration: optionalKey(
        awsXmlList(Schema_Array(ConfigureShard), "ConfigureShard", true),
      ),
      ApplyImmediately: Schema_Boolean,
    }),
);

export type IncreaseReplicaCountMessage =
  typeof IncreaseReplicaCountMessage.Type;

export const ModifyReplicationGroupShardConfigurationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReplicationGroupId: Schema_String,
      NodeGroupCount: Schema_Number.check(Schema_isFinite()),
      ApplyImmediately: Schema_Boolean,
      ReshardingConfiguration: optionalKey(
        awsXmlList(
          Schema_Array(ReshardingConfiguration),
          "ReshardingConfiguration",
          true,
        ),
      ),
      NodeGroupsToRemove: optionalKey(
        awsXmlList(Schema_Array(AllowedNodeGroupId), "NodeGroupToRemove", true),
      ),
      NodeGroupsToRetain: optionalKey(
        awsXmlList(Schema_Array(AllowedNodeGroupId), "NodeGroupToRetain", true),
      ),
    }),
  );

export type ModifyReplicationGroupShardConfigurationMessage =
  typeof ModifyReplicationGroupShardConfigurationMessage.Type;

export const RegionalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
      Struct({
        CacheSecurityGroup: optionalKey(CacheSecurityGroup),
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
    Struct({
      Marker: optionalKey(Schema_String),
      CacheSecurityGroups: optionalKey(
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
    Struct({
      GlobalReplicationGroupId: optionalKey(Schema_String),
      GlobalReplicationGroupDescription: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      CacheNodeType: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      Members: optionalKey(
        awsXmlList(
          Schema_Array(GlobalReplicationGroupMember),
          "GlobalReplicationGroupMember",
          true,
        ),
      ),
      ClusterEnabled: optionalKey(Schema_Boolean),
      GlobalNodeGroups: optionalKey(
        awsXmlList(Schema_Array(GlobalNodeGroup), "GlobalNodeGroup", true),
      ),
      AuthTokenEnabled: optionalKey(Schema_Boolean),
      TransitEncryptionEnabled: optionalKey(Schema_Boolean),
      AtRestEncryptionEnabled: optionalKey(Schema_Boolean),
      ARN: optionalKey(Schema_String),
    }).annotate({ identifier: "GlobalReplicationGroup" }),
  ),
);

export type GlobalReplicationGroup = typeof GlobalReplicationGroup.Type;

export const NodeGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NodeGroupId: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      PrimaryEndpoint: optionalKey(Endpoint),
      ReaderEndpoint: optionalKey(Endpoint),
      Slots: optionalKey(Schema_String),
      NodeGroupMembers: optionalKey(
        awsXmlList(Schema_Array(NodeGroupMember), "NodeGroupMember", true),
      ),
    }).annotate({ identifier: "NodeGroup" }),
  ),
);

export type NodeGroup = typeof NodeGroup.Type;

export const CopyServerlessCacheSnapshotResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ServerlessCacheSnapshot: optionalKey(ServerlessCacheSnapshot),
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
      Struct({
        NextToken: optionalKey(Schema_String),
        ServerlessCacheSnapshots: optionalKey(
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
  Struct({
    UserId: UserId,
    UserName: UserName,
    Engine: EngineType,
    Passwords: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String).check(isMinLength(1)),
        "member",
        true,
      ),
    ),
    AccessString: AccessString,
    NoPasswordRequired: optionalKey(Schema_Boolean),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    AuthenticationMode: optionalKey(AuthenticationMode),
  }),
);

export type CreateUserMessage = typeof CreateUserMessage.Type;

export const ModifyUserMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserId: UserId,
    AccessString: optionalKey(AccessString),
    AppendAccessString: optionalKey(AccessString),
    Passwords: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String).check(isMinLength(1)),
        "member",
        true,
      ),
    ),
    NoPasswordRequired: optionalKey(Schema_Boolean),
    AuthenticationMode: optionalKey(AuthenticationMode),
    Engine: optionalKey(EngineType),
  }),
);

export type ModifyUserMessage = typeof ModifyUserMessage.Type;

export const User1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserId: optionalKey(Schema_String),
      UserName: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      Engine: optionalKey(EngineType),
      MinimumEngineVersion: optionalKey(Schema_String),
      AccessString: optionalKey(Schema_String),
      UserGroupIds: optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      Authentication: optionalKey(Authentication),
      ARN: optionalKey(Schema_String),
    }),
  ),
);

export type User1 = typeof User1.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserId: optionalKey(Schema_String),
      UserName: optionalKey(Schema_String),
      Status: optionalKey(Schema_String),
      Engine: optionalKey(EngineType),
      MinimumEngineVersion: optionalKey(Schema_String),
      AccessString: optionalKey(Schema_String),
      UserGroupIds: optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      Authentication: optionalKey(Authentication),
      ARN: optionalKey(Schema_String),
    }).annotate({ identifier: "User" }),
  ),
);

export type User = typeof User.Type;

export const CacheParameterGroupDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
      CacheNodeTypeSpecificParameters: optionalKey(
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
    Struct({
      CacheParameterGroupFamily: optionalKey(Schema_String),
      Marker: optionalKey(Schema_String),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
      CacheNodeTypeSpecificParameters: optionalKey(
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
    Struct({
      Marker: optionalKey(Schema_String),
      ReservedCacheNodes: optionalKey(
        awsXmlList(Schema_Array(ReservedCacheNode), "ReservedCacheNode", true),
      ),
    }),
  ),
);

export type ReservedCacheNodeMessage = typeof ReservedCacheNodeMessage.Type;

export const PurchaseReservedCacheNodesOfferingResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReservedCacheNode: optionalKey(ReservedCacheNode),
      }),
    ),
  );

export type PurchaseReservedCacheNodesOfferingResult =
  typeof PurchaseReservedCacheNodesOfferingResult.Type;

export const ReservedCacheNodesOfferingMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(Schema_String),
        ReservedCacheNodesOfferings: optionalKey(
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
    Struct({
      Marker: optionalKey(Schema_String),
      ServiceUpdates: optionalKey(
        awsXmlList(Schema_Array(ServiceUpdate), "ServiceUpdate", true),
      ),
    }),
  ),
);

export type ServiceUpdatesMessage = typeof ServiceUpdatesMessage.Type;

export const DescribeUsersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Engine: optionalKey(EngineType),
      UserId: optionalKey(UserId),
      Filters: optionalKey(awsXmlList(Schema_Array(Filter), "member", true)),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeUsersMessage = typeof DescribeUsersMessage.Type;

export const PrepareMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServerlessCacheName: Schema_String,
    CustomerNodeEndpointList: awsXmlList(
      Schema_Array(CustomerNodeEndpoint),
      "member",
      true,
    ),
    SourceAuthenticationConfiguration: optionalKey(
      SourceAuthenticationConfiguration,
    ),
    SourceTlsConfiguration: optionalKey(SourceTlsConfiguration),
  }),
);

export type PrepareMigrationRequest = typeof PrepareMigrationRequest.Type;

export const LogDeliveryConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LogType: optionalKey(LogType),
        DestinationType: optionalKey(DestinationType),
        DestinationDetails: optionalKey(DestinationDetails),
        LogFormat: optionalKey(LogFormat),
        Enabled: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "LogDeliveryConfigurationRequest" }),
    ),
);

export type LogDeliveryConfigurationRequest =
  typeof LogDeliveryConfigurationRequest.Type;

export const LogDeliveryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LogType: optionalKey(LogType),
      DestinationType: optionalKey(DestinationType),
      DestinationDetails: optionalKey(DestinationDetails),
      LogFormat: optionalKey(LogFormat),
      Status: optionalKey(LogDeliveryConfigurationStatus),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "LogDeliveryConfiguration" }),
  ),
);

export type LogDeliveryConfiguration = typeof LogDeliveryConfiguration.Type;

export const PendingLogDeliveryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LogType: optionalKey(LogType),
        DestinationType: optionalKey(DestinationType),
        DestinationDetails: optionalKey(DestinationDetails),
        LogFormat: optionalKey(LogFormat),
      }).annotate({ identifier: "PendingLogDeliveryConfiguration" }),
    ),
);

export type PendingLogDeliveryConfiguration =
  typeof PendingLogDeliveryConfiguration.Type;

export const CacheSubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CacheSubnetGroupName: optionalKey(Schema_String),
      CacheSubnetGroupDescription: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      Subnets: optionalKey(awsXmlList(Schema_Array(Subnet), "Subnet", true)),
      ARN: optionalKey(Schema_String),
      SupportedNetworkTypes: optionalKey(
        awsXmlList(Schema_Array(NetworkType), "member", true),
      ),
    }).annotate({ identifier: "CacheSubnetGroup" }),
  ),
);

export type CacheSubnetGroup = typeof CacheSubnetGroup.Type;

export const CacheUsageLimits = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataStorage: optionalKey(DataStorage),
      ECPUPerSecond: optionalKey(ECPUPerSecond),
    }).annotate({ identifier: "CacheUsageLimits" }),
  ),
);

export type CacheUsageLimits = typeof CacheUsageLimits.Type;

export const NodeGroupUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NodeGroupId: optionalKey(Schema_String),
      NodeGroupMemberUpdateStatus: optionalKey(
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
    Struct({
      UserGroups: optionalKey(
        awsXmlList(Schema_Array(UserGroup), "member", true),
      ),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeUserGroupsResult = typeof DescribeUserGroupsResult.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SnapshotName: optionalKey(Schema_String),
      ReplicationGroupId: optionalKey(Schema_String),
      ReplicationGroupDescription: optionalKey(Schema_String),
      CacheClusterId: optionalKey(Schema_String),
      SnapshotStatus: optionalKey(Schema_String),
      SnapshotSource: optionalKey(Schema_String),
      CacheNodeType: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      NumCacheNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
      PreferredAvailabilityZone: optionalKey(Schema_String),
      PreferredOutpostArn: optionalKey(Schema_String),
      CacheClusterCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      TopicArn: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      CacheParameterGroupName: optionalKey(Schema_String),
      CacheSubnetGroupName: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      SnapshotRetentionLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: optionalKey(Schema_String),
      NumNodeGroups: optionalKey(Schema_Number.check(Schema_isFinite())),
      AutomaticFailover: optionalKey(AutomaticFailoverStatus),
      NodeSnapshots: optionalKey(
        awsXmlList(Schema_Array(NodeSnapshot), "NodeSnapshot", true),
      ),
      KmsKeyId: optionalKey(Schema_String),
      ARN: optionalKey(Schema_String),
      DataTiering: optionalKey(DataTieringStatus),
      Durability: optionalKey(Durability),
    }).annotate({ identifier: "Snapshot" }),
  ),
);

export type Snapshot = typeof Snapshot.Type;

export const IncreaseNodeGroupsInGlobalReplicationGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalReplicationGroupId: Schema_String,
      NodeGroupCount: Schema_Number.check(Schema_isFinite()),
      RegionalConfigurations: optionalKey(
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
      Struct({
        GlobalReplicationGroup: optionalKey(GlobalReplicationGroup),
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
      Struct({
        Marker: optionalKey(Schema_String),
        GlobalReplicationGroups: optionalKey(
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
    Struct({
      Users: optionalKey(awsXmlList(Schema_Array(User), "member", true)),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeUsersResult = typeof DescribeUsersResult.Type;

export const DescribeEngineDefaultParametersResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        EngineDefaults: optionalKey(EngineDefaults),
      }),
    ),
  );

export type DescribeEngineDefaultParametersResult =
  typeof DescribeEngineDefaultParametersResult.Type;

export const CreateCacheClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CacheClusterId: Schema_String,
    ReplicationGroupId: optionalKey(Schema_String),
    AZMode: optionalKey(AZMode),
    PreferredAvailabilityZone: optionalKey(Schema_String),
    PreferredAvailabilityZones: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String),
        "PreferredAvailabilityZone",
        true,
      ),
    ),
    NumCacheNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
    CacheNodeType: optionalKey(Schema_String),
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    CacheParameterGroupName: optionalKey(Schema_String),
    CacheSubnetGroupName: optionalKey(Schema_String),
    CacheSecurityGroupNames: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "CacheSecurityGroupName", true),
    ),
    SecurityGroupIds: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
    ),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    SnapshotArns: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "SnapshotArn", true),
    ),
    SnapshotName: optionalKey(Schema_String),
    PreferredMaintenanceWindow: optionalKey(Schema_String),
    Port: optionalKey(Schema_Number.check(Schema_isFinite())),
    NotificationTopicArn: optionalKey(Schema_String),
    AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    SnapshotRetentionLimit: optionalKey(Schema_Number.check(Schema_isFinite())),
    SnapshotWindow: optionalKey(Schema_String),
    AuthToken: optionalKey(Schema_String),
    OutpostMode: optionalKey(OutpostMode),
    PreferredOutpostArn: optionalKey(Schema_String),
    PreferredOutpostArns: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "PreferredOutpostArn", true),
    ),
    LogDeliveryConfigurations: optionalKey(
      awsXmlList(
        Schema_Array(LogDeliveryConfigurationRequest),
        "LogDeliveryConfigurationRequest",
        true,
      ),
    ),
    TransitEncryptionEnabled: optionalKey(Schema_Boolean),
    NetworkType: optionalKey(NetworkType),
    IpDiscovery: optionalKey(IpDiscovery),
  }),
);

export type CreateCacheClusterMessage = typeof CreateCacheClusterMessage.Type;

export const CreateReplicationGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReplicationGroupId: Schema_String,
      ReplicationGroupDescription: Schema_String,
      GlobalReplicationGroupId: optionalKey(Schema_String),
      PrimaryClusterId: optionalKey(Schema_String),
      AutomaticFailoverEnabled: optionalKey(Schema_Boolean),
      MultiAZEnabled: optionalKey(Schema_Boolean),
      NumCacheClusters: optionalKey(Schema_Number.check(Schema_isFinite())),
      PreferredCacheClusterAZs: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "AvailabilityZone", true),
      ),
      NumNodeGroups: optionalKey(Schema_Number.check(Schema_isFinite())),
      ReplicasPerNodeGroup: optionalKey(Schema_Number.check(Schema_isFinite())),
      NodeGroupConfiguration: optionalKey(
        awsXmlList(
          Schema_Array(NodeGroupConfiguration),
          "NodeGroupConfiguration",
          true,
        ),
      ),
      CacheNodeType: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      CacheParameterGroupName: optionalKey(Schema_String),
      CacheSubnetGroupName: optionalKey(Schema_String),
      CacheSecurityGroupNames: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "CacheSecurityGroupName", true),
      ),
      SecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SnapshotArns: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SnapshotArn", true),
      ),
      SnapshotName: optionalKey(Schema_String),
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      NotificationTopicArn: optionalKey(Schema_String),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      SnapshotRetentionLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: optionalKey(Schema_String),
      AuthToken: optionalKey(Schema_String),
      TransitEncryptionEnabled: optionalKey(Schema_Boolean),
      AtRestEncryptionEnabled: optionalKey(Schema_Boolean),
      KmsKeyId: optionalKey(Schema_String),
      UserGroupIds: optionalKey(
        awsXmlList(
          Schema_Array(UserGroupId).check(isMinLength(1)),
          "member",
          true,
        ),
      ),
      LogDeliveryConfigurations: optionalKey(
        awsXmlList(
          Schema_Array(LogDeliveryConfigurationRequest),
          "LogDeliveryConfigurationRequest",
          true,
        ),
      ),
      DataTieringEnabled: optionalKey(Schema_Boolean),
      NetworkType: optionalKey(NetworkType),
      IpDiscovery: optionalKey(IpDiscovery),
      TransitEncryptionMode: optionalKey(TransitEncryptionMode),
      ClusterMode: optionalKey(ClusterMode),
      ServerlessCacheSnapshotName: optionalKey(Schema_String),
      Durability: optionalKey(Durability),
    }),
);

export type CreateReplicationGroupMessage =
  typeof CreateReplicationGroupMessage.Type;

export const ModifyCacheClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CacheClusterId: Schema_String,
    NumCacheNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
    CacheNodeIdsToRemove: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "CacheNodeId", true),
    ),
    AZMode: optionalKey(AZMode),
    NewAvailabilityZones: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String),
        "PreferredAvailabilityZone",
        true,
      ),
    ),
    CacheSecurityGroupNames: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "CacheSecurityGroupName", true),
    ),
    SecurityGroupIds: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
    ),
    PreferredMaintenanceWindow: optionalKey(Schema_String),
    NotificationTopicArn: optionalKey(Schema_String),
    CacheParameterGroupName: optionalKey(Schema_String),
    NotificationTopicStatus: optionalKey(Schema_String),
    ApplyImmediately: optionalKey(Schema_Boolean),
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    SnapshotRetentionLimit: optionalKey(Schema_Number.check(Schema_isFinite())),
    SnapshotWindow: optionalKey(Schema_String),
    CacheNodeType: optionalKey(Schema_String),
    AuthToken: optionalKey(Schema_String),
    AuthTokenUpdateStrategy: optionalKey(AuthTokenUpdateStrategyType),
    LogDeliveryConfigurations: optionalKey(
      awsXmlList(
        Schema_Array(LogDeliveryConfigurationRequest),
        "LogDeliveryConfigurationRequest",
        true,
      ),
    ),
    IpDiscovery: optionalKey(IpDiscovery),
    ScaleConfig: optionalKey(ScaleConfig),
  }),
);

export type ModifyCacheClusterMessage = typeof ModifyCacheClusterMessage.Type;

export const ModifyReplicationGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReplicationGroupId: Schema_String,
      ReplicationGroupDescription: optionalKey(Schema_String),
      PrimaryClusterId: optionalKey(Schema_String),
      SnapshottingClusterId: optionalKey(Schema_String),
      AutomaticFailoverEnabled: optionalKey(Schema_Boolean),
      MultiAZEnabled: optionalKey(Schema_Boolean),
      NodeGroupId: optionalKey(Schema_String),
      CacheSecurityGroupNames: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "CacheSecurityGroupName", true),
      ),
      SecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      NotificationTopicArn: optionalKey(Schema_String),
      CacheParameterGroupName: optionalKey(Schema_String),
      NotificationTopicStatus: optionalKey(Schema_String),
      ApplyImmediately: optionalKey(Schema_Boolean),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      SnapshotRetentionLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: optionalKey(Schema_String),
      CacheNodeType: optionalKey(Schema_String),
      AuthToken: optionalKey(Schema_String),
      AuthTokenUpdateStrategy: optionalKey(AuthTokenUpdateStrategyType),
      UserGroupIdsToAdd: optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      UserGroupIdsToRemove: optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      RemoveUserGroups: optionalKey(Schema_Boolean),
      LogDeliveryConfigurations: optionalKey(
        awsXmlList(
          Schema_Array(LogDeliveryConfigurationRequest),
          "LogDeliveryConfigurationRequest",
          true,
        ),
      ),
      IpDiscovery: optionalKey(IpDiscovery),
      TransitEncryptionEnabled: optionalKey(Schema_Boolean),
      TransitEncryptionMode: optionalKey(TransitEncryptionMode),
      ClusterMode: optionalKey(ClusterMode),
      Durability: optionalKey(Durability),
    }),
);

export type ModifyReplicationGroupMessage =
  typeof ModifyReplicationGroupMessage.Type;

export const ReplicationGroupPendingModifiedValues =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        PrimaryClusterId: optionalKey(Schema_String),
        AutomaticFailoverStatus: optionalKey(PendingAutomaticFailoverStatus),
        Resharding: optionalKey(ReshardingStatus),
        AuthTokenStatus: optionalKey(AuthTokenUpdateStatus),
        UserGroups: optionalKey(UserGroupsUpdateStatus),
        LogDeliveryConfigurations: optionalKey(
          awsXmlList(
            Schema_Array(PendingLogDeliveryConfiguration),
            "member",
            true,
          ),
        ),
        TransitEncryptionEnabled: optionalKey(Schema_Boolean),
        TransitEncryptionMode: optionalKey(TransitEncryptionMode),
        ClusterMode: optionalKey(ClusterMode),
      }).annotate({ identifier: "ReplicationGroupPendingModifiedValues" }),
    ),
  );

export type ReplicationGroupPendingModifiedValues =
  typeof ReplicationGroupPendingModifiedValues.Type;

export const PendingModifiedValues = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NumCacheNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
      CacheNodeIdsToRemove: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "CacheNodeId", true),
      ),
      EngineVersion: optionalKey(Schema_String),
      CacheNodeType: optionalKey(Schema_String),
      AuthTokenStatus: optionalKey(AuthTokenUpdateStatus),
      LogDeliveryConfigurations: optionalKey(
        awsXmlList(
          Schema_Array(PendingLogDeliveryConfiguration),
          "member",
          true,
        ),
      ),
      TransitEncryptionEnabled: optionalKey(Schema_Boolean),
      TransitEncryptionMode: optionalKey(TransitEncryptionMode),
      ScaleConfig: optionalKey(ScaleConfig),
    }).annotate({ identifier: "PendingModifiedValues" }),
  ),
);

export type PendingModifiedValues = typeof PendingModifiedValues.Type;

export const CreateCacheSubnetGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        CacheSubnetGroup: optionalKey(CacheSubnetGroup),
      }),
    ),
);

export type CreateCacheSubnetGroupResult =
  typeof CreateCacheSubnetGroupResult.Type;

export const CacheSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      CacheSubnetGroups: optionalKey(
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
    Struct({
      ServerlessCacheName: Schema_String,
      Description: optionalKey(Schema_String),
      Engine: Schema_String,
      MajorEngineVersion: optionalKey(Schema_String),
      CacheUsageLimits: optionalKey(CacheUsageLimits),
      KmsKeyId: optionalKey(Schema_String),
      SecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      SnapshotArnsToRestore: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SnapshotArn", true),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      UserGroupId: optionalKey(Schema_String),
      SubnetIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SubnetId", true),
      ),
      SnapshotRetentionLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DailySnapshotTime: optionalKey(Schema_String),
      NetworkType: optionalKey(NetworkType),
      ConnectionType: optionalKey(ConnectionType),
      Integrations: optionalKey(
        awsXmlList(
          Schema_Array(IntegrationRequest),
          "IntegrationRequest",
          true,
        ),
      ),
    }),
);

export type CreateServerlessCacheRequest =
  typeof CreateServerlessCacheRequest.Type;

export const ModifyServerlessCacheRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServerlessCacheName: Schema_String,
      Description: optionalKey(Schema_String),
      CacheUsageLimits: optionalKey(CacheUsageLimits),
      RemoveUserGroup: optionalKey(Schema_Boolean),
      UserGroupId: optionalKey(Schema_String),
      SecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      SnapshotRetentionLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DailySnapshotTime: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      MajorEngineVersion: optionalKey(Schema_String),
    }),
);

export type ModifyServerlessCacheRequest =
  typeof ModifyServerlessCacheRequest.Type;

export const ServerlessCache = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ServerlessCacheName: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Status: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      MajorEngineVersion: optionalKey(Schema_String),
      FullEngineVersion: optionalKey(Schema_String),
      CacheUsageLimits: optionalKey(CacheUsageLimits),
      KmsKeyId: optionalKey(Schema_String),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      SecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SecurityGroupId", true),
      ),
      Endpoint: optionalKey(Endpoint),
      ReaderEndpoint: optionalKey(Endpoint),
      ARN: optionalKey(Schema_String),
      UserGroupId: optionalKey(Schema_String),
      SubnetIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "SubnetId", true),
      ),
      SnapshotRetentionLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DailySnapshotTime: optionalKey(Schema_String),
      NetworkType: optionalKey(NetworkType),
      ConnectionType: optionalKey(ConnectionType),
      Migration: optionalKey(MigrationSummary),
      Integrations: optionalKey(
        awsXmlList(Schema_Array(Integration), "Integration", true),
      ),
    }).annotate({ identifier: "ServerlessCache" }),
  ),
);

export type ServerlessCache = typeof ServerlessCache.Type;

export const UpdateAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicationGroupId: optionalKey(Schema_String),
      CacheClusterId: optionalKey(Schema_String),
      ServiceUpdateName: optionalKey(Schema_String),
      ServiceUpdateReleaseDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateSeverity: optionalKey(ServiceUpdateSeverity),
      ServiceUpdateStatus: optionalKey(ServiceUpdateStatus),
      ServiceUpdateRecommendedApplyByDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceUpdateType: optionalKey(ServiceUpdateType),
      UpdateActionAvailableDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      UpdateActionStatus: optionalKey(UpdateActionStatus),
      NodesUpdated: optionalKey(Schema_String),
      UpdateActionStatusModifiedDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SlaMet: optionalKey(SlaMet),
      NodeGroupUpdateStatus: optionalKey(
        awsXmlList(
          Schema_Array(NodeGroupUpdateStatus),
          "NodeGroupUpdateStatus",
          true,
        ),
      ),
      CacheNodeUpdateStatus: optionalKey(
        awsXmlList(
          Schema_Array(CacheNodeUpdateStatus),
          "CacheNodeUpdateStatus",
          true,
        ),
      ),
      EstimatedUpdateTime: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
    }).annotate({ identifier: "UpdateAction" }),
  ),
);

export type UpdateAction = typeof UpdateAction.Type;

export const CopySnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Snapshot: optionalKey(Snapshot),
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
      Struct({
        Marker: optionalKey(Schema_String),
        Snapshots: optionalKey(
          awsXmlList(Schema_Array(Snapshot), "Snapshot", true),
        ),
      }),
    ),
);

export type DescribeSnapshotsListMessage =
  typeof DescribeSnapshotsListMessage.Type;

export const ReplicationGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicationGroupId: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      GlobalReplicationGroupInfo: optionalKey(GlobalReplicationGroupInfo),
      Status: optionalKey(Schema_String),
      PendingModifiedValues: optionalKey(ReplicationGroupPendingModifiedValues),
      MemberClusters: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "ClusterId", true),
      ),
      NodeGroups: optionalKey(
        awsXmlList(Schema_Array(NodeGroup), "NodeGroup", true),
      ),
      SnapshottingClusterId: optionalKey(Schema_String),
      AutomaticFailover: optionalKey(AutomaticFailoverStatus),
      MultiAZ: optionalKey(MultiAZStatus),
      ConfigurationEndpoint: optionalKey(Endpoint),
      SnapshotRetentionLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: optionalKey(Schema_String),
      ClusterEnabled: optionalKey(Schema_Boolean),
      CacheNodeType: optionalKey(Schema_String),
      AuthTokenEnabled: optionalKey(Schema_Boolean),
      AuthTokenLastModifiedDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TransitEncryptionEnabled: optionalKey(Schema_Boolean),
      AtRestEncryptionEnabled: optionalKey(Schema_Boolean),
      MemberClustersOutpostArns: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String),
          "ReplicationGroupOutpostArn",
          true,
        ),
      ),
      KmsKeyId: optionalKey(Schema_String),
      StorageEncryptionType: optionalKey(StorageEncryptionType),
      ARN: optionalKey(Schema_String),
      UserGroupIds: optionalKey(
        awsXmlList(Schema_Array(UserGroupId), "member", true),
      ),
      LogDeliveryConfigurations: optionalKey(
        awsXmlList(
          Schema_Array(LogDeliveryConfiguration),
          "LogDeliveryConfiguration",
          true,
        ),
      ),
      ReplicationGroupCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DataTiering: optionalKey(DataTieringStatus),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      NetworkType: optionalKey(NetworkType),
      IpDiscovery: optionalKey(IpDiscovery),
      TransitEncryptionMode: optionalKey(TransitEncryptionMode),
      ClusterMode: optionalKey(ClusterMode),
      Engine: optionalKey(Schema_String),
      Durability: optionalKey(Durability),
      EffectiveDurability: optionalKey(EffectiveDurability),
    }).annotate({ identifier: "ReplicationGroup" }),
  ),
);

export type ReplicationGroup = typeof ReplicationGroup.Type;

export const CacheCluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CacheClusterId: optionalKey(Schema_String),
      ConfigurationEndpoint: optionalKey(Endpoint),
      ClientDownloadLandingPage: optionalKey(Schema_String),
      CacheNodeType: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      CacheClusterStatus: optionalKey(Schema_String),
      NumCacheNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
      PreferredAvailabilityZone: optionalKey(Schema_String),
      PreferredOutpostArn: optionalKey(Schema_String),
      CacheClusterCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PreferredMaintenanceWindow: optionalKey(Schema_String),
      PendingModifiedValues: optionalKey(PendingModifiedValues),
      NotificationConfiguration: optionalKey(NotificationConfiguration),
      CacheSecurityGroups: optionalKey(
        awsXmlList(
          Schema_Array(CacheSecurityGroupMembership),
          "CacheSecurityGroup",
          true,
        ),
      ),
      CacheParameterGroup: optionalKey(CacheParameterGroupStatus),
      CacheSubnetGroupName: optionalKey(Schema_String),
      CacheNodes: optionalKey(
        awsXmlList(Schema_Array(CacheNode), "CacheNode", true),
      ),
      AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
      SecurityGroups: optionalKey(
        awsXmlList(Schema_Array(SecurityGroupMembership), "member", true),
      ),
      ReplicationGroupId: optionalKey(Schema_String),
      SnapshotRetentionLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotWindow: optionalKey(Schema_String),
      AuthTokenEnabled: optionalKey(Schema_Boolean),
      AuthTokenLastModifiedDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TransitEncryptionEnabled: optionalKey(Schema_Boolean),
      AtRestEncryptionEnabled: optionalKey(Schema_Boolean),
      ARN: optionalKey(Schema_String),
      ReplicationGroupLogDeliveryEnabled: optionalKey(Schema_Boolean),
      LogDeliveryConfigurations: optionalKey(
        awsXmlList(
          Schema_Array(LogDeliveryConfiguration),
          "LogDeliveryConfiguration",
          true,
        ),
      ),
      NetworkType: optionalKey(NetworkType),
      IpDiscovery: optionalKey(IpDiscovery),
      TransitEncryptionMode: optionalKey(TransitEncryptionMode),
    }).annotate({ identifier: "CacheCluster" }),
  ),
);

export type CacheCluster = typeof CacheCluster.Type;

export const CreateServerlessCacheResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ServerlessCache: optionalKey(ServerlessCache),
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
      Struct({
        NextToken: optionalKey(Schema_String),
        ServerlessCaches: optionalKey(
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
    Struct({
      Marker: optionalKey(Schema_String),
      UpdateActions: optionalKey(
        awsXmlList(Schema_Array(UpdateAction), "UpdateAction", true),
      ),
    }),
  ),
);

export type UpdateActionsMessage = typeof UpdateActionsMessage.Type;

export const CompleteMigrationResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicationGroup: optionalKey(ReplicationGroup),
      ServerlessCache: optionalKey(ServerlessCache),
    }),
  ),
);

export type CompleteMigrationResponse = typeof CompleteMigrationResponse.Type;

export const CreateReplicationGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ReplicationGroup: optionalKey(ReplicationGroup),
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
    Struct({
      Marker: optionalKey(Schema_String),
      ReplicationGroups: optionalKey(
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
    Struct({
      CacheCluster: optionalKey(CacheCluster),
    }),
  ),
);

export type CreateCacheClusterResult = typeof CreateCacheClusterResult.Type;

export const DeleteCacheClusterResult = CreateCacheClusterResult;

export type DeleteCacheClusterResult = typeof DeleteCacheClusterResult.Type;

export const CacheClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      CacheClusters: optionalKey(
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
