import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { map as FxEffect_map } from "effect/Effect";
import { Void as FxSchema_Void } from "effect/Schema";
import {
  AddRoleToDBClusterMessage as Schemas_AddRoleToDBClusterMessage,
  AddSourceIdentifierToSubscriptionMessage as Schemas_AddSourceIdentifierToSubscriptionMessage,
  AddSourceIdentifierToSubscriptionResult as Schemas_AddSourceIdentifierToSubscriptionResult,
  AddTagsToResourceMessage as Schemas_AddTagsToResourceMessage,
  ApplyPendingMaintenanceActionMessage as Schemas_ApplyPendingMaintenanceActionMessage,
  ApplyPendingMaintenanceActionResult as Schemas_ApplyPendingMaintenanceActionResult,
  AuthorizationNotFoundFault as Schemas_AuthorizationNotFoundFault,
  CertificateNotFoundFault as Schemas_CertificateNotFoundFault,
  CopyDBClusterParameterGroupMessage as Schemas_CopyDBClusterParameterGroupMessage,
  CopyDBClusterParameterGroupResult as Schemas_CopyDBClusterParameterGroupResult,
  CopyDBClusterSnapshotMessage as Schemas_CopyDBClusterSnapshotMessage,
  CopyDBClusterSnapshotResult as Schemas_CopyDBClusterSnapshotResult,
  CopyDBParameterGroupMessage as Schemas_CopyDBParameterGroupMessage,
  CopyDBParameterGroupResult as Schemas_CopyDBParameterGroupResult,
  CreateDBClusterEndpointMessage as Schemas_CreateDBClusterEndpointMessage,
  CreateDBClusterEndpointOutput as Schemas_CreateDBClusterEndpointOutput,
  CreateDBClusterMessage as Schemas_CreateDBClusterMessage,
  CreateDBClusterParameterGroupMessage as Schemas_CreateDBClusterParameterGroupMessage,
  CreateDBClusterParameterGroupResult as Schemas_CreateDBClusterParameterGroupResult,
  CreateDBClusterResult as Schemas_CreateDBClusterResult,
  CreateDBClusterSnapshotMessage as Schemas_CreateDBClusterSnapshotMessage,
  CreateDBClusterSnapshotResult as Schemas_CreateDBClusterSnapshotResult,
  CreateDBInstanceMessage as Schemas_CreateDBInstanceMessage,
  CreateDBInstanceResult as Schemas_CreateDBInstanceResult,
  CreateDBParameterGroupMessage as Schemas_CreateDBParameterGroupMessage,
  CreateDBParameterGroupResult as Schemas_CreateDBParameterGroupResult,
  CreateDBSubnetGroupMessage as Schemas_CreateDBSubnetGroupMessage,
  CreateDBSubnetGroupResult as Schemas_CreateDBSubnetGroupResult,
  CreateEventSubscriptionMessage as Schemas_CreateEventSubscriptionMessage,
  CreateEventSubscriptionResult as Schemas_CreateEventSubscriptionResult,
  CreateGlobalClusterMessage as Schemas_CreateGlobalClusterMessage,
  CreateGlobalClusterResult as Schemas_CreateGlobalClusterResult,
  DBClusterAlreadyExistsFault as Schemas_DBClusterAlreadyExistsFault,
  DBClusterEndpointAlreadyExistsFault as Schemas_DBClusterEndpointAlreadyExistsFault,
  DBClusterEndpointMessage as Schemas_DBClusterEndpointMessage,
  DBClusterEndpointNotFoundFault as Schemas_DBClusterEndpointNotFoundFault,
  DBClusterEndpointQuotaExceededFault as Schemas_DBClusterEndpointQuotaExceededFault,
  DBClusterMessage as Schemas_DBClusterMessage,
  DBClusterNotFoundFault as Schemas_DBClusterNotFoundFault,
  DBClusterParameterGroupDetails as Schemas_DBClusterParameterGroupDetails,
  DBClusterParameterGroupNameMessage as Schemas_DBClusterParameterGroupNameMessage,
  DBClusterParameterGroupNotFoundFault as Schemas_DBClusterParameterGroupNotFoundFault,
  DBClusterParameterGroupsMessage as Schemas_DBClusterParameterGroupsMessage,
  DBClusterQuotaExceededFault as Schemas_DBClusterQuotaExceededFault,
  DBClusterRoleAlreadyExistsFault as Schemas_DBClusterRoleAlreadyExistsFault,
  DBClusterRoleNotFoundFault as Schemas_DBClusterRoleNotFoundFault,
  DBClusterRoleQuotaExceededFault as Schemas_DBClusterRoleQuotaExceededFault,
  DBClusterSnapshotAlreadyExistsFault as Schemas_DBClusterSnapshotAlreadyExistsFault,
  DBClusterSnapshotMessage as Schemas_DBClusterSnapshotMessage,
  DBClusterSnapshotNotFoundFault as Schemas_DBClusterSnapshotNotFoundFault,
  DBEngineVersionMessage as Schemas_DBEngineVersionMessage,
  DBInstanceAlreadyExistsFault as Schemas_DBInstanceAlreadyExistsFault,
  DBInstanceMessage as Schemas_DBInstanceMessage,
  DBInstanceNotFoundFault as Schemas_DBInstanceNotFoundFault,
  DBParameterGroupAlreadyExistsFault as Schemas_DBParameterGroupAlreadyExistsFault,
  DBParameterGroupDetails as Schemas_DBParameterGroupDetails,
  DBParameterGroupNameMessage as Schemas_DBParameterGroupNameMessage,
  DBParameterGroupNotFoundFault as Schemas_DBParameterGroupNotFoundFault,
  DBParameterGroupQuotaExceededFault as Schemas_DBParameterGroupQuotaExceededFault,
  DBParameterGroupsMessage as Schemas_DBParameterGroupsMessage,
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
  DeleteDBClusterEndpointMessage as Schemas_DeleteDBClusterEndpointMessage,
  DeleteDBClusterEndpointOutput as Schemas_DeleteDBClusterEndpointOutput,
  DeleteDBClusterMessage as Schemas_DeleteDBClusterMessage,
  DeleteDBClusterParameterGroupMessage as Schemas_DeleteDBClusterParameterGroupMessage,
  DeleteDBClusterResult as Schemas_DeleteDBClusterResult,
  DeleteDBClusterSnapshotMessage as Schemas_DeleteDBClusterSnapshotMessage,
  DeleteDBClusterSnapshotResult as Schemas_DeleteDBClusterSnapshotResult,
  DeleteDBInstanceMessage as Schemas_DeleteDBInstanceMessage,
  DeleteDBInstanceResult as Schemas_DeleteDBInstanceResult,
  DeleteDBParameterGroupMessage as Schemas_DeleteDBParameterGroupMessage,
  DeleteDBSubnetGroupMessage as Schemas_DeleteDBSubnetGroupMessage,
  DeleteEventSubscriptionMessage as Schemas_DeleteEventSubscriptionMessage,
  DeleteEventSubscriptionResult as Schemas_DeleteEventSubscriptionResult,
  DeleteGlobalClusterMessage as Schemas_DeleteGlobalClusterMessage,
  DeleteGlobalClusterResult as Schemas_DeleteGlobalClusterResult,
  DescribeDBClusterEndpointsMessage as Schemas_DescribeDBClusterEndpointsMessage,
  DescribeDBClusterParameterGroupsMessage as Schemas_DescribeDBClusterParameterGroupsMessage,
  DescribeDBClusterParametersMessage as Schemas_DescribeDBClusterParametersMessage,
  DescribeDBClusterSnapshotAttributesMessage as Schemas_DescribeDBClusterSnapshotAttributesMessage,
  DescribeDBClusterSnapshotAttributesResult as Schemas_DescribeDBClusterSnapshotAttributesResult,
  DescribeDBClusterSnapshotsMessage as Schemas_DescribeDBClusterSnapshotsMessage,
  DescribeDBClustersMessage as Schemas_DescribeDBClustersMessage,
  DescribeDBEngineVersionsMessage as Schemas_DescribeDBEngineVersionsMessage,
  DescribeDBInstancesMessage as Schemas_DescribeDBInstancesMessage,
  DescribeDBParameterGroupsMessage as Schemas_DescribeDBParameterGroupsMessage,
  DescribeDBParametersMessage as Schemas_DescribeDBParametersMessage,
  DescribeDBSubnetGroupsMessage as Schemas_DescribeDBSubnetGroupsMessage,
  DescribeEngineDefaultClusterParametersMessage as Schemas_DescribeEngineDefaultClusterParametersMessage,
  DescribeEngineDefaultClusterParametersResult as Schemas_DescribeEngineDefaultClusterParametersResult,
  DescribeEngineDefaultParametersMessage as Schemas_DescribeEngineDefaultParametersMessage,
  DescribeEngineDefaultParametersResult as Schemas_DescribeEngineDefaultParametersResult,
  DescribeEventCategoriesMessage as Schemas_DescribeEventCategoriesMessage,
  DescribeEventSubscriptionsMessage as Schemas_DescribeEventSubscriptionsMessage,
  DescribeEventsMessage as Schemas_DescribeEventsMessage,
  DescribeGlobalClustersMessage as Schemas_DescribeGlobalClustersMessage,
  DescribeOrderableDBInstanceOptionsMessage as Schemas_DescribeOrderableDBInstanceOptionsMessage,
  DescribePendingMaintenanceActionsMessage as Schemas_DescribePendingMaintenanceActionsMessage,
  DescribeValidDBInstanceModificationsMessage as Schemas_DescribeValidDBInstanceModificationsMessage,
  DescribeValidDBInstanceModificationsResult as Schemas_DescribeValidDBInstanceModificationsResult,
  DomainNotFoundFault as Schemas_DomainNotFoundFault,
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
  InvalidDBClusterEndpointStateFault as Schemas_InvalidDBClusterEndpointStateFault,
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
  ModifyDBClusterEndpointMessage as Schemas_ModifyDBClusterEndpointMessage,
  ModifyDBClusterEndpointOutput as Schemas_ModifyDBClusterEndpointOutput,
  ModifyDBClusterMessage as Schemas_ModifyDBClusterMessage,
  ModifyDBClusterParameterGroupMessage as Schemas_ModifyDBClusterParameterGroupMessage,
  ModifyDBClusterResult as Schemas_ModifyDBClusterResult,
  ModifyDBClusterSnapshotAttributeMessage as Schemas_ModifyDBClusterSnapshotAttributeMessage,
  ModifyDBClusterSnapshotAttributeResult as Schemas_ModifyDBClusterSnapshotAttributeResult,
  ModifyDBInstanceMessage as Schemas_ModifyDBInstanceMessage,
  ModifyDBInstanceResult as Schemas_ModifyDBInstanceResult,
  ModifyDBParameterGroupMessage as Schemas_ModifyDBParameterGroupMessage,
  ModifyDBSubnetGroupMessage as Schemas_ModifyDBSubnetGroupMessage,
  ModifyDBSubnetGroupResult as Schemas_ModifyDBSubnetGroupResult,
  ModifyEventSubscriptionMessage as Schemas_ModifyEventSubscriptionMessage,
  ModifyEventSubscriptionResult as Schemas_ModifyEventSubscriptionResult,
  ModifyGlobalClusterMessage as Schemas_ModifyGlobalClusterMessage,
  ModifyGlobalClusterResult as Schemas_ModifyGlobalClusterResult,
  NetworkTypeNotSupportedFault as Schemas_NetworkTypeNotSupportedFault,
  OptionGroupNotFoundFault as Schemas_OptionGroupNotFoundFault,
  OrderableDBInstanceOptionsMessage as Schemas_OrderableDBInstanceOptionsMessage,
  PendingMaintenanceActionsMessage as Schemas_PendingMaintenanceActionsMessage,
  PromoteReadReplicaDBClusterMessage as Schemas_PromoteReadReplicaDBClusterMessage,
  PromoteReadReplicaDBClusterResult as Schemas_PromoteReadReplicaDBClusterResult,
  ProvisionedIopsNotAvailableInAZFault as Schemas_ProvisionedIopsNotAvailableInAZFault,
  RebootDBInstanceMessage as Schemas_RebootDBInstanceMessage,
  RebootDBInstanceResult as Schemas_RebootDBInstanceResult,
  RemoveFromGlobalClusterMessage as Schemas_RemoveFromGlobalClusterMessage,
  RemoveFromGlobalClusterResult as Schemas_RemoveFromGlobalClusterResult,
  RemoveRoleFromDBClusterMessage as Schemas_RemoveRoleFromDBClusterMessage,
  RemoveSourceIdentifierFromSubscriptionMessage as Schemas_RemoveSourceIdentifierFromSubscriptionMessage,
  RemoveSourceIdentifierFromSubscriptionResult as Schemas_RemoveSourceIdentifierFromSubscriptionResult,
  RemoveTagsFromResourceMessage as Schemas_RemoveTagsFromResourceMessage,
  ResetDBClusterParameterGroupMessage as Schemas_ResetDBClusterParameterGroupMessage,
  ResetDBParameterGroupMessage as Schemas_ResetDBParameterGroupMessage,
  ResourceNotFoundFault as Schemas_ResourceNotFoundFault,
  RestoreDBClusterFromSnapshotMessage as Schemas_RestoreDBClusterFromSnapshotMessage,
  RestoreDBClusterFromSnapshotResult as Schemas_RestoreDBClusterFromSnapshotResult,
  RestoreDBClusterToPointInTimeMessage as Schemas_RestoreDBClusterToPointInTimeMessage,
  RestoreDBClusterToPointInTimeResult as Schemas_RestoreDBClusterToPointInTimeResult,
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

export const neptuneService: AwsServiceDefinition = {
  service: "com.amazonaws.neptune#AmazonRDSv19",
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

const neptuneErrorDBClusterNotFoundFault = {
  name: "DBClusterNotFoundFault",
  code: "DBClusterNotFoundFault",
  retryable: null,
  schema: Schemas_DBClusterNotFoundFault,
};

const neptuneErrorDBClusterRoleAlreadyExistsFault = {
  name: "DBClusterRoleAlreadyExistsFault",
  code: "DBClusterRoleAlreadyExists",
  retryable: null,
  schema: Schemas_DBClusterRoleAlreadyExistsFault,
};

const neptuneErrorDBClusterRoleQuotaExceededFault = {
  name: "DBClusterRoleQuotaExceededFault",
  code: "DBClusterRoleQuotaExceeded",
  retryable: null,
  schema: Schemas_DBClusterRoleQuotaExceededFault,
};

const neptuneErrorInvalidDBClusterStateFault = {
  name: "InvalidDBClusterStateFault",
  code: "InvalidDBClusterStateFault",
  retryable: null,
  schema: Schemas_InvalidDBClusterStateFault,
};

const neptuneErrorSourceNotFoundFault = {
  name: "SourceNotFoundFault",
  code: "SourceNotFound",
  retryable: null,
  schema: Schemas_SourceNotFoundFault,
};

const neptuneErrorSubscriptionNotFoundFault = {
  name: "SubscriptionNotFoundFault",
  code: "SubscriptionNotFound",
  retryable: null,
  schema: Schemas_SubscriptionNotFoundFault,
};

const neptuneErrorDBInstanceNotFoundFault = {
  name: "DBInstanceNotFoundFault",
  code: "DBInstanceNotFound",
  retryable: null,
  schema: Schemas_DBInstanceNotFoundFault,
};

const neptuneErrorDBSnapshotNotFoundFault = {
  name: "DBSnapshotNotFoundFault",
  code: "DBSnapshotNotFound",
  retryable: null,
  schema: Schemas_DBSnapshotNotFoundFault,
};

const neptuneErrorResourceNotFoundFault = {
  name: "ResourceNotFoundFault",
  code: "ResourceNotFoundFault",
  retryable: null,
  schema: Schemas_ResourceNotFoundFault,
};

const neptuneErrorDBParameterGroupAlreadyExistsFault = {
  name: "DBParameterGroupAlreadyExistsFault",
  code: "DBParameterGroupAlreadyExists",
  retryable: null,
  schema: Schemas_DBParameterGroupAlreadyExistsFault,
};

const neptuneErrorDBParameterGroupNotFoundFault = {
  name: "DBParameterGroupNotFoundFault",
  code: "DBParameterGroupNotFound",
  retryable: null,
  schema: Schemas_DBParameterGroupNotFoundFault,
};

const neptuneErrorDBParameterGroupQuotaExceededFault = {
  name: "DBParameterGroupQuotaExceededFault",
  code: "DBParameterGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_DBParameterGroupQuotaExceededFault,
};

const neptuneErrorDBClusterSnapshotAlreadyExistsFault = {
  name: "DBClusterSnapshotAlreadyExistsFault",
  code: "DBClusterSnapshotAlreadyExistsFault",
  retryable: null,
  schema: Schemas_DBClusterSnapshotAlreadyExistsFault,
};

const neptuneErrorDBClusterSnapshotNotFoundFault = {
  name: "DBClusterSnapshotNotFoundFault",
  code: "DBClusterSnapshotNotFoundFault",
  retryable: null,
  schema: Schemas_DBClusterSnapshotNotFoundFault,
};

const neptuneErrorInvalidDBClusterSnapshotStateFault = {
  name: "InvalidDBClusterSnapshotStateFault",
  code: "InvalidDBClusterSnapshotStateFault",
  retryable: null,
  schema: Schemas_InvalidDBClusterSnapshotStateFault,
};

const neptuneErrorKMSKeyNotAccessibleFault = {
  name: "KMSKeyNotAccessibleFault",
  code: "KMSKeyNotAccessibleFault",
  retryable: null,
  schema: Schemas_KMSKeyNotAccessibleFault,
};

const neptuneErrorSnapshotQuotaExceededFault = {
  name: "SnapshotQuotaExceededFault",
  code: "SnapshotQuotaExceeded",
  retryable: null,
  schema: Schemas_SnapshotQuotaExceededFault,
};

const neptuneErrorDBClusterAlreadyExistsFault = {
  name: "DBClusterAlreadyExistsFault",
  code: "DBClusterAlreadyExistsFault",
  retryable: null,
  schema: Schemas_DBClusterAlreadyExistsFault,
};

const neptuneErrorDBClusterParameterGroupNotFoundFault = {
  name: "DBClusterParameterGroupNotFoundFault",
  code: "DBClusterParameterGroupNotFound",
  retryable: null,
  schema: Schemas_DBClusterParameterGroupNotFoundFault,
};

const neptuneErrorDBClusterQuotaExceededFault = {
  name: "DBClusterQuotaExceededFault",
  code: "DBClusterQuotaExceededFault",
  retryable: null,
  schema: Schemas_DBClusterQuotaExceededFault,
};

const neptuneErrorDBSubnetGroupDoesNotCoverEnoughAZs = {
  name: "DBSubnetGroupDoesNotCoverEnoughAZs",
  code: "DBSubnetGroupDoesNotCoverEnoughAZs",
  retryable: null,
  schema: Schemas_DBSubnetGroupDoesNotCoverEnoughAZs,
};

const neptuneErrorDBSubnetGroupNotFoundFault = {
  name: "DBSubnetGroupNotFoundFault",
  code: "DBSubnetGroupNotFoundFault",
  retryable: null,
  schema: Schemas_DBSubnetGroupNotFoundFault,
};

const neptuneErrorGlobalClusterNotFoundFault = {
  name: "GlobalClusterNotFoundFault",
  code: "GlobalClusterNotFoundFault",
  retryable: null,
  schema: Schemas_GlobalClusterNotFoundFault,
};

const neptuneErrorInsufficientStorageClusterCapacityFault = {
  name: "InsufficientStorageClusterCapacityFault",
  code: "InsufficientStorageClusterCapacity",
  retryable: null,
  schema: Schemas_InsufficientStorageClusterCapacityFault,
};

const neptuneErrorInvalidDBInstanceStateFault = {
  name: "InvalidDBInstanceStateFault",
  code: "InvalidDBInstanceState",
  retryable: null,
  schema: Schemas_InvalidDBInstanceStateFault,
};

const neptuneErrorInvalidDBSubnetGroupStateFault = {
  name: "InvalidDBSubnetGroupStateFault",
  code: "InvalidDBSubnetGroupStateFault",
  retryable: null,
  schema: Schemas_InvalidDBSubnetGroupStateFault,
};

const neptuneErrorInvalidGlobalClusterStateFault = {
  name: "InvalidGlobalClusterStateFault",
  code: "InvalidGlobalClusterStateFault",
  retryable: null,
  schema: Schemas_InvalidGlobalClusterStateFault,
};

const neptuneErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: Schemas_InvalidSubnet,
};

const neptuneErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: Schemas_InvalidVPCNetworkStateFault,
};

