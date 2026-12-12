import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { map as FxEffect_map } from "effect/Effect";
import { Void as FxSchema_Void } from "effect/Schema";
import {
  AddTagsToResourceMessage as Schemas_AddTagsToResourceMessage,
  AllowedNodeTypeModificationsMessage as Schemas_AllowedNodeTypeModificationsMessage,
  APICallRateForCustomerExceededFault as Schemas_APICallRateForCustomerExceededFault,
  AuthorizationAlreadyExistsFault as Schemas_AuthorizationAlreadyExistsFault,
  AuthorizationNotFoundFault as Schemas_AuthorizationNotFoundFault,
  AuthorizeCacheSecurityGroupIngressMessage as Schemas_AuthorizeCacheSecurityGroupIngressMessage,
  AuthorizeCacheSecurityGroupIngressResult as Schemas_AuthorizeCacheSecurityGroupIngressResult,
  BatchApplyUpdateActionMessage as Schemas_BatchApplyUpdateActionMessage,
  BatchStopUpdateActionMessage as Schemas_BatchStopUpdateActionMessage,
  CacheClusterAlreadyExistsFault as Schemas_CacheClusterAlreadyExistsFault,
  CacheClusterMessage as Schemas_CacheClusterMessage,
  CacheClusterNotFoundFault as Schemas_CacheClusterNotFoundFault,
  CacheEngineVersionMessage as Schemas_CacheEngineVersionMessage,
  CacheParameterGroupAlreadyExistsFault as Schemas_CacheParameterGroupAlreadyExistsFault,
  CacheParameterGroupDetails as Schemas_CacheParameterGroupDetails,
  CacheParameterGroupNameMessage as Schemas_CacheParameterGroupNameMessage,
  CacheParameterGroupNotFoundFault as Schemas_CacheParameterGroupNotFoundFault,
  CacheParameterGroupQuotaExceededFault as Schemas_CacheParameterGroupQuotaExceededFault,
  CacheParameterGroupsMessage as Schemas_CacheParameterGroupsMessage,
  CacheSecurityGroupAlreadyExistsFault as Schemas_CacheSecurityGroupAlreadyExistsFault,
  CacheSecurityGroupMessage as Schemas_CacheSecurityGroupMessage,
  CacheSecurityGroupNotFoundFault as Schemas_CacheSecurityGroupNotFoundFault,
  CacheSecurityGroupQuotaExceededFault as Schemas_CacheSecurityGroupQuotaExceededFault,
  CacheSubnetGroupAlreadyExistsFault as Schemas_CacheSubnetGroupAlreadyExistsFault,
  CacheSubnetGroupInUse as Schemas_CacheSubnetGroupInUse,
  CacheSubnetGroupMessage as Schemas_CacheSubnetGroupMessage,
  CacheSubnetGroupNotFoundFault as Schemas_CacheSubnetGroupNotFoundFault,
  CacheSubnetGroupQuotaExceededFault as Schemas_CacheSubnetGroupQuotaExceededFault,
  CacheSubnetQuotaExceededFault as Schemas_CacheSubnetQuotaExceededFault,
  ClusterQuotaForCustomerExceededFault as Schemas_ClusterQuotaForCustomerExceededFault,
  CompleteMigrationMessage as Schemas_CompleteMigrationMessage,
  CompleteMigrationResponse as Schemas_CompleteMigrationResponse,
  CopyServerlessCacheSnapshotRequest as Schemas_CopyServerlessCacheSnapshotRequest,
  CopyServerlessCacheSnapshotResponse as Schemas_CopyServerlessCacheSnapshotResponse,
  CopySnapshotMessage as Schemas_CopySnapshotMessage,
  CopySnapshotResult as Schemas_CopySnapshotResult,
  CreateCacheClusterMessage as Schemas_CreateCacheClusterMessage,
  CreateCacheClusterResult as Schemas_CreateCacheClusterResult,
  CreateCacheParameterGroupMessage as Schemas_CreateCacheParameterGroupMessage,
  CreateCacheParameterGroupResult as Schemas_CreateCacheParameterGroupResult,
  CreateCacheSecurityGroupMessage as Schemas_CreateCacheSecurityGroupMessage,
  CreateCacheSecurityGroupResult as Schemas_CreateCacheSecurityGroupResult,
  CreateCacheSubnetGroupMessage as Schemas_CreateCacheSubnetGroupMessage,
  CreateCacheSubnetGroupResult as Schemas_CreateCacheSubnetGroupResult,
  CreateGlobalReplicationGroupMessage as Schemas_CreateGlobalReplicationGroupMessage,
  CreateGlobalReplicationGroupResult as Schemas_CreateGlobalReplicationGroupResult,
  CreateReplicationGroupMessage as Schemas_CreateReplicationGroupMessage,
  CreateReplicationGroupResult as Schemas_CreateReplicationGroupResult,
  CreateServerlessCacheRequest as Schemas_CreateServerlessCacheRequest,
  CreateServerlessCacheResponse as Schemas_CreateServerlessCacheResponse,
  CreateServerlessCacheSnapshotRequest as Schemas_CreateServerlessCacheSnapshotRequest,
  CreateServerlessCacheSnapshotResponse as Schemas_CreateServerlessCacheSnapshotResponse,
  CreateSnapshotMessage as Schemas_CreateSnapshotMessage,
  CreateSnapshotResult as Schemas_CreateSnapshotResult,
  CreateUserGroupMessage as Schemas_CreateUserGroupMessage,
  CreateUserMessage as Schemas_CreateUserMessage,
  DecreaseNodeGroupsInGlobalReplicationGroupMessage as Schemas_DecreaseNodeGroupsInGlobalReplicationGroupMessage,
  DecreaseNodeGroupsInGlobalReplicationGroupResult as Schemas_DecreaseNodeGroupsInGlobalReplicationGroupResult,
  DecreaseReplicaCountMessage as Schemas_DecreaseReplicaCountMessage,
  DecreaseReplicaCountResult as Schemas_DecreaseReplicaCountResult,
  DefaultUserAssociatedToUserGroupFault as Schemas_DefaultUserAssociatedToUserGroupFault,
  DefaultUserRequired as Schemas_DefaultUserRequired,
  DeleteCacheClusterMessage as Schemas_DeleteCacheClusterMessage,
  DeleteCacheClusterResult as Schemas_DeleteCacheClusterResult,
  DeleteCacheParameterGroupMessage as Schemas_DeleteCacheParameterGroupMessage,
  DeleteCacheSecurityGroupMessage as Schemas_DeleteCacheSecurityGroupMessage,
  DeleteCacheSubnetGroupMessage as Schemas_DeleteCacheSubnetGroupMessage,
  DeleteGlobalReplicationGroupMessage as Schemas_DeleteGlobalReplicationGroupMessage,
  DeleteGlobalReplicationGroupResult as Schemas_DeleteGlobalReplicationGroupResult,
  DeleteReplicationGroupMessage as Schemas_DeleteReplicationGroupMessage,
  DeleteReplicationGroupResult as Schemas_DeleteReplicationGroupResult,
  DeleteServerlessCacheRequest as Schemas_DeleteServerlessCacheRequest,
  DeleteServerlessCacheResponse as Schemas_DeleteServerlessCacheResponse,
  DeleteServerlessCacheSnapshotRequest as Schemas_DeleteServerlessCacheSnapshotRequest,
  DeleteServerlessCacheSnapshotResponse as Schemas_DeleteServerlessCacheSnapshotResponse,
  DeleteSnapshotMessage as Schemas_DeleteSnapshotMessage,
  DeleteSnapshotResult as Schemas_DeleteSnapshotResult,
  DeleteUserGroupMessage as Schemas_DeleteUserGroupMessage,
  DeleteUserMessage as Schemas_DeleteUserMessage,
  DescribeCacheClustersMessage as Schemas_DescribeCacheClustersMessage,
  DescribeCacheEngineVersionsMessage as Schemas_DescribeCacheEngineVersionsMessage,
  DescribeCacheParameterGroupsMessage as Schemas_DescribeCacheParameterGroupsMessage,
  DescribeCacheParametersMessage as Schemas_DescribeCacheParametersMessage,
  DescribeCacheSecurityGroupsMessage as Schemas_DescribeCacheSecurityGroupsMessage,
  DescribeCacheSubnetGroupsMessage as Schemas_DescribeCacheSubnetGroupsMessage,
  DescribeEngineDefaultParametersMessage as Schemas_DescribeEngineDefaultParametersMessage,
  DescribeEngineDefaultParametersResult as Schemas_DescribeEngineDefaultParametersResult,
  DescribeEventsMessage as Schemas_DescribeEventsMessage,
  DescribeGlobalReplicationGroupsMessage as Schemas_DescribeGlobalReplicationGroupsMessage,
  DescribeGlobalReplicationGroupsResult as Schemas_DescribeGlobalReplicationGroupsResult,
  DescribeReplicationGroupsMessage as Schemas_DescribeReplicationGroupsMessage,
  DescribeReservedCacheNodesMessage as Schemas_DescribeReservedCacheNodesMessage,
  DescribeReservedCacheNodesOfferingsMessage as Schemas_DescribeReservedCacheNodesOfferingsMessage,
  DescribeServerlessCacheSnapshotsRequest as Schemas_DescribeServerlessCacheSnapshotsRequest,
  DescribeServerlessCacheSnapshotsResponse as Schemas_DescribeServerlessCacheSnapshotsResponse,
  DescribeServerlessCachesRequest as Schemas_DescribeServerlessCachesRequest,
  DescribeServerlessCachesResponse as Schemas_DescribeServerlessCachesResponse,
  DescribeServiceUpdatesMessage as Schemas_DescribeServiceUpdatesMessage,
  DescribeSnapshotsListMessage as Schemas_DescribeSnapshotsListMessage,
  DescribeSnapshotsMessage as Schemas_DescribeSnapshotsMessage,
  DescribeUpdateActionsMessage as Schemas_DescribeUpdateActionsMessage,
  DescribeUserGroupsMessage as Schemas_DescribeUserGroupsMessage,
  DescribeUserGroupsResult as Schemas_DescribeUserGroupsResult,
  DescribeUsersMessage as Schemas_DescribeUsersMessage,
  DescribeUsersResult as Schemas_DescribeUsersResult,
  DisassociateGlobalReplicationGroupMessage as Schemas_DisassociateGlobalReplicationGroupMessage,
  DisassociateGlobalReplicationGroupResult as Schemas_DisassociateGlobalReplicationGroupResult,
  DuplicateUserNameFault as Schemas_DuplicateUserNameFault,
  EventsMessage as Schemas_EventsMessage,
  ExportServerlessCacheSnapshotRequest as Schemas_ExportServerlessCacheSnapshotRequest,
  ExportServerlessCacheSnapshotResponse as Schemas_ExportServerlessCacheSnapshotResponse,
  FailoverGlobalReplicationGroupMessage as Schemas_FailoverGlobalReplicationGroupMessage,
  FailoverGlobalReplicationGroupResult as Schemas_FailoverGlobalReplicationGroupResult,
  GlobalReplicationGroupAlreadyExistsFault as Schemas_GlobalReplicationGroupAlreadyExistsFault,
  GlobalReplicationGroupNotFoundFault as Schemas_GlobalReplicationGroupNotFoundFault,
  IncreaseNodeGroupsInGlobalReplicationGroupMessage as Schemas_IncreaseNodeGroupsInGlobalReplicationGroupMessage,
  IncreaseNodeGroupsInGlobalReplicationGroupResult as Schemas_IncreaseNodeGroupsInGlobalReplicationGroupResult,
  IncreaseReplicaCountMessage as Schemas_IncreaseReplicaCountMessage,
  IncreaseReplicaCountResult as Schemas_IncreaseReplicaCountResult,
  InsufficientCacheClusterCapacityFault as Schemas_InsufficientCacheClusterCapacityFault,
  InvalidARNFault as Schemas_InvalidARNFault,
  InvalidCacheClusterStateFault as Schemas_InvalidCacheClusterStateFault,
  InvalidCacheParameterGroupStateFault as Schemas_InvalidCacheParameterGroupStateFault,
  InvalidCacheSecurityGroupStateFault as Schemas_InvalidCacheSecurityGroupStateFault,
  InvalidCredentialsException as Schemas_InvalidCredentialsException,
  InvalidGlobalReplicationGroupStateFault as Schemas_InvalidGlobalReplicationGroupStateFault,
  InvalidKMSKeyFault as Schemas_InvalidKMSKeyFault,
  InvalidParameterCombinationException as Schemas_InvalidParameterCombinationException,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  InvalidReplicationGroupStateFault as Schemas_InvalidReplicationGroupStateFault,
  InvalidServerlessCacheSnapshotStateFault as Schemas_InvalidServerlessCacheSnapshotStateFault,
  InvalidServerlessCacheStateFault as Schemas_InvalidServerlessCacheStateFault,
  InvalidSnapshotStateFault as Schemas_InvalidSnapshotStateFault,
  InvalidSubnet as Schemas_InvalidSubnet,
  InvalidUserGroupStateFault as Schemas_InvalidUserGroupStateFault,
  InvalidUserStateFault as Schemas_InvalidUserStateFault,
  InvalidVPCNetworkStateFault as Schemas_InvalidVPCNetworkStateFault,
  ListAllowedNodeTypeModificationsMessage as Schemas_ListAllowedNodeTypeModificationsMessage,
  ListTagsForResourceMessage as Schemas_ListTagsForResourceMessage,
  MigrationHealthFault as Schemas_MigrationHealthFault,
  ModifyCacheClusterMessage as Schemas_ModifyCacheClusterMessage,
  ModifyCacheClusterResult as Schemas_ModifyCacheClusterResult,
  ModifyCacheParameterGroupMessage as Schemas_ModifyCacheParameterGroupMessage,
  ModifyCacheSubnetGroupMessage as Schemas_ModifyCacheSubnetGroupMessage,
  ModifyCacheSubnetGroupResult as Schemas_ModifyCacheSubnetGroupResult,
  ModifyGlobalReplicationGroupMessage as Schemas_ModifyGlobalReplicationGroupMessage,
  ModifyGlobalReplicationGroupResult as Schemas_ModifyGlobalReplicationGroupResult,
  ModifyReplicationGroupMessage as Schemas_ModifyReplicationGroupMessage,
  ModifyReplicationGroupResult as Schemas_ModifyReplicationGroupResult,
  ModifyReplicationGroupShardConfigurationMessage as Schemas_ModifyReplicationGroupShardConfigurationMessage,
  ModifyReplicationGroupShardConfigurationResult as Schemas_ModifyReplicationGroupShardConfigurationResult,
  ModifyServerlessCacheRequest as Schemas_ModifyServerlessCacheRequest,
  ModifyServerlessCacheResponse as Schemas_ModifyServerlessCacheResponse,
  ModifyUserGroupMessage as Schemas_ModifyUserGroupMessage,
  ModifyUserMessage as Schemas_ModifyUserMessage,
  NodeGroupNotFoundFault as Schemas_NodeGroupNotFoundFault,
  NodeGroupsPerReplicationGroupQuotaExceededFault as Schemas_NodeGroupsPerReplicationGroupQuotaExceededFault,
  NodeQuotaForClusterExceededFault as Schemas_NodeQuotaForClusterExceededFault,
  NodeQuotaForCustomerExceededFault as Schemas_NodeQuotaForCustomerExceededFault,
  NoOperationFault as Schemas_NoOperationFault,
  PrepareMigrationRequest as Schemas_PrepareMigrationRequest,
  PrepareMigrationResponse as Schemas_PrepareMigrationResponse,
  PurchaseReservedCacheNodesOfferingMessage as Schemas_PurchaseReservedCacheNodesOfferingMessage,
  PurchaseReservedCacheNodesOfferingResult as Schemas_PurchaseReservedCacheNodesOfferingResult,
  RebalanceSlotsInGlobalReplicationGroupMessage as Schemas_RebalanceSlotsInGlobalReplicationGroupMessage,
  RebalanceSlotsInGlobalReplicationGroupResult as Schemas_RebalanceSlotsInGlobalReplicationGroupResult,
  RebootCacheClusterMessage as Schemas_RebootCacheClusterMessage,
  RebootCacheClusterResult as Schemas_RebootCacheClusterResult,
  RemoveTagsFromResourceMessage as Schemas_RemoveTagsFromResourceMessage,
  ReplicationGroupAlreadyExistsFault as Schemas_ReplicationGroupAlreadyExistsFault,
  ReplicationGroupAlreadyUnderMigrationFault as Schemas_ReplicationGroupAlreadyUnderMigrationFault,
  ReplicationGroupMessage as Schemas_ReplicationGroupMessage,
  ReplicationGroupNotFoundFault as Schemas_ReplicationGroupNotFoundFault,
  ReplicationGroupNotUnderMigrationFault as Schemas_ReplicationGroupNotUnderMigrationFault,
  ReservedCacheNodeAlreadyExistsFault as Schemas_ReservedCacheNodeAlreadyExistsFault,
  ReservedCacheNodeMessage as Schemas_ReservedCacheNodeMessage,
  ReservedCacheNodeNotFoundFault as Schemas_ReservedCacheNodeNotFoundFault,
  ReservedCacheNodeQuotaExceededFault as Schemas_ReservedCacheNodeQuotaExceededFault,
  ReservedCacheNodesOfferingMessage as Schemas_ReservedCacheNodesOfferingMessage,
  ReservedCacheNodesOfferingNotFoundFault as Schemas_ReservedCacheNodesOfferingNotFoundFault,
  ResetCacheParameterGroupMessage as Schemas_ResetCacheParameterGroupMessage,
  RevokeCacheSecurityGroupIngressMessage as Schemas_RevokeCacheSecurityGroupIngressMessage,
  RevokeCacheSecurityGroupIngressResult as Schemas_RevokeCacheSecurityGroupIngressResult,
  ServerlessCacheAlreadyExistsFault as Schemas_ServerlessCacheAlreadyExistsFault,
  ServerlessCacheAlreadyUnderMigrationFault as Schemas_ServerlessCacheAlreadyUnderMigrationFault,
  ServerlessCacheNotFoundFault as Schemas_ServerlessCacheNotFoundFault,
  ServerlessCacheNotUnderMigrationFault as Schemas_ServerlessCacheNotUnderMigrationFault,
  ServerlessCacheQuotaForCustomerExceededFault as Schemas_ServerlessCacheQuotaForCustomerExceededFault,
  ServerlessCacheSnapshotAlreadyExistsFault as Schemas_ServerlessCacheSnapshotAlreadyExistsFault,
  ServerlessCacheSnapshotNotFoundFault as Schemas_ServerlessCacheSnapshotNotFoundFault,
  ServerlessCacheSnapshotQuotaExceededFault as Schemas_ServerlessCacheSnapshotQuotaExceededFault,
  ServiceLinkedRoleNotFoundFault as Schemas_ServiceLinkedRoleNotFoundFault,
  ServiceUpdateNotFoundFault as Schemas_ServiceUpdateNotFoundFault,
  ServiceUpdatesMessage as Schemas_ServiceUpdatesMessage,
  SnapshotAlreadyExistsFault as Schemas_SnapshotAlreadyExistsFault,
  SnapshotFeatureNotSupportedFault as Schemas_SnapshotFeatureNotSupportedFault,
  SnapshotNotFoundFault as Schemas_SnapshotNotFoundFault,
  SnapshotQuotaExceededFault as Schemas_SnapshotQuotaExceededFault,
  StartMigrationMessage as Schemas_StartMigrationMessage,
  StartMigrationResponse as Schemas_StartMigrationResponse,
  StopMigrationRequest as Schemas_StopMigrationRequest,
  StopMigrationResponse as Schemas_StopMigrationResponse,
  SubnetInUse as Schemas_SubnetInUse,
  SubnetNotAllowedFault as Schemas_SubnetNotAllowedFault,
  TagListMessage as Schemas_TagListMessage,
  TagNotFoundFault as Schemas_TagNotFoundFault,
  TagQuotaPerResourceExceeded as Schemas_TagQuotaPerResourceExceeded,
  TestFailoverMessage as Schemas_TestFailoverMessage,
  TestFailoverNotAvailableFault as Schemas_TestFailoverNotAvailableFault,
  TestFailoverResult as Schemas_TestFailoverResult,
  TestMigrationMessage as Schemas_TestMigrationMessage,
  TestMigrationResponse as Schemas_TestMigrationResponse,
  UpdateActionResultsMessage as Schemas_UpdateActionResultsMessage,
  UpdateActionsMessage as Schemas_UpdateActionsMessage,
  User1 as Schemas_User1,
  UserAlreadyExistsFault as Schemas_UserAlreadyExistsFault,
  UserGroup1 as Schemas_UserGroup1,
  UserGroupAlreadyExistsFault as Schemas_UserGroupAlreadyExistsFault,
  UserGroupNotFoundFault as Schemas_UserGroupNotFoundFault,
  UserGroupQuotaExceededFault as Schemas_UserGroupQuotaExceededFault,
  UserNotFoundFault as Schemas_UserNotFoundFault,
  UserQuotaExceededFault as Schemas_UserQuotaExceededFault,
} from "./schemas.js";

