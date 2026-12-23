import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Void } from "effect/Schema";
import {
  AccountAttributesMessage,
  AddDBClusterToDBClusterGroupMessage,
  AddRoleToDBClusterMessage,
  AddRoleToDBInstanceMessage,
  AddSourceIdentifierToSubscriptionMessage,
  AddSourceIdentifierToSubscriptionResult,
  AddTagsToResourceMessage,
  ApplyPendingMaintenanceActionMessage,
  ApplyPendingMaintenanceActionResult,
  AuthorizationAlreadyExistsFault,
  AuthorizationNotFoundFault,
  AuthorizationQuotaExceededFault,
  AuthorizeDBSecurityGroupIngressMessage,
  AuthorizeDBSecurityGroupIngressResult,
  BacktrackDBClusterMessage,
  BackupPolicyNotFoundFault,
  BlueGreenDeploymentAlreadyExistsFault,
  BlueGreenDeploymentNotFoundFault,
  BranchAlreadyExistsFault,
  BranchNotFoundFault,
  BranchQuotaExceededFault,
  CancelDBCapacityReservationRequest,
  CancelDBCapacityReservationResponse,
  CancelExportTaskMessage,
  CertificateMessage,
  CertificateNotFoundFault,
  CopyDBClusterParameterGroupMessage,
  CopyDBClusterParameterGroupResult,
  CopyDBClusterSnapshotMessage,
  CopyDBClusterSnapshotResult,
  CopyDBParameterGroupMessage,
  CopyDBParameterGroupResult,
  CopyDBSnapshotMessage,
  CopyDBSnapshotResult,
  CopyOptionGroupMessage,
  CopyOptionGroupResult,
  CreateBlueGreenDeploymentRequest,
  CreateBlueGreenDeploymentResponse,
  CreateBranchMessage,
  CreateBranchResult,
  CreateCustomDBEngineVersionFault,
  CreateCustomDBEngineVersionMessage,
  CreateDataGroupMessage,
  CreateDataGroupResult,
  CreateDBCapacityReservationRequest,
  CreateDBCapacityReservationResponse,
  CreateDBClusterEndpointMessage,
  CreateDBClusterGroupMessage,
  CreateDBClusterGroupResult,
  CreateDBClusterGroupSnapshotMessage,
  CreateDBClusterGroupSnapshotResult,
  CreateDBClusterMessage,
  CreateDBClusterParameterGroupMessage,
  CreateDBClusterParameterGroupResult,
  CreateDBClusterResult,
  CreateDBClusterSnapshotMessage,
  CreateDBClusterSnapshotResult,
  CreateDBInstanceMessage,
  CreateDBInstanceReadReplicaMessage,
  CreateDBInstanceReadReplicaResult,
  CreateDBInstanceResult,
  CreateDBParameterGroupMessage,
  CreateDBParameterGroupResult,
  CreateDBProxyEndpointRequest,
  CreateDBProxyEndpointResponse,
  CreateDBProxyRequest,
  CreateDBProxyResponse,
  CreateDBSecurityGroupMessage,
  CreateDBSecurityGroupResult,
  CreateDBShardGroupMessage,
  CreateDBSnapshotMessage,
  CreateDBSnapshotResult,
  CreateDBSubnetGroupMessage,
  CreateDBSubnetGroupResult,
  CreateEventSubscriptionMessage,
  CreateEventSubscriptionResult,
  CreateGlobalClusterMessage,
  CreateGlobalClusterResult,
  CreateIntegrationMessage,
  CreateOptionGroupMessage,
  CreateOptionGroupResult,
  CreateTenantDatabaseMessage,
  CreateTenantDatabaseResult,
  CustomAvailabilityZoneNotFoundFault,
  CustomDBEngineVersionAlreadyExistsFault,
  CustomDBEngineVersionNotFoundFault,
  CustomDBEngineVersionQuotaExceededFault,
  DataGroupEndpointAlreadyExistsFault,
  DataGroupEndpointNameRequiredFault,
  DataGroupEndpointQuotaExceededFault,
  DataGroupNameInUseFault,
  DataGroupNotFoundFault,
  DataGroupQuotaExceededFault,
  DataGroupRestoreWindowNotFoundFault,
  DBCapacityReservationAlreadyExistsFault,
  DBCapacityReservationNotFoundFault,
  DBCapacityReservationUnsupportedFault,
  DBClusterAlreadyExistsFault,
  DBClusterAutomatedBackupMessage,
  DBClusterAutomatedBackupNotFoundFault,
  DBClusterAutomatedBackupQuotaExceededFault,
  DBClusterBacktrack1,
  DBClusterBacktrackMessage,
  DBClusterBacktrackNotFoundFault,
  DBClusterCapacityInfo,
  DBClusterEndpoint1,
  DBClusterEndpointAlreadyExistsFault,
  DBClusterEndpointMessage,
  DBClusterEndpointNotFoundFault,
  DBClusterEndpointQuotaExceededFault,
  DBClusterGroupAlreadyExistsFault,
  DBClusterGroupAutomatedBackupNotFoundFault,
  DBClusterGroupMemberQuotaExceededFault,
  DBClusterGroupNotFoundFault,
  DBClusterGroupQuotaExceededFault,
  DBClusterGroupSnapshotAlreadyExistsFault,
  DBClusterGroupSnapshotNotFoundFault,
  DBClusterGroupSnapshotQuotaExceededFault,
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
  DBClusterSnapshotDataGroupNotFoundFault,
  DBClusterSnapshotMessage,
  DBClusterSnapshotNotFoundFault,
  DBEngineVersion1,
  DBEngineVersionMessage,
  DBInstanceAlreadyExistsFault,
  DBInstanceAutomatedBackupMessage,
  DBInstanceAutomatedBackupNotFoundFault,
  DBInstanceAutomatedBackupQuotaExceededFault,
  DBInstanceMessage,
  DBInstanceNotFoundFault,
  DBInstanceNotReadyFault,
  DBInstanceRoleAlreadyExistsFault,
  DBInstanceRoleNotFoundFault,
  DBInstanceRoleQuotaExceededFault,
  DBLogFileNotFoundFault,
  DBParameterGroupAlreadyExistsFault,
  DBParameterGroupDetails,
  DBParameterGroupNameMessage,
  DBParameterGroupNotFoundFault,
  DBParameterGroupQuotaExceededFault,
  DBParameterGroupsMessage,
  DBProxyAlreadyExistsFault,
  DBProxyEndpointAlreadyExistsFault,
  DBProxyEndpointNotFoundFault,
  DBProxyEndpointQuotaExceededFault,
  DBProxyNotFoundFault,
  DBProxyQuotaExceededFault,
  DBProxyTargetAlreadyRegisteredFault,
  DBProxyTargetGroupNotFoundFault,
  DBProxyTargetNotFoundFault,
  DBRecommendationMessage,
  DBRecommendationsMessage,
  DBSecurityGroupAlreadyExistsFault,
  DBSecurityGroupMessage,
  DBSecurityGroupNotFoundFault,
  DBSecurityGroupNotSupportedFault,
  DBSecurityGroupQuotaExceededFault,
  DBShardGroup1,
  DBShardGroupAlreadyExistsFault,
  DBShardGroupNotFoundFault,
  DBSnapshotAlreadyExistsFault,
  DBSnapshotMessage,
  DBSnapshotNotFoundFault,
  DBSnapshotTenantDatabaseNotFoundFault,
  DBSnapshotTenantDatabasesMessage,
  DBSubnetGroupAlreadyExistsFault,
  DBSubnetGroupDoesNotCoverEnoughAZs,
  DBSubnetGroupMessage,
  DBSubnetGroupNotAllowedFault,
  DBSubnetGroupNotFoundFault,
  DBSubnetGroupQuotaExceededFault,
  DBSubnetQuotaExceededFault,
  DBUpgradeDependencyFailureFault,
  DeleteBlueGreenDeploymentRequest,
  DeleteBlueGreenDeploymentResponse,
  DeleteBranchMessage,
  DeleteBranchResult,
  DeleteCustomDBEngineVersionMessage,
  DeleteDataGroupMessage,
  DeleteDataGroupResult,
  DeleteDBClusterAutomatedBackupMessage,
  DeleteDBClusterAutomatedBackupResult,
  DeleteDBClusterEndpointMessage,
  DeleteDBClusterGroupAutomatedBackupMessage,
  DeleteDBClusterGroupAutomatedBackupResult,
  DeleteDBClusterGroupMessage,
  DeleteDBClusterGroupResult,
  DeleteDBClusterGroupSnapshotMessage,
  DeleteDBClusterGroupSnapshotResult,
  DeleteDBClusterMessage,
  DeleteDBClusterParameterGroupMessage,
  DeleteDBClusterResult,
  DeleteDBClusterSnapshotMessage,
  DeleteDBClusterSnapshotResult,
  DeleteDBInstanceAutomatedBackupMessage,
  DeleteDBInstanceAutomatedBackupResult,
  DeleteDBInstanceMessage,
  DeleteDBInstanceResult,
  DeleteDBParameterGroupMessage,
  DeleteDBProxyEndpointRequest,
  DeleteDBProxyEndpointResponse,
  DeleteDBProxyRequest,
  DeleteDBProxyResponse,
  DeleteDBSecurityGroupMessage,
  DeleteDBShardGroupMessage,
  DeleteDBSnapshotMessage,
  DeleteDBSnapshotResult,
  DeleteDBSubnetGroupMessage,
  DeleteEventSubscriptionMessage,
  DeleteEventSubscriptionResult,
  DeleteGlobalClusterMessage,
  DeleteGlobalClusterResult,
  DeleteIntegrationMessage,
  DeleteOptionGroupMessage,
  DeleteTenantDatabaseMessage,
  DeleteTenantDatabaseResult,
  DeregisterDBProxyTargetsRequest,
  DeregisterDBProxyTargetsResponse,
  DescribeAccountAttributesMessage,
  DescribeBlueGreenDeploymentsRequest,
  DescribeBlueGreenDeploymentsResponse,
  DescribeBranchesMessage,
  DescribeBranchesResponse,
  DescribeCertificatesMessage,
  DescribeDataGroupRestoreWindowsMessage,
  DescribeDataGroupRestoreWindowsResponse,
  DescribeDataGroupsMessage,
  DescribeDataGroupsResponse,
  DescribeDBCapacityReservationsRequest,
  DescribeDBCapacityReservationsResponse,
  DescribeDBClusterAutomatedBackupsMessage,
  DescribeDBClusterBacktracksMessage,
  DescribeDBClusterEndpointsMessage,
  DescribeDBClusterGroupAutomatedBackupMembersMessage,
  DescribeDBClusterGroupAutomatedBackupMembersResponse,
  DescribeDBClusterGroupAutomatedBackupsMessage,
  DescribeDBClusterGroupAutomatedBackupsResponse,
  DescribeDBClusterGroupSnapshotsMessage,
  DescribeDBClusterGroupSnapshotsResponse,
  DescribeDBClusterGroupsMessage,
  DescribeDBClusterGroupsResponse,
  DescribeDBClusterParameterGroupsMessage,
  DescribeDBClusterParametersMessage,
  DescribeDBClusterSnapshotAttributesMessage,
  DescribeDBClusterSnapshotAttributesResult,
  DescribeDBClusterSnapshotDataGroupsMessage,
  DescribeDBClusterSnapshotDataGroupsResponse,
  DescribeDBClusterSnapshotsMessage,
  DescribeDBClustersMessage,
  DescribeDBEngineVersionsMessage,
  DescribeDBInstanceAutomatedBackupsMessage,
  DescribeDBInstancesMessage,
  DescribeDBLogFilesMessage,
  DescribeDBLogFilesResponse,
  DescribeDBMajorEngineVersionsRequest,
  DescribeDBMajorEngineVersionsResponse,
  DescribeDBParameterGroupsMessage,
  DescribeDBParametersMessage,
  DescribeDBProxiesRequest,
  DescribeDBProxiesResponse,
  DescribeDBProxyEndpointsRequest,
  DescribeDBProxyEndpointsResponse,
  DescribeDBProxyTargetGroupsRequest,
  DescribeDBProxyTargetGroupsResponse,
  DescribeDBProxyTargetsRequest,
  DescribeDBProxyTargetsResponse,
  DescribeDBRecommendationsMessage,
  DescribeDBSecurityGroupsMessage,
  DescribeDBShardGroupsMessage,
  DescribeDBShardGroupsResponse,
  DescribeDBSnapshotAttributesMessage,
  DescribeDBSnapshotAttributesResult,
  DescribeDBSnapshotsMessage,
  DescribeDBSnapshotTenantDatabasesMessage,
  DescribeDBSubnetGroupsMessage,
  DescribeEngineDefaultClusterParametersMessage,
  DescribeEngineDefaultClusterParametersResult,
  DescribeEngineDefaultParametersMessage,
  DescribeEngineDefaultParametersResult,
  DescribeEventCategoriesMessage,
  DescribeEventSubscriptionsMessage,
  DescribeEventsMessage,
  DescribeExportTasksMessage,
  DescribeGlobalClustersMessage,
  DescribeIntegrationsMessage,
  DescribeIntegrationsResponse,
  DescribeOptionGroupOptionsMessage,
  DescribeOptionGroupsMessage,
  DescribeOrderableDBInstanceOptionsMessage,
  DescribePendingMaintenanceActionsMessage,
  DescribeReservedDBInstancesMessage,
  DescribeReservedDBInstancesOfferingsMessage,
  DescribeServerlessV2PlatformVersionsMessage,
  DescribeSourceRegionsMessage,
  DescribeTenantDatabasesMessage,
  DescribeValidDBInstanceModificationsMessage,
  DescribeValidDBInstanceModificationsResult,
  DisableHttpEndpointRequest,
  DisableHttpEndpointResponse,
  DomainNotFoundFault,
  DownloadDBLogFilePortionDetails,
  DownloadDBLogFilePortionMessage,
  Ec2ImagePropertiesNotSupportedFault,
  EnableHttpEndpointRequest,
  EnableHttpEndpointResponse,
  EventCategoriesMessage,
  EventSubscriptionQuotaExceededFault,
  EventSubscriptionsMessage,
  EventsMessage,
  ExportTask1,
  ExportTaskAlreadyExistsFault,
  ExportTaskNotFoundFault,
  ExportTasksMessage,
  FailoverDBClusterMessage,
  FailoverDBClusterResult,
  FailoverGlobalClusterMessage,
  FailoverGlobalClusterResult,
  GlobalClusterAlreadyExistsFault,
  GlobalClusterNotFoundFault,
  GlobalClusterQuotaExceededFault,
  GlobalClustersMessage,
  IamRoleMissingPermissionsFault,
  IamRoleNotFoundFault,
  InstanceQuotaExceededFault,
  InsufficientAvailableIPsInSubnetFault,
  InsufficientCapacityFault,
  InsufficientDBClusterCapacityFault,
  InsufficientDBInstanceCapacityFault,
  InsufficientStorageClusterCapacityFault,
  Integration1,
  IntegrationAlreadyExistsFault,
  IntegrationConflictOperationFault,
  IntegrationNotFoundFault,
  IntegrationQuotaExceededFault,
  InvalidBlueGreenDeploymentStateFault,
  InvalidBranchSourceFault,
  InvalidBranchStateFault,
  InvalidCustomDBEngineVersionStateFault,
  InvalidDataGroupStateFault,
  InvalidDBCapacityReservationStateFault,
  InvalidDBClusterAutomatedBackupStateFault,
  InvalidDBClusterCapacityFault,
  InvalidDBClusterEndpointStateFault,
  InvalidDBClusterGroupAutomatedBackupStateFault,
  InvalidDBClusterGroupSnapshotStateFault,
  InvalidDBClusterGroupStateFault,
  InvalidDBClusterSnapshotStateFault,
  InvalidDBClusterStateFault,
  InvalidDBInstanceAutomatedBackupStateFault,
  InvalidDBInstanceStateFault,
  InvalidDBParameterGroupStateFault,
  InvalidDBProxyEndpointStateFault,
  InvalidDBProxyStateFault,
  InvalidDBSecurityGroupStateFault,
  InvalidDBShardGroupStateFault,
  InvalidDBSnapshotStateFault,
  InvalidDBSubnetGroupFault,
  InvalidDBSubnetGroupStateFault,
  InvalidDBSubnetStateFault,
  InvalidEventSubscriptionStateFault,
  InvalidExportOnlyFault,
  InvalidExportSourceStateFault,
  InvalidExportTaskStateFault,
  InvalidGlobalClusterStateFault,
  InvalidIntegrationStateFault,
  InvalidOptionGroupStateFault,
  InvalidResourceStateFault,
  InvalidRestoreFault,
  InvalidS3BucketFault,
  InvalidSubnet,
  InvalidVPCNetworkStateFault,
  KMSKeyNotAccessibleFault,
  ListTagsForResourceMessage,
  MaxDBShardGroupLimitReached,
  ModifyActivityStreamRequest,
  ModifyActivityStreamResponse,
  ModifyCertificatesMessage,
  ModifyCertificatesResult,
  ModifyCurrentDBClusterCapacityMessage,
  ModifyCustomDBEngineVersionMessage,
  ModifyDataGroupMessage,
  ModifyDataGroupResult,
  ModifyDBCapacityReservationRequest,
  ModifyDBCapacityReservationResponse,
  ModifyDBClusterEndpointMessage,
  ModifyDBClusterGroupMessage,
  ModifyDBClusterGroupResult,
  ModifyDBClusterMessage,
  ModifyDBClusterParameterGroupMessage,
  ModifyDBClusterResult,
  ModifyDBClusterSnapshotAttributeMessage,
  ModifyDBClusterSnapshotAttributeResult,
  ModifyDBInstanceMessage,
  ModifyDBInstanceResult,
  ModifyDBParameterGroupMessage,
  ModifyDBProxyEndpointRequest,
  ModifyDBProxyEndpointResponse,
  ModifyDBProxyRequest,
  ModifyDBProxyResponse,
  ModifyDBProxyTargetGroupRequest,
  ModifyDBProxyTargetGroupResponse,
  ModifyDBRecommendationMessage,
  ModifyDBShardGroupMessage,
  ModifyDBSnapshotAttributeMessage,
  ModifyDBSnapshotAttributeResult,
  ModifyDBSnapshotMessage,
  ModifyDBSnapshotResult,
  ModifyDBSubnetGroupMessage,
  ModifyDBSubnetGroupResult,
  ModifyEventSubscriptionMessage,
  ModifyEventSubscriptionResult,
  ModifyGlobalClusterMessage,
  ModifyGlobalClusterResult,
  ModifyIntegrationMessage,
  ModifyOptionGroupMessage,
  ModifyOptionGroupResult,
  ModifyTenantDatabaseMessage,
  ModifyTenantDatabaseResult,
  MoveDataGroupMessage,
  MoveDataGroupResult,
  NetworkTypeNotSupported,
  OptionGroupAlreadyExistsFault,
  OptionGroupNotFoundFault,
  OptionGroupOptionsMessage,
  OptionGroupQuotaExceededFault,
  OptionGroups,
  OrderableDBInstanceOptionsMessage,
  PendingMaintenanceActionsMessage,
  PointInTimeRestoreNotEnabledFault,
  PromoteReadReplicaDBClusterMessage,
  PromoteReadReplicaDBClusterResult,
  PromoteReadReplicaMessage,
  PromoteReadReplicaResult,
  ProvisionedIopsNotAvailableInAZFault,
  PurchaseReservedDBInstancesOfferingMessage,
  PurchaseReservedDBInstancesOfferingResult,
  RebootDBClusterMessage,
  RebootDBClusterResult,
  RebootDBInstanceMessage,
  RebootDBInstanceResult,
  RebootDBShardGroupMessage,
  RegisterDBProxyTargetsRequest,
  RegisterDBProxyTargetsResponse,
  RemoveDBClusterFromDBClusterGroupMessage,
  RemoveFromGlobalClusterMessage,
  RemoveFromGlobalClusterResult,
  RemoveRoleFromDBClusterMessage,
  RemoveRoleFromDBInstanceMessage,
  RemoveSourceIdentifierFromSubscriptionMessage,
  RemoveSourceIdentifierFromSubscriptionResult,
  RemoveTagsFromResourceMessage,
  ReservedDBInstanceAlreadyExistsFault,
  ReservedDBInstanceMessage,
  ReservedDBInstanceNotFoundFault,
  ReservedDBInstanceQuotaExceededFault,
  ReservedDBInstancesOfferingMessage,
  ReservedDBInstancesOfferingNotFoundFault,
  ResetDBClusterParameterGroupMessage,
  ResetDBParameterGroupMessage,
  ResourceNotFoundFault,
  RestoreDBClusterFromS3Message,
  RestoreDBClusterFromS3Result,
  RestoreDBClusterFromSnapshotMessage,
  RestoreDBClusterFromSnapshotResult,
  RestoreDBClusterGroupFromSnapshotMessage,
  RestoreDBClusterGroupFromSnapshotResult,
  RestoreDBClusterGroupToPointInTimeMessage,
  RestoreDBClusterGroupToPointInTimeResult,
  RestoreDBClusterToPointInTimeMessage,
  RestoreDBClusterToPointInTimeResult,
  RestoreDBInstanceFromDBSnapshotMessage,
  RestoreDBInstanceFromDBSnapshotResult,
  RestoreDBInstanceFromS3Message,
  RestoreDBInstanceFromS3Result,
  RestoreDBInstanceToPointInTimeMessage,
  RestoreDBInstanceToPointInTimeResult,
  ResyncIntegrationMessage,
  RevokeDBSecurityGroupIngressMessage,
  RevokeDBSecurityGroupIngressResult,
  ServerlessV2PlatformVersionsMessage,
  SharedSnapshotQuotaExceededFault,
  SNSInvalidTopicFault,
  SNSNoAuthorizationFault,
  SNSTopicArnNotFoundFault,
  SnapshotQuotaExceededFault,
  SourceClusterNotSupportedFault,
  SourceDatabaseNotSupportedFault,
  SourceNotFoundFault,
  SourceRegionMessage,
  StartActivityStreamRequest,
  StartActivityStreamResponse,
  StartDBClusterMessage,
  StartDBClusterResult,
  StartDBInstanceAutomatedBackupsReplicationMessage,
  StartDBInstanceAutomatedBackupsReplicationResult,
  StartDBInstanceMessage,
  StartDBInstanceResult,
  StartExportTaskMessage,
  StopActivityStreamRequest,
  StopActivityStreamResponse,
  StopDBClusterMessage,
  StopDBClusterResult,
  StopDBInstanceAutomatedBackupsReplicationMessage,
  StopDBInstanceAutomatedBackupsReplicationResult,
  StopDBInstanceMessage,
  StopDBInstanceResult,
  StorageQuotaExceededFault,
  StorageTypeNotAvailableFault,
  StorageTypeNotSupportedFault,
  SubnetAlreadyInUse,
  SubscriptionAlreadyExistFault,
  SubscriptionCategoryNotFoundFault,
  SubscriptionNotFoundFault,
  SwitchoverBlueGreenDeploymentRequest,
  SwitchoverBlueGreenDeploymentResponse,
  SwitchoverGlobalClusterMessage,
  SwitchoverGlobalClusterResult,
  SwitchoverReadReplicaMessage,
  SwitchoverReadReplicaResult,
  TagListMessage,
  TenantDatabaseAlreadyExistsFault,
  TenantDatabaseNotFoundFault,
  TenantDatabaseQuotaExceededFault,
  TenantDatabasesMessage,
  UnsupportedDBEngineVersionFault,
  VpcEncryptionControlViolationException,
} from "./schemas.js";