const neptuneErrorNetworkTypeNotSupportedFault = {
  name: "NetworkTypeNotSupportedFault",
  code: "NetworkTypeNotSupported",
  retryable: null,
  schema: Schemas_NetworkTypeNotSupportedFault,
};

const neptuneErrorStorageQuotaExceededFault = {
  name: "StorageQuotaExceededFault",
  code: "StorageQuotaExceeded",
  retryable: null,
  schema: Schemas_StorageQuotaExceededFault,
};

const neptuneErrorDBClusterEndpointAlreadyExistsFault = {
  name: "DBClusterEndpointAlreadyExistsFault",
  code: "DBClusterEndpointAlreadyExistsFault",
  retryable: null,
  schema: Schemas_DBClusterEndpointAlreadyExistsFault,
};

const neptuneErrorDBClusterEndpointQuotaExceededFault = {
  name: "DBClusterEndpointQuotaExceededFault",
  code: "DBClusterEndpointQuotaExceededFault",
  retryable: null,
  schema: Schemas_DBClusterEndpointQuotaExceededFault,
};

const neptuneErrorAuthorizationNotFoundFault = {
  name: "AuthorizationNotFoundFault",
  code: "AuthorizationNotFound",
  retryable: null,
  schema: Schemas_AuthorizationNotFoundFault,
};