export const elastiCacheService: AwsServiceDefinition = {
  service: "com.amazonaws.elasticache#AmazonElastiCacheV9",
  version: "2015-02-02",
  protocol: "awsQuery",
  signingName: "elasticache",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticache.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticache.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticache.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticache.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticache.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticache.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://elasticache-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://elasticache.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticache-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticache-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticache-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticache-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticache-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticache.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticache.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticache.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticache.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticache.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticache.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticache-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticache-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticache-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticache-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticache-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticache-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
  xmlNamespace: "http://elasticache.amazonaws.com/doc/2015-02-02/",
};

const elastiCacheErrorCacheClusterNotFoundFault = {
  name: "CacheClusterNotFoundFault",
  code: "CacheClusterNotFound",
  retryable: null,
  schema: Schemas_CacheClusterNotFoundFault,
};

const elastiCacheErrorCacheParameterGroupNotFoundFault = {
  name: "CacheParameterGroupNotFoundFault",
  code: "CacheParameterGroupNotFound",
  retryable: null,
  schema: Schemas_CacheParameterGroupNotFoundFault,
};

const elastiCacheErrorCacheSecurityGroupNotFoundFault = {
  name: "CacheSecurityGroupNotFoundFault",
  code: "CacheSecurityGroupNotFound",
  retryable: null,
  schema: Schemas_CacheSecurityGroupNotFoundFault,
};

const elastiCacheErrorCacheSubnetGroupNotFoundFault = {
  name: "CacheSubnetGroupNotFoundFault",
  code: "CacheSubnetGroupNotFoundFault",
  retryable: null,
  schema: Schemas_CacheSubnetGroupNotFoundFault,
};

const elastiCacheErrorGlobalReplicationGroupNotFoundFault = {
  name: "GlobalReplicationGroupNotFoundFault",
  code: "GlobalReplicationGroupNotFoundFault",
  retryable: null,
  schema: Schemas_GlobalReplicationGroupNotFoundFault,
};

const elastiCacheErrorInvalidARNFault = {
  name: "InvalidARNFault",
  code: "InvalidARN",
  retryable: null,
  schema: Schemas_InvalidARNFault,
};

const elastiCacheErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  code: "InvalidParameterValue",
  retryable: null,
  schema: Schemas_InvalidParameterValueException,
};

const elastiCacheErrorInvalidReplicationGroupStateFault = {
  name: "InvalidReplicationGroupStateFault",
  code: "InvalidReplicationGroupState",
  retryable: null,
  schema: Schemas_InvalidReplicationGroupStateFault,
};

const elastiCacheErrorInvalidServerlessCacheSnapshotStateFault = {
  name: "InvalidServerlessCacheSnapshotStateFault",
  code: "InvalidServerlessCacheSnapshotStateFault",
  retryable: null,
  schema: Schemas_InvalidServerlessCacheSnapshotStateFault,
};

const elastiCacheErrorInvalidServerlessCacheStateFault = {
  name: "InvalidServerlessCacheStateFault",
  code: "InvalidServerlessCacheStateFault",
  retryable: null,
  schema: Schemas_InvalidServerlessCacheStateFault,
};

const elastiCacheErrorReplicationGroupNotFoundFault = {
  name: "ReplicationGroupNotFoundFault",
  code: "ReplicationGroupNotFoundFault",
  retryable: null,
  schema: Schemas_ReplicationGroupNotFoundFault,
};

const elastiCacheErrorReservedCacheNodeNotFoundFault = {
  name: "ReservedCacheNodeNotFoundFault",
  code: "ReservedCacheNodeNotFound",
  retryable: null,
  schema: Schemas_ReservedCacheNodeNotFoundFault,
};

const elastiCacheErrorServerlessCacheNotFoundFault = {
  name: "ServerlessCacheNotFoundFault",
  code: "ServerlessCacheNotFoundFault",
  retryable: null,
  schema: Schemas_ServerlessCacheNotFoundFault,
};

const elastiCacheErrorServerlessCacheSnapshotNotFoundFault = {
  name: "ServerlessCacheSnapshotNotFoundFault",
  code: "ServerlessCacheSnapshotNotFoundFault",
  retryable: null,
  schema: Schemas_ServerlessCacheSnapshotNotFoundFault,
};