export const rdsService: AwsServiceDefinition = {
  service: "com.amazonaws.rds#AmazonRDSv19",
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

const rdsErrorDBClusterGroupMemberQuotaExceededFault = {
  name: "DBClusterGroupMemberQuotaExceededFault",
  code: "DBClusterGroupMemberQuotaExceeded",
  retryable: null,
  schema: DBClusterGroupMemberQuotaExceededFault,
};

const rdsErrorDBClusterGroupNotFoundFault = {
  name: "DBClusterGroupNotFoundFault",
  code: "DBClusterGroupNotFound",
  retryable: null,
  schema: DBClusterGroupNotFoundFault,
};

const rdsErrorDBClusterNotFoundFault = {
  name: "DBClusterNotFoundFault",
  code: "DBClusterNotFoundFault",
  retryable: null,
  schema: DBClusterNotFoundFault,
};

const rdsErrorInvalidDBClusterGroupStateFault = {
  name: "InvalidDBClusterGroupStateFault",
  code: "InvalidDBClusterGroupState",
  retryable: null,
  schema: InvalidDBClusterGroupStateFault,
};

const rdsErrorInvalidDBClusterStateFault = {
  name: "InvalidDBClusterStateFault",
  code: "InvalidDBClusterStateFault",
  retryable: null,
  schema: InvalidDBClusterStateFault,
};

const rdsErrorDBClusterRoleAlreadyExistsFault = {
  name: "DBClusterRoleAlreadyExistsFault",
  code: "DBClusterRoleAlreadyExists",
  retryable: null,
  schema: DBClusterRoleAlreadyExistsFault,
};

const rdsErrorDBClusterRoleQuotaExceededFault = {
  name: "DBClusterRoleQuotaExceededFault",
  code: "DBClusterRoleQuotaExceeded",
  retryable: null,
  schema: DBClusterRoleQuotaExceededFault,
};

const rdsErrorDBInstanceNotFoundFault = {
  name: "DBInstanceNotFoundFault",
  code: "DBInstanceNotFound",
  retryable: null,
  schema: DBInstanceNotFoundFault,
};

const rdsErrorDBInstanceRoleAlreadyExistsFault = {
  name: "DBInstanceRoleAlreadyExistsFault",
  code: "DBInstanceRoleAlreadyExists",
  retryable: null,
  schema: DBInstanceRoleAlreadyExistsFault,
};

const rdsErrorDBInstanceRoleQuotaExceededFault = {
  name: "DBInstanceRoleQuotaExceededFault",
  code: "DBInstanceRoleQuotaExceeded",
  retryable: null,
  schema: DBInstanceRoleQuotaExceededFault,
};

const rdsErrorInvalidDBInstanceStateFault = {
  name: "InvalidDBInstanceStateFault",
  code: "InvalidDBInstanceState",
  retryable: null,
  schema: InvalidDBInstanceStateFault,
};

const rdsErrorSourceNotFoundFault = {
  name: "SourceNotFoundFault",
  code: "SourceNotFound",
  retryable: null,
  schema: SourceNotFoundFault,
};

const rdsErrorSubscriptionNotFoundFault = {
  name: "SubscriptionNotFoundFault",
  code: "SubscriptionNotFound",
  retryable: null,
  schema: SubscriptionNotFoundFault,
};

const rdsErrorBlueGreenDeploymentNotFoundFault = {
  name: "BlueGreenDeploymentNotFoundFault",
  code: "BlueGreenDeploymentNotFoundFault",
  retryable: null,
  schema: BlueGreenDeploymentNotFoundFault,
};

const rdsErrorBranchNotFoundFault = {
  name: "BranchNotFoundFault",
  code: "BranchNotFound",
  retryable: null,
  schema: BranchNotFoundFault,
};

const rdsErrorDataGroupNotFoundFault = {
  name: "DataGroupNotFoundFault",
  code: "DataGroupNotFoundFault",
  retryable: null,
  schema: DataGroupNotFoundFault,
};

const rdsErrorDBCapacityReservationNotFoundFault = {
  name: "DBCapacityReservationNotFoundFault",
  code: "DBCapacityReservationNotFound",
  retryable: null,
  schema: DBCapacityReservationNotFoundFault,
};

const rdsErrorDBClusterGroupAutomatedBackupNotFoundFault = {
  name: "DBClusterGroupAutomatedBackupNotFoundFault",
  code: "DBClusterGroupAutomatedBackupNotFound",
  retryable: null,
  schema: DBClusterGroupAutomatedBackupNotFoundFault,
};

const rdsErrorDBClusterGroupSnapshotNotFoundFault = {
  name: "DBClusterGroupSnapshotNotFoundFault",
  code: "DBClusterGroupSnapshotNotFound",
  retryable: null,
  schema: DBClusterGroupSnapshotNotFoundFault,
};

const rdsErrorDBProxyEndpointNotFoundFault = {
  name: "DBProxyEndpointNotFoundFault",
  code: "DBProxyEndpointNotFoundFault",
  retryable: null,
  schema: DBProxyEndpointNotFoundFault,
};

const rdsErrorDBProxyNotFoundFault = {
  name: "DBProxyNotFoundFault",
  code: "DBProxyNotFoundFault",
  retryable: null,
  schema: DBProxyNotFoundFault,
};

const rdsErrorDBProxyTargetGroupNotFoundFault = {
  name: "DBProxyTargetGroupNotFoundFault",
  code: "DBProxyTargetGroupNotFoundFault",
  retryable: null,
  schema: DBProxyTargetGroupNotFoundFault,
};

const rdsErrorDBShardGroupNotFoundFault = {
  name: "DBShardGroupNotFoundFault",
  code: "DBShardGroupNotFound",
  retryable: null,
  schema: DBShardGroupNotFoundFault,
};

const rdsErrorDBSnapshotNotFoundFault = {
  name: "DBSnapshotNotFoundFault",
  code: "DBSnapshotNotFound",
  retryable: null,
  schema: DBSnapshotNotFoundFault,
};

const rdsErrorDBSnapshotTenantDatabaseNotFoundFault = {
  name: "DBSnapshotTenantDatabaseNotFoundFault",
  code: "DBSnapshotTenantDatabaseNotFoundFault",
  retryable: null,
  schema: DBSnapshotTenantDatabaseNotFoundFault,
};

const rdsErrorIntegrationNotFoundFault = {
  name: "IntegrationNotFoundFault",
  code: "IntegrationNotFoundFault",
  retryable: null,
  schema: IntegrationNotFoundFault,
};

const rdsErrorInvalidDBClusterEndpointStateFault = {
  name: "InvalidDBClusterEndpointStateFault",
  code: "InvalidDBClusterEndpointStateFault",
  retryable: null,
  schema: InvalidDBClusterEndpointStateFault,
};

const rdsErrorTenantDatabaseNotFoundFault = {
  name: "TenantDatabaseNotFoundFault",
  code: "TenantDatabaseNotFound",
  retryable: null,
  schema: TenantDatabaseNotFoundFault,
};

const rdsErrorResourceNotFoundFault = {
  name: "ResourceNotFoundFault",
  code: "ResourceNotFoundFault",
  retryable: null,
  schema: ResourceNotFoundFault,
};

const rdsErrorAuthorizationAlreadyExistsFault = {
  name: "AuthorizationAlreadyExistsFault",
  code: "AuthorizationAlreadyExists",
  retryable: null,
  schema: AuthorizationAlreadyExistsFault,
};

const rdsErrorAuthorizationQuotaExceededFault = {
  name: "AuthorizationQuotaExceededFault",
  code: "AuthorizationQuotaExceeded",
  retryable: null,
  schema: AuthorizationQuotaExceededFault,
};

const rdsErrorDBSecurityGroupNotFoundFault = {
  name: "DBSecurityGroupNotFoundFault",
  code: "DBSecurityGroupNotFound",
  retryable: null,
  schema: DBSecurityGroupNotFoundFault,
};

const rdsErrorInvalidDBSecurityGroupStateFault = {
  name: "InvalidDBSecurityGroupStateFault",
  code: "InvalidDBSecurityGroupState",
  retryable: null,
  schema: InvalidDBSecurityGroupStateFault,
};

const rdsErrorInvalidDBCapacityReservationStateFault = {
  name: "InvalidDBCapacityReservationStateFault",
  code: "InvalidDBCapacityReservationState",
  retryable: null,
  schema: InvalidDBCapacityReservationStateFault,
};

const rdsErrorExportTaskNotFoundFault = {
  name: "ExportTaskNotFoundFault",
  code: "ExportTaskNotFound",
  retryable: null,
  schema: ExportTaskNotFoundFault,
};

const rdsErrorInvalidExportTaskStateFault = {
  name: "InvalidExportTaskStateFault",
  code: "InvalidExportTaskStateFault",
  retryable: null,
  schema: InvalidExportTaskStateFault,
};

const rdsErrorDBParameterGroupAlreadyExistsFault = {
  name: "DBParameterGroupAlreadyExistsFault",
  code: "DBParameterGroupAlreadyExists",
  retryable: null,
  schema: DBParameterGroupAlreadyExistsFault,
};

const rdsErrorDBParameterGroupNotFoundFault = {
  name: "DBParameterGroupNotFoundFault",
  code: "DBParameterGroupNotFound",
  retryable: null,
  schema: DBParameterGroupNotFoundFault,
};

const rdsErrorDBParameterGroupQuotaExceededFault = {
  name: "DBParameterGroupQuotaExceededFault",
  code: "DBParameterGroupQuotaExceeded",
  retryable: null,
  schema: DBParameterGroupQuotaExceededFault,
};

const rdsErrorDBClusterSnapshotAlreadyExistsFault = {
  name: "DBClusterSnapshotAlreadyExistsFault",
  code: "DBClusterSnapshotAlreadyExistsFault",
  retryable: null,
  schema: DBClusterSnapshotAlreadyExistsFault,
};

const rdsErrorDBClusterSnapshotNotFoundFault = {
  name: "DBClusterSnapshotNotFoundFault",
  code: "DBClusterSnapshotNotFoundFault",
  retryable: null,
  schema: DBClusterSnapshotNotFoundFault,
};

const rdsErrorInvalidDBClusterSnapshotStateFault = {
  name: "InvalidDBClusterSnapshotStateFault",
  code: "InvalidDBClusterSnapshotStateFault",
  retryable: null,
  schema: InvalidDBClusterSnapshotStateFault,
};

const rdsErrorKMSKeyNotAccessibleFault = {
  name: "KMSKeyNotAccessibleFault",
  code: "KMSKeyNotAccessibleFault",
  retryable: null,
  schema: KMSKeyNotAccessibleFault,
};

const rdsErrorSnapshotQuotaExceededFault = {
  name: "SnapshotQuotaExceededFault",
  code: "SnapshotQuotaExceeded",
  retryable: null,
  schema: SnapshotQuotaExceededFault,
};

const rdsErrorCustomAvailabilityZoneNotFoundFault = {
  name: "CustomAvailabilityZoneNotFoundFault",
  code: "CustomAvailabilityZoneNotFound",
  retryable: null,
  schema: CustomAvailabilityZoneNotFoundFault,
};

const rdsErrorDBSnapshotAlreadyExistsFault = {
  name: "DBSnapshotAlreadyExistsFault",
  code: "DBSnapshotAlreadyExists",
  retryable: null,
  schema: DBSnapshotAlreadyExistsFault,
};

const rdsErrorInvalidDBSnapshotStateFault = {
  name: "InvalidDBSnapshotStateFault",
  code: "InvalidDBSnapshotState",
  retryable: null,
  schema: InvalidDBSnapshotStateFault,
};

const rdsErrorOptionGroupAlreadyExistsFault = {
  name: "OptionGroupAlreadyExistsFault",
  code: "OptionGroupAlreadyExistsFault",
  retryable: null,
  schema: OptionGroupAlreadyExistsFault,
};

const rdsErrorOptionGroupNotFoundFault = {
  name: "OptionGroupNotFoundFault",
  code: "OptionGroupNotFoundFault",
  retryable: null,
  schema: OptionGroupNotFoundFault,
};

const rdsErrorOptionGroupQuotaExceededFault = {
  name: "OptionGroupQuotaExceededFault",
  code: "OptionGroupQuotaExceededFault",
  retryable: null,
  schema: OptionGroupQuotaExceededFault,
};

const rdsErrorBlueGreenDeploymentAlreadyExistsFault = {
  name: "BlueGreenDeploymentAlreadyExistsFault",
  code: "BlueGreenDeploymentAlreadyExistsFault",
  retryable: null,
  schema: BlueGreenDeploymentAlreadyExistsFault,
};

const rdsErrorDBClusterParameterGroupNotFoundFault = {
  name: "DBClusterParameterGroupNotFoundFault",
  code: "DBClusterParameterGroupNotFound",
  retryable: null,
  schema: DBClusterParameterGroupNotFoundFault,
};

const rdsErrorDBClusterQuotaExceededFault = {
  name: "DBClusterQuotaExceededFault",
  code: "DBClusterQuotaExceededFault",
  retryable: null,
  schema: DBClusterQuotaExceededFault,
};

const rdsErrorInstanceQuotaExceededFault = {
  name: "InstanceQuotaExceededFault",
  code: "InstanceQuotaExceeded",
  retryable: null,
  schema: InstanceQuotaExceededFault,
};

const rdsErrorSourceClusterNotSupportedFault = {
  name: "SourceClusterNotSupportedFault",
  code: "SourceClusterNotSupportedFault",
  retryable: null,
  schema: SourceClusterNotSupportedFault,
};

const rdsErrorSourceDatabaseNotSupportedFault = {
  name: "SourceDatabaseNotSupportedFault",
  code: "SourceDatabaseNotSupportedFault",
  retryable: null,
  schema: SourceDatabaseNotSupportedFault,
};

const rdsErrorStorageQuotaExceededFault = {
  name: "StorageQuotaExceededFault",
  code: "StorageQuotaExceeded",
  retryable: null,
  schema: StorageQuotaExceededFault,
};

const rdsErrorBranchAlreadyExistsFault = {
  name: "BranchAlreadyExistsFault",
  code: "BranchAlreadyExists",
  retryable: null,
  schema: BranchAlreadyExistsFault,
};

const rdsErrorBranchQuotaExceededFault = {
  name: "BranchQuotaExceededFault",
  code: "BranchQuotaExceeded",
  retryable: null,
  schema: BranchQuotaExceededFault,
};

const rdsErrorInsufficientCapacityFault = {
  name: "InsufficientCapacityFault",
  code: "InsufficientCapacity",
  retryable: null,
  schema: InsufficientCapacityFault,
};

const rdsErrorInvalidBranchSourceFault = {
  name: "InvalidBranchSourceFault",
  code: "InvalidBranchSource",
  retryable: null,
  schema: InvalidBranchSourceFault,
};

const rdsErrorInvalidBranchStateFault = {
  name: "InvalidBranchStateFault",
  code: "InvalidBranchState",
  retryable: null,
  schema: InvalidBranchStateFault,
};

const rdsErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: InvalidVPCNetworkStateFault,
};

const rdsErrorCreateCustomDBEngineVersionFault = {
  name: "CreateCustomDBEngineVersionFault",
  code: "CreateCustomDBEngineVersionFault",
  retryable: null,
  schema: CreateCustomDBEngineVersionFault,
};

const rdsErrorCustomDBEngineVersionAlreadyExistsFault = {
  name: "CustomDBEngineVersionAlreadyExistsFault",
  code: "CustomDBEngineVersionAlreadyExistsFault",
  retryable: null,
  schema: CustomDBEngineVersionAlreadyExistsFault,
};

const rdsErrorCustomDBEngineVersionNotFoundFault = {
  name: "CustomDBEngineVersionNotFoundFault",
  code: "CustomDBEngineVersionNotFoundFault",
  retryable: null,
  schema: CustomDBEngineVersionNotFoundFault,
};

const rdsErrorCustomDBEngineVersionQuotaExceededFault = {
  name: "CustomDBEngineVersionQuotaExceededFault",
  code: "CustomDBEngineVersionQuotaExceededFault",
  retryable: null,
  schema: CustomDBEngineVersionQuotaExceededFault,
};

const rdsErrorEc2ImagePropertiesNotSupportedFault = {
  name: "Ec2ImagePropertiesNotSupportedFault",
  code: "Ec2ImagePropertiesNotSupportedFault",
  retryable: null,
  schema: Ec2ImagePropertiesNotSupportedFault,
};

const rdsErrorInvalidCustomDBEngineVersionStateFault = {
  name: "InvalidCustomDBEngineVersionStateFault",
  code: "InvalidCustomDBEngineVersionStateFault",
  retryable: null,
  schema: InvalidCustomDBEngineVersionStateFault,
};

const rdsErrorDBCapacityReservationAlreadyExistsFault = {
  name: "DBCapacityReservationAlreadyExistsFault",
  code: "DBCapacityReservationAlreadyExists",
  retryable: null,
  schema: DBCapacityReservationAlreadyExistsFault,
};

const rdsErrorDBCapacityReservationUnsupportedFault = {
  name: "DBCapacityReservationUnsupportedFault",
  code: "DBCapacityReservationUnsupported",
  retryable: null,
  schema: DBCapacityReservationUnsupportedFault,
};

const rdsErrorInsufficientDBInstanceCapacityFault = {
  name: "InsufficientDBInstanceCapacityFault",
  code: "InsufficientDBInstanceCapacity",
  retryable: null,
  schema: InsufficientDBInstanceCapacityFault,
};

const rdsErrorDBClusterAlreadyExistsFault = {
  name: "DBClusterAlreadyExistsFault",
  code: "DBClusterAlreadyExistsFault",
  retryable: null,
  schema: DBClusterAlreadyExistsFault,
};

const rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs = {
  name: "DBSubnetGroupDoesNotCoverEnoughAZs",
  code: "DBSubnetGroupDoesNotCoverEnoughAZs",
  retryable: null,
  schema: DBSubnetGroupDoesNotCoverEnoughAZs,
};

const rdsErrorDBSubnetGroupNotFoundFault = {
  name: "DBSubnetGroupNotFoundFault",
  code: "DBSubnetGroupNotFoundFault",
  retryable: null,
  schema: DBSubnetGroupNotFoundFault,
};

const rdsErrorDomainNotFoundFault = {
  name: "DomainNotFoundFault",
  code: "DomainNotFoundFault",
  retryable: null,
  schema: DomainNotFoundFault,
};

const rdsErrorGlobalClusterNotFoundFault = {
  name: "GlobalClusterNotFoundFault",
  code: "GlobalClusterNotFoundFault",
  retryable: null,
  schema: GlobalClusterNotFoundFault,
};

const rdsErrorInsufficientStorageClusterCapacityFault = {
  name: "InsufficientStorageClusterCapacityFault",
  code: "InsufficientStorageClusterCapacity",
  retryable: null,
  schema: InsufficientStorageClusterCapacityFault,
};

const rdsErrorInvalidDBSubnetGroupFault = {
  name: "InvalidDBSubnetGroupFault",
  code: "InvalidDBSubnetGroupFault",
  retryable: null,
  schema: InvalidDBSubnetGroupFault,
};

const rdsErrorInvalidDBSubnetGroupStateFault = {
  name: "InvalidDBSubnetGroupStateFault",
  code: "InvalidDBSubnetGroupStateFault",
  retryable: null,
  schema: InvalidDBSubnetGroupStateFault,
};

const rdsErrorInvalidGlobalClusterStateFault = {
  name: "InvalidGlobalClusterStateFault",
  code: "InvalidGlobalClusterStateFault",
  retryable: null,
  schema: InvalidGlobalClusterStateFault,
};

const rdsErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: InvalidSubnet,
};

const rdsErrorNetworkTypeNotSupported = {
  name: "NetworkTypeNotSupported",
  code: "NetworkTypeNotSupported",
  retryable: null,
  schema: NetworkTypeNotSupported,
};

const rdsErrorStorageTypeNotSupportedFault = {
  name: "StorageTypeNotSupportedFault",
  code: "StorageTypeNotSupported",
  retryable: null,
  schema: StorageTypeNotSupportedFault,
};

const rdsErrorVpcEncryptionControlViolationException = {
  name: "VpcEncryptionControlViolationException",
  code: "VpcEncryptionControlViolationException",
  retryable: null,
  schema: VpcEncryptionControlViolationException,
};

const rdsErrorDBClusterEndpointAlreadyExistsFault = {
  name: "DBClusterEndpointAlreadyExistsFault",
  code: "DBClusterEndpointAlreadyExistsFault",
  retryable: null,
  schema: DBClusterEndpointAlreadyExistsFault,
};

const rdsErrorDBClusterEndpointQuotaExceededFault = {
  name: "DBClusterEndpointQuotaExceededFault",
  code: "DBClusterEndpointQuotaExceededFault",
  retryable: null,
  schema: DBClusterEndpointQuotaExceededFault,
};

const rdsErrorDBClusterGroupAlreadyExistsFault = {
  name: "DBClusterGroupAlreadyExistsFault",
  code: "DBClusterGroupAlreadyExists",
  retryable: null,
  schema: DBClusterGroupAlreadyExistsFault,
};

const rdsErrorDBClusterGroupQuotaExceededFault = {
  name: "DBClusterGroupQuotaExceededFault",
  code: "DBClusterGroupQuotaExceeded",
  retryable: null,
  schema: DBClusterGroupQuotaExceededFault,
};

const rdsErrorInsufficientAvailableIPsInSubnetFault = {
  name: "InsufficientAvailableIPsInSubnetFault",
  code: "InsufficientAvailableIPsInSubnetFault",
  retryable: null,
  schema: InsufficientAvailableIPsInSubnetFault,
};

const rdsErrorDBClusterGroupSnapshotAlreadyExistsFault = {
  name: "DBClusterGroupSnapshotAlreadyExistsFault",
  code: "DBClusterGroupSnapshotAlreadyExists",
  retryable: null,
  schema: DBClusterGroupSnapshotAlreadyExistsFault,
};

const rdsErrorDBClusterGroupSnapshotQuotaExceededFault = {
  name: "DBClusterGroupSnapshotQuotaExceededFault",
  code: "DBClusterGroupSnapshotQuotaExceeded",
  retryable: null,
  schema: DBClusterGroupSnapshotQuotaExceededFault,
};

const rdsErrorAuthorizationNotFoundFault = {
  name: "AuthorizationNotFoundFault",
  code: "AuthorizationNotFound",
  retryable: null,
  schema: AuthorizationNotFoundFault,
};

const rdsErrorBackupPolicyNotFoundFault = {
  name: "BackupPolicyNotFoundFault",
  code: "BackupPolicyNotFoundFault",
  retryable: null,
  schema: BackupPolicyNotFoundFault,
};

const rdsErrorCertificateNotFoundFault = {
  name: "CertificateNotFoundFault",
  code: "CertificateNotFound",
  retryable: null,
  schema: CertificateNotFoundFault,
};

const rdsErrorDBInstanceAlreadyExistsFault = {
  name: "DBInstanceAlreadyExistsFault",
  code: "DBInstanceAlreadyExists",
  retryable: null,
  schema: DBInstanceAlreadyExistsFault,
};

const rdsErrorProvisionedIopsNotAvailableInAZFault = {
  name: "ProvisionedIopsNotAvailableInAZFault",
  code: "ProvisionedIopsNotAvailableInAZFault",
  retryable: null,
  schema: ProvisionedIopsNotAvailableInAZFault,
};

const rdsErrorTenantDatabaseQuotaExceededFault = {
  name: "TenantDatabaseQuotaExceededFault",
  code: "TenantDatabaseQuotaExceeded",
  retryable: null,
  schema: TenantDatabaseQuotaExceededFault,
};

const rdsErrorDBSubnetGroupNotAllowedFault = {
  name: "DBSubnetGroupNotAllowedFault",
  code: "DBSubnetGroupNotAllowedFault",
  retryable: null,
  schema: DBSubnetGroupNotAllowedFault,
};

const rdsErrorDBProxyAlreadyExistsFault = {
  name: "DBProxyAlreadyExistsFault",
  code: "DBProxyAlreadyExistsFault",
  retryable: null,
  schema: DBProxyAlreadyExistsFault,
};

const rdsErrorDBProxyQuotaExceededFault = {
  name: "DBProxyQuotaExceededFault",
  code: "DBProxyQuotaExceededFault",
  retryable: null,
  schema: DBProxyQuotaExceededFault,
};

const rdsErrorDBProxyEndpointAlreadyExistsFault = {
  name: "DBProxyEndpointAlreadyExistsFault",
  code: "DBProxyEndpointAlreadyExistsFault",
  retryable: null,
  schema: DBProxyEndpointAlreadyExistsFault,
};

const rdsErrorDBProxyEndpointQuotaExceededFault = {
  name: "DBProxyEndpointQuotaExceededFault",
  code: "DBProxyEndpointQuotaExceededFault",
  retryable: null,
  schema: DBProxyEndpointQuotaExceededFault,
};

const rdsErrorInvalidDBProxyStateFault = {
  name: "InvalidDBProxyStateFault",
  code: "InvalidDBProxyStateFault",
  retryable: null,
  schema: InvalidDBProxyStateFault,
};

const rdsErrorDBSecurityGroupAlreadyExistsFault = {
  name: "DBSecurityGroupAlreadyExistsFault",
  code: "DBSecurityGroupAlreadyExists",
  retryable: null,
  schema: DBSecurityGroupAlreadyExistsFault,
};

const rdsErrorDBSecurityGroupNotSupportedFault = {
  name: "DBSecurityGroupNotSupportedFault",
  code: "DBSecurityGroupNotSupported",
  retryable: null,
  schema: DBSecurityGroupNotSupportedFault,
};

const rdsErrorDBSecurityGroupQuotaExceededFault = {
  name: "DBSecurityGroupQuotaExceededFault",
  code: "QuotaExceeded.DBSecurityGroup",
  retryable: null,
  schema: DBSecurityGroupQuotaExceededFault,
};

const rdsErrorDBShardGroupAlreadyExistsFault = {
  name: "DBShardGroupAlreadyExistsFault",
  code: "DBShardGroupAlreadyExists",
  retryable: null,
  schema: DBShardGroupAlreadyExistsFault,
};

const rdsErrorMaxDBShardGroupLimitReached = {
  name: "MaxDBShardGroupLimitReached",
  code: "MaxDBShardGroupLimitReached",
  retryable: null,
  schema: MaxDBShardGroupLimitReached,
};

const rdsErrorUnsupportedDBEngineVersionFault = {
  name: "UnsupportedDBEngineVersionFault",
  code: "UnsupportedDBEngineVersion",
  retryable: null,
  schema: UnsupportedDBEngineVersionFault,
};

const rdsErrorDBSubnetGroupAlreadyExistsFault = {
  name: "DBSubnetGroupAlreadyExistsFault",
  code: "DBSubnetGroupAlreadyExists",
  retryable: null,
  schema: DBSubnetGroupAlreadyExistsFault,
};

const rdsErrorDBSubnetGroupQuotaExceededFault = {
  name: "DBSubnetGroupQuotaExceededFault",
  code: "DBSubnetGroupQuotaExceeded",
  retryable: null,
  schema: DBSubnetGroupQuotaExceededFault,
};

const rdsErrorDBSubnetQuotaExceededFault = {
  name: "DBSubnetQuotaExceededFault",
  code: "DBSubnetQuotaExceededFault",
  retryable: null,
  schema: DBSubnetQuotaExceededFault,
};

const rdsErrorDataGroupEndpointAlreadyExistsFault = {
  name: "DataGroupEndpointAlreadyExistsFault",
  code: "DataGroupEndpointAlreadyExistsFault",
  retryable: null,
  schema: DataGroupEndpointAlreadyExistsFault,
};

const rdsErrorDataGroupEndpointNameRequiredFault = {
  name: "DataGroupEndpointNameRequiredFault",
  code: "DataGroupEndpointNameRequiredFault",
  retryable: null,
  schema: DataGroupEndpointNameRequiredFault,
};

const rdsErrorDataGroupEndpointQuotaExceededFault = {
  name: "DataGroupEndpointQuotaExceededFault",
  code: "DataGroupEndpointQuotaExceededFault",
  retryable: null,
  schema: DataGroupEndpointQuotaExceededFault,
};

const rdsErrorDataGroupNameInUseFault = {
  name: "DataGroupNameInUseFault",
  code: "DataGroupNameInUseFault",
  retryable: null,
  schema: DataGroupNameInUseFault,
};

const rdsErrorDataGroupQuotaExceededFault = {
  name: "DataGroupQuotaExceededFault",
  code: "DataGroupQuotaExceededFault",
  retryable: null,
  schema: DataGroupQuotaExceededFault,
};

const rdsErrorEventSubscriptionQuotaExceededFault = {
  name: "EventSubscriptionQuotaExceededFault",
  code: "EventSubscriptionQuotaExceeded",
  retryable: null,
  schema: EventSubscriptionQuotaExceededFault,
};

const rdsErrorSNSInvalidTopicFault = {
  name: "SNSInvalidTopicFault",
  code: "SNSInvalidTopic",
  retryable: null,
  schema: SNSInvalidTopicFault,
};

const rdsErrorSNSNoAuthorizationFault = {
  name: "SNSNoAuthorizationFault",
  code: "SNSNoAuthorization",
  retryable: null,
  schema: SNSNoAuthorizationFault,
};

const rdsErrorSNSTopicArnNotFoundFault = {
  name: "SNSTopicArnNotFoundFault",
  code: "SNSTopicArnNotFound",
  retryable: null,
  schema: SNSTopicArnNotFoundFault,
};

const rdsErrorSubscriptionAlreadyExistFault = {
  name: "SubscriptionAlreadyExistFault",
  code: "SubscriptionAlreadyExist",
  retryable: null,
  schema: SubscriptionAlreadyExistFault,
};

const rdsErrorSubscriptionCategoryNotFoundFault = {
  name: "SubscriptionCategoryNotFoundFault",
  code: "SubscriptionCategoryNotFound",
  retryable: null,
  schema: SubscriptionCategoryNotFoundFault,
};