const neptuneErrorDBInstanceAlreadyExistsFault = {
  name: "DBInstanceAlreadyExistsFault",
  code: "DBInstanceAlreadyExists",
  retryable: null,
  schema: Schemas_DBInstanceAlreadyExistsFault,
};

const neptuneErrorDBSecurityGroupNotFoundFault = {
  name: "DBSecurityGroupNotFoundFault",
  code: "DBSecurityGroupNotFound",
  retryable: null,
  schema: Schemas_DBSecurityGroupNotFoundFault,
};

const neptuneErrorDomainNotFoundFault = {
  name: "DomainNotFoundFault",
  code: "DomainNotFoundFault",
  retryable: null,
  schema: Schemas_DomainNotFoundFault,
};

const neptuneErrorInstanceQuotaExceededFault = {
  name: "InstanceQuotaExceededFault",
  code: "InstanceQuotaExceeded",
  retryable: null,
  schema: Schemas_InstanceQuotaExceededFault,
};

const neptuneErrorInsufficientDBInstanceCapacityFault = {
  name: "InsufficientDBInstanceCapacityFault",
  code: "InsufficientDBInstanceCapacity",
  retryable: null,
  schema: Schemas_InsufficientDBInstanceCapacityFault,
};

const neptuneErrorOptionGroupNotFoundFault = {
  name: "OptionGroupNotFoundFault",
  code: "OptionGroupNotFoundFault",
  retryable: null,
  schema: Schemas_OptionGroupNotFoundFault,
};

const neptuneErrorProvisionedIopsNotAvailableInAZFault = {
  name: "ProvisionedIopsNotAvailableInAZFault",
  code: "ProvisionedIopsNotAvailableInAZFault",
  retryable: null,
  schema: Schemas_ProvisionedIopsNotAvailableInAZFault,
};

const neptuneErrorStorageTypeNotSupportedFault = {
  name: "StorageTypeNotSupportedFault",
  code: "StorageTypeNotSupported",
  retryable: null,
  schema: Schemas_StorageTypeNotSupportedFault,
};

const neptuneErrorDBSubnetGroupAlreadyExistsFault = {
  name: "DBSubnetGroupAlreadyExistsFault",
  code: "DBSubnetGroupAlreadyExists",
  retryable: null,
  schema: Schemas_DBSubnetGroupAlreadyExistsFault,
};

const neptuneErrorDBSubnetGroupQuotaExceededFault = {
  name: "DBSubnetGroupQuotaExceededFault",
  code: "DBSubnetGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_DBSubnetGroupQuotaExceededFault,
};

const neptuneErrorDBSubnetQuotaExceededFault = {
  name: "DBSubnetQuotaExceededFault",
  code: "DBSubnetQuotaExceededFault",
  retryable: null,
  schema: Schemas_DBSubnetQuotaExceededFault,
};

const neptuneErrorEventSubscriptionQuotaExceededFault = {
  name: "EventSubscriptionQuotaExceededFault",
  code: "EventSubscriptionQuotaExceeded",
  retryable: null,
  schema: Schemas_EventSubscriptionQuotaExceededFault,
};

const neptuneErrorSNSInvalidTopicFault = {
  name: "SNSInvalidTopicFault",
  code: "SNSInvalidTopic",
  retryable: null,
  schema: Schemas_SNSInvalidTopicFault,
};

const neptuneErrorSNSNoAuthorizationFault = {
  name: "SNSNoAuthorizationFault",
  code: "SNSNoAuthorization",
  retryable: null,
  schema: Schemas_SNSNoAuthorizationFault,
};

const neptuneErrorSNSTopicArnNotFoundFault = {
  name: "SNSTopicArnNotFoundFault",
  code: "SNSTopicArnNotFound",
  retryable: null,
  schema: Schemas_SNSTopicArnNotFoundFault,
};

const neptuneErrorSubscriptionAlreadyExistFault = {
  name: "SubscriptionAlreadyExistFault",
  code: "SubscriptionAlreadyExist",
  retryable: null,
  schema: Schemas_SubscriptionAlreadyExistFault,
};

const neptuneErrorSubscriptionCategoryNotFoundFault = {
  name: "SubscriptionCategoryNotFoundFault",
  code: "SubscriptionCategoryNotFound",
  retryable: null,
  schema: Schemas_SubscriptionCategoryNotFoundFault,
};

const neptuneErrorGlobalClusterAlreadyExistsFault = {
  name: "GlobalClusterAlreadyExistsFault",
  code: "GlobalClusterAlreadyExistsFault",
  retryable: null,
  schema: Schemas_GlobalClusterAlreadyExistsFault,
};

const neptuneErrorGlobalClusterQuotaExceededFault = {
  name: "GlobalClusterQuotaExceededFault",
  code: "GlobalClusterQuotaExceededFault",
  retryable: null,
  schema: Schemas_GlobalClusterQuotaExceededFault,
};

const neptuneErrorDBClusterEndpointNotFoundFault = {
  name: "DBClusterEndpointNotFoundFault",
  code: "DBClusterEndpointNotFoundFault",
  retryable: null,
  schema: Schemas_DBClusterEndpointNotFoundFault,
};

const neptuneErrorInvalidDBClusterEndpointStateFault = {
  name: "InvalidDBClusterEndpointStateFault",
  code: "InvalidDBClusterEndpointStateFault",
  retryable: null,
  schema: Schemas_InvalidDBClusterEndpointStateFault,
};

const neptuneErrorInvalidDBParameterGroupStateFault = {
  name: "InvalidDBParameterGroupStateFault",
  code: "InvalidDBParameterGroupState",
  retryable: null,
  schema: Schemas_InvalidDBParameterGroupStateFault,
};

const neptuneErrorDBSnapshotAlreadyExistsFault = {
  name: "DBSnapshotAlreadyExistsFault",
  code: "DBSnapshotAlreadyExists",
  retryable: null,
  schema: Schemas_DBSnapshotAlreadyExistsFault,
};

const neptuneErrorInvalidDBSubnetStateFault = {
  name: "InvalidDBSubnetStateFault",
  code: "InvalidDBSubnetStateFault",
  retryable: null,
  schema: Schemas_InvalidDBSubnetStateFault,
};

const neptuneErrorInvalidEventSubscriptionStateFault = {
  name: "InvalidEventSubscriptionStateFault",
  code: "InvalidEventSubscriptionState",
  retryable: null,
  schema: Schemas_InvalidEventSubscriptionStateFault,
};

const neptuneErrorInvalidDBSecurityGroupStateFault = {
  name: "InvalidDBSecurityGroupStateFault",
  code: "InvalidDBSecurityGroupState",
  retryable: null,
  schema: Schemas_InvalidDBSecurityGroupStateFault,
};

