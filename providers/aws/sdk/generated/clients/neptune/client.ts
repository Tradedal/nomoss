import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Void } from "effect/Schema";
import {
  AddRoleToDBClusterMessage,
  AddSourceIdentifierToSubscriptionMessage,
  AddSourceIdentifierToSubscriptionResult,
  AddTagsToResourceMessage,
  ApplyPendingMaintenanceActionMessage,
  ApplyPendingMaintenanceActionResult,
  AuthorizationNotFoundFault,
  CertificateNotFoundFault,
  CopyDBClusterParameterGroupMessage,
  CopyDBClusterParameterGroupResult,
  CopyDBClusterSnapshotMessage,
  CopyDBClusterSnapshotResult,
  CopyDBParameterGroupMessage,
  CopyDBParameterGroupResult,
  CreateDBClusterEndpointMessage,
  CreateDBClusterEndpointOutput,
  CreateDBClusterMessage,
  CreateDBClusterParameterGroupMessage,
  CreateDBClusterParameterGroupResult,
  CreateDBClusterResult,
  CreateDBClusterSnapshotMessage,
  CreateDBClusterSnapshotResult,
  CreateDBInstanceMessage,
  CreateDBInstanceResult,
  CreateDBParameterGroupMessage,
  CreateDBParameterGroupResult,
  CreateDBSubnetGroupMessage,
  CreateDBSubnetGroupResult,
  CreateEventSubscriptionMessage,
  CreateEventSubscriptionResult,
  CreateGlobalClusterMessage,
  CreateGlobalClusterResult,
  DBClusterAlreadyExistsFault,
  DBClusterEndpointAlreadyExistsFault,
  DBClusterEndpointMessage,
  DBClusterEndpointNotFoundFault,
  DBClusterEndpointQuotaExceededFault,
  DBClusterMessage,
  DBClusterNotFoundFault,
  DBClusterParameterGroupDetails,
  DBClusterParameterGroupNameMessage,
  DBClusterParameterGroupNotFoundFault,
  DBClusterParameterGroupsMessage,
  DBClusterQuotaExceededFault,
  DBClusterRoleAlreadyExistsFault,
  DBClusterRoleNotFoundFault,
  DBClusterRoleQuotaExceededFault,
  DBClusterSnapshotAlreadyExistsFault,
  DBClusterSnapshotMessage,
  DBClusterSnapshotNotFoundFault,
  DBEngineVersionMessage,
  DBInstanceAlreadyExistsFault,
  DBInstanceMessage,
  DBInstanceNotFoundFault,
  DBParameterGroupAlreadyExistsFault,
  DBParameterGroupDetails,
  DBParameterGroupNameMessage,
  DBParameterGroupNotFoundFault,
  DBParameterGroupQuotaExceededFault,
  DBParameterGroupsMessage,
  DBSecurityGroupNotFoundFault,
  DBSnapshotAlreadyExistsFault,
  DBSnapshotNotFoundFault,
  DBSubnetGroupAlreadyExistsFault,
  DBSubnetGroupDoesNotCoverEnoughAZs,
  DBSubnetGroupMessage,
  DBSubnetGroupNotFoundFault,
  DBSubnetGroupQuotaExceededFault,
  DBSubnetQuotaExceededFault,
  DBUpgradeDependencyFailureFault,
  DeleteDBClusterEndpointMessage,
  DeleteDBClusterEndpointOutput,
  DeleteDBClusterMessage,
  DeleteDBClusterParameterGroupMessage,
  DeleteDBClusterResult,
  DeleteDBClusterSnapshotMessage,
  DeleteDBClusterSnapshotResult,
  DeleteDBInstanceMessage,
  DeleteDBInstanceResult,
  DeleteDBParameterGroupMessage,
  DeleteDBSubnetGroupMessage,
  DeleteEventSubscriptionMessage,
  DeleteEventSubscriptionResult,
  DeleteGlobalClusterMessage,
  DeleteGlobalClusterResult,
  DescribeDBClusterEndpointsMessage,
  DescribeDBClusterParameterGroupsMessage,
  DescribeDBClusterParametersMessage,
  DescribeDBClusterSnapshotAttributesMessage,
  DescribeDBClusterSnapshotAttributesResult,
  DescribeDBClusterSnapshotsMessage,
  DescribeDBClustersMessage,
  DescribeDBEngineVersionsMessage,
  DescribeDBInstancesMessage,
  DescribeDBParameterGroupsMessage,
  DescribeDBParametersMessage,
  DescribeDBSubnetGroupsMessage,
  DescribeEngineDefaultClusterParametersMessage,
  DescribeEngineDefaultClusterParametersResult,
  DescribeEngineDefaultParametersMessage,
  DescribeEngineDefaultParametersResult,
  DescribeEventCategoriesMessage,
  DescribeEventSubscriptionsMessage,
  DescribeEventsMessage,
  DescribeGlobalClustersMessage,
  DescribeOrderableDBInstanceOptionsMessage,
  DescribePendingMaintenanceActionsMessage,
  DescribeServerlessV2PlatformVersionsMessage,
  DescribeValidDBInstanceModificationsMessage,
  DescribeValidDBInstanceModificationsResult,
  DomainNotFoundFault,
  EventCategoriesMessage,
  EventSubscriptionQuotaExceededFault,
  EventSubscriptionsMessage,
  EventsMessage,
  FailoverDBClusterMessage,
  FailoverDBClusterResult,
  FailoverGlobalClusterMessage,
  FailoverGlobalClusterResult,
  GlobalClusterAlreadyExistsFault,
  GlobalClusterNotFoundFault,
  GlobalClusterQuotaExceededFault,
  GlobalClustersMessage,
  InstanceQuotaExceededFault,
  InsufficientDBClusterCapacityFault,
  InsufficientDBInstanceCapacityFault,
  InsufficientStorageClusterCapacityFault,
  InvalidDBClusterEndpointStateFault,
  InvalidDBClusterSnapshotStateFault,
  InvalidDBClusterStateFault,
  InvalidDBInstanceStateFault,
  InvalidDBParameterGroupStateFault,
  InvalidDBSecurityGroupStateFault,
  InvalidDBSnapshotStateFault,
  InvalidDBSubnetGroupStateFault,
  InvalidDBSubnetStateFault,
  InvalidEventSubscriptionStateFault,
  InvalidGlobalClusterStateFault,
  InvalidRestoreFault,
  InvalidSubnet,
  InvalidVPCNetworkStateFault,
  KMSKeyNotAccessibleFault,
  ListTagsForResourceMessage,
  ModifyDBClusterEndpointMessage,
  ModifyDBClusterEndpointOutput,
  ModifyDBClusterMessage,
  ModifyDBClusterParameterGroupMessage,
  ModifyDBClusterResult,
  ModifyDBClusterSnapshotAttributeMessage,
  ModifyDBClusterSnapshotAttributeResult,
  ModifyDBInstanceMessage,
  ModifyDBInstanceResult,
  ModifyDBParameterGroupMessage,
  ModifyDBSubnetGroupMessage,
  ModifyDBSubnetGroupResult,
  ModifyEventSubscriptionMessage,
  ModifyEventSubscriptionResult,
  ModifyGlobalClusterMessage,
  ModifyGlobalClusterResult,
  NetworkTypeNotSupportedFault,
  OptionGroupNotFoundFault,
  OrderableDBInstanceOptionsMessage,
  PendingMaintenanceActionsMessage,
  PromoteReadReplicaDBClusterMessage,
  PromoteReadReplicaDBClusterResult,
  ProvisionedIopsNotAvailableInAZFault,
  RebootDBInstanceMessage,
  RebootDBInstanceResult,
  RemoveFromGlobalClusterMessage,
  RemoveFromGlobalClusterResult,
  RemoveRoleFromDBClusterMessage,
  RemoveSourceIdentifierFromSubscriptionMessage,
  RemoveSourceIdentifierFromSubscriptionResult,
  RemoveTagsFromResourceMessage,
  ResetDBClusterParameterGroupMessage,
  ResetDBParameterGroupMessage,
  ResourceNotFoundFault,
  RestoreDBClusterFromSnapshotMessage,
  RestoreDBClusterFromSnapshotResult,
  RestoreDBClusterToPointInTimeMessage,
  RestoreDBClusterToPointInTimeResult,
  ServerlessV2PlatformVersionsMessage,
  SharedSnapshotQuotaExceededFault,
  SNSInvalidTopicFault,
  SNSNoAuthorizationFault,
  SNSTopicArnNotFoundFault,
  SnapshotQuotaExceededFault,
  SourceNotFoundFault,
  StartDBClusterMessage,
  StartDBClusterResult,
  StopDBClusterMessage,
  StopDBClusterResult,
  StorageQuotaExceededFault,
  StorageTypeNotSupportedFault,
  SubnetAlreadyInUse,
  SubscriptionAlreadyExistFault,
  SubscriptionCategoryNotFoundFault,
  SubscriptionNotFoundFault,
  SwitchoverGlobalClusterMessage,
  SwitchoverGlobalClusterResult,
  TagListMessage,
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
  schema: DBClusterNotFoundFault,
};