const rdsErrorGlobalClusterAlreadyExistsFault = {
  name: "GlobalClusterAlreadyExistsFault",
  code: "GlobalClusterAlreadyExistsFault",
  retryable: null,
  schema: GlobalClusterAlreadyExistsFault,
};

const rdsErrorGlobalClusterQuotaExceededFault = {
  name: "GlobalClusterQuotaExceededFault",
  code: "GlobalClusterQuotaExceededFault",
  retryable: null,
  schema: GlobalClusterQuotaExceededFault,
};

const rdsErrorInvalidDBShardGroupStateFault = {
  name: "InvalidDBShardGroupStateFault",
  code: "InvalidDBShardGroupState",
  retryable: null,
  schema: InvalidDBShardGroupStateFault,
};

const rdsErrorIntegrationAlreadyExistsFault = {
  name: "IntegrationAlreadyExistsFault",
  code: "IntegrationAlreadyExistsFault",
  retryable: null,
  schema: IntegrationAlreadyExistsFault,
};

const rdsErrorIntegrationConflictOperationFault = {
  name: "IntegrationConflictOperationFault",
  code: "IntegrationConflictOperationFault",
  retryable: null,
  schema: IntegrationConflictOperationFault,
};

const rdsErrorIntegrationQuotaExceededFault = {
  name: "IntegrationQuotaExceededFault",
  code: "IntegrationQuotaExceededFault",
  retryable: null,
  schema: IntegrationQuotaExceededFault,
};

const rdsErrorTenantDatabaseAlreadyExistsFault = {
  name: "TenantDatabaseAlreadyExistsFault",
  code: "TenantDatabaseAlreadyExists",
  retryable: null,
  schema: TenantDatabaseAlreadyExistsFault,
};

const rdsErrorInvalidBlueGreenDeploymentStateFault = {
  name: "InvalidBlueGreenDeploymentStateFault",
  code: "InvalidBlueGreenDeploymentStateFault",
  retryable: null,
  schema: InvalidBlueGreenDeploymentStateFault,
};

const rdsErrorDBClusterAutomatedBackupQuotaExceededFault = {
  name: "DBClusterAutomatedBackupQuotaExceededFault",
  code: "DBClusterAutomatedBackupQuotaExceededFault",
  retryable: null,
  schema: DBClusterAutomatedBackupQuotaExceededFault,
};

const rdsErrorDBClusterAutomatedBackupNotFoundFault = {
  name: "DBClusterAutomatedBackupNotFoundFault",
  code: "DBClusterAutomatedBackupNotFoundFault",
  retryable: null,
  schema: DBClusterAutomatedBackupNotFoundFault,
};

const rdsErrorInvalidDBClusterAutomatedBackupStateFault = {
  name: "InvalidDBClusterAutomatedBackupStateFault",
  code: "InvalidDBClusterAutomatedBackupStateFault",
  retryable: null,
  schema: InvalidDBClusterAutomatedBackupStateFault,
};

const rdsErrorDBClusterEndpointNotFoundFault = {
  name: "DBClusterEndpointNotFoundFault",
  code: "DBClusterEndpointNotFoundFault",
  retryable: null,
  schema: DBClusterEndpointNotFoundFault,
};

const rdsErrorInvalidDBClusterGroupAutomatedBackupStateFault = {
  name: "InvalidDBClusterGroupAutomatedBackupStateFault",
  code: "InvalidDBClusterGroupAutomatedBackupState",
  retryable: null,
  schema: InvalidDBClusterGroupAutomatedBackupStateFault,
};

const rdsErrorInvalidDBClusterGroupSnapshotStateFault = {
  name: "InvalidDBClusterGroupSnapshotStateFault",
  code: "InvalidDBClusterGroupSnapshotState",
  retryable: null,
  schema: InvalidDBClusterGroupSnapshotStateFault,
};

const rdsErrorInvalidDBParameterGroupStateFault = {
  name: "InvalidDBParameterGroupStateFault",
  code: "InvalidDBParameterGroupState",
  retryable: null,
  schema: InvalidDBParameterGroupStateFault,
};

const rdsErrorDBInstanceAutomatedBackupQuotaExceededFault = {
  name: "DBInstanceAutomatedBackupQuotaExceededFault",
  code: "DBInstanceAutomatedBackupQuotaExceeded",
  retryable: null,
  schema: DBInstanceAutomatedBackupQuotaExceededFault,
};

const rdsErrorDBInstanceAutomatedBackupNotFoundFault = {
  name: "DBInstanceAutomatedBackupNotFoundFault",
  code: "DBInstanceAutomatedBackupNotFound",
  retryable: null,
  schema: DBInstanceAutomatedBackupNotFoundFault,
};

const rdsErrorInvalidDBInstanceAutomatedBackupStateFault = {
  name: "InvalidDBInstanceAutomatedBackupStateFault",
  code: "InvalidDBInstanceAutomatedBackupState",
  retryable: null,
  schema: InvalidDBInstanceAutomatedBackupStateFault,
};

const rdsErrorInvalidDBProxyEndpointStateFault = {
  name: "InvalidDBProxyEndpointStateFault",
  code: "InvalidDBProxyEndpointStateFault",
  retryable: null,
  schema: InvalidDBProxyEndpointStateFault,
};

const rdsErrorInvalidDBSubnetStateFault = {
  name: "InvalidDBSubnetStateFault",
  code: "InvalidDBSubnetStateFault",
  retryable: null,
  schema: InvalidDBSubnetStateFault,
};

const rdsErrorInvalidDataGroupStateFault = {
  name: "InvalidDataGroupStateFault",
  code: "InvalidDataGroupStateFault",
  retryable: null,
  schema: InvalidDataGroupStateFault,
};

const rdsErrorInvalidEventSubscriptionStateFault = {
  name: "InvalidEventSubscriptionStateFault",
  code: "InvalidEventSubscriptionState",
  retryable: null,
  schema: InvalidEventSubscriptionStateFault,
};

const rdsErrorInvalidIntegrationStateFault = {
  name: "InvalidIntegrationStateFault",
  code: "InvalidIntegrationStateFault",
  retryable: null,
  schema: InvalidIntegrationStateFault,
};

const rdsErrorInvalidOptionGroupStateFault = {
  name: "InvalidOptionGroupStateFault",
  code: "InvalidOptionGroupStateFault",
  retryable: null,
  schema: InvalidOptionGroupStateFault,
};

const rdsErrorDBProxyTargetNotFoundFault = {
  name: "DBProxyTargetNotFoundFault",
  code: "DBProxyTargetNotFoundFault",
  retryable: null,
  schema: DBProxyTargetNotFoundFault,
};

const rdsErrorDBClusterBacktrackNotFoundFault = {
  name: "DBClusterBacktrackNotFoundFault",
  code: "DBClusterBacktrackNotFoundFault",
  retryable: null,
  schema: DBClusterBacktrackNotFoundFault,
};

const rdsErrorDBClusterSnapshotDataGroupNotFoundFault = {
  name: "DBClusterSnapshotDataGroupNotFoundFault",
  code: "DBClusterSnapshotDataGroupNotFoundFault",
  retryable: null,
  schema: DBClusterSnapshotDataGroupNotFoundFault,
};

const rdsErrorDBInstanceNotReadyFault = {
  name: "DBInstanceNotReadyFault",
  code: "DBInstanceNotReady",
  retryable: null,
  schema: DBInstanceNotReadyFault,
};

const rdsErrorDataGroupRestoreWindowNotFoundFault = {
  name: "DataGroupRestoreWindowNotFoundFault",
  code: "DataGroupRestoreWindowNotFoundFault",
  retryable: null,
  schema: DataGroupRestoreWindowNotFoundFault,
};

const rdsErrorReservedDBInstanceNotFoundFault = {
  name: "ReservedDBInstanceNotFoundFault",
  code: "ReservedDBInstanceNotFound",
  retryable: null,
  schema: ReservedDBInstanceNotFoundFault,
};

const rdsErrorReservedDBInstancesOfferingNotFoundFault = {
  name: "ReservedDBInstancesOfferingNotFoundFault",
  code: "ReservedDBInstancesOfferingNotFound",
  retryable: null,
  schema: ReservedDBInstancesOfferingNotFoundFault,
};

const rdsErrorInvalidResourceStateFault = {
  name: "InvalidResourceStateFault",
  code: "InvalidResourceStateFault",
  retryable: null,
  schema: InvalidResourceStateFault,
};

const rdsErrorDBLogFileNotFoundFault = {
  name: "DBLogFileNotFoundFault",
  code: "DBLogFileNotFoundFault",
  retryable: null,
  schema: DBLogFileNotFoundFault,
};

const rdsErrorInvalidDBClusterCapacityFault = {
  name: "InvalidDBClusterCapacityFault",
  code: "InvalidDBClusterCapacityFault",
  retryable: null,
  schema: InvalidDBClusterCapacityFault,
};

const rdsErrorStorageTypeNotAvailableFault = {
  name: "StorageTypeNotAvailableFault",
  code: "StorageTypeNotAvailableFault",
  retryable: null,
  schema: StorageTypeNotAvailableFault,
};

const rdsErrorSharedSnapshotQuotaExceededFault = {
  name: "SharedSnapshotQuotaExceededFault",
  code: "SharedSnapshotQuotaExceeded",
  retryable: null,
  schema: SharedSnapshotQuotaExceededFault,
};

const rdsErrorDBUpgradeDependencyFailureFault = {
  name: "DBUpgradeDependencyFailureFault",
  code: "DBUpgradeDependencyFailure",
  retryable: null,
  schema: DBUpgradeDependencyFailureFault,
};

const rdsErrorSubnetAlreadyInUse = {
  name: "SubnetAlreadyInUse",
  code: "SubnetAlreadyInUse",
  retryable: null,
  schema: SubnetAlreadyInUse,
};

const rdsErrorReservedDBInstanceAlreadyExistsFault = {
  name: "ReservedDBInstanceAlreadyExistsFault",
  code: "ReservedDBInstanceAlreadyExists",
  retryable: null,
  schema: ReservedDBInstanceAlreadyExistsFault,
};

const rdsErrorReservedDBInstanceQuotaExceededFault = {
  name: "ReservedDBInstanceQuotaExceededFault",
  code: "ReservedDBInstanceQuotaExceeded",
  retryable: null,
  schema: ReservedDBInstanceQuotaExceededFault,
};

const rdsErrorDBProxyTargetAlreadyRegisteredFault = {
  name: "DBProxyTargetAlreadyRegisteredFault",
  code: "DBProxyTargetAlreadyRegisteredFault",
  retryable: null,
  schema: DBProxyTargetAlreadyRegisteredFault,
};

const rdsErrorDBClusterRoleNotFoundFault = {
  name: "DBClusterRoleNotFoundFault",
  code: "DBClusterRoleNotFound",
  retryable: null,
  schema: DBClusterRoleNotFoundFault,
};

const rdsErrorDBInstanceRoleNotFoundFault = {
  name: "DBInstanceRoleNotFoundFault",
  code: "DBInstanceRoleNotFound",
  retryable: null,
  schema: DBInstanceRoleNotFoundFault,
};

const rdsErrorInvalidS3BucketFault = {
  name: "InvalidS3BucketFault",
  code: "InvalidS3BucketFault",
  retryable: null,
  schema: InvalidS3BucketFault,
};

const rdsErrorInsufficientDBClusterCapacityFault = {
  name: "InsufficientDBClusterCapacityFault",
  code: "InsufficientDBClusterCapacityFault",
  retryable: null,
  schema: InsufficientDBClusterCapacityFault,
};

const rdsErrorInvalidRestoreFault = {
  name: "InvalidRestoreFault",
  code: "InvalidRestoreFault",
  retryable: null,
  schema: InvalidRestoreFault,
};

const rdsErrorPointInTimeRestoreNotEnabledFault = {
  name: "PointInTimeRestoreNotEnabledFault",
  code: "PointInTimeRestoreNotEnabled",
  retryable: null,
  schema: PointInTimeRestoreNotEnabledFault,
};

const rdsErrorExportTaskAlreadyExistsFault = {
  name: "ExportTaskAlreadyExistsFault",
  code: "ExportTaskAlreadyExists",
  retryable: null,
  schema: ExportTaskAlreadyExistsFault,
};

const rdsErrorIamRoleMissingPermissionsFault = {
  name: "IamRoleMissingPermissionsFault",
  code: "IamRoleMissingPermissions",
  retryable: null,
  schema: IamRoleMissingPermissionsFault,
};

const rdsErrorIamRoleNotFoundFault = {
  name: "IamRoleNotFoundFault",
  code: "IamRoleNotFound",
  retryable: null,
  schema: IamRoleNotFoundFault,
};

const rdsErrorInvalidExportOnlyFault = {
  name: "InvalidExportOnlyFault",
  code: "InvalidExportOnly",
  retryable: null,
  schema: InvalidExportOnlyFault,
};

const rdsErrorInvalidExportSourceStateFault = {
  name: "InvalidExportSourceStateFault",
  code: "InvalidExportSourceState",
  retryable: null,
  schema: InvalidExportSourceStateFault,
};