const neptuneErrorSharedSnapshotQuotaExceededFault = {
  name: "SharedSnapshotQuotaExceededFault",
  code: "SharedSnapshotQuotaExceeded",
  retryable: null,
  schema: Schemas_SharedSnapshotQuotaExceededFault,
};

const neptuneErrorCertificateNotFoundFault = {
  name: "CertificateNotFoundFault",
  code: "CertificateNotFound",
  retryable: null,
  schema: Schemas_CertificateNotFoundFault,
};

const neptuneErrorDBUpgradeDependencyFailureFault = {
  name: "DBUpgradeDependencyFailureFault",
  code: "DBUpgradeDependencyFailure",
  retryable: null,
  schema: Schemas_DBUpgradeDependencyFailureFault,
};

const neptuneErrorSubnetAlreadyInUse = {
  name: "SubnetAlreadyInUse",
  code: "SubnetAlreadyInUse",
  retryable: null,
  schema: Schemas_SubnetAlreadyInUse,
};

const neptuneErrorDBClusterRoleNotFoundFault = {
  name: "DBClusterRoleNotFoundFault",
  code: "DBClusterRoleNotFound",
  retryable: null,
  schema: Schemas_DBClusterRoleNotFoundFault,
};

const neptuneErrorInsufficientDBClusterCapacityFault = {
  name: "InsufficientDBClusterCapacityFault",
  code: "InsufficientDBClusterCapacityFault",
  retryable: null,
  schema: Schemas_InsufficientDBClusterCapacityFault,
};

const neptuneErrorInvalidDBSnapshotStateFault = {
  name: "InvalidDBSnapshotStateFault",
  code: "InvalidDBSnapshotState",
  retryable: null,
  schema: Schemas_InvalidDBSnapshotStateFault,
};

const neptuneErrorInvalidRestoreFault = {
  name: "InvalidRestoreFault",
  code: "InvalidRestoreFault",
  retryable: null,
  schema: Schemas_InvalidRestoreFault,
};

const addRoleToDBClusterOperation = () =>
  queryOperation({
    name: "AddRoleToDBCluster",
    input: Schemas_AddRoleToDBClusterMessage,
    output: FxSchema_Void,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBClusterRoleAlreadyExistsFault,
      neptuneErrorDBClusterRoleQuotaExceededFault,
      neptuneErrorInvalidDBClusterStateFault,
    ],
  } as const);

const addSourceIdentifierToSubscriptionOperation = () =>
  queryOperation({
    name: "AddSourceIdentifierToSubscription",
    input: Schemas_AddSourceIdentifierToSubscriptionMessage,
    output: Schemas_AddSourceIdentifierToSubscriptionResult,
    errors: [
      neptuneErrorSourceNotFoundFault,
      neptuneErrorSubscriptionNotFoundFault,
    ],
  } as const);

