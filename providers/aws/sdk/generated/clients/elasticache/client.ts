import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Void } from "effect/Schema";
import {
  AddTagsToResourceMessage,
  AllowedNodeTypeModificationsMessage,
  APICallRateForCustomerExceededFault,
  AuthorizationAlreadyExistsFault,
  AuthorizationNotFoundFault,
  AuthorizeCacheSecurityGroupIngressMessage,
  AuthorizeCacheSecurityGroupIngressResult,
  BatchApplyUpdateActionMessage,
  BatchStopUpdateActionMessage,
  CacheClusterAlreadyExistsFault,
  CacheClusterMessage,
  CacheClusterNotFoundFault,
  CacheEngineVersionMessage,
  CacheParameterGroupAlreadyExistsFault,
  CacheParameterGroupDetails,
  CacheParameterGroupNameMessage,
  CacheParameterGroupNotFoundFault,
  CacheParameterGroupQuotaExceededFault,
  CacheParameterGroupsMessage,
  CacheSecurityGroupAlreadyExistsFault,
  CacheSecurityGroupMessage,
  CacheSecurityGroupNotFoundFault,
  CacheSecurityGroupQuotaExceededFault,
  CacheSubnetGroupAlreadyExistsFault,
  CacheSubnetGroupInUse,
  CacheSubnetGroupMessage,
  CacheSubnetGroupNotFoundFault,
  CacheSubnetGroupQuotaExceededFault,
  CacheSubnetQuotaExceededFault,
  ClusterQuotaForCustomerExceededFault,
  CompleteMigrationMessage,
  CompleteMigrationResponse,
  CopyServerlessCacheSnapshotRequest,
  CopyServerlessCacheSnapshotResponse,
  CopySnapshotMessage,
  CopySnapshotResult,
  CreateCacheClusterMessage,
  CreateCacheClusterResult,
  CreateCacheParameterGroupMessage,
  CreateCacheParameterGroupResult,
  CreateCacheSecurityGroupMessage,
  CreateCacheSecurityGroupResult,
  CreateCacheSubnetGroupMessage,
  CreateCacheSubnetGroupResult,
  CreateGlobalReplicationGroupMessage,
  CreateGlobalReplicationGroupResult,
  CreateReplicationGroupMessage,
  CreateReplicationGroupResult,
  CreateServerlessCacheRequest,
  CreateServerlessCacheResponse,
  CreateServerlessCacheSnapshotRequest,
  CreateServerlessCacheSnapshotResponse,
  CreateSnapshotMessage,
  CreateSnapshotResult,
  CreateUserGroupMessage,
  CreateUserMessage,
  DecreaseNodeGroupsInGlobalReplicationGroupMessage,
  DecreaseNodeGroupsInGlobalReplicationGroupResult,
  DecreaseReplicaCountMessage,
  DecreaseReplicaCountResult,
  DefaultUserAssociatedToUserGroupFault,
  DefaultUserRequired,
  DeleteCacheClusterMessage,
  DeleteCacheClusterResult,
  DeleteCacheParameterGroupMessage,
  DeleteCacheSecurityGroupMessage,
  DeleteCacheSubnetGroupMessage,
  DeleteGlobalReplicationGroupMessage,
  DeleteGlobalReplicationGroupResult,
  DeleteReplicationGroupMessage,
  DeleteReplicationGroupResult,
  DeleteServerlessCacheRequest,
  DeleteServerlessCacheResponse,
  DeleteServerlessCacheSnapshotRequest,
  DeleteServerlessCacheSnapshotResponse,
  DeleteSnapshotMessage,
  DeleteSnapshotResult,
  DeleteUserGroupMessage,
  DeleteUserMessage,
  DescribeCacheClustersMessage,
  DescribeCacheEngineVersionsMessage,
  DescribeCacheParameterGroupsMessage,
  DescribeCacheParametersMessage,
  DescribeCacheSecurityGroupsMessage,
  DescribeCacheSubnetGroupsMessage,
  DescribeEngineDefaultParametersMessage,
  DescribeEngineDefaultParametersResult,
  DescribeEventsMessage,
  DescribeGlobalReplicationGroupsMessage,
  DescribeGlobalReplicationGroupsResult,
  DescribeReplicationGroupsMessage,
  DescribeReservedCacheNodesMessage,
  DescribeReservedCacheNodesOfferingsMessage,
  DescribeServerlessCacheSnapshotsRequest,
  DescribeServerlessCacheSnapshotsResponse,
  DescribeServerlessCachesRequest,
  DescribeServerlessCachesResponse,
  DescribeServiceUpdatesMessage,
  DescribeSnapshotsListMessage,
  DescribeSnapshotsMessage,
  DescribeUpdateActionsMessage,
  DescribeUserGroupsMessage,
  DescribeUserGroupsResult,
  DescribeUsersMessage,
  DescribeUsersResult,
  DisassociateGlobalReplicationGroupMessage,
  DisassociateGlobalReplicationGroupResult,
  DuplicateUserNameFault,
  EventsMessage,
  ExportServerlessCacheSnapshotRequest,
  ExportServerlessCacheSnapshotResponse,
  FailoverGlobalReplicationGroupMessage,
  FailoverGlobalReplicationGroupResult,
  GlobalReplicationGroupAlreadyExistsFault,
  GlobalReplicationGroupNotFoundFault,
  IncreaseNodeGroupsInGlobalReplicationGroupMessage,
  IncreaseNodeGroupsInGlobalReplicationGroupResult,
  IncreaseReplicaCountMessage,
  IncreaseReplicaCountResult,
  InsufficientCacheClusterCapacityFault,
  InvalidARNFault,
  InvalidCacheClusterStateFault,
  InvalidCacheParameterGroupStateFault,
  InvalidCacheSecurityGroupStateFault,
  InvalidCredentialsException,
  InvalidGlobalReplicationGroupStateFault,
  InvalidKMSKeyFault,
  InvalidParameterCombinationException,
  InvalidParameterValueException,
  InvalidReplicationGroupStateFault,
  InvalidServerlessCacheSnapshotStateFault,
  InvalidServerlessCacheStateFault,
  InvalidSnapshotStateFault,
  InvalidSubnet,
  InvalidUserGroupStateFault,
  InvalidUserStateFault,
  InvalidVPCNetworkStateFault,
  ListAllowedNodeTypeModificationsMessage,
  ListTagsForResourceMessage,
  MigrationHealthFault,
  ModifyCacheClusterMessage,
  ModifyCacheClusterResult,
  ModifyCacheParameterGroupMessage,
  ModifyCacheSubnetGroupMessage,
  ModifyCacheSubnetGroupResult,
  ModifyGlobalReplicationGroupMessage,
  ModifyGlobalReplicationGroupResult,
  ModifyReplicationGroupMessage,
  ModifyReplicationGroupResult,
  ModifyReplicationGroupShardConfigurationMessage,
  ModifyReplicationGroupShardConfigurationResult,
  ModifyServerlessCacheRequest,
  ModifyServerlessCacheResponse,
  ModifyUserGroupMessage,
  ModifyUserMessage,
  NodeGroupNotFoundFault,
  NodeGroupsPerReplicationGroupQuotaExceededFault,
  NodeQuotaForClusterExceededFault,
  NodeQuotaForCustomerExceededFault,
  NoOperationFault,
  PrepareMigrationRequest,
  PrepareMigrationResponse,
  PurchaseReservedCacheNodesOfferingMessage,
  PurchaseReservedCacheNodesOfferingResult,
  RebalanceSlotsInGlobalReplicationGroupMessage,
  RebalanceSlotsInGlobalReplicationGroupResult,
  RebootCacheClusterMessage,
  RebootCacheClusterResult,
  RemoveTagsFromResourceMessage,
  ReplicationGroupAlreadyExistsFault,
  ReplicationGroupAlreadyUnderMigrationFault,
  ReplicationGroupMessage,
  ReplicationGroupNotFoundFault,
  ReplicationGroupNotUnderMigrationFault,
  ReservedCacheNodeAlreadyExistsFault,
  ReservedCacheNodeMessage,
  ReservedCacheNodeNotFoundFault,
  ReservedCacheNodeQuotaExceededFault,
  ReservedCacheNodesOfferingMessage,
  ReservedCacheNodesOfferingNotFoundFault,
  ResetCacheParameterGroupMessage,
  RevokeCacheSecurityGroupIngressMessage,
  RevokeCacheSecurityGroupIngressResult,
  ServerlessCacheAlreadyExistsFault,
  ServerlessCacheAlreadyUnderMigrationFault,
  ServerlessCacheNotFoundFault,
  ServerlessCacheNotUnderMigrationFault,
  ServerlessCacheQuotaForCustomerExceededFault,
  ServerlessCacheSnapshotAlreadyExistsFault,
  ServerlessCacheSnapshotNotFoundFault,
  ServerlessCacheSnapshotQuotaExceededFault,
  ServiceLinkedRoleNotFoundFault,
  ServiceUpdateNotFoundFault,
  ServiceUpdatesMessage,
  SnapshotAlreadyExistsFault,
  SnapshotFeatureNotSupportedFault,
  SnapshotNotFoundFault,
  SnapshotQuotaExceededFault,
  StartMigrationMessage,
  StartMigrationResponse,
  StopMigrationRequest,
  StopMigrationResponse,
  SubnetInUse,
  SubnetNotAllowedFault,
  TagListMessage,
  TagNotFoundFault,
  TagQuotaPerResourceExceeded,
  TestFailoverMessage,
  TestFailoverNotAvailableFault,
  TestFailoverResult,
  TestMigrationMessage,
  TestMigrationResponse,
  UpdateActionResultsMessage,
  UpdateActionsMessage,
  User1,
  UserAlreadyExistsFault,
  UserGroup1,
  UserGroupAlreadyExistsFault,
  UserGroupNotFoundFault,
  UserGroupQuotaExceededFault,
  UserNotFoundFault,
  UserQuotaExceededFault,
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
  schema: CacheClusterNotFoundFault,
};