const elastiCacheErrorSnapshotNotFoundFault = {
  name: "SnapshotNotFoundFault",
  code: "SnapshotNotFoundFault",
  retryable: null,
  schema: Schemas_SnapshotNotFoundFault,
};

const elastiCacheErrorTagQuotaPerResourceExceeded = {
  name: "TagQuotaPerResourceExceeded",
  code: "TagQuotaPerResourceExceeded",
  retryable: null,
  schema: Schemas_TagQuotaPerResourceExceeded,
};

const elastiCacheErrorUserGroupNotFoundFault = {
  name: "UserGroupNotFoundFault",
  code: "UserGroupNotFound",
  retryable: null,
  schema: Schemas_UserGroupNotFoundFault,
};

const elastiCacheErrorUserNotFoundFault = {
  name: "UserNotFoundFault",
  code: "UserNotFound",
  retryable: null,
  schema: Schemas_UserNotFoundFault,
};

const elastiCacheErrorAuthorizationAlreadyExistsFault = {
  name: "AuthorizationAlreadyExistsFault",
  code: "AuthorizationAlreadyExists",
  retryable: null,
  schema: Schemas_AuthorizationAlreadyExistsFault,
};

const elastiCacheErrorInvalidCacheSecurityGroupStateFault = {
  name: "InvalidCacheSecurityGroupStateFault",
  code: "InvalidCacheSecurityGroupState",
  retryable: null,
  schema: Schemas_InvalidCacheSecurityGroupStateFault,
};

const elastiCacheErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  code: "InvalidParameterCombination",
  retryable: null,
  schema: Schemas_InvalidParameterCombinationException,
};

const elastiCacheErrorServiceUpdateNotFoundFault = {
  name: "ServiceUpdateNotFoundFault",
  code: "ServiceUpdateNotFoundFault",
  retryable: null,
  schema: Schemas_ServiceUpdateNotFoundFault,
};

const elastiCacheErrorInvalidCacheClusterStateFault = {
  name: "InvalidCacheClusterStateFault",
  code: "InvalidCacheClusterState",
  retryable: null,
  schema: Schemas_InvalidCacheClusterStateFault,
};

const elastiCacheErrorMigrationHealthFault = {
  name: "MigrationHealthFault",
  code: "MigrationHealthFault",
  retryable: null,
  schema: Schemas_MigrationHealthFault,
};

const elastiCacheErrorReplicationGroupNotUnderMigrationFault = {
  name: "ReplicationGroupNotUnderMigrationFault",
  code: "ReplicationGroupNotUnderMigrationFault",
  retryable: null,
  schema: Schemas_ReplicationGroupNotUnderMigrationFault,
};

const elastiCacheErrorServerlessCacheNotUnderMigrationFault = {
  name: "ServerlessCacheNotUnderMigrationFault",
  code: "ServerlessCacheNotUnderMigrationFault",
  retryable: null,
  schema: Schemas_ServerlessCacheNotUnderMigrationFault,
};

const elastiCacheErrorServerlessCacheSnapshotAlreadyExistsFault = {
  name: "ServerlessCacheSnapshotAlreadyExistsFault",
  code: "ServerlessCacheSnapshotAlreadyExistsFault",
  retryable: null,
  schema: Schemas_ServerlessCacheSnapshotAlreadyExistsFault,
};

const elastiCacheErrorServerlessCacheSnapshotQuotaExceededFault = {
  name: "ServerlessCacheSnapshotQuotaExceededFault",
  code: "ServerlessCacheSnapshotQuotaExceededFault",
  retryable: null,
  schema: Schemas_ServerlessCacheSnapshotQuotaExceededFault,
};

const elastiCacheErrorServiceLinkedRoleNotFoundFault = {
  name: "ServiceLinkedRoleNotFoundFault",
  code: "ServiceLinkedRoleNotFoundFault",
  retryable: null,
  schema: Schemas_ServiceLinkedRoleNotFoundFault,
};

const elastiCacheErrorInvalidSnapshotStateFault = {
  name: "InvalidSnapshotStateFault",
  code: "InvalidSnapshotState",
  retryable: null,
  schema: Schemas_InvalidSnapshotStateFault,
};

const elastiCacheErrorSnapshotAlreadyExistsFault = {
  name: "SnapshotAlreadyExistsFault",
  code: "SnapshotAlreadyExistsFault",
  retryable: null,
  schema: Schemas_SnapshotAlreadyExistsFault,
};

const elastiCacheErrorSnapshotQuotaExceededFault = {
  name: "SnapshotQuotaExceededFault",
  code: "SnapshotQuotaExceededFault",
  retryable: null,
  schema: Schemas_SnapshotQuotaExceededFault,
};

const elastiCacheErrorCacheClusterAlreadyExistsFault = {
  name: "CacheClusterAlreadyExistsFault",
  code: "CacheClusterAlreadyExists",
  retryable: null,
  schema: Schemas_CacheClusterAlreadyExistsFault,
};

const elastiCacheErrorClusterQuotaForCustomerExceededFault = {
  name: "ClusterQuotaForCustomerExceededFault",
  code: "ClusterQuotaForCustomerExceeded",
  retryable: null,
  schema: Schemas_ClusterQuotaForCustomerExceededFault,
};

const elastiCacheErrorInsufficientCacheClusterCapacityFault = {
  name: "InsufficientCacheClusterCapacityFault",
  code: "InsufficientCacheClusterCapacity",
  retryable: null,
  schema: Schemas_InsufficientCacheClusterCapacityFault,
};

const elastiCacheErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: Schemas_InvalidVPCNetworkStateFault,
};

const elastiCacheErrorNodeQuotaForClusterExceededFault = {
  name: "NodeQuotaForClusterExceededFault",
  code: "NodeQuotaForClusterExceeded",
  retryable: null,
  schema: Schemas_NodeQuotaForClusterExceededFault,
};

const elastiCacheErrorNodeQuotaForCustomerExceededFault = {
  name: "NodeQuotaForCustomerExceededFault",
  code: "NodeQuotaForCustomerExceeded",
  retryable: null,
  schema: Schemas_NodeQuotaForCustomerExceededFault,
};

const elastiCacheErrorCacheParameterGroupAlreadyExistsFault = {
  name: "CacheParameterGroupAlreadyExistsFault",
  code: "CacheParameterGroupAlreadyExists",
  retryable: null,
  schema: Schemas_CacheParameterGroupAlreadyExistsFault,
};

const elastiCacheErrorCacheParameterGroupQuotaExceededFault = {
  name: "CacheParameterGroupQuotaExceededFault",
  code: "CacheParameterGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_CacheParameterGroupQuotaExceededFault,
};

const elastiCacheErrorInvalidCacheParameterGroupStateFault = {
  name: "InvalidCacheParameterGroupStateFault",
  code: "InvalidCacheParameterGroupState",
  retryable: null,
  schema: Schemas_InvalidCacheParameterGroupStateFault,
};

const elastiCacheErrorCacheSecurityGroupAlreadyExistsFault = {
  name: "CacheSecurityGroupAlreadyExistsFault",
  code: "CacheSecurityGroupAlreadyExists",
  retryable: null,
  schema: Schemas_CacheSecurityGroupAlreadyExistsFault,
};

const elastiCacheErrorCacheSecurityGroupQuotaExceededFault = {
  name: "CacheSecurityGroupQuotaExceededFault",
  code: "QuotaExceeded.CacheSecurityGroup",
  retryable: null,
  schema: Schemas_CacheSecurityGroupQuotaExceededFault,
};

const elastiCacheErrorCacheSubnetGroupAlreadyExistsFault = {
  name: "CacheSubnetGroupAlreadyExistsFault",
  code: "CacheSubnetGroupAlreadyExists",
  retryable: null,
  schema: Schemas_CacheSubnetGroupAlreadyExistsFault,
};

const elastiCacheErrorCacheSubnetGroupQuotaExceededFault = {
  name: "CacheSubnetGroupQuotaExceededFault",
  code: "CacheSubnetGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_CacheSubnetGroupQuotaExceededFault,
};

const elastiCacheErrorCacheSubnetQuotaExceededFault = {
  name: "CacheSubnetQuotaExceededFault",
  code: "CacheSubnetQuotaExceededFault",
  retryable: null,
  schema: Schemas_CacheSubnetQuotaExceededFault,
};

const elastiCacheErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: Schemas_InvalidSubnet,
};

const elastiCacheErrorSubnetNotAllowedFault = {
  name: "SubnetNotAllowedFault",
  code: "SubnetNotAllowedFault",
  retryable: null,
  schema: Schemas_SubnetNotAllowedFault,
};

const elastiCacheErrorGlobalReplicationGroupAlreadyExistsFault = {
  name: "GlobalReplicationGroupAlreadyExistsFault",
  code: "GlobalReplicationGroupAlreadyExistsFault",
  retryable: null,
  schema: Schemas_GlobalReplicationGroupAlreadyExistsFault,
};

const elastiCacheErrorInvalidGlobalReplicationGroupStateFault = {
  name: "InvalidGlobalReplicationGroupStateFault",
  code: "InvalidGlobalReplicationGroupState",
  retryable: null,
  schema: Schemas_InvalidGlobalReplicationGroupStateFault,
};

const elastiCacheErrorInvalidUserGroupStateFault = {
  name: "InvalidUserGroupStateFault",
  code: "InvalidUserGroupState",
  retryable: null,
  schema: Schemas_InvalidUserGroupStateFault,
};

const elastiCacheErrorNodeGroupsPerReplicationGroupQuotaExceededFault = {
  name: "NodeGroupsPerReplicationGroupQuotaExceededFault",
  code: "NodeGroupsPerReplicationGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_NodeGroupsPerReplicationGroupQuotaExceededFault,
};

const elastiCacheErrorReplicationGroupAlreadyExistsFault = {
  name: "ReplicationGroupAlreadyExistsFault",
  code: "ReplicationGroupAlreadyExists",
  retryable: null,
  schema: Schemas_ReplicationGroupAlreadyExistsFault,
};

const elastiCacheErrorInvalidCredentialsException = {
  name: "InvalidCredentialsException",
  code: "InvalidCredentialsException",
  retryable: null,
  schema: Schemas_InvalidCredentialsException,
};

const elastiCacheErrorServerlessCacheAlreadyExistsFault = {
  name: "ServerlessCacheAlreadyExistsFault",
  code: "ServerlessCacheAlreadyExistsFault",
  retryable: null,
  schema: Schemas_ServerlessCacheAlreadyExistsFault,
};

const elastiCacheErrorServerlessCacheQuotaForCustomerExceededFault = {
  name: "ServerlessCacheQuotaForCustomerExceededFault",
  code: "ServerlessCacheQuotaForCustomerExceededFault",
  retryable: null,
  schema: Schemas_ServerlessCacheQuotaForCustomerExceededFault,
};

const elastiCacheErrorSnapshotFeatureNotSupportedFault = {
  name: "SnapshotFeatureNotSupportedFault",
  code: "SnapshotFeatureNotSupportedFault",
  retryable: null,
  schema: Schemas_SnapshotFeatureNotSupportedFault,
};

const elastiCacheErrorDuplicateUserNameFault = {
  name: "DuplicateUserNameFault",
  code: "DuplicateUserName",
  retryable: null,
  schema: Schemas_DuplicateUserNameFault,
};

const elastiCacheErrorUserAlreadyExistsFault = {
  name: "UserAlreadyExistsFault",
  code: "UserAlreadyExists",
  retryable: null,
  schema: Schemas_UserAlreadyExistsFault,
};

const elastiCacheErrorUserQuotaExceededFault = {
  name: "UserQuotaExceededFault",
  code: "UserQuotaExceeded",
  retryable: null,
  schema: Schemas_UserQuotaExceededFault,
};

const elastiCacheErrorDefaultUserRequired = {
  name: "DefaultUserRequired",
  code: "DefaultUserRequired",
  retryable: null,
  schema: Schemas_DefaultUserRequired,
};

const elastiCacheErrorUserGroupAlreadyExistsFault = {
  name: "UserGroupAlreadyExistsFault",
  code: "UserGroupAlreadyExists",
  retryable: null,
  schema: Schemas_UserGroupAlreadyExistsFault,
};

const elastiCacheErrorUserGroupQuotaExceededFault = {
  name: "UserGroupQuotaExceededFault",
  code: "UserGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_UserGroupQuotaExceededFault,
};

const elastiCacheErrorNoOperationFault = {
  name: "NoOperationFault",
  code: "NoOperationFault",
  retryable: null,
  schema: Schemas_NoOperationFault,
};

const elastiCacheErrorCacheSubnetGroupInUse = {
  name: "CacheSubnetGroupInUse",
  code: "CacheSubnetGroupInUse",
  retryable: null,
  schema: Schemas_CacheSubnetGroupInUse,
};