const neptuneErrorDBClusterRoleAlreadyExistsFault = {
  name: "DBClusterRoleAlreadyExistsFault",
  code: "DBClusterRoleAlreadyExists",
  retryable: null,
  schema: DBClusterRoleAlreadyExistsFault,
};

const neptuneErrorDBClusterRoleQuotaExceededFault = {
  name: "DBClusterRoleQuotaExceededFault",
  code: "DBClusterRoleQuotaExceeded",
  retryable: null,
  schema: DBClusterRoleQuotaExceededFault,
};

const neptuneErrorInvalidDBClusterStateFault = {
  name: "InvalidDBClusterStateFault",
  code: "InvalidDBClusterStateFault",
  retryable: null,
  schema: InvalidDBClusterStateFault,
};

const neptuneErrorSourceNotFoundFault = {
  name: "SourceNotFoundFault",
  code: "SourceNotFound",
  retryable: null,
  schema: SourceNotFoundFault,
};

const neptuneErrorSubscriptionNotFoundFault = {
  name: "SubscriptionNotFoundFault",
  code: "SubscriptionNotFound",
  retryable: null,
  schema: SubscriptionNotFoundFault,
};

const neptuneErrorDBInstanceNotFoundFault = {
  name: "DBInstanceNotFoundFault",
  code: "DBInstanceNotFound",
  retryable: null,
  schema: DBInstanceNotFoundFault,
};

const neptuneErrorDBSnapshotNotFoundFault = {
  name: "DBSnapshotNotFoundFault",
  code: "DBSnapshotNotFound",
  retryable: null,
  schema: DBSnapshotNotFoundFault,
};

const neptuneErrorResourceNotFoundFault = {
  name: "ResourceNotFoundFault",
  code: "ResourceNotFoundFault",
  retryable: null,
  schema: ResourceNotFoundFault,
};

const neptuneErrorDBParameterGroupAlreadyExistsFault = {
  name: "DBParameterGroupAlreadyExistsFault",
  code: "DBParameterGroupAlreadyExists",
  retryable: null,
  schema: DBParameterGroupAlreadyExistsFault,
};

const neptuneErrorDBParameterGroupNotFoundFault = {
  name: "DBParameterGroupNotFoundFault",
  code: "DBParameterGroupNotFound",
  retryable: null,
  schema: DBParameterGroupNotFoundFault,
};

const neptuneErrorDBParameterGroupQuotaExceededFault = {
  name: "DBParameterGroupQuotaExceededFault",
  code: "DBParameterGroupQuotaExceeded",
  retryable: null,
  schema: DBParameterGroupQuotaExceededFault,
};

const neptuneErrorDBClusterSnapshotAlreadyExistsFault = {
  name: "DBClusterSnapshotAlreadyExistsFault",
  code: "DBClusterSnapshotAlreadyExistsFault",
  retryable: null,
  schema: DBClusterSnapshotAlreadyExistsFault,
};

const neptuneErrorDBClusterSnapshotNotFoundFault = {
  name: "DBClusterSnapshotNotFoundFault",
  code: "DBClusterSnapshotNotFoundFault",
  retryable: null,
  schema: DBClusterSnapshotNotFoundFault,
};

const neptuneErrorInvalidDBClusterSnapshotStateFault = {
  name: "InvalidDBClusterSnapshotStateFault",
  code: "InvalidDBClusterSnapshotStateFault",
  retryable: null,
  schema: InvalidDBClusterSnapshotStateFault,
};

const neptuneErrorKMSKeyNotAccessibleFault = {
  name: "KMSKeyNotAccessibleFault",
  code: "KMSKeyNotAccessibleFault",
  retryable: null,
  schema: KMSKeyNotAccessibleFault,
};

const neptuneErrorSnapshotQuotaExceededFault = {
  name: "SnapshotQuotaExceededFault",
  code: "SnapshotQuotaExceeded",
  retryable: null,
  schema: SnapshotQuotaExceededFault,
};

const neptuneErrorDBClusterAlreadyExistsFault = {
  name: "DBClusterAlreadyExistsFault",
  code: "DBClusterAlreadyExistsFault",
  retryable: null,
  schema: DBClusterAlreadyExistsFault,
};