const elastiCacheErrorCacheParameterGroupNotFoundFault = {
  name: "CacheParameterGroupNotFoundFault",
  code: "CacheParameterGroupNotFound",
  retryable: null,
  schema: CacheParameterGroupNotFoundFault,
};

const elastiCacheErrorCacheSecurityGroupNotFoundFault = {
  name: "CacheSecurityGroupNotFoundFault",
  code: "CacheSecurityGroupNotFound",
  retryable: null,
  schema: CacheSecurityGroupNotFoundFault,
};

const elastiCacheErrorCacheSubnetGroupNotFoundFault = {
  name: "CacheSubnetGroupNotFoundFault",
  code: "CacheSubnetGroupNotFoundFault",
  retryable: null,
  schema: CacheSubnetGroupNotFoundFault,
};

const elastiCacheErrorGlobalReplicationGroupNotFoundFault = {
  name: "GlobalReplicationGroupNotFoundFault",
  code: "GlobalReplicationGroupNotFoundFault",
  retryable: null,
  schema: GlobalReplicationGroupNotFoundFault,
};

const elastiCacheErrorInvalidARNFault = {
  name: "InvalidARNFault",
  code: "InvalidARN",
  retryable: null,
  schema: InvalidARNFault,
};

const elastiCacheErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  code: "InvalidParameterValue",
  retryable: null,
  schema: InvalidParameterValueException,
};

const elastiCacheErrorInvalidReplicationGroupStateFault = {
  name: "InvalidReplicationGroupStateFault",
  code: "InvalidReplicationGroupState",
  retryable: null,
  schema: InvalidReplicationGroupStateFault,
};

const elastiCacheErrorInvalidServerlessCacheSnapshotStateFault = {
  name: "InvalidServerlessCacheSnapshotStateFault",
  code: "InvalidServerlessCacheSnapshotStateFault",
  retryable: null,
  schema: InvalidServerlessCacheSnapshotStateFault,
};

const elastiCacheErrorInvalidServerlessCacheStateFault = {
  name: "InvalidServerlessCacheStateFault",
  code: "InvalidServerlessCacheStateFault",
  retryable: null,
  schema: InvalidServerlessCacheStateFault,
};

const elastiCacheErrorReplicationGroupNotFoundFault = {
  name: "ReplicationGroupNotFoundFault",
  code: "ReplicationGroupNotFoundFault",
  retryable: null,
  schema: ReplicationGroupNotFoundFault,
};

const elastiCacheErrorReservedCacheNodeNotFoundFault = {
  name: "ReservedCacheNodeNotFoundFault",
  code: "ReservedCacheNodeNotFound",
  retryable: null,
  schema: ReservedCacheNodeNotFoundFault,
};

const elastiCacheErrorServerlessCacheNotFoundFault = {
  name: "ServerlessCacheNotFoundFault",
  code: "ServerlessCacheNotFoundFault",
  retryable: null,
  schema: ServerlessCacheNotFoundFault,
};

const elastiCacheErrorServerlessCacheSnapshotNotFoundFault = {
  name: "ServerlessCacheSnapshotNotFoundFault",
  code: "ServerlessCacheSnapshotNotFoundFault",
  retryable: null,
  schema: ServerlessCacheSnapshotNotFoundFault,
};