const elastiCacheErrorDefaultUserAssociatedToUserGroupFault = {
  name: "DefaultUserAssociatedToUserGroupFault",
  code: "DefaultUserAssociatedToUserGroup",
  retryable: null,
  schema: Schemas_DefaultUserAssociatedToUserGroupFault,
};

const elastiCacheErrorInvalidUserStateFault = {
  name: "InvalidUserStateFault",
  code: "InvalidUserState",
  retryable: null,
  schema: Schemas_InvalidUserStateFault,
};

const elastiCacheErrorReservedCacheNodesOfferingNotFoundFault = {
  name: "ReservedCacheNodesOfferingNotFoundFault",
  code: "ReservedCacheNodesOfferingNotFound",
  retryable: null,
  schema: Schemas_ReservedCacheNodesOfferingNotFoundFault,
};

const elastiCacheErrorInvalidKMSKeyFault = {
  name: "InvalidKMSKeyFault",
  code: "InvalidKMSKeyFault",
  retryable: null,
  schema: Schemas_InvalidKMSKeyFault,
};

const elastiCacheErrorSubnetInUse = {
  name: "SubnetInUse",
  code: "SubnetInUse",
  retryable: null,
  schema: Schemas_SubnetInUse,
};

const elastiCacheErrorServerlessCacheAlreadyUnderMigrationFault = {
  name: "ServerlessCacheAlreadyUnderMigrationFault",
  code: "ServerlessCacheAlreadyUnderMigrationFault",
  retryable: null,
  schema: Schemas_ServerlessCacheAlreadyUnderMigrationFault,
};

const elastiCacheErrorReservedCacheNodeAlreadyExistsFault = {
  name: "ReservedCacheNodeAlreadyExistsFault",
  code: "ReservedCacheNodeAlreadyExists",
  retryable: null,
  schema: Schemas_ReservedCacheNodeAlreadyExistsFault,
};

const elastiCacheErrorReservedCacheNodeQuotaExceededFault = {
  name: "ReservedCacheNodeQuotaExceededFault",
  code: "ReservedCacheNodeQuotaExceeded",
  retryable: null,
  schema: Schemas_ReservedCacheNodeQuotaExceededFault,
};

const elastiCacheErrorTagNotFoundFault = {
  name: "TagNotFoundFault",
  code: "TagNotFound",
  retryable: null,
  schema: Schemas_TagNotFoundFault,
};

const elastiCacheErrorAuthorizationNotFoundFault = {
  name: "AuthorizationNotFoundFault",
  code: "AuthorizationNotFound",
  retryable: null,
  schema: Schemas_AuthorizationNotFoundFault,
};

const elastiCacheErrorReplicationGroupAlreadyUnderMigrationFault = {
  name: "ReplicationGroupAlreadyUnderMigrationFault",
  code: "ReplicationGroupAlreadyUnderMigrationFault",
  retryable: null,
  schema: Schemas_ReplicationGroupAlreadyUnderMigrationFault,
};

const elastiCacheErrorAPICallRateForCustomerExceededFault = {
  name: "APICallRateForCustomerExceededFault",
  code: "APICallRateForCustomerExceeded",
  retryable: null,
  schema: Schemas_APICallRateForCustomerExceededFault,
};

const elastiCacheErrorNodeGroupNotFoundFault = {
  name: "NodeGroupNotFoundFault",
  code: "NodeGroupNotFoundFault",
  retryable: null,
  schema: Schemas_NodeGroupNotFoundFault,
};

const elastiCacheErrorTestFailoverNotAvailableFault = {
  name: "TestFailoverNotAvailableFault",
  code: "TestFailoverNotAvailableFault",
  retryable: null,
  schema: Schemas_TestFailoverNotAvailableFault,
};

const addTagsToResourceOperation = () =>
  queryOperation({
    name: "AddTagsToResource",
    input: Schemas_AddTagsToResourceMessage,
    output: Schemas_TagListMessage,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorCacheSubnetGroupNotFoundFault,
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidARNFault,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidServerlessCacheSnapshotStateFault,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorReservedCacheNodeNotFoundFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheSnapshotNotFoundFault,
      elastiCacheErrorSnapshotNotFoundFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
      elastiCacheErrorUserGroupNotFoundFault,
      elastiCacheErrorUserNotFoundFault,
    ],
  } as const);

const authorizeCacheSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "AuthorizeCacheSecurityGroupIngress",
    input: Schemas_AuthorizeCacheSecurityGroupIngressMessage,
    output: Schemas_AuthorizeCacheSecurityGroupIngressResult,
    errors: [
      elastiCacheErrorAuthorizationAlreadyExistsFault,
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorInvalidCacheSecurityGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const batchApplyUpdateActionOperation = () =>
  queryOperation({
    name: "BatchApplyUpdateAction",
    input: Schemas_BatchApplyUpdateActionMessage,
    output: Schemas_UpdateActionResultsMessage,
    errors: [
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorServiceUpdateNotFoundFault,
    ],
  } as const);

const batchStopUpdateActionOperation = () =>
  queryOperation({
    name: "BatchStopUpdateAction",
    input: Schemas_BatchStopUpdateActionMessage,
    output: Schemas_UpdateActionResultsMessage,
    errors: [
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorServiceUpdateNotFoundFault,
    ],
  } as const);

const completeMigrationOperation = () =>
  queryOperation({
    name: "CompleteMigration",
    input: Schemas_CompleteMigrationMessage,
    output: Schemas_CompleteMigrationResponse,
    errors: [
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorMigrationHealthFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorReplicationGroupNotUnderMigrationFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheNotUnderMigrationFault,
    ],
  } as const);

const copyServerlessCacheSnapshotOperation = () =>
  queryOperation({
    name: "CopyServerlessCacheSnapshot",
    input: Schemas_CopyServerlessCacheSnapshotRequest,
    output: Schemas_CopyServerlessCacheSnapshotResponse,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidServerlessCacheSnapshotStateFault,
      elastiCacheErrorServerlessCacheSnapshotAlreadyExistsFault,
      elastiCacheErrorServerlessCacheSnapshotNotFoundFault,
      elastiCacheErrorServerlessCacheSnapshotQuotaExceededFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const copySnapshotOperation = () =>
  queryOperation({
    name: "CopySnapshot",
    input: Schemas_CopySnapshotMessage,
    output: Schemas_CopySnapshotResult,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidSnapshotStateFault,
      elastiCacheErrorSnapshotAlreadyExistsFault,
      elastiCacheErrorSnapshotNotFoundFault,
      elastiCacheErrorSnapshotQuotaExceededFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const createCacheClusterOperation = () =>
  queryOperation({
    name: "CreateCacheCluster",
    input: Schemas_CreateCacheClusterMessage,
    output: Schemas_CreateCacheClusterResult,
    errors: [
      elastiCacheErrorCacheClusterAlreadyExistsFault,
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorCacheSubnetGroupNotFoundFault,
      elastiCacheErrorClusterQuotaForCustomerExceededFault,
      elastiCacheErrorInsufficientCacheClusterCapacityFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidVPCNetworkStateFault,
      elastiCacheErrorNodeQuotaForClusterExceededFault,
      elastiCacheErrorNodeQuotaForCustomerExceededFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const createCacheParameterGroupOperation = () =>
  queryOperation({
    name: "CreateCacheParameterGroup",
    input: Schemas_CreateCacheParameterGroupMessage,
    output: Schemas_CreateCacheParameterGroupResult,
    errors: [
      elastiCacheErrorCacheParameterGroupAlreadyExistsFault,
      elastiCacheErrorCacheParameterGroupQuotaExceededFault,
      elastiCacheErrorInvalidCacheParameterGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const createCacheSecurityGroupOperation = () =>
  queryOperation({
    name: "CreateCacheSecurityGroup",
    input: Schemas_CreateCacheSecurityGroupMessage,
    output: Schemas_CreateCacheSecurityGroupResult,
    errors: [
      elastiCacheErrorCacheSecurityGroupAlreadyExistsFault,
      elastiCacheErrorCacheSecurityGroupQuotaExceededFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const createCacheSubnetGroupOperation = () =>
  queryOperation({
    name: "CreateCacheSubnetGroup",
    input: Schemas_CreateCacheSubnetGroupMessage,
    output: Schemas_CreateCacheSubnetGroupResult,
    errors: [
      elastiCacheErrorCacheSubnetGroupAlreadyExistsFault,
      elastiCacheErrorCacheSubnetGroupQuotaExceededFault,
      elastiCacheErrorCacheSubnetQuotaExceededFault,
      elastiCacheErrorInvalidSubnet,
      elastiCacheErrorSubnetNotAllowedFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const createGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "CreateGlobalReplicationGroup",
    input: Schemas_CreateGlobalReplicationGroupMessage,
    output: Schemas_CreateGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupAlreadyExistsFault,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const createReplicationGroupOperation = () =>
  queryOperation({
    name: "CreateReplicationGroup",
    input: Schemas_CreateReplicationGroupMessage,
    output: Schemas_CreateReplicationGroupResult,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorCacheSubnetGroupNotFoundFault,
      elastiCacheErrorClusterQuotaForCustomerExceededFault,
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInsufficientCacheClusterCapacityFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidUserGroupStateFault,
      elastiCacheErrorInvalidVPCNetworkStateFault,
      elastiCacheErrorNodeGroupsPerReplicationGroupQuotaExceededFault,
      elastiCacheErrorNodeQuotaForClusterExceededFault,
      elastiCacheErrorNodeQuotaForCustomerExceededFault,
      elastiCacheErrorReplicationGroupAlreadyExistsFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
      elastiCacheErrorUserGroupNotFoundFault,
    ],
  } as const);

const createServerlessCacheOperation = () =>
  queryOperation({
    name: "CreateServerlessCache",
    input: Schemas_CreateServerlessCacheRequest,
    output: Schemas_CreateServerlessCacheResponse,
    errors: [
      elastiCacheErrorInvalidCredentialsException,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorInvalidUserGroupStateFault,
      elastiCacheErrorServerlessCacheAlreadyExistsFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheQuotaForCustomerExceededFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
      elastiCacheErrorUserGroupNotFoundFault,
    ],
  } as const);

const createServerlessCacheSnapshotOperation = () =>
  queryOperation({
    name: "CreateServerlessCacheSnapshot",
    input: Schemas_CreateServerlessCacheSnapshotRequest,
    output: Schemas_CreateServerlessCacheSnapshotResponse,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheSnapshotAlreadyExistsFault,
      elastiCacheErrorServerlessCacheSnapshotQuotaExceededFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const createSnapshotOperation = () =>
  queryOperation({
    name: "CreateSnapshot",
    input: Schemas_CreateSnapshotMessage,
    output: Schemas_CreateSnapshotResult,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorSnapshotAlreadyExistsFault,
      elastiCacheErrorSnapshotFeatureNotSupportedFault,
      elastiCacheErrorSnapshotQuotaExceededFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const createUserOperation = () =>
  queryOperation({
    name: "CreateUser",
    input: Schemas_CreateUserMessage,
    output: Schemas_User1,
    errors: [
      elastiCacheErrorDuplicateUserNameFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
      elastiCacheErrorUserAlreadyExistsFault,
      elastiCacheErrorUserQuotaExceededFault,
    ],
  } as const);

const createUserGroupOperation = () =>
  queryOperation({
    name: "CreateUserGroup",
    input: Schemas_CreateUserGroupMessage,
    output: Schemas_UserGroup1,
    errors: [
      elastiCacheErrorDefaultUserRequired,
      elastiCacheErrorDuplicateUserNameFault,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
      elastiCacheErrorUserGroupAlreadyExistsFault,
      elastiCacheErrorUserGroupQuotaExceededFault,
      elastiCacheErrorUserNotFoundFault,
    ],
  } as const);

const decreaseNodeGroupsInGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "DecreaseNodeGroupsInGlobalReplicationGroup",
    input: Schemas_DecreaseNodeGroupsInGlobalReplicationGroupMessage,
    output: Schemas_DecreaseNodeGroupsInGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const decreaseReplicaCountOperation = () =>
  queryOperation({
    name: "DecreaseReplicaCount",
    input: Schemas_DecreaseReplicaCountMessage,
    output: Schemas_DecreaseReplicaCountResult,
    errors: [
      elastiCacheErrorClusterQuotaForCustomerExceededFault,
      elastiCacheErrorInsufficientCacheClusterCapacityFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidVPCNetworkStateFault,
      elastiCacheErrorNodeGroupsPerReplicationGroupQuotaExceededFault,
      elastiCacheErrorNodeQuotaForCustomerExceededFault,
      elastiCacheErrorNoOperationFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
    ],
  } as const);

const deleteCacheClusterOperation = () =>
  queryOperation({
    name: "DeleteCacheCluster",
    input: Schemas_DeleteCacheClusterMessage,
    output: Schemas_DeleteCacheClusterResult,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorSnapshotAlreadyExistsFault,
      elastiCacheErrorSnapshotFeatureNotSupportedFault,
      elastiCacheErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const deleteCacheParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteCacheParameterGroup",
    input: Schemas_DeleteCacheParameterGroupMessage,
    output: FxSchema_Void,
    errors: [
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorInvalidCacheParameterGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const deleteCacheSecurityGroupOperation = () =>
  queryOperation({
    name: "DeleteCacheSecurityGroup",
    input: Schemas_DeleteCacheSecurityGroupMessage,
    output: FxSchema_Void,
    errors: [
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorInvalidCacheSecurityGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const deleteCacheSubnetGroupOperation = () =>
  queryOperation({
    name: "DeleteCacheSubnetGroup",
    input: Schemas_DeleteCacheSubnetGroupMessage,
    output: FxSchema_Void,
    errors: [
      elastiCacheErrorCacheSubnetGroupInUse,
      elastiCacheErrorCacheSubnetGroupNotFoundFault,
    ],
  } as const);

const deleteGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "DeleteGlobalReplicationGroup",
    input: Schemas_DeleteGlobalReplicationGroupMessage,
    output: Schemas_DeleteGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const deleteReplicationGroupOperation = () =>
  queryOperation({
    name: "DeleteReplicationGroup",
    input: Schemas_DeleteReplicationGroupMessage,
    output: Schemas_DeleteReplicationGroupResult,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorSnapshotAlreadyExistsFault,
      elastiCacheErrorSnapshotFeatureNotSupportedFault,
      elastiCacheErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const deleteServerlessCacheOperation = () =>
  queryOperation({
    name: "DeleteServerlessCache",
    input: Schemas_DeleteServerlessCacheRequest,
    output: Schemas_DeleteServerlessCacheResponse,
    errors: [
      elastiCacheErrorInvalidCredentialsException,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheSnapshotAlreadyExistsFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
    ],
  } as const);

const deleteServerlessCacheSnapshotOperation = () =>
  queryOperation({
    name: "DeleteServerlessCacheSnapshot",
    input: Schemas_DeleteServerlessCacheSnapshotRequest,
    output: Schemas_DeleteServerlessCacheSnapshotResponse,
    errors: [
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidServerlessCacheSnapshotStateFault,
      elastiCacheErrorServerlessCacheSnapshotNotFoundFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
    ],
  } as const);

const deleteSnapshotOperation = () =>
  queryOperation({
    name: "DeleteSnapshot",
    input: Schemas_DeleteSnapshotMessage,
    output: Schemas_DeleteSnapshotResult,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidSnapshotStateFault,
      elastiCacheErrorSnapshotNotFoundFault,
    ],
  } as const);

const deleteUserOperation = () =>
  queryOperation({
    name: "DeleteUser",
    input: Schemas_DeleteUserMessage,
    output: Schemas_User1,
    errors: [
      elastiCacheErrorDefaultUserAssociatedToUserGroupFault,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidUserStateFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorUserNotFoundFault,
    ],
  } as const);

const deleteUserGroupOperation = () =>
  queryOperation({
    name: "DeleteUserGroup",
    input: Schemas_DeleteUserGroupMessage,
    output: Schemas_UserGroup1,
    errors: [
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidUserGroupStateFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorUserGroupNotFoundFault,
    ],
  } as const);

const describeCacheClustersOperation = () =>
  queryOperation({
    name: "DescribeCacheClusters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeCacheClustersMessage,
    output: Schemas_CacheClusterMessage,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const describeCacheEngineVersionsOperation = () =>
  queryOperation({
    name: "DescribeCacheEngineVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeCacheEngineVersionsMessage,
    output: Schemas_CacheEngineVersionMessage,
    errors: [],
  } as const);

const describeCacheParameterGroupsOperation = () =>
  queryOperation({
    name: "DescribeCacheParameterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeCacheParameterGroupsMessage,
    output: Schemas_CacheParameterGroupsMessage,
    errors: [
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const describeCacheParametersOperation = () =>
  queryOperation({
    name: "DescribeCacheParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeCacheParametersMessage,
    output: Schemas_CacheParameterGroupDetails,
    errors: [
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const describeCacheSecurityGroupsOperation = () =>
  queryOperation({
    name: "DescribeCacheSecurityGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeCacheSecurityGroupsMessage,
    output: Schemas_CacheSecurityGroupMessage,
    errors: [
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const describeCacheSubnetGroupsOperation = () =>
  queryOperation({
    name: "DescribeCacheSubnetGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeCacheSubnetGroupsMessage,
    output: Schemas_CacheSubnetGroupMessage,
    errors: [elastiCacheErrorCacheSubnetGroupNotFoundFault],
  } as const);

const describeEngineDefaultParametersOperation = () =>
  queryOperation({
    name: "DescribeEngineDefaultParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "EngineDefaults.Marker",
    },
    input: Schemas_DescribeEngineDefaultParametersMessage,
    output: Schemas_DescribeEngineDefaultParametersResult,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const describeEventsOperation = () =>
  queryOperation({
    name: "DescribeEvents",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeEventsMessage,
    output: Schemas_EventsMessage,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const describeGlobalReplicationGroupsOperation = () =>
  queryOperation({
    name: "DescribeGlobalReplicationGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeGlobalReplicationGroupsMessage,
    output: Schemas_DescribeGlobalReplicationGroupsResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const describeReplicationGroupsOperation = () =>
  queryOperation({
    name: "DescribeReplicationGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeReplicationGroupsMessage,
    output: Schemas_ReplicationGroupMessage,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorReplicationGroupNotFoundFault,
    ],
  } as const);

const describeReservedCacheNodesOperation = () =>
  queryOperation({
    name: "DescribeReservedCacheNodes",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeReservedCacheNodesMessage,
    output: Schemas_ReservedCacheNodeMessage,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorReservedCacheNodeNotFoundFault,
    ],
  } as const);

const describeReservedCacheNodesOfferingsOperation = () =>
  queryOperation({
    name: "DescribeReservedCacheNodesOfferings",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeReservedCacheNodesOfferingsMessage,
    output: Schemas_ReservedCacheNodesOfferingMessage,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorReservedCacheNodesOfferingNotFoundFault,
    ],
  } as const);

const describeServerlessCacheSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeServerlessCacheSnapshots",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas_DescribeServerlessCacheSnapshotsRequest,
    output: Schemas_DescribeServerlessCacheSnapshotsResponse,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheSnapshotNotFoundFault,
    ],
  } as const);

const describeServerlessCachesOperation = () =>
  queryOperation({
    name: "DescribeServerlessCaches",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas_DescribeServerlessCachesRequest,
    output: Schemas_DescribeServerlessCachesResponse,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorServerlessCacheNotFoundFault,
    ],
  } as const);

const describeServiceUpdatesOperation = () =>
  queryOperation({
    name: "DescribeServiceUpdates",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeServiceUpdatesMessage,
    output: Schemas_ServiceUpdatesMessage,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorServiceUpdateNotFoundFault,
    ],
  } as const);

const describeSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeSnapshots",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeSnapshotsMessage,
    output: Schemas_DescribeSnapshotsListMessage,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorSnapshotNotFoundFault,
    ],
  } as const);

const describeUpdateActionsOperation = () =>
  queryOperation({
    name: "DescribeUpdateActions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeUpdateActionsMessage,
    output: Schemas_UpdateActionsMessage,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const describeUserGroupsOperation = () =>
  queryOperation({
    name: "DescribeUserGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeUserGroupsMessage,
    output: Schemas_DescribeUserGroupsResult,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorUserGroupNotFoundFault,
    ],
  } as const);

const describeUsersOperation = () =>
  queryOperation({
    name: "DescribeUsers",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeUsersMessage,
    output: Schemas_DescribeUsersResult,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorUserNotFoundFault,
    ],
  } as const);

const disassociateGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "DisassociateGlobalReplicationGroup",
    input: Schemas_DisassociateGlobalReplicationGroupMessage,
    output: Schemas_DisassociateGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const exportServerlessCacheSnapshotOperation = () =>
  queryOperation({
    name: "ExportServerlessCacheSnapshot",
    input: Schemas_ExportServerlessCacheSnapshotRequest,
    output: Schemas_ExportServerlessCacheSnapshotResponse,
    errors: [
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidServerlessCacheSnapshotStateFault,
      elastiCacheErrorServerlessCacheSnapshotNotFoundFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
    ],
  } as const);

const failoverGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "FailoverGlobalReplicationGroup",
    input: Schemas_FailoverGlobalReplicationGroupMessage,
    output: Schemas_FailoverGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const increaseNodeGroupsInGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "IncreaseNodeGroupsInGlobalReplicationGroup",
    input: Schemas_IncreaseNodeGroupsInGlobalReplicationGroupMessage,
    output: Schemas_IncreaseNodeGroupsInGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const increaseReplicaCountOperation = () =>
  queryOperation({
    name: "IncreaseReplicaCount",
    input: Schemas_IncreaseReplicaCountMessage,
    output: Schemas_IncreaseReplicaCountResult,
    errors: [
      elastiCacheErrorClusterQuotaForCustomerExceededFault,
      elastiCacheErrorInsufficientCacheClusterCapacityFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidKMSKeyFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidVPCNetworkStateFault,
      elastiCacheErrorNodeGroupsPerReplicationGroupQuotaExceededFault,
      elastiCacheErrorNodeQuotaForCustomerExceededFault,
      elastiCacheErrorNoOperationFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
    ],
  } as const);

const listAllowedNodeTypeModificationsOperation = () =>
  queryOperation({
    name: "ListAllowedNodeTypeModifications",
    input: Schemas_ListAllowedNodeTypeModificationsMessage,
    output: Schemas_AllowedNodeTypeModificationsMessage,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorReplicationGroupNotFoundFault,
    ],
  } as const);

const listTagsForResourceOperation = () =>
  queryOperation({
    name: "ListTagsForResource",
    input: Schemas_ListTagsForResourceMessage,
    output: Schemas_TagListMessage,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorCacheSubnetGroupNotFoundFault,
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidARNFault,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidServerlessCacheSnapshotStateFault,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorReservedCacheNodeNotFoundFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheSnapshotNotFoundFault,
      elastiCacheErrorSnapshotNotFoundFault,
      elastiCacheErrorUserGroupNotFoundFault,
      elastiCacheErrorUserNotFoundFault,
    ],
  } as const);

const modifyCacheClusterOperation = () =>
  queryOperation({
    name: "ModifyCacheCluster",
    input: Schemas_ModifyCacheClusterMessage,
    output: Schemas_ModifyCacheClusterResult,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorInsufficientCacheClusterCapacityFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidCacheSecurityGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidVPCNetworkStateFault,
      elastiCacheErrorNodeQuotaForClusterExceededFault,
      elastiCacheErrorNodeQuotaForCustomerExceededFault,
    ],
  } as const);

const modifyCacheParameterGroupOperation = () =>
  queryOperation({
    name: "ModifyCacheParameterGroup",
    input: Schemas_ModifyCacheParameterGroupMessage,
    output: Schemas_CacheParameterGroupNameMessage,
    errors: [
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorInvalidCacheParameterGroupStateFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const modifyCacheSubnetGroupOperation = () =>
  queryOperation({
    name: "ModifyCacheSubnetGroup",
    input: Schemas_ModifyCacheSubnetGroupMessage,
    output: Schemas_ModifyCacheSubnetGroupResult,
    errors: [
      elastiCacheErrorCacheSubnetGroupNotFoundFault,
      elastiCacheErrorCacheSubnetQuotaExceededFault,
      elastiCacheErrorInvalidSubnet,
      elastiCacheErrorSubnetInUse,
      elastiCacheErrorSubnetNotAllowedFault,
    ],
  } as const);

const modifyGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "ModifyGlobalReplicationGroup",
    input: Schemas_ModifyGlobalReplicationGroupMessage,
    output: Schemas_ModifyGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const modifyReplicationGroupOperation = () =>
  queryOperation({
    name: "ModifyReplicationGroup",
    input: Schemas_ModifyReplicationGroupMessage,
    output: Schemas_ModifyReplicationGroupResult,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorInsufficientCacheClusterCapacityFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidCacheSecurityGroupStateFault,
      elastiCacheErrorInvalidKMSKeyFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidUserGroupStateFault,
      elastiCacheErrorInvalidVPCNetworkStateFault,
      elastiCacheErrorNodeQuotaForClusterExceededFault,
      elastiCacheErrorNodeQuotaForCustomerExceededFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorUserGroupNotFoundFault,
    ],
  } as const);

const modifyReplicationGroupShardConfigurationOperation = () =>
  queryOperation({
    name: "ModifyReplicationGroupShardConfiguration",
    input: Schemas_ModifyReplicationGroupShardConfigurationMessage,
    output: Schemas_ModifyReplicationGroupShardConfigurationResult,
    errors: [
      elastiCacheErrorInsufficientCacheClusterCapacityFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidKMSKeyFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidVPCNetworkStateFault,
      elastiCacheErrorNodeGroupsPerReplicationGroupQuotaExceededFault,
      elastiCacheErrorNodeQuotaForCustomerExceededFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
    ],
  } as const);

const modifyServerlessCacheOperation = () =>
  queryOperation({
    name: "ModifyServerlessCache",
    input: Schemas_ModifyServerlessCacheRequest,
    output: Schemas_ModifyServerlessCacheResponse,
    errors: [
      elastiCacheErrorInvalidCredentialsException,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorInvalidUserGroupStateFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorUserGroupNotFoundFault,
    ],
  } as const);

const modifyUserOperation = () =>
  queryOperation({
    name: "ModifyUser",
    input: Schemas_ModifyUserMessage,
    output: Schemas_User1,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidUserStateFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorUserNotFoundFault,
    ],
  } as const);

const modifyUserGroupOperation = () =>
  queryOperation({
    name: "ModifyUserGroup",
    input: Schemas_ModifyUserGroupMessage,
    output: Schemas_UserGroup1,
    errors: [
      elastiCacheErrorDefaultUserRequired,
      elastiCacheErrorDuplicateUserNameFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidUserGroupStateFault,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorUserGroupNotFoundFault,
      elastiCacheErrorUserNotFoundFault,
    ],
  } as const);

const prepareMigrationOperation = () =>
  queryOperation({
    name: "PrepareMigration",
    input: Schemas_PrepareMigrationRequest,
    output: Schemas_PrepareMigrationResponse,
    errors: [
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorServerlessCacheAlreadyUnderMigrationFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
    ],
  } as const);

const purchaseReservedCacheNodesOfferingOperation = () =>
  queryOperation({
    name: "PurchaseReservedCacheNodesOffering",
    input: Schemas_PurchaseReservedCacheNodesOfferingMessage,
    output: Schemas_PurchaseReservedCacheNodesOfferingResult,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorReservedCacheNodeAlreadyExistsFault,
      elastiCacheErrorReservedCacheNodeQuotaExceededFault,
      elastiCacheErrorReservedCacheNodesOfferingNotFoundFault,
      elastiCacheErrorTagQuotaPerResourceExceeded,
    ],
  } as const);

const rebalanceSlotsInGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "RebalanceSlotsInGlobalReplicationGroup",
    input: Schemas_RebalanceSlotsInGlobalReplicationGroupMessage,
    output: Schemas_RebalanceSlotsInGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const rebootCacheClusterOperation = () =>
  queryOperation({
    name: "RebootCacheCluster",
    input: Schemas_RebootCacheClusterMessage,
    output: Schemas_RebootCacheClusterResult,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
    ],
  } as const);

const removeTagsFromResourceOperation = () =>
  queryOperation({
    name: "RemoveTagsFromResource",
    input: Schemas_RemoveTagsFromResourceMessage,
    output: Schemas_TagListMessage,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorCacheSubnetGroupNotFoundFault,
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidARNFault,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidServerlessCacheSnapshotStateFault,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorReservedCacheNodeNotFoundFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheSnapshotNotFoundFault,
      elastiCacheErrorSnapshotNotFoundFault,
      elastiCacheErrorTagNotFoundFault,
      elastiCacheErrorUserGroupNotFoundFault,
      elastiCacheErrorUserNotFoundFault,
    ],
  } as const);

const resetCacheParameterGroupOperation = () =>
  queryOperation({
    name: "ResetCacheParameterGroup",
    input: Schemas_ResetCacheParameterGroupMessage,
    output: Schemas_CacheParameterGroupNameMessage,
    errors: [
      elastiCacheErrorCacheParameterGroupNotFoundFault,
      elastiCacheErrorInvalidCacheParameterGroupStateFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const revokeCacheSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "RevokeCacheSecurityGroupIngress",
    input: Schemas_RevokeCacheSecurityGroupIngressMessage,
    output: Schemas_RevokeCacheSecurityGroupIngressResult,
    errors: [
      elastiCacheErrorAuthorizationNotFoundFault,
      elastiCacheErrorCacheSecurityGroupNotFoundFault,
      elastiCacheErrorInvalidCacheSecurityGroupStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const startMigrationOperation = () =>
  queryOperation({
    name: "StartMigration",
    input: Schemas_StartMigrationMessage,
    output: Schemas_StartMigrationResponse,
    errors: [
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorMigrationHealthFault,
      elastiCacheErrorReplicationGroupAlreadyUnderMigrationFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheNotUnderMigrationFault,
    ],
  } as const);

const stopMigrationOperation = () =>
  queryOperation({
    name: "StopMigration",
    input: Schemas_StopMigrationRequest,
    output: Schemas_StopMigrationResponse,
    errors: [
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidServerlessCacheStateFault,
      elastiCacheErrorServerlessCacheNotFoundFault,
      elastiCacheErrorServerlessCacheNotUnderMigrationFault,
    ],
  } as const);

const testFailoverOperation = () =>
  queryOperation({
    name: "TestFailover",
    input: Schemas_TestFailoverMessage,
    output: Schemas_TestFailoverResult,
    errors: [
      elastiCacheErrorAPICallRateForCustomerExceededFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidKMSKeyFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorNodeGroupNotFoundFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
      elastiCacheErrorTestFailoverNotAvailableFault,
    ],
  } as const);

const testMigrationOperation = () =>
  queryOperation({
    name: "TestMigration",
    input: Schemas_TestMigrationMessage,
    output: Schemas_TestMigrationResponse,
    errors: [
      elastiCacheErrorInvalidCacheClusterStateFault,
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorInvalidReplicationGroupStateFault,
      elastiCacheErrorReplicationGroupAlreadyUnderMigrationFault,
      elastiCacheErrorReplicationGroupNotFoundFault,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  elastiCacheService.version,
);

/** A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see Resource-level permissions. */
export const makeAddTagsToResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(addTagsToResourceOperation()),
  );

/** Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism. */
export const makeAuthorizeCacheSecurityGroupIngress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      authorizeCacheSecurityGroupIngressOperation(),
    ),
  );

/** Apply the service update. For more information on service updates and applying them, see Applying Service Updates. */
export const makeBatchApplyUpdateAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(batchApplyUpdateActionOperation()),
  );

/** Stop the service update. For more information on service updates and stopping them, see Stopping Service Updates. */
export const makeBatchStopUpdateAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(batchStopUpdateActionOperation()),
  );

/** Completes the migration of data. */
export const makeCompleteMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(completeMigrationOperation()),
  );

/** Creates a copy of an existing serverless cache’s snapshot. Available for Valkey, Redis OSS and Serverless Memcached only. */
export const makeCopyServerlessCacheSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      copyServerlessCacheSnapshotOperation(),
    ),
  );

/** Makes a copy of an existing snapshot. */
export const makeCopySnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(copySnapshotOperation()),
  );

/** Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached, Valkey or Redis OSS. */
export const makeCreateCacheCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createCacheClusterOperation()),
  );

/** Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup. */
export const makeCreateCacheParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createCacheParameterGroupOperation()),
  );

/** Creates a new cache security group. Use a cache security group to control access to one or more clusters. */
export const makeCreateCacheSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createCacheSecurityGroupOperation()),
  );

/** Creates a new cache subnet group. */
export const makeCreateCacheSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createCacheSubnetGroupOperation()),
  );

/** Global Datastore offers fully managed, fast, reliable and secure cross-region replication. Using Global Datastore with Valkey or Redis OSS, you can create cross-region read replica clusters for ElastiCache to enable low-latency reads and disaster recovery across regions. For more information, see Replication Across Regions Using Global Datastore. */
export const makeCreateGlobalReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      createGlobalReplicationGroupOperation(),
    ),
  );

/** Creates a Valkey or Redis OSS (cluster mode disabled) or a Valkey or Redis OSS (cluster mode enabled) replication group. */
export const makeCreateReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createReplicationGroupOperation()),
  );

/** Creates a serverless cache. */
export const makeCreateServerlessCache = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createServerlessCacheOperation()),
  );

/** This API creates a copy of an entire ServerlessCache at a specific moment in time. Available for Valkey, Redis OSS and Serverless Memcached only. */
export const makeCreateServerlessCacheSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      createServerlessCacheSnapshotOperation(),
    ),
  );

/** Creates a copy of an entire cluster or replication group at a specific moment in time. */
export const makeCreateSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createSnapshotOperation()),
  );

/** For Valkey engine version 7.2 onwards and Redis OSS 6.0 to 7.1: Creates a user. For more information, see Using Role Based Access Control (RBAC). */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createUserOperation()),
  );

/** For Valkey engine version 7.2 onwards and Redis OSS 6.0 to 7.1: Creates a user group. For more information, see Using Role Based Access Control (RBAC) */
export const makeCreateUserGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createUserGroupOperation()),
  );

/** Decreases the number of node groups in a Global datastore */
export const makeDecreaseNodeGroupsInGlobalReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      decreaseNodeGroupsInGlobalReplicationGroupOperation(),
    ),
  );

