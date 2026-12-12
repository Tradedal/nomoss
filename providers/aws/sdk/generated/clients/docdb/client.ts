import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { map as FxEffect_map } from "effect/Effect";
import { Void as FxSchema_Void } from "effect/Schema";
import {
  AddSourceIdentifierToSubscriptionMessage as Schemas_AddSourceIdentifierToSubscriptionMessage,
  AddSourceIdentifierToSubscriptionResult as Schemas_AddSourceIdentifierToSubscriptionResult,
  AddTagsToResourceMessage as Schemas_AddTagsToResourceMessage,
  ApplyPendingMaintenanceActionMessage as Schemas_ApplyPendingMaintenanceActionMessage,
  ApplyPendingMaintenanceActionResult as Schemas_ApplyPendingMaintenanceActionResult,
  AuthorizationNotFoundFault as Schemas_AuthorizationNotFoundFault,
  CertificateMessage as Schemas_CertificateMessage,
  CertificateNotFoundFault as Schemas_CertificateNotFoundFault,
  CopyDBClusterParameterGroupMessage as Schemas_CopyDBClusterParameterGroupMessage,
  CopyDBClusterParameterGroupResult as Schemas_CopyDBClusterParameterGroupResult,
  CopyDBClusterSnapshotMessage as Schemas_CopyDBClusterSnapshotMessage,
  CopyDBClusterSnapshotResult as Schemas_CopyDBClusterSnapshotResult,
  CreateDBClusterMessage as Schemas_CreateDBClusterMessage,
  CreateDBClusterParameterGroupMessage as Schemas_CreateDBClusterParameterGroupMessage,
  CreateDBClusterParameterGroupResult as Schemas_CreateDBClusterParameterGroupResult,
  CreateDBClusterResult as Schemas_CreateDBClusterResult,
  CreateDBClusterSnapshotMessage as Schemas_CreateDBClusterSnapshotMessage,
  CreateDBClusterSnapshotResult as Schemas_CreateDBClusterSnapshotResult,
  CreateDBInstanceMessage as Schemas_CreateDBInstanceMessage,
  CreateDBInstanceResult as Schemas_CreateDBInstanceResult,
  CreateDBSubnetGroupMessage as Schemas_CreateDBSubnetGroupMessage,
  CreateDBSubnetGroupResult as Schemas_CreateDBSubnetGroupResult,
  CreateEventSubscriptionMessage as Schemas_CreateEventSubscriptionMessage,
  CreateEventSubscriptionResult as Schemas_CreateEventSubscriptionResult,
  CreateGlobalClusterMessage as Schemas_CreateGlobalClusterMessage,
  CreateGlobalClusterResult as Schemas_CreateGlobalClusterResult,
  DBClusterAlreadyExistsFault as Schemas_DBClusterAlreadyExistsFault,
  DBClusterMessage as Schemas_DBClusterMessage,
  DBClusterNotFoundFault as Schemas_DBClusterNotFoundFault,
  DBClusterParameterGroupDetails as Schemas_DBClusterParameterGroupDetails,
  DBClusterParameterGroupNameMessage as Schemas_DBClusterParameterGroupNameMessage,
  DBClusterParameterGroupNotFoundFault as Schemas_DBClusterParameterGroupNotFoundFault,
  DBClusterParameterGroupsMessage as Schemas_DBClusterParameterGroupsMessage,
  DBClusterQuotaExceededFault as Schemas_DBClusterQuotaExceededFault,
  DBClusterSnapshotAlreadyExistsFault as Schemas_DBClusterSnapshotAlreadyExistsFault,
  DBClusterSnapshotMessage as Schemas_DBClusterSnapshotMessage,
  DBClusterSnapshotNotFoundFault as Schemas_DBClusterSnapshotNotFoundFault,
  DBEngineVersionMessage as Schemas_DBEngineVersionMessage,
  DBInstanceAlreadyExistsFault as Schemas_DBInstanceAlreadyExistsFault,
  DBInstanceMessage as Schemas_DBInstanceMessage,
  DBInstanceNotFoundFault as Schemas_DBInstanceNotFoundFault,
  DBParameterGroupAlreadyExistsFault as Schemas_DBParameterGroupAlreadyExistsFault,
  DBParameterGroupNotFoundFault as Schemas_DBParameterGroupNotFoundFault,
  DBParameterGroupQuotaExceededFault as Schemas_DBParameterGroupQuotaExceededFault,
  DBSecurityGroupNotFoundFault as Schemas_DBSecurityGroupNotFoundFault,
  DBSnapshotAlreadyExistsFault as Schemas_DBSnapshotAlreadyExistsFault,
  DBSnapshotNotFoundFault as Schemas_DBSnapshotNotFoundFault,
  DBSubnetGroupAlreadyExistsFault as Schemas_DBSubnetGroupAlreadyExistsFault,
  DBSubnetGroupDoesNotCoverEnoughAZs as Schemas_DBSubnetGroupDoesNotCoverEnoughAZs,
  DBSubnetGroupMessage as Schemas_DBSubnetGroupMessage,
  DBSubnetGroupNotFoundFault as Schemas_DBSubnetGroupNotFoundFault,
  DBSubnetGroupQuotaExceededFault as Schemas_DBSubnetGroupQuotaExceededFault,
  DBSubnetQuotaExceededFault as Schemas_DBSubnetQuotaExceededFault,
  DBUpgradeDependencyFailureFault as Schemas_DBUpgradeDependencyFailureFault,
  DeleteDBClusterMessage as Schemas_DeleteDBClusterMessage,
  DeleteDBClusterParameterGroupMessage as Schemas_DeleteDBClusterParameterGroupMessage,
  DeleteDBClusterResult as Schemas_DeleteDBClusterResult,
  DeleteDBClusterSnapshotMessage as Schemas_DeleteDBClusterSnapshotMessage,
  DeleteDBClusterSnapshotResult as Schemas_DeleteDBClusterSnapshotResult,
  DeleteDBInstanceMessage as Schemas_DeleteDBInstanceMessage,
  DeleteDBInstanceResult as Schemas_DeleteDBInstanceResult,
  DeleteDBSubnetGroupMessage as Schemas_DeleteDBSubnetGroupMessage,
  DeleteEventSubscriptionMessage as Schemas_DeleteEventSubscriptionMessage,
  DeleteEventSubscriptionResult as Schemas_DeleteEventSubscriptionResult,
  DeleteGlobalClusterMessage as Schemas_DeleteGlobalClusterMessage,
  DeleteGlobalClusterResult as Schemas_DeleteGlobalClusterResult,
  DescribeCertificatesMessage as Schemas_DescribeCertificatesMessage,
  DescribeDBClusterParameterGroupsMessage as Schemas_DescribeDBClusterParameterGroupsMessage,
  DescribeDBClusterParametersMessage as Schemas_DescribeDBClusterParametersMessage,
  DescribeDBClusterSnapshotAttributesMessage as Schemas_DescribeDBClusterSnapshotAttributesMessage,
  DescribeDBClusterSnapshotAttributesResult as Schemas_DescribeDBClusterSnapshotAttributesResult,
  DescribeDBClusterSnapshotsMessage as Schemas_DescribeDBClusterSnapshotsMessage,
  DescribeDBClustersMessage as Schemas_DescribeDBClustersMessage,
  DescribeDBEngineVersionsMessage as Schemas_DescribeDBEngineVersionsMessage,
  DescribeDBInstancesMessage as Schemas_DescribeDBInstancesMessage,
  DescribeDBSubnetGroupsMessage as Schemas_DescribeDBSubnetGroupsMessage,
  DescribeEngineDefaultClusterParametersMessage as Schemas_DescribeEngineDefaultClusterParametersMessage,
  DescribeEngineDefaultClusterParametersResult as Schemas_DescribeEngineDefaultClusterParametersResult,
  DescribeEventCategoriesMessage as Schemas_DescribeEventCategoriesMessage,
  DescribeEventSubscriptionsMessage as Schemas_DescribeEventSubscriptionsMessage,
  DescribeEventsMessage as Schemas_DescribeEventsMessage,
  DescribeGlobalClustersMessage as Schemas_DescribeGlobalClustersMessage,
  DescribeOrderableDBInstanceOptionsMessage as Schemas_DescribeOrderableDBInstanceOptionsMessage,
  DescribePendingMaintenanceActionsMessage as Schemas_DescribePendingMaintenanceActionsMessage,
  DescribeServerlessV2PlatformVersionsMessage as Schemas_DescribeServerlessV2PlatformVersionsMessage,
  EventCategoriesMessage as Schemas_EventCategoriesMessage,
  EventSubscriptionQuotaExceededFault as Schemas_EventSubscriptionQuotaExceededFault,
  EventSubscriptionsMessage as Schemas_EventSubscriptionsMessage,
  EventsMessage as Schemas_EventsMessage,
  FailoverDBClusterMessage as Schemas_FailoverDBClusterMessage,
  FailoverDBClusterResult as Schemas_FailoverDBClusterResult,
  FailoverGlobalClusterMessage as Schemas_FailoverGlobalClusterMessage,
  FailoverGlobalClusterResult as Schemas_FailoverGlobalClusterResult,
  GlobalClusterAlreadyExistsFault as Schemas_GlobalClusterAlreadyExistsFault,
  GlobalClusterNotFoundFault as Schemas_GlobalClusterNotFoundFault,
  GlobalClusterQuotaExceededFault as Schemas_GlobalClusterQuotaExceededFault,
  GlobalClustersMessage as Schemas_GlobalClustersMessage,
  InstanceQuotaExceededFault as Schemas_InstanceQuotaExceededFault,
  InsufficientDBClusterCapacityFault as Schemas_InsufficientDBClusterCapacityFault,
  InsufficientDBInstanceCapacityFault as Schemas_InsufficientDBInstanceCapacityFault,
  InsufficientStorageClusterCapacityFault as Schemas_InsufficientStorageClusterCapacityFault,
  InvalidDBClusterSnapshotStateFault as Schemas_InvalidDBClusterSnapshotStateFault,
  InvalidDBClusterStateFault as Schemas_InvalidDBClusterStateFault,
  InvalidDBInstanceStateFault as Schemas_InvalidDBInstanceStateFault,
  InvalidDBParameterGroupStateFault as Schemas_InvalidDBParameterGroupStateFault,
  InvalidDBSecurityGroupStateFault as Schemas_InvalidDBSecurityGroupStateFault,
  InvalidDBSnapshotStateFault as Schemas_InvalidDBSnapshotStateFault,
  InvalidDBSubnetGroupStateFault as Schemas_InvalidDBSubnetGroupStateFault,
  InvalidDBSubnetStateFault as Schemas_InvalidDBSubnetStateFault,
  InvalidEventSubscriptionStateFault as Schemas_InvalidEventSubscriptionStateFault,
  InvalidGlobalClusterStateFault as Schemas_InvalidGlobalClusterStateFault,
  InvalidRestoreFault as Schemas_InvalidRestoreFault,
  InvalidSubnet as Schemas_InvalidSubnet,
  InvalidVPCNetworkStateFault as Schemas_InvalidVPCNetworkStateFault,
  KMSKeyNotAccessibleFault as Schemas_KMSKeyNotAccessibleFault,
  ListTagsForResourceMessage as Schemas_ListTagsForResourceMessage,
  ModifyDBClusterMessage as Schemas_ModifyDBClusterMessage,
  ModifyDBClusterParameterGroupMessage as Schemas_ModifyDBClusterParameterGroupMessage,
  ModifyDBClusterResult as Schemas_ModifyDBClusterResult,
  ModifyDBClusterSnapshotAttributeMessage as Schemas_ModifyDBClusterSnapshotAttributeMessage,
  ModifyDBClusterSnapshotAttributeResult as Schemas_ModifyDBClusterSnapshotAttributeResult,
  ModifyDBInstanceMessage as Schemas_ModifyDBInstanceMessage,
  ModifyDBInstanceResult as Schemas_ModifyDBInstanceResult,
  ModifyDBSubnetGroupMessage as Schemas_ModifyDBSubnetGroupMessage,
  ModifyDBSubnetGroupResult as Schemas_ModifyDBSubnetGroupResult,
  ModifyEventSubscriptionMessage as Schemas_ModifyEventSubscriptionMessage,
  ModifyEventSubscriptionResult as Schemas_ModifyEventSubscriptionResult,
  ModifyGlobalClusterMessage as Schemas_ModifyGlobalClusterMessage,
  ModifyGlobalClusterResult as Schemas_ModifyGlobalClusterResult,
  NetworkTypeNotSupported as Schemas_NetworkTypeNotSupported,
  OrderableDBInstanceOptionsMessage as Schemas_OrderableDBInstanceOptionsMessage,
  PendingMaintenanceActionsMessage as Schemas_PendingMaintenanceActionsMessage,
  RebootDBInstanceMessage as Schemas_RebootDBInstanceMessage,
  RebootDBInstanceResult as Schemas_RebootDBInstanceResult,
  RemoveFromGlobalClusterMessage as Schemas_RemoveFromGlobalClusterMessage,
  RemoveFromGlobalClusterResult as Schemas_RemoveFromGlobalClusterResult,
  RemoveSourceIdentifierFromSubscriptionMessage as Schemas_RemoveSourceIdentifierFromSubscriptionMessage,
  RemoveSourceIdentifierFromSubscriptionResult as Schemas_RemoveSourceIdentifierFromSubscriptionResult,
  RemoveTagsFromResourceMessage as Schemas_RemoveTagsFromResourceMessage,
  ResetDBClusterParameterGroupMessage as Schemas_ResetDBClusterParameterGroupMessage,
  ResourceNotFoundFault as Schemas_ResourceNotFoundFault,
  RestoreDBClusterFromSnapshotMessage as Schemas_RestoreDBClusterFromSnapshotMessage,
  RestoreDBClusterFromSnapshotResult as Schemas_RestoreDBClusterFromSnapshotResult,
  RestoreDBClusterToPointInTimeMessage as Schemas_RestoreDBClusterToPointInTimeMessage,
  RestoreDBClusterToPointInTimeResult as Schemas_RestoreDBClusterToPointInTimeResult,
  ServerlessV2PlatformVersionsMessage as Schemas_ServerlessV2PlatformVersionsMessage,
  SharedSnapshotQuotaExceededFault as Schemas_SharedSnapshotQuotaExceededFault,
  SNSInvalidTopicFault as Schemas_SNSInvalidTopicFault,
  SNSNoAuthorizationFault as Schemas_SNSNoAuthorizationFault,
  SNSTopicArnNotFoundFault as Schemas_SNSTopicArnNotFoundFault,
  SnapshotQuotaExceededFault as Schemas_SnapshotQuotaExceededFault,
  SourceNotFoundFault as Schemas_SourceNotFoundFault,
  StartDBClusterMessage as Schemas_StartDBClusterMessage,
  StartDBClusterResult as Schemas_StartDBClusterResult,
  StopDBClusterMessage as Schemas_StopDBClusterMessage,
  StopDBClusterResult as Schemas_StopDBClusterResult,
  StorageQuotaExceededFault as Schemas_StorageQuotaExceededFault,
  StorageTypeNotSupportedFault as Schemas_StorageTypeNotSupportedFault,
  SubnetAlreadyInUse as Schemas_SubnetAlreadyInUse,
  SubscriptionAlreadyExistFault as Schemas_SubscriptionAlreadyExistFault,
  SubscriptionCategoryNotFoundFault as Schemas_SubscriptionCategoryNotFoundFault,
  SubscriptionNotFoundFault as Schemas_SubscriptionNotFoundFault,
  SwitchoverGlobalClusterMessage as Schemas_SwitchoverGlobalClusterMessage,
  SwitchoverGlobalClusterResult as Schemas_SwitchoverGlobalClusterResult,
  TagListMessage as Schemas_TagListMessage,
} from "./schemas.js";