const elastiCacheErrorSnapshotNotFoundFault = {
  name: "SnapshotNotFoundFault",
  code: "SnapshotNotFoundFault",
  retryable: null,
  schema: SnapshotNotFoundFault,
};

const elastiCacheErrorTagQuotaPerResourceExceeded = {
  name: "TagQuotaPerResourceExceeded",
  code: "TagQuotaPerResourceExceeded",
  retryable: null,
  schema: TagQuotaPerResourceExceeded,
};

const elastiCacheErrorUserGroupNotFoundFault = {
  name: "UserGroupNotFoundFault",
  code: "UserGroupNotFound",
  retryable: null,
  schema: UserGroupNotFoundFault,
};

const elastiCacheErrorUserNotFoundFault = {
  name: "UserNotFoundFault",
  code: "UserNotFound",
  retryable: null,
  schema: UserNotFoundFault,
};

const elastiCacheErrorAuthorizationAlreadyExistsFault = {
  name: "AuthorizationAlreadyExistsFault",
  code: "AuthorizationAlreadyExists",
  retryable: null,
  schema: AuthorizationAlreadyExistsFault,
};

const elastiCacheErrorInvalidCacheSecurityGroupStateFault = {
  name: "InvalidCacheSecurityGroupStateFault",
  code: "InvalidCacheSecurityGroupState",
  retryable: null,
  schema: InvalidCacheSecurityGroupStateFault,
};

const elastiCacheErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  code: "InvalidParameterCombination",
  retryable: null,
  schema: InvalidParameterCombinationException,
};

const elastiCacheErrorServiceUpdateNotFoundFault = {
  name: "ServiceUpdateNotFoundFault",
  code: "ServiceUpdateNotFoundFault",
  retryable: null,
  schema: ServiceUpdateNotFoundFault,
};

const elastiCacheErrorInvalidCacheClusterStateFault = {
  name: "InvalidCacheClusterStateFault",
  code: "InvalidCacheClusterState",
  retryable: null,
  schema: InvalidCacheClusterStateFault,
};

const elastiCacheErrorMigrationHealthFault = {
  name: "MigrationHealthFault",
  code: "MigrationHealthFault",
  retryable: null,
  schema: MigrationHealthFault,
};

const elastiCacheErrorReplicationGroupNotUnderMigrationFault = {
  name: "ReplicationGroupNotUnderMigrationFault",
  code: "ReplicationGroupNotUnderMigrationFault",
  retryable: null,
  schema: ReplicationGroupNotUnderMigrationFault,
};

const elastiCacheErrorServerlessCacheNotUnderMigrationFault = {
  name: "ServerlessCacheNotUnderMigrationFault",
  code: "ServerlessCacheNotUnderMigrationFault",
  retryable: null,
  schema: ServerlessCacheNotUnderMigrationFault,
};

const elastiCacheErrorServerlessCacheSnapshotAlreadyExistsFault = {
  name: "ServerlessCacheSnapshotAlreadyExistsFault",
  code: "ServerlessCacheSnapshotAlreadyExistsFault",
  retryable: null,
  schema: ServerlessCacheSnapshotAlreadyExistsFault,
};

const elastiCacheErrorServerlessCacheSnapshotQuotaExceededFault = {
  name: "ServerlessCacheSnapshotQuotaExceededFault",
  code: "ServerlessCacheSnapshotQuotaExceededFault",
  retryable: null,
  schema: ServerlessCacheSnapshotQuotaExceededFault,
};

const elastiCacheErrorServiceLinkedRoleNotFoundFault = {
  name: "ServiceLinkedRoleNotFoundFault",
  code: "ServiceLinkedRoleNotFoundFault",
  retryable: null,
  schema: ServiceLinkedRoleNotFoundFault,
};

const elastiCacheErrorInvalidSnapshotStateFault = {
  name: "InvalidSnapshotStateFault",
  code: "InvalidSnapshotState",
  retryable: null,
  schema: InvalidSnapshotStateFault,
};

const elastiCacheErrorSnapshotAlreadyExistsFault = {
  name: "SnapshotAlreadyExistsFault",
  code: "SnapshotAlreadyExistsFault",
  retryable: null,
  schema: SnapshotAlreadyExistsFault,
};

const elastiCacheErrorSnapshotQuotaExceededFault = {
  name: "SnapshotQuotaExceededFault",
  code: "SnapshotQuotaExceededFault",
  retryable: null,
  schema: SnapshotQuotaExceededFault,
};

const elastiCacheErrorCacheClusterAlreadyExistsFault = {
  name: "CacheClusterAlreadyExistsFault",
  code: "CacheClusterAlreadyExists",
  retryable: null,
  schema: CacheClusterAlreadyExistsFault,
};

const elastiCacheErrorClusterQuotaForCustomerExceededFault = {
  name: "ClusterQuotaForCustomerExceededFault",
  code: "ClusterQuotaForCustomerExceeded",
  retryable: null,
  schema: ClusterQuotaForCustomerExceededFault,
};

const elastiCacheErrorInsufficientCacheClusterCapacityFault = {
  name: "InsufficientCacheClusterCapacityFault",
  code: "InsufficientCacheClusterCapacity",
  retryable: null,
  schema: InsufficientCacheClusterCapacityFault,
};

const elastiCacheErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: InvalidVPCNetworkStateFault,
};

const elastiCacheErrorNodeQuotaForClusterExceededFault = {
  name: "NodeQuotaForClusterExceededFault",
  code: "NodeQuotaForClusterExceeded",
  retryable: null,
  schema: NodeQuotaForClusterExceededFault,
};

const elastiCacheErrorNodeQuotaForCustomerExceededFault = {
  name: "NodeQuotaForCustomerExceededFault",
  code: "NodeQuotaForCustomerExceeded",
  retryable: null,
  schema: NodeQuotaForCustomerExceededFault,
};

const elastiCacheErrorCacheParameterGroupAlreadyExistsFault = {
  name: "CacheParameterGroupAlreadyExistsFault",
  code: "CacheParameterGroupAlreadyExists",
  retryable: null,
  schema: CacheParameterGroupAlreadyExistsFault,
};

const elastiCacheErrorCacheParameterGroupQuotaExceededFault = {
  name: "CacheParameterGroupQuotaExceededFault",
  code: "CacheParameterGroupQuotaExceeded",
  retryable: null,
  schema: CacheParameterGroupQuotaExceededFault,
};

const elastiCacheErrorInvalidCacheParameterGroupStateFault = {
  name: "InvalidCacheParameterGroupStateFault",
  code: "InvalidCacheParameterGroupState",
  retryable: null,
  schema: InvalidCacheParameterGroupStateFault,
};