/** Dynamically decreases the number of replicas in a Valkey or Redis OSS (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Valkey or Redis OSS (cluster mode enabled) replication group. This operation is performed with no cluster down time. */
export const makeDecreaseReplicaCount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(decreaseReplicaCountOperation()),
  );

/** Deletes a previously provisioned cluster. DeleteCacheCluster deletes all associated cache nodes, node endpoints and the cluster itself. When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the cluster; you cannot cancel or revert this operation. */
export const makeDeleteCacheCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteCacheClusterOperation()),
  );

/** Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account. Success means AWS accepted the request. */
export const makeDeleteCacheParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteCacheParameterGroupOperation()),
  );

/** Deletes a cache security group. Success means AWS accepted the request. */
export const makeDeleteCacheSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteCacheSecurityGroupOperation()),
  );

/** Deletes a cache subnet group. Success means AWS accepted the request. */
export const makeDeleteCacheSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteCacheSubnetGroupOperation()),
  );

/** Deleting a Global datastore is a two-step process: */
export const makeDeleteGlobalReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      deleteGlobalReplicationGroupOperation(),
    ),
  );

/** Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting RetainPrimaryCluster=true. */
export const makeDeleteReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteReplicationGroupOperation()),
  );

/** Deletes a specified existing serverless cache. */
export const makeDeleteServerlessCache = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteServerlessCacheOperation()),
  );

/** Deletes an existing serverless cache snapshot. Available for Valkey, Redis OSS and Serverless Memcached only. */
export const makeDeleteServerlessCacheSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      deleteServerlessCacheSnapshotOperation(),
    ),
  );

/** Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation. */
export const makeDeleteSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteSnapshotOperation()),
  );

/** For Valkey engine version 7.2 onwards and Redis OSS 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see Using Role Based Access Control (RBAC). */
export const makeDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteUserOperation()),
  );

/** For Valkey engine version 7.2 onwards and Redis OSS 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see Using Role Based Access Control (RBAC). */
export const makeDeleteUserGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteUserGroupOperation()),
  );

/** Returns information about all provisioned clusters if no cluster identifier is specified, or about a specific cache cluster if a cluster identifier is supplied. This call returns one page. Use describeCacheClustersPages to read subsequent pages. */
export const makeDescribeCacheClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeCacheClustersOperation()),
  );

/** Returns a list of the available cache engines and their versions. This call returns one page. Use describeCacheEngineVersionsPages to read subsequent pages. */
export const makeDescribeCacheEngineVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeCacheEngineVersionsOperation(),
    ),
  );

/** Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group. This call returns one page. Use describeCacheParameterGroupsPages to read subsequent pages. */
export const makeDescribeCacheParameterGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeCacheParameterGroupsOperation(),
    ),
  );

/** Returns the detailed parameter list for a particular cache parameter group. This call returns one page. Use describeCacheParametersPages to read subsequent pages. */
export const makeDescribeCacheParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeCacheParametersOperation()),
  );

/** Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup This call returns one page. Use describeCacheSecurityGroupsPages to read subsequent pages. */
export const makeDescribeCacheSecurityGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeCacheSecurityGroupsOperation(),
    ),
  );

/** Returns a list of cache subnet group descriptions. If a subnet group name is specified, the list contains only the description of that group. This is applicable only when you have ElastiCache in VPC setup. All ElastiCache clusters now launch in VPC by default. This call returns one page. Use describeCacheSubnetGroupsPages to read subsequent pages. */
export const makeDescribeCacheSubnetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeCacheSubnetGroupsOperation()),
  );