export const docDbService: AwsServiceDefinition = {
  service: "com.amazonaws.docdb#AmazonRDSv19",
  version: "2014-10-31",
  protocol: "awsQuery",
  signingName: "rds",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rds.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rds.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rds.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rds.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rds.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rds.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://rds-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://rds.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rds-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rds-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rds-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rds-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rds-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rds.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rds.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rds.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rds.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rds.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rds.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rds-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rds-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rds-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rds-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rds-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rds-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "http://rds.amazonaws.com/doc/2014-10-31/",
};

const docDbErrorSourceNotFoundFault = {
  name: "SourceNotFoundFault",
  code: "SourceNotFound",
  retryable: null,
  schema: Schemas_SourceNotFoundFault,
};

const docDbErrorSubscriptionNotFoundFault = {
  name: "SubscriptionNotFoundFault",
  code: "SubscriptionNotFound",
  retryable: null,
  schema: Schemas_SubscriptionNotFoundFault,
};

const docDbErrorDBClusterNotFoundFault = {
  name: "DBClusterNotFoundFault",
  code: "DBClusterNotFoundFault",
  retryable: null,
  schema: Schemas_DBClusterNotFoundFault,
};

const docDbErrorDBInstanceNotFoundFault = {
  name: "DBInstanceNotFoundFault",
  code: "DBInstanceNotFound",
  retryable: null,
  schema: Schemas_DBInstanceNotFoundFault,
};

const docDbErrorDBSnapshotNotFoundFault = {
  name: "DBSnapshotNotFoundFault",
  code: "DBSnapshotNotFound",
  retryable: null,
  schema: Schemas_DBSnapshotNotFoundFault,
};