const elastiCacheErrorCacheSecurityGroupAlreadyExistsFault = {
  name: "CacheSecurityGroupAlreadyExistsFault",
  code: "CacheSecurityGroupAlreadyExists",
  retryable: null,
  schema: CacheSecurityGroupAlreadyExistsFault,
};

const elastiCacheErrorCacheSecurityGroupQuotaExceededFault = {
  name: "CacheSecurityGroupQuotaExceededFault",
  code: "QuotaExceeded.CacheSecurityGroup",
  retryable: null,
  schema: CacheSecurityGroupQuotaExceededFault,
};

const elastiCacheErrorCacheSubnetGroupAlreadyExistsFault = {
  name: "CacheSubnetGroupAlreadyExistsFault",
  code: "CacheSubnetGroupAlreadyExists",
  retryable: null,
  schema: CacheSubnetGroupAlreadyExistsFault,
};

const elastiCacheErrorCacheSubnetGroupQuotaExceededFault = {
  name: "CacheSubnetGroupQuotaExceededFault",
  code: "CacheSubnetGroupQuotaExceeded",
  retryable: null,
  schema: CacheSubnetGroupQuotaExceededFault,
};

const elastiCacheErrorCacheSubnetQuotaExceededFault = {
  name: "CacheSubnetQuotaExceededFault",
  code: "CacheSubnetQuotaExceededFault",
  retryable: null,
  schema: CacheSubnetQuotaExceededFault,
};

const elastiCacheErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: InvalidSubnet,
};

const elastiCacheErrorSubnetNotAllowedFault = {
  name: "SubnetNotAllowedFault",
  code: "SubnetNotAllowedFault",
  retryable: null,
  schema: SubnetNotAllowedFault,
};

const elastiCacheErrorGlobalReplicationGroupAlreadyExistsFault = {
  name: "GlobalReplicationGroupAlreadyExistsFault",
  code: "GlobalReplicationGroupAlreadyExistsFault",
  retryable: null,
  schema: GlobalReplicationGroupAlreadyExistsFault,
};

const elastiCacheErrorInvalidGlobalReplicationGroupStateFault = {
  name: "InvalidGlobalReplicationGroupStateFault",
  code: "InvalidGlobalReplicationGroupState",
  retryable: null,
  schema: InvalidGlobalReplicationGroupStateFault,
};

const elastiCacheErrorInvalidUserGroupStateFault = {
  name: "InvalidUserGroupStateFault",
  code: "InvalidUserGroupState",
  retryable: null,
  schema: InvalidUserGroupStateFault,
};

const elastiCacheErrorNodeGroupsPerReplicationGroupQuotaExceededFault = {
  name: "NodeGroupsPerReplicationGroupQuotaExceededFault",
  code: "NodeGroupsPerReplicationGroupQuotaExceeded",
  retryable: null,
  schema: NodeGroupsPerReplicationGroupQuotaExceededFault,
};

const elastiCacheErrorReplicationGroupAlreadyExistsFault = {
  name: "ReplicationGroupAlreadyExistsFault",
  code: "ReplicationGroupAlreadyExists",
  retryable: null,
  schema: ReplicationGroupAlreadyExistsFault,
};

const elastiCacheErrorInvalidCredentialsException = {
  name: "InvalidCredentialsException",
  code: "InvalidCredentialsException",
  retryable: null,
  schema: InvalidCredentialsException,
};

const elastiCacheErrorServerlessCacheAlreadyExistsFault = {
  name: "ServerlessCacheAlreadyExistsFault",
  code: "ServerlessCacheAlreadyExistsFault",
  retryable: null,
  schema: ServerlessCacheAlreadyExistsFault,
};

const elastiCacheErrorServerlessCacheQuotaForCustomerExceededFault = {
  name: "ServerlessCacheQuotaForCustomerExceededFault",
  code: "ServerlessCacheQuotaForCustomerExceededFault",
  retryable: null,
  schema: ServerlessCacheQuotaForCustomerExceededFault,
};

const elastiCacheErrorSnapshotFeatureNotSupportedFault = {
  name: "SnapshotFeatureNotSupportedFault",
  code: "SnapshotFeatureNotSupportedFault",
  retryable: null,
  schema: SnapshotFeatureNotSupportedFault,
};

const elastiCacheErrorDuplicateUserNameFault = {
  name: "DuplicateUserNameFault",
  code: "DuplicateUserName",
  retryable: null,
  schema: DuplicateUserNameFault,
};

const elastiCacheErrorUserAlreadyExistsFault = {
  name: "UserAlreadyExistsFault",
  code: "UserAlreadyExists",
  retryable: null,
  schema: UserAlreadyExistsFault,
};

const elastiCacheErrorUserQuotaExceededFault = {
  name: "UserQuotaExceededFault",
  code: "UserQuotaExceeded",
  retryable: null,
  schema: UserQuotaExceededFault,
};

const elastiCacheErrorDefaultUserRequired = {
  name: "DefaultUserRequired",
  code: "DefaultUserRequired",
  retryable: null,
  schema: DefaultUserRequired,
};

const elastiCacheErrorUserGroupAlreadyExistsFault = {
  name: "UserGroupAlreadyExistsFault",
  code: "UserGroupAlreadyExists",
  retryable: null,
  schema: UserGroupAlreadyExistsFault,
};

const elastiCacheErrorUserGroupQuotaExceededFault = {
  name: "UserGroupQuotaExceededFault",
  code: "UserGroupQuotaExceeded",
  retryable: null,
  schema: UserGroupQuotaExceededFault,
};

const elastiCacheErrorNoOperationFault = {
  name: "NoOperationFault",
  code: "NoOperationFault",
  retryable: null,
  schema: NoOperationFault,
};

const elastiCacheErrorCacheSubnetGroupInUse = {
  name: "CacheSubnetGroupInUse",
  code: "CacheSubnetGroupInUse",
  retryable: null,
  schema: CacheSubnetGroupInUse,
};

const elastiCacheErrorDefaultUserAssociatedToUserGroupFault = {
  name: "DefaultUserAssociatedToUserGroupFault",
  code: "DefaultUserAssociatedToUserGroup",
  retryable: null,
  schema: DefaultUserAssociatedToUserGroupFault,
};

const elastiCacheErrorInvalidUserStateFault = {
  name: "InvalidUserStateFault",
  code: "InvalidUserState",
  retryable: null,
  schema: InvalidUserStateFault,
};

const elastiCacheErrorReservedCacheNodesOfferingNotFoundFault = {
  name: "ReservedCacheNodesOfferingNotFoundFault",
  code: "ReservedCacheNodesOfferingNotFound",
  retryable: null,
  schema: ReservedCacheNodesOfferingNotFoundFault,
};

const elastiCacheErrorInvalidKMSKeyFault = {
  name: "InvalidKMSKeyFault",
  code: "InvalidKMSKeyFault",
  retryable: null,
  schema: InvalidKMSKeyFault,
};