/** Returns the default engine and system parameter information for the specified cache engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
export const makeDescribeEngineDefaultParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeEngineDefaultParametersOperation(),
    ),
  );

/** Returns events related to clusters, cache security groups, and cache parameter groups. You can obtain events specific to a particular cluster, cache security group, or cache parameter group by providing the name as a parameter. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeEventsOperation()),
  );

/** Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. This call returns one page. Use describeGlobalReplicationGroupsPages to read subsequent pages. */
export const makeDescribeGlobalReplicationGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeGlobalReplicationGroupsOperation(),
    ),
  );

/** Returns information about a particular replication group. If no identifier is specified, DescribeReplicationGroups returns information about all replication groups. This call returns one page. Use describeReplicationGroupsPages to read subsequent pages. */
export const makeDescribeReplicationGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeReplicationGroupsOperation()),
  );

/** Returns information about reserved cache nodes for this account, or about a specified reserved cache node. This call returns one page. Use describeReservedCacheNodesPages to read subsequent pages. */
export const makeDescribeReservedCacheNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeReservedCacheNodesOperation(),
    ),
  );

/** Lists available reserved cache node offerings. This call returns one page. Use describeReservedCacheNodesOfferingsPages to read subsequent pages. */
export const makeDescribeReservedCacheNodesOfferings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeReservedCacheNodesOfferingsOperation(),
    ),
  );

/** Returns information about serverless cache snapshots. By default, this API lists all of the customer’s serverless cache snapshots. It can also describe a single serverless cache snapshot, or the snapshots associated with a particular serverless cache. Available for Valkey, Redis OSS and Serverless Memcached only. This call returns one page. Use describeServerlessCacheSnapshotsPages to read subsequent pages. */
export const makeDescribeServerlessCacheSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeServerlessCacheSnapshotsOperation(),
    ),
  );

/** Returns information about a specific serverless cache. If no identifier is specified, then the API returns information on all the serverless caches belonging to this Amazon Web Services account. This call returns one page. Use describeServerlessCachesPages to read subsequent pages. */
export const makeDescribeServerlessCaches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeServerlessCachesOperation()),
  );

/** Returns details of the service updates This call returns one page. Use describeServiceUpdatesPages to read subsequent pages. */
export const makeDescribeServiceUpdates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeServiceUpdatesOperation()),
  );

/** Returns information about cluster or replication group snapshots. By default, DescribeSnapshots lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
export const makeDescribeSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeSnapshotsOperation()),
  );

/** Returns details of the update actions This call returns one page. Use describeUpdateActionsPages to read subsequent pages. */
export const makeDescribeUpdateActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeUpdateActionsOperation()),
  );

/** Returns a list of user groups. This call returns one page. Use describeUserGroupsPages to read subsequent pages. */
export const makeDescribeUserGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeUserGroupsOperation()),
  );

/** Returns a list of users. This call returns one page. Use describeUsersPages to read subsequent pages. */
export const makeDescribeUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeUsersOperation()),
  );

/** Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region. */
export const makeDisassociateGlobalReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      disassociateGlobalReplicationGroupOperation(),
    ),
  );

/** Provides the functionality to export the serverless cache snapshot data to Amazon S3. Available for Valkey and Redis OSS only. */
export const makeExportServerlessCacheSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      exportServerlessCacheSnapshotOperation(),
    ),
  );

/** Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary. */
export const makeFailoverGlobalReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      failoverGlobalReplicationGroupOperation(),
    ),
  );

/** Increase the number of node groups in the Global datastore */
export const makeIncreaseNodeGroupsInGlobalReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      increaseNodeGroupsInGlobalReplicationGroupOperation(),
    ),
  );

/** Dynamically increases the number of replicas in a Valkey or Redis OSS (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Valkey or Redis OSS (cluster mode enabled) replication group. This operation is performed with no cluster down time. */
export const makeIncreaseReplicaCount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(increaseReplicaCountOperation()),
  );

/** Lists all available node types that you can scale with your cluster's replication group's current node type. */
export const makeListAllowedNodeTypeModifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      listAllowedNodeTypeModificationsOperation(),
    ),
  );

/** Lists all tags currently on a named resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(listTagsForResourceOperation()),
  );

/** Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values. */
export const makeModifyCacheCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyCacheClusterOperation()),
  );

/** Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs. */
export const makeModifyCacheParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyCacheParameterGroupOperation()),
  );

/** Modifies an existing cache subnet group. */
export const makeModifyCacheSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyCacheSubnetGroupOperation()),
  );

/** Modifies the settings for a Global datastore. */
export const makeModifyGlobalReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      modifyGlobalReplicationGroupOperation(),
    ),
  );

/** Modifies the settings for a replication group. This is limited to Valkey and Redis OSS 7 and above. */
export const makeModifyReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyReplicationGroupOperation()),
  );

/** Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards. */
export const makeModifyReplicationGroupShardConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      modifyReplicationGroupShardConfigurationOperation(),
    ),
  );

/** This API modifies the attributes of a serverless cache. */
export const makeModifyServerlessCache = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyServerlessCacheOperation()),
  );

/** Changes user password(s) and/or access string. */
export const makeModifyUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyUserOperation()),
  );

/** Changes the list of users that belong to the user group. */
export const makeModifyUserGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyUserGroupOperation()),
  );

/** Prepares the serverless cache for data migration by validating the configuration and setting up the migration resources. */
export const makePrepareMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(prepareMigrationOperation()),
  );

/** Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see Managing Costs with Reserved Nodes. */
export const makePurchaseReservedCacheNodesOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      purchaseReservedCacheNodesOfferingOperation(),
    ),
  );

/** Redistribute slots to ensure uniform distribution across existing shards in the cluster. */
export const makeRebalanceSlotsInGlobalReplicationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      rebalanceSlotsInGlobalReplicationGroupOperation(),
    ),
  );

/** Reboots some, or all, of the cache nodes within a provisioned cluster. This operation applies any modified cache parameter groups to the cluster. The reboot operation takes place as soon as possible, and results in a momentary outage to the cluster. During the reboot, the cluster status is set to REBOOTING. */
export const makeRebootCacheCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(rebootCacheClusterOperation()),
  );

/** Removes the tags identified by the TagKeys list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see Resource-level permissions. */
export const makeRemoveTagsFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(removeTagsFromResourceOperation()),
  );

/** Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the ResetAllParameters and CacheParameterGroupName parameters. */
export const makeResetCacheParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(resetCacheParameterGroupOperation()),
  );

/** Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized. */
export const makeRevokeCacheSecurityGroupIngress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      revokeCacheSecurityGroupIngressOperation(),
    ),
  );

/** Starts the migration of data. */
export const makeStartMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(startMigrationOperation()),
  );

/** Stops an ongoing data sync between the source and the serverless cache. The migration remains open and the data sync can be restarted. This operation is valid only while the migration is syncing; during cutover it returns InvalidServerlessCacheStateFault. */
export const makeStopMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(stopMigrationOperation()),
  );

/** Represents the input of a TestFailover operation which tests automatic failover on a specified node group (called shard in the console) in a replication group (called cluster in the console). */
export const makeTestFailover = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(testFailoverOperation()),
  );

/** Async API to test connection between source and target replication group. */
export const makeTestMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(testMigrationOperation()),
  );