const addDBClusterToDBClusterGroupOperation = () =>
  queryOperation({
    name: "AddDBClusterToDBClusterGroup",
    input: AddDBClusterToDBClusterGroupMessage,
    output: Void,
    errors: [
      rdsErrorDBClusterGroupMemberQuotaExceededFault,
      rdsErrorDBClusterGroupNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterGroupStateFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const addRoleToDBClusterOperation = () =>
  queryOperation({
    name: "AddRoleToDBCluster",
    input: AddRoleToDBClusterMessage,
    output: Void,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterRoleAlreadyExistsFault,
      rdsErrorDBClusterRoleQuotaExceededFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const addRoleToDBInstanceOperation = () =>
  queryOperation({
    name: "AddRoleToDBInstance",
    input: AddRoleToDBInstanceMessage,
    output: Void,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBInstanceRoleAlreadyExistsFault,
      rdsErrorDBInstanceRoleQuotaExceededFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const addSourceIdentifierToSubscriptionOperation = () =>
  queryOperation({
    name: "AddSourceIdentifierToSubscription",
    input: AddSourceIdentifierToSubscriptionMessage,
    output: AddSourceIdentifierToSubscriptionResult,
    errors: [rdsErrorSourceNotFoundFault, rdsErrorSubscriptionNotFoundFault],
  } as const);

const addTagsToResourceOperation = () =>
  queryOperation({
    name: "AddTagsToResource",
    input: AddTagsToResourceMessage,
    output: Void,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorBranchNotFoundFault,
      rdsErrorDataGroupNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBClusterGroupAutomatedBackupNotFoundFault,
      rdsErrorDBClusterGroupNotFoundFault,
      rdsErrorDBClusterGroupSnapshotNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBProxyEndpointNotFoundFault,
      rdsErrorDBProxyNotFoundFault,
      rdsErrorDBProxyTargetGroupNotFoundFault,
      rdsErrorDBShardGroupNotFoundFault,
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorDBSnapshotTenantDatabaseNotFoundFault,
      rdsErrorIntegrationNotFoundFault,
      rdsErrorInvalidDBClusterEndpointStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorTenantDatabaseNotFoundFault,
    ],
  } as const);

const applyPendingMaintenanceActionOperation = () =>
  queryOperation({
    name: "ApplyPendingMaintenanceAction",
    input: ApplyPendingMaintenanceActionMessage,
    output: ApplyPendingMaintenanceActionResult,
    errors: [
      rdsErrorInvalidDBClusterGroupStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorResourceNotFoundFault,
    ],
  } as const);

const authorizeDBSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "AuthorizeDBSecurityGroupIngress",
    input: AuthorizeDBSecurityGroupIngressMessage,
    output: AuthorizeDBSecurityGroupIngressResult,
    errors: [
      rdsErrorAuthorizationAlreadyExistsFault,
      rdsErrorAuthorizationQuotaExceededFault,
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorInvalidDBSecurityGroupStateFault,
    ],
  } as const);

const backtrackDBClusterOperation = () =>
  queryOperation({
    name: "BacktrackDBCluster",
    input: BacktrackDBClusterMessage,
    output: DBClusterBacktrack1,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const cancelDBCapacityReservationOperation = () =>
  queryOperation({
    name: "CancelDBCapacityReservation",
    input: CancelDBCapacityReservationRequest,
    output: CancelDBCapacityReservationResponse,
    errors: [
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
    ],
  } as const);

const cancelExportTaskOperation = () =>
  queryOperation({
    name: "CancelExportTask",
    input: CancelExportTaskMessage,
    output: ExportTask1,
    errors: [
      rdsErrorExportTaskNotFoundFault,
      rdsErrorInvalidExportTaskStateFault,
    ],
  } as const);

const copyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CopyDBClusterParameterGroup",
    input: CopyDBClusterParameterGroupMessage,
    output: CopyDBClusterParameterGroupResult,
    errors: [
      rdsErrorDBParameterGroupAlreadyExistsFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const copyDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CopyDBClusterSnapshot",
    input: CopyDBClusterSnapshotMessage,
    output: CopyDBClusterSnapshotResult,
    errors: [
      rdsErrorDBClusterSnapshotAlreadyExistsFault,
      rdsErrorDBClusterSnapshotNotFoundFault,
      rdsErrorInvalidDBClusterSnapshotStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const copyDBParameterGroupOperation = () =>
  queryOperation({
    name: "CopyDBParameterGroup",
    input: CopyDBParameterGroupMessage,
    output: CopyDBParameterGroupResult,
    errors: [
      rdsErrorDBParameterGroupAlreadyExistsFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const copyDBSnapshotOperation = () =>
  queryOperation({
    name: "CopyDBSnapshot",
    input: CopyDBSnapshotMessage,
    output: CopyDBSnapshotResult,
    errors: [
      rdsErrorCustomAvailabilityZoneNotFoundFault,
      rdsErrorDBSnapshotAlreadyExistsFault,
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorInvalidDBSnapshotStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const copyOptionGroupOperation = () =>
  queryOperation({
    name: "CopyOptionGroup",
    input: CopyOptionGroupMessage,
    output: CopyOptionGroupResult,
    errors: [
      rdsErrorOptionGroupAlreadyExistsFault,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorOptionGroupQuotaExceededFault,
    ],
  } as const);

const createBlueGreenDeploymentOperation = () =>
  queryOperation({
    name: "CreateBlueGreenDeployment",
    input: CreateBlueGreenDeploymentRequest,
    output: CreateBlueGreenDeploymentResponse,
    errors: [
      rdsErrorBlueGreenDeploymentAlreadyExistsFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterParameterGroupNotFoundFault,
      rdsErrorDBClusterQuotaExceededFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInstanceQuotaExceededFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorSourceClusterNotSupportedFault,
      rdsErrorSourceDatabaseNotSupportedFault,
      rdsErrorStorageQuotaExceededFault,
    ],
  } as const);

const createBranchOperation = () =>
  queryOperation({
    name: "CreateBranch",
    input: CreateBranchMessage,
    output: CreateBranchResult,
    errors: [
      rdsErrorBranchAlreadyExistsFault,
      rdsErrorBranchNotFoundFault,
      rdsErrorBranchQuotaExceededFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInsufficientCapacityFault,
      rdsErrorInvalidBranchSourceFault,
      rdsErrorInvalidBranchStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidVPCNetworkStateFault,
    ],
  } as const);

const createCustomDBEngineVersionOperation = () =>
  queryOperation({
    name: "CreateCustomDBEngineVersion",
    input: CreateCustomDBEngineVersionMessage,
    output: DBEngineVersion1,
    errors: [
      rdsErrorCreateCustomDBEngineVersionFault,
      rdsErrorCustomDBEngineVersionAlreadyExistsFault,
      rdsErrorCustomDBEngineVersionNotFoundFault,
      rdsErrorCustomDBEngineVersionQuotaExceededFault,
      rdsErrorEc2ImagePropertiesNotSupportedFault,
      rdsErrorInvalidCustomDBEngineVersionStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const createDBCapacityReservationOperation = () =>
  queryOperation({
    name: "CreateDBCapacityReservation",
    input: CreateDBCapacityReservationRequest,
    output: CreateDBCapacityReservationResponse,
    errors: [
      rdsErrorDBCapacityReservationAlreadyExistsFault,
      rdsErrorDBCapacityReservationUnsupportedFault,
      rdsErrorInstanceQuotaExceededFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
    ],
  } as const);

const createDBClusterOperation = () =>
  queryOperation({
    name: "CreateDBCluster",
    input: CreateDBClusterMessage,
    output: CreateDBClusterResult,
    errors: [
      rdsErrorDBClusterAlreadyExistsFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterParameterGroupNotFoundFault,
      rdsErrorDBClusterQuotaExceededFault,
      rdsErrorDBClusterRoleQuotaExceededFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorGlobalClusterNotFoundFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInsufficientStorageClusterCapacityFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidDBSubnetGroupFault,
      rdsErrorInvalidDBSubnetGroupStateFault,
      rdsErrorInvalidGlobalClusterStateFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const createDBClusterEndpointOperation = () =>
  queryOperation({
    name: "CreateDBClusterEndpoint",
    input: CreateDBClusterEndpointMessage,
    output: DBClusterEndpoint1,
    errors: [
      rdsErrorDBClusterEndpointAlreadyExistsFault,
      rdsErrorDBClusterEndpointQuotaExceededFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const createDBClusterGroupOperation = () =>
  queryOperation({
    name: "CreateDBClusterGroup",
    input: CreateDBClusterGroupMessage,
    output: CreateDBClusterGroupResult,
    errors: [
      rdsErrorDBClusterGroupAlreadyExistsFault,
      rdsErrorDBClusterGroupQuotaExceededFault,
      rdsErrorInsufficientAvailableIPsInSubnetFault,
      rdsErrorInvalidSubnet,
    ],
  } as const);

const createDBClusterGroupSnapshotOperation = () =>
  queryOperation({
    name: "CreateDBClusterGroupSnapshot",
    input: CreateDBClusterGroupSnapshotMessage,
    output: CreateDBClusterGroupSnapshotResult,
    errors: [
      rdsErrorDBClusterGroupNotFoundFault,
      rdsErrorDBClusterGroupSnapshotAlreadyExistsFault,
      rdsErrorDBClusterGroupSnapshotQuotaExceededFault,
      rdsErrorInvalidDBClusterGroupStateFault,
    ],
  } as const);

const createDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CreateDBClusterParameterGroup",
    input: CreateDBClusterParameterGroupMessage,
    output: CreateDBClusterParameterGroupResult,
    errors: [
      rdsErrorDBParameterGroupAlreadyExistsFault,
      rdsErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "CreateDBClusterSnapshot",
    input: CreateDBClusterSnapshotMessage,
    output: CreateDBClusterSnapshotResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterSnapshotAlreadyExistsFault,
      rdsErrorInvalidDBClusterSnapshotStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const createDBInstanceOperation = () =>
  queryOperation({
    name: "CreateDBInstance",
    input: CreateDBInstanceMessage,
    output: CreateDBInstanceResult,
    errors: [
      rdsErrorAuthorizationNotFoundFault,
      rdsErrorBackupPolicyNotFoundFault,
      rdsErrorCertificateNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceAlreadyExistsFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorInstanceQuotaExceededFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorProvisionedIopsNotAvailableInAZFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorTenantDatabaseQuotaExceededFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const createDBInstanceReadReplicaOperation = () =>
  queryOperation({
    name: "CreateDBInstanceReadReplica",
    input: CreateDBInstanceReadReplicaMessage,
    output: CreateDBInstanceReadReplicaResult,
    errors: [
      rdsErrorCertificateNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceAlreadyExistsFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotAllowedFault,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorInstanceQuotaExceededFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidDBSubnetGroupFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorProvisionedIopsNotAvailableInAZFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorTenantDatabaseQuotaExceededFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const createDBParameterGroupOperation = () =>
  queryOperation({
    name: "CreateDBParameterGroup",
    input: CreateDBParameterGroupMessage,
    output: CreateDBParameterGroupResult,
    errors: [
      rdsErrorDBParameterGroupAlreadyExistsFault,
      rdsErrorDBParameterGroupQuotaExceededFault,
    ],
  } as const);

const createDBProxyOperation = () =>
  queryOperation({
    name: "CreateDBProxy",
    input: CreateDBProxyRequest,
    output: CreateDBProxyResponse,
    errors: [
      rdsErrorDBProxyAlreadyExistsFault,
      rdsErrorDBProxyQuotaExceededFault,
      rdsErrorInvalidSubnet,
    ],
  } as const);

const createDBProxyEndpointOperation = () =>
  queryOperation({
    name: "CreateDBProxyEndpoint",
    input: CreateDBProxyEndpointRequest,
    output: CreateDBProxyEndpointResponse,
    errors: [
      rdsErrorDBProxyEndpointAlreadyExistsFault,
      rdsErrorDBProxyEndpointQuotaExceededFault,
      rdsErrorDBProxyNotFoundFault,
      rdsErrorInvalidDBProxyStateFault,
      rdsErrorInvalidSubnet,
    ],
  } as const);

const createDBSecurityGroupOperation = () =>
  queryOperation({
    name: "CreateDBSecurityGroup",
    input: CreateDBSecurityGroupMessage,
    output: CreateDBSecurityGroupResult,
    errors: [
      rdsErrorDBSecurityGroupAlreadyExistsFault,
      rdsErrorDBSecurityGroupNotSupportedFault,
      rdsErrorDBSecurityGroupQuotaExceededFault,
    ],
  } as const);

const createDBShardGroupOperation = () =>
  queryOperation({
    name: "CreateDBShardGroup",
    input: CreateDBShardGroupMessage,
    output: DBShardGroup1,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBShardGroupAlreadyExistsFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorMaxDBShardGroupLimitReached,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorUnsupportedDBEngineVersionFault,
    ],
  } as const);

const createDBSnapshotOperation = () =>
  queryOperation({
    name: "CreateDBSnapshot",
    input: CreateDBSnapshotMessage,
    output: CreateDBSnapshotResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBSnapshotAlreadyExistsFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const createDBSubnetGroupOperation = () =>
  queryOperation({
    name: "CreateDBSubnetGroup",
    input: CreateDBSubnetGroupMessage,
    output: CreateDBSubnetGroupResult,
    errors: [
      rdsErrorDBSubnetGroupAlreadyExistsFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupQuotaExceededFault,
      rdsErrorDBSubnetQuotaExceededFault,
      rdsErrorInvalidSubnet,
    ],
  } as const);

const createDataGroupOperation = () =>
  queryOperation({
    name: "CreateDataGroup",
    input: CreateDataGroupMessage,
    output: CreateDataGroupResult,
    errors: [
      rdsErrorDataGroupEndpointAlreadyExistsFault,
      rdsErrorDataGroupEndpointNameRequiredFault,
      rdsErrorDataGroupEndpointQuotaExceededFault,
      rdsErrorDataGroupNameInUseFault,
      rdsErrorDataGroupQuotaExceededFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const createEventSubscriptionOperation = () =>
  queryOperation({
    name: "CreateEventSubscription",
    input: CreateEventSubscriptionMessage,
    output: CreateEventSubscriptionResult,
    errors: [
      rdsErrorEventSubscriptionQuotaExceededFault,
      rdsErrorSNSInvalidTopicFault,
      rdsErrorSNSNoAuthorizationFault,
      rdsErrorSNSTopicArnNotFoundFault,
      rdsErrorSourceNotFoundFault,
      rdsErrorSubscriptionAlreadyExistFault,
      rdsErrorSubscriptionCategoryNotFoundFault,
    ],
  } as const);

const createGlobalClusterOperation = () =>
  queryOperation({
    name: "CreateGlobalCluster",
    input: CreateGlobalClusterMessage,
    output: CreateGlobalClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorGlobalClusterAlreadyExistsFault,
      rdsErrorGlobalClusterQuotaExceededFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBShardGroupStateFault,
      rdsErrorResourceNotFoundFault,
    ],
  } as const);

const createIntegrationOperation = () =>
  queryOperation({
    name: "CreateIntegration",
    input: CreateIntegrationMessage,
    output: Integration1,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorIntegrationAlreadyExistsFault,
      rdsErrorIntegrationConflictOperationFault,
      rdsErrorIntegrationQuotaExceededFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const createOptionGroupOperation = () =>
  queryOperation({
    name: "CreateOptionGroup",
    input: CreateOptionGroupMessage,
    output: CreateOptionGroupResult,
    errors: [
      rdsErrorOptionGroupAlreadyExistsFault,
      rdsErrorOptionGroupQuotaExceededFault,
    ],
  } as const);

const createTenantDatabaseOperation = () =>
  queryOperation({
    name: "CreateTenantDatabase",
    input: CreateTenantDatabaseMessage,
    output: CreateTenantDatabaseResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorTenantDatabaseAlreadyExistsFault,
      rdsErrorTenantDatabaseQuotaExceededFault,
    ],
  } as const);

const deleteBlueGreenDeploymentOperation = () =>
  queryOperation({
    name: "DeleteBlueGreenDeployment",
    input: DeleteBlueGreenDeploymentRequest,
    output: DeleteBlueGreenDeploymentResponse,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorInvalidBlueGreenDeploymentStateFault,
    ],
  } as const);

const deleteBranchOperation = () =>
  queryOperation({
    name: "DeleteBranch",
    input: DeleteBranchMessage,
    output: DeleteBranchResult,
    errors: [
      rdsErrorBranchNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidBranchStateFault,
    ],
  } as const);

const deleteCustomDBEngineVersionOperation = () =>
  queryOperation({
    name: "DeleteCustomDBEngineVersion",
    input: DeleteCustomDBEngineVersionMessage,
    output: DBEngineVersion1,
    errors: [
      rdsErrorCustomDBEngineVersionNotFoundFault,
      rdsErrorInvalidCustomDBEngineVersionStateFault,
    ],
  } as const);

const deleteDBClusterOperation = () =>
  queryOperation({
    name: "DeleteDBCluster",
    input: DeleteDBClusterMessage,
    output: DeleteDBClusterResult,
    errors: [
      rdsErrorDBClusterAutomatedBackupQuotaExceededFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterSnapshotAlreadyExistsFault,
      rdsErrorInvalidDBClusterSnapshotStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidGlobalClusterStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const deleteDBClusterAutomatedBackupOperation = () =>
  queryOperation({
    name: "DeleteDBClusterAutomatedBackup",
    input: DeleteDBClusterAutomatedBackupMessage,
    output: DeleteDBClusterAutomatedBackupResult,
    errors: [
      rdsErrorDBClusterAutomatedBackupNotFoundFault,
      rdsErrorInvalidDBClusterAutomatedBackupStateFault,
    ],
  } as const);

const deleteDBClusterEndpointOperation = () =>
  queryOperation({
    name: "DeleteDBClusterEndpoint",
    input: DeleteDBClusterEndpointMessage,
    output: DBClusterEndpoint1,
    errors: [
      rdsErrorDBClusterEndpointNotFoundFault,
      rdsErrorInvalidDBClusterEndpointStateFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const deleteDBClusterGroupOperation = () =>
  queryOperation({
    name: "DeleteDBClusterGroup",
    input: DeleteDBClusterGroupMessage,
    output: DeleteDBClusterGroupResult,
    errors: [
      rdsErrorDBClusterGroupNotFoundFault,
      rdsErrorInvalidDBClusterGroupStateFault,
    ],
  } as const);

const deleteDBClusterGroupAutomatedBackupOperation = () =>
  queryOperation({
    name: "DeleteDBClusterGroupAutomatedBackup",
    input: DeleteDBClusterGroupAutomatedBackupMessage,
    output: DeleteDBClusterGroupAutomatedBackupResult,
    errors: [
      rdsErrorDBClusterGroupAutomatedBackupNotFoundFault,
      rdsErrorInvalidDBClusterGroupAutomatedBackupStateFault,
    ],
  } as const);

const deleteDBClusterGroupSnapshotOperation = () =>
  queryOperation({
    name: "DeleteDBClusterGroupSnapshot",
    input: DeleteDBClusterGroupSnapshotMessage,
    output: DeleteDBClusterGroupSnapshotResult,
    errors: [
      rdsErrorDBClusterGroupSnapshotNotFoundFault,
      rdsErrorInvalidDBClusterGroupSnapshotStateFault,
    ],
  } as const);

const deleteDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteDBClusterParameterGroup",
    input: DeleteDBClusterParameterGroupMessage,
    output: Void,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBClusterSnapshotOperation = () =>
  queryOperation({
    name: "DeleteDBClusterSnapshot",
    input: DeleteDBClusterSnapshotMessage,
    output: DeleteDBClusterSnapshotResult,
    errors: [
      rdsErrorDBClusterSnapshotNotFoundFault,
      rdsErrorInvalidDBClusterSnapshotStateFault,
    ],
  } as const);

const deleteDBInstanceOperation = () =>
  queryOperation({
    name: "DeleteDBInstance",
    input: DeleteDBInstanceMessage,
    output: DeleteDBInstanceResult,
    errors: [
      rdsErrorDBInstanceAutomatedBackupQuotaExceededFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBSnapshotAlreadyExistsFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const deleteDBInstanceAutomatedBackupOperation = () =>
  queryOperation({
    name: "DeleteDBInstanceAutomatedBackup",
    input: DeleteDBInstanceAutomatedBackupMessage,
    output: DeleteDBInstanceAutomatedBackupResult,
    errors: [
      rdsErrorDBInstanceAutomatedBackupNotFoundFault,
      rdsErrorInvalidDBInstanceAutomatedBackupStateFault,
    ],
  } as const);

const deleteDBParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteDBParameterGroup",
    input: DeleteDBParameterGroupMessage,
    output: Void,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const deleteDBProxyOperation = () =>
  queryOperation({
    name: "DeleteDBProxy",
    input: DeleteDBProxyRequest,
    output: DeleteDBProxyResponse,
    errors: [rdsErrorDBProxyNotFoundFault, rdsErrorInvalidDBProxyStateFault],
  } as const);

const deleteDBProxyEndpointOperation = () =>
  queryOperation({
    name: "DeleteDBProxyEndpoint",
    input: DeleteDBProxyEndpointRequest,
    output: DeleteDBProxyEndpointResponse,
    errors: [
      rdsErrorDBProxyEndpointNotFoundFault,
      rdsErrorInvalidDBProxyEndpointStateFault,
    ],
  } as const);

const deleteDBSecurityGroupOperation = () =>
  queryOperation({
    name: "DeleteDBSecurityGroup",
    input: DeleteDBSecurityGroupMessage,
    output: Void,
    errors: [
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorInvalidDBSecurityGroupStateFault,
    ],
  } as const);

const deleteDBShardGroupOperation = () =>
  queryOperation({
    name: "DeleteDBShardGroup",
    input: DeleteDBShardGroupMessage,
    output: DBShardGroup1,
    errors: [
      rdsErrorDBShardGroupNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBShardGroupStateFault,
    ],
  } as const);

const deleteDBSnapshotOperation = () =>
  queryOperation({
    name: "DeleteDBSnapshot",
    input: DeleteDBSnapshotMessage,
    output: DeleteDBSnapshotResult,
    errors: [
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorInvalidDBSnapshotStateFault,
    ],
  } as const);

const deleteDBSubnetGroupOperation = () =>
  queryOperation({
    name: "DeleteDBSubnetGroup",
    input: DeleteDBSubnetGroupMessage,
    output: Void,
    errors: [
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorInvalidDBSubnetGroupStateFault,
      rdsErrorInvalidDBSubnetStateFault,
    ],
  } as const);

const deleteDataGroupOperation = () =>
  queryOperation({
    name: "DeleteDataGroup",
    input: DeleteDataGroupMessage,
    output: DeleteDataGroupResult,
    errors: [
      rdsErrorDataGroupNotFoundFault,
      rdsErrorInvalidDataGroupStateFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const deleteEventSubscriptionOperation = () =>
  queryOperation({
    name: "DeleteEventSubscription",
    input: DeleteEventSubscriptionMessage,
    output: DeleteEventSubscriptionResult,
    errors: [
      rdsErrorInvalidEventSubscriptionStateFault,
      rdsErrorSubscriptionNotFoundFault,
    ],
  } as const);

const deleteGlobalClusterOperation = () =>
  queryOperation({
    name: "DeleteGlobalCluster",
    input: DeleteGlobalClusterMessage,
    output: DeleteGlobalClusterResult,
    errors: [
      rdsErrorGlobalClusterNotFoundFault,
      rdsErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const deleteIntegrationOperation = () =>
  queryOperation({
    name: "DeleteIntegration",
    input: DeleteIntegrationMessage,
    output: Integration1,
    errors: [
      rdsErrorIntegrationConflictOperationFault,
      rdsErrorIntegrationNotFoundFault,
      rdsErrorInvalidIntegrationStateFault,
    ],
  } as const);

const deleteOptionGroupOperation = () =>
  queryOperation({
    name: "DeleteOptionGroup",
    input: DeleteOptionGroupMessage,
    output: Void,
    errors: [
      rdsErrorInvalidOptionGroupStateFault,
      rdsErrorOptionGroupNotFoundFault,
    ],
  } as const);

const deleteTenantDatabaseOperation = () =>
  queryOperation({
    name: "DeleteTenantDatabase",
    input: DeleteTenantDatabaseMessage,
    output: DeleteTenantDatabaseResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBSnapshotAlreadyExistsFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorTenantDatabaseNotFoundFault,
    ],
  } as const);

const deregisterDBProxyTargetsOperation = () =>
  queryOperation({
    name: "DeregisterDBProxyTargets",
    input: DeregisterDBProxyTargetsRequest,
    output: DeregisterDBProxyTargetsResponse,
    errors: [
      rdsErrorDBProxyNotFoundFault,
      rdsErrorDBProxyTargetGroupNotFoundFault,
      rdsErrorDBProxyTargetNotFoundFault,
      rdsErrorInvalidDBProxyStateFault,
    ],
  } as const);

const describeAccountAttributesOperation = () =>
  queryOperation({
    name: "DescribeAccountAttributes",
    input: DescribeAccountAttributesMessage,
    output: AccountAttributesMessage,
    errors: [],
  } as const);

const describeBlueGreenDeploymentsOperation = () =>
  queryOperation({
    name: "DescribeBlueGreenDeployments",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeBlueGreenDeploymentsRequest,
    output: DescribeBlueGreenDeploymentsResponse,
    errors: [rdsErrorBlueGreenDeploymentNotFoundFault],
  } as const);

const describeBranchesOperation = () =>
  queryOperation({
    name: "DescribeBranches",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeBranchesMessage,
    output: DescribeBranchesResponse,
    errors: [rdsErrorBranchNotFoundFault, rdsErrorDBClusterNotFoundFault],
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
    errors: [rdsErrorCertificateNotFoundFault],
  } as const);

const describeDBCapacityReservationsOperation = () =>
  queryOperation({
    name: "DescribeDBCapacityReservations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBCapacityReservationsRequest,
    output: DescribeDBCapacityReservationsResponse,
    errors: [rdsErrorDBCapacityReservationNotFoundFault],
  } as const);

const describeDBClusterAutomatedBackupsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterAutomatedBackups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterAutomatedBackupsMessage,
    output: DBClusterAutomatedBackupMessage,
    errors: [rdsErrorDBClusterAutomatedBackupNotFoundFault],
  } as const);

const describeDBClusterBacktracksOperation = () =>
  queryOperation({
    name: "DescribeDBClusterBacktracks",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterBacktracksMessage,
    output: DBClusterBacktrackMessage,
    errors: [
      rdsErrorDBClusterBacktrackNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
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
    errors: [rdsErrorDBClusterNotFoundFault],
  } as const);

const describeDBClusterGroupAutomatedBackupMembersOperation = () =>
  queryOperation({
    name: "DescribeDBClusterGroupAutomatedBackupMembers",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterGroupAutomatedBackupMembersMessage,
    output: DescribeDBClusterGroupAutomatedBackupMembersResponse,
    errors: [rdsErrorDBClusterGroupAutomatedBackupNotFoundFault],
  } as const);

const describeDBClusterGroupAutomatedBackupsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterGroupAutomatedBackups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterGroupAutomatedBackupsMessage,
    output: DescribeDBClusterGroupAutomatedBackupsResponse,
    errors: [rdsErrorDBClusterGroupAutomatedBackupNotFoundFault],
  } as const);

const describeDBClusterGroupSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterGroupSnapshots",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterGroupSnapshotsMessage,
    output: DescribeDBClusterGroupSnapshotsResponse,
    errors: [rdsErrorDBClusterGroupSnapshotNotFoundFault],
  } as const);

const describeDBClusterGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterGroupsMessage,
    output: DescribeDBClusterGroupsResponse,
    errors: [rdsErrorDBClusterGroupNotFoundFault],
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
    errors: [rdsErrorDBParameterGroupNotFoundFault],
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
    errors: [rdsErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBClusterSnapshotAttributesOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshotAttributes",
    input: DescribeDBClusterSnapshotAttributesMessage,
    output: DescribeDBClusterSnapshotAttributesResult,
    errors: [rdsErrorDBClusterSnapshotNotFoundFault],
  } as const);

const describeDBClusterSnapshotDataGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBClusterSnapshotDataGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBClusterSnapshotDataGroupsMessage,
    output: DescribeDBClusterSnapshotDataGroupsResponse,
    errors: [
      rdsErrorDBClusterSnapshotDataGroupNotFoundFault,
      rdsErrorDBClusterSnapshotNotFoundFault,
    ],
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
    errors: [rdsErrorDBClusterSnapshotNotFoundFault],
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
    errors: [rdsErrorDBClusterNotFoundFault],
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

const describeDBInstanceAutomatedBackupsOperation = () =>
  queryOperation({
    name: "DescribeDBInstanceAutomatedBackups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBInstanceAutomatedBackupsMessage,
    output: DBInstanceAutomatedBackupMessage,
    errors: [rdsErrorDBInstanceAutomatedBackupNotFoundFault],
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
    errors: [rdsErrorDBInstanceNotFoundFault],
  } as const);

const describeDBLogFilesOperation = () =>
  queryOperation({
    name: "DescribeDBLogFiles",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBLogFilesMessage,
    output: DescribeDBLogFilesResponse,
    errors: [rdsErrorDBInstanceNotFoundFault, rdsErrorDBInstanceNotReadyFault],
  } as const);

const describeDBMajorEngineVersionsOperation = () =>
  queryOperation({
    name: "DescribeDBMajorEngineVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBMajorEngineVersionsRequest,
    output: DescribeDBMajorEngineVersionsResponse,
    errors: [],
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
    errors: [rdsErrorDBParameterGroupNotFoundFault],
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
    errors: [rdsErrorDBParameterGroupNotFoundFault],
  } as const);

const describeDBProxiesOperation = () =>
  queryOperation({
    name: "DescribeDBProxies",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBProxiesRequest,
    output: DescribeDBProxiesResponse,
    errors: [rdsErrorDBProxyNotFoundFault],
  } as const);

const describeDBProxyEndpointsOperation = () =>
  queryOperation({
    name: "DescribeDBProxyEndpoints",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBProxyEndpointsRequest,
    output: DescribeDBProxyEndpointsResponse,
    errors: [
      rdsErrorDBProxyEndpointNotFoundFault,
      rdsErrorDBProxyNotFoundFault,
    ],
  } as const);

const describeDBProxyTargetGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBProxyTargetGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBProxyTargetGroupsRequest,
    output: DescribeDBProxyTargetGroupsResponse,
    errors: [
      rdsErrorDBProxyNotFoundFault,
      rdsErrorDBProxyTargetGroupNotFoundFault,
      rdsErrorInvalidDBProxyStateFault,
    ],
  } as const);

const describeDBProxyTargetsOperation = () =>
  queryOperation({
    name: "DescribeDBProxyTargets",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBProxyTargetsRequest,
    output: DescribeDBProxyTargetsResponse,
    errors: [
      rdsErrorDBProxyNotFoundFault,
      rdsErrorDBProxyTargetGroupNotFoundFault,
      rdsErrorDBProxyTargetNotFoundFault,
      rdsErrorInvalidDBProxyStateFault,
    ],
  } as const);

const describeDBRecommendationsOperation = () =>
  queryOperation({
    name: "DescribeDBRecommendations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBRecommendationsMessage,
    output: DBRecommendationsMessage,
    errors: [],
  } as const);

const describeDBSecurityGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBSecurityGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBSecurityGroupsMessage,
    output: DBSecurityGroupMessage,
    errors: [rdsErrorDBSecurityGroupNotFoundFault],
  } as const);

const describeDBShardGroupsOperation = () =>
  queryOperation({
    name: "DescribeDBShardGroups",
    input: DescribeDBShardGroupsMessage,
    output: DescribeDBShardGroupsResponse,
    errors: [rdsErrorDBClusterNotFoundFault, rdsErrorDBShardGroupNotFoundFault],
  } as const);

const describeDBSnapshotAttributesOperation = () =>
  queryOperation({
    name: "DescribeDBSnapshotAttributes",
    input: DescribeDBSnapshotAttributesMessage,
    output: DescribeDBSnapshotAttributesResult,
    errors: [rdsErrorDBSnapshotNotFoundFault],
  } as const);

const describeDBSnapshotTenantDatabasesOperation = () =>
  queryOperation({
    name: "DescribeDBSnapshotTenantDatabases",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBSnapshotTenantDatabasesMessage,
    output: DBSnapshotTenantDatabasesMessage,
    errors: [rdsErrorDBSnapshotNotFoundFault],
  } as const);

const describeDBSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeDBSnapshots",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDBSnapshotsMessage,
    output: DBSnapshotMessage,
    errors: [rdsErrorDBSnapshotNotFoundFault],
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
    errors: [rdsErrorDBSubnetGroupNotFoundFault],
  } as const);

const describeDataGroupRestoreWindowsOperation = () =>
  queryOperation({
    name: "DescribeDataGroupRestoreWindows",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDataGroupRestoreWindowsMessage,
    output: DescribeDataGroupRestoreWindowsResponse,
    errors: [
      rdsErrorDataGroupRestoreWindowNotFoundFault,
      rdsErrorDBClusterAutomatedBackupNotFoundFault,
    ],
  } as const);

const describeDataGroupsOperation = () =>
  queryOperation({
    name: "DescribeDataGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeDataGroupsMessage,
    output: DescribeDataGroupsResponse,
    errors: [rdsErrorDataGroupNotFoundFault, rdsErrorDBClusterNotFoundFault],
  } as const);

const describeEngineDefaultClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeEngineDefaultClusterParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "EngineDefaults.Marker",
    },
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
    errors: [rdsErrorSubscriptionNotFoundFault],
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

const describeExportTasksOperation = () =>
  queryOperation({
    name: "DescribeExportTasks",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeExportTasksMessage,
    output: ExportTasksMessage,
    errors: [rdsErrorExportTaskNotFoundFault],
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
    errors: [rdsErrorGlobalClusterNotFoundFault],
  } as const);

const describeIntegrationsOperation = () =>
  queryOperation({
    name: "DescribeIntegrations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeIntegrationsMessage,
    output: DescribeIntegrationsResponse,
    errors: [rdsErrorIntegrationNotFoundFault],
  } as const);

const describeOptionGroupOptionsOperation = () =>
  queryOperation({
    name: "DescribeOptionGroupOptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeOptionGroupOptionsMessage,
    output: OptionGroupOptionsMessage,
    errors: [],
  } as const);

const describeOptionGroupsOperation = () =>
  queryOperation({
    name: "DescribeOptionGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeOptionGroupsMessage,
    output: OptionGroups,
    errors: [rdsErrorOptionGroupNotFoundFault],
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
    errors: [rdsErrorResourceNotFoundFault],
  } as const);

const describeReservedDBInstancesOperation = () =>
  queryOperation({
    name: "DescribeReservedDBInstances",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeReservedDBInstancesMessage,
    output: ReservedDBInstanceMessage,
    errors: [rdsErrorReservedDBInstanceNotFoundFault],
  } as const);

const describeReservedDBInstancesOfferingsOperation = () =>
  queryOperation({
    name: "DescribeReservedDBInstancesOfferings",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeReservedDBInstancesOfferingsMessage,
    output: ReservedDBInstancesOfferingMessage,
    errors: [rdsErrorReservedDBInstancesOfferingNotFoundFault],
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

const describeSourceRegionsOperation = () =>
  queryOperation({
    name: "DescribeSourceRegions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeSourceRegionsMessage,
    output: SourceRegionMessage,
    errors: [],
  } as const);

const describeTenantDatabasesOperation = () =>
  queryOperation({
    name: "DescribeTenantDatabases",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DescribeTenantDatabasesMessage,
    output: TenantDatabasesMessage,
    errors: [rdsErrorDBInstanceNotFoundFault],
  } as const);

const describeValidDBInstanceModificationsOperation = () =>
  queryOperation({
    name: "DescribeValidDBInstanceModifications",
    input: DescribeValidDBInstanceModificationsMessage,
    output: DescribeValidDBInstanceModificationsResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const disableHttpEndpointOperation = () =>
  queryOperation({
    name: "DisableHttpEndpoint",
    input: DisableHttpEndpointRequest,
    output: DisableHttpEndpointResponse,
    errors: [rdsErrorInvalidResourceStateFault, rdsErrorResourceNotFoundFault],
  } as const);

const downloadDBLogFilePortionOperation = () =>
  queryOperation({
    name: "DownloadDBLogFilePortion",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: DownloadDBLogFilePortionMessage,
    output: DownloadDBLogFilePortionDetails,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBInstanceNotReadyFault,
      rdsErrorDBLogFileNotFoundFault,
    ],
  } as const);

const enableHttpEndpointOperation = () =>
  queryOperation({
    name: "EnableHttpEndpoint",
    input: EnableHttpEndpointRequest,
    output: EnableHttpEndpointResponse,
    errors: [rdsErrorInvalidResourceStateFault, rdsErrorResourceNotFoundFault],
  } as const);

const failoverDBClusterOperation = () =>
  queryOperation({
    name: "FailoverDBCluster",
    input: FailoverDBClusterMessage,
    output: FailoverDBClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const failoverGlobalClusterOperation = () =>
  queryOperation({
    name: "FailoverGlobalCluster",
    input: FailoverGlobalClusterMessage,
    output: FailoverGlobalClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorGlobalClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const listTagsForResourceOperation = () =>
  queryOperation({
    name: "ListTagsForResource",
    input: ListTagsForResourceMessage,
    output: TagListMessage,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorBranchNotFoundFault,
      rdsErrorDataGroupNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBClusterGroupAutomatedBackupNotFoundFault,
      rdsErrorDBClusterGroupNotFoundFault,
      rdsErrorDBClusterGroupSnapshotNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBProxyEndpointNotFoundFault,
      rdsErrorDBProxyNotFoundFault,
      rdsErrorDBProxyTargetGroupNotFoundFault,
      rdsErrorDBShardGroupNotFoundFault,
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorDBSnapshotTenantDatabaseNotFoundFault,
      rdsErrorIntegrationNotFoundFault,
      rdsErrorTenantDatabaseNotFoundFault,
    ],
  } as const);

const modifyActivityStreamOperation = () =>
  queryOperation({
    name: "ModifyActivityStream",
    input: ModifyActivityStreamRequest,
    output: ModifyActivityStreamResponse,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorResourceNotFoundFault,
    ],
  } as const);

const modifyCertificatesOperation = () =>
  queryOperation({
    name: "ModifyCertificates",
    input: ModifyCertificatesMessage,
    output: ModifyCertificatesResult,
    errors: [rdsErrorCertificateNotFoundFault],
  } as const);

const modifyCurrentDBClusterCapacityOperation = () =>
  queryOperation({
    name: "ModifyCurrentDBClusterCapacity",
    input: ModifyCurrentDBClusterCapacityMessage,
    output: DBClusterCapacityInfo,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterCapacityFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const modifyCustomDBEngineVersionOperation = () =>
  queryOperation({
    name: "ModifyCustomDBEngineVersion",
    input: ModifyCustomDBEngineVersionMessage,
    output: DBEngineVersion1,
    errors: [
      rdsErrorCustomDBEngineVersionNotFoundFault,
      rdsErrorInvalidCustomDBEngineVersionStateFault,
    ],
  } as const);

const modifyDBCapacityReservationOperation = () =>
  queryOperation({
    name: "ModifyDBCapacityReservation",
    input: ModifyDBCapacityReservationRequest,
    output: ModifyDBCapacityReservationResponse,
    errors: [
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorInstanceQuotaExceededFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
    ],
  } as const);

const modifyDBClusterOperation = () =>
  queryOperation({
    name: "ModifyDBCluster",
    input: ModifyDBClusterMessage,
    output: ModifyDBClusterResult,
    errors: [
      rdsErrorDBClusterAlreadyExistsFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterParameterGroupNotFoundFault,
      rdsErrorDBInstanceAlreadyExistsFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidDBSecurityGroupStateFault,
      rdsErrorInvalidDBSubnetGroupStateFault,
      rdsErrorInvalidGlobalClusterStateFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotAvailableFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const modifyDBClusterEndpointOperation = () =>
  queryOperation({
    name: "ModifyDBClusterEndpoint",
    input: ModifyDBClusterEndpointMessage,
    output: DBClusterEndpoint1,
    errors: [
      rdsErrorDBClusterEndpointNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBClusterEndpointStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const modifyDBClusterGroupOperation = () =>
  queryOperation({
    name: "ModifyDBClusterGroup",
    input: ModifyDBClusterGroupMessage,
    output: ModifyDBClusterGroupResult,
    errors: [
      rdsErrorDBClusterGroupAlreadyExistsFault,
      rdsErrorDBClusterGroupNotFoundFault,
      rdsErrorInsufficientAvailableIPsInSubnetFault,
      rdsErrorInvalidDBClusterGroupStateFault,
      rdsErrorInvalidSubnet,
    ],
  } as const);

const modifyDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ModifyDBClusterParameterGroup",
    input: ModifyDBClusterParameterGroupMessage,
    output: DBClusterParameterGroupNameMessage,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBClusterSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifyDBClusterSnapshotAttribute",
    input: ModifyDBClusterSnapshotAttributeMessage,
    output: ModifyDBClusterSnapshotAttributeResult,
    errors: [
      rdsErrorDBClusterSnapshotNotFoundFault,
      rdsErrorInvalidDBClusterSnapshotStateFault,
      rdsErrorSharedSnapshotQuotaExceededFault,
    ],
  } as const);

const modifyDBInstanceOperation = () =>
  queryOperation({
    name: "ModifyDBInstance",
    input: ModifyDBInstanceMessage,
    output: ModifyDBInstanceResult,
    errors: [
      rdsErrorAuthorizationNotFoundFault,
      rdsErrorBackupPolicyNotFoundFault,
      rdsErrorCertificateNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBInstanceAlreadyExistsFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorDBUpgradeDependencyFailureFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidDBSecurityGroupStateFault,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorProvisionedIopsNotAvailableInAZFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorTenantDatabaseQuotaExceededFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const modifyDBParameterGroupOperation = () =>
  queryOperation({
    name: "ModifyDBParameterGroup",
    input: ModifyDBParameterGroupMessage,
    output: DBParameterGroupNameMessage,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const modifyDBProxyOperation = () =>
  queryOperation({
    name: "ModifyDBProxy",
    input: ModifyDBProxyRequest,
    output: ModifyDBProxyResponse,
    errors: [
      rdsErrorDBProxyAlreadyExistsFault,
      rdsErrorDBProxyNotFoundFault,
      rdsErrorInvalidDBProxyStateFault,
    ],
  } as const);

const modifyDBProxyEndpointOperation = () =>
  queryOperation({
    name: "ModifyDBProxyEndpoint",
    input: ModifyDBProxyEndpointRequest,
    output: ModifyDBProxyEndpointResponse,
    errors: [
      rdsErrorDBProxyEndpointAlreadyExistsFault,
      rdsErrorDBProxyEndpointNotFoundFault,
      rdsErrorInvalidDBProxyEndpointStateFault,
      rdsErrorInvalidDBProxyStateFault,
    ],
  } as const);

const modifyDBProxyTargetGroupOperation = () =>
  queryOperation({
    name: "ModifyDBProxyTargetGroup",
    input: ModifyDBProxyTargetGroupRequest,
    output: ModifyDBProxyTargetGroupResponse,
    errors: [
      rdsErrorDBProxyNotFoundFault,
      rdsErrorDBProxyTargetGroupNotFoundFault,
      rdsErrorInvalidDBProxyStateFault,
    ],
  } as const);

const modifyDBRecommendationOperation = () =>
  queryOperation({
    name: "ModifyDBRecommendation",
    input: ModifyDBRecommendationMessage,
    output: DBRecommendationMessage,
    errors: [],
  } as const);

const modifyDBShardGroupOperation = () =>
  queryOperation({
    name: "ModifyDBShardGroup",
    input: ModifyDBShardGroupMessage,
    output: DBShardGroup1,
    errors: [
      rdsErrorDBShardGroupAlreadyExistsFault,
      rdsErrorDBShardGroupNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const modifyDBSnapshotOperation = () =>
  queryOperation({
    name: "ModifyDBSnapshot",
    input: ModifyDBSnapshotMessage,
    output: ModifyDBSnapshotResult,
    errors: [
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorInvalidDBSnapshotStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const modifyDBSnapshotAttributeOperation = () =>
  queryOperation({
    name: "ModifyDBSnapshotAttribute",
    input: ModifyDBSnapshotAttributeMessage,
    output: ModifyDBSnapshotAttributeResult,
    errors: [
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorInvalidDBSnapshotStateFault,
      rdsErrorSharedSnapshotQuotaExceededFault,
    ],
  } as const);

const modifyDBSubnetGroupOperation = () =>
  queryOperation({
    name: "ModifyDBSubnetGroup",
    input: ModifyDBSubnetGroupMessage,
    output: ModifyDBSubnetGroupResult,
    errors: [
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDBSubnetQuotaExceededFault,
      rdsErrorInvalidDBSubnetGroupStateFault,
      rdsErrorInvalidSubnet,
      rdsErrorSubnetAlreadyInUse,
    ],
  } as const);

const modifyDataGroupOperation = () =>
  queryOperation({
    name: "ModifyDataGroup",
    input: ModifyDataGroupMessage,
    output: ModifyDataGroupResult,
    errors: [
      rdsErrorDataGroupEndpointAlreadyExistsFault,
      rdsErrorDataGroupEndpointNameRequiredFault,
      rdsErrorDataGroupEndpointQuotaExceededFault,
      rdsErrorDataGroupNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDataGroupStateFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const modifyEventSubscriptionOperation = () =>
  queryOperation({
    name: "ModifyEventSubscription",
    input: ModifyEventSubscriptionMessage,
    output: ModifyEventSubscriptionResult,
    errors: [
      rdsErrorEventSubscriptionQuotaExceededFault,
      rdsErrorSNSInvalidTopicFault,
      rdsErrorSNSNoAuthorizationFault,
      rdsErrorSNSTopicArnNotFoundFault,
      rdsErrorSubscriptionCategoryNotFoundFault,
      rdsErrorSubscriptionNotFoundFault,
    ],
  } as const);

const modifyGlobalClusterOperation = () =>
  queryOperation({
    name: "ModifyGlobalCluster",
    input: ModifyGlobalClusterMessage,
    output: ModifyGlobalClusterResult,
    errors: [
      rdsErrorGlobalClusterAlreadyExistsFault,
      rdsErrorGlobalClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const modifyIntegrationOperation = () =>
  queryOperation({
    name: "ModifyIntegration",
    input: ModifyIntegrationMessage,
    output: Integration1,
    errors: [
      rdsErrorIntegrationConflictOperationFault,
      rdsErrorIntegrationNotFoundFault,
      rdsErrorInvalidIntegrationStateFault,
    ],
  } as const);

const modifyOptionGroupOperation = () =>
  queryOperation({
    name: "ModifyOptionGroup",
    input: ModifyOptionGroupMessage,
    output: ModifyOptionGroupResult,
    errors: [
      rdsErrorInvalidOptionGroupStateFault,
      rdsErrorOptionGroupNotFoundFault,
    ],
  } as const);

const modifyTenantDatabaseOperation = () =>
  queryOperation({
    name: "ModifyTenantDatabase",
    input: ModifyTenantDatabaseMessage,
    output: ModifyTenantDatabaseResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorTenantDatabaseAlreadyExistsFault,
      rdsErrorTenantDatabaseNotFoundFault,
    ],
  } as const);

const moveDataGroupOperation = () =>
  queryOperation({
    name: "MoveDataGroup",
    input: MoveDataGroupMessage,
    output: MoveDataGroupResult,
    errors: [
      rdsErrorDataGroupEndpointQuotaExceededFault,
      rdsErrorDataGroupNameInUseFault,
      rdsErrorDataGroupNotFoundFault,
      rdsErrorDataGroupQuotaExceededFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDataGroupStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const promoteReadReplicaOperation = () =>
  queryOperation({
    name: "PromoteReadReplica",
    input: PromoteReadReplicaMessage,
    output: PromoteReadReplicaResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const promoteReadReplicaDBClusterOperation = () =>
  queryOperation({
    name: "PromoteReadReplicaDBCluster",
    input: PromoteReadReplicaDBClusterMessage,
    output: PromoteReadReplicaDBClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const purchaseReservedDBInstancesOfferingOperation = () =>
  queryOperation({
    name: "PurchaseReservedDBInstancesOffering",
    input: PurchaseReservedDBInstancesOfferingMessage,
    output: PurchaseReservedDBInstancesOfferingResult,
    errors: [
      rdsErrorReservedDBInstanceAlreadyExistsFault,
      rdsErrorReservedDBInstanceQuotaExceededFault,
      rdsErrorReservedDBInstancesOfferingNotFoundFault,
    ],
  } as const);

const rebootDBClusterOperation = () =>
  queryOperation({
    name: "RebootDBCluster",
    input: RebootDBClusterMessage,
    output: RebootDBClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const rebootDBInstanceOperation = () =>
  queryOperation({
    name: "RebootDBInstance",
    input: RebootDBInstanceMessage,
    output: RebootDBInstanceResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const rebootDBShardGroupOperation = () =>
  queryOperation({
    name: "RebootDBShardGroup",
    input: RebootDBShardGroupMessage,
    output: DBShardGroup1,
    errors: [
      rdsErrorDBShardGroupNotFoundFault,
      rdsErrorInvalidDBShardGroupStateFault,
    ],
  } as const);

const registerDBProxyTargetsOperation = () =>
  queryOperation({
    name: "RegisterDBProxyTargets",
    input: RegisterDBProxyTargetsRequest,
    output: RegisterDBProxyTargetsResponse,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBProxyNotFoundFault,
      rdsErrorDBProxyTargetAlreadyRegisteredFault,
      rdsErrorDBProxyTargetGroupNotFoundFault,
      rdsErrorInsufficientAvailableIPsInSubnetFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidDBProxyStateFault,
    ],
  } as const);

const removeDBClusterFromDBClusterGroupOperation = () =>
  queryOperation({
    name: "RemoveDBClusterFromDBClusterGroup",
    input: RemoveDBClusterFromDBClusterGroupMessage,
    output: Void,
    errors: [
      rdsErrorDBClusterGroupNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterGroupStateFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const removeFromGlobalClusterOperation = () =>
  queryOperation({
    name: "RemoveFromGlobalCluster",
    input: RemoveFromGlobalClusterMessage,
    output: RemoveFromGlobalClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorGlobalClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const removeRoleFromDBClusterOperation = () =>
  queryOperation({
    name: "RemoveRoleFromDBCluster",
    input: RemoveRoleFromDBClusterMessage,
    output: Void,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterRoleNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
    ],
  } as const);

const removeRoleFromDBInstanceOperation = () =>
  queryOperation({
    name: "RemoveRoleFromDBInstance",
    input: RemoveRoleFromDBInstanceMessage,
    output: Void,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBInstanceRoleNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const removeSourceIdentifierFromSubscriptionOperation = () =>
  queryOperation({
    name: "RemoveSourceIdentifierFromSubscription",
    input: RemoveSourceIdentifierFromSubscriptionMessage,
    output: RemoveSourceIdentifierFromSubscriptionResult,
    errors: [rdsErrorSourceNotFoundFault, rdsErrorSubscriptionNotFoundFault],
  } as const);

const removeTagsFromResourceOperation = () =>
  queryOperation({
    name: "RemoveTagsFromResource",
    input: RemoveTagsFromResourceMessage,
    output: Void,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorBranchNotFoundFault,
      rdsErrorDataGroupNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBClusterGroupAutomatedBackupNotFoundFault,
      rdsErrorDBClusterGroupNotFoundFault,
      rdsErrorDBClusterGroupSnapshotNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBProxyEndpointNotFoundFault,
      rdsErrorDBProxyNotFoundFault,
      rdsErrorDBProxyTargetGroupNotFoundFault,
      rdsErrorDBShardGroupNotFoundFault,
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorDBSnapshotTenantDatabaseNotFoundFault,
      rdsErrorIntegrationNotFoundFault,
      rdsErrorInvalidDBClusterEndpointStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorTenantDatabaseNotFoundFault,
    ],
  } as const);

const resetDBClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ResetDBClusterParameterGroup",
    input: ResetDBClusterParameterGroupMessage,
    output: DBClusterParameterGroupNameMessage,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const resetDBParameterGroupOperation = () =>
  queryOperation({
    name: "ResetDBParameterGroup",
    input: ResetDBParameterGroupMessage,
    output: DBParameterGroupNameMessage,
    errors: [
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorInvalidDBParameterGroupStateFault,
    ],
  } as const);

const restoreDBClusterFromS3Operation = () =>
  queryOperation({
    name: "RestoreDBClusterFromS3",
    input: RestoreDBClusterFromS3Message,
    output: RestoreDBClusterFromS3Result,
    errors: [
      rdsErrorDBClusterAlreadyExistsFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterParameterGroupNotFoundFault,
      rdsErrorDBClusterQuotaExceededFault,
      rdsErrorDBClusterRoleQuotaExceededFault,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorInsufficientStorageClusterCapacityFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBSubnetGroupStateFault,
      rdsErrorInvalidS3BucketFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
    ],
  } as const);

const restoreDBClusterFromSnapshotOperation = () =>
  queryOperation({
    name: "RestoreDBClusterFromSnapshot",
    input: RestoreDBClusterFromSnapshotMessage,
    output: RestoreDBClusterFromSnapshotResult,
    errors: [
      rdsErrorDBClusterAlreadyExistsFault,
      rdsErrorDBClusterParameterGroupNotFoundFault,
      rdsErrorDBClusterQuotaExceededFault,
      rdsErrorDBClusterRoleQuotaExceededFault,
      rdsErrorDBClusterSnapshotNotFoundFault,
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorInsufficientDBClusterCapacityFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInsufficientStorageClusterCapacityFault,
      rdsErrorInvalidDBClusterSnapshotStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidDBSnapshotStateFault,
      rdsErrorInvalidRestoreFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const restoreDBClusterGroupFromSnapshotOperation = () =>
  queryOperation({
    name: "RestoreDBClusterGroupFromSnapshot",
    input: RestoreDBClusterGroupFromSnapshotMessage,
    output: RestoreDBClusterGroupFromSnapshotResult,
    errors: [
      rdsErrorDBClusterAlreadyExistsFault,
      rdsErrorDBClusterGroupAlreadyExistsFault,
      rdsErrorDBClusterGroupQuotaExceededFault,
      rdsErrorDBClusterGroupSnapshotNotFoundFault,
      rdsErrorDBClusterQuotaExceededFault,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorInsufficientAvailableIPsInSubnetFault,
      rdsErrorInvalidDBClusterGroupSnapshotStateFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const restoreDBClusterGroupToPointInTimeOperation = () =>
  queryOperation({
    name: "RestoreDBClusterGroupToPointInTime",
    input: RestoreDBClusterGroupToPointInTimeMessage,
    output: RestoreDBClusterGroupToPointInTimeResult,
    errors: [
      rdsErrorDBClusterAlreadyExistsFault,
      rdsErrorDBClusterGroupAlreadyExistsFault,
      rdsErrorDBClusterGroupAutomatedBackupNotFoundFault,
      rdsErrorDBClusterGroupNotFoundFault,
      rdsErrorDBClusterGroupQuotaExceededFault,
      rdsErrorDBClusterQuotaExceededFault,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorInsufficientAvailableIPsInSubnetFault,
      rdsErrorInvalidDBClusterGroupStateFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const restoreDBClusterToPointInTimeOperation = () =>
  queryOperation({
    name: "RestoreDBClusterToPointInTime",
    input: RestoreDBClusterToPointInTimeMessage,
    output: RestoreDBClusterToPointInTimeResult,
    errors: [
      rdsErrorDBClusterAlreadyExistsFault,
      rdsErrorDBClusterAutomatedBackupNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterParameterGroupNotFoundFault,
      rdsErrorDBClusterQuotaExceededFault,
      rdsErrorDBClusterRoleQuotaExceededFault,
      rdsErrorDBClusterSnapshotNotFoundFault,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorInsufficientDBClusterCapacityFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInsufficientStorageClusterCapacityFault,
      rdsErrorInvalidDBClusterSnapshotStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBSnapshotStateFault,
      rdsErrorInvalidRestoreFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const restoreDBInstanceFromDBSnapshotOperation = () =>
  queryOperation({
    name: "RestoreDBInstanceFromDBSnapshot",
    input: RestoreDBInstanceFromDBSnapshotMessage,
    output: RestoreDBInstanceFromDBSnapshotResult,
    errors: [
      rdsErrorAuthorizationNotFoundFault,
      rdsErrorBackupPolicyNotFoundFault,
      rdsErrorCertificateNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBClusterSnapshotNotFoundFault,
      rdsErrorDBInstanceAlreadyExistsFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorInstanceQuotaExceededFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
      rdsErrorInvalidDBSnapshotStateFault,
      rdsErrorInvalidRestoreFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorProvisionedIopsNotAvailableInAZFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorTenantDatabaseQuotaExceededFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const restoreDBInstanceFromS3Operation = () =>
  queryOperation({
    name: "RestoreDBInstanceFromS3",
    input: RestoreDBInstanceFromS3Message,
    output: RestoreDBInstanceFromS3Result,
    errors: [
      rdsErrorAuthorizationNotFoundFault,
      rdsErrorBackupPolicyNotFoundFault,
      rdsErrorCertificateNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBInstanceAlreadyExistsFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorInstanceQuotaExceededFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
      rdsErrorInvalidS3BucketFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorProvisionedIopsNotAvailableInAZFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const restoreDBInstanceToPointInTimeOperation = () =>
  queryOperation({
    name: "RestoreDBInstanceToPointInTime",
    input: RestoreDBInstanceToPointInTimeMessage,
    output: RestoreDBInstanceToPointInTimeResult,
    errors: [
      rdsErrorAuthorizationNotFoundFault,
      rdsErrorBackupPolicyNotFoundFault,
      rdsErrorCertificateNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBInstanceAlreadyExistsFault,
      rdsErrorDBInstanceAutomatedBackupNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBParameterGroupNotFoundFault,
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorDomainNotFoundFault,
      rdsErrorInstanceQuotaExceededFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidRestoreFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorNetworkTypeNotSupported,
      rdsErrorOptionGroupNotFoundFault,
      rdsErrorPointInTimeRestoreNotEnabledFault,
      rdsErrorProvisionedIopsNotAvailableInAZFault,
      rdsErrorStorageQuotaExceededFault,
      rdsErrorStorageTypeNotSupportedFault,
      rdsErrorTenantDatabaseQuotaExceededFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const resyncIntegrationOperation = () =>
  queryOperation({
    name: "ResyncIntegration",
    input: ResyncIntegrationMessage,
    output: Integration1,
    errors: [
      rdsErrorIntegrationConflictOperationFault,
      rdsErrorIntegrationNotFoundFault,
      rdsErrorInvalidIntegrationStateFault,
    ],
  } as const);

const revokeDBSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "RevokeDBSecurityGroupIngress",
    input: RevokeDBSecurityGroupIngressMessage,
    output: RevokeDBSecurityGroupIngressResult,
    errors: [
      rdsErrorAuthorizationNotFoundFault,
      rdsErrorDBSecurityGroupNotFoundFault,
      rdsErrorInvalidDBSecurityGroupStateFault,
    ],
  } as const);

const startActivityStreamOperation = () =>
  queryOperation({
    name: "StartActivityStream",
    input: StartActivityStreamRequest,
    output: StartActivityStreamResponse,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorResourceNotFoundFault,
    ],
  } as const);

const startDBClusterOperation = () =>
  queryOperation({
    name: "StartDBCluster",
    input: StartDBClusterMessage,
    output: StartDBClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidDBShardGroupStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const startDBInstanceOperation = () =>
  queryOperation({
    name: "StartDBInstance",
    input: StartDBInstanceMessage,
    output: StartDBInstanceResult,
    errors: [
      rdsErrorAuthorizationNotFoundFault,
      rdsErrorDBCapacityReservationNotFoundFault,
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBSubnetGroupDoesNotCoverEnoughAZs,
      rdsErrorDBSubnetGroupNotFoundFault,
      rdsErrorInsufficientDBInstanceCapacityFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidSubnet,
      rdsErrorInvalidVPCNetworkStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorVpcEncryptionControlViolationException,
    ],
  } as const);

const startDBInstanceAutomatedBackupsReplicationOperation = () =>
  queryOperation({
    name: "StartDBInstanceAutomatedBackupsReplication",
    input: StartDBInstanceAutomatedBackupsReplicationMessage,
    output: StartDBInstanceAutomatedBackupsReplicationResult,
    errors: [
      rdsErrorDBInstanceAutomatedBackupQuotaExceededFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceAutomatedBackupStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorKMSKeyNotAccessibleFault,
      rdsErrorStorageTypeNotSupportedFault,
    ],
  } as const);

const startExportTaskOperation = () =>
  queryOperation({
    name: "StartExportTask",
    input: StartExportTaskMessage,
    output: ExportTask1,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBClusterSnapshotNotFoundFault,
      rdsErrorDBSnapshotNotFoundFault,
      rdsErrorExportTaskAlreadyExistsFault,
      rdsErrorIamRoleMissingPermissionsFault,
      rdsErrorIamRoleNotFoundFault,
      rdsErrorInvalidExportOnlyFault,
      rdsErrorInvalidExportSourceStateFault,
      rdsErrorInvalidS3BucketFault,
      rdsErrorKMSKeyNotAccessibleFault,
    ],
  } as const);

const stopActivityStreamOperation = () =>
  queryOperation({
    name: "StopActivityStream",
    input: StopActivityStreamRequest,
    output: StopActivityStreamResponse,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorResourceNotFoundFault,
    ],
  } as const);

const stopDBClusterOperation = () =>
  queryOperation({
    name: "StopDBCluster",
    input: StopDBClusterMessage,
    output: StopDBClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorInvalidDBShardGroupStateFault,
    ],
  } as const);

const stopDBInstanceOperation = () =>
  queryOperation({
    name: "StopDBInstance",
    input: StopDBInstanceMessage,
    output: StopDBInstanceResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorDBSnapshotAlreadyExistsFault,
      rdsErrorInvalidDBCapacityReservationStateFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidDBInstanceStateFault,
      rdsErrorSnapshotQuotaExceededFault,
    ],
  } as const);

const stopDBInstanceAutomatedBackupsReplicationOperation = () =>
  queryOperation({
    name: "StopDBInstanceAutomatedBackupsReplication",
    input: StopDBInstanceAutomatedBackupsReplicationMessage,
    output: StopDBInstanceAutomatedBackupsReplicationResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const switchoverBlueGreenDeploymentOperation = () =>
  queryOperation({
    name: "SwitchoverBlueGreenDeployment",
    input: SwitchoverBlueGreenDeploymentRequest,
    output: SwitchoverBlueGreenDeploymentResponse,
    errors: [
      rdsErrorBlueGreenDeploymentNotFoundFault,
      rdsErrorInvalidBlueGreenDeploymentStateFault,
    ],
  } as const);

const switchoverGlobalClusterOperation = () =>
  queryOperation({
    name: "SwitchoverGlobalCluster",
    input: SwitchoverGlobalClusterMessage,
    output: SwitchoverGlobalClusterResult,
    errors: [
      rdsErrorDBClusterNotFoundFault,
      rdsErrorGlobalClusterNotFoundFault,
      rdsErrorInvalidDBClusterStateFault,
      rdsErrorInvalidGlobalClusterStateFault,
    ],
  } as const);

const switchoverReadReplicaOperation = () =>
  queryOperation({
    name: "SwitchoverReadReplica",
    input: SwitchoverReadReplicaMessage,
    output: SwitchoverReadReplicaResult,
    errors: [
      rdsErrorDBInstanceNotFoundFault,
      rdsErrorInvalidDBInstanceStateFault,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(rdsService.version);

/** Adds an Aurora DB cluster to a DB cluster group. Success means AWS accepted the request. */
export const makeAddDBClusterToDBClusterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(addDBClusterToDBClusterGroupOperation()),
  );

/** Associates an Identity and Access Management (IAM) role with a DB cluster. Success means AWS accepted the request. */
export const makeAddRoleToDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(addRoleToDBClusterOperation()),
  );

/** Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance. Success means AWS accepted the request. */
export const makeAddRoleToDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(addRoleToDBInstanceOperation()),
  );

/** Adds a source identifier to an existing RDS event notification subscription. */
export const makeAddSourceIdentifierToSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(addSourceIdentifierToSubscriptionOperation()),
  );

/** Adds metadata tags to an Amazon RDS resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon RDS resources, or used in a Condition statement in an IAM policy for Amazon RDS. Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(addTagsToResourceOperation()),
  );

/** Applies a pending maintenance action to a resource (for example, to a DB instance). */
export const makeApplyPendingMaintenanceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(applyPendingMaintenanceActionOperation()),
  );

/** Enables ingress to a DBSecurityGroup using one of two forms of authorization. First, EC2 or VPC security groups can be added to the DBSecurityGroup if the application using the database is running on EC2 or VPC instances. Second, IP ranges are available if the application accessing your database is running on the internet. Required parameters for this API are one of CIDR range, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId for non-VPC). */
export const makeAuthorizeDBSecurityGroupIngress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(authorizeDBSecurityGroupIngressOperation()),
  );

/** Backtracks a DB cluster to a specific time, without creating a new DB cluster. */
export const makeBacktrackDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(backtrackDBClusterOperation()),
  );

/** Cancels a DB capacity reservation. Amazon RDS changes the state of the reservation to cancelled and stops reporting available capacity for it. Amazon RDS then releases the reserved capacity. */
export const makeCancelDBCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(cancelDBCapacityReservationOperation()),
  );

/** Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed. */
export const makeCancelExportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(cancelExportTaskOperation()),
  );

/** Copies the specified DB cluster parameter group. */
export const makeCopyDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(copyDBClusterParameterGroupOperation()),
  );

/** Copies a snapshot of a DB cluster. */
export const makeCopyDBClusterSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(copyDBClusterSnapshotOperation()),
  );

/** Copies the specified DB parameter group. */
export const makeCopyDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(copyDBParameterGroupOperation()),
  );

/** Copies the specified DB snapshot. The source DB snapshot must be in the available state. */
export const makeCopyDBSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(copyDBSnapshotOperation()),
  );

/** Copies the specified option group. */
export const makeCopyOptionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(copyOptionGroupOperation()),
  );

/** Creates a blue/green deployment. */
export const makeCreateBlueGreenDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createBlueGreenDeploymentOperation()),
  );

/** Creates a branch of an Amazon Aurora PostgreSQL DB cluster, called the root DB cluster of the branch. Amazon Relational Database Service (Amazon RDS) creates the branch as an isolated, writable copy of the DB cluster with its own endpoint, for development and testing. */
export const makeCreateBranch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createBranchOperation()),
  );

/** Creates a custom DB engine version (CEV). */
export const makeCreateCustomDBEngineVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createCustomDBEngineVersionOperation()),
  );

/** Creates a DB capacity reservation. A DB capacity reservation reserves compute and memory capacity for DB instances of one DB instance class and one database engine. Amazon RDS reserves that capacity in each Availability Zone that you specify. */
export const makeCreateDBCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBCapacityReservationOperation()),
  );

/** Creates a new Amazon Aurora DB cluster or Multi-AZ DB cluster. */
export const makeCreateDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterOperation()),
  );

/** Creates a new custom endpoint and associates it with an Amazon Aurora DB cluster. */
export const makeCreateDBClusterEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterEndpointOperation()),
  );

/** Creates a DB cluster group. A DB cluster group is a set of Aurora DB clusters that Amazon RDS backs up, restores, and upgrades together. After you create a DB cluster group, use AddDBClusterToDBClusterGroup to add DB clusters to it. */
export const makeCreateDBClusterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterGroupOperation()),
  );

/** Creates a snapshot of a DB cluster group. The snapshot contains a consistent snapshot of each member DB cluster. */
export const makeCreateDBClusterGroupSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterGroupSnapshotOperation()),
  );

/** Creates a new DB cluster parameter group. */
export const makeCreateDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterParameterGroupOperation()),
  );

/** Creates a snapshot of a DB cluster. */
export const makeCreateDBClusterSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBClusterSnapshotOperation()),
  );

/** Creates a new DB instance. */
export const makeCreateDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBInstanceOperation()),
  );

/** Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running Db2, MariaDB, MySQL, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see Working with read replicas and Migrating from a Multi-AZ DB cluster to a DB instance using a read replica in the Amazon RDS User Guide. */
export const makeCreateDBInstanceReadReplica = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBInstanceReadReplicaOperation()),
  );

/** Creates a new DB parameter group. */
export const makeCreateDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBParameterGroupOperation()),
  );

/** Creates a new DB proxy. */
export const makeCreateDBProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBProxyOperation()),
  );

/** Creates a DBProxyEndpoint. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC. */
export const makeCreateDBProxyEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBProxyEndpointOperation()),
  );

/** Creates a new DB security group. DB security groups control access to a DB instance. */
export const makeCreateDBSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBSecurityGroupOperation()),
  );

/** Creates a new DB shard group for Aurora Limitless Database. You must enable Aurora Limitless Database to create a DB shard group. */
export const makeCreateDBShardGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBShardGroupOperation()),
  );

/** Creates a snapshot of a DB instance. The source DB instance must be in the available or storage-optimization state. */
export const makeCreateDBSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBSnapshotOperation()),
  );

/** Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region. */
export const makeCreateDBSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDBSubnetGroupOperation()),
  );

/** Creates a data group in an Aurora DB cluster. A data group is a container for one or more databases in an Aurora DB cluster that you manage as a single unit. */
export const makeCreateDataGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createDataGroupOperation()),
  );

/** Creates an RDS event notification subscription. This operation requires a topic Amazon Resource Name (ARN) created by either the RDS console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
export const makeCreateEventSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createEventSubscriptionOperation()),
  );

/** Creates an Aurora global database spread across multiple Amazon Web Services Regions. The global database contains a single primary cluster with read-write capability, and a read-only secondary cluster that receives data from the primary cluster through high-speed replication performed by the Aurora storage subsystem. */
export const makeCreateGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createGlobalClusterOperation()),
  );

/** Creates a zero-ETL integration with Amazon Redshift. */
export const makeCreateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createIntegrationOperation()),
  );

/** Creates a new option group. You can create up to 20 option groups. */
export const makeCreateOptionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createOptionGroupOperation()),
  );

/** Creates a tenant database in a DB instance that uses the multi-tenant configuration. Only RDS for Oracle container database (CDB) instances are supported. */
export const makeCreateTenantDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(createTenantDatabaseOperation()),
  );

/** Deletes a blue/green deployment. */
export const makeDeleteBlueGreenDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteBlueGreenDeploymentOperation()),
  );

/** Deletes a branch. Amazon RDS sets the status of the branch to deleting and deletes it asynchronously. */
export const makeDeleteBranch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteBranchOperation()),
  );

/** Deletes a custom engine version. To run this command, make sure you meet the following prerequisites: */
export const makeDeleteCustomDBEngineVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteCustomDBEngineVersionOperation()),
  );

/** The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted. */
export const makeDeleteDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterOperation()),
  );

/** Deletes automated backups using the DbClusterResourceId value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups. */
export const makeDeleteDBClusterAutomatedBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterAutomatedBackupOperation()),
  );

/** Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster. */
export const makeDeleteDBClusterEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterEndpointOperation()),
  );

/** Deletes a DB cluster group. You can't delete a DB cluster group that has deletion protection enabled. */
export const makeDeleteDBClusterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterGroupOperation()),
  );

/** Deletes the automated backups of a DB cluster group. */
export const makeDeleteDBClusterGroupAutomatedBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      deleteDBClusterGroupAutomatedBackupOperation(),
    ),
  );

/** Deletes a DB cluster group snapshot. */
export const makeDeleteDBClusterGroupSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterGroupSnapshotOperation()),
  );

/** Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters. Success means AWS accepted the request. */
export const makeDeleteDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterParameterGroupOperation()),
  );

/** Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
export const makeDeleteDBClusterSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBClusterSnapshotOperation()),
  );

/** Deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. However, manual DB snapshots of the DB instance aren't deleted. */
export const makeDeleteDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBInstanceOperation()),
  );

/** Deletes automated backups using the DbiResourceId value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups. */
export const makeDeleteDBInstanceAutomatedBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBInstanceAutomatedBackupOperation()),
  );

/** Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances. Success means AWS accepted the request. */
export const makeDeleteDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBParameterGroupOperation()),
  );

/** Deletes an existing DB proxy. */
export const makeDeleteDBProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBProxyOperation()),
  );

/** Deletes a DBProxyEndpoint. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC. */
export const makeDeleteDBProxyEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBProxyEndpointOperation()),
  );

/** Deletes a DB security group. Success means AWS accepted the request. */
export const makeDeleteDBSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBSecurityGroupOperation()),
  );

/** Deletes an Aurora Limitless Database DB shard group. */
export const makeDeleteDBShardGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBShardGroupOperation()),
  );

/** Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated. */
export const makeDeleteDBSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBSnapshotOperation()),
  );