const docDbErrorInvalidDBClusterStateFault = {
  name: "InvalidDBClusterStateFault",
  code: "InvalidDBClusterStateFault",
  retryable: null,
  schema: Schemas_InvalidDBClusterStateFault,
};

const docDbErrorInvalidDBInstanceStateFault = {
  name: "InvalidDBInstanceStateFault",
  code: "InvalidDBInstanceState",
  retryable: null,
  schema: Schemas_InvalidDBInstanceStateFault,
};

const docDbErrorResourceNotFoundFault = {
  name: "ResourceNotFoundFault",
  code: "ResourceNotFoundFault",
  retryable: null,
  schema: Schemas_ResourceNotFoundFault,
};

const docDbErrorDBParameterGroupAlreadyExistsFault = {
  name: "DBParameterGroupAlreadyExistsFault",
  code: "DBParameterGroupAlreadyExists",
  retryable: null,
  schema: Schemas_DBParameterGroupAlreadyExistsFault,
};

const docDbErrorDBParameterGroupNotFoundFault = {
  name: "DBParameterGroupNotFoundFault",
  code: "DBParameterGroupNotFound",
  retryable: null,
  schema: Schemas_DBParameterGroupNotFoundFault,
};

const docDbErrorDBParameterGroupQuotaExceededFault = {
  name: "DBParameterGroupQuotaExceededFault",
  code: "DBParameterGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_DBParameterGroupQuotaExceededFault,
};

const docDbErrorDBClusterSnapshotAlreadyExistsFault = {
  name: "DBClusterSnapshotAlreadyExistsFault",
  code: "DBClusterSnapshotAlreadyExistsFault",
  retryable: null,
  schema: Schemas_DBClusterSnapshotAlreadyExistsFault,
};

const docDbErrorDBClusterSnapshotNotFoundFault = {
  name: "DBClusterSnapshotNotFoundFault",
  code: "DBClusterSnapshotNotFoundFault",
  retryable: null,
  schema: Schemas_DBClusterSnapshotNotFoundFault,
};

const docDbErrorInvalidDBClusterSnapshotStateFault = {
  name: "InvalidDBClusterSnapshotStateFault",
  code: "InvalidDBClusterSnapshotStateFault",
  retryable: null,
  schema: Schemas_InvalidDBClusterSnapshotStateFault,
};

const docDbErrorKMSKeyNotAccessibleFault = {
  name: "KMSKeyNotAccessibleFault",
  code: "KMSKeyNotAccessibleFault",
  retryable: null,
  schema: Schemas_KMSKeyNotAccessibleFault,
};

const docDbErrorSnapshotQuotaExceededFault = {
  name: "SnapshotQuotaExceededFault",
  code: "SnapshotQuotaExceeded",
  retryable: null,
  schema: Schemas_SnapshotQuotaExceededFault,
};

const docDbErrorDBClusterAlreadyExistsFault = {
  name: "DBClusterAlreadyExistsFault",
  code: "DBClusterAlreadyExistsFault",
  retryable: null,
  schema: Schemas_DBClusterAlreadyExistsFault,
};

const docDbErrorDBClusterParameterGroupNotFoundFault = {
  name: "DBClusterParameterGroupNotFoundFault",
  code: "DBClusterParameterGroupNotFound",
  retryable: null,
  schema: Schemas_DBClusterParameterGroupNotFoundFault,
};

const docDbErrorDBClusterQuotaExceededFault = {
  name: "DBClusterQuotaExceededFault",
  code: "DBClusterQuotaExceededFault",
  retryable: null,
  schema: Schemas_DBClusterQuotaExceededFault,
};

const docDbErrorDBSubnetGroupDoesNotCoverEnoughAZs = {
  name: "DBSubnetGroupDoesNotCoverEnoughAZs",
  code: "DBSubnetGroupDoesNotCoverEnoughAZs",
  retryable: null,
  schema: Schemas_DBSubnetGroupDoesNotCoverEnoughAZs,
};

const docDbErrorDBSubnetGroupNotFoundFault = {
  name: "DBSubnetGroupNotFoundFault",
  code: "DBSubnetGroupNotFoundFault",
  retryable: null,
  schema: Schemas_DBSubnetGroupNotFoundFault,
};

const docDbErrorGlobalClusterNotFoundFault = {
  name: "GlobalClusterNotFoundFault",
  code: "GlobalClusterNotFoundFault",
  retryable: null,
  schema: Schemas_GlobalClusterNotFoundFault,
};

const docDbErrorInsufficientStorageClusterCapacityFault = {
  name: "InsufficientStorageClusterCapacityFault",
  code: "InsufficientStorageClusterCapacity",
  retryable: null,
  schema: Schemas_InsufficientStorageClusterCapacityFault,
};

const docDbErrorInvalidDBSubnetGroupStateFault = {
  name: "InvalidDBSubnetGroupStateFault",
  code: "InvalidDBSubnetGroupStateFault",
  retryable: null,
  schema: Schemas_InvalidDBSubnetGroupStateFault,
};

const docDbErrorInvalidGlobalClusterStateFault = {
  name: "InvalidGlobalClusterStateFault",
  code: "InvalidGlobalClusterStateFault",
  retryable: null,
  schema: Schemas_InvalidGlobalClusterStateFault,
};

const docDbErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: Schemas_InvalidSubnet,
};

const docDbErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: Schemas_InvalidVPCNetworkStateFault,
};

const docDbErrorNetworkTypeNotSupported = {
  name: "NetworkTypeNotSupported",
  code: "NetworkTypeNotSupported",
  retryable: null,
  schema: Schemas_NetworkTypeNotSupported,
};

const docDbErrorStorageQuotaExceededFault = {
  name: "StorageQuotaExceededFault",
  code: "StorageQuotaExceeded",
  retryable: null,
  schema: Schemas_StorageQuotaExceededFault,
};

const docDbErrorAuthorizationNotFoundFault = {
  name: "AuthorizationNotFoundFault",
  code: "AuthorizationNotFound",
  retryable: null,
  schema: Schemas_AuthorizationNotFoundFault,
};

const docDbErrorDBInstanceAlreadyExistsFault = {
  name: "DBInstanceAlreadyExistsFault",
  code: "DBInstanceAlreadyExists",
  retryable: null,
  schema: Schemas_DBInstanceAlreadyExistsFault,
};

const docDbErrorDBSecurityGroupNotFoundFault = {
  name: "DBSecurityGroupNotFoundFault",
  code: "DBSecurityGroupNotFound",
  retryable: null,
  schema: Schemas_DBSecurityGroupNotFoundFault,
};

const docDbErrorInstanceQuotaExceededFault = {
  name: "InstanceQuotaExceededFault",
  code: "InstanceQuotaExceeded",
  retryable: null,
  schema: Schemas_InstanceQuotaExceededFault,
};

const docDbErrorInsufficientDBInstanceCapacityFault = {
  name: "InsufficientDBInstanceCapacityFault",
  code: "InsufficientDBInstanceCapacity",
  retryable: null,
  schema: Schemas_InsufficientDBInstanceCapacityFault,
};

const docDbErrorStorageTypeNotSupportedFault = {
  name: "StorageTypeNotSupportedFault",
  code: "StorageTypeNotSupported",
  retryable: null,
  schema: Schemas_StorageTypeNotSupportedFault,
};

const docDbErrorDBSubnetGroupAlreadyExistsFault = {
  name: "DBSubnetGroupAlreadyExistsFault",
  code: "DBSubnetGroupAlreadyExists",
  retryable: null,
  schema: Schemas_DBSubnetGroupAlreadyExistsFault,
};

const docDbErrorDBSubnetGroupQuotaExceededFault = {
  name: "DBSubnetGroupQuotaExceededFault",
  code: "DBSubnetGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_DBSubnetGroupQuotaExceededFault,
};

const docDbErrorDBSubnetQuotaExceededFault = {
  name: "DBSubnetQuotaExceededFault",
  code: "DBSubnetQuotaExceededFault",
  retryable: null,
  schema: Schemas_DBSubnetQuotaExceededFault,
};

const docDbErrorEventSubscriptionQuotaExceededFault = {
  name: "EventSubscriptionQuotaExceededFault",
  code: "EventSubscriptionQuotaExceeded",
  retryable: null,
  schema: Schemas_EventSubscriptionQuotaExceededFault,
};

const docDbErrorSNSInvalidTopicFault = {
  name: "SNSInvalidTopicFault",
  code: "SNSInvalidTopic",
  retryable: null,
  schema: Schemas_SNSInvalidTopicFault,
};

const docDbErrorSNSNoAuthorizationFault = {
  name: "SNSNoAuthorizationFault",
  code: "SNSNoAuthorization",
  retryable: null,
  schema: Schemas_SNSNoAuthorizationFault,
};