const addTagsToResourceOperation = () =>
  queryOperation({
    name: "AddTagsToResource",
    input: Schemas_AddTagsToResourceMessage,
    output: FxSchema_Void,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const applyPendingMaintenanceActionOperation = () =>
  queryOperation({
    name: "ApplyPendingMaintenanceAction",
    input: Schemas_ApplyPendingMaintenanceActionMessage,
    output: Schemas_ApplyPendingMaintenanceActionResult,
    errors: [neptuneErrorResourceNotFoundFault],
  } as const);

const copyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CopyDBClusterParameterGroup",
    input: Schemas_CopyDBClusterParameterGroupMessage,
    output: Schemas_CopyDBClusterParameterGroupResult,
    errors: [
      neptuneErrorDBParameterGroupAlreadyExistsFault,
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const copyDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CopyDBClusterSnapshot",
    input: Schemas_CopyDBClusterSnapshotMessage,
    output: Schemas_CopyDBClusterSnapshotResult,
    errors: [
      neptuneErrorDBClusterSnapshotAlreadyExistsFault,
      neptuneErrorDBClusterSnapshotNotFoundFault,
      neptuneErrorInvalidDBClusterSnapshotStateFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorKMSKeyNotAccessibleFault,
      neptuneErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const copyDBParameterGroupOperation = () =>
  queryOperation({
    name: "CopyDBParameterGroup",
    input: Schemas_CopyDBParameterGroupMessage,
    output: Schemas_CopyDBParameterGroupResult,
    errors: [
      neptuneErrorDBParameterGroupAlreadyExistsFault,
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBClusterOperation = () =>
  queryOperation({
    name: "CreateDBCluster",
    input: Schemas_CreateDBClusterMessage,
    output: Schemas_CreateDBClusterResult,
    errors: [
      neptuneErrorDBClusterAlreadyExistsFault,
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBClusterParameterGroupNotFoundFault,
      neptuneErrorDBClusterQuotaExceededFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      neptuneErrorDBSubnetGroupNotFoundFault,
      neptuneErrorGlobalClusterNotFoundFault,
      neptuneErrorInsufficientStorageClusterCapacityFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
      neptuneErrorInvalidDBSubnetGroupStateFault,
      neptuneErrorInvalidGlobalClusterStateFault,
      neptuneErrorInvalidSubnet,
      neptuneErrorInvalidVPCNetworkStateFault,
      neptuneErrorKMSKeyNotAccessibleFault,
      neptuneErrorNetworkTypeNotSupportedFault,
      neptuneErrorStorageQuotaExceededFault,
    ],
  } as const);

const createDBClusterEndpointOperation = () =>
  queryOperation({
    name: "CreateDBClusterEndpoint",
    input: Schemas_CreateDBClusterEndpointMessage,
    output: Schemas_CreateDBClusterEndpointOutput,
    errors: [
      neptuneErrorDBClusterEndpointAlreadyExistsFault,
      neptuneErrorDBClusterEndpointQuotaExceededFault,
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const createDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CreateDBClusterParameterGroup",
    input: Schemas_CreateDBClusterParameterGroupMessage,
    output: Schemas_CreateDBClusterParameterGroupResult,
    errors: [
      neptuneErrorDBParameterGroupAlreadyExistsFault,
      neptuneErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CreateDBClusterSnapshot",
    input: Schemas_CreateDBClusterSnapshotMessage,
    output: Schemas_CreateDBClusterSnapshotResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBClusterSnapshotAlreadyExistsFault,
      neptuneErrorInvalidDBClusterSnapshotStateFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const createDBInstanceOperation = () =>
  queryOperation({
    name: "CreateDBInstance",
    input: Schemas_CreateDBInstanceMessage,
    output: Schemas_CreateDBInstanceResult,
    errors: [
      neptuneErrorAuthorizationNotFoundFault,
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBInstanceAlreadyExistsFault,
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorDBSecurityGroupNotFoundFault,
      neptuneErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      neptuneErrorDBSubnetGroupNotFoundFault,
      neptuneErrorDomainNotFoundFault,
      neptuneErrorInstanceQuotaExceededFault,
      neptuneErrorInsufficientDBInstanceCapacityFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidSubnet,
      neptuneErrorInvalidVPCNetworkStateFault,
      neptuneErrorKMSKeyNotAccessibleFault,
      neptuneErrorOptionGroupNotFoundFault,
      neptuneErrorProvisionedIopsNotAvailableInAZFault,
      neptuneErrorStorageQuotaExceededFault,
      neptuneErrorStorageTypeNotSupportedFault,
    ],
  } as const);

const createDBParameterGroupOperation = () =>
  queryOperation({
    name: "CreateDBParameterGroup",
    input: Schemas_CreateDBParameterGroupMessage,
    output: Schemas_CreateDBParameterGroupResult,
    errors: [
      neptuneErrorDBParameterGroupAlreadyExistsFault,
      neptuneErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBSubnetGroupOperation = () =>
  queryOperation({
    name: "CreateDBSubnetGroup",
    input: Schemas_CreateDBSubnetGroupMessage,
    output: Schemas_CreateDBSubnetGroupResult,
    errors: [
      neptuneErrorDBSubnetGroupAlreadyExistsFault,
      neptuneErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      neptuneErrorDBSubnetGroupQuotaExceededFault,
      neptuneErrorDBSubnetQuotaExceededFault,
      neptuneErrorInvalidSubnet,
    ],
  } as const);

const createEventSubscriptionOperation = () =>
  queryOperation({
    name: "CreateEventSubscription",
    input: Schemas_CreateEventSubscriptionMessage,
    output: Schemas_CreateEventSubscriptionResult,
    errors: [
      neptuneErrorEventSubscriptionQuotaExceededFault,
      neptuneErrorSNSInvalidTopicFault,
      neptuneErrorSNSNoAuthorizationFault,
      neptuneErrorSNSTopicArnNotFoundFault,
      neptuneErrorSourceNotFoundFault,
      neptuneErrorSubscriptionAlreadyExistFault,
      neptuneErrorSubscriptionCategoryNotFoundFault,
    ],
  } as const);

const createGlobalClusterOperation = () =>
  queryOperation({
    name: "CreateGlobalCluster",
    input: Schemas_CreateGlobalClusterMessage,
    output: Schemas_CreateGlobalClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorGlobalClusterAlreadyExistsFault,
      neptuneErrorGlobalClusterQuotaExceededFault,
      neptuneErrorInvalidDBClusterStateFault,
    ],
  } as const);

const deleteDBClusterOperation = () =>
  queryOperation({
    name: "DeleteDBCluster",
    input: Schemas_DeleteDBClusterMessage,
    output: Schemas_DeleteDBClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBClusterSnapshotAlreadyExistsFault,
      neptuneErrorInvalidDBClusterSnapshotStateFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const deleteDBClusterEndpointOperation = () =>
  queryOperation({
    name: "DeleteDBClusterEndpoint",
    input: Schemas_DeleteDBClusterEndpointMessage,
    output: Schemas_DeleteDBClusterEndpointOutput,
    errors: [
      neptuneErrorDBClusterEndpointNotFoundFault,
      neptuneErrorInvalidDBClusterEndpointStateFault,
      neptuneErrorInvalidDBClusterStateFault,
    ],
  } as const);

const deleteDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteDBClusterParameterGroup",
    input: Schemas_DeleteDBClusterParameterGroupMessage,
    output: FxSchema_Void,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "DeleteDBClusterSnapshot",
    input: Schemas_DeleteDBClusterSnapshotMessage,
    output: Schemas_DeleteDBClusterSnapshotResult,
    errors: [
      neptuneErrorDBClusterSnapshotNotFoundFault,
      neptuneErrorInvalidDBClusterSnapshotStateFault,
    ],
  } as const);

const deleteDBInstanceOperation = () =>
  queryOperation({
    name: "DeleteDBInstance",
    input: Schemas_DeleteDBInstanceMessage,
    output: Schemas_DeleteDBInstanceResult,
    errors: [
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorDBSnapshotAlreadyExistsFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
      neptuneErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const deleteDBParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteDBParameterGroup",
    input: Schemas_DeleteDBParameterGroupMessage,
    output: FxSchema_Void,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBSubnetGroupOperation = () =>
  queryOperation({
    name: "DeleteDBSubnetGroup",
    input: Schemas_DeleteDBSubnetGroupMessage,
    output: FxSchema_Void,
    errors: [
      neptuneErrorDBSubnetGroupNotFoundFault,
      neptuneErrorInvalidDBSubnetGroupStateFault,
      neptuneErrorInvalidDBSubnetStateFault,
    ],
  } as const);

const deleteEventSubscriptionOperation = () =>
  queryOperation({
    name: "DeleteEventSubscription",
    input: Schemas_DeleteEventSubscriptionMessage,
    output: Schemas_DeleteEventSubscriptionResult,
    errors: [
      neptuneErrorInvalidEventSubscriptionStateFault,
      neptuneErrorSubscriptionNotFoundFault,
    ],
  } as const);

const deleteGlobalClusterOperation = () =>
  queryOperation({
    name: "DeleteGlobalCluster",
    input: Schemas_DeleteGlobalClusterMessage,
    output: Schemas_DeleteGlobalClusterResult,
    errors: [
      neptuneErrorGlobalClusterNotFoundFault,
      neptuneErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const describeDBClusterEndpointsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterEndpoints",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBClusterEndpointsMessage,
    output: Schemas_DBClusterEndpointMessage,
    errors: [neptuneErrorDBClusterNotFoundFault],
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
    errors: [neptuneErrorDBParameterGroupNotFoundFault],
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
    errors: [neptuneErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBClusterSnapshotAttributesOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshotAttributes",
    input: Schemas_DescribeDBClusterSnapshotAttributesMessage,
    output: Schemas_DescribeDBClusterSnapshotAttributesResult,
    errors: [neptuneErrorDBClusterSnapshotNotFoundFault],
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
    errors: [neptuneErrorDBClusterSnapshotNotFoundFault],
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
    errors: [neptuneErrorDBClusterNotFoundFault],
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
    errors: [neptuneErrorDBInstanceNotFoundFault],
  } as const);

const describeDBParameterGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBParameterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBParameterGroupsMessage,
    output: Schemas_DBParameterGroupsMessage,
    errors: [neptuneErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBParametersOperation = () =>
  queryOperation({
    name: "DescribeDBParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDBParametersMessage,
    output: Schemas_DBParameterGroupDetails,
    errors: [neptuneErrorDBParameterGroupNotFoundFault],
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
    errors: [neptuneErrorDBSubnetGroupNotFoundFault],
  } as const);

const describeEngineDefaultClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeEngineDefaultClusterParameters",
    input: Schemas_DescribeEngineDefaultClusterParametersMessage,
    output: Schemas_DescribeEngineDefaultClusterParametersResult,
    errors: [],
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
    errors: [neptuneErrorSubscriptionNotFoundFault],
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
    errors: [neptuneErrorGlobalClusterNotFoundFault],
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
    errors: [neptuneErrorResourceNotFoundFault],
  } as const);

const describeValidDBInstanceModificationsOperation = () =>
  queryOperation({
    name: "DescribeValidDBInstanceModifications",
    input: Schemas_DescribeValidDBInstanceModificationsMessage,
    output: Schemas_DescribeValidDBInstanceModificationsResult,
    errors: [
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const failoverDBClusterOperation = () =>
  queryOperation({
    name: "FailoverDBCluster",
    input: Schemas_FailoverDBClusterMessage,
    output: Schemas_FailoverDBClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const failoverGlobalClusterOperation = () =>
  queryOperation({
    name: "FailoverGlobalCluster",
    input: Schemas_FailoverGlobalClusterMessage,
    output: Schemas_FailoverGlobalClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorGlobalClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const listTagsForResourceOperation = () =>
  queryOperation({
    name: "ListTagsForResource",
    input: Schemas_ListTagsForResourceMessage,
    output: Schemas_TagListMessage,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const modifyDBClusterOperation = () =>
  queryOperation({
    name: "ModifyDBCluster",
    input: Schemas_ModifyDBClusterMessage,
    output: Schemas_ModifyDBClusterResult,
    errors: [
      neptuneErrorDBClusterAlreadyExistsFault,
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBClusterParameterGroupNotFoundFault,
      neptuneErrorDBSubnetGroupNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
      neptuneErrorInvalidDBSecurityGroupStateFault,
      neptuneErrorInvalidDBSubnetGroupStateFault,
      neptuneErrorInvalidSubnet,
      neptuneErrorInvalidVPCNetworkStateFault,
      neptuneErrorNetworkTypeNotSupportedFault,
      neptuneErrorStorageQuotaExceededFault,
      neptuneErrorStorageTypeNotSupportedFault,
    ],
  } as const);

const modifyDBClusterEndpointOperation = () =>
  queryOperation({
    name: "ModifyDBClusterEndpoint",
    input: Schemas_ModifyDBClusterEndpointMessage,
    output: Schemas_ModifyDBClusterEndpointOutput,
    errors: [
      neptuneErrorDBClusterEndpointNotFoundFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorInvalidDBClusterEndpointStateFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const modifyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ModifyDBClusterParameterGroup",
    input: Schemas_ModifyDBClusterParameterGroupMessage,
    output: Schemas_DBClusterParameterGroupNameMessage,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBClusterSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifyDBClusterSnapshotAttribute",
    input: Schemas_ModifyDBClusterSnapshotAttributeMessage,
    output: Schemas_ModifyDBClusterSnapshotAttributeResult,
    errors: [
      neptuneErrorDBClusterSnapshotNotFoundFault,
      neptuneErrorInvalidDBClusterSnapshotStateFault,
      neptuneErrorSharedSnapshotQuotaExceededFault,
    ],
  } as const);

const modifyDBInstanceOperation = () =>
  queryOperation({
    name: "ModifyDBInstance",
    input: Schemas_ModifyDBInstanceMessage,
    output: Schemas_ModifyDBInstanceResult,
    errors: [
      neptuneErrorAuthorizationNotFoundFault,
      neptuneErrorCertificateNotFoundFault,
      neptuneErrorDBInstanceAlreadyExistsFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorDBSecurityGroupNotFoundFault,
      neptuneErrorDBUpgradeDependencyFailureFault,
      neptuneErrorDomainNotFoundFault,
      neptuneErrorInsufficientDBInstanceCapacityFault,
      neptuneErrorInvalidDBInstanceStateFault,
      neptuneErrorInvalidDBSecurityGroupStateFault,
      neptuneErrorInvalidVPCNetworkStateFault,
      neptuneErrorOptionGroupNotFoundFault,
      neptuneErrorProvisionedIopsNotAvailableInAZFault,
      neptuneErrorStorageQuotaExceededFault,
      neptuneErrorStorageTypeNotSupportedFault,
    ],
  } as const);

const modifyDBParameterGroupOperation = () =>
  queryOperation({
    name: "ModifyDBParameterGroup",
    input: Schemas_ModifyDBParameterGroupMessage,
    output: Schemas_DBParameterGroupNameMessage,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBSubnetGroupOperation = () =>
  queryOperation({
    name: "ModifyDBSubnetGroup",
    input: Schemas_ModifyDBSubnetGroupMessage,
    output: Schemas_ModifyDBSubnetGroupResult,
    errors: [
      neptuneErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      neptuneErrorDBSubnetGroupNotFoundFault,
      neptuneErrorDBSubnetQuotaExceededFault,
      neptuneErrorInvalidSubnet,
      neptuneErrorSubnetAlreadyInUse,
    ],
  } as const);

const modifyEventSubscriptionOperation = () =>
  queryOperation({
    name: "ModifyEventSubscription",
    input: Schemas_ModifyEventSubscriptionMessage,
    output: Schemas_ModifyEventSubscriptionResult,
    errors: [
      neptuneErrorEventSubscriptionQuotaExceededFault,
      neptuneErrorSNSInvalidTopicFault,
      neptuneErrorSNSNoAuthorizationFault,
      neptuneErrorSNSTopicArnNotFoundFault,
      neptuneErrorSubscriptionCategoryNotFoundFault,
      neptuneErrorSubscriptionNotFoundFault,
    ],
  } as const);

const modifyGlobalClusterOperation = () =>
  queryOperation({
    name: "ModifyGlobalCluster",
    input: Schemas_ModifyGlobalClusterMessage,
    output: Schemas_ModifyGlobalClusterResult,
    errors: [
      neptuneErrorGlobalClusterAlreadyExistsFault,
      neptuneErrorGlobalClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
      neptuneErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const promoteReadReplicaDBClusterOperation = () =>
  queryOperation({
    name: "PromoteReadReplicaDBCluster",
    input: Schemas_PromoteReadReplicaDBClusterMessage,
    output: Schemas_PromoteReadReplicaDBClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
    ],
  } as const);

const rebootDBInstanceOperation = () =>
  queryOperation({
    name: "RebootDBInstance",
    input: Schemas_RebootDBInstanceMessage,
    output: Schemas_RebootDBInstanceResult,
    errors: [
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const removeFromGlobalClusterOperation = () =>
  queryOperation({
    name: "RemoveFromGlobalCluster",
    input: Schemas_RemoveFromGlobalClusterMessage,
    output: Schemas_RemoveFromGlobalClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorGlobalClusterNotFoundFault,
      neptuneErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const removeRoleFromDBClusterOperation = () =>
  queryOperation({
    name: "RemoveRoleFromDBCluster",
    input: Schemas_RemoveRoleFromDBClusterMessage,
    output: FxSchema_Void,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBClusterRoleNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
    ],
  } as const);

const removeSourceIdentifierFromSubscriptionOperation = () =>
  queryOperation({
    name: "RemoveSourceIdentifierFromSubscription",
    input: Schemas_RemoveSourceIdentifierFromSubscriptionMessage,
    output: Schemas_RemoveSourceIdentifierFromSubscriptionResult,
    errors: [
      neptuneErrorSourceNotFoundFault,
      neptuneErrorSubscriptionNotFoundFault,
    ],
  } as const);

const removeTagsFromResourceOperation = () =>
  queryOperation({
    name: "RemoveTagsFromResource",
    input: Schemas_RemoveTagsFromResourceMessage,
    output: FxSchema_Void,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const resetDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ResetDBClusterParameterGroup",
    input: Schemas_ResetDBClusterParameterGroupMessage,
    output: Schemas_DBClusterParameterGroupNameMessage,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const resetDBParameterGroupOperation = () =>
  queryOperation({
    name: "ResetDBParameterGroup",
    input: Schemas_ResetDBParameterGroupMessage,
    output: Schemas_DBParameterGroupNameMessage,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const restoreDBClusterFromSnapshotOperation = () =>
  queryOperation({
    name: "RestoreDBClusterFromSnapshot",
    input: Schemas_RestoreDBClusterFromSnapshotMessage,
    output: Schemas_RestoreDBClusterFromSnapshotResult,
    errors: [
      neptuneErrorDBClusterAlreadyExistsFault,
      neptuneErrorDBClusterParameterGroupNotFoundFault,
      neptuneErrorDBClusterQuotaExceededFault,
      neptuneErrorDBClusterSnapshotNotFoundFault,
      neptuneErrorDBSnapshotNotFoundFault,
      neptuneErrorDBSubnetGroupNotFoundFault,
      neptuneErrorInsufficientDBClusterCapacityFault,
      neptuneErrorInsufficientStorageClusterCapacityFault,
      neptuneErrorInvalidDBClusterSnapshotStateFault,
      neptuneErrorInvalidDBSnapshotStateFault,
      neptuneErrorInvalidRestoreFault,
      neptuneErrorInvalidSubnet,
      neptuneErrorInvalidVPCNetworkStateFault,
      neptuneErrorKMSKeyNotAccessibleFault,
      neptuneErrorNetworkTypeNotSupportedFault,
      neptuneErrorOptionGroupNotFoundFault,
      neptuneErrorStorageQuotaExceededFault,
    ],
  } as const);

const restoreDBClusterToPointInTimeOperation = () =>
  queryOperation({
    name: "RestoreDBClusterToPointInTime",
    input: Schemas_RestoreDBClusterToPointInTimeMessage,
    output: Schemas_RestoreDBClusterToPointInTimeResult,
    errors: [
      neptuneErrorDBClusterAlreadyExistsFault,
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBClusterParameterGroupNotFoundFault,
      neptuneErrorDBClusterQuotaExceededFault,
      neptuneErrorDBClusterSnapshotNotFoundFault,
      neptuneErrorDBSubnetGroupNotFoundFault,
      neptuneErrorInsufficientDBClusterCapacityFault,
      neptuneErrorInsufficientStorageClusterCapacityFault,
      neptuneErrorInvalidDBClusterSnapshotStateFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBSnapshotStateFault,
      neptuneErrorInvalidRestoreFault,
      neptuneErrorInvalidSubnet,
      neptuneErrorInvalidVPCNetworkStateFault,
      neptuneErrorKMSKeyNotAccessibleFault,
      neptuneErrorNetworkTypeNotSupportedFault,
      neptuneErrorOptionGroupNotFoundFault,
      neptuneErrorStorageQuotaExceededFault,
    ],
  } as const);

const startDBClusterOperation = () =>
  queryOperation({
    name: "StartDBCluster",
    input: Schemas_StartDBClusterMessage,
    output: Schemas_StartDBClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const stopDBClusterOperation = () =>
  queryOperation({
    name: "StopDBCluster",
    input: Schemas_StopDBClusterMessage,
    output: Schemas_StopDBClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const switchoverGlobalClusterOperation = () =>
  queryOperation({
    name: "SwitchoverGlobalCluster",
    input: Schemas_SwitchoverGlobalClusterMessage,
    output: Schemas_SwitchoverGlobalClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorGlobalClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  neptuneService.version,
);

/** Associates an Identity and Access Management (IAM) role with an Neptune DB cluster. Success means AWS accepted the request. */
export const makeAddRoleToDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(addRoleToDBClusterOperation()),
  );

/** Adds a source identifier to an existing event notification subscription. */
export const makeAddSourceIdentifierToSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      addSourceIdentifierToSubscriptionOperation(),
    ),
  );

/** Adds metadata tags to an Amazon Neptune resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon Neptune resources, or used in a Condition statement in an IAM policy for Amazon Neptune. Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(addTagsToResourceOperation()),
  );

/** Applies a pending maintenance action to a resource (for example, to a DB instance). */
export const makeApplyPendingMaintenanceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(applyPendingMaintenanceActionOperation()),
  );

/** Copies the specified DB cluster parameter group. */
export const makeCopyDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(copyDBClusterParameterGroupOperation()),
  );

/** Copies a snapshot of a DB cluster. */
export const makeCopyDBClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(copyDBClusterSnapshotOperation()),
  );

/** Copies the specified DB parameter group. */
export const makeCopyDBParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(copyDBParameterGroupOperation()),
  );

/** Creates a new Amazon Neptune DB cluster. */
export const makeCreateDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBClusterOperation()),
  );

/** Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster. */
export const makeCreateDBClusterEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBClusterEndpointOperation()),
  );

/** Creates a new DB cluster parameter group. */
export const makeCreateDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBClusterParameterGroupOperation()),
  );

/** Creates a snapshot of a DB cluster. */
export const makeCreateDBClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBClusterSnapshotOperation()),
  );

/** Creates a new DB instance. */
export const makeCreateDBInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBInstanceOperation()),
  );

/** Creates a new DB parameter group. */
export const makeCreateDBParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBParameterGroupOperation()),
  );

/** Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region. */
export const makeCreateDBSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBSubnetGroupOperation()),
  );

/** Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
export const makeCreateEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createEventSubscriptionOperation()),
  );

/** Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem. */
export const makeCreateGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createGlobalClusterOperation()),
  );

/** The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted. */
export const makeDeleteDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBClusterOperation()),
  );

/** Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster. */
export const makeDeleteDBClusterEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBClusterEndpointOperation()),
  );

/** Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters. Success means AWS accepted the request. */
export const makeDeleteDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBClusterParameterGroupOperation()),
  );

/** Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
export const makeDeleteDBClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBClusterSnapshotOperation()),
  );

/** The DeleteDBInstance action deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. Manual DB snapshots of the DB instance to be deleted by DeleteDBInstance are not deleted. */
export const makeDeleteDBInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBInstanceOperation()),
  );

/** Deletes a specified DBParameterGroup. The DBParameterGroup to be deleted can't be associated with any DB instances. Success means AWS accepted the request. */
export const makeDeleteDBParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBParameterGroupOperation()),
  );

/** Deletes a DB subnet group. Success means AWS accepted the request. */
export const makeDeleteDBSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBSubnetGroupOperation()),
  );

/** Deletes an event notification subscription. */
export const makeDeleteEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteEventSubscriptionOperation()),
  );

/** Deletes a global database. The primary and all secondary clusters must already be detached or deleted first. */
export const makeDeleteGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteGlobalClusterOperation()),
  );

/** Returns information about endpoints for an Amazon Neptune DB cluster. This call returns one page. Use describeDBClusterEndpointsPages to read subsequent pages. */
export const makeDescribeDBClusterEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBClusterEndpointsOperation()),
  );

/** Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list will contain only the description of the specified DB cluster parameter group. This call returns one page. Use describeDBClusterParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBClusterParameterGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeDBClusterParameterGroupsOperation(),
    ),
  );

/** Returns the detailed parameter list for a particular DB cluster parameter group. This call returns one page. Use describeDBClusterParametersPages to read subsequent pages. */
export const makeDescribeDBClusterParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBClusterParametersOperation()),
  );

/** Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot. */
export const makeDescribeDBClusterSnapshotAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeDBClusterSnapshotAttributesOperation(),
    ),
  );