const neptuneErrorDBClusterParameterGroupNotFoundFault = {
  name: "DBClusterParameterGroupNotFoundFault",
  code: "DBClusterParameterGroupNotFound",
  retryable: null,
  schema: DBClusterParameterGroupNotFoundFault,
};

const neptuneErrorDBClusterQuotaExceededFault = {
  name: "DBClusterQuotaExceededFault",
  code: "DBClusterQuotaExceededFault",
  retryable: null,
  schema: DBClusterQuotaExceededFault,
};

const neptuneErrorDBSubnetGroupDoesNotCoverEnoughAZs = {
  name: "DBSubnetGroupDoesNotCoverEnoughAZs",
  code: "DBSubnetGroupDoesNotCoverEnoughAZs",
  retryable: null,
  schema: DBSubnetGroupDoesNotCoverEnoughAZs,
};

const neptuneErrorDBSubnetGroupNotFoundFault = {
  name: "DBSubnetGroupNotFoundFault",
  code: "DBSubnetGroupNotFoundFault",
  retryable: null,
  schema: DBSubnetGroupNotFoundFault,
};

const neptuneErrorGlobalClusterNotFoundFault = {
  name: "GlobalClusterNotFoundFault",
  code: "GlobalClusterNotFoundFault",
  retryable: null,
  schema: GlobalClusterNotFoundFault,
};

const neptuneErrorInsufficientStorageClusterCapacityFault = {
  name: "InsufficientStorageClusterCapacityFault",
  code: "InsufficientStorageClusterCapacity",
  retryable: null,
  schema: InsufficientStorageClusterCapacityFault,
};

const neptuneErrorInvalidDBInstanceStateFault = {
  name: "InvalidDBInstanceStateFault",
  code: "InvalidDBInstanceState",
  retryable: null,
  schema: InvalidDBInstanceStateFault,
};

const neptuneErrorInvalidDBSubnetGroupStateFault = {
  name: "InvalidDBSubnetGroupStateFault",
  code: "InvalidDBSubnetGroupStateFault",
  retryable: null,
  schema: InvalidDBSubnetGroupStateFault,
};

const neptuneErrorInvalidGlobalClusterStateFault = {
  name: "InvalidGlobalClusterStateFault",
  code: "InvalidGlobalClusterStateFault",
  retryable: null,
  schema: InvalidGlobalClusterStateFault,
};

const neptuneErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: InvalidSubnet,
};

const neptuneErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: InvalidVPCNetworkStateFault,
};

const neptuneErrorNetworkTypeNotSupportedFault = {
  name: "NetworkTypeNotSupportedFault",
  code: "NetworkTypeNotSupported",
  retryable: null,
  schema: NetworkTypeNotSupportedFault,
};

const neptuneErrorStorageQuotaExceededFault = {
  name: "StorageQuotaExceededFault",
  code: "StorageQuotaExceeded",
  retryable: null,
  schema: StorageQuotaExceededFault,
};

const neptuneErrorDBClusterEndpointAlreadyExistsFault = {
  name: "DBClusterEndpointAlreadyExistsFault",
  code: "DBClusterEndpointAlreadyExistsFault",
  retryable: null,
  schema: DBClusterEndpointAlreadyExistsFault,
};

const neptuneErrorDBClusterEndpointQuotaExceededFault = {
  name: "DBClusterEndpointQuotaExceededFault",
  code: "DBClusterEndpointQuotaExceededFault",
  retryable: null,
  schema: DBClusterEndpointQuotaExceededFault,
};

const neptuneErrorAuthorizationNotFoundFault = {
  name: "AuthorizationNotFoundFault",
  code: "AuthorizationNotFound",
  retryable: null,
  schema: AuthorizationNotFoundFault,
};

const neptuneErrorDBInstanceAlreadyExistsFault = {
  name: "DBInstanceAlreadyExistsFault",
  code: "DBInstanceAlreadyExists",
  retryable: null,
  schema: DBInstanceAlreadyExistsFault,
};

const neptuneErrorDBSecurityGroupNotFoundFault = {
  name: "DBSecurityGroupNotFoundFault",
  code: "DBSecurityGroupNotFound",
  retryable: null,
  schema: DBSecurityGroupNotFoundFault,
};

const neptuneErrorDomainNotFoundFault = {
  name: "DomainNotFoundFault",
  code: "DomainNotFoundFault",
  retryable: null,
  schema: DomainNotFoundFault,
};

const neptuneErrorInstanceQuotaExceededFault = {
  name: "InstanceQuotaExceededFault",
  code: "InstanceQuotaExceeded",
  retryable: null,
  schema: InstanceQuotaExceededFault,
};

const neptuneErrorInsufficientDBInstanceCapacityFault = {
  name: "InsufficientDBInstanceCapacityFault",
  code: "InsufficientDBInstanceCapacity",
  retryable: null,
  schema: InsufficientDBInstanceCapacityFault,
};

const neptuneErrorOptionGroupNotFoundFault = {
  name: "OptionGroupNotFoundFault",
  code: "OptionGroupNotFoundFault",
  retryable: null,
  schema: OptionGroupNotFoundFault,
};

const neptuneErrorProvisionedIopsNotAvailableInAZFault = {
  name: "ProvisionedIopsNotAvailableInAZFault",
  code: "ProvisionedIopsNotAvailableInAZFault",
  retryable: null,
  schema: ProvisionedIopsNotAvailableInAZFault,
};

const neptuneErrorStorageTypeNotSupportedFault = {
  name: "StorageTypeNotSupportedFault",
  code: "StorageTypeNotSupported",
  retryable: null,
  schema: StorageTypeNotSupportedFault,
};

const neptuneErrorDBSubnetGroupAlreadyExistsFault = {
  name: "DBSubnetGroupAlreadyExistsFault",
  code: "DBSubnetGroupAlreadyExists",
  retryable: null,
  schema: DBSubnetGroupAlreadyExistsFault,
};

const neptuneErrorDBSubnetGroupQuotaExceededFault = {
  name: "DBSubnetGroupQuotaExceededFault",
  code: "DBSubnetGroupQuotaExceeded",
  retryable: null,
  schema: DBSubnetGroupQuotaExceededFault,
};

const neptuneErrorDBSubnetQuotaExceededFault = {
  name: "DBSubnetQuotaExceededFault",
  code: "DBSubnetQuotaExceededFault",
  retryable: null,
  schema: DBSubnetQuotaExceededFault,
};

const neptuneErrorEventSubscriptionQuotaExceededFault = {
  name: "EventSubscriptionQuotaExceededFault",
  code: "EventSubscriptionQuotaExceeded",
  retryable: null,
  schema: EventSubscriptionQuotaExceededFault,
};