const docDbErrorSNSTopicArnNotFoundFault = {
  name: "SNSTopicArnNotFoundFault",
  code: "SNSTopicArnNotFound",
  retryable: null,
  schema: Schemas_SNSTopicArnNotFoundFault,
};

const docDbErrorSubscriptionAlreadyExistFault = {
  name: "SubscriptionAlreadyExistFault",
  code: "SubscriptionAlreadyExist",
  retryable: null,
  schema: Schemas_SubscriptionAlreadyExistFault,
};

const docDbErrorSubscriptionCategoryNotFoundFault = {
  name: "SubscriptionCategoryNotFoundFault",
  code: "SubscriptionCategoryNotFound",
  retryable: null,
  schema: Schemas_SubscriptionCategoryNotFoundFault,
};

const docDbErrorGlobalClusterAlreadyExistsFault = {
  name: "GlobalClusterAlreadyExistsFault",
  code: "GlobalClusterAlreadyExistsFault",
  retryable: null,
  schema: Schemas_GlobalClusterAlreadyExistsFault,
};

const docDbErrorGlobalClusterQuotaExceededFault = {
  name: "GlobalClusterQuotaExceededFault",
  code: "GlobalClusterQuotaExceededFault",
  retryable: null,
  schema: Schemas_GlobalClusterQuotaExceededFault,
};

const docDbErrorInvalidDBParameterGroupStateFault = {
  name: "InvalidDBParameterGroupStateFault",
  code: "InvalidDBParameterGroupState",
  retryable: null,
  schema: Schemas_InvalidDBParameterGroupStateFault,
};

const docDbErrorDBSnapshotAlreadyExistsFault = {
  name: "DBSnapshotAlreadyExistsFault",
  code: "DBSnapshotAlreadyExists",
  retryable: null,
  schema: Schemas_DBSnapshotAlreadyExistsFault,
};

const docDbErrorInvalidDBSubnetStateFault = {
  name: "InvalidDBSubnetStateFault",
  code: "InvalidDBSubnetStateFault",
  retryable: null,
  schema: Schemas_InvalidDBSubnetStateFault,
};

const docDbErrorInvalidEventSubscriptionStateFault = {
  name: "InvalidEventSubscriptionStateFault",
  code: "InvalidEventSubscriptionState",
  retryable: null,
  schema: Schemas_InvalidEventSubscriptionStateFault,
};

const docDbErrorCertificateNotFoundFault = {
  name: "CertificateNotFoundFault",
  code: "CertificateNotFound",
  retryable: null,
  schema: Schemas_CertificateNotFoundFault,
};

const docDbErrorInvalidDBSecurityGroupStateFault = {
  name: "InvalidDBSecurityGroupStateFault",
  code: "InvalidDBSecurityGroupState",
  retryable: null,
  schema: Schemas_InvalidDBSecurityGroupStateFault,
};

const docDbErrorSharedSnapshotQuotaExceededFault = {
  name: "SharedSnapshotQuotaExceededFault",
  code: "SharedSnapshotQuotaExceeded",
  retryable: null,
  schema: Schemas_SharedSnapshotQuotaExceededFault,
};

const docDbErrorDBUpgradeDependencyFailureFault = {
  name: "DBUpgradeDependencyFailureFault",
  code: "DBUpgradeDependencyFailure",
  retryable: null,
  schema: Schemas_DBUpgradeDependencyFailureFault,
};

const docDbErrorSubnetAlreadyInUse = {
  name: "SubnetAlreadyInUse",
  code: "SubnetAlreadyInUse",
  retryable: null,
  schema: Schemas_SubnetAlreadyInUse,
};

const docDbErrorInsufficientDBClusterCapacityFault = {
  name: "InsufficientDBClusterCapacityFault",
  code: "InsufficientDBClusterCapacityFault",
  retryable: null,
  schema: Schemas_InsufficientDBClusterCapacityFault,
};

const docDbErrorInvalidDBSnapshotStateFault = {
  name: "InvalidDBSnapshotStateFault",
  code: "InvalidDBSnapshotState",
  retryable: null,
  schema: Schemas_InvalidDBSnapshotStateFault,
};

const docDbErrorInvalidRestoreFault = {
  name: "InvalidRestoreFault",
  code: "InvalidRestoreFault",
  retryable: null,
  schema: Schemas_InvalidRestoreFault,
};

const addSourceIdentifierToSubscriptionOperation = () =>
  queryOperation({
    name: "AddSourceIdentifierToSubscription",
    input: Schemas_AddSourceIdentifierToSubscriptionMessage,
    output: Schemas_AddSourceIdentifierToSubscriptionResult,
    errors: [
      docDbErrorSourceNotFoundFault,
      docDbErrorSubscriptionNotFoundFault,
    ],
  } as const);