/** Returns information about DB cluster snapshots. This API action supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
export const makeDescribeDBClusterSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBClusterSnapshotsOperation()),
  );

/** Returns information about provisioned DB clusters, and supports pagination. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
export const makeDescribeDBClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBClustersOperation()),
  );

/** Returns a list of the available DB engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
export const makeDescribeDBEngineVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBEngineVersionsOperation()),
  );

/** Returns information about provisioned instances, and supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
export const makeDescribeDBInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBInstancesOperation()),
  );

/** Returns a list of DBParameterGroup descriptions. If a DBParameterGroupName is specified, the list will contain only the description of the specified DB parameter group. This call returns one page. Use describeDBParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBParameterGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBParameterGroupsOperation()),
  );

/** Returns the detailed parameter list for a particular DB parameter group. This call returns one page. Use describeDBParametersPages to read subsequent pages. */
export const makeDescribeDBParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBParametersOperation()),
  );

/** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
export const makeDescribeDBSubnetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBSubnetGroupsOperation()),
  );

/** Returns the default engine and system parameter information for the cluster database engine. */
export const makeDescribeEngineDefaultClusterParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeEngineDefaultClusterParametersOperation(),
    ),
  );

/** Returns the default engine and system parameter information for the specified database engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
export const makeDescribeEngineDefaultParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeEngineDefaultParametersOperation(),
    ),
  );

/** Displays a list of categories for all event source types, or, if specified, for a specified source type. */
export const makeDescribeEventCategories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeEventCategoriesOperation()),
  );

/** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
export const makeDescribeEventSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeEventSubscriptionsOperation()),
  );

/** Returns events related to DB instances, DB security groups, DB snapshots, and DB parameter groups for the past 14 days. Events specific to a particular DB instance, DB security group, database snapshot, or DB parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeEventsOperation()),
  );

/** Returns information about Neptune global database clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
export const makeDescribeGlobalClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeGlobalClustersOperation()),
  );

/** Returns a list of orderable DB instance options for the specified engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
export const makeDescribeOrderableDBInstanceOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeOrderableDBInstanceOptionsOperation(),
    ),
  );

/** Returns a list of resources (for example, DB instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
export const makeDescribePendingMaintenanceActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describePendingMaintenanceActionsOperation(),
    ),
  );

/** You can call DescribeValidDBInstanceModifications to learn what modifications you can make to your DB instance. You can use this information when you call ModifyDBInstance. */
export const makeDescribeValidDBInstanceModifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeValidDBInstanceModificationsOperation(),
    ),
  );

/** Forces a failover for a DB cluster. */
export const makeFailoverDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(failoverDBClusterOperation()),
  );

/** Initiates the failover process for a Neptune global database. */
export const makeFailoverGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(failoverGlobalClusterOperation()),
  );

/** Lists all tags on an Amazon Neptune resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(listTagsForResourceOperation()),
  );

/** Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. */
export const makeModifyDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBClusterOperation()),
  );

/** Modifies the properties of an endpoint in an Amazon Neptune DB cluster. */
export const makeModifyDBClusterEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBClusterEndpointOperation()),
  );

/** Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBClusterParameterGroupOperation()),
  );

/** Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot. */
export const makeModifyDBClusterSnapshotAttribute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      modifyDBClusterSnapshotAttributeOperation(),
    ),
  );

/** Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call DescribeValidDBInstanceModifications before you call ModifyDBInstance. */
export const makeModifyDBInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBInstanceOperation()),
  );

/** Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBParameterGroupOperation()),
  );

/** Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region. */
export const makeModifyDBSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBSubnetGroupOperation()),
  );

/** Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the AddSourceIdentifierToSubscription and RemoveSourceIdentifierFromSubscription calls. */
export const makeModifyEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyEventSubscriptionOperation()),
  );

/** Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request. */
export const makeModifyGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyGlobalClusterOperation()),
  );

/** Not supported. */
export const makePromoteReadReplicaDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(promoteReadReplicaDBClusterOperation()),
  );

/** You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect. */
export const makeRebootDBInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(rebootDBInstanceOperation()),
  );

/** Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from the primary cluster. */
export const makeRemoveFromGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(removeFromGlobalClusterOperation()),
  );

/** Disassociates an Identity and Access Management (IAM) role from a DB cluster. Success means AWS accepted the request. */
export const makeRemoveRoleFromDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(removeRoleFromDBClusterOperation()),
  );

/** Removes a source identifier from an existing event notification subscription. */
export const makeRemoveSourceIdentifierFromSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      removeSourceIdentifierFromSubscriptionOperation(),
    ),
  );

/** Removes metadata tags from an Amazon Neptune resource. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(removeTagsFromResourceOperation()),
  );

/** Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: ParameterName and ApplyMethod. To reset the entire DB cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
export const makeResetDBClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(resetDBClusterParameterGroupOperation()),
  );

/** Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: ParameterName and ApplyMethod. To reset the entire DB parameter group, specify the DBParameterGroup name and ResetAllParameters parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance restart or RebootDBInstance request. */
export const makeResetDBParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(resetDBParameterGroupOperation()),
  );

/** Creates a new DB cluster from a DB snapshot or DB cluster snapshot. */
export const makeRestoreDBClusterFromSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(restoreDBClusterFromSnapshotOperation()),
  );

/** Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group. */
export const makeRestoreDBClusterToPointInTime = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(restoreDBClusterToPointInTimeOperation()),
  );

/** Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API. */
export const makeStartDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(startDBClusterOperation()),
  );

/** Stops an Amazon Neptune DB cluster. When you stop a DB cluster, Neptune retains the DB cluster's metadata, including its endpoints and DB parameter groups. */
export const makeStopDBCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(stopDBClusterOperation()),
  );

/** Switches over the specified secondary DB cluster to be the new primary DB cluster in the global database cluster. Switchover operations were previously called "managed planned failovers." */
export const makeSwitchoverGlobalCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(switchoverGlobalClusterOperation()),
  );