/** Deletes a DB subnet group. Success means AWS accepted the request. */
export const makeDeleteDBSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDBSubnetGroupOperation()),
  );

/** Deletes a data group. Before you delete a data group, drop the databases in it. */
export const makeDeleteDataGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteDataGroupOperation()),
  );

/** Deletes an RDS event notification subscription. */
export const makeDeleteEventSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteEventSubscriptionOperation()),
  );

/** Deletes a global database cluster. The primary and secondary clusters must already be detached or destroyed first. */
export const makeDeleteGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteGlobalClusterOperation()),
  );

/** Deletes a zero-ETL integration with Amazon Redshift. */
export const makeDeleteIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteIntegrationOperation()),
  );

/** Deletes an existing option group. Success means AWS accepted the request. */
export const makeDeleteOptionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteOptionGroupOperation()),
  );

/** Deletes a tenant database from your DB instance. This command only applies to RDS for Oracle container database (CDB) instances. */
export const makeDeleteTenantDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deleteTenantDatabaseOperation()),
  );

/** Remove the association between one or more DBProxyTarget data structures and a DBProxyTargetGroup. */
export const makeDeregisterDBProxyTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(deregisterDBProxyTargetsOperation()),
  );

/** Lists all of the attributes for a customer account. The attributes include Amazon RDS quotas for the account, such as the number of DB instances allowed. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value. */
export const makeDescribeAccountAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeAccountAttributesOperation()),
  );