const addTagsToResourceOperation = () =>
  queryOperation({
    name: "AddTagsToResource",
    input: Schemas_AddTagsToResourceMessage,
    output: FxSchema_Void,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const applyPendingMaintenanceActionOperation = () =>
  queryOperation({
    name: "ApplyPendingMaintenanceAction",
    input: Schemas_ApplyPendingMaintenanceActionMessage,
    output: Schemas_ApplyPendingMaintenanceActionResult,
    errors: [
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
      docDbErrorResourceNotFoundFault,
    ],
  } as const);

const copyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CopyDBClusterParameterGroup",
    input: Schemas_CopyDBClusterParameterGroupMessage,
    output: Schemas_CopyDBClusterParameterGroupResult,
    errors: [
      docDbErrorDBParameterGroupAlreadyExistsFault,
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const copyDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CopyDBClusterSnapshot",
    input: Schemas_CopyDBClusterSnapshotMessage,
    output: Schemas_CopyDBClusterSnapshotResult,
    errors: [
      docDbErrorDBClusterSnapshotAlreadyExistsFault,
      docDbErrorDBClusterSnapshotNotFoundFault,
      docDbErrorInvalidDBClusterSnapshotStateFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorKMSKeyNotAccessibleFault,
      docDbErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const createDBClusterOperation = () =>
  queryOperation({
    name: "CreateDBCluster",
    input: Schemas_CreateDBClusterMessage,
    output: Schemas_CreateDBClusterResult,
    errors: [
      docDbErrorDBClusterAlreadyExistsFault,
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBClusterParameterGroupNotFoundFault,
      docDbErrorDBClusterQuotaExceededFault,
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      docDbErrorDBSubnetGroupNotFoundFault,
      docDbErrorGlobalClusterNotFoundFault,
      docDbErrorInsufficientStorageClusterCapacityFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
      docDbErrorInvalidDBSubnetGroupStateFault,
      docDbErrorInvalidGlobalClusterStateFault,
      docDbErrorInvalidSubnet,
      docDbErrorInvalidVPCNetworkStateFault,
      docDbErrorKMSKeyNotAccessibleFault,
      docDbErrorNetworkTypeNotSupported,
      docDbErrorStorageQuotaExceededFault,
    ],
  } as const);

const createDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CreateDBClusterParameterGroup",
    input: Schemas_CreateDBClusterParameterGroupMessage,
    output: Schemas_CreateDBClusterParameterGroupResult,
    errors: [
      docDbErrorDBParameterGroupAlreadyExistsFault,
      docDbErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CreateDBClusterSnapshot",
    input: Schemas_CreateDBClusterSnapshotMessage,
    output: Schemas_CreateDBClusterSnapshotResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBClusterSnapshotAlreadyExistsFault,
      docDbErrorInvalidDBClusterSnapshotStateFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const createDBInstanceOperation = () =>
  queryOperation({
    name: "CreateDBInstance",
    input: Schemas_CreateDBInstanceMessage,
    output: Schemas_CreateDBInstanceResult,
    errors: [
      docDbErrorAuthorizationNotFoundFault,
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBInstanceAlreadyExistsFault,
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorDBSecurityGroupNotFoundFault,
      docDbErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      docDbErrorDBSubnetGroupNotFoundFault,
      docDbErrorInstanceQuotaExceededFault,
      docDbErrorInsufficientDBInstanceCapacityFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidSubnet,
      docDbErrorInvalidVPCNetworkStateFault,
      docDbErrorKMSKeyNotAccessibleFault,
      docDbErrorStorageQuotaExceededFault,
      docDbErrorStorageTypeNotSupportedFault,
    ],
  } as const);

const createDBSubnetGroupOperation = () =>
  queryOperation({
    name: "CreateDBSubnetGroup",
    input: Schemas_CreateDBSubnetGroupMessage,
    output: Schemas_CreateDBSubnetGroupResult,
    errors: [
      docDbErrorDBSubnetGroupAlreadyExistsFault,
      docDbErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      docDbErrorDBSubnetGroupQuotaExceededFault,
      docDbErrorDBSubnetQuotaExceededFault,
      docDbErrorInvalidSubnet,
    ],
  } as const);

const createEventSubscriptionOperation = () =>
  queryOperation({
    name: "CreateEventSubscription",
    input: Schemas_CreateEventSubscriptionMessage,
    output: Schemas_CreateEventSubscriptionResult,
    errors: [
      docDbErrorEventSubscriptionQuotaExceededFault,
      docDbErrorSNSInvalidTopicFault,
      docDbErrorSNSNoAuthorizationFault,
      docDbErrorSNSTopicArnNotFoundFault,
      docDbErrorSourceNotFoundFault,
      docDbErrorSubscriptionAlreadyExistFault,
      docDbErrorSubscriptionCategoryNotFoundFault,
    ],
  } as const);

const createGlobalClusterOperation = () =>
  queryOperation({
    name: "CreateGlobalCluster",
    input: Schemas_CreateGlobalClusterMessage,
    output: Schemas_CreateGlobalClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorGlobalClusterAlreadyExistsFault,
      docDbErrorGlobalClusterQuotaExceededFault,
      docDbErrorInvalidDBClusterStateFault,
    ],
  } as const);

const deleteDBClusterOperation = () =>
  queryOperation({
    name: "DeleteDBCluster",
    input: Schemas_DeleteDBClusterMessage,
    output: Schemas_DeleteDBClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBClusterSnapshotAlreadyExistsFault,
      docDbErrorInvalidDBClusterSnapshotStateFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const deleteDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteDBClusterParameterGroup",
    input: Schemas_DeleteDBClusterParameterGroupMessage,
    output: FxSchema_Void,
    errors: [
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "DeleteDBClusterSnapshot",
    input: Schemas_DeleteDBClusterSnapshotMessage,
    output: Schemas_DeleteDBClusterSnapshotResult,
    errors: [
      docDbErrorDBClusterSnapshotNotFoundFault,
      docDbErrorInvalidDBClusterSnapshotStateFault,
    ],
  } as const);

const deleteDBInstanceOperation = () =>
  queryOperation({
    name: "DeleteDBInstance",
    input: Schemas_DeleteDBInstanceMessage,
    output: Schemas_DeleteDBInstanceResult,
    errors: [
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorDBSnapshotAlreadyExistsFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
      docDbErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const deleteDBSubnetGroupOperation = () =>
  queryOperation({
    name: "DeleteDBSubnetGroup",
    input: Schemas_DeleteDBSubnetGroupMessage,
    output: FxSchema_Void,
    errors: [
      docDbErrorDBSubnetGroupNotFoundFault,
      docDbErrorInvalidDBSubnetGroupStateFault,
      docDbErrorInvalidDBSubnetStateFault,
    ],
  } as const);

const deleteEventSubscriptionOperation = () =>
  queryOperation({
    name: "DeleteEventSubscription",
    input: Schemas_DeleteEventSubscriptionMessage,
    output: Schemas_DeleteEventSubscriptionResult,
    errors: [
      docDbErrorInvalidEventSubscriptionStateFault,
      docDbErrorSubscriptionNotFoundFault,
    ],
  } as const);

const deleteGlobalClusterOperation = () =>
  queryOperation({
    name: "DeleteGlobalCluster",
    input: Schemas_DeleteGlobalClusterMessage,
    output: Schemas_DeleteGlobalClusterResult,
    errors: [
      docDbErrorGlobalClusterNotFoundFault,
      docDbErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const describeCertificatesOperation = () =>
  queryOperation({
    name: "DescribeCertificates",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeCertificatesMessage,
    output: Schemas_CertificateMessage,
    errors: [docDbErrorCertificateNotFoundFault],
  } as const);

const describeDBClusterParameterGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterParameterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBClusterParameterGroupsMessage,
    output: Schemas_DBClusterParameterGroupsMessage,
    errors: [docDbErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeDBClusterParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBClusterParametersMessage,
    output: Schemas_DBClusterParameterGroupDetails,
    errors: [docDbErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBClusterSnapshotAttributesOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshotAttributes",
    input: Schemas_DescribeDBClusterSnapshotAttributesMessage,
    output: Schemas_DescribeDBClusterSnapshotAttributesResult,
    errors: [docDbErrorDBClusterSnapshotNotFoundFault],
  } as const);

const describeDBClusterSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshots",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBClusterSnapshotsMessage,
    output: Schemas_DBClusterSnapshotMessage,
    errors: [docDbErrorDBClusterSnapshotNotFoundFault],
  } as const);

const describeDBClustersOperation = () =>
  queryOperation({
    name: "DescribeDBClusters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBClustersMessage,
    output: Schemas_DBClusterMessage,
    errors: [docDbErrorDBClusterNotFoundFault],
  } as const);

const describeDBEngineVersionsOperation = () =>
  queryOperation({
    name: "DescribeDBEngineVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBEngineVersionsMessage,
    output: Schemas_DBEngineVersionMessage,
    errors: [],
  } as const);

const describeDBInstancesOperation = () =>
  queryOperation({
    name: "DescribeDBInstances",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBInstancesMessage,
    output: Schemas_DBInstanceMessage,
    errors: [docDbErrorDBInstanceNotFoundFault],
  } as const);

const describeDBSubnetGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBSubnetGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBSubnetGroupsMessage,
    output: Schemas_DBSubnetGroupMessage,
    errors: [docDbErrorDBSubnetGroupNotFoundFault],
  } as const);

const describeEngineDefaultClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeEngineDefaultClusterParameters",
    input: Schemas_DescribeEngineDefaultClusterParametersMessage,
    output: Schemas_DescribeEngineDefaultClusterParametersResult,
    errors: [],
  } as const);

const describeEventCategoriesOperation = () =>
  queryOperation({
    name: "DescribeEventCategories",
    input: Schemas_DescribeEventCategoriesMessage,
    output: Schemas_EventCategoriesMessage,
    errors: [],
  } as const);

const describeEventSubscriptionsOperation = () =>
  queryOperation({
    name: "DescribeEventSubscriptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeEventSubscriptionsMessage,
    output: Schemas_EventSubscriptionsMessage,
    errors: [docDbErrorSubscriptionNotFoundFault],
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
    errors: [],
  } as const);

const describeGlobalClustersOperation = () =>
  queryOperation({
    name: "DescribeGlobalClusters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeGlobalClustersMessage,
    output: Schemas_GlobalClustersMessage,
    errors: [docDbErrorGlobalClusterNotFoundFault],
  } as const);

const describeOrderableDBInstanceOptionsOperation = () =>
  queryOperation({
    name: "DescribeOrderableDBInstanceOptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeOrderableDBInstanceOptionsMessage,
    output: Schemas_OrderableDBInstanceOptionsMessage,
    errors: [],
  } as const);

const describePendingMaintenanceActionsOperation = () =>
  queryOperation({
    name: "DescribePendingMaintenanceActions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribePendingMaintenanceActionsMessage,
    output: Schemas_PendingMaintenanceActionsMessage,
    errors: [docDbErrorResourceNotFoundFault],
  } as const);

const describeServerlessV2PlatformVersionsOperation = () =>
  queryOperation({
    name: "DescribeServerlessV2PlatformVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeServerlessV2PlatformVersionsMessage,
    output: Schemas_ServerlessV2PlatformVersionsMessage,
    errors: [],
  } as const);

const failoverDBClusterOperation = () =>
  queryOperation({
    name: "FailoverDBCluster",
    input: Schemas_FailoverDBClusterMessage,
    output: Schemas_FailoverDBClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const failoverGlobalClusterOperation = () =>
  queryOperation({
    name: "FailoverGlobalCluster",
    input: Schemas_FailoverGlobalClusterMessage,
    output: Schemas_FailoverGlobalClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorGlobalClusterNotFoundFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const listTagsForResourceOperation = () =>
  queryOperation({
    name: "ListTagsForResource",
    input: Schemas_ListTagsForResourceMessage,
    output: Schemas_TagListMessage,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const modifyDBClusterOperation = () =>
  queryOperation({
    name: "ModifyDBCluster",
    input: Schemas_ModifyDBClusterMessage,
    output: Schemas_ModifyDBClusterResult,
    errors: [
      docDbErrorDBClusterAlreadyExistsFault,
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBClusterParameterGroupNotFoundFault,
      docDbErrorDBSubnetGroupNotFoundFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
      docDbErrorInvalidDBSecurityGroupStateFault,
      docDbErrorInvalidDBSubnetGroupStateFault,
      docDbErrorInvalidSubnet,
      docDbErrorInvalidVPCNetworkStateFault,
      docDbErrorNetworkTypeNotSupported,
      docDbErrorStorageQuotaExceededFault,
    ],
  } as const);

const modifyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ModifyDBClusterParameterGroup",
    input: Schemas_ModifyDBClusterParameterGroupMessage,
    output: Schemas_DBClusterParameterGroupNameMessage,
    errors: [
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBClusterSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifyDBClusterSnapshotAttribute",
    input: Schemas_ModifyDBClusterSnapshotAttributeMessage,
    output: Schemas_ModifyDBClusterSnapshotAttributeResult,
    errors: [
      docDbErrorDBClusterSnapshotNotFoundFault,
      docDbErrorInvalidDBClusterSnapshotStateFault,
      docDbErrorSharedSnapshotQuotaExceededFault,
    ],
  } as const);

const modifyDBInstanceOperation = () =>
  queryOperation({
    name: "ModifyDBInstance",
    input: Schemas_ModifyDBInstanceMessage,
    output: Schemas_ModifyDBInstanceResult,
    errors: [
      docDbErrorAuthorizationNotFoundFault,
      docDbErrorCertificateNotFoundFault,
      docDbErrorDBInstanceAlreadyExistsFault,
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorDBSecurityGroupNotFoundFault,
      docDbErrorDBUpgradeDependencyFailureFault,
      docDbErrorInsufficientDBInstanceCapacityFault,
      docDbErrorInvalidDBInstanceStateFault,
      docDbErrorInvalidDBSecurityGroupStateFault,
      docDbErrorInvalidVPCNetworkStateFault,
      docDbErrorStorageQuotaExceededFault,
      docDbErrorStorageTypeNotSupportedFault,
    ],
  } as const);

const modifyDBSubnetGroupOperation = () =>
  queryOperation({
    name: "ModifyDBSubnetGroup",
    input: Schemas_ModifyDBSubnetGroupMessage,
    output: Schemas_ModifyDBSubnetGroupResult,
    errors: [
      docDbErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      docDbErrorDBSubnetGroupNotFoundFault,
      docDbErrorDBSubnetQuotaExceededFault,
      docDbErrorInvalidSubnet,
      docDbErrorSubnetAlreadyInUse,
    ],
  } as const);

const modifyEventSubscriptionOperation = () =>
  queryOperation({
    name: "ModifyEventSubscription",
    input: Schemas_ModifyEventSubscriptionMessage,
    output: Schemas_ModifyEventSubscriptionResult,
    errors: [
      docDbErrorEventSubscriptionQuotaExceededFault,
      docDbErrorSNSInvalidTopicFault,
      docDbErrorSNSNoAuthorizationFault,
      docDbErrorSNSTopicArnNotFoundFault,
      docDbErrorSubscriptionCategoryNotFoundFault,
      docDbErrorSubscriptionNotFoundFault,
    ],
  } as const);

const modifyGlobalClusterOperation = () =>
  queryOperation({
    name: "ModifyGlobalCluster",
    input: Schemas_ModifyGlobalClusterMessage,
    output: Schemas_ModifyGlobalClusterResult,
    errors: [
      docDbErrorGlobalClusterNotFoundFault,
      docDbErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const rebootDBInstanceOperation = () =>
  queryOperation({
    name: "RebootDBInstance",
    input: Schemas_RebootDBInstanceMessage,
    output: Schemas_RebootDBInstanceResult,
    errors: [
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const removeFromGlobalClusterOperation = () =>
  queryOperation({
    name: "RemoveFromGlobalCluster",
    input: Schemas_RemoveFromGlobalClusterMessage,
    output: Schemas_RemoveFromGlobalClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorGlobalClusterNotFoundFault,
      docDbErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const removeSourceIdentifierFromSubscriptionOperation = () =>
  queryOperation({
    name: "RemoveSourceIdentifierFromSubscription",
    input: Schemas_RemoveSourceIdentifierFromSubscriptionMessage,
    output: Schemas_RemoveSourceIdentifierFromSubscriptionResult,
    errors: [
      docDbErrorSourceNotFoundFault,
      docDbErrorSubscriptionNotFoundFault,
    ],
  } as const);

const removeTagsFromResourceOperation = () =>
  queryOperation({
    name: "RemoveTagsFromResource",
    input: Schemas_RemoveTagsFromResourceMessage,
    output: FxSchema_Void,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const resetDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ResetDBClusterParameterGroup",
    input: Schemas_ResetDBClusterParameterGroupMessage,
    output: Schemas_DBClusterParameterGroupNameMessage,
    errors: [
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const restoreDBClusterFromSnapshotOperation = () =>
  queryOperation({
    name: "RestoreDBClusterFromSnapshot",
    input: Schemas_RestoreDBClusterFromSnapshotMessage,
    output: Schemas_RestoreDBClusterFromSnapshotResult,
    errors: [
      docDbErrorDBClusterAlreadyExistsFault,
      docDbErrorDBClusterQuotaExceededFault,
      docDbErrorDBClusterSnapshotNotFoundFault,
      docDbErrorDBSnapshotNotFoundFault,
      docDbErrorDBSubnetGroupNotFoundFault,
      docDbErrorInsufficientDBClusterCapacityFault,
      docDbErrorInsufficientStorageClusterCapacityFault,
      docDbErrorInvalidDBClusterSnapshotStateFault,
      docDbErrorInvalidDBSnapshotStateFault,
      docDbErrorInvalidRestoreFault,
      docDbErrorInvalidSubnet,
      docDbErrorInvalidVPCNetworkStateFault,
      docDbErrorKMSKeyNotAccessibleFault,
      docDbErrorNetworkTypeNotSupported,
      docDbErrorStorageQuotaExceededFault,
    ],
  } as const);

const restoreDBClusterToPointInTimeOperation = () =>
  queryOperation({
    name: "RestoreDBClusterToPointInTime",
    input: Schemas_RestoreDBClusterToPointInTimeMessage,
    output: Schemas_RestoreDBClusterToPointInTimeResult,
    errors: [
      docDbErrorDBClusterAlreadyExistsFault,
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBClusterQuotaExceededFault,
      docDbErrorDBClusterSnapshotNotFoundFault,
      docDbErrorDBSubnetGroupNotFoundFault,
      docDbErrorInsufficientDBClusterCapacityFault,
      docDbErrorInsufficientStorageClusterCapacityFault,
      docDbErrorInvalidDBClusterSnapshotStateFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBSnapshotStateFault,
      docDbErrorInvalidRestoreFault,
      docDbErrorInvalidSubnet,
      docDbErrorInvalidVPCNetworkStateFault,
      docDbErrorKMSKeyNotAccessibleFault,
      docDbErrorNetworkTypeNotSupported,
      docDbErrorStorageQuotaExceededFault,
    ],
  } as const);

const startDBClusterOperation = () =>
  queryOperation({
    name: "StartDBCluster",
    input: Schemas_StartDBClusterMessage,
    output: Schemas_StartDBClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const stopDBClusterOperation = () =>
  queryOperation({
    name: "StopDBCluster",
    input: Schemas_StopDBClusterMessage,
    output: Schemas_StopDBClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const switchoverGlobalClusterOperation = () =>
  queryOperation({
    name: "SwitchoverGlobalCluster",
    input: Schemas_SwitchoverGlobalClusterMessage,
    output: Schemas_SwitchoverGlobalClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorGlobalClusterNotFoundFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(docDbService.version);

/** Adds a source identifier to an existing event notification subscription. */
export const makeAddSourceIdentifierToSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      addSourceIdentifierToSubscriptionOperation(),
    ),
  );

/** Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a Condition statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB. Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(addTagsToResourceOperation()),
  );

/** Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance). */
export const makeApplyPendingMaintenanceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(applyPendingMaintenanceActionOperation()),
  );

/** Copies the specified cluster parameter group. */
export const makeCopyDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(copyDBClusterParameterGroupOperation()),
  );

/** Copies a snapshot of a cluster. */
export const makeCopyDBClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(copyDBClusterSnapshotOperation()),
  );

/** Creates a new Amazon DocumentDB cluster. */
export const makeCreateDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBClusterOperation()),
  );

/** Creates a new cluster parameter group. */
export const makeCreateDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBClusterParameterGroupOperation()),
  );

/** Creates a snapshot of a cluster. */
export const makeCreateDBClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBClusterSnapshotOperation()),
  );

/** Creates a new instance. */
export const makeCreateDBInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBInstanceOperation()),
  );

/** Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region. */
export const makeCreateDBSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBSubnetGroupOperation()),
  );

/** Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console. */
export const makeCreateEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createEventSubscriptionOperation()),
  );

/** Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to 10 read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance. */
export const makeCreateGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createGlobalClusterOperation()),
  );

/** Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted. */
export const makeDeleteDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBClusterOperation()),
  );

/** Deletes a specified cluster parameter group. The cluster parameter group to be deleted can't be associated with any clusters. Success means AWS accepted the request. */
export const makeDeleteDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBClusterParameterGroupOperation()),
  );

/** Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
export const makeDeleteDBClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBClusterSnapshotOperation()),
  );

/** Deletes a previously provisioned instance. */
export const makeDeleteDBInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBInstanceOperation()),
  );

/** Deletes a subnet group. Success means AWS accepted the request. */
export const makeDeleteDBSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBSubnetGroupOperation()),
  );