const neptuneErrorSNSInvalidTopicFault = {
  name: "SNSInvalidTopicFault",
  code: "SNSInvalidTopic",
  retryable: null,
  schema: SNSInvalidTopicFault,
};

const neptuneErrorSNSNoAuthorizationFault = {
  name: "SNSNoAuthorizationFault",
  code: "SNSNoAuthorization",
  retryable: null,
  schema: SNSNoAuthorizationFault,
};

const neptuneErrorSNSTopicArnNotFoundFault = {
  name: "SNSTopicArnNotFoundFault",
  code: "SNSTopicArnNotFound",
  retryable: null,
  schema: SNSTopicArnNotFoundFault,
};

const neptuneErrorSubscriptionAlreadyExistFault = {
  name: "SubscriptionAlreadyExistFault",
  code: "SubscriptionAlreadyExist",
  retryable: null,
  schema: SubscriptionAlreadyExistFault,
};

const neptuneErrorSubscriptionCategoryNotFoundFault = {
  name: "SubscriptionCategoryNotFoundFault",
  code: "SubscriptionCategoryNotFound",
  retryable: null,
  schema: SubscriptionCategoryNotFoundFault,
};

const neptuneErrorGlobalClusterAlreadyExistsFault = {
  name: "GlobalClusterAlreadyExistsFault",
  code: "GlobalClusterAlreadyExistsFault",
  retryable: null,
  schema: GlobalClusterAlreadyExistsFault,
};

const neptuneErrorGlobalClusterQuotaExceededFault = {
  name: "GlobalClusterQuotaExceededFault",
  code: "GlobalClusterQuotaExceededFault",
  retryable: null,
  schema: GlobalClusterQuotaExceededFault,
};

const neptuneErrorDBClusterEndpointNotFoundFault = {
  name: "DBClusterEndpointNotFoundFault",
  code: "DBClusterEndpointNotFoundFault",
  retryable: null,
  schema: DBClusterEndpointNotFoundFault,
};

const neptuneErrorInvalidDBClusterEndpointStateFault = {
  name: "InvalidDBClusterEndpointStateFault",
  code: "InvalidDBClusterEndpointStateFault",
  retryable: null,
  schema: InvalidDBClusterEndpointStateFault,
};

const neptuneErrorInvalidDBParameterGroupStateFault = {
  name: "InvalidDBParameterGroupStateFault",
  code: "InvalidDBParameterGroupState",
  retryable: null,
  schema: InvalidDBParameterGroupStateFault,
};

const neptuneErrorDBSnapshotAlreadyExistsFault = {
  name: "DBSnapshotAlreadyExistsFault",
  code: "DBSnapshotAlreadyExists",
  retryable: null,
  schema: DBSnapshotAlreadyExistsFault,
};

const neptuneErrorInvalidDBSubnetStateFault = {
  name: "InvalidDBSubnetStateFault",
  code: "InvalidDBSubnetStateFault",
  retryable: null,
  schema: InvalidDBSubnetStateFault,
};

const neptuneErrorInvalidEventSubscriptionStateFault = {
  name: "InvalidEventSubscriptionStateFault",
  code: "InvalidEventSubscriptionState",
  retryable: null,
  schema: InvalidEventSubscriptionStateFault,
};

const neptuneErrorInvalidDBSecurityGroupStateFault = {
  name: "InvalidDBSecurityGroupStateFault",
  code: "InvalidDBSecurityGroupState",
  retryable: null,
  schema: InvalidDBSecurityGroupStateFault,
};

const neptuneErrorSharedSnapshotQuotaExceededFault = {
  name: "SharedSnapshotQuotaExceededFault",
  code: "SharedSnapshotQuotaExceeded",
  retryable: null,
  schema: SharedSnapshotQuotaExceededFault,
};

const neptuneErrorCertificateNotFoundFault = {
  name: "CertificateNotFoundFault",
  code: "CertificateNotFound",
  retryable: null,
  schema: CertificateNotFoundFault,
};

const neptuneErrorDBUpgradeDependencyFailureFault = {
  name: "DBUpgradeDependencyFailureFault",
  code: "DBUpgradeDependencyFailure",
  retryable: null,
  schema: DBUpgradeDependencyFailureFault,
};

const neptuneErrorSubnetAlreadyInUse = {
  name: "SubnetAlreadyInUse",
  code: "SubnetAlreadyInUse",
  retryable: null,
  schema: SubnetAlreadyInUse,
};

const neptuneErrorDBClusterRoleNotFoundFault = {
  name: "DBClusterRoleNotFoundFault",
  code: "DBClusterRoleNotFound",
  retryable: null,
  schema: DBClusterRoleNotFoundFault,
};

const neptuneErrorInsufficientDBClusterCapacityFault = {
  name: "InsufficientDBClusterCapacityFault",
  code: "InsufficientDBClusterCapacityFault",
  retryable: null,
  schema: InsufficientDBClusterCapacityFault,
};

const neptuneErrorInvalidDBSnapshotStateFault = {
  name: "InvalidDBSnapshotStateFault",
  code: "InvalidDBSnapshotState",
  retryable: null,
  schema: InvalidDBSnapshotStateFault,
};

const neptuneErrorInvalidRestoreFault = {
  name: "InvalidRestoreFault",
  code: "InvalidRestoreFault",
  retryable: null,
  schema: InvalidRestoreFault,
};

const addRoleToDBClusterOperation = () =>
  queryOperation({
    name: "AddRoleToDBCluster",
    input: AddRoleToDBClusterMessage,
    output: Void,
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
    input: AddSourceIdentifierToSubscriptionMessage,
    output: AddSourceIdentifierToSubscriptionResult,
    errors: [
      neptuneErrorSourceNotFoundFault,
      neptuneErrorSubscriptionNotFoundFault,
    ],
  } as const);