const elastiCacheErrorSubnetInUse = {
  name: "SubnetInUse",
  code: "SubnetInUse",
  retryable: null,
  schema: SubnetInUse,
};

const elastiCacheErrorServerlessCacheAlreadyUnderMigrationFault = {
  name: "ServerlessCacheAlreadyUnderMigrationFault",
  code: "ServerlessCacheAlreadyUnderMigrationFault",
  retryable: null,
  schema: ServerlessCacheAlreadyUnderMigrationFault,
};

const elastiCacheErrorReservedCacheNodeAlreadyExistsFault = {
  name: "ReservedCacheNodeAlreadyExistsFault",
  code: "ReservedCacheNodeAlreadyExists",
  retryable: null,
  schema: ReservedCacheNodeAlreadyExistsFault,
};

const elastiCacheErrorReservedCacheNodeQuotaExceededFault = {
  name: "ReservedCacheNodeQuotaExceededFault",
  code: "ReservedCacheNodeQuotaExceeded",
  retryable: null,
  schema: ReservedCacheNodeQuotaExceededFault,
};

const elastiCacheErrorTagNotFoundFault = {
  name: "TagNotFoundFault",
  code: "TagNotFound",
  retryable: null,
  schema: TagNotFoundFault,
};

const elastiCacheErrorAuthorizationNotFoundFault = {
  name: "AuthorizationNotFoundFault",
  code: "AuthorizationNotFound",
  retryable: null,
  schema: AuthorizationNotFoundFault,
};

const elastiCacheErrorReplicationGroupAlreadyUnderMigrationFault = {
  name: "ReplicationGroupAlreadyUnderMigrationFault",
  code: "ReplicationGroupAlreadyUnderMigrationFault",
  retryable: null,
  schema: ReplicationGroupAlreadyUnderMigrationFault,
};

const elastiCacheErrorAPICallRateForCustomerExceededFault = {
  name: "APICallRateForCustomerExceededFault",
  code: "APICallRateForCustomerExceeded",
  retryable: null,
  schema: APICallRateForCustomerExceededFault,
};

const elastiCacheErrorNodeGroupNotFoundFault = {
  name: "NodeGroupNotFoundFault",
  code: "NodeGroupNotFoundFault",
  retryable: null,
  schema: NodeGroupNotFoundFault,
};

const elastiCacheErrorTestFailoverNotAvailableFault = {
  name: "TestFailoverNotAvailableFault",
  code: "TestFailoverNotAvailableFault",
  retryable: null,
  schema: TestFailoverNotAvailableFault,
};

const addTagsToResourceOperation = () =>
  queryOperation({
    name: "AddTagsToResource",
    input: AddTagsToResourceMessage,
    output: TagListMessage,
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
    input: AuthorizeCacheSecurityGroupIngressMessage,
    output: AuthorizeCacheSecurityGroupIngressResult,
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
    input: BatchApplyUpdateActionMessage,
    output: UpdateActionResultsMessage,
    errors: [
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorServiceUpdateNotFoundFault,
    ],
  } as const);

const batchStopUpdateActionOperation = () =>
  queryOperation({
    name: "BatchStopUpdateAction",
    input: BatchStopUpdateActionMessage,
    output: UpdateActionResultsMessage,
    errors: [
      elastiCacheErrorInvalidParameterValueException,
      elastiCacheErrorServiceUpdateNotFoundFault,
    ],
  } as const);

const completeMigrationOperation = () =>
  queryOperation({
    name: "CompleteMigration",
    input: CompleteMigrationMessage,
    output: CompleteMigrationResponse,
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
    input: CopyServerlessCacheSnapshotRequest,
    output: CopyServerlessCacheSnapshotResponse,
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
    input: CopySnapshotMessage,
    output: CopySnapshotResult,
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
    input: CreateCacheClusterMessage,
    output: CreateCacheClusterResult,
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
    input: CreateCacheParameterGroupMessage,
    output: CreateCacheParameterGroupResult,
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
    input: CreateCacheSecurityGroupMessage,
    output: CreateCacheSecurityGroupResult,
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
    input: CreateCacheSubnetGroupMessage,
    output: CreateCacheSubnetGroupResult,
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
    input: CreateGlobalReplicationGroupMessage,
    output: CreateGlobalReplicationGroupResult,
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
    input: CreateReplicationGroupMessage,
    output: CreateReplicationGroupResult,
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
    input: CreateServerlessCacheRequest,
    output: CreateServerlessCacheResponse,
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
    input: CreateServerlessCacheSnapshotRequest,
    output: CreateServerlessCacheSnapshotResponse,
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
    input: CreateSnapshotMessage,
    output: CreateSnapshotResult,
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
    input: CreateUserMessage,
    output: User1,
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
    input: CreateUserGroupMessage,
    output: UserGroup1,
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
    input: DecreaseNodeGroupsInGlobalReplicationGroupMessage,
    output: DecreaseNodeGroupsInGlobalReplicationGroupResult,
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
    input: DecreaseReplicaCountMessage,
    output: DecreaseReplicaCountResult,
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
    input: DeleteCacheClusterMessage,
    output: DeleteCacheClusterResult,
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
    input: DeleteCacheParameterGroupMessage,
    output: Void,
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
    input: DeleteCacheSecurityGroupMessage,
    output: Void,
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
    input: DeleteCacheSubnetGroupMessage,
    output: Void,
    errors: [
      elastiCacheErrorCacheSubnetGroupInUse,
      elastiCacheErrorCacheSubnetGroupNotFoundFault,
    ],
  } as const);

const deleteGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "DeleteGlobalReplicationGroup",
    input: DeleteGlobalReplicationGroupMessage,
    output: DeleteGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const deleteReplicationGroupOperation = () =>
  queryOperation({
    name: "DeleteReplicationGroup",
    input: DeleteReplicationGroupMessage,
    output: DeleteReplicationGroupResult,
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
    input: DeleteServerlessCacheRequest,
    output: DeleteServerlessCacheResponse,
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
    input: DeleteServerlessCacheSnapshotRequest,
    output: DeleteServerlessCacheSnapshotResponse,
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
    input: DeleteSnapshotMessage,
    output: DeleteSnapshotResult,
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
    input: DeleteUserMessage,
    output: User1,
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
    input: DeleteUserGroupMessage,
    output: UserGroup1,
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
    input: DescribeCacheClustersMessage,
    output: CacheClusterMessage,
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
    input: DescribeCacheEngineVersionsMessage,
    output: CacheEngineVersionMessage,
    errors: [],
  } as const);