/** Deletes an Amazon DocumentDB event notification subscription. */
export const makeDeleteEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteEventSubscriptionOperation()),
  );

/** Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster. */
export const makeDeleteGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteGlobalClusterOperation()),
  );

/** Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account. This call returns one page. Use describeCertificatesPages to read subsequent pages. */
export const makeDescribeCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeCertificatesOperation()),
  );

/** Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list contains only the description of the specified cluster parameter group. This call returns one page. Use describeDBClusterParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBClusterParameterGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeDBClusterParameterGroupsOperation(),
    ),
  );

/** Returns the detailed parameter list for a particular cluster parameter group. This call returns one page. Use describeDBClusterParametersPages to read subsequent pages. */
export const makeDescribeDBClusterParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBClusterParametersOperation()),
  );

/** Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot. */
export const makeDescribeDBClusterSnapshotAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeDBClusterSnapshotAttributesOperation(),
    ),
  );

/** Returns information about cluster snapshots. This API operation supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
export const makeDescribeDBClusterSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBClusterSnapshotsOperation()),
  );

/** Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the filterName=engine,Values=docdb filter parameter to return only Amazon DocumentDB clusters. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
export const makeDescribeDBClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBClustersOperation()),
  );

/** Returns a list of the available engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
export const makeDescribeDBEngineVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBEngineVersionsOperation()),
  );

/** Returns information about provisioned Amazon DocumentDB instances. This API supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
export const makeDescribeDBInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBInstancesOperation()),
  );

/** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
export const makeDescribeDBSubnetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBSubnetGroupsOperation()),
  );

/** Returns the default engine and system parameter information for the cluster database engine. */
export const makeDescribeEngineDefaultClusterParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeEngineDefaultClusterParametersOperation(),
    ),
  );