/** The makeElastiCacheClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElastiCacheClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(elastiCacheService);
    const bindOperationPages = aws.bindOperationPages(elastiCacheService);
    const describeCacheClustersOperationDefinition =
      describeCacheClustersOperation();
    const describeCacheEngineVersionsOperationDefinition =
      describeCacheEngineVersionsOperation();
    const describeCacheParameterGroupsOperationDefinition =
      describeCacheParameterGroupsOperation();
    const describeCacheParametersOperationDefinition =
      describeCacheParametersOperation();
    const describeCacheSecurityGroupsOperationDefinition =
      describeCacheSecurityGroupsOperation();
    const describeCacheSubnetGroupsOperationDefinition =
      describeCacheSubnetGroupsOperation();
    const describeEngineDefaultParametersOperationDefinition =
      describeEngineDefaultParametersOperation();
    const describeEventsOperationDefinition = describeEventsOperation();
    const describeGlobalReplicationGroupsOperationDefinition =
      describeGlobalReplicationGroupsOperation();
    const describeReplicationGroupsOperationDefinition =
      describeReplicationGroupsOperation();
    const describeReservedCacheNodesOperationDefinition =
      describeReservedCacheNodesOperation();
    const describeReservedCacheNodesOfferingsOperationDefinition =
      describeReservedCacheNodesOfferingsOperation();
    const describeServerlessCacheSnapshotsOperationDefinition =
      describeServerlessCacheSnapshotsOperation();
    const describeServerlessCachesOperationDefinition =
      describeServerlessCachesOperation();
    const describeServiceUpdatesOperationDefinition =
      describeServiceUpdatesOperation();
    const describeSnapshotsOperationDefinition = describeSnapshotsOperation();
    const describeUpdateActionsOperationDefinition =
      describeUpdateActionsOperation();
    const describeUserGroupsOperationDefinition = describeUserGroupsOperation();
    const describeUsersOperationDefinition = describeUsersOperation();
    return {
      /** A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see Resource-level permissions. */
      addTagsToResource: bindOperation(addTagsToResourceOperation()),
      /** Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism. */
      authorizeCacheSecurityGroupIngress: bindOperation(
        authorizeCacheSecurityGroupIngressOperation(),
      ),
      /** Apply the service update. For more information on service updates and applying them, see Applying Service Updates. */
      batchApplyUpdateAction: bindOperation(batchApplyUpdateActionOperation()),
      /** Stop the service update. For more information on service updates and stopping them, see Stopping Service Updates. */
      batchStopUpdateAction: bindOperation(batchStopUpdateActionOperation()),
      /** Completes the migration of data. */
      completeMigration: bindOperation(completeMigrationOperation()),
      /** Creates a copy of an existing serverless cache’s snapshot. Available for Valkey, Redis OSS and Serverless Memcached only. */
      copyServerlessCacheSnapshot: bindOperation(
        copyServerlessCacheSnapshotOperation(),
      ),
      /** Makes a copy of an existing snapshot. */
      copySnapshot: bindOperation(copySnapshotOperation()),
      /** Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached, Valkey or Redis OSS. */
      createCacheCluster: bindOperation(createCacheClusterOperation()),
      /** Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup. */
      createCacheParameterGroup: bindOperation(
        createCacheParameterGroupOperation(),
      ),
      /** Creates a new cache security group. Use a cache security group to control access to one or more clusters. */
      createCacheSecurityGroup: bindOperation(
        createCacheSecurityGroupOperation(),
      ),
      /** Creates a new cache subnet group. */
      createCacheSubnetGroup: bindOperation(createCacheSubnetGroupOperation()),
      /** Global Datastore offers fully managed, fast, reliable and secure cross-region replication. Using Global Datastore with Valkey or Redis OSS, you can create cross-region read replica clusters for ElastiCache to enable low-latency reads and disaster recovery across regions. For more information, see Replication Across Regions Using Global Datastore. */
      createGlobalReplicationGroup: bindOperation(
        createGlobalReplicationGroupOperation(),
      ),
      /** Creates a Valkey or Redis OSS (cluster mode disabled) or a Valkey or Redis OSS (cluster mode enabled) replication group. */
      createReplicationGroup: bindOperation(createReplicationGroupOperation()),
      /** Creates a serverless cache. */
      createServerlessCache: bindOperation(createServerlessCacheOperation()),
      /** This API creates a copy of an entire ServerlessCache at a specific moment in time. Available for Valkey, Redis OSS and Serverless Memcached only. */
      createServerlessCacheSnapshot: bindOperation(
        createServerlessCacheSnapshotOperation(),
      ),
      /** Creates a copy of an entire cluster or replication group at a specific moment in time. */
      createSnapshot: bindOperation(createSnapshotOperation()),
      /** For Valkey engine version 7.2 onwards and Redis OSS 6.0 to 7.1: Creates a user. For more information, see Using Role Based Access Control (RBAC). */
      createUser: bindOperation(createUserOperation()),
      /** For Valkey engine version 7.2 onwards and Redis OSS 6.0 to 7.1: Creates a user group. For more information, see Using Role Based Access Control (RBAC) */
      createUserGroup: bindOperation(createUserGroupOperation()),
      /** Decreases the number of node groups in a Global datastore */
      decreaseNodeGroupsInGlobalReplicationGroup: bindOperation(
        decreaseNodeGroupsInGlobalReplicationGroupOperation(),
      ),
      /** Dynamically decreases the number of replicas in a Valkey or Redis OSS (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Valkey or Redis OSS (cluster mode enabled) replication group. This operation is performed with no cluster down time. */
      decreaseReplicaCount: bindOperation(decreaseReplicaCountOperation()),
      /** Deletes a previously provisioned cluster. DeleteCacheCluster deletes all associated cache nodes, node endpoints and the cluster itself. When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the cluster; you cannot cancel or revert this operation. */
      deleteCacheCluster: bindOperation(deleteCacheClusterOperation()),
      /** Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account. Success means AWS accepted the request. */
      deleteCacheParameterGroup: bindOperation(
        deleteCacheParameterGroupOperation(),
      ),
      /** Deletes a cache security group. Success means AWS accepted the request. */
      deleteCacheSecurityGroup: bindOperation(
        deleteCacheSecurityGroupOperation(),
      ),
      /** Deletes a cache subnet group. Success means AWS accepted the request. */
      deleteCacheSubnetGroup: bindOperation(deleteCacheSubnetGroupOperation()),
      /** Deleting a Global datastore is a two-step process: */
      deleteGlobalReplicationGroup: bindOperation(
        deleteGlobalReplicationGroupOperation(),
      ),
      /** Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting RetainPrimaryCluster=true. */
      deleteReplicationGroup: bindOperation(deleteReplicationGroupOperation()),
      /** Deletes a specified existing serverless cache. */
      deleteServerlessCache: bindOperation(deleteServerlessCacheOperation()),
      /** Deletes an existing serverless cache snapshot. Available for Valkey, Redis OSS and Serverless Memcached only. */
      deleteServerlessCacheSnapshot: bindOperation(
        deleteServerlessCacheSnapshotOperation(),
      ),
      /** Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation. */
      deleteSnapshot: bindOperation(deleteSnapshotOperation()),
      /** For Valkey engine version 7.2 onwards and Redis OSS 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see Using Role Based Access Control (RBAC). */
      deleteUser: bindOperation(deleteUserOperation()),
      /** For Valkey engine version 7.2 onwards and Redis OSS 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see Using Role Based Access Control (RBAC). */
      deleteUserGroup: bindOperation(deleteUserGroupOperation()),
      /** Returns information about all provisioned clusters if no cluster identifier is specified, or about a specific cache cluster if a cluster identifier is supplied. This call returns one page. Use describeCacheClustersPages to read subsequent pages. */
      describeCacheClusters: bindOperation(
        describeCacheClustersOperationDefinition,
      ),
      /** Returns a list of the available cache engines and their versions. This call returns one page. Use describeCacheEngineVersionsPages to read subsequent pages. */
      describeCacheEngineVersions: bindOperation(
        describeCacheEngineVersionsOperationDefinition,
      ),
      /** Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group. This call returns one page. Use describeCacheParameterGroupsPages to read subsequent pages. */
      describeCacheParameterGroups: bindOperation(
        describeCacheParameterGroupsOperationDefinition,
      ),
      /** Returns the detailed parameter list for a particular cache parameter group. This call returns one page. Use describeCacheParametersPages to read subsequent pages. */
      describeCacheParameters: bindOperation(
        describeCacheParametersOperationDefinition,
      ),
      /** Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup This call returns one page. Use describeCacheSecurityGroupsPages to read subsequent pages. */
      describeCacheSecurityGroups: bindOperation(
        describeCacheSecurityGroupsOperationDefinition,
      ),
      /** Returns a list of cache subnet group descriptions. If a subnet group name is specified, the list contains only the description of that group. This is applicable only when you have ElastiCache in VPC setup. All ElastiCache clusters now launch in VPC by default. This call returns one page. Use describeCacheSubnetGroupsPages to read subsequent pages. */
      describeCacheSubnetGroups: bindOperation(
        describeCacheSubnetGroupsOperationDefinition,
      ),
      /** Returns the default engine and system parameter information for the specified cache engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
      describeEngineDefaultParameters: bindOperation(
        describeEngineDefaultParametersOperationDefinition,
      ),
      /** Returns events related to clusters, cache security groups, and cache parameter groups. You can obtain events specific to a particular cluster, cache security group, or cache parameter group by providing the name as a parameter. This call returns one page. Use describeEventsPages to read subsequent pages. */
      describeEvents: bindOperation(describeEventsOperationDefinition),
      /** Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. This call returns one page. Use describeGlobalReplicationGroupsPages to read subsequent pages. */
      describeGlobalReplicationGroups: bindOperation(
        describeGlobalReplicationGroupsOperationDefinition,
      ),
      /** Returns information about a particular replication group. If no identifier is specified, DescribeReplicationGroups returns information about all replication groups. This call returns one page. Use describeReplicationGroupsPages to read subsequent pages. */
      describeReplicationGroups: bindOperation(
        describeReplicationGroupsOperationDefinition,
      ),
      /** Returns information about reserved cache nodes for this account, or about a specified reserved cache node. This call returns one page. Use describeReservedCacheNodesPages to read subsequent pages. */
      describeReservedCacheNodes: bindOperation(
        describeReservedCacheNodesOperationDefinition,
      ),
      /** Lists available reserved cache node offerings. This call returns one page. Use describeReservedCacheNodesOfferingsPages to read subsequent pages. */
      describeReservedCacheNodesOfferings: bindOperation(
        describeReservedCacheNodesOfferingsOperationDefinition,
      ),
      /** Returns information about serverless cache snapshots. By default, this API lists all of the customer’s serverless cache snapshots. It can also describe a single serverless cache snapshot, or the snapshots associated with a particular serverless cache. Available for Valkey, Redis OSS and Serverless Memcached only. This call returns one page. Use describeServerlessCacheSnapshotsPages to read subsequent pages. */
      describeServerlessCacheSnapshots: bindOperation(
        describeServerlessCacheSnapshotsOperationDefinition,
      ),
      /** Returns information about a specific serverless cache. If no identifier is specified, then the API returns information on all the serverless caches belonging to this Amazon Web Services account. This call returns one page. Use describeServerlessCachesPages to read subsequent pages. */
      describeServerlessCaches: bindOperation(
        describeServerlessCachesOperationDefinition,
      ),
      /** Returns details of the service updates This call returns one page. Use describeServiceUpdatesPages to read subsequent pages. */
      describeServiceUpdates: bindOperation(
        describeServiceUpdatesOperationDefinition,
      ),
      /** Returns information about cluster or replication group snapshots. By default, DescribeSnapshots lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
      describeSnapshots: bindOperation(describeSnapshotsOperationDefinition),
      /** Returns details of the update actions This call returns one page. Use describeUpdateActionsPages to read subsequent pages. */
      describeUpdateActions: bindOperation(
        describeUpdateActionsOperationDefinition,
      ),
      /** Returns a list of user groups. This call returns one page. Use describeUserGroupsPages to read subsequent pages. */
      describeUserGroups: bindOperation(describeUserGroupsOperationDefinition),
      /** Returns a list of users. This call returns one page. Use describeUsersPages to read subsequent pages. */
      describeUsers: bindOperation(describeUsersOperationDefinition),
      /** Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region. */
      disassociateGlobalReplicationGroup: bindOperation(
        disassociateGlobalReplicationGroupOperation(),
      ),
      /** Provides the functionality to export the serverless cache snapshot data to Amazon S3. Available for Valkey and Redis OSS only. */
      exportServerlessCacheSnapshot: bindOperation(
        exportServerlessCacheSnapshotOperation(),
      ),
      /** Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary. */
      failoverGlobalReplicationGroup: bindOperation(
        failoverGlobalReplicationGroupOperation(),
      ),
      /** Increase the number of node groups in the Global datastore */
      increaseNodeGroupsInGlobalReplicationGroup: bindOperation(
        increaseNodeGroupsInGlobalReplicationGroupOperation(),
      ),
      /** Dynamically increases the number of replicas in a Valkey or Redis OSS (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Valkey or Redis OSS (cluster mode enabled) replication group. This operation is performed with no cluster down time. */
      increaseReplicaCount: bindOperation(increaseReplicaCountOperation()),
      /** Lists all available node types that you can scale with your cluster's replication group's current node type. */
      listAllowedNodeTypeModifications: bindOperation(
        listAllowedNodeTypeModificationsOperation(),
      ),
      /** Lists all tags currently on a named resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values. */
      modifyCacheCluster: bindOperation(modifyCacheClusterOperation()),
      /** Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs. */
      modifyCacheParameterGroup: bindOperation(
        modifyCacheParameterGroupOperation(),
      ),
      /** Modifies an existing cache subnet group. */
      modifyCacheSubnetGroup: bindOperation(modifyCacheSubnetGroupOperation()),
      /** Modifies the settings for a Global datastore. */
      modifyGlobalReplicationGroup: bindOperation(
        modifyGlobalReplicationGroupOperation(),
      ),
      /** Modifies the settings for a replication group. This is limited to Valkey and Redis OSS 7 and above. */
      modifyReplicationGroup: bindOperation(modifyReplicationGroupOperation()),
      /** Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards. */
      modifyReplicationGroupShardConfiguration: bindOperation(
        modifyReplicationGroupShardConfigurationOperation(),
      ),
      /** This API modifies the attributes of a serverless cache. */
      modifyServerlessCache: bindOperation(modifyServerlessCacheOperation()),
      /** Changes user password(s) and/or access string. */
      modifyUser: bindOperation(modifyUserOperation()),
      /** Changes the list of users that belong to the user group. */
      modifyUserGroup: bindOperation(modifyUserGroupOperation()),
      /** Prepares the serverless cache for data migration by validating the configuration and setting up the migration resources. */
      prepareMigration: bindOperation(prepareMigrationOperation()),
      /** Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see Managing Costs with Reserved Nodes. */
      purchaseReservedCacheNodesOffering: bindOperation(
        purchaseReservedCacheNodesOfferingOperation(),
      ),
      /** Redistribute slots to ensure uniform distribution across existing shards in the cluster. */
      rebalanceSlotsInGlobalReplicationGroup: bindOperation(
        rebalanceSlotsInGlobalReplicationGroupOperation(),
      ),
      /** Reboots some, or all, of the cache nodes within a provisioned cluster. This operation applies any modified cache parameter groups to the cluster. The reboot operation takes place as soon as possible, and results in a momentary outage to the cluster. During the reboot, the cluster status is set to REBOOTING. */
      rebootCacheCluster: bindOperation(rebootCacheClusterOperation()),
      /** Removes the tags identified by the TagKeys list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see Resource-level permissions. */
      removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
      /** Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the ResetAllParameters and CacheParameterGroupName parameters. */
      resetCacheParameterGroup: bindOperation(
        resetCacheParameterGroupOperation(),
      ),
      /** Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized. */
      revokeCacheSecurityGroupIngress: bindOperation(
        revokeCacheSecurityGroupIngressOperation(),
      ),
      /** Starts the migration of data. */
      startMigration: bindOperation(startMigrationOperation()),
      /** Stops an ongoing data sync between the source and the serverless cache. The migration remains open and the data sync can be restarted. This operation is valid only while the migration is syncing; during cutover it returns InvalidServerlessCacheStateFault. */
      stopMigration: bindOperation(stopMigrationOperation()),
      /** Represents the input of a TestFailover operation which tests automatic failover on a specified node group (called shard in the console) in a replication group (called cluster in the console). */
      testFailover: bindOperation(testFailoverOperation()),
      /** Async API to test connection between source and target replication group. */
      testMigration: bindOperation(testMigrationOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCacheClustersPages: bindOperationPages(
        describeCacheClustersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCacheEngineVersionsPages: bindOperationPages(
        describeCacheEngineVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCacheParameterGroupsPages: bindOperationPages(
        describeCacheParameterGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCacheParametersPages: bindOperationPages(
        describeCacheParametersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCacheSecurityGroupsPages: bindOperationPages(
        describeCacheSecurityGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCacheSubnetGroupsPages: bindOperationPages(
        describeCacheSubnetGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEngineDefaultParametersPages: bindOperationPages(
        describeEngineDefaultParametersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventsPages: bindOperationPages(
        describeEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeGlobalReplicationGroupsPages: bindOperationPages(
        describeGlobalReplicationGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationGroupsPages: bindOperationPages(
        describeReplicationGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReservedCacheNodesPages: bindOperationPages(
        describeReservedCacheNodesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReservedCacheNodesOfferingsPages: bindOperationPages(
        describeReservedCacheNodesOfferingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeServerlessCacheSnapshotsPages: bindOperationPages(
        describeServerlessCacheSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeServerlessCachesPages: bindOperationPages(
        describeServerlessCachesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeServiceUpdatesPages: bindOperationPages(
        describeServiceUpdatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSnapshotsPages: bindOperationPages(
        describeSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeUpdateActionsPages: bindOperationPages(
        describeUpdateActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeUserGroupsPages: bindOperationPages(
        describeUserGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeUsersPages: bindOperationPages(describeUsersOperationDefinition),
    };
  },
);