const describeCacheParameterGroupsOperation = () =>
  queryOperation({
    name: "DescribeCacheParameterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeCacheParameterGroupsMessage,
    output: CacheParameterGroupsMessage,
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
    input: DescribeCacheParametersMessage,
    output: CacheParameterGroupDetails,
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
    input: DescribeCacheSecurityGroupsMessage,
    output: CacheSecurityGroupMessage,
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
    input: DescribeCacheSubnetGroupsMessage,
    output: CacheSubnetGroupMessage,
    errors: [elastiCacheErrorCacheSubnetGroupNotFoundFault],
  } as const);

const describeEngineDefaultParametersOperation = () =>
  queryOperation({
    name: "DescribeEngineDefaultParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "EngineDefaults.Marker",
    },
    input: DescribeEngineDefaultParametersMessage,
    output: DescribeEngineDefaultParametersResult,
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
    input: DescribeEventsMessage,
    output: EventsMessage,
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
    input: DescribeGlobalReplicationGroupsMessage,
    output: DescribeGlobalReplicationGroupsResult,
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
    input: DescribeReplicationGroupsMessage,
    output: ReplicationGroupMessage,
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
    input: DescribeReservedCacheNodesMessage,
    output: ReservedCacheNodeMessage,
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
    input: DescribeReservedCacheNodesOfferingsMessage,
    output: ReservedCacheNodesOfferingMessage,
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
    input: DescribeServerlessCacheSnapshotsRequest,
    output: DescribeServerlessCacheSnapshotsResponse,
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
    input: DescribeServerlessCachesRequest,
    output: DescribeServerlessCachesResponse,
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
    input: DescribeServiceUpdatesMessage,
    output: ServiceUpdatesMessage,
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
    input: DescribeSnapshotsMessage,
    output: DescribeSnapshotsListMessage,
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
    input: DescribeUpdateActionsMessage,
    output: UpdateActionsMessage,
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
    input: DescribeUserGroupsMessage,
    output: DescribeUserGroupsResult,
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
    input: DescribeUsersMessage,
    output: DescribeUsersResult,
    errors: [
      elastiCacheErrorInvalidParameterCombinationException,
      elastiCacheErrorServiceLinkedRoleNotFoundFault,
      elastiCacheErrorUserNotFoundFault,
    ],
  } as const);

const disassociateGlobalReplicationGroupOperation = () =>
  queryOperation({
    name: "DisassociateGlobalReplicationGroup",
    input: DisassociateGlobalReplicationGroupMessage,
    output: DisassociateGlobalReplicationGroupResult,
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
    input: ExportServerlessCacheSnapshotRequest,
    output: ExportServerlessCacheSnapshotResponse,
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
    input: FailoverGlobalReplicationGroupMessage,
    output: FailoverGlobalReplicationGroupResult,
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
    input: IncreaseNodeGroupsInGlobalReplicationGroupMessage,
    output: IncreaseNodeGroupsInGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const increaseReplicaCountOperation = () =>
  queryOperation({
    name: "IncreaseReplicaCount",
    input: IncreaseReplicaCountMessage,
    output: IncreaseReplicaCountResult,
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
    input: ListAllowedNodeTypeModificationsMessage,
    output: AllowedNodeTypeModificationsMessage,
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
    input: ListTagsForResourceMessage,
    output: TagListMessage,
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
    input: ModifyCacheClusterMessage,
    output: ModifyCacheClusterResult,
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
    input: ModifyCacheParameterGroupMessage,
    output: CacheParameterGroupNameMessage,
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
    input: ModifyCacheSubnetGroupMessage,
    output: ModifyCacheSubnetGroupResult,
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
    input: ModifyGlobalReplicationGroupMessage,
    output: ModifyGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const modifyReplicationGroupOperation = () =>
  queryOperation({
    name: "ModifyReplicationGroup",
    input: ModifyReplicationGroupMessage,
    output: ModifyReplicationGroupResult,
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
    input: ModifyReplicationGroupShardConfigurationMessage,
    output: ModifyReplicationGroupShardConfigurationResult,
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
    input: ModifyServerlessCacheRequest,
    output: ModifyServerlessCacheResponse,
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
    input: ModifyUserMessage,
    output: User1,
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
    input: ModifyUserGroupMessage,
    output: UserGroup1,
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
    input: PrepareMigrationRequest,
    output: PrepareMigrationResponse,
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
    input: PurchaseReservedCacheNodesOfferingMessage,
    output: PurchaseReservedCacheNodesOfferingResult,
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
    input: RebalanceSlotsInGlobalReplicationGroupMessage,
    output: RebalanceSlotsInGlobalReplicationGroupResult,
    errors: [
      elastiCacheErrorGlobalReplicationGroupNotFoundFault,
      elastiCacheErrorInvalidGlobalReplicationGroupStateFault,
      elastiCacheErrorInvalidParameterValueException,
    ],
  } as const);

const rebootCacheClusterOperation = () =>
  queryOperation({
    name: "RebootCacheCluster",
    input: RebootCacheClusterMessage,
    output: RebootCacheClusterResult,
    errors: [
      elastiCacheErrorCacheClusterNotFoundFault,
      elastiCacheErrorInvalidCacheClusterStateFault,
    ],
  } as const);

const removeTagsFromResourceOperation = () =>
  queryOperation({
    name: "RemoveTagsFromResource",
    input: RemoveTagsFromResourceMessage,
    output: TagListMessage,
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
    input: ResetCacheParameterGroupMessage,
    output: CacheParameterGroupNameMessage,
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
    input: RevokeCacheSecurityGroupIngressMessage,
    output: RevokeCacheSecurityGroupIngressResult,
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
    input: StartMigrationMessage,
    output: StartMigrationResponse,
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
    input: StopMigrationRequest,
    output: StopMigrationResponse,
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
    input: TestFailoverMessage,
    output: TestFailoverResult,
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
    input: TestMigrationMessage,
    output: TestMigrationResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(addTagsToResourceOperation()),
  );

/** Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism. */
export const makeAuthorizeCacheSecurityGroupIngress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      authorizeCacheSecurityGroupIngressOperation(),
    ),
  );

/** Apply the service update. For more information on service updates and applying them, see Applying Service Updates. */
export const makeBatchApplyUpdateAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(batchApplyUpdateActionOperation()),
  );

/** Stop the service update. For more information on service updates and stopping them, see Stopping Service Updates. */
export const makeBatchStopUpdateAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(batchStopUpdateActionOperation()),
  );

/** Completes the migration of data. */
export const makeCompleteMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(completeMigrationOperation()),
  );

/** Creates a copy of an existing serverless cache’s snapshot. Available for Valkey, Redis OSS and Serverless Memcached only. */
export const makeCopyServerlessCacheSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      copyServerlessCacheSnapshotOperation(),
    ),
  );