/** Displays a list of categories for all event source types, or, if specified, for a specified source type. */
export const makeDescribeEventCategories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeEventCategoriesOperation()),
  );

/** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
export const makeDescribeEventSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeEventSubscriptionsOperation()),
  );

/** Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeEventsOperation()),
  );

/** Returns information about Amazon DocumentDB global clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
export const makeDescribeGlobalClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeGlobalClustersOperation()),
  );

/** Returns a list of orderable instance options for the specified engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
export const makeDescribeOrderableDBInstanceOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeOrderableDBInstanceOptionsOperation(),
    ),
  );

/** Returns a list of resources (for example, instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
export const makeDescribePendingMaintenanceActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describePendingMaintenanceActionsOperation(),
    ),
  );

/** Describes the properties of specific platform versions for Amazon DocumentDB Serverless v2. This call returns one page. Use describeServerlessV2PlatformVersionsPages to read subsequent pages. */
export const makeDescribeServerlessV2PlatformVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeServerlessV2PlatformVersionsOperation(),
    ),
  );

/** Forces a failover for a cluster. */
export const makeFailoverDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(failoverDBClusterOperation()),
  );

/** Promotes the specified secondary DB cluster to be the primary DB cluster in the global cluster when failing over a global cluster occurs. */
export const makeFailoverGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(failoverGlobalClusterOperation()),
  );

/** Lists all tags on an Amazon DocumentDB resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(listTagsForResourceOperation()),
  );

/** Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. */
export const makeModifyDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyDBClusterOperation()),
  );

/** Modifies the parameters of a cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyDBClusterParameterGroupOperation()),
  );

/** Adds an attribute and values to, or removes an attribute and values from, a manual cluster snapshot. */
export const makeModifyDBClusterSnapshotAttribute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      modifyDBClusterSnapshotAttributeOperation(),
    ),
  );

/** Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. */
export const makeModifyDBInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyDBInstanceOperation()),
  );

/** Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region. */
export const makeModifyDBSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyDBSubnetGroupOperation()),
  );

/** Modifies an existing Amazon DocumentDB event notification subscription. */
export const makeModifyEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyEventSubscriptionOperation()),
  );

/** Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request. */
export const makeModifyGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyGlobalClusterOperation()),
  );

/** You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. */
export const makeRebootDBInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(rebootDBInstanceOperation()),
  );

/** Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. */
export const makeRemoveFromGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(removeFromGlobalClusterOperation()),
  );

/** Removes a source identifier from an existing Amazon DocumentDB event notification subscription. */
export const makeRemoveSourceIdentifierFromSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      removeSourceIdentifierFromSubscriptionOperation(),
    ),
  );

/** Removes metadata tags from an Amazon DocumentDB resource. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(removeTagsFromResourceOperation()),
  );

/** Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: ParameterName and ApplyMethod. To reset the entire cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
export const makeResetDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(resetDBClusterParameterGroupOperation()),
  );

/** Creates a new cluster from a snapshot or cluster snapshot. */
export const makeRestoreDBClusterFromSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(restoreDBClusterFromSnapshotOperation()),
  );

/** Restores a cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group. */
export const makeRestoreDBClusterToPointInTime = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(restoreDBClusterToPointInTimeOperation()),
  );

/** Restarts the stopped cluster that is specified by DBClusterIdentifier. For more information, see Stopping and Starting an Amazon DocumentDB Cluster. */
export const makeStartDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(startDBClusterOperation()),
  );

/** Stops the running cluster that is specified by DBClusterIdentifier. The cluster must be in the available state. For more information, see Stopping and Starting an Amazon DocumentDB Cluster. */
export const makeStopDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(stopDBClusterOperation()),
  );

/** Switches over the specified secondary Amazon DocumentDB cluster to be the new primary Amazon DocumentDB cluster in the global database cluster. */
export const makeSwitchoverGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(switchoverGlobalClusterOperation()),
  );

