import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Void } from "effect/Schema";
import {
  AddSourceIdentifierToSubscriptionMessage,
  AddSourceIdentifierToSubscriptionResult,
  AddTagsToResourceMessage,
  ApplyPendingMaintenanceActionMessage,
  ApplyPendingMaintenanceActionResult,
  AuthorizationNotFoundFault,
  CertificateMessage,
  CertificateNotFoundFault,
  CopyDBClusterParameterGroupMessage,
  CopyDBClusterParameterGroupResult,
  CopyDBClusterSnapshotMessage,
  CopyDBClusterSnapshotResult,
  CreateDBClusterMessage,
  CreateDBClusterParameterGroupMessage,
  CreateDBClusterParameterGroupResult,
  CreateDBClusterResult,
  CreateDBClusterSnapshotMessage,
  CreateDBClusterSnapshotResult,
  CreateDBInstanceMessage,
  CreateDBInstanceResult,
  CreateDBSubnetGroupMessage,
  CreateDBSubnetGroupResult,
  CreateEventSubscriptionMessage,
  CreateEventSubscriptionResult,
  CreateGlobalClusterMessage,
  CreateGlobalClusterResult,
  DBClusterAlreadyExistsFault,
  DBClusterMessage,
  DBClusterNotFoundFault,
  DBClusterParameterGroupDetails,
  DBClusterParameterGroupNameMessage,
  DBClusterParameterGroupNotFoundFault,
  DBClusterParameterGroupsMessage,
  DBClusterQuotaExceededFault,
  DBClusterSnapshotAlreadyExistsFault,
  DBClusterSnapshotMessage,
  DBClusterSnapshotNotFoundFault,
  DBEngineVersionMessage,
  DBInstanceAlreadyExistsFault,
  DBInstanceMessage,
  DBInstanceNotFoundFault,
  DBParameterGroupAlreadyExistsFault,
  DBParameterGroupNotFoundFault,
  DBParameterGroupQuotaExceededFault,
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
  DeleteDBClusterMessage,
  DeleteDBClusterParameterGroupMessage,
  DeleteDBClusterResult,
  DeleteDBClusterSnapshotMessage,
  DeleteDBClusterSnapshotResult,
  DeleteDBInstanceMessage,
  DeleteDBInstanceResult,
  DeleteDBSubnetGroupMessage,
  DeleteEventSubscriptionMessage,
  DeleteEventSubscriptionResult,
  DeleteGlobalClusterMessage,
  DeleteGlobalClusterResult,
  DescribeCertificatesMessage,
  DescribeDBClusterParameterGroupsMessage,
  DescribeDBClusterParametersMessage,
  DescribeDBClusterSnapshotAttributesMessage,
  DescribeDBClusterSnapshotAttributesResult,
  DescribeDBClusterSnapshotsMessage,
  DescribeDBClustersMessage,
  DescribeDBEngineVersionsMessage,
  DescribeDBInstancesMessage,
  DescribeDBSubnetGroupsMessage,
  DescribeEngineDefaultClusterParametersMessage,
  DescribeEngineDefaultClusterParametersResult,
  DescribeEventCategoriesMessage,
  DescribeEventSubscriptionsMessage,
  DescribeEventsMessage,
  DescribeGlobalClustersMessage,
  DescribeOrderableDBInstanceOptionsMessage,
  DescribePendingMaintenanceActionsMessage,
  DescribeServerlessV2PlatformVersionsMessage,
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
  ModifyDBClusterMessage,
  ModifyDBClusterParameterGroupMessage,
  ModifyDBClusterResult,
  ModifyDBClusterSnapshotAttributeMessage,
  ModifyDBClusterSnapshotAttributeResult,
  ModifyDBInstanceMessage,
  ModifyDBInstanceResult,
  ModifyDBSubnetGroupMessage,
  ModifyDBSubnetGroupResult,
  ModifyEventSubscriptionMessage,
  ModifyEventSubscriptionResult,
  ModifyGlobalClusterMessage,
  ModifyGlobalClusterResult,
  NetworkTypeNotSupported,
  OrderableDBInstanceOptionsMessage,
  PendingMaintenanceActionsMessage,
  RebootDBInstanceMessage,
  RebootDBInstanceResult,
  RemoveFromGlobalClusterMessage,
  RemoveFromGlobalClusterResult,
  RemoveSourceIdentifierFromSubscriptionMessage,
  RemoveSourceIdentifierFromSubscriptionResult,
  RemoveTagsFromResourceMessage,
  ResetDBClusterParameterGroupMessage,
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
  schema: SourceNotFoundFault,
};