const addTagsToResourceOperation = () =>
  queryOperation({
    name: "AddTagsToResource",
    input: AddTagsToResourceMessage,
    output: Void,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const applyPendingMaintenanceActionOperation = () =>
  queryOperation({
    name: "ApplyPendingMaintenanceAction",
    input: ApplyPendingMaintenanceActionMessage,
    output: ApplyPendingMaintenanceActionResult,
    errors: [neptuneErrorResourceNotFoundFault],
  } as const);

const copyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CopyDBClusterParameterGroup",
    input: CopyDBClusterParameterGroupMessage,
    output: CopyDBClusterParameterGroupResult,
    errors: [
      neptuneErrorDBParameterGroupAlreadyExistsFault,
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const copyDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CopyDBClusterSnapshot",
    input: CopyDBClusterSnapshotMessage,
    output: CopyDBClusterSnapshotResult,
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
    input: CopyDBParameterGroupMessage,
    output: CopyDBParameterGroupResult,
    errors: [
      neptuneErrorDBParameterGroupAlreadyExistsFault,
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBClusterOperation = () =>
  queryOperation({
    name: "CreateDBCluster",
    input: CreateDBClusterMessage,
    output: CreateDBClusterResult,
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
    input: CreateDBClusterEndpointMessage,
    output: CreateDBClusterEndpointOutput,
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
    input: CreateDBClusterParameterGroupMessage,
    output: CreateDBClusterParameterGroupResult,
    errors: [
      neptuneErrorDBParameterGroupAlreadyExistsFault,
      neptuneErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CreateDBClusterSnapshot",
    input: CreateDBClusterSnapshotMessage,
    output: CreateDBClusterSnapshotResult,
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
    input: CreateDBInstanceMessage,
    output: CreateDBInstanceResult,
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
    input: CreateDBParameterGroupMessage,
    output: CreateDBParameterGroupResult,
    errors: [
      neptuneErrorDBParameterGroupAlreadyExistsFault,
      neptuneErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBSubnetGroupOperation = () =>
  queryOperation({
    name: "CreateDBSubnetGroup",
    input: CreateDBSubnetGroupMessage,
    output: CreateDBSubnetGroupResult,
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
    input: CreateEventSubscriptionMessage,
    output: CreateEventSubscriptionResult,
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
    input: CreateGlobalClusterMessage,
    output: CreateGlobalClusterResult,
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
    input: DeleteDBClusterMessage,
    output: DeleteDBClusterResult,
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
    input: DeleteDBClusterEndpointMessage,
    output: DeleteDBClusterEndpointOutput,
    errors: [
      neptuneErrorDBClusterEndpointNotFoundFault,
      neptuneErrorInvalidDBClusterEndpointStateFault,
      neptuneErrorInvalidDBClusterStateFault,
    ],
  } as const);

const deleteDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteDBClusterParameterGroup",
    input: DeleteDBClusterParameterGroupMessage,
    output: Void,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "DeleteDBClusterSnapshot",
    input: DeleteDBClusterSnapshotMessage,
    output: DeleteDBClusterSnapshotResult,
    errors: [
      neptuneErrorDBClusterSnapshotNotFoundFault,
      neptuneErrorInvalidDBClusterSnapshotStateFault,
    ],
  } as const);

const deleteDBInstanceOperation = () =>
  queryOperation({
    name: "DeleteDBInstance",
    input: DeleteDBInstanceMessage,
    output: DeleteDBInstanceResult,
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
    input: DeleteDBParameterGroupMessage,
    output: Void,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBSubnetGroupOperation = () =>
  queryOperation({
    name: "DeleteDBSubnetGroup",
    input: DeleteDBSubnetGroupMessage,
    output: Void,
    errors: [
      neptuneErrorDBSubnetGroupNotFoundFault,
      neptuneErrorInvalidDBSubnetGroupStateFault,
      neptuneErrorInvalidDBSubnetStateFault,
    ],
  } as const);

const deleteEventSubscriptionOperation = () =>
  queryOperation({
    name: "DeleteEventSubscription",
    input: DeleteEventSubscriptionMessage,
    output: DeleteEventSubscriptionResult,
    errors: [
      neptuneErrorInvalidEventSubscriptionStateFault,
      neptuneErrorSubscriptionNotFoundFault,
    ],
  } as const);

const deleteGlobalClusterOperation = () =>
  queryOperation({
    name: "DeleteGlobalCluster",
    input: DeleteGlobalClusterMessage,
    output: DeleteGlobalClusterResult,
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
    input: DescribeDBClusterEndpointsMessage,
    output: DBClusterEndpointMessage,
    errors: [neptuneErrorDBClusterNotFoundFault],
  } as const);

const describeDBClusterParameterGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterParameterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterParameterGroupsMessage,
    output: DBClusterParameterGroupsMessage,
    errors: [neptuneErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeDBClusterParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterParametersMessage,
    output: DBClusterParameterGroupDetails,
    errors: [neptuneErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBClusterSnapshotAttributesOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshotAttributes",
    input: DescribeDBClusterSnapshotAttributesMessage,
    output: DescribeDBClusterSnapshotAttributesResult,
    errors: [neptuneErrorDBClusterSnapshotNotFoundFault],
  } as const);

const describeDBClusterSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshots",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterSnapshotsMessage,
    output: DBClusterSnapshotMessage,
    errors: [neptuneErrorDBClusterSnapshotNotFoundFault],
  } as const);

const describeDBClustersOperation = () =>
  queryOperation({
    name: "DescribeDBClusters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClustersMessage,
    output: DBClusterMessage,
    errors: [neptuneErrorDBClusterNotFoundFault],
  } as const);

const describeDBEngineVersionsOperation = () =>
  queryOperation({
    name: "DescribeDBEngineVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBEngineVersionsMessage,
    output: DBEngineVersionMessage,
    errors: [],
  } as const);

const describeDBInstancesOperation = () =>
  queryOperation({
    name: "DescribeDBInstances",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBInstancesMessage,
    output: DBInstanceMessage,
    errors: [neptuneErrorDBInstanceNotFoundFault],
  } as const);

const describeDBParameterGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBParameterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBParameterGroupsMessage,
    output: DBParameterGroupsMessage,
    errors: [neptuneErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBParametersOperation = () =>
  queryOperation({
    name: "DescribeDBParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBParametersMessage,
    output: DBParameterGroupDetails,
    errors: [neptuneErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBSubnetGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBSubnetGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBSubnetGroupsMessage,
    output: DBSubnetGroupMessage,
    errors: [neptuneErrorDBSubnetGroupNotFoundFault],
  } as const);

const describeEngineDefaultClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeEngineDefaultClusterParameters",
    input: DescribeEngineDefaultClusterParametersMessage,
    output: DescribeEngineDefaultClusterParametersResult,
    errors: [],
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
    errors: [],
  } as const);

const describeEventCategoriesOperation = () =>
  queryOperation({
    name: "DescribeEventCategories",
    input: DescribeEventCategoriesMessage,
    output: EventCategoriesMessage,
    errors: [],
  } as const);

const describeEventSubscriptionsOperation = () =>
  queryOperation({
    name: "DescribeEventSubscriptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeEventSubscriptionsMessage,
    output: EventSubscriptionsMessage,
    errors: [neptuneErrorSubscriptionNotFoundFault],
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
    errors: [],
  } as const);

const describeGlobalClustersOperation = () =>
  queryOperation({
    name: "DescribeGlobalClusters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeGlobalClustersMessage,
    output: GlobalClustersMessage,
    errors: [neptuneErrorGlobalClusterNotFoundFault],
  } as const);

const describeOrderableDBInstanceOptionsOperation = () =>
  queryOperation({
    name: "DescribeOrderableDBInstanceOptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeOrderableDBInstanceOptionsMessage,
    output: OrderableDBInstanceOptionsMessage,
    errors: [],
  } as const);

const describePendingMaintenanceActionsOperation = () =>
  queryOperation({
    name: "DescribePendingMaintenanceActions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribePendingMaintenanceActionsMessage,
    output: PendingMaintenanceActionsMessage,
    errors: [neptuneErrorResourceNotFoundFault],
  } as const);

const describeServerlessV2PlatformVersionsOperation = () =>
  queryOperation({
    name: "DescribeServerlessV2PlatformVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeServerlessV2PlatformVersionsMessage,
    output: ServerlessV2PlatformVersionsMessage,
    errors: [],
  } as const);

const describeValidDBInstanceModificationsOperation = () =>
  queryOperation({
    name: "DescribeValidDBInstanceModifications",
    input: DescribeValidDBInstanceModificationsMessage,
    output: DescribeValidDBInstanceModificationsResult,
    errors: [
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const failoverDBClusterOperation = () =>
  queryOperation({
    name: "FailoverDBCluster",
    input: FailoverDBClusterMessage,
    output: FailoverDBClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const failoverGlobalClusterOperation = () =>
  queryOperation({
    name: "FailoverGlobalCluster",
    input: FailoverGlobalClusterMessage,
    output: FailoverGlobalClusterResult,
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
    input: ListTagsForResourceMessage,
    output: TagListMessage,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const modifyDBClusterOperation = () =>
  queryOperation({
    name: "ModifyDBCluster",
    input: ModifyDBClusterMessage,
    output: ModifyDBClusterResult,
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
    input: ModifyDBClusterEndpointMessage,
    output: ModifyDBClusterEndpointOutput,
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
    input: ModifyDBClusterParameterGroupMessage,
    output: DBClusterParameterGroupNameMessage,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBClusterSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifyDBClusterSnapshotAttribute",
    input: ModifyDBClusterSnapshotAttributeMessage,
    output: ModifyDBClusterSnapshotAttributeResult,
    errors: [
      neptuneErrorDBClusterSnapshotNotFoundFault,
      neptuneErrorInvalidDBClusterSnapshotStateFault,
      neptuneErrorSharedSnapshotQuotaExceededFault,
    ],
  } as const);

const modifyDBInstanceOperation = () =>
  queryOperation({
    name: "ModifyDBInstance",
    input: ModifyDBInstanceMessage,
    output: ModifyDBInstanceResult,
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
    input: ModifyDBParameterGroupMessage,
    output: DBParameterGroupNameMessage,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBSubnetGroupOperation = () =>
  queryOperation({
    name: "ModifyDBSubnetGroup",
    input: ModifyDBSubnetGroupMessage,
    output: ModifyDBSubnetGroupResult,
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
    input: ModifyEventSubscriptionMessage,
    output: ModifyEventSubscriptionResult,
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
    input: ModifyGlobalClusterMessage,
    output: ModifyGlobalClusterResult,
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
    input: PromoteReadReplicaDBClusterMessage,
    output: PromoteReadReplicaDBClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
    ],
  } as const);

const rebootDBInstanceOperation = () =>
  queryOperation({
    name: "RebootDBInstance",
    input: RebootDBInstanceMessage,
    output: RebootDBInstanceResult,
    errors: [
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const removeFromGlobalClusterOperation = () =>
  queryOperation({
    name: "RemoveFromGlobalCluster",
    input: RemoveFromGlobalClusterMessage,
    output: RemoveFromGlobalClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorGlobalClusterNotFoundFault,
      neptuneErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const removeRoleFromDBClusterOperation = () =>
  queryOperation({
    name: "RemoveRoleFromDBCluster",
    input: RemoveRoleFromDBClusterMessage,
    output: Void,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBClusterRoleNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
    ],
  } as const);

const removeSourceIdentifierFromSubscriptionOperation = () =>
  queryOperation({
    name: "RemoveSourceIdentifierFromSubscription",
    input: RemoveSourceIdentifierFromSubscriptionMessage,
    output: RemoveSourceIdentifierFromSubscriptionResult,
    errors: [
      neptuneErrorSourceNotFoundFault,
      neptuneErrorSubscriptionNotFoundFault,
    ],
  } as const);

const removeTagsFromResourceOperation = () =>
  queryOperation({
    name: "RemoveTagsFromResource",
    input: RemoveTagsFromResourceMessage,
    output: Void,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorDBInstanceNotFoundFault,
      neptuneErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const resetDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ResetDBClusterParameterGroup",
    input: ResetDBClusterParameterGroupMessage,
    output: DBClusterParameterGroupNameMessage,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const resetDBParameterGroupOperation = () =>
  queryOperation({
    name: "ResetDBParameterGroup",
    input: ResetDBParameterGroupMessage,
    output: DBParameterGroupNameMessage,
    errors: [
      neptuneErrorDBParameterGroupNotFoundFault,
      neptuneErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const restoreDBClusterFromSnapshotOperation = () =>
  queryOperation({
    name: "RestoreDBClusterFromSnapshot",
    input: RestoreDBClusterFromSnapshotMessage,
    output: RestoreDBClusterFromSnapshotResult,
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
    input: RestoreDBClusterToPointInTimeMessage,
    output: RestoreDBClusterToPointInTimeResult,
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
    input: StartDBClusterMessage,
    output: StartDBClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const stopDBClusterOperation = () =>
  queryOperation({
    name: "StopDBCluster",
    input: StopDBClusterMessage,
    output: StopDBClusterResult,
    errors: [
      neptuneErrorDBClusterNotFoundFault,
      neptuneErrorInvalidDBClusterStateFault,
      neptuneErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const switchoverGlobalClusterOperation = () =>
  queryOperation({
    name: "SwitchoverGlobalCluster",
    input: SwitchoverGlobalClusterMessage,
    output: SwitchoverGlobalClusterResult,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(addRoleToDBClusterOperation()),
  );

/** Adds a source identifier to an existing event notification subscription. */
export const makeAddSourceIdentifierToSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      addSourceIdentifierToSubscriptionOperation(),
    ),
  );

/** Adds metadata tags to an Amazon Neptune resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon Neptune resources, or used in a Condition statement in an IAM policy for Amazon Neptune. Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(addTagsToResourceOperation()),
  );

/** Applies a pending maintenance action to a resource (for example, to a DB instance). */
export const makeApplyPendingMaintenanceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(applyPendingMaintenanceActionOperation()),
  );

/** Copies the specified DB cluster parameter group. */
export const makeCopyDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(copyDBClusterParameterGroupOperation()),
  );

/** Copies a snapshot of a DB cluster. */
export const makeCopyDBClusterSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(copyDBClusterSnapshotOperation()),
  );

/** Copies the specified DB parameter group. */
export const makeCopyDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(copyDBParameterGroupOperation()),
  );

/** Creates a new Amazon Neptune DB cluster. */
export const makeCreateDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBClusterOperation()),
  );

/** Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster. */
export const makeCreateDBClusterEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBClusterEndpointOperation()),
  );

/** Creates a new DB cluster parameter group. */
export const makeCreateDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBClusterParameterGroupOperation()),
  );

/** Creates a snapshot of a DB cluster. */
export const makeCreateDBClusterSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBClusterSnapshotOperation()),
  );

/** Creates a new DB instance. */
export const makeCreateDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBInstanceOperation()),
  );

/** Creates a new DB parameter group. */
export const makeCreateDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBParameterGroupOperation()),
  );

/** Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region. */
export const makeCreateDBSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createDBSubnetGroupOperation()),
  );

/** Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
export const makeCreateEventSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createEventSubscriptionOperation()),
  );

/** Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem. */
export const makeCreateGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(createGlobalClusterOperation()),
  );

/** The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted. */
export const makeDeleteDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBClusterOperation()),
  );

/** Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster. */
export const makeDeleteDBClusterEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBClusterEndpointOperation()),
  );

/** Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters. Success means AWS accepted the request. */
export const makeDeleteDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBClusterParameterGroupOperation()),
  );

/** Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
export const makeDeleteDBClusterSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBClusterSnapshotOperation()),
  );

/** The DeleteDBInstance action deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. Manual DB snapshots of the DB instance to be deleted by DeleteDBInstance are not deleted. */
export const makeDeleteDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBInstanceOperation()),
  );