/** Describes one or more blue/green deployments. This call returns one page. Use describeBlueGreenDeploymentsPages to read subsequent pages. */
export const makeDescribeBlueGreenDeployments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeBlueGreenDeploymentsOperation()),
  );

/** Describes branches. You can describe one branch, the branches of a DB cluster, or all of your branches in the Amazon Web Services Region. This call returns one page. Use describeBranchesPages to read subsequent pages. */
export const makeDescribeBranches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeBranchesOperation()),
  );

/** Lists the set of certificate authority (CA) certificates provided by Amazon RDS for this Amazon Web Services account. This call returns one page. Use describeCertificatesPages to read subsequent pages. */
export const makeDescribeCertificates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeCertificatesOperation()),
  );

/** Describes one or more DB capacity reservations. A DB capacity reservation reserves capacity for Amazon RDS DB instances in one or more Availability Zones. This call returns one page. Use describeDBCapacityReservationsPages to read subsequent pages. */
export const makeDescribeDBCapacityReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBCapacityReservationsOperation()),
  );

/** Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the DescribeDBClusterAutomatedBackups and DescribeDBClusters operations. This call returns one page. Use describeDBClusterAutomatedBackupsPages to read subsequent pages. */
export const makeDescribeDBClusterAutomatedBackups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterAutomatedBackupsOperation()),
  );

/** Returns information about backtracks for a DB cluster. This call returns one page. Use describeDBClusterBacktracksPages to read subsequent pages. */
export const makeDescribeDBClusterBacktracks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterBacktracksOperation()),
  );

/** Returns information about endpoints for an Amazon Aurora DB cluster. This call returns one page. Use describeDBClusterEndpointsPages to read subsequent pages. */
export const makeDescribeDBClusterEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterEndpointsOperation()),
  );

/** Returns the DB clusters that were members of a DB cluster group at a specified point in time, from the automated backups of the DB cluster group, and the time interval during which each DB cluster was a member. Use this operation to find the DB clusters that you can restore to that point in time. This call returns one page. Use describeDBClusterGroupAutomatedBackupMembersPages to read subsequent pages. */
export const makeDescribeDBClusterGroupAutomatedBackupMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeDBClusterGroupAutomatedBackupMembersOperation(),
    ),
  );

/** Returns the automated backups of DB cluster groups, including retained automated backups of deleted DB cluster groups. This call returns one page. Use describeDBClusterGroupAutomatedBackupsPages to read subsequent pages. */
export const makeDescribeDBClusterGroupAutomatedBackups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeDBClusterGroupAutomatedBackupsOperation(),
    ),
  );

/** Returns information about DB cluster group snapshots. This call returns one page. Use describeDBClusterGroupSnapshotsPages to read subsequent pages. */
export const makeDescribeDBClusterGroupSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterGroupSnapshotsOperation()),
  );

/** Returns information about DB cluster groups. This call returns one page. Use describeDBClusterGroupsPages to read subsequent pages. */
export const makeDescribeDBClusterGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterGroupsOperation()),
  );

/** Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list will contain only the description of the specified DB cluster parameter group. This call returns one page. Use describeDBClusterParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBClusterParameterGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterParameterGroupsOperation()),
  );

/** Returns the detailed parameter list for a particular DB cluster parameter group. This call returns one page. Use describeDBClusterParametersPages to read subsequent pages. */
export const makeDescribeDBClusterParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterParametersOperation()),
  );

/** Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot. */
export const makeDescribeDBClusterSnapshotAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeDBClusterSnapshotAttributesOperation(),
    ),
  );

/** Returns information about the data groups in DB cluster snapshots. This call returns one page. Use describeDBClusterSnapshotDataGroupsPages to read subsequent pages. */
export const makeDescribeDBClusterSnapshotDataGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeDBClusterSnapshotDataGroupsOperation(),
    ),
  );

/** Returns information about DB cluster snapshots. This API action supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
export const makeDescribeDBClusterSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClusterSnapshotsOperation()),
  );

/** Describes existing Amazon Aurora DB clusters and Multi-AZ DB clusters. This API supports pagination. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
export const makeDescribeDBClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBClustersOperation()),
  );

/** Describes the properties of specific versions of DB engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
export const makeDescribeDBEngineVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBEngineVersionsOperation()),
  );

/** Displays backups for both current and deleted instances. For example, use this operation to find details about automated backups for previously deleted instances. Current instances with retention periods greater than zero (0) are returned for both the DescribeDBInstanceAutomatedBackups and DescribeDBInstances operations. This call returns one page. Use describeDBInstanceAutomatedBackupsPages to read subsequent pages. */
export const makeDescribeDBInstanceAutomatedBackups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeDBInstanceAutomatedBackupsOperation(),
    ),
  );

/** Describes provisioned RDS instances. This API supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
export const makeDescribeDBInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBInstancesOperation()),
  );

/** Returns a list of DB log files for the DB instance. This call returns one page. Use describeDBLogFilesPages to read subsequent pages. */
export const makeDescribeDBLogFiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBLogFilesOperation()),
  );

/** Describes the properties of specific major versions of DB engines. This call returns one page. Use describeDBMajorEngineVersionsPages to read subsequent pages. */
export const makeDescribeDBMajorEngineVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBMajorEngineVersionsOperation()),
  );

/** Returns a list of DBParameterGroup descriptions. If a DBParameterGroupName is specified, the list will contain only the description of the specified DB parameter group. This call returns one page. Use describeDBParameterGroupsPages to read subsequent pages. */
export const makeDescribeDBParameterGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBParameterGroupsOperation()),
  );

/** Returns the detailed parameter list for a particular DB parameter group. This call returns one page. Use describeDBParametersPages to read subsequent pages. */
export const makeDescribeDBParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBParametersOperation()),
  );

/** Returns information about DB proxies. This call returns one page. Use describeDBProxiesPages to read subsequent pages. */
export const makeDescribeDBProxies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBProxiesOperation()),
  );

/** Returns information about DB proxy endpoints. This call returns one page. Use describeDBProxyEndpointsPages to read subsequent pages. */
export const makeDescribeDBProxyEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBProxyEndpointsOperation()),
  );

/** Returns information about DB proxy target groups, represented by DBProxyTargetGroup data structures. This call returns one page. Use describeDBProxyTargetGroupsPages to read subsequent pages. */
export const makeDescribeDBProxyTargetGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBProxyTargetGroupsOperation()),
  );

/** Returns information about DBProxyTarget objects. This API supports pagination. This call returns one page. Use describeDBProxyTargetsPages to read subsequent pages. */
export const makeDescribeDBProxyTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBProxyTargetsOperation()),
  );

/** Describes the recommendations to resolve the issues for your DB instances, DB clusters, and DB parameter groups. This call returns one page. Use describeDBRecommendationsPages to read subsequent pages. */
export const makeDescribeDBRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBRecommendationsOperation()),
  );

/** Returns a list of DBSecurityGroup descriptions. If a DBSecurityGroupName is specified, the list will contain only the descriptions of the specified DB security group. This call returns one page. Use describeDBSecurityGroupsPages to read subsequent pages. */
export const makeDescribeDBSecurityGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSecurityGroupsOperation()),
  );

/** Describes existing Aurora Limitless Database DB shard groups. */
export const makeDescribeDBShardGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBShardGroupsOperation()),
  );

/** Returns a list of DB snapshot attribute names and values for a manual DB snapshot. */
export const makeDescribeDBSnapshotAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSnapshotAttributesOperation()),
  );

/** Describes the tenant databases that exist in a DB snapshot. This command only applies to RDS for Oracle DB instances in the multi-tenant configuration. This call returns one page. Use describeDBSnapshotTenantDatabasesPages to read subsequent pages. */
export const makeDescribeDBSnapshotTenantDatabases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSnapshotTenantDatabasesOperation()),
  );

/** Returns information about DB snapshots. This API action supports pagination. This call returns one page. Use describeDBSnapshotsPages to read subsequent pages. */
export const makeDescribeDBSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSnapshotsOperation()),
  );

/** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
export const makeDescribeDBSubnetGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDBSubnetGroupsOperation()),
  );

/** Returns the times to which you can restore a data group. This call returns one page. Use describeDataGroupRestoreWindowsPages to read subsequent pages. */
export const makeDescribeDataGroupRestoreWindows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDataGroupRestoreWindowsOperation()),
  );

/** Returns information about data groups. This call returns one page. Use describeDataGroupsPages to read subsequent pages. */
export const makeDescribeDataGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeDataGroupsOperation()),
  );

/** Returns the default engine and system parameter information for the cluster database engine. This call returns one page. Use describeEngineDefaultClusterParametersPages to read subsequent pages. */
export const makeDescribeEngineDefaultClusterParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeEngineDefaultClusterParametersOperation(),
    ),
  );

/** Returns the default engine and system parameter information for the specified database engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
export const makeDescribeEngineDefaultParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeEngineDefaultParametersOperation()),
  );

/** Displays a list of categories for all event source types, or, if specified, for a specified source type. You can also see this list in the "Amazon RDS event categories and event messages" section of the Amazon RDS User Guide or the Amazon Aurora User Guide . */
export const makeDescribeEventCategories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeEventCategoriesOperation()),
  );

/** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
export const makeDescribeEventSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeEventSubscriptionsOperation()),
  );

/** Returns events related to DB instances, DB clusters, DB parameter groups, DB security groups, DB snapshots, DB cluster snapshots, and RDS Proxies for the past 14 days. Events specific to a particular DB instance, DB cluster, DB parameter group, DB security group, DB snapshot, DB cluster snapshot group, or RDS Proxy can be obtained by providing the name as a parameter. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeEventsOperation()),
  );

/** Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination. This call returns one page. Use describeExportTasksPages to read subsequent pages. */
export const makeDescribeExportTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeExportTasksOperation()),
  );

/** Returns information about Aurora global database clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
export const makeDescribeGlobalClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeGlobalClustersOperation()),
  );

/** Describe one or more zero-ETL integrations with Amazon Redshift. This call returns one page. Use describeIntegrationsPages to read subsequent pages. */
export const makeDescribeIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeIntegrationsOperation()),
  );

/** Describes all available options for the specified engine. This call returns one page. Use describeOptionGroupOptionsPages to read subsequent pages. */
export const makeDescribeOptionGroupOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeOptionGroupOptionsOperation()),
  );

/** Describes the available option groups. This call returns one page. Use describeOptionGroupsPages to read subsequent pages. */
export const makeDescribeOptionGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeOptionGroupsOperation()),
  );

/** Describes the orderable DB instance options for a specified DB engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
export const makeDescribeOrderableDBInstanceOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeOrderableDBInstanceOptionsOperation(),
    ),
  );

/** Returns a list of resources (for example, DB instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
export const makeDescribePendingMaintenanceActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describePendingMaintenanceActionsOperation()),
  );

/** Returns information about reserved DB instances for this account, or about a specified reserved DB instance. This call returns one page. Use describeReservedDBInstancesPages to read subsequent pages. */
export const makeDescribeReservedDBInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeReservedDBInstancesOperation()),
  );

/** Lists available reserved DB instance offerings. This call returns one page. Use describeReservedDBInstancesOfferingsPages to read subsequent pages. */
export const makeDescribeReservedDBInstancesOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeReservedDBInstancesOfferingsOperation(),
    ),
  );

/** Describes the properties of specific platform versions for Aurora Serverless v2. This call returns one page. Use describeServerlessV2PlatformVersionsPages to read subsequent pages. */
export const makeDescribeServerlessV2PlatformVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeServerlessV2PlatformVersionsOperation(),
    ),
  );

/** Returns a list of the source Amazon Web Services Regions where the current Amazon Web Services Region can create a read replica, copy a DB snapshot from, or replicate automated backups from. This call returns one page. Use describeSourceRegionsPages to read subsequent pages. */
export const makeDescribeSourceRegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeSourceRegionsOperation()),
  );

/** Describes the tenant databases in a DB instance that uses the multi-tenant configuration. Only RDS for Oracle CDB instances are supported. This call returns one page. Use describeTenantDatabasesPages to read subsequent pages. */
export const makeDescribeTenantDatabases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(describeTenantDatabasesOperation()),
  );

/** You can call DescribeValidDBInstanceModifications to learn what modifications you can make to your DB instance. You can use this information when you call ModifyDBInstance. */
export const makeDescribeValidDBInstanceModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      describeValidDBInstanceModificationsOperation(),
    ),
  );

/** Disables the HTTP endpoint for the specified DB cluster. Disabling this endpoint disables RDS Data API. */
export const makeDisableHttpEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(disableHttpEndpointOperation()),
  );

/** Downloads all or a portion of the specified log file, up to 1 MB in size. This call returns one page. Use downloadDBLogFilePortionPages to read subsequent pages. */
export const makeDownloadDBLogFilePortion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(downloadDBLogFilePortionOperation()),
  );

/** Enables the HTTP endpoint for the DB cluster. By default, the HTTP endpoint isn't enabled. */
export const makeEnableHttpEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(enableHttpEndpointOperation()),
  );

/** Forces a failover for a DB cluster. */
export const makeFailoverDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(failoverDBClusterOperation()),
  );

/** Promotes the specified secondary DB cluster to be the primary DB cluster in the global database cluster to fail over or switch over a global database. Switchover operations were previously called "managed planned failovers." */
export const makeFailoverGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(failoverGlobalClusterOperation()),
  );

/** Lists all tags on an Amazon RDS resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(listTagsForResourceOperation()),
  );

/** Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn't required. For more information, see Modifying a database activity stream in the Amazon RDS User Guide. */
export const makeModifyActivityStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyActivityStreamOperation()),
  );

/** Override the system-default Secure Sockets Layer/Transport Layer Security (SSL/TLS) certificate for Amazon RDS for new DB instances, or remove the override. */
export const makeModifyCertificates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyCertificatesOperation()),
  );

/** Set the capacity of an Aurora Serverless v1 DB cluster to a specific value. */
export const makeModifyCurrentDBClusterCapacity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyCurrentDBClusterCapacityOperation()),
  );

/** Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling DescribeDBEngineVersions. */
export const makeModifyCustomDBEngineVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyCustomDBEngineVersionOperation()),
  );

/** Modifies a DB capacity reservation. You can change the reserved capacity in each Availability Zone of the reservation, and you can change the end date of the reservation. You can't change the Availability Zones of an existing reservation. */
export const makeModifyDBCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBCapacityReservationOperation()),
  );

/** Modifies the settings of an Amazon Aurora DB cluster or a Multi-AZ DB cluster. You can change one or more settings by specifying these parameters and the new values in the request. */
export const makeModifyDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBClusterOperation()),
  );

/** Modifies the properties of an endpoint in an Amazon Aurora DB cluster. */
export const makeModifyDBClusterEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBClusterEndpointOperation()),
  );

/** Modifies the settings of a DB cluster group. */
export const makeModifyDBClusterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBClusterGroupOperation()),
  );

/** Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBClusterParameterGroupOperation()),
  );

/** Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot. */
export const makeModifyDBClusterSnapshotAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBClusterSnapshotAttributeOperation()),
  );

/** Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call DescribeValidDBInstanceModifications before you call ModifyDBInstance. */
export const makeModifyDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBInstanceOperation()),
  );

/** Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. */
export const makeModifyDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBParameterGroupOperation()),
  );

/** Changes the settings for an existing DB proxy. */
export const makeModifyDBProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBProxyOperation()),
  );

/** Changes the settings for an existing DB proxy endpoint. */
export const makeModifyDBProxyEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBProxyEndpointOperation()),
  );

/** Modifies the properties of a DBProxyTargetGroup. */
export const makeModifyDBProxyTargetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBProxyTargetGroupOperation()),
  );

/** Updates the recommendation status and recommended action status for the specified recommendation. */
export const makeModifyDBRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBRecommendationOperation()),
  );

/** Modifies the settings of an Aurora Limitless Database DB shard group. You can change one or more settings by specifying these parameters and the new values in the request. */
export const makeModifyDBShardGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBShardGroupOperation()),
  );

/** Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. */
export const makeModifyDBSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBSnapshotOperation()),
  );

/** Adds an attribute and values to, or removes an attribute and values from, a manual DB snapshot. */
export const makeModifyDBSnapshotAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBSnapshotAttributeOperation()),
  );

/** Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region. */
export const makeModifyDBSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDBSubnetGroupOperation()),
  );

/** Modifies the settings of a data group. You can enable the data group endpoint, rename it, or disable it. */
export const makeModifyDataGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyDataGroupOperation()),
  );

/** Modifies an existing RDS event notification subscription. You can't modify the source identifiers using this call. To change source identifiers for a subscription, use the AddSourceIdentifierToSubscription and RemoveSourceIdentifierFromSubscription calls. */
export const makeModifyEventSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyEventSubscriptionOperation()),
  );

/** Modifies a setting for an Amazon Aurora global database cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see What is Amazon Aurora? in the Amazon Aurora User Guide. */
export const makeModifyGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyGlobalClusterOperation()),
  );

/** Modifies a zero-ETL integration with Amazon Redshift. */
export const makeModifyIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyIntegrationOperation()),
  );

/** Modifies an existing option group. */
export const makeModifyOptionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyOptionGroupOperation()),
  );

/** Modifies an existing tenant database in a DB instance. You can change the tenant database name or the master user password. This operation is supported only for RDS for Oracle CDB instances using the multi-tenant configuration. */
export const makeModifyTenantDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(modifyTenantDatabaseOperation()),
  );

/** Runs one step of moving a data group from its DB cluster to another Aurora DB cluster in the same Amazon Web Services account and Amazon Web Services Region. */
export const makeMoveDataGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(moveDataGroupOperation()),
  );

/** Promotes a read replica DB instance to a standalone DB instance. */
export const makePromoteReadReplica = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(promoteReadReplicaOperation()),
  );

/** Promotes a read replica DB cluster to a standalone DB cluster. */
export const makePromoteReadReplicaDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(promoteReadReplicaDBClusterOperation()),
  );

/** Purchases a reserved DB instance offering. */
export const makePurchaseReservedDBInstancesOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      purchaseReservedDBInstancesOfferingOperation(),
    ),
  );

/** You might need to reboot your DB cluster, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB cluster parameter group associated with the DB cluster, reboot the DB cluster for the changes to take effect. */
export const makeRebootDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(rebootDBClusterOperation()),
  );

/** You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect. */
export const makeRebootDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(rebootDBInstanceOperation()),
  );

/** You might need to reboot your DB shard group, usually for maintenance reasons. For example, if you make certain modifications, reboot the DB shard group for the changes to take effect. */
export const makeRebootDBShardGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(rebootDBShardGroupOperation()),
  );

/** Associate one or more DBProxyTarget data structures with a DBProxyTargetGroup. */
export const makeRegisterDBProxyTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(registerDBProxyTargetsOperation()),
  );

/** Removes a DB cluster from a DB cluster group. The DB cluster continues to run as a standalone DB cluster. Success means AWS accepted the request. */
export const makeRemoveDBClusterFromDBClusterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(removeDBClusterFromDBClusterGroupOperation()),
  );

/** Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region. */
export const makeRemoveFromGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(removeFromGlobalClusterOperation()),
  );