const docDbErrorSubscriptionNotFoundFault = {
  name: "SubscriptionNotFoundFault",
  code: "SubscriptionNotFound",
  retryable: null,
  schema: SubscriptionNotFoundFault,
};

const docDbErrorDBClusterNotFoundFault = {
  name: "DBClusterNotFoundFault",
  code: "DBClusterNotFoundFault",
  retryable: null,
  schema: DBClusterNotFoundFault,
};

const docDbErrorDBInstanceNotFoundFault = {
  name: "DBInstanceNotFoundFault",
  code: "DBInstanceNotFound",
  retryable: null,
  schema: DBInstanceNotFoundFault,
};

const docDbErrorDBSnapshotNotFoundFault = {
  name: "DBSnapshotNotFoundFault",
  code: "DBSnapshotNotFound",
  retryable: null,
  schema: DBSnapshotNotFoundFault,
};

const docDbErrorInvalidDBClusterStateFault = {
  name: "InvalidDBClusterStateFault",
  code: "InvalidDBClusterStateFault",
  retryable: null,
  schema: InvalidDBClusterStateFault,
};

const docDbErrorInvalidDBInstanceStateFault = {
  name: "InvalidDBInstanceStateFault",
  code: "InvalidDBInstanceState",
  retryable: null,
  schema: InvalidDBInstanceStateFault,
};

const docDbErrorResourceNotFoundFault = {
  name: "ResourceNotFoundFault",
  code: "ResourceNotFoundFault",
  retryable: null,
  schema: ResourceNotFoundFault,
};

const docDbErrorDBParameterGroupAlreadyExistsFault = {
  name: "DBParameterGroupAlreadyExistsFault",
  code: "DBParameterGroupAlreadyExists",
  retryable: null,
  schema: DBParameterGroupAlreadyExistsFault,
};

const docDbErrorDBParameterGroupNotFoundFault = {
  name: "DBParameterGroupNotFoundFault",
  code: "DBParameterGroupNotFound",
  retryable: null,
  schema: DBParameterGroupNotFoundFault,
};

const docDbErrorDBParameterGroupQuotaExceededFault = {
  name: "DBParameterGroupQuotaExceededFault",
  code: "DBParameterGroupQuotaExceeded",
  retryable: null,
  schema: DBParameterGroupQuotaExceededFault,
};

const docDbErrorDBClusterSnapshotAlreadyExistsFault = {
  name: "DBClusterSnapshotAlreadyExistsFault",
  code: "DBClusterSnapshotAlreadyExistsFault",
  retryable: null,
  schema: DBClusterSnapshotAlreadyExistsFault,
};

const docDbErrorDBClusterSnapshotNotFoundFault = {
  name: "DBClusterSnapshotNotFoundFault",
  code: "DBClusterSnapshotNotFoundFault",
  retryable: null,
  schema: DBClusterSnapshotNotFoundFault,
};

const docDbErrorInvalidDBClusterSnapshotStateFault = {
  name: "InvalidDBClusterSnapshotStateFault",
  code: "InvalidDBClusterSnapshotStateFault",
  retryable: null,
  schema: InvalidDBClusterSnapshotStateFault,
};

const docDbErrorKMSKeyNotAccessibleFault = {
  name: "KMSKeyNotAccessibleFault",
  code: "KMSKeyNotAccessibleFault",
  retryable: null,
  schema: KMSKeyNotAccessibleFault,
};

const docDbErrorSnapshotQuotaExceededFault = {
  name: "SnapshotQuotaExceededFault",
  code: "SnapshotQuotaExceeded",
  retryable: null,
  schema: SnapshotQuotaExceededFault,
};

const docDbErrorDBClusterAlreadyExistsFault = {
  name: "DBClusterAlreadyExistsFault",
  code: "DBClusterAlreadyExistsFault",
  retryable: null,
  schema: DBClusterAlreadyExistsFault,
};

const docDbErrorDBClusterParameterGroupNotFoundFault = {
  name: "DBClusterParameterGroupNotFoundFault",
  code: "DBClusterParameterGroupNotFound",
  retryable: null,
  schema: DBClusterParameterGroupNotFoundFault,
};

const docDbErrorDBClusterQuotaExceededFault = {
  name: "DBClusterQuotaExceededFault",
  code: "DBClusterQuotaExceededFault",
  retryable: null,
  schema: DBClusterQuotaExceededFault,
};

const docDbErrorDBSubnetGroupDoesNotCoverEnoughAZs = {
  name: "DBSubnetGroupDoesNotCoverEnoughAZs",
  code: "DBSubnetGroupDoesNotCoverEnoughAZs",
  retryable: null,
  schema: DBSubnetGroupDoesNotCoverEnoughAZs,
};