/** The makeDocDBClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDocDBClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(docDbService);
    const bindOperationPages = aws.bindOperationPages(docDbService);
    const describeCertificatesOperationDefinition =
      describeCertificatesOperation();
    const describeDBClusterParameterGroupsOperationDefinition =
      describeDBClusterParameterGroupsOperation();
    const describeDBClusterParametersOperationDefinition =
      describeDBClusterParametersOperation();
    const describeDBClusterSnapshotsOperationDefinition =
      describeDBClusterSnapshotsOperation();
    const describeDBClustersOperationDefinition = describeDBClustersOperation();
    const describeDBEngineVersionsOperationDefinition =
      describeDBEngineVersionsOperation();
    const describeDBInstancesOperationDefinition =
      describeDBInstancesOperation();
    const describeDBSubnetGroupsOperationDefinition =
      describeDBSubnetGroupsOperation();
    const describeEventSubscriptionsOperationDefinition =
      describeEventSubscriptionsOperation();
    const describeEventsOperationDefinition = describeEventsOperation();
    const describeGlobalClustersOperationDefinition =
      describeGlobalClustersOperation();
    const describeOrderableDBInstanceOptionsOperationDefinition =
      describeOrderableDBInstanceOptionsOperation();
    const describePendingMaintenanceActionsOperationDefinition =
      describePendingMaintenanceActionsOperation();
    const describeServerlessV2PlatformVersionsOperationDefinition =
      describeServerlessV2PlatformVersionsOperation();
    return {
      /** Adds a source identifier to an existing event notification subscription. */
      addSourceIdentifierToSubscription: bindOperation(
        addSourceIdentifierToSubscriptionOperation(),
      ),
      /** Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a Condition statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB. Success means AWS accepted the request. */
      addTagsToResource: bindOperation(addTagsToResourceOperation()),
      /** Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance). */
      applyPendingMaintenanceAction: bindOperation(
        applyPendingMaintenanceActionOperation(),
      ),
      /** Copies the specified cluster parameter group. */
      copyDBClusterParameterGroup: bindOperation(
        copyDBClusterParameterGroupOperation(),
      ),
      /** Copies a snapshot of a cluster. */
      copyDBClusterSnapshot: bindOperation(copyDBClusterSnapshotOperation()),
      /** Creates a new Amazon DocumentDB cluster. */
      createDBCluster: bindOperation(createDBClusterOperation()),
      /** Creates a new cluster parameter group. */
      createDBClusterParameterGroup: bindOperation(
        createDBClusterParameterGroupOperation(),
      ),
      /** Creates a snapshot of a cluster. */
      createDBClusterSnapshot: bindOperation(
        createDBClusterSnapshotOperation(),
      ),
      /** Creates a new instance. */
      createDBInstance: bindOperation(createDBInstanceOperation()),
      /** Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region. */
      createDBSubnetGroup: bindOperation(createDBSubnetGroupOperation()),
      /** Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console. */
      createEventSubscription: bindOperation(
        createEventSubscriptionOperation(),
      ),
      /** Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to 10 read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance. */
      createGlobalCluster: bindOperation(createGlobalClusterOperation()),
      /** Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted. */
      deleteDBCluster: bindOperation(deleteDBClusterOperation()),
      /** Deletes a specified cluster parameter group. The cluster parameter group to be deleted can't be associated with any clusters. Success means AWS accepted the request. */
      deleteDBClusterParameterGroup: bindOperation(
        deleteDBClusterParameterGroupOperation(),
      ),
      /** Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
      deleteDBClusterSnapshot: bindOperation(
        deleteDBClusterSnapshotOperation(),
      ),
      /** Deletes a previously provisioned instance. */
      deleteDBInstance: bindOperation(deleteDBInstanceOperation()),
      /** Deletes a subnet group. Success means AWS accepted the request. */
      deleteDBSubnetGroup: bindOperation(deleteDBSubnetGroupOperation()),
      /** Deletes an Amazon DocumentDB event notification subscription. */
      deleteEventSubscription: bindOperation(
        deleteEventSubscriptionOperation(),
      ),
      /** Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster. */
      deleteGlobalCluster: bindOperation(deleteGlobalClusterOperation()),
      /** Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account. This call returns one page. Use describeCertificatesPages to read subsequent pages. */
      describeCertificates: bindOperation(
        describeCertificatesOperationDefinition,
      ),
      /** Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list contains only the description of the specified cluster parameter group. This call returns one page. Use describeDBClusterParameterGroupsPages to read subsequent pages. */
      describeDBClusterParameterGroups: bindOperation(
        describeDBClusterParameterGroupsOperationDefinition,
      ),
      /** Returns the detailed parameter list for a particular cluster parameter group. This call returns one page. Use describeDBClusterParametersPages to read subsequent pages. */
      describeDBClusterParameters: bindOperation(
        describeDBClusterParametersOperationDefinition,
      ),
      /** Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot. */
      describeDBClusterSnapshotAttributes: bindOperation(
        describeDBClusterSnapshotAttributesOperation(),
      ),
      /** Returns information about cluster snapshots. This API operation supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
      describeDBClusterSnapshots: bindOperation(
        describeDBClusterSnapshotsOperationDefinition,
      ),
      /** Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the filterName=engine,Values=docdb filter parameter to return only Amazon DocumentDB clusters. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
      describeDBClusters: bindOperation(describeDBClustersOperationDefinition),
      /** Returns a list of the available engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
      describeDBEngineVersions: bindOperation(
        describeDBEngineVersionsOperationDefinition,
      ),
      /** Returns information about provisioned Amazon DocumentDB instances. This API supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
      describeDBInstances: bindOperation(
        describeDBInstancesOperationDefinition,
      ),
      /** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
      describeDBSubnetGroups: bindOperation(
        describeDBSubnetGroupsOperationDefinition,
      ),
      /** Returns the default engine and system parameter information for the cluster database engine. */
      describeEngineDefaultClusterParameters: bindOperation(
        describeEngineDefaultClusterParametersOperation(),
      ),
      /** Displays a list of categories for all event source types, or, if specified, for a specified source type. */
      describeEventCategories: bindOperation(
        describeEventCategoriesOperation(),
      ),
      /** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
      describeEventSubscriptions: bindOperation(
        describeEventSubscriptionsOperationDefinition,
      ),
      /** Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned. This call returns one page. Use describeEventsPages to read subsequent pages. */
      describeEvents: bindOperation(describeEventsOperationDefinition),
      /** Returns information about Amazon DocumentDB global clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
      describeGlobalClusters: bindOperation(
        describeGlobalClustersOperationDefinition,
      ),
      /** Returns a list of orderable instance options for the specified engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
      describeOrderableDBInstanceOptions: bindOperation(
        describeOrderableDBInstanceOptionsOperationDefinition,
      ),
      /** Returns a list of resources (for example, instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
      describePendingMaintenanceActions: bindOperation(
        describePendingMaintenanceActionsOperationDefinition,
      ),
      /** Describes the properties of specific platform versions for Amazon DocumentDB Serverless v2. This call returns one page. Use describeServerlessV2PlatformVersionsPages to read subsequent pages. */
      describeServerlessV2PlatformVersions: bindOperation(
        describeServerlessV2PlatformVersionsOperationDefinition,
      ),
      /** Forces a failover for a cluster. */
      failoverDBCluster: bindOperation(failoverDBClusterOperation()),
      /** Promotes the specified secondary DB cluster to be the primary DB cluster in the global cluster when failing over a global cluster occurs. */
      failoverGlobalCluster: bindOperation(failoverGlobalClusterOperation()),
      /** Lists all tags on an Amazon DocumentDB resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. */
      modifyDBCluster: bindOperation(modifyDBClusterOperation()),
      /** Modifies the parameters of a cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
      modifyDBClusterParameterGroup: bindOperation(
        modifyDBClusterParameterGroupOperation(),
      ),
      /** Adds an attribute and values to, or removes an attribute and values from, a manual cluster snapshot. */
      modifyDBClusterSnapshotAttribute: bindOperation(
        modifyDBClusterSnapshotAttributeOperation(),
      ),
      /** Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. */
      modifyDBInstance: bindOperation(modifyDBInstanceOperation()),
      /** Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region. */
      modifyDBSubnetGroup: bindOperation(modifyDBSubnetGroupOperation()),
      /** Modifies an existing Amazon DocumentDB event notification subscription. */
      modifyEventSubscription: bindOperation(
        modifyEventSubscriptionOperation(),
      ),
      /** Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request. */
      modifyGlobalCluster: bindOperation(modifyGlobalClusterOperation()),
      /** You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. */
      rebootDBInstance: bindOperation(rebootDBInstanceOperation()),
      /** Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. */
      removeFromGlobalCluster: bindOperation(
        removeFromGlobalClusterOperation(),
      ),
      /** Removes a source identifier from an existing Amazon DocumentDB event notification subscription. */
      removeSourceIdentifierFromSubscription: bindOperation(
        removeSourceIdentifierFromSubscriptionOperation(),
      ),
      /** Removes metadata tags from an Amazon DocumentDB resource. Success means AWS accepted the request. */
      removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
      /** Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: ParameterName and ApplyMethod. To reset the entire cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
      resetDBClusterParameterGroup: bindOperation(
        resetDBClusterParameterGroupOperation(),
      ),
      /** Creates a new cluster from a snapshot or cluster snapshot. */
      restoreDBClusterFromSnapshot: bindOperation(
        restoreDBClusterFromSnapshotOperation(),
      ),
      /** Restores a cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group. */
      restoreDBClusterToPointInTime: bindOperation(
        restoreDBClusterToPointInTimeOperation(),
      ),
      /** Restarts the stopped cluster that is specified by DBClusterIdentifier. For more information, see Stopping and Starting an Amazon DocumentDB Cluster. */
      startDBCluster: bindOperation(startDBClusterOperation()),
      /** Stops the running cluster that is specified by DBClusterIdentifier. The cluster must be in the available state. For more information, see Stopping and Starting an Amazon DocumentDB Cluster. */
      stopDBCluster: bindOperation(stopDBClusterOperation()),
      /** Switches over the specified secondary Amazon DocumentDB cluster to be the new primary Amazon DocumentDB cluster in the global database cluster. */
      switchoverGlobalCluster: bindOperation(
        switchoverGlobalClusterOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCertificatesPages: bindOperationPages(
        describeCertificatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBClusterParameterGroupsPages: bindOperationPages(
        describeDBClusterParameterGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBClusterParametersPages: bindOperationPages(
        describeDBClusterParametersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBClusterSnapshotsPages: bindOperationPages(
        describeDBClusterSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBClustersPages: bindOperationPages(
        describeDBClustersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBEngineVersionsPages: bindOperationPages(
        describeDBEngineVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBInstancesPages: bindOperationPages(
        describeDBInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBSubnetGroupsPages: bindOperationPages(
        describeDBSubnetGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventSubscriptionsPages: bindOperationPages(
        describeEventSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventsPages: bindOperationPages(
        describeEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeGlobalClustersPages: bindOperationPages(
        describeGlobalClustersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeOrderableDBInstanceOptionsPages: bindOperationPages(
        describeOrderableDBInstanceOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePendingMaintenanceActionsPages: bindOperationPages(
        describePendingMaintenanceActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeServerlessV2PlatformVersionsPages: bindOperationPages(
        describeServerlessV2PlatformVersionsOperationDefinition,
      ),
    };
  },
);