/** Makes a copy of an existing snapshot. */
export const makeCopySnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(copySnapshotOperation()),
  );

/** Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached, Valkey or Redis OSS. */
export const makeCreateCacheCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createCacheClusterOperation()),
  );

/** Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup. */
export const makeCreateCacheParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createCacheParameterGroupOperation()),
  );

/** Creates a new cache security group. Use a cache security group to control access to one or more clusters. */
export const makeCreateCacheSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createCacheSecurityGroupOperation()),
  );

/** Creates a new cache subnet group. */
export const makeCreateCacheSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createCacheSubnetGroupOperation()),
  );

/** Global Datastore offers fully managed, fast, reliable and secure cross-region replication. Using Global Datastore with Valkey or Redis OSS, you can create cross-region read replica clusters for ElastiCache to enable low-latency reads and disaster recovery across regions. For more information, see Replication Across Regions Using Global Datastore. */
export const makeCreateGlobalReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      createGlobalReplicationGroupOperation(),
    ),
  );

/** Creates a Valkey or Redis OSS (cluster mode disabled) or a Valkey or Redis OSS (cluster mode enabled) replication group. */
export const makeCreateReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createReplicationGroupOperation()),
  );

/** Creates a serverless cache. */
export const makeCreateServerlessCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createServerlessCacheOperation()),
  );

/** This API creates a copy of an entire ServerlessCache at a specific moment in time. Available for Valkey, Redis OSS and Serverless Memcached only. */
export const makeCreateServerlessCacheSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      createServerlessCacheSnapshotOperation(),
    ),
  );

/** Creates a copy of an entire cluster or replication group at a specific moment in time. */
export const makeCreateSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createSnapshotOperation()),
  );

/** For Valkey engine version 7.2 onwards and Redis OSS 6.0 to 7.1: Creates a user. For more information, see Using Role Based Access Control (RBAC). */
export const makeCreateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createUserOperation()),
  );

/** For Valkey engine version 7.2 onwards and Redis OSS 6.0 to 7.1: Creates a user group. For more information, see Using Role Based Access Control (RBAC) */
export const makeCreateUserGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(createUserGroupOperation()),
  );

/** Decreases the number of node groups in a Global datastore */
export const makeDecreaseNodeGroupsInGlobalReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      decreaseNodeGroupsInGlobalReplicationGroupOperation(),
    ),
  );

/** Dynamically decreases the number of replicas in a Valkey or Redis OSS (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Valkey or Redis OSS (cluster mode enabled) replication group. This operation is performed with no cluster down time. */
export const makeDecreaseReplicaCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(decreaseReplicaCountOperation()),
  );

/** Deletes a previously provisioned cluster. DeleteCacheCluster deletes all associated cache nodes, node endpoints and the cluster itself. When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the cluster; you cannot cancel or revert this operation. */
export const makeDeleteCacheCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteCacheClusterOperation()),
  );

/** Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account. Success means AWS accepted the request. */
export const makeDeleteCacheParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteCacheParameterGroupOperation()),
  );

/** Deletes a cache security group. Success means AWS accepted the request. */
export const makeDeleteCacheSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteCacheSecurityGroupOperation()),
  );

/** Deletes a cache subnet group. Success means AWS accepted the request. */
export const makeDeleteCacheSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteCacheSubnetGroupOperation()),
  );

/** Deleting a Global datastore is a two-step process: */
export const makeDeleteGlobalReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      deleteGlobalReplicationGroupOperation(),
    ),
  );

/** Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting RetainPrimaryCluster=true. */
export const makeDeleteReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteReplicationGroupOperation()),
  );

/** Deletes a specified existing serverless cache. */
export const makeDeleteServerlessCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteServerlessCacheOperation()),
  );

/** Deletes an existing serverless cache snapshot. Available for Valkey, Redis OSS and Serverless Memcached only. */
export const makeDeleteServerlessCacheSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      deleteServerlessCacheSnapshotOperation(),
    ),
  );

/** Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation. */
export const makeDeleteSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteSnapshotOperation()),
  );

/** For Valkey engine version 7.2 onwards and Redis OSS 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see Using Role Based Access Control (RBAC). */
export const makeDeleteUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteUserOperation()),
  );

/** For Valkey engine version 7.2 onwards and Redis OSS 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see Using Role Based Access Control (RBAC). */
export const makeDeleteUserGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(deleteUserGroupOperation()),
  );

/** Returns information about all provisioned clusters if no cluster identifier is specified, or about a specific cache cluster if a cluster identifier is supplied. This call returns one page. Use describeCacheClustersPages to read subsequent pages. */
export const makeDescribeCacheClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeCacheClustersOperation()),
  );

/** Returns a list of the available cache engines and their versions. This call returns one page. Use describeCacheEngineVersionsPages to read subsequent pages. */
export const makeDescribeCacheEngineVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeCacheEngineVersionsOperation(),
    ),
  );

/** Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group. This call returns one page. Use describeCacheParameterGroupsPages to read subsequent pages. */
export const makeDescribeCacheParameterGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeCacheParameterGroupsOperation(),
    ),
  );

/** Returns the detailed parameter list for a particular cache parameter group. This call returns one page. Use describeCacheParametersPages to read subsequent pages. */
export const makeDescribeCacheParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeCacheParametersOperation()),
  );

/** Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup This call returns one page. Use describeCacheSecurityGroupsPages to read subsequent pages. */
export const makeDescribeCacheSecurityGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeCacheSecurityGroupsOperation(),
    ),
  );

/** Returns a list of cache subnet group descriptions. If a subnet group name is specified, the list contains only the description of that group. This is applicable only when you have ElastiCache in VPC setup. All ElastiCache clusters now launch in VPC by default. This call returns one page. Use describeCacheSubnetGroupsPages to read subsequent pages. */
export const makeDescribeCacheSubnetGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeCacheSubnetGroupsOperation()),
  );

/** Returns the default engine and system parameter information for the specified cache engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
export const makeDescribeEngineDefaultParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeEngineDefaultParametersOperation(),
    ),
  );

/** Returns events related to clusters, cache security groups, and cache parameter groups. You can obtain events specific to a particular cluster, cache security group, or cache parameter group by providing the name as a parameter. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeEventsOperation()),
  );

/** Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. This call returns one page. Use describeGlobalReplicationGroupsPages to read subsequent pages. */
export const makeDescribeGlobalReplicationGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeGlobalReplicationGroupsOperation(),
    ),
  );

/** Returns information about a particular replication group. If no identifier is specified, DescribeReplicationGroups returns information about all replication groups. This call returns one page. Use describeReplicationGroupsPages to read subsequent pages. */
export const makeDescribeReplicationGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeReplicationGroupsOperation()),
  );