const docDbErrorDBSubnetGroupNotFoundFault = {
  name: "DBSubnetGroupNotFoundFault",
  code: "DBSubnetGroupNotFoundFault",
  retryable: null,
  schema: DBSubnetGroupNotFoundFault,
};

const docDbErrorGlobalClusterNotFoundFault = {
  name: "GlobalClusterNotFoundFault",
  code: "GlobalClusterNotFoundFault",
  retryable: null,
  schema: GlobalClusterNotFoundFault,
};

const docDbErrorInsufficientStorageClusterCapacityFault = {
  name: "InsufficientStorageClusterCapacityFault",
  code: "InsufficientStorageClusterCapacity",
  retryable: null,
  schema: InsufficientStorageClusterCapacityFault,
};

const docDbErrorInvalidDBSubnetGroupStateFault = {
  name: "InvalidDBSubnetGroupStateFault",
  code: "InvalidDBSubnetGroupStateFault",
  retryable: null,
  schema: InvalidDBSubnetGroupStateFault,
};

const docDbErrorInvalidGlobalClusterStateFault = {
  name: "InvalidGlobalClusterStateFault",
  code: "InvalidGlobalClusterStateFault",
  retryable: null,
  schema: InvalidGlobalClusterStateFault,
};

const docDbErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: InvalidSubnet,
};

const docDbErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: InvalidVPCNetworkStateFault,
};

const docDbErrorNetworkTypeNotSupported = {
  name: "NetworkTypeNotSupported",
  code: "NetworkTypeNotSupported",
  retryable: null,
  schema: NetworkTypeNotSupported,
};

const docDbErrorStorageQuotaExceededFault = {
  name: "StorageQuotaExceededFault",
  code: "StorageQuotaExceeded",
  retryable: null,
  schema: StorageQuotaExceededFault,
};

const docDbErrorAuthorizationNotFoundFault = {
  name: "AuthorizationNotFoundFault",
  code: "AuthorizationNotFound",
  retryable: null,
  schema: AuthorizationNotFoundFault,
};

const docDbErrorDBInstanceAlreadyExistsFault = {
  name: "DBInstanceAlreadyExistsFault",
  code: "DBInstanceAlreadyExists",
  retryable: null,
  schema: DBInstanceAlreadyExistsFault,
};

const docDbErrorDBSecurityGroupNotFoundFault = {
  name: "DBSecurityGroupNotFoundFault",
  code: "DBSecurityGroupNotFound",
  retryable: null,
  schema: DBSecurityGroupNotFoundFault,
};

const docDbErrorInstanceQuotaExceededFault = {
  name: "InstanceQuotaExceededFault",
  code: "InstanceQuotaExceeded",
  retryable: null,
  schema: InstanceQuotaExceededFault,
};

const docDbErrorInsufficientDBInstanceCapacityFault = {
  name: "InsufficientDBInstanceCapacityFault",
  code: "InsufficientDBInstanceCapacity",
  retryable: null,
  schema: InsufficientDBInstanceCapacityFault,
};

const docDbErrorStorageTypeNotSupportedFault = {
  name: "StorageTypeNotSupportedFault",
  code: "StorageTypeNotSupported",
  retryable: null,
  schema: StorageTypeNotSupportedFault,
};

const docDbErrorDBSubnetGroupAlreadyExistsFault = {
  name: "DBSubnetGroupAlreadyExistsFault",
  code: "DBSubnetGroupAlreadyExists",
  retryable: null,
  schema: DBSubnetGroupAlreadyExistsFault,
};

const docDbErrorDBSubnetGroupQuotaExceededFault = {
  name: "DBSubnetGroupQuotaExceededFault",
  code: "DBSubnetGroupQuotaExceeded",
  retryable: null,
  schema: DBSubnetGroupQuotaExceededFault,
};

const docDbErrorDBSubnetQuotaExceededFault = {
  name: "DBSubnetQuotaExceededFault",
  code: "DBSubnetQuotaExceededFault",
  retryable: null,
  schema: DBSubnetQuotaExceededFault,
};

const docDbErrorEventSubscriptionQuotaExceededFault = {
  name: "EventSubscriptionQuotaExceededFault",
  code: "EventSubscriptionQuotaExceeded",
  retryable: null,
  schema: EventSubscriptionQuotaExceededFault,
};

const docDbErrorSNSInvalidTopicFault = {
  name: "SNSInvalidTopicFault",
  code: "SNSInvalidTopic",
  retryable: null,
  schema: SNSInvalidTopicFault,
};

const docDbErrorSNSNoAuthorizationFault = {
  name: "SNSNoAuthorizationFault",
  code: "SNSNoAuthorization",
  retryable: null,
  schema: SNSNoAuthorizationFault,
};