/** Removes the asssociation of an Amazon Web Services Identity and Access Management (IAM) role from a DB cluster. Success means AWS accepted the request. */
export const makeRemoveRoleFromDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(removeRoleFromDBClusterOperation()),
  );

/** Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance. Success means AWS accepted the request. */
export const makeRemoveRoleFromDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(removeRoleFromDBInstanceOperation()),
  );

/** Removes a source identifier from an existing RDS event notification subscription. */
export const makeRemoveSourceIdentifierFromSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      removeSourceIdentifierFromSubscriptionOperation(),
    ),
  );

/** Removes metadata tags from an Amazon RDS resource. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(removeTagsFromResourceOperation()),
  );

/** Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: ParameterName and ApplyMethod. To reset the entire DB cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
export const makeResetDBClusterParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(resetDBClusterParameterGroupOperation()),
  );

/** Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: ParameterName and ApplyMethod. To reset the entire DB parameter group, specify the DBParameterGroup name and ResetAllParameters parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance restart or RebootDBInstance request. */
export const makeResetDBParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(resetDBParameterGroupOperation()),
  );

/** Creates an Amazon Aurora DB cluster from MySQL data stored in an Amazon S3 bucket. Amazon RDS must be authorized to access the Amazon S3 bucket and the data must be created using the Percona XtraBackup utility as described in Migrating Data from MySQL by Using an Amazon S3 Bucket in the Amazon Aurora User Guide. */
export const makeRestoreDBClusterFromS3 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBClusterFromS3Operation()),
  );

/** Creates a new DB cluster from a DB snapshot or DB cluster snapshot. */
export const makeRestoreDBClusterFromSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBClusterFromSnapshotOperation()),
  );

/** Creates a new DB cluster group from a DB cluster group snapshot. Amazon RDS creates a DB cluster for each member DB cluster in the snapshot. The restored DB clusters have no DB instances. Add DB instances to them with CreateDBInstance. */
export const makeRestoreDBClusterGroupFromSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBClusterGroupFromSnapshotOperation()),
  );

/** Restores a DB cluster group to a specified point in time. Amazon RDS creates a new DB cluster group and a new DB cluster for each DB cluster that was a member of the source DB cluster group at that time. The source DB cluster group is not affected. The restored DB clusters have no DB instances. Add DB instances to them with CreateDBInstance. */
export const makeRestoreDBClusterGroupToPointInTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      restoreDBClusterGroupToPointInTimeOperation(),
    ),
  );

/** Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group. Unless the RestoreType is set to copy-on-write, the restore may occur in a different Availability Zone (AZ) from the original DB cluster. The AZ where RDS restores the DB cluster depends on the AZs in the specified subnet group. */
export const makeRestoreDBClusterToPointInTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBClusterToPointInTimeOperation()),
  );

/** Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment. */
export const makeRestoreDBInstanceFromDBSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBInstanceFromDBSnapshotOperation()),
  );

/** Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see Restoring a backup into an Amazon RDS for MySQL DB instance in the Amazon RDS User Guide. */
export const makeRestoreDBInstanceFromS3 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBInstanceFromS3Operation()),
  );

/** Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property. */
export const makeRestoreDBInstanceToPointInTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(restoreDBInstanceToPointInTimeOperation()),
  );

/** Resynchronizes the data in an integration with an Amazon S3 Tables target. You can resynchronize all tables in the integration, or specify individual tables to resynchronize. */
export const makeResyncIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(resyncIntegrationOperation()),
  );

/** Revokes ingress from a DBSecurityGroup for previously authorized IP ranges or EC2 or VPC security groups. Required parameters for this API are one of CIDRIP, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId). */
export const makeRevokeDBSecurityGroupIngress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(revokeDBSecurityGroupIngressOperation()),
  );

/** Starts a database activity stream to monitor activity on the database. For more information, see Monitoring Amazon Aurora with Database Activity Streams in the Amazon Aurora User Guide or Monitoring Amazon RDS with Database Activity Streams in the Amazon RDS User Guide. */
export const makeStartActivityStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(startActivityStreamOperation()),
  );

/** Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster operation. */
export const makeStartDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(startDBClusterOperation()),
  );

/** Starts an Amazon RDS DB instance that was stopped using the Amazon Web Services console, the stop-db-instance CLI command, or the StopDBInstance operation. */
export const makeStartDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(startDBInstanceOperation()),
  );

/** Enables replication of automated backups to a different Amazon Web Services Region. */
export const makeStartDBInstanceAutomatedBackupsReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      startDBInstanceAutomatedBackupsReplicationOperation(),
    ),
  );

/** Starts an export of DB snapshot or DB cluster data to Amazon S3. The provided IAM role must have access to the S3 bucket. */
export const makeStartExportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(startExportTaskOperation()),
  );

/** Stops a database activity stream that was started using the Amazon Web Services console, the start-activity-stream CLI command, or the StartActivityStream operation. */
export const makeStopActivityStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(stopActivityStreamOperation()),
  );

/** Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster's metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary. */
export const makeStopDBCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(stopDBClusterOperation()),
  );

/** Stops an Amazon RDS DB instance temporarily. When you stop a DB instance, Amazon RDS retains the DB instance's metadata, including its endpoint, DB parameter group, and option group membership. Amazon RDS also retains the transaction logs so you can do a point-in-time restore if necessary. The instance restarts automatically after 7 days. */
export const makeStopDBInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(stopDBInstanceOperation()),
  );

/** Stops automated backup replication for a DB instance. */
export const makeStopDBInstanceAutomatedBackupsReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(
      stopDBInstanceAutomatedBackupsReplicationOperation(),
    ),
  );

/** Switches over a blue/green deployment. */
export const makeSwitchoverBlueGreenDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(switchoverBlueGreenDeploymentOperation()),
  );

/** Switches over the specified secondary DB cluster to be the new primary DB cluster in the global database cluster. Switchover operations were previously called "managed planned failovers." */
export const makeSwitchoverGlobalCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(switchoverGlobalClusterOperation()),
  );

/** Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database. */
export const makeSwitchoverReadReplica = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rdsService)(switchoverReadReplicaOperation()),
  );