/** Deletes a specified DBParameterGroup. The DBParameterGroup to be deleted can't be associated with any DB instances. Success means AWS accepted the request. */
export const makeDeleteDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBParameterGroupOperation()),
  );

/** Deletes a DB subnet group. Success means AWS accepted the request. */
export const makeDeleteDBSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteDBSubnetGroupOperation()),
  );

/** Deletes an event notification subscription. */
export const makeDeleteEventSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteEventSubscriptionOperation()),
  );

/** Deletes a global database. The primary and all secondary clusters must already be detached or deleted first. */
export const makeDeleteGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(deleteGlobalClusterOperation()),
  );

/** Returns information about endpoints for an Amazon Neptune DB cluster. This call returns one page. Use describeDBClusterEndpointsPages to read subsequent pages. */
export const makeDescribeDBClusterEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBClusterEndpointsOperation()),
  );

/** Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list will contain only the description of the specified DB cluster parameter group. This call returns one page. Use describeDBClusterParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBClusterParameterGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeDBClusterParameterGroupsOperation(),
    ),
  );

/** Returns the detailed parameter list for a particular DB cluster parameter group. This call returns one page. Use describeDBClusterParametersPages to read subsequent pages. */
export const makeDescribeDBClusterParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBClusterParametersOperation()),
  );

/** Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot. */
export const makeDescribeDBClusterSnapshotAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeDBClusterSnapshotAttributesOperation(),
    ),
  );

/** Returns information about DB cluster snapshots. This API action supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
export const makeDescribeDBClusterSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBClusterSnapshotsOperation()),
  );

/** Returns information about provisioned DB clusters, and supports pagination. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
export const makeDescribeDBClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBClustersOperation()),
  );

/** Returns a list of the available DB engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
export const makeDescribeDBEngineVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBEngineVersionsOperation()),
  );

/** Returns information about provisioned instances, and supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
export const makeDescribeDBInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBInstancesOperation()),
  );

/** Returns a list of DBParameterGroup descriptions. If a DBParameterGroupName is specified, the list will contain only the description of the specified DB parameter group. This call returns one page. Use describeDBParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBParameterGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBParameterGroupsOperation()),
  );

/** Returns the detailed parameter list for a particular DB parameter group. This call returns one page. Use describeDBParametersPages to read subsequent pages. */
export const makeDescribeDBParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBParametersOperation()),
  );

/** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
export const makeDescribeDBSubnetGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeDBSubnetGroupsOperation()),
  );

/** Returns the default engine and system parameter information for the cluster database engine. */
export const makeDescribeEngineDefaultClusterParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeEngineDefaultClusterParametersOperation(),
    ),
  );

/** Returns the default engine and system parameter information for the specified database engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
export const makeDescribeEngineDefaultParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeEngineDefaultParametersOperation(),
    ),
  );

/** Displays a list of categories for all event source types, or, if specified, for a specified source type. */
export const makeDescribeEventCategories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeEventCategoriesOperation()),
  );

/** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
export const makeDescribeEventSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeEventSubscriptionsOperation()),
  );

/** Returns events related to DB instances, DB security groups, DB snapshots, and DB parameter groups for the past 14 days. Events specific to a particular DB instance, DB security group, database snapshot, or DB parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeEventsOperation()),
  );

/** Returns information about Neptune global database clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
export const makeDescribeGlobalClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(describeGlobalClustersOperation()),
  );

/** Returns a list of orderable DB instance options for the specified engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
export const makeDescribeOrderableDBInstanceOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeOrderableDBInstanceOptionsOperation(),
    ),
  );

/** Returns a list of resources (for example, DB instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
export const makeDescribePendingMaintenanceActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describePendingMaintenanceActionsOperation(),
    ),
  );

/** Describes the properties of specific platform versions for Neptune Serverless. This call returns one page. Use describeServerlessV2PlatformVersionsPages to read subsequent pages. */
export const makeDescribeServerlessV2PlatformVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeServerlessV2PlatformVersionsOperation(),
    ),
  );

/** You can call DescribeValidDBInstanceModifications to learn what modifications you can make to your DB instance. You can use this information when you call ModifyDBInstance. */
export const makeDescribeValidDBInstanceModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      describeValidDBInstanceModificationsOperation(),
    ),
  );

/** Forces a failover for a DB cluster. */
export const makeFailoverDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(failoverDBClusterOperation()),
  );

/** Initiates the failover process for a Neptune global database. */
export const makeFailoverGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(failoverGlobalClusterOperation()),
  );

/** Lists all tags on an Amazon Neptune resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(listTagsForResourceOperation()),
  );

/** Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. */
export const makeModifyDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBClusterOperation()),
  );

/** Modifies the properties of an endpoint in an Amazon Neptune DB cluster. */
export const makeModifyDBClusterEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBClusterEndpointOperation()),
  );

/** Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBClusterParameterGroupOperation()),
  );

/** Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot. */
export const makeModifyDBClusterSnapshotAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      modifyDBClusterSnapshotAttributeOperation(),
    ),
  );

/** Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call DescribeValidDBInstanceModifications before you call ModifyDBInstance. */
export const makeModifyDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBInstanceOperation()),
  );

/** Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBParameterGroupOperation()),
  );

/** Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region. */
export const makeModifyDBSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyDBSubnetGroupOperation()),
  );

/** Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the AddSourceIdentifierToSubscription and RemoveSourceIdentifierFromSubscription calls. */
export const makeModifyEventSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyEventSubscriptionOperation()),
  );

/** Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request. */
export const makeModifyGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(modifyGlobalClusterOperation()),
  );

/** Not supported. */
export const makePromoteReadReplicaDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(promoteReadReplicaDBClusterOperation()),
  );

/** You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect. */
export const makeRebootDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(rebootDBInstanceOperation()),
  );

/** Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from the primary cluster. */
export const makeRemoveFromGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(removeFromGlobalClusterOperation()),
  );

/** Disassociates an Identity and Access Management (IAM) role from a DB cluster. Success means AWS accepted the request. */
export const makeRemoveRoleFromDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(removeRoleFromDBClusterOperation()),
  );

/** Removes a source identifier from an existing event notification subscription. */
export const makeRemoveSourceIdentifierFromSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(
      removeSourceIdentifierFromSubscriptionOperation(),
    ),
  );

/** Removes metadata tags from an Amazon Neptune resource. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(removeTagsFromResourceOperation()),
  );

/** Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: ParameterName and ApplyMethod. To reset the entire DB cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
export const makeResetDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(resetDBClusterParameterGroupOperation()),
  );

/** Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: ParameterName and ApplyMethod. To reset the entire DB parameter group, specify the DBParameterGroup name and ResetAllParameters parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance restart or RebootDBInstance request. */
export const makeResetDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(resetDBParameterGroupOperation()),
  );

/** Creates a new DB cluster from a DB snapshot or DB cluster snapshot. */
export const makeRestoreDBClusterFromSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(restoreDBClusterFromSnapshotOperation()),
  );

/** Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group. */
export const makeRestoreDBClusterToPointInTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(restoreDBClusterToPointInTimeOperation()),
  );

/** Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API. */
export const makeStartDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(startDBClusterOperation()),
  );

/** Stops an Amazon Neptune DB cluster. When you stop a DB cluster, Neptune retains the DB cluster's metadata, including its endpoints and DB parameter groups. */
export const makeStopDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(stopDBClusterOperation()),
  );

/** Switches over the specified secondary DB cluster to be the new primary DB cluster in the global database cluster. Switchover operations were previously called "managed planned failovers." */
export const makeSwitchoverGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(neptuneService)(switchoverGlobalClusterOperation()),
  );

/** The makeNeptuneClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNeptuneClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const describeDBInstancesOperationDefinition = describeDBInstancesOperation();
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
  const describeServerlessV2PlatformVersionsOperationDefinition =
    describeServerlessV2PlatformVersionsOperation();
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
    createDBClusterEndpoint: bindOperation(createDBClusterEndpointOperation()),
    /** Creates a new DB cluster parameter group. */
    createDBClusterParameterGroup: bindOperation(
      createDBClusterParameterGroupOperation(),
    ),
    /** Creates a snapshot of a DB cluster. */
    createDBClusterSnapshot: bindOperation(createDBClusterSnapshotOperation()),
    /** Creates a new DB instance. */
    createDBInstance: bindOperation(createDBInstanceOperation()),
    /** Creates a new DB parameter group. */
    createDBParameterGroup: bindOperation(createDBParameterGroupOperation()),
    /** Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region. */
    createDBSubnetGroup: bindOperation(createDBSubnetGroupOperation()),
    /** Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
    createEventSubscription: bindOperation(createEventSubscriptionOperation()),
    /** Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem. */
    createGlobalCluster: bindOperation(createGlobalClusterOperation()),
    /** The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted. */
    deleteDBCluster: bindOperation(deleteDBClusterOperation()),
    /** Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster. */
    deleteDBClusterEndpoint: bindOperation(deleteDBClusterEndpointOperation()),
    /** Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters. Success means AWS accepted the request. */
    deleteDBClusterParameterGroup: bindOperation(
      deleteDBClusterParameterGroupOperation(),
    ),
    /** Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
    deleteDBClusterSnapshot: bindOperation(deleteDBClusterSnapshotOperation()),
    /** The DeleteDBInstance action deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. Manual DB snapshots of the DB instance to be deleted by DeleteDBInstance are not deleted. */
    deleteDBInstance: bindOperation(deleteDBInstanceOperation()),
    /** Deletes a specified DBParameterGroup. The DBParameterGroup to be deleted can't be associated with any DB instances. Success means AWS accepted the request. */
    deleteDBParameterGroup: bindOperation(deleteDBParameterGroupOperation()),
    /** Deletes a DB subnet group. Success means AWS accepted the request. */
    deleteDBSubnetGroup: bindOperation(deleteDBSubnetGroupOperation()),
    /** Deletes an event notification subscription. */
    deleteEventSubscription: bindOperation(deleteEventSubscriptionOperation()),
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
    describeDBInstances: bindOperation(describeDBInstancesOperationDefinition),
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
    describeEventCategories: bindOperation(describeEventCategoriesOperation()),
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
    /** Describes the properties of specific platform versions for Neptune Serverless. This call returns one page. Use describeServerlessV2PlatformVersionsPages to read subsequent pages. */
    describeServerlessV2PlatformVersions: bindOperation(
      describeServerlessV2PlatformVersionsOperationDefinition,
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
    modifyDBClusterEndpoint: bindOperation(modifyDBClusterEndpointOperation()),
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
    modifyEventSubscription: bindOperation(modifyEventSubscriptionOperation()),
    /** Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request. */
    modifyGlobalCluster: bindOperation(modifyGlobalClusterOperation()),
    /** Not supported. */
    promoteReadReplicaDBCluster: bindOperation(
      promoteReadReplicaDBClusterOperation(),
    ),
    /** You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect. */
    rebootDBInstance: bindOperation(rebootDBInstanceOperation()),
    /** Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from the primary cluster. */
    removeFromGlobalCluster: bindOperation(removeFromGlobalClusterOperation()),
    /** Disassociates an Identity and Access Management (IAM) role from a DB cluster. Success means AWS accepted the request. */
    removeRoleFromDBCluster: bindOperation(removeRoleFromDBClusterOperation()),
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
    switchoverGlobalCluster: bindOperation(switchoverGlobalClusterOperation()),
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
    describeEventsPages: bindOperationPages(describeEventsOperationDefinition),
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
});