const docDbErrorSNSTopicArnNotFoundFault = {
  name: "SNSTopicArnNotFoundFault",
  code: "SNSTopicArnNotFound",
  retryable: null,
  schema: SNSTopicArnNotFoundFault,
};

const docDbErrorSubscriptionAlreadyExistFault = {
  name: "SubscriptionAlreadyExistFault",
  code: "SubscriptionAlreadyExist",
  retryable: null,
  schema: SubscriptionAlreadyExistFault,
};

const docDbErrorSubscriptionCategoryNotFoundFault = {
  name: "SubscriptionCategoryNotFoundFault",
  code: "SubscriptionCategoryNotFound",
  retryable: null,
  schema: SubscriptionCategoryNotFoundFault,
};

const docDbErrorGlobalClusterAlreadyExistsFault = {
  name: "GlobalClusterAlreadyExistsFault",
  code: "GlobalClusterAlreadyExistsFault",
  retryable: null,
  schema: GlobalClusterAlreadyExistsFault,
};

const docDbErrorGlobalClusterQuotaExceededFault = {
  name: "GlobalClusterQuotaExceededFault",
  code: "GlobalClusterQuotaExceededFault",
  retryable: null,
  schema: GlobalClusterQuotaExceededFault,
};

const docDbErrorInvalidDBParameterGroupStateFault = {
  name: "InvalidDBParameterGroupStateFault",
  code: "InvalidDBParameterGroupState",
  retryable: null,
  schema: InvalidDBParameterGroupStateFault,
};

const docDbErrorDBSnapshotAlreadyExistsFault = {
  name: "DBSnapshotAlreadyExistsFault",
  code: "DBSnapshotAlreadyExists",
  retryable: null,
  schema: DBSnapshotAlreadyExistsFault,
};

const docDbErrorInvalidDBSubnetStateFault = {
  name: "InvalidDBSubnetStateFault",
  code: "InvalidDBSubnetStateFault",
  retryable: null,
  schema: InvalidDBSubnetStateFault,
};

const docDbErrorInvalidEventSubscriptionStateFault = {
  name: "InvalidEventSubscriptionStateFault",
  code: "InvalidEventSubscriptionState",
  retryable: null,
  schema: InvalidEventSubscriptionStateFault,
};

const docDbErrorCertificateNotFoundFault = {
  name: "CertificateNotFoundFault",
  code: "CertificateNotFound",
  retryable: null,
  schema: CertificateNotFoundFault,
};

const docDbErrorInvalidDBSecurityGroupStateFault = {
  name: "InvalidDBSecurityGroupStateFault",
  code: "InvalidDBSecurityGroupState",
  retryable: null,
  schema: InvalidDBSecurityGroupStateFault,
};

const docDbErrorSharedSnapshotQuotaExceededFault = {
  name: "SharedSnapshotQuotaExceededFault",
  code: "SharedSnapshotQuotaExceeded",
  retryable: null,
  schema: SharedSnapshotQuotaExceededFault,
};

const docDbErrorDBUpgradeDependencyFailureFault = {
  name: "DBUpgradeDependencyFailureFault",
  code: "DBUpgradeDependencyFailure",
  retryable: null,
  schema: DBUpgradeDependencyFailureFault,
};

const docDbErrorSubnetAlreadyInUse = {
  name: "SubnetAlreadyInUse",
  code: "SubnetAlreadyInUse",
  retryable: null,
  schema: SubnetAlreadyInUse,
};

const docDbErrorInsufficientDBClusterCapacityFault = {
  name: "InsufficientDBClusterCapacityFault",
  code: "InsufficientDBClusterCapacityFault",
  retryable: null,
  schema: InsufficientDBClusterCapacityFault,
};

const docDbErrorInvalidDBSnapshotStateFault = {
  name: "InvalidDBSnapshotStateFault",
  code: "InvalidDBSnapshotState",
  retryable: null,
  schema: InvalidDBSnapshotStateFault,
};

const docDbErrorInvalidRestoreFault = {
  name: "InvalidRestoreFault",
  code: "InvalidRestoreFault",
  retryable: null,
  schema: InvalidRestoreFault,
};

const addSourceIdentifierToSubscriptionOperation = () =>
  queryOperation({
    name: "AddSourceIdentifierToSubscription",
    input: AddSourceIdentifierToSubscriptionMessage,
    output: AddSourceIdentifierToSubscriptionResult,
    errors: [
      docDbErrorSourceNotFoundFault,
      docDbErrorSubscriptionNotFoundFault,
    ],
  } as const);