/** The makeNeptuneClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNeptuneClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(neptuneService);
    const bindOperationPages = aws.bindOperationPages(neptuneService);
    const describeDBClusterEndpointsOperationDefinition =
      describeDBClusterEndpointsOperation();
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
    const describeDBParameterGroupsOperationDefinition =
      describeDBParameterGroupsOperation();
    const describeDBParametersOperationDefinition =
      describeDBParametersOperation();
    const describeDBSubnetGroupsOperationDefinition =
      describeDBSubnetGroupsOperation();
    const describeEngineDefaultParametersOperationDefinition =
      describeEngineDefaultParametersOperation();
    const describeEventSubscriptionsOperationDefinition =
      describeEventSubscriptionsOperation();
    const describeEventsOperationDefinition = describeEventsOperation();
    const describeGlobalClustersOperationDefinition =
      describeGlobalClustersOperation();
    const describeOrderableDBInstanceOptionsOperationDefinition =
      describeOrderableDBInstanceOptionsOperation();
    const describePendingMaintenanceActionsOperationDefinition =
      describePendingMaintenanceActionsOperation();
    return {
      /** Associates an Identity and Access Management (IAM) role with an Neptune DB cluster. Success means AWS accepted the request. */
      addRoleToDBCluster: bindOperation(addRoleToDBClusterOperation()),
      /** Adds a source identifier to an existing event notification subscription. */
      addSourceIdentifierToSubscription: bindOperation(
        addSourceIdentifierToSubscriptionOperation(),
      ),
      /** Adds metadata tags to an Amazon Neptune resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon Neptune resources, or used in a Condition statement in an IAM policy for Amazon Neptune. Success means AWS accepted the request. */
      addTagsToResource: bindOperation(addTagsToResourceOperation()),
      /** Applies a pending maintenance action to a resource (for example, to a DB instance). */
      applyPendingMaintenanceAction: bindOperation(
        applyPendingMaintenanceActionOperation(),
      ),
      /** Copies the specified DB cluster parameter group. */
      copyDBClusterParameterGroup: bindOperation(
        copyDBClusterParameterGroupOperation(),
      ),
      /** Copies a snapshot of a DB cluster. */
      copyDBClusterSnapshot: bindOperation(copyDBClusterSnapshotOperation()),
      /** Copies the specified DB parameter group. */
      copyDBParameterGroup: bindOperation(copyDBParameterGroupOperation()),
      /** Creates a new Amazon Neptune DB cluster. */
      createDBCluster: bindOperation(createDBClusterOperation()),
      /** Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster. */
      createDBClusterEndpoint: bindOperation(
        createDBClusterEndpointOperation(),
      ),
      /** Creates a new DB cluster parameter group. */
      createDBClusterParameterGroup: bindOperation(
        createDBClusterParameterGroupOperation(),
      ),
      /** Creates a snapshot of a DB cluster. */
      createDBClusterSnapshot: bindOperation(
        createDBClusterSnapshotOperation(),
      ),
      /** Creates a new DB instance. */
      createDBInstance: bindOperation(createDBInstanceOperation()),
      /** Creates a new DB parameter group. */
      createDBParameterGroup: bindOperation(createDBParameterGroupOperation()),
      /** Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region. */
      createDBSubnetGroup: bindOperation(createDBSubnetGroupOperation()),
      /** Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
      createEventSubscription: bindOperation(
        createEventSubscriptionOperation(),
      ),
      /** Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem. */
      createGlobalCluster: bindOperation(createGlobalClusterOperation()),
      /** The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted. */
      deleteDBCluster: bindOperation(deleteDBClusterOperation()),
      /** Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster. */
      deleteDBClusterEndpoint: bindOperation(
        deleteDBClusterEndpointOperation(),
      ),
      /** Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters. Success means AWS accepted the request. */
      deleteDBClusterParameterGroup: bindOperation(
        deleteDBClusterParameterGroupOperation(),
      ),
      /** Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
      deleteDBClusterSnapshot: bindOperation(
        deleteDBClusterSnapshotOperation(),
      ),
      /** The DeleteDBInstance action deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. Manual DB snapshots of the DB instance to be deleted by DeleteDBInstance are not deleted. */
      deleteDBInstance: bindOperation(deleteDBInstanceOperation()),
      /** Deletes a specified DBParameterGroup. The DBParameterGroup to be deleted can't be associated with any DB instances. Success means AWS accepted the request. */
      deleteDBParameterGroup: bindOperation(deleteDBParameterGroupOperation()),
      /** Deletes a DB subnet group. Success means AWS accepted the request. */
      deleteDBSubnetGroup: bindOperation(deleteDBSubnetGroupOperation()),
      /** Deletes an event notification subscription. */
      deleteEventSubscription: bindOperation(
        deleteEventSubscriptionOperation(),
      ),
      /** Deletes a global database. The primary and all secondary clusters must already be detached or deleted first. */
      deleteGlobalCluster: bindOperation(deleteGlobalClusterOperation()),
      /** Returns information about endpoints for an Amazon Neptune DB cluster. This call returns one page. Use describeDBClusterEndpointsPages to read subsequent pages. */
      describeDBClusterEndpoints: bindOperation(
        describeDBClusterEndpointsOperationDefinition,
      ),
      /** Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list will contain only the description of the specified DB cluster parameter group. This call returns one page. Use describeDBClusterParameterGroupsPages to read subsequent pages. */
      describeDBClusterParameterGroups: bindOperation(
        describeDBClusterParameterGroupsOperationDefinition,
      ),
      /** Returns the detailed parameter list for a particular DB cluster parameter group. This call returns one page. Use describeDBClusterParametersPages to read subsequent pages. */
      describeDBClusterParameters: bindOperation(
        describeDBClusterParametersOperationDefinition,
      ),
      /** Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot. */
      describeDBClusterSnapshotAttributes: bindOperation(
        describeDBClusterSnapshotAttributesOperation(),
      ),
      /** Returns information about DB cluster snapshots. This API action supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
      describeDBClusterSnapshots: bindOperation(
        describeDBClusterSnapshotsOperationDefinition,
      ),
      /** Returns information about provisioned DB clusters, and supports pagination. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
      describeDBClusters: bindOperation(describeDBClustersOperationDefinition),
      /** Returns a list of the available DB engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
      describeDBEngineVersions: bindOperation(
        describeDBEngineVersionsOperationDefinition,
      ),
      /** Returns information about provisioned instances, and supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
      describeDBInstances: bindOperation(
        describeDBInstancesOperationDefinition,
      ),
      /** Returns a list of DBParameterGroup descriptions. If a DBParameterGroupName is specified, the list will contain only the description of the specified DB parameter group. This call returns one page. Use describeDBParameterGroupsPages to read subsequent pages. */
      describeDBParameterGroups: bindOperation(
        describeDBParameterGroupsOperationDefinition,
      ),
      /** Returns the detailed parameter list for a particular DB parameter group. This call returns one page. Use describeDBParametersPages to read subsequent pages. */
      describeDBParameters: bindOperation(
        describeDBParametersOperationDefinition,
      ),
      /** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
      describeDBSubnetGroups: bindOperation(
        describeDBSubnetGroupsOperationDefinition,
      ),
      /** Returns the default engine and system parameter information for the cluster database engine. */
      describeEngineDefaultClusterParameters: bindOperation(
        describeEngineDefaultClusterParametersOperation(),
      ),
      /** Returns the default engine and system parameter information for the specified database engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
      describeEngineDefaultParameters: bindOperation(
        describeEngineDefaultParametersOperationDefinition,
      ),
      /** Displays a list of categories for all event source types, or, if specified, for a specified source type. */
      describeEventCategories: bindOperation(
        describeEventCategoriesOperation(),
      ),
      /** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
      describeEventSubscriptions: bindOperation(
        describeEventSubscriptionsOperationDefinition,
      ),
      /** Returns events related to DB instances, DB security groups, DB snapshots, and DB parameter groups for the past 14 days. Events specific to a particular DB instance, DB security group, database snapshot, or DB parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned. This call returns one page. Use describeEventsPages to read subsequent pages. */
      describeEvents: bindOperation(describeEventsOperationDefinition),
      /** Returns information about Neptune global database clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
      describeGlobalClusters: bindOperation(
        describeGlobalClustersOperationDefinition,
      ),
      /** Returns a list of orderable DB instance options for the specified engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
      describeOrderableDBInstanceOptions: bindOperation(
        describeOrderableDBInstanceOptionsOperationDefinition,
      ),
      /** Returns a list of resources (for example, DB instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
      describePendingMaintenanceActions: bindOperation(
        describePendingMaintenanceActionsOperationDefinition,
      ),
      /** You can call DescribeValidDBInstanceModifications to learn what modifications you can make to your DB instance. You can use this information when you call ModifyDBInstance. */
      describeValidDBInstanceModifications: bindOperation(
        describeValidDBInstanceModificationsOperation(),
      ),
      /** Forces a failover for a DB cluster. */
      failoverDBCluster: bindOperation(failoverDBClusterOperation()),
      /** Initiates the failover process for a Neptune global database. */
      failoverGlobalCluster: bindOperation(failoverGlobalClusterOperation()),
      /** Lists all tags on an Amazon Neptune resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. */
      modifyDBCluster: bindOperation(modifyDBClusterOperation()),
      /** Modifies the properties of an endpoint in an Amazon Neptune DB cluster. */
      modifyDBClusterEndpoint: bindOperation(
        modifyDBClusterEndpointOperation(),
      ),
      /** Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
      modifyDBClusterParameterGroup: bindOperation(
        modifyDBClusterParameterGroupOperation(),
      ),
      /** Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot. */
      modifyDBClusterSnapshotAttribute: bindOperation(
        modifyDBClusterSnapshotAttributeOperation(),
      ),
      /** Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call DescribeValidDBInstanceModifications before you call ModifyDBInstance. */
      modifyDBInstance: bindOperation(modifyDBInstanceOperation()),
      /** Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
      modifyDBParameterGroup: bindOperation(modifyDBParameterGroupOperation()),
      /** Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region. */
      modifyDBSubnetGroup: bindOperation(modifyDBSubnetGroupOperation()),
      /** Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the AddSourceIdentifierToSubscription and RemoveSourceIdentifierFromSubscription calls. */
      modifyEventSubscription: bindOperation(
        modifyEventSubscriptionOperation(),
      ),
      /** Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request. */
      modifyGlobalCluster: bindOperation(modifyGlobalClusterOperation()),
      /** Not supported. */
      promoteReadReplicaDBCluster: bindOperation(
        promoteReadReplicaDBClusterOperation(),
      ),
      /** You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect. */
      rebootDBInstance: bindOperation(rebootDBInstanceOperation()),
      /** Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from the primary cluster. */
      removeFromGlobalCluster: bindOperation(
        removeFromGlobalClusterOperation(),
      ),
      /** Disassociates an Identity and Access Management (IAM) role from a DB cluster. Success means AWS accepted the request. */
      removeRoleFromDBCluster: bindOperation(
        removeRoleFromDBClusterOperation(),
      ),
      /** Removes a source identifier from an existing event notification subscription. */
      removeSourceIdentifierFromSubscription: bindOperation(
        removeSourceIdentifierFromSubscriptionOperation(),
      ),
      /** Removes metadata tags from an Amazon Neptune resource. Success means AWS accepted the request. */
      removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
      /** Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: ParameterName and ApplyMethod. To reset the entire DB cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
      resetDBClusterParameterGroup: bindOperation(
        resetDBClusterParameterGroupOperation(),
      ),
      /** Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: ParameterName and ApplyMethod. To reset the entire DB parameter group, specify the DBParameterGroup name and ResetAllParameters parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance restart or RebootDBInstance request. */
      resetDBParameterGroup: bindOperation(resetDBParameterGroupOperation()),
      /** Creates a new DB cluster from a DB snapshot or DB cluster snapshot. */
      restoreDBClusterFromSnapshot: bindOperation(
        restoreDBClusterFromSnapshotOperation(),
      ),
      /** Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group. */
      restoreDBClusterToPointInTime: bindOperation(
        restoreDBClusterToPointInTimeOperation(),
      ),
      /** Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API. */
      startDBCluster: bindOperation(startDBClusterOperation()),
      /** Stops an Amazon Neptune DB cluster. When you stop a DB cluster, Neptune retains the DB cluster's metadata, including its endpoints and DB parameter groups. */
      stopDBCluster: bindOperation(stopDBClusterOperation()),
      /** Switches over the specified secondary DB cluster to be the new primary DB cluster in the global database cluster. Switchover operations were previously called "managed planned failovers." */
      switchoverGlobalCluster: bindOperation(
        switchoverGlobalClusterOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBClusterEndpointsPages: bindOperationPages(
        describeDBClusterEndpointsOperationDefinition,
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
      describeDBParameterGroupsPages: bindOperationPages(
        describeDBParameterGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBParametersPages: bindOperationPages(
        describeDBParametersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDBSubnetGroupsPages: bindOperationPages(
        describeDBSubnetGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEngineDefaultParametersPages: bindOperationPages(
        describeEngineDefaultParametersOperationDefinition,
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
    };
  },
);