/** Returns information about reserved cache nodes for this account, or about a specified reserved cache node. This call returns one page. Use describeReservedCacheNodesPages to read subsequent pages. */
export const makeDescribeReservedCacheNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeReservedCacheNodesOperation(),
    ),
  );

/** Lists available reserved cache node offerings. This call returns one page. Use describeReservedCacheNodesOfferingsPages to read subsequent pages. */
export const makeDescribeReservedCacheNodesOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeReservedCacheNodesOfferingsOperation(),
    ),
  );

/** Returns information about serverless cache snapshots. By default, this API lists all of the customer’s serverless cache snapshots. It can also describe a single serverless cache snapshot, or the snapshots associated with a particular serverless cache. Available for Valkey, Redis OSS and Serverless Memcached only. This call returns one page. Use describeServerlessCacheSnapshotsPages to read subsequent pages. */
export const makeDescribeServerlessCacheSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      describeServerlessCacheSnapshotsOperation(),
    ),
  );

/** Returns information about a specific serverless cache. If no identifier is specified, then the API returns information on all the serverless caches belonging to this Amazon Web Services account. This call returns one page. Use describeServerlessCachesPages to read subsequent pages. */
export const makeDescribeServerlessCaches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeServerlessCachesOperation()),
  );

/** Returns details of the service updates This call returns one page. Use describeServiceUpdatesPages to read subsequent pages. */
export const makeDescribeServiceUpdates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeServiceUpdatesOperation()),
  );

/** Returns information about cluster or replication group snapshots. By default, DescribeSnapshots lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
export const makeDescribeSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeSnapshotsOperation()),
  );

/** Returns details of the update actions This call returns one page. Use describeUpdateActionsPages to read subsequent pages. */
export const makeDescribeUpdateActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeUpdateActionsOperation()),
  );

/** Returns a list of user groups. This call returns one page. Use describeUserGroupsPages to read subsequent pages. */
export const makeDescribeUserGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeUserGroupsOperation()),
  );

/** Returns a list of users. This call returns one page. Use describeUsersPages to read subsequent pages. */
export const makeDescribeUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(describeUsersOperation()),
  );

/** Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region. */
export const makeDisassociateGlobalReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      disassociateGlobalReplicationGroupOperation(),
    ),
  );

/** Provides the functionality to export the serverless cache snapshot data to Amazon S3. Available for Valkey and Redis OSS only. */
export const makeExportServerlessCacheSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      exportServerlessCacheSnapshotOperation(),
    ),
  );

/** Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary. */
export const makeFailoverGlobalReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      failoverGlobalReplicationGroupOperation(),
    ),
  );

/** Increase the number of node groups in the Global datastore */
export const makeIncreaseNodeGroupsInGlobalReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      increaseNodeGroupsInGlobalReplicationGroupOperation(),
    ),
  );

/** Dynamically increases the number of replicas in a Valkey or Redis OSS (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Valkey or Redis OSS (cluster mode enabled) replication group. This operation is performed with no cluster down time. */
export const makeIncreaseReplicaCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(increaseReplicaCountOperation()),
  );

/** Lists all available node types that you can scale with your cluster's replication group's current node type. */
export const makeListAllowedNodeTypeModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      listAllowedNodeTypeModificationsOperation(),
    ),
  );

/** Lists all tags currently on a named resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(listTagsForResourceOperation()),
  );

/** Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values. */
export const makeModifyCacheCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyCacheClusterOperation()),
  );

/** Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs. */
export const makeModifyCacheParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyCacheParameterGroupOperation()),
  );

/** Modifies an existing cache subnet group. */
export const makeModifyCacheSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyCacheSubnetGroupOperation()),
  );

/** Modifies the settings for a Global datastore. */
export const makeModifyGlobalReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      modifyGlobalReplicationGroupOperation(),
    ),
  );

/** Modifies the settings for a replication group. This is limited to Valkey and Redis OSS 7 and above. */
export const makeModifyReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyReplicationGroupOperation()),
  );

/** Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards. */
export const makeModifyReplicationGroupShardConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      modifyReplicationGroupShardConfigurationOperation(),
    ),
  );

/** This API modifies the attributes of a serverless cache. */
export const makeModifyServerlessCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyServerlessCacheOperation()),
  );

/** Changes user password(s) and/or access string. */
export const makeModifyUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyUserOperation()),
  );

/** Changes the list of users that belong to the user group. */
export const makeModifyUserGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(modifyUserGroupOperation()),
  );

/** Prepares the serverless cache for data migration by validating the configuration and setting up the migration resources. */
export const makePrepareMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(prepareMigrationOperation()),
  );

/** Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see Managing Costs with Reserved Nodes. */
export const makePurchaseReservedCacheNodesOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      purchaseReservedCacheNodesOfferingOperation(),
    ),
  );

/** Redistribute slots to ensure uniform distribution across existing shards in the cluster. */
export const makeRebalanceSlotsInGlobalReplicationGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      rebalanceSlotsInGlobalReplicationGroupOperation(),
    ),
  );

/** Reboots some, or all, of the cache nodes within a provisioned cluster. This operation applies any modified cache parameter groups to the cluster. The reboot operation takes place as soon as possible, and results in a momentary outage to the cluster. During the reboot, the cluster status is set to REBOOTING. */
export const makeRebootCacheCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(rebootCacheClusterOperation()),
  );

/** Removes the tags identified by the TagKeys list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see Resource-level permissions. */
export const makeRemoveTagsFromResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(removeTagsFromResourceOperation()),
  );

/** Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the ResetAllParameters and CacheParameterGroupName parameters. */
export const makeResetCacheParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(resetCacheParameterGroupOperation()),
  );

/** Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized. */
export const makeRevokeCacheSecurityGroupIngress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(
      revokeCacheSecurityGroupIngressOperation(),
    ),
  );

/** Starts the migration of data. */
export const makeStartMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(startMigrationOperation()),
  );

/** Stops an ongoing data sync between the source and the serverless cache. The migration remains open and the data sync can be restarted. This operation is valid only while the migration is syncing; during cutover it returns InvalidServerlessCacheStateFault. */
export const makeStopMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(stopMigrationOperation()),
  );

/** Represents the input of a TestFailover operation which tests automatic failover on a specified node group (called shard in the console) in a replication group (called cluster in the console). */
export const makeTestFailover = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(testFailoverOperation()),
  );

/** Async API to test connection between source and target replication group. */
export const makeTestMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elastiCacheService)(testMigrationOperation()),
  );

/** The makeElastiCacheClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElastiCacheClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    describeEventsPages: bindOperationPages(describeEventsOperationDefinition),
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
});