const addTagsToResourceOperation = () =>
  queryOperation({
    name: "AddTagsToResource",
    input: AddTagsToResourceMessage,
    output: Void,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const applyPendingMaintenanceActionOperation = () =>
  queryOperation({
    name: "ApplyPendingMaintenanceAction",
    input: ApplyPendingMaintenanceActionMessage,
    output: ApplyPendingMaintenanceActionResult,
    errors: [
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
      docDbErrorResourceNotFoundFault,
    ],
  } as const);

const copyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CopyDBClusterParameterGroup",
    input: CopyDBClusterParameterGroupMessage,
    output: CopyDBClusterParameterGroupResult,
    errors: [
      docDbErrorDBParameterGroupAlreadyExistsFault,
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const copyDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CopyDBClusterSnapshot",
    input: CopyDBClusterSnapshotMessage,
    output: CopyDBClusterSnapshotResult,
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
    input: CreateDBClusterMessage,
    output: CreateDBClusterResult,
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
    input: CreateDBClusterParameterGroupMessage,
    output: CreateDBClusterParameterGroupResult,
    errors: [
      docDbErrorDBParameterGroupAlreadyExistsFault,
      docDbErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CreateDBClusterSnapshot",
    input: CreateDBClusterSnapshotMessage,
    output: CreateDBClusterSnapshotResult,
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
    input: CreateDBInstanceMessage,
    output: CreateDBInstanceResult,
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
    input: CreateDBSubnetGroupMessage,
    output: CreateDBSubnetGroupResult,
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
    input: CreateEventSubscriptionMessage,
    output: CreateEventSubscriptionResult,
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
    input: CreateGlobalClusterMessage,
    output: CreateGlobalClusterResult,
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
    input: DeleteDBClusterMessage,
    output: DeleteDBClusterResult,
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
    input: DeleteDBClusterParameterGroupMessage,
    output: Void,
    errors: [
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "DeleteDBClusterSnapshot",
    input: DeleteDBClusterSnapshotMessage,
    output: DeleteDBClusterSnapshotResult,
    errors: [
      docDbErrorDBClusterSnapshotNotFoundFault,
      docDbErrorInvalidDBClusterSnapshotStateFault,
    ],
  } as const);

const deleteDBInstanceOperation = () =>
  queryOperation({
    name: "DeleteDBInstance",
    input: DeleteDBInstanceMessage,
    output: DeleteDBInstanceResult,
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
    input: DeleteDBSubnetGroupMessage,
    output: Void,
    errors: [
      docDbErrorDBSubnetGroupNotFoundFault,
      docDbErrorInvalidDBSubnetGroupStateFault,
      docDbErrorInvalidDBSubnetStateFault,
    ],
  } as const);

const deleteEventSubscriptionOperation = () =>
  queryOperation({
    name: "DeleteEventSubscription",
    input: DeleteEventSubscriptionMessage,
    output: DeleteEventSubscriptionResult,
    errors: [
      docDbErrorInvalidEventSubscriptionStateFault,
      docDbErrorSubscriptionNotFoundFault,
    ],
  } as const);

const deleteGlobalClusterOperation = () =>
  queryOperation({
    name: "DeleteGlobalCluster",
    input: DeleteGlobalClusterMessage,
    output: DeleteGlobalClusterResult,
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
    input: DescribeCertificatesMessage,
    output: CertificateMessage,
    errors: [docDbErrorCertificateNotFoundFault],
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
    errors: [docDbErrorDBParameterGroupNotFoundFault],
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
    errors: [docDbErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBClusterSnapshotAttributesOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshotAttributes",
    input: DescribeDBClusterSnapshotAttributesMessage,
    output: DescribeDBClusterSnapshotAttributesResult,
    errors: [docDbErrorDBClusterSnapshotNotFoundFault],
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
    errors: [docDbErrorDBClusterSnapshotNotFoundFault],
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
    errors: [docDbErrorDBClusterNotFoundFault],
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
    errors: [docDbErrorDBInstanceNotFoundFault],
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
    errors: [docDbErrorDBSubnetGroupNotFoundFault],
  } as const);

const describeEngineDefaultClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeEngineDefaultClusterParameters",
    input: DescribeEngineDefaultClusterParametersMessage,
    output: DescribeEngineDefaultClusterParametersResult,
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
    errors: [docDbErrorSubscriptionNotFoundFault],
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
    errors: [docDbErrorGlobalClusterNotFoundFault],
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
    errors: [docDbErrorResourceNotFoundFault],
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

const failoverDBClusterOperation = () =>
  queryOperation({
    name: "FailoverDBCluster",
    input: FailoverDBClusterMessage,
    output: FailoverDBClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const failoverGlobalClusterOperation = () =>
  queryOperation({
    name: "FailoverGlobalCluster",
    input: FailoverGlobalClusterMessage,
    output: FailoverGlobalClusterResult,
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
    input: ListTagsForResourceMessage,
    output: TagListMessage,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const modifyDBClusterOperation = () =>
  queryOperation({
    name: "ModifyDBCluster",
    input: ModifyDBClusterMessage,
    output: ModifyDBClusterResult,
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
    input: ModifyDBClusterParameterGroupMessage,
    output: DBClusterParameterGroupNameMessage,
    errors: [
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBClusterSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifyDBClusterSnapshotAttribute",
    input: ModifyDBClusterSnapshotAttributeMessage,
    output: ModifyDBClusterSnapshotAttributeResult,
    errors: [
      docDbErrorDBClusterSnapshotNotFoundFault,
      docDbErrorInvalidDBClusterSnapshotStateFault,
      docDbErrorSharedSnapshotQuotaExceededFault,
    ],
  } as const);

const modifyDBInstanceOperation = () =>
  queryOperation({
    name: "ModifyDBInstance",
    input: ModifyDBInstanceMessage,
    output: ModifyDBInstanceResult,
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
    input: ModifyDBSubnetGroupMessage,
    output: ModifyDBSubnetGroupResult,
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
    input: ModifyEventSubscriptionMessage,
    output: ModifyEventSubscriptionResult,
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
    input: ModifyGlobalClusterMessage,
    output: ModifyGlobalClusterResult,
    errors: [
      docDbErrorGlobalClusterNotFoundFault,
      docDbErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const rebootDBInstanceOperation = () =>
  queryOperation({
    name: "RebootDBInstance",
    input: RebootDBInstanceMessage,
    output: RebootDBInstanceResult,
    errors: [
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const removeFromGlobalClusterOperation = () =>
  queryOperation({
    name: "RemoveFromGlobalCluster",
    input: RemoveFromGlobalClusterMessage,
    output: RemoveFromGlobalClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorGlobalClusterNotFoundFault,
      docDbErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const removeSourceIdentifierFromSubscriptionOperation = () =>
  queryOperation({
    name: "RemoveSourceIdentifierFromSubscription",
    input: RemoveSourceIdentifierFromSubscriptionMessage,
    output: RemoveSourceIdentifierFromSubscriptionResult,
    errors: [
      docDbErrorSourceNotFoundFault,
      docDbErrorSubscriptionNotFoundFault,
    ],
  } as const);

const removeTagsFromResourceOperation = () =>
  queryOperation({
    name: "RemoveTagsFromResource",
    input: RemoveTagsFromResourceMessage,
    output: Void,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorDBInstanceNotFoundFault,
      docDbErrorDBSnapshotNotFoundFault,
    ],
  } as const);

const resetDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ResetDBClusterParameterGroup",
    input: ResetDBClusterParameterGroupMessage,
    output: DBClusterParameterGroupNameMessage,
    errors: [
      docDbErrorDBParameterGroupNotFoundFault,
      docDbErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const restoreDBClusterFromSnapshotOperation = () =>
  queryOperation({
    name: "RestoreDBClusterFromSnapshot",
    input: RestoreDBClusterFromSnapshotMessage,
    output: RestoreDBClusterFromSnapshotResult,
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
    input: RestoreDBClusterToPointInTimeMessage,
    output: RestoreDBClusterToPointInTimeResult,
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
    input: StartDBClusterMessage,
    output: StartDBClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const stopDBClusterOperation = () =>
  queryOperation({
    name: "StopDBCluster",
    input: StopDBClusterMessage,
    output: StopDBClusterResult,
    errors: [
      docDbErrorDBClusterNotFoundFault,
      docDbErrorInvalidDBClusterStateFault,
      docDbErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const switchoverGlobalClusterOperation = () =>
  queryOperation({
    name: "SwitchoverGlobalCluster",
    input: SwitchoverGlobalClusterMessage,
    output: SwitchoverGlobalClusterResult,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      addSourceIdentifierToSubscriptionOperation(),
    ),
  );

/** Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a Condition statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB. Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(addTagsToResourceOperation()),
  );

/** Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance). */
export const makeApplyPendingMaintenanceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(applyPendingMaintenanceActionOperation()),
  );

/** Copies the specified cluster parameter group. */
export const makeCopyDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(copyDBClusterParameterGroupOperation()),
  );

/** Copies a snapshot of a cluster. */
export const makeCopyDBClusterSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(copyDBClusterSnapshotOperation()),
  );

/** Creates a new Amazon DocumentDB cluster. */
export const makeCreateDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBClusterOperation()),
  );

/** Creates a new cluster parameter group. */
export const makeCreateDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBClusterParameterGroupOperation()),
  );

/** Creates a snapshot of a cluster. */
export const makeCreateDBClusterSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBClusterSnapshotOperation()),
  );

/** Creates a new instance. */
export const makeCreateDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBInstanceOperation()),
  );

/** Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region. */
export const makeCreateDBSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createDBSubnetGroupOperation()),
  );

/** Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console. */
export const makeCreateEventSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createEventSubscriptionOperation()),
  );

/** Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to 10 read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance. */
export const makeCreateGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(createGlobalClusterOperation()),
  );

/** Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted. */
export const makeDeleteDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBClusterOperation()),
  );

/** Deletes a specified cluster parameter group. The cluster parameter group to be deleted can't be associated with any clusters. Success means AWS accepted the request. */
export const makeDeleteDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBClusterParameterGroupOperation()),
  );

/** Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
export const makeDeleteDBClusterSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBClusterSnapshotOperation()),
  );

/** Deletes a previously provisioned instance. */
export const makeDeleteDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBInstanceOperation()),
  );