/** The makeRDSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRDSClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(rdsService);
  const bindOperationPages = aws.bindOperationPages(rdsService);
  const describeBlueGreenDeploymentsOperationDefinition =
    describeBlueGreenDeploymentsOperation();
  const describeBranchesOperationDefinition = describeBranchesOperation();
  const describeCertificatesOperationDefinition =
    describeCertificatesOperation();
  const describeDBCapacityReservationsOperationDefinition =
    describeDBCapacityReservationsOperation();
  const describeDBClusterAutomatedBackupsOperationDefinition =
    describeDBClusterAutomatedBackupsOperation();
  const describeDBClusterBacktracksOperationDefinition =
    describeDBClusterBacktracksOperation();
  const describeDBClusterEndpointsOperationDefinition =
    describeDBClusterEndpointsOperation();
  const describeDBClusterGroupAutomatedBackupMembersOperationDefinition =
    describeDBClusterGroupAutomatedBackupMembersOperation();
  const describeDBClusterGroupAutomatedBackupsOperationDefinition =
    describeDBClusterGroupAutomatedBackupsOperation();
  const describeDBClusterGroupSnapshotsOperationDefinition =
    describeDBClusterGroupSnapshotsOperation();
  const describeDBClusterGroupsOperationDefinition =
    describeDBClusterGroupsOperation();
  const describeDBClusterParameterGroupsOperationDefinition =
    describeDBClusterParameterGroupsOperation();
  const describeDBClusterParametersOperationDefinition =
    describeDBClusterParametersOperation();
  const describeDBClusterSnapshotDataGroupsOperationDefinition =
    describeDBClusterSnapshotDataGroupsOperation();
  const describeDBClusterSnapshotsOperationDefinition =
    describeDBClusterSnapshotsOperation();
  const describeDBClustersOperationDefinition = describeDBClustersOperation();
  const describeDBEngineVersionsOperationDefinition =
    describeDBEngineVersionsOperation();
  const describeDBInstanceAutomatedBackupsOperationDefinition =
    describeDBInstanceAutomatedBackupsOperation();
  const describeDBInstancesOperationDefinition = describeDBInstancesOperation();
  const describeDBLogFilesOperationDefinition = describeDBLogFilesOperation();
  const describeDBMajorEngineVersionsOperationDefinition =
    describeDBMajorEngineVersionsOperation();
  const describeDBParameterGroupsOperationDefinition =
    describeDBParameterGroupsOperation();
  const describeDBParametersOperationDefinition =
    describeDBParametersOperation();
  const describeDBProxiesOperationDefinition = describeDBProxiesOperation();
  const describeDBProxyEndpointsOperationDefinition =
    describeDBProxyEndpointsOperation();
  const describeDBProxyTargetGroupsOperationDefinition =
    describeDBProxyTargetGroupsOperation();
  const describeDBProxyTargetsOperationDefinition =
    describeDBProxyTargetsOperation();
  const describeDBRecommendationsOperationDefinition =
    describeDBRecommendationsOperation();
  const describeDBSecurityGroupsOperationDefinition =
    describeDBSecurityGroupsOperation();
  const describeDBSnapshotTenantDatabasesOperationDefinition =
    describeDBSnapshotTenantDatabasesOperation();
  const describeDBSnapshotsOperationDefinition = describeDBSnapshotsOperation();
  const describeDBSubnetGroupsOperationDefinition =
    describeDBSubnetGroupsOperation();
  const describeDataGroupRestoreWindowsOperationDefinition =
    describeDataGroupRestoreWindowsOperation();
  const describeDataGroupsOperationDefinition = describeDataGroupsOperation();
  const describeEngineDefaultClusterParametersOperationDefinition =
    describeEngineDefaultClusterParametersOperation();
  const describeEngineDefaultParametersOperationDefinition =
    describeEngineDefaultParametersOperation();
  const describeEventSubscriptionsOperationDefinition =
    describeEventSubscriptionsOperation();
  const describeEventsOperationDefinition = describeEventsOperation();
  const describeExportTasksOperationDefinition = describeExportTasksOperation();
  const describeGlobalClustersOperationDefinition =
    describeGlobalClustersOperation();
  const describeIntegrationsOperationDefinition =
    describeIntegrationsOperation();
  const describeOptionGroupOptionsOperationDefinition =
    describeOptionGroupOptionsOperation();
  const describeOptionGroupsOperationDefinition =
    describeOptionGroupsOperation();
  const describeOrderableDBInstanceOptionsOperationDefinition =
    describeOrderableDBInstanceOptionsOperation();
  const describePendingMaintenanceActionsOperationDefinition =
    describePendingMaintenanceActionsOperation();
  const describeReservedDBInstancesOperationDefinition =
    describeReservedDBInstancesOperation();
  const describeReservedDBInstancesOfferingsOperationDefinition =
    describeReservedDBInstancesOfferingsOperation();
  const describeServerlessV2PlatformVersionsOperationDefinition =
    describeServerlessV2PlatformVersionsOperation();
  const describeSourceRegionsOperationDefinition =
    describeSourceRegionsOperation();
  const describeTenantDatabasesOperationDefinition =
    describeTenantDatabasesOperation();
  const downloadDBLogFilePortionOperationDefinition =
    downloadDBLogFilePortionOperation();
  return {
    /** Adds an Aurora DB cluster to a DB cluster group. Success means AWS accepted the request. */
    addDBClusterToDBClusterGroup: bindOperation(
      addDBClusterToDBClusterGroupOperation(),
    ),
    /** Associates an Identity and Access Management (IAM) role with a DB cluster. Success means AWS accepted the request. */
    addRoleToDBCluster: bindOperation(addRoleToDBClusterOperation()),
    /** Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance. Success means AWS accepted the request. */
    addRoleToDBInstance: bindOperation(addRoleToDBInstanceOperation()),
    /** Adds a source identifier to an existing RDS event notification subscription. */
    addSourceIdentifierToSubscription: bindOperation(
      addSourceIdentifierToSubscriptionOperation(),
    ),
    /** Adds metadata tags to an Amazon RDS resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon RDS resources, or used in a Condition statement in an IAM policy for Amazon RDS. Success means AWS accepted the request. */
    addTagsToResource: bindOperation(addTagsToResourceOperation()),
    /** Applies a pending maintenance action to a resource (for example, to a DB instance). */
    applyPendingMaintenanceAction: bindOperation(
      applyPendingMaintenanceActionOperation(),
    ),
    /** Enables ingress to a DBSecurityGroup using one of two forms of authorization. First, EC2 or VPC security groups can be added to the DBSecurityGroup if the application using the database is running on EC2 or VPC instances. Second, IP ranges are available if the application accessing your database is running on the internet. Required parameters for this API are one of CIDR range, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId for non-VPC). */
    authorizeDBSecurityGroupIngress: bindOperation(
      authorizeDBSecurityGroupIngressOperation(),
    ),
    /** Backtracks a DB cluster to a specific time, without creating a new DB cluster. */
    backtrackDBCluster: bindOperation(backtrackDBClusterOperation()),
    /** Cancels a DB capacity reservation. Amazon RDS changes the state of the reservation to cancelled and stops reporting available capacity for it. Amazon RDS then releases the reserved capacity. */
    cancelDBCapacityReservation: bindOperation(
      cancelDBCapacityReservationOperation(),
    ),
    /** Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed. */
    cancelExportTask: bindOperation(cancelExportTaskOperation()),
    /** Copies the specified DB cluster parameter group. */
    copyDBClusterParameterGroup: bindOperation(
      copyDBClusterParameterGroupOperation(),
    ),
    /** Copies a snapshot of a DB cluster. */
    copyDBClusterSnapshot: bindOperation(copyDBClusterSnapshotOperation()),
    /** Copies the specified DB parameter group. */
    copyDBParameterGroup: bindOperation(copyDBParameterGroupOperation()),
    /** Copies the specified DB snapshot. The source DB snapshot must be in the available state. */
    copyDBSnapshot: bindOperation(copyDBSnapshotOperation()),
    /** Copies the specified option group. */
    copyOptionGroup: bindOperation(copyOptionGroupOperation()),
    /** Creates a blue/green deployment. */
    createBlueGreenDeployment: bindOperation(
      createBlueGreenDeploymentOperation(),
    ),
    /** Creates a branch of an Amazon Aurora PostgreSQL DB cluster, called the root DB cluster of the branch. Amazon Relational Database Service (Amazon RDS) creates the branch as an isolated, writable copy of the DB cluster with its own endpoint, for development and testing. */
    createBranch: bindOperation(createBranchOperation()),
    /** Creates a custom DB engine version (CEV). */
    createCustomDBEngineVersion: bindOperation(
      createCustomDBEngineVersionOperation(),
    ),
    /** Creates a DB capacity reservation. A DB capacity reservation reserves compute and memory capacity for DB instances of one DB instance class and one database engine. Amazon RDS reserves that capacity in each Availability Zone that you specify. */
    createDBCapacityReservation: bindOperation(
      createDBCapacityReservationOperation(),
    ),
    /** Creates a new Amazon Aurora DB cluster or Multi-AZ DB cluster. */
    createDBCluster: bindOperation(createDBClusterOperation()),
    /** Creates a new custom endpoint and associates it with an Amazon Aurora DB cluster. */
    createDBClusterEndpoint: bindOperation(createDBClusterEndpointOperation()),
    /** Creates a DB cluster group. A DB cluster group is a set of Aurora DB clusters that Amazon RDS backs up, restores, and upgrades together. After you create a DB cluster group, use AddDBClusterToDBClusterGroup to add DB clusters to it. */
    createDBClusterGroup: bindOperation(createDBClusterGroupOperation()),
    /** Creates a snapshot of a DB cluster group. The snapshot contains a consistent snapshot of each member DB cluster. */
    createDBClusterGroupSnapshot: bindOperation(
      createDBClusterGroupSnapshotOperation(),
    ),
    /** Creates a new DB cluster parameter group. */
    createDBClusterParameterGroup: bindOperation(
      createDBClusterParameterGroupOperation(),
    ),
    /** Creates a snapshot of a DB cluster. */
    createDBClusterSnapshot: bindOperation(createDBClusterSnapshotOperation()),
    /** Creates a new DB instance. */
    createDBInstance: bindOperation(createDBInstanceOperation()),
    /** Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running Db2, MariaDB, MySQL, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see Working with read replicas and Migrating from a Multi-AZ DB cluster to a DB instance using a read replica in the Amazon RDS User Guide. */
    createDBInstanceReadReplica: bindOperation(
      createDBInstanceReadReplicaOperation(),
    ),
    /** Creates a new DB parameter group. */
    createDBParameterGroup: bindOperation(createDBParameterGroupOperation()),
    /** Creates a new DB proxy. */
    createDBProxy: bindOperation(createDBProxyOperation()),
    /** Creates a DBProxyEndpoint. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC. */
    createDBProxyEndpoint: bindOperation(createDBProxyEndpointOperation()),
    /** Creates a new DB security group. DB security groups control access to a DB instance. */
    createDBSecurityGroup: bindOperation(createDBSecurityGroupOperation()),
    /** Creates a new DB shard group for Aurora Limitless Database. You must enable Aurora Limitless Database to create a DB shard group. */
    createDBShardGroup: bindOperation(createDBShardGroupOperation()),
    /** Creates a snapshot of a DB instance. The source DB instance must be in the available or storage-optimization state. */
    createDBSnapshot: bindOperation(createDBSnapshotOperation()),
    /** Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region. */
    createDBSubnetGroup: bindOperation(createDBSubnetGroupOperation()),
    /** Creates a data group in an Aurora DB cluster. A data group is a container for one or more databases in an Aurora DB cluster that you manage as a single unit. */
    createDataGroup: bindOperation(createDataGroupOperation()),
    /** Creates an RDS event notification subscription. This operation requires a topic Amazon Resource Name (ARN) created by either the RDS console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
    createEventSubscription: bindOperation(createEventSubscriptionOperation()),
    /** Creates an Aurora global database spread across multiple Amazon Web Services Regions. The global database contains a single primary cluster with read-write capability, and a read-only secondary cluster that receives data from the primary cluster through high-speed replication performed by the Aurora storage subsystem. */
    createGlobalCluster: bindOperation(createGlobalClusterOperation()),
    /** Creates a zero-ETL integration with Amazon Redshift. */
    createIntegration: bindOperation(createIntegrationOperation()),
    /** Creates a new option group. You can create up to 20 option groups. */
    createOptionGroup: bindOperation(createOptionGroupOperation()),
    /** Creates a tenant database in a DB instance that uses the multi-tenant configuration. Only RDS for Oracle container database (CDB) instances are supported. */
    createTenantDatabase: bindOperation(createTenantDatabaseOperation()),
    /** Deletes a blue/green deployment. */
    deleteBlueGreenDeployment: bindOperation(
      deleteBlueGreenDeploymentOperation(),
    ),
    /** Deletes a branch. Amazon RDS sets the status of the branch to deleting and deletes it asynchronously. */
    deleteBranch: bindOperation(deleteBranchOperation()),
    /** Deletes a custom engine version. To run this command, make sure you meet the following prerequisites: */
    deleteCustomDBEngineVersion: bindOperation(
      deleteCustomDBEngineVersionOperation(),
    ),
    /** The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted. */
    deleteDBCluster: bindOperation(deleteDBClusterOperation()),
    /** Deletes automated backups using the DbClusterResourceId value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups. */
    deleteDBClusterAutomatedBackup: bindOperation(
      deleteDBClusterAutomatedBackupOperation(),
    ),
    /** Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster. */
    deleteDBClusterEndpoint: bindOperation(deleteDBClusterEndpointOperation()),
    /** Deletes a DB cluster group. You can't delete a DB cluster group that has deletion protection enabled. */
    deleteDBClusterGroup: bindOperation(deleteDBClusterGroupOperation()),
    /** Deletes the automated backups of a DB cluster group. */
    deleteDBClusterGroupAutomatedBackup: bindOperation(
      deleteDBClusterGroupAutomatedBackupOperation(),
    ),
    /** Deletes a DB cluster group snapshot. */
    deleteDBClusterGroupSnapshot: bindOperation(
      deleteDBClusterGroupSnapshotOperation(),
    ),
    /** Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters. Success means AWS accepted the request. */
    deleteDBClusterParameterGroup: bindOperation(
      deleteDBClusterParameterGroupOperation(),
    ),
    /** Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated. */
    deleteDBClusterSnapshot: bindOperation(deleteDBClusterSnapshotOperation()),
    /** Deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. However, manual DB snapshots of the DB instance aren't deleted. */
    deleteDBInstance: bindOperation(deleteDBInstanceOperation()),
    /** Deletes automated backups using the DbiResourceId value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups. */
    deleteDBInstanceAutomatedBackup: bindOperation(
      deleteDBInstanceAutomatedBackupOperation(),
    ),
    /** Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances. Success means AWS accepted the request. */
    deleteDBParameterGroup: bindOperation(deleteDBParameterGroupOperation()),
    /** Deletes an existing DB proxy. */
    deleteDBProxy: bindOperation(deleteDBProxyOperation()),
    /** Deletes a DBProxyEndpoint. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC. */
    deleteDBProxyEndpoint: bindOperation(deleteDBProxyEndpointOperation()),
    /** Deletes a DB security group. Success means AWS accepted the request. */
    deleteDBSecurityGroup: bindOperation(deleteDBSecurityGroupOperation()),
    /** Deletes an Aurora Limitless Database DB shard group. */
    deleteDBShardGroup: bindOperation(deleteDBShardGroupOperation()),
    /** Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated. */
    deleteDBSnapshot: bindOperation(deleteDBSnapshotOperation()),
    /** Deletes a DB subnet group. Success means AWS accepted the request. */
    deleteDBSubnetGroup: bindOperation(deleteDBSubnetGroupOperation()),
    /** Deletes a data group. Before you delete a data group, drop the databases in it. */
    deleteDataGroup: bindOperation(deleteDataGroupOperation()),
    /** Deletes an RDS event notification subscription. */
    deleteEventSubscription: bindOperation(deleteEventSubscriptionOperation()),
    /** Deletes a global database cluster. The primary and secondary clusters must already be detached or destroyed first. */
    deleteGlobalCluster: bindOperation(deleteGlobalClusterOperation()),
    /** Deletes a zero-ETL integration with Amazon Redshift. */
    deleteIntegration: bindOperation(deleteIntegrationOperation()),
    /** Deletes an existing option group. Success means AWS accepted the request. */
    deleteOptionGroup: bindOperation(deleteOptionGroupOperation()),
    /** Deletes a tenant database from your DB instance. This command only applies to RDS for Oracle container database (CDB) instances. */
    deleteTenantDatabase: bindOperation(deleteTenantDatabaseOperation()),
    /** Remove the association between one or more DBProxyTarget data structures and a DBProxyTargetGroup. */
    deregisterDBProxyTargets: bindOperation(
      deregisterDBProxyTargetsOperation(),
    ),
    /** Lists all of the attributes for a customer account. The attributes include Amazon RDS quotas for the account, such as the number of DB instances allowed. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value. */
    describeAccountAttributes: bindOperation(
      describeAccountAttributesOperation(),
    ),
    /** Describes one or more blue/green deployments. This call returns one page. Use describeBlueGreenDeploymentsPages to read subsequent pages. */
    describeBlueGreenDeployments: bindOperation(
      describeBlueGreenDeploymentsOperationDefinition,
    ),
    /** Describes branches. You can describe one branch, the branches of a DB cluster, or all of your branches in the Amazon Web Services Region. This call returns one page. Use describeBranchesPages to read subsequent pages. */
    describeBranches: bindOperation(describeBranchesOperationDefinition),
    /** Lists the set of certificate authority (CA) certificates provided by Amazon RDS for this Amazon Web Services account. This call returns one page. Use describeCertificatesPages to read subsequent pages. */
    describeCertificates: bindOperation(
      describeCertificatesOperationDefinition,
    ),
    /** Describes one or more DB capacity reservations. A DB capacity reservation reserves capacity for Amazon RDS DB instances in one or more Availability Zones. This call returns one page. Use describeDBCapacityReservationsPages to read subsequent pages. */
    describeDBCapacityReservations: bindOperation(
      describeDBCapacityReservationsOperationDefinition,
    ),
    /** Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the DescribeDBClusterAutomatedBackups and DescribeDBClusters operations. This call returns one page. Use describeDBClusterAutomatedBackupsPages to read subsequent pages. */
    describeDBClusterAutomatedBackups: bindOperation(
      describeDBClusterAutomatedBackupsOperationDefinition,
    ),
    /** Returns information about backtracks for a DB cluster. This call returns one page. Use describeDBClusterBacktracksPages to read subsequent pages. */
    describeDBClusterBacktracks: bindOperation(
      describeDBClusterBacktracksOperationDefinition,
    ),
    /** Returns information about endpoints for an Amazon Aurora DB cluster. This call returns one page. Use describeDBClusterEndpointsPages to read subsequent pages. */
    describeDBClusterEndpoints: bindOperation(
      describeDBClusterEndpointsOperationDefinition,
    ),
    /** Returns the DB clusters that were members of a DB cluster group at a specified point in time, from the automated backups of the DB cluster group, and the time interval during which each DB cluster was a member. Use this operation to find the DB clusters that you can restore to that point in time. This call returns one page. Use describeDBClusterGroupAutomatedBackupMembersPages to read subsequent pages. */
    describeDBClusterGroupAutomatedBackupMembers: bindOperation(
      describeDBClusterGroupAutomatedBackupMembersOperationDefinition,
    ),
    /** Returns the automated backups of DB cluster groups, including retained automated backups of deleted DB cluster groups. This call returns one page. Use describeDBClusterGroupAutomatedBackupsPages to read subsequent pages. */
    describeDBClusterGroupAutomatedBackups: bindOperation(
      describeDBClusterGroupAutomatedBackupsOperationDefinition,
    ),
    /** Returns information about DB cluster group snapshots. This call returns one page. Use describeDBClusterGroupSnapshotsPages to read subsequent pages. */
    describeDBClusterGroupSnapshots: bindOperation(
      describeDBClusterGroupSnapshotsOperationDefinition,
    ),
    /** Returns information about DB cluster groups. This call returns one page. Use describeDBClusterGroupsPages to read subsequent pages. */
    describeDBClusterGroups: bindOperation(
      describeDBClusterGroupsOperationDefinition,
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
    /** Returns information about the data groups in DB cluster snapshots. This call returns one page. Use describeDBClusterSnapshotDataGroupsPages to read subsequent pages. */
    describeDBClusterSnapshotDataGroups: bindOperation(
      describeDBClusterSnapshotDataGroupsOperationDefinition,
    ),
    /** Returns information about DB cluster snapshots. This API action supports pagination. This call returns one page. Use describeDBClusterSnapshotsPages to read subsequent pages. */
    describeDBClusterSnapshots: bindOperation(
      describeDBClusterSnapshotsOperationDefinition,
    ),
    /** Describes existing Amazon Aurora DB clusters and Multi-AZ DB clusters. This API supports pagination. This call returns one page. Use describeDBClustersPages to read subsequent pages. */
    describeDBClusters: bindOperation(describeDBClustersOperationDefinition),
    /** Describes the properties of specific versions of DB engines. This call returns one page. Use describeDBEngineVersionsPages to read subsequent pages. */
    describeDBEngineVersions: bindOperation(
      describeDBEngineVersionsOperationDefinition,
    ),
    /** Displays backups for both current and deleted instances. For example, use this operation to find details about automated backups for previously deleted instances. Current instances with retention periods greater than zero (0) are returned for both the DescribeDBInstanceAutomatedBackups and DescribeDBInstances operations. This call returns one page. Use describeDBInstanceAutomatedBackupsPages to read subsequent pages. */
    describeDBInstanceAutomatedBackups: bindOperation(
      describeDBInstanceAutomatedBackupsOperationDefinition,
    ),
    /** Describes provisioned RDS instances. This API supports pagination. This call returns one page. Use describeDBInstancesPages to read subsequent pages. */
    describeDBInstances: bindOperation(describeDBInstancesOperationDefinition),
    /** Returns a list of DB log files for the DB instance. This call returns one page. Use describeDBLogFilesPages to read subsequent pages. */
    describeDBLogFiles: bindOperation(describeDBLogFilesOperationDefinition),
    /** Describes the properties of specific major versions of DB engines. This call returns one page. Use describeDBMajorEngineVersionsPages to read subsequent pages. */
    describeDBMajorEngineVersions: bindOperation(
      describeDBMajorEngineVersionsOperationDefinition,
    ),
    /** Returns a list of DBParameterGroup descriptions. If a DBParameterGroupName is specified, the list will contain only the description of the specified DB parameter group. This call returns one page. Use describeDBParameterGroupsPages to read subsequent pages. */
    describeDBParameterGroups: bindOperation(
      describeDBParameterGroupsOperationDefinition,
    ),
    /** Returns the detailed parameter list for a particular DB parameter group. This call returns one page. Use describeDBParametersPages to read subsequent pages. */
    describeDBParameters: bindOperation(
      describeDBParametersOperationDefinition,
    ),
    /** Returns information about DB proxies. This call returns one page. Use describeDBProxiesPages to read subsequent pages. */
    describeDBProxies: bindOperation(describeDBProxiesOperationDefinition),
    /** Returns information about DB proxy endpoints. This call returns one page. Use describeDBProxyEndpointsPages to read subsequent pages. */
    describeDBProxyEndpoints: bindOperation(
      describeDBProxyEndpointsOperationDefinition,
    ),
    /** Returns information about DB proxy target groups, represented by DBProxyTargetGroup data structures. This call returns one page. Use describeDBProxyTargetGroupsPages to read subsequent pages. */
    describeDBProxyTargetGroups: bindOperation(
      describeDBProxyTargetGroupsOperationDefinition,
    ),
    /** Returns information about DBProxyTarget objects. This API supports pagination. This call returns one page. Use describeDBProxyTargetsPages to read subsequent pages. */
    describeDBProxyTargets: bindOperation(
      describeDBProxyTargetsOperationDefinition,
    ),
    /** Describes the recommendations to resolve the issues for your DB instances, DB clusters, and DB parameter groups. This call returns one page. Use describeDBRecommendationsPages to read subsequent pages. */
    describeDBRecommendations: bindOperation(
      describeDBRecommendationsOperationDefinition,
    ),
    /** Returns a list of DBSecurityGroup descriptions. If a DBSecurityGroupName is specified, the list will contain only the descriptions of the specified DB security group. This call returns one page. Use describeDBSecurityGroupsPages to read subsequent pages. */
    describeDBSecurityGroups: bindOperation(
      describeDBSecurityGroupsOperationDefinition,
    ),
    /** Describes existing Aurora Limitless Database DB shard groups. */
    describeDBShardGroups: bindOperation(describeDBShardGroupsOperation()),
    /** Returns a list of DB snapshot attribute names and values for a manual DB snapshot. */
    describeDBSnapshotAttributes: bindOperation(
      describeDBSnapshotAttributesOperation(),
    ),
    /** Describes the tenant databases that exist in a DB snapshot. This command only applies to RDS for Oracle DB instances in the multi-tenant configuration. This call returns one page. Use describeDBSnapshotTenantDatabasesPages to read subsequent pages. */
    describeDBSnapshotTenantDatabases: bindOperation(
      describeDBSnapshotTenantDatabasesOperationDefinition,
    ),
    /** Returns information about DB snapshots. This API action supports pagination. This call returns one page. Use describeDBSnapshotsPages to read subsequent pages. */
    describeDBSnapshots: bindOperation(describeDBSnapshotsOperationDefinition),
    /** Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup. This call returns one page. Use describeDBSubnetGroupsPages to read subsequent pages. */
    describeDBSubnetGroups: bindOperation(
      describeDBSubnetGroupsOperationDefinition,
    ),
    /** Returns the times to which you can restore a data group. This call returns one page. Use describeDataGroupRestoreWindowsPages to read subsequent pages. */
    describeDataGroupRestoreWindows: bindOperation(
      describeDataGroupRestoreWindowsOperationDefinition,
    ),
    /** Returns information about data groups. This call returns one page. Use describeDataGroupsPages to read subsequent pages. */
    describeDataGroups: bindOperation(describeDataGroupsOperationDefinition),
    /** Returns the default engine and system parameter information for the cluster database engine. This call returns one page. Use describeEngineDefaultClusterParametersPages to read subsequent pages. */
    describeEngineDefaultClusterParameters: bindOperation(
      describeEngineDefaultClusterParametersOperationDefinition,
    ),
    /** Returns the default engine and system parameter information for the specified database engine. This call returns one page. Use describeEngineDefaultParametersPages to read subsequent pages. */
    describeEngineDefaultParameters: bindOperation(
      describeEngineDefaultParametersOperationDefinition,
    ),
    /** Displays a list of categories for all event source types, or, if specified, for a specified source type. You can also see this list in the "Amazon RDS event categories and event messages" section of the Amazon RDS User Guide or the Amazon Aurora User Guide . */
    describeEventCategories: bindOperation(describeEventCategoriesOperation()),
    /** Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
    describeEventSubscriptions: bindOperation(
      describeEventSubscriptionsOperationDefinition,
    ),
    /** Returns events related to DB instances, DB clusters, DB parameter groups, DB security groups, DB snapshots, DB cluster snapshots, and RDS Proxies for the past 14 days. Events specific to a particular DB instance, DB cluster, DB parameter group, DB security group, DB snapshot, DB cluster snapshot group, or RDS Proxy can be obtained by providing the name as a parameter. This call returns one page. Use describeEventsPages to read subsequent pages. */
    describeEvents: bindOperation(describeEventsOperationDefinition),
    /** Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination. This call returns one page. Use describeExportTasksPages to read subsequent pages. */
    describeExportTasks: bindOperation(describeExportTasksOperationDefinition),
    /** Returns information about Aurora global database clusters. This API supports pagination. This call returns one page. Use describeGlobalClustersPages to read subsequent pages. */
    describeGlobalClusters: bindOperation(
      describeGlobalClustersOperationDefinition,
    ),
    /** Describe one or more zero-ETL integrations with Amazon Redshift. This call returns one page. Use describeIntegrationsPages to read subsequent pages. */
    describeIntegrations: bindOperation(
      describeIntegrationsOperationDefinition,
    ),
    /** Describes all available options for the specified engine. This call returns one page. Use describeOptionGroupOptionsPages to read subsequent pages. */
    describeOptionGroupOptions: bindOperation(
      describeOptionGroupOptionsOperationDefinition,
    ),
    /** Describes the available option groups. This call returns one page. Use describeOptionGroupsPages to read subsequent pages. */
    describeOptionGroups: bindOperation(
      describeOptionGroupsOperationDefinition,
    ),
    /** Describes the orderable DB instance options for a specified DB engine. This call returns one page. Use describeOrderableDBInstanceOptionsPages to read subsequent pages. */
    describeOrderableDBInstanceOptions: bindOperation(
      describeOrderableDBInstanceOptionsOperationDefinition,
    ),
    /** Returns a list of resources (for example, DB instances) that have at least one pending maintenance action. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
    describePendingMaintenanceActions: bindOperation(
      describePendingMaintenanceActionsOperationDefinition,
    ),
    /** Returns information about reserved DB instances for this account, or about a specified reserved DB instance. This call returns one page. Use describeReservedDBInstancesPages to read subsequent pages. */
    describeReservedDBInstances: bindOperation(
      describeReservedDBInstancesOperationDefinition,
    ),
    /** Lists available reserved DB instance offerings. This call returns one page. Use describeReservedDBInstancesOfferingsPages to read subsequent pages. */
    describeReservedDBInstancesOfferings: bindOperation(
      describeReservedDBInstancesOfferingsOperationDefinition,
    ),
    /** Describes the properties of specific platform versions for Aurora Serverless v2. This call returns one page. Use describeServerlessV2PlatformVersionsPages to read subsequent pages. */
    describeServerlessV2PlatformVersions: bindOperation(
      describeServerlessV2PlatformVersionsOperationDefinition,
    ),
    /** Returns a list of the source Amazon Web Services Regions where the current Amazon Web Services Region can create a read replica, copy a DB snapshot from, or replicate automated backups from. This call returns one page. Use describeSourceRegionsPages to read subsequent pages. */
    describeSourceRegions: bindOperation(
      describeSourceRegionsOperationDefinition,
    ),
    /** Describes the tenant databases in a DB instance that uses the multi-tenant configuration. Only RDS for Oracle CDB instances are supported. This call returns one page. Use describeTenantDatabasesPages to read subsequent pages. */
    describeTenantDatabases: bindOperation(
      describeTenantDatabasesOperationDefinition,
    ),
    /** You can call DescribeValidDBInstanceModifications to learn what modifications you can make to your DB instance. You can use this information when you call ModifyDBInstance. */
    describeValidDBInstanceModifications: bindOperation(
      describeValidDBInstanceModificationsOperation(),
    ),
    /** Disables the HTTP endpoint for the specified DB cluster. Disabling this endpoint disables RDS Data API. */
    disableHttpEndpoint: bindOperation(disableHttpEndpointOperation()),
    /** Downloads all or a portion of the specified log file, up to 1 MB in size. This call returns one page. Use downloadDBLogFilePortionPages to read subsequent pages. */
    downloadDBLogFilePortion: bindOperation(
      downloadDBLogFilePortionOperationDefinition,
    ),
    /** Enables the HTTP endpoint for the DB cluster. By default, the HTTP endpoint isn't enabled. */
    enableHttpEndpoint: bindOperation(enableHttpEndpointOperation()),
    /** Forces a failover for a DB cluster. */
    failoverDBCluster: bindOperation(failoverDBClusterOperation()),
    /** Promotes the specified secondary DB cluster to be the primary DB cluster in the global database cluster to fail over or switch over a global database. Switchover operations were previously called "managed planned failovers." */
    failoverGlobalCluster: bindOperation(failoverGlobalClusterOperation()),
    /** Lists all tags on an Amazon RDS resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn't required. For more information, see Modifying a database activity stream in the Amazon RDS User Guide. */
    modifyActivityStream: bindOperation(modifyActivityStreamOperation()),
    /** Override the system-default Secure Sockets Layer/Transport Layer Security (SSL/TLS) certificate for Amazon RDS for new DB instances, or remove the override. */
    modifyCertificates: bindOperation(modifyCertificatesOperation()),
    /** Set the capacity of an Aurora Serverless v1 DB cluster to a specific value. */
    modifyCurrentDBClusterCapacity: bindOperation(
      modifyCurrentDBClusterCapacityOperation(),
    ),
    /** Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling DescribeDBEngineVersions. */
    modifyCustomDBEngineVersion: bindOperation(
      modifyCustomDBEngineVersionOperation(),
    ),
    /** Modifies a DB capacity reservation. You can change the reserved capacity in each Availability Zone of the reservation, and you can change the end date of the reservation. You can't change the Availability Zones of an existing reservation. */
    modifyDBCapacityReservation: bindOperation(
      modifyDBCapacityReservationOperation(),
    ),
    /** Modifies the settings of an Amazon Aurora DB cluster or a Multi-AZ DB cluster. You can change one or more settings by specifying these parameters and the new values in the request. */
    modifyDBCluster: bindOperation(modifyDBClusterOperation()),
    /** Modifies the properties of an endpoint in an Amazon Aurora DB cluster. */
    modifyDBClusterEndpoint: bindOperation(modifyDBClusterEndpointOperation()),
    /** Modifies the settings of a DB cluster group. */
    modifyDBClusterGroup: bindOperation(modifyDBClusterGroupOperation()),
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
    /** Changes the settings for an existing DB proxy. */
    modifyDBProxy: bindOperation(modifyDBProxyOperation()),
    /** Changes the settings for an existing DB proxy endpoint. */
    modifyDBProxyEndpoint: bindOperation(modifyDBProxyEndpointOperation()),
    /** Modifies the properties of a DBProxyTargetGroup. */
    modifyDBProxyTargetGroup: bindOperation(
      modifyDBProxyTargetGroupOperation(),
    ),
    /** Updates the recommendation status and recommended action status for the specified recommendation. */
    modifyDBRecommendation: bindOperation(modifyDBRecommendationOperation()),
    /** Modifies the settings of an Aurora Limitless Database DB shard group. You can change one or more settings by specifying these parameters and the new values in the request. */
    modifyDBShardGroup: bindOperation(modifyDBShardGroupOperation()),
    /** Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. */
    modifyDBSnapshot: bindOperation(modifyDBSnapshotOperation()),
    /** Adds an attribute and values to, or removes an attribute and values from, a manual DB snapshot. */
    modifyDBSnapshotAttribute: bindOperation(
      modifyDBSnapshotAttributeOperation(),
    ),
    /** Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region. */
    modifyDBSubnetGroup: bindOperation(modifyDBSubnetGroupOperation()),
    /** Modifies the settings of a data group. You can enable the data group endpoint, rename it, or disable it. */
    modifyDataGroup: bindOperation(modifyDataGroupOperation()),
    /** Modifies an existing RDS event notification subscription. You can't modify the source identifiers using this call. To change source identifiers for a subscription, use the AddSourceIdentifierToSubscription and RemoveSourceIdentifierFromSubscription calls. */
    modifyEventSubscription: bindOperation(modifyEventSubscriptionOperation()),
    /** Modifies a setting for an Amazon Aurora global database cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see What is Amazon Aurora? in the Amazon Aurora User Guide. */
    modifyGlobalCluster: bindOperation(modifyGlobalClusterOperation()),
    /** Modifies a zero-ETL integration with Amazon Redshift. */
    modifyIntegration: bindOperation(modifyIntegrationOperation()),
    /** Modifies an existing option group. */
    modifyOptionGroup: bindOperation(modifyOptionGroupOperation()),
    /** Modifies an existing tenant database in a DB instance. You can change the tenant database name or the master user password. This operation is supported only for RDS for Oracle CDB instances using the multi-tenant configuration. */
    modifyTenantDatabase: bindOperation(modifyTenantDatabaseOperation()),
    /** Runs one step of moving a data group from its DB cluster to another Aurora DB cluster in the same Amazon Web Services account and Amazon Web Services Region. */
    moveDataGroup: bindOperation(moveDataGroupOperation()),
    /** Promotes a read replica DB instance to a standalone DB instance. */
    promoteReadReplica: bindOperation(promoteReadReplicaOperation()),
    /** Promotes a read replica DB cluster to a standalone DB cluster. */
    promoteReadReplicaDBCluster: bindOperation(
      promoteReadReplicaDBClusterOperation(),
    ),
    /** Purchases a reserved DB instance offering. */
    purchaseReservedDBInstancesOffering: bindOperation(
      purchaseReservedDBInstancesOfferingOperation(),
    ),
    /** You might need to reboot your DB cluster, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB cluster parameter group associated with the DB cluster, reboot the DB cluster for the changes to take effect. */
    rebootDBCluster: bindOperation(rebootDBClusterOperation()),
    /** You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect. */
    rebootDBInstance: bindOperation(rebootDBInstanceOperation()),
    /** You might need to reboot your DB shard group, usually for maintenance reasons. For example, if you make certain modifications, reboot the DB shard group for the changes to take effect. */
    rebootDBShardGroup: bindOperation(rebootDBShardGroupOperation()),
    /** Associate one or more DBProxyTarget data structures with a DBProxyTargetGroup. */
    registerDBProxyTargets: bindOperation(registerDBProxyTargetsOperation()),
    /** Removes a DB cluster from a DB cluster group. The DB cluster continues to run as a standalone DB cluster. Success means AWS accepted the request. */
    removeDBClusterFromDBClusterGroup: bindOperation(
      removeDBClusterFromDBClusterGroupOperation(),
    ),
    /** Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region. */
    removeFromGlobalCluster: bindOperation(removeFromGlobalClusterOperation()),
    /** Removes the asssociation of an Amazon Web Services Identity and Access Management (IAM) role from a DB cluster. Success means AWS accepted the request. */
    removeRoleFromDBCluster: bindOperation(removeRoleFromDBClusterOperation()),
    /** Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance. Success means AWS accepted the request. */
    removeRoleFromDBInstance: bindOperation(
      removeRoleFromDBInstanceOperation(),
    ),
    /** Removes a source identifier from an existing RDS event notification subscription. */
    removeSourceIdentifierFromSubscription: bindOperation(
      removeSourceIdentifierFromSubscriptionOperation(),
    ),
    /** Removes metadata tags from an Amazon RDS resource. Success means AWS accepted the request. */
    removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
    /** Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: ParameterName and ApplyMethod. To reset the entire DB cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. */
    resetDBClusterParameterGroup: bindOperation(
      resetDBClusterParameterGroupOperation(),
    ),
    /** Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: ParameterName and ApplyMethod. To reset the entire DB parameter group, specify the DBParameterGroup name and ResetAllParameters parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance restart or RebootDBInstance request. */
    resetDBParameterGroup: bindOperation(resetDBParameterGroupOperation()),
    /** Creates an Amazon Aurora DB cluster from MySQL data stored in an Amazon S3 bucket. Amazon RDS must be authorized to access the Amazon S3 bucket and the data must be created using the Percona XtraBackup utility as described in Migrating Data from MySQL by Using an Amazon S3 Bucket in the Amazon Aurora User Guide. */
    restoreDBClusterFromS3: bindOperation(restoreDBClusterFromS3Operation()),
    /** Creates a new DB cluster from a DB snapshot or DB cluster snapshot. */
    restoreDBClusterFromSnapshot: bindOperation(
      restoreDBClusterFromSnapshotOperation(),
    ),
    /** Creates a new DB cluster group from a DB cluster group snapshot. Amazon RDS creates a DB cluster for each member DB cluster in the snapshot. The restored DB clusters have no DB instances. Add DB instances to them with CreateDBInstance. */
    restoreDBClusterGroupFromSnapshot: bindOperation(
      restoreDBClusterGroupFromSnapshotOperation(),
    ),
    /** Restores a DB cluster group to a specified point in time. Amazon RDS creates a new DB cluster group and a new DB cluster for each DB cluster that was a member of the source DB cluster group at that time. The source DB cluster group is not affected. The restored DB clusters have no DB instances. Add DB instances to them with CreateDBInstance. */
    restoreDBClusterGroupToPointInTime: bindOperation(
      restoreDBClusterGroupToPointInTimeOperation(),
    ),
    /** Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before LatestRestorableTime for up to BackupRetentionPeriod days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group. Unless the RestoreType is set to copy-on-write, the restore may occur in a different Availability Zone (AZ) from the original DB cluster. The AZ where RDS restores the DB cluster depends on the AZs in the specified subnet group. */
    restoreDBClusterToPointInTime: bindOperation(
      restoreDBClusterToPointInTimeOperation(),
    ),
    /** Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment. */
    restoreDBInstanceFromDBSnapshot: bindOperation(
      restoreDBInstanceFromDBSnapshotOperation(),
    ),
    /** Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see Restoring a backup into an Amazon RDS for MySQL DB instance in the Amazon RDS User Guide. */
    restoreDBInstanceFromS3: bindOperation(restoreDBInstanceFromS3Operation()),
    /** Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property. */
    restoreDBInstanceToPointInTime: bindOperation(
      restoreDBInstanceToPointInTimeOperation(),
    ),
    /** Resynchronizes the data in an integration with an Amazon S3 Tables target. You can resynchronize all tables in the integration, or specify individual tables to resynchronize. */
    resyncIntegration: bindOperation(resyncIntegrationOperation()),
    /** Revokes ingress from a DBSecurityGroup for previously authorized IP ranges or EC2 or VPC security groups. Required parameters for this API are one of CIDRIP, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId). */
    revokeDBSecurityGroupIngress: bindOperation(
      revokeDBSecurityGroupIngressOperation(),
    ),
    /** Starts a database activity stream to monitor activity on the database. For more information, see Monitoring Amazon Aurora with Database Activity Streams in the Amazon Aurora User Guide or Monitoring Amazon RDS with Database Activity Streams in the Amazon RDS User Guide. */
    startActivityStream: bindOperation(startActivityStreamOperation()),
    /** Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster operation. */
    startDBCluster: bindOperation(startDBClusterOperation()),
    /** Starts an Amazon RDS DB instance that was stopped using the Amazon Web Services console, the stop-db-instance CLI command, or the StopDBInstance operation. */
    startDBInstance: bindOperation(startDBInstanceOperation()),
    /** Enables replication of automated backups to a different Amazon Web Services Region. */
    startDBInstanceAutomatedBackupsReplication: bindOperation(
      startDBInstanceAutomatedBackupsReplicationOperation(),
    ),
    /** Starts an export of DB snapshot or DB cluster data to Amazon S3. The provided IAM role must have access to the S3 bucket. */
    startExportTask: bindOperation(startExportTaskOperation()),
    /** Stops a database activity stream that was started using the Amazon Web Services console, the start-activity-stream CLI command, or the StartActivityStream operation. */
    stopActivityStream: bindOperation(stopActivityStreamOperation()),
    /** Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster's metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary. */
    stopDBCluster: bindOperation(stopDBClusterOperation()),
    /** Stops an Amazon RDS DB instance temporarily. When you stop a DB instance, Amazon RDS retains the DB instance's metadata, including its endpoint, DB parameter group, and option group membership. Amazon RDS also retains the transaction logs so you can do a point-in-time restore if necessary. The instance restarts automatically after 7 days. */
    stopDBInstance: bindOperation(stopDBInstanceOperation()),
    /** Stops automated backup replication for a DB instance. */
    stopDBInstanceAutomatedBackupsReplication: bindOperation(
      stopDBInstanceAutomatedBackupsReplicationOperation(),
    ),
    /** Switches over a blue/green deployment. */
    switchoverBlueGreenDeployment: bindOperation(
      switchoverBlueGreenDeploymentOperation(),
    ),
    /** Switches over the specified secondary DB cluster to be the new primary DB cluster in the global database cluster. Switchover operations were previously called "managed planned failovers." */
    switchoverGlobalCluster: bindOperation(switchoverGlobalClusterOperation()),
    /** Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database. */
    switchoverReadReplica: bindOperation(switchoverReadReplicaOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBlueGreenDeploymentsPages: bindOperationPages(
      describeBlueGreenDeploymentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBranchesPages: bindOperationPages(
      describeBranchesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCertificatesPages: bindOperationPages(
      describeCertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBCapacityReservationsPages: bindOperationPages(
      describeDBCapacityReservationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterAutomatedBackupsPages: bindOperationPages(
      describeDBClusterAutomatedBackupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterBacktracksPages: bindOperationPages(
      describeDBClusterBacktracksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterEndpointsPages: bindOperationPages(
      describeDBClusterEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterGroupAutomatedBackupMembersPages: bindOperationPages(
      describeDBClusterGroupAutomatedBackupMembersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterGroupAutomatedBackupsPages: bindOperationPages(
      describeDBClusterGroupAutomatedBackupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterGroupSnapshotsPages: bindOperationPages(
      describeDBClusterGroupSnapshotsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBClusterGroupsPages: bindOperationPages(
      describeDBClusterGroupsOperationDefinition,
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
    describeDBClusterSnapshotDataGroupsPages: bindOperationPages(
      describeDBClusterSnapshotDataGroupsOperationDefinition,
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
    describeDBInstanceAutomatedBackupsPages: bindOperationPages(
      describeDBInstanceAutomatedBackupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBInstancesPages: bindOperationPages(
      describeDBInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBLogFilesPages: bindOperationPages(
      describeDBLogFilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBMajorEngineVersionsPages: bindOperationPages(
      describeDBMajorEngineVersionsOperationDefinition,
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
    describeDBProxiesPages: bindOperationPages(
      describeDBProxiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBProxyEndpointsPages: bindOperationPages(
      describeDBProxyEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBProxyTargetGroupsPages: bindOperationPages(
      describeDBProxyTargetGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBProxyTargetsPages: bindOperationPages(
      describeDBProxyTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBRecommendationsPages: bindOperationPages(
      describeDBRecommendationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBSecurityGroupsPages: bindOperationPages(
      describeDBSecurityGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBSnapshotTenantDatabasesPages: bindOperationPages(
      describeDBSnapshotTenantDatabasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBSnapshotsPages: bindOperationPages(
      describeDBSnapshotsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDBSubnetGroupsPages: bindOperationPages(
      describeDBSubnetGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDataGroupRestoreWindowsPages: bindOperationPages(
      describeDataGroupRestoreWindowsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDataGroupsPages: bindOperationPages(
      describeDataGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEngineDefaultClusterParametersPages: bindOperationPages(
      describeEngineDefaultClusterParametersOperationDefinition,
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
    describeExportTasksPages: bindOperationPages(
      describeExportTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeGlobalClustersPages: bindOperationPages(
      describeGlobalClustersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeIntegrationsPages: bindOperationPages(
      describeIntegrationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOptionGroupOptionsPages: bindOperationPages(
      describeOptionGroupOptionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOptionGroupsPages: bindOperationPages(
      describeOptionGroupsOperationDefinition,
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
    describeReservedDBInstancesPages: bindOperationPages(
      describeReservedDBInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReservedDBInstancesOfferingsPages: bindOperationPages(
      describeReservedDBInstancesOfferingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeServerlessV2PlatformVersionsPages: bindOperationPages(
      describeServerlessV2PlatformVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSourceRegionsPages: bindOperationPages(
      describeSourceRegionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTenantDatabasesPages: bindOperationPages(
      describeTenantDatabasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    downloadDBLogFilePortionPages: bindOperationPages(
      downloadDBLogFilePortionOperationDefinition,
    ),
  };
});