/** Deletes a subnet group. Success means AWS accepted the request. */
export const makeDeleteDBSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteDBSubnetGroupOperation()),
  );

/** Deletes an Amazon DocumentDB event notification subscription. */
export const makeDeleteEventSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteEventSubscriptionOperation()),
  );

/** Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster. */
export const makeDeleteGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(deleteGlobalClusterOperation()),
  );

/** Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account. This call returns one page. Use describeCertificatesPages to read subsequent pages. */
export const makeDescribeCertificates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeCertificatesOperation()),
  );

/** Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list contains only the description of the specified cluster parameter group. This call returns one page. Use describeDBClusterParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBClusterParameterGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeDBClusterParameterGroupsOperation(),
    ),
  );

/** Returns the detailed parameter list for a particular cluster parameter group. This call returns one page. Use describeDBClusterParametersPages to read subsequent pages. */
export const makeDescribeDBClusterParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBClusterParametersOperation()),
  );

/** Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot. */
export const makeDescribeDBClusterSnapshotAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeDBClusterSnapshotAttributesOperation(),
    ),
  );

/** Returns information about cluster snapshots. This API operation supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
export const makeDescribeDBClusterSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBClusterSnapshotsOperation()),
  );

/** Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the filterName=engine,Values=docdb filter parameter to return only Amazon DocumentDB clusters. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
export const makeDescribeDBClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBClustersOperation()),
  );

/** Returns a list of the available engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
export const makeDescribeDBEngineVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBEngineVersionsOperation()),
  );

/** Returns information about provisioned Amazon DocumentDB instances. This API supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
export const makeDescribeDBInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBInstancesOperation()),
  );

/** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
export const makeDescribeDBSubnetGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeDBSubnetGroupsOperation()),
  );

/** Returns the default engine and system parameter information for the cluster database engine. */
export const makeDescribeEngineDefaultClusterParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeEngineDefaultClusterParametersOperation(),
    ),
  );

/** Displays a list of categories for all event source types, or, if specified, for a specified source type. */
export const makeDescribeEventCategories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeEventCategoriesOperation()),
  );

/** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
export const makeDescribeEventSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeEventSubscriptionsOperation()),
  );

/** Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeEventsOperation()),
  );

/** Returns information about Amazon DocumentDB global clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
export const makeDescribeGlobalClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(describeGlobalClustersOperation()),
  );

/** Returns a list of orderable instance options for the specified engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
export const makeDescribeOrderableDBInstanceOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeOrderableDBInstanceOptionsOperation(),
    ),
  );

/** Returns a list of resources (for example, instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
export const makeDescribePendingMaintenanceActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describePendingMaintenanceActionsOperation(),
    ),
  );

/** Describes the properties of specific platform versions for Amazon DocumentDB Serverless v2. This call returns one page. Use describeServerlessV2PlatformVersionsPages to read subsequent pages. */
export const makeDescribeServerlessV2PlatformVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      describeServerlessV2PlatformVersionsOperation(),
    ),
  );

/** Forces a failover for a cluster. */
export const makeFailoverDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(failoverDBClusterOperation()),
  );

/** Promotes the specified secondary DB cluster to be the primary DB cluster in the global cluster when failing over a global cluster occurs. */
export const makeFailoverGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(failoverGlobalClusterOperation()),
  );

/** Lists all tags on an Amazon DocumentDB resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(listTagsForResourceOperation()),
  );

/** Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. */
export const makeModifyDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyDBClusterOperation()),
  );

/** Modifies the parameters of a cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyDBClusterParameterGroupOperation()),
  );

/** Adds an attribute and values to, or removes an attribute and values from, a manual cluster snapshot. */
export const makeModifyDBClusterSnapshotAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      modifyDBClusterSnapshotAttributeOperation(),
    ),
  );

/** Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. */
export const makeModifyDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyDBInstanceOperation()),
  );

/** Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region. */
export const makeModifyDBSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyDBSubnetGroupOperation()),
  );

/** Modifies an existing Amazon DocumentDB event notification subscription. */
export const makeModifyEventSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyEventSubscriptionOperation()),
  );

/** Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request. */
export const makeModifyGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(modifyGlobalClusterOperation()),
  );

/** You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. */
export const makeRebootDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(rebootDBInstanceOperation()),
  );

/** Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. */
export const makeRemoveFromGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(removeFromGlobalClusterOperation()),
  );

/** Removes a source identifier from an existing Amazon DocumentDB event notification subscription. */
export const makeRemoveSourceIdentifierFromSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(
      removeSourceIdentifierFromSubscriptionOperation(),
    ),
  );

/** Removes metadata tags from an Amazon DocumentDB resource. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(removeTagsFromResourceOperation()),
  );

/** Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: ParameterName and ApplyMethod. To reset the entire cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
export const makeResetDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(resetDBClusterParameterGroupOperation()),
  );

/** Creates a new cluster from a snapshot or cluster snapshot. */
export const makeRestoreDBClusterFromSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(restoreDBClusterFromSnapshotOperation()),
  );

/** Restores a cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group. */
export const makeRestoreDBClusterToPointInTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(restoreDBClusterToPointInTimeOperation()),
  );

/** Restarts the stopped cluster that is specified by DBClusterIdentifier. For more information, see Stopping and Starting an Amazon DocumentDB Cluster. */
export const makeStartDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(startDBClusterOperation()),
  );

/** Stops the running cluster that is specified by DBClusterIdentifier. The cluster must be in the available state. For more information, see Stopping and Starting an Amazon DocumentDB Cluster. */
export const makeStopDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(stopDBClusterOperation()),
  );

/** Switches over the specified secondary Amazon DocumentDB cluster to be the new primary Amazon DocumentDB cluster in the global database cluster. */
export const makeSwitchoverGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbService)(switchoverGlobalClusterOperation()),
  );

/** The makeDocDBClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDocDBClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const describeDBInstancesOperationDefinition = describeDBInstancesOperation();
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
    createDBClusterSnapshot: bindOperation(createDBClusterSnapshotOperation()),
    /** Creates a new instance. */
    createDBInstance: bindOperation(createDBInstanceOperation()),
    /** Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region. */
    createDBSubnetGroup: bindOperation(createDBSubnetGroupOperation()),
    /** Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console. */
    createEventSubscription: bindOperation(createEventSubscriptionOperation()),
    /** Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to 10 read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance. */
    createGlobalCluster: bindOperation(createGlobalClusterOperation()),
    /** Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted. */
    deleteDBCluster: bindOperation(deleteDBClusterOperation()),
    /** Deletes a specified cluster parameter group. The cluster parameter group to be deleted can't be associated with any clusters. Success means AWS accepted the request. */
    deleteDBClusterParameterGroup: bindOperation(
      deleteDBClusterParameterGroupOperation(),
    ),
    /** Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
    deleteDBClusterSnapshot: bindOperation(deleteDBClusterSnapshotOperation()),
    /** Deletes a previously provisioned instance. */
    deleteDBInstance: bindOperation(deleteDBInstanceOperation()),
    /** Deletes a subnet group. Success means AWS accepted the request. */
    deleteDBSubnetGroup: bindOperation(deleteDBSubnetGroupOperation()),
    /** Deletes an Amazon DocumentDB event notification subscription. */
    deleteEventSubscription: bindOperation(deleteEventSubscriptionOperation()),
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
    describeDBInstances: bindOperation(describeDBInstancesOperationDefinition),
    /** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
    describeDBSubnetGroups: bindOperation(
      describeDBSubnetGroupsOperationDefinition,
    ),
    /** Returns the default engine and system parameter information for the cluster database engine. */
    describeEngineDefaultClusterParameters: bindOperation(
      describeEngineDefaultClusterParametersOperation(),
    ),
    /** Displays a list of categories for all event source types, or, if specified, for a specified source type. */
    describeEventCategories: bindOperation(describeEventCategoriesOperation()),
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
    modifyEventSubscription: bindOperation(modifyEventSubscriptionOperation()),
    /** Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request. */
    modifyGlobalCluster: bindOperation(modifyGlobalClusterOperation()),
    /** You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. */
    rebootDBInstance: bindOperation(rebootDBInstanceOperation()),
    /** Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. */
    removeFromGlobalCluster: bindOperation(removeFromGlobalClusterOperation()),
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
    switchoverGlobalCluster: bindOperation(switchoverGlobalClusterOperation()),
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
